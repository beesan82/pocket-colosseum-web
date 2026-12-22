var hx=Object.defineProperty;var dx=(n,t,e)=>t in n?hx(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Z=(n,t,e)=>dx(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ch="187",fx=0,Bd=1,px=2,Sa=1,mx=2,ca=3,vs=0,bn=1,Xn=2,Er=0,Tr=1,mi=2,zd=3,kd=4,gx=5,mr=100,_x=101,xx=102,vx=103,Mx=104,yx=200,Sx=201,bx=202,Ex=203,Qm=204,t0=205,Tx=206,Ax=207,wx=208,Rx=209,Cx=210,Ix=211,Lx=212,Px=213,Dx=214,Xc=0,$c=1,qc=2,Da=3,Kc=4,Yc=5,Zc=6,Jc=7,uh=0,Nx=1,Ux=2,qi=0,e0=1,n0=2,i0=3,s0=4,r0=5,a0=6,o0=7,Hd="attached",Fx="detached",l0=300,Ur=301,Na=302,Xl=303,$l=304,Xs=1e3,gi=1001,ll=1002,Ve=1003,c0=1004,ua=1005,tn=1006,Jo=1007,Qn=1008,Nn=1009,u0=1010,h0=1011,Ua=1012,hh=1013,yi=1014,$n=1015,Si=1016,dh=1017,fh=1018,Fr=1020,d0=35902,f0=35899,p0=1021,m0=1022,ti=1023,Ms=1026,fs=1027,ph=1028,mh=1029,$s=1030,gh=1031,_h=1033,jo=33776,Qo=33777,tl=33778,el=33779,jc=35840,Qc=35841,tu=35842,eu=35843,nu=36196,iu=37492,su=37496,ru=37488,au=37489,cl=37490,ou=37491,lu=37808,cu=37809,uu=37810,hu=37811,du=37812,fu=37813,pu=37814,mu=37815,gu=37816,_u=37817,xu=37818,vu=37819,Mu=37820,yu=37821,Su=36492,bu=36494,Eu=36495,Tu=36283,Au=36284,ul=36285,wu=36286,Ox=2200,g0=2201,Bx=2202,Fa=2300,Oa=2301,ql=2302,Gd=2303,gr=2400,_r=2401,hl=2402,xh=2500,zx=2501,kx=0,_0=1,Ru=2,Hx=3200,dl=0,Gx=1,hs="",He="srgb",Fn="srgb-linear",fl="linear",pe="srgb",Kl=7680,Vx=519,Wx=512,Xx=513,$x=514,x0=515,qx=516,Kx=517,v0=518,M0=519,y0=35044,S0=35048,Vd="300 es",ei=2e3,Ba=2001;function Yx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jx(){const n=za("canvas");return n.style.display="block",n}const Wd={};function pl(...n){const t="THREE."+n.shift();console.log(t,...n)}function b0(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pt(...n){n=b0(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=b0(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ar(...n){const t=n.join(" ");t in Wd||(Wd[t]=!0,Pt(...n))}function jx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Qx={[Xc]:Xc,[qc]:Zc,[Kc]:Kc,[Da]:Yc,[$c]:$c,[Zc]:qc,[Jc]:Jc,[Yc]:Da};class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xd=1234567;const ba=Math.PI/180,Or=180/Math.PI;function wi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function vh(n,t){return(n%t+t)%t}function tv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ev(n,t,e){return n!==t?(e-n)/(t-n):0}function Ea(n,t,e){return(1-e)*n+e*t}function nv(n,t,e,i){return Ea(n,t,1-Math.exp(-e*i))}function iv(n,t=1){return t-Math.abs(vh(n,t*2)-t)}function sv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function av(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ov(n,t){return n+Math.random()*(t-n)}function lv(n){return n*(.5-Math.random())}function cv(n){n!==void 0&&(Xd=n);let t=Xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uv(n){return n*ba}function hv(n){return n*Or}function dv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function E0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pv(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mh(n,t){if(t.constructor===Float32Array)return n;const e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function yh(n,t){if(t.constructor===Float32Array)return n;const e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const We={DEG2RAD:ba,RAD2DEG:Or,generateUUID:wi,clamp:te,euclideanModulo:vh,mapLinear:tv,inverseLerp:ev,lerp:Ea,damp:nv,pingpong:iv,smoothstep:sv,smootherstep:rv,randInt:av,randFloat:ov,randFloatSpread:lv,seededRandom:cv,degToRad:uv,radToDeg:hv,isPowerOfTwo:dv,ceilPowerOfTwo:fv,floorPowerOfTwo:E0,setQuaternionFromProperEuler:pv,normalize:yh,denormalize:Mh},bd=class bd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bd.prototype.isVector2=!0;let jt=bd;class Qe{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*_;f<0&&(d=-d,p=-p,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){const v=Math.acos(f),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+_*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+_*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*p-c*d,t[e+1]=l*g+u*d+c*h-o*p,t[e+2]=c*g+u*p+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ed=class Ed{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ed.prototype.isVector3=!0;let L=Ed;const Yl=new L,$d=new Qe,Td=class Td{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],f=s[3],m=s[6],v=s[1],w=s[4],M=s[7],R=s[2],A=s[5],x=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*f+o*w+l*A,r[6]=a*m+o*M+l*x,r[1]=c*_+u*v+h*R,r[4]=c*f+u*w+h*A,r[7]=c*m+u*M+h*x,r[2]=d*_+p*v+g*R,r[5]=d*f+p*w+g*A,r[8]=d*m+p*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=e*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Td.prototype.isMatrix3=!0;let kt=Td;const Zl=new kt,qd=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mv(){const n={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fn]:{primaries:t,whitePoint:i,transfer:fl,toXYZ:qd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:qd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}const Qt=mv();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qs;class gv{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qs===void 0&&(Qs=za("canvas")),Qs.width=t.width,Qs.height=t.height;const s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=za("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _v=0;class Sh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}let xv=0;const jl=new L;class Xe extends Es{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,i=gi,s=gi,r=tn,a=Qn,o=ti,l=Nn,c=Xe.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=wi(),this.name="",this.source=new Sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==l0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=l0;Xe.DEFAULT_ANISOTROPY=1;const Ad=class Ad{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(p+1)/2,R=(m+1)/2,A=(u+d)/4,x=(h+_)/4,E=(g+f)/4;return w>M&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ad.prototype.isVector4=!0;let _e=Ad;class vv extends Es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sh(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends vv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class T0 extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mv extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Al=class Al{constructor(t,e,i,s,r,a,o,l,c,u,h,d,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,d,p,g,_,f)}set(t,e,i,s,r,a,o,l,c,u,h,d,p,g,_,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Al().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,p=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d-_*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,p=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=a*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yv,t,Sv)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ns.crossVectors(i,Pn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ns.crossVectors(i,Pn)),ns.normalize(),lo.crossVectors(Pn,ns),s[0]=ns.x,s[4]=lo.x,s[8]=Pn.x,s[1]=ns.y,s[5]=lo.y,s[9]=Pn.y,s[2]=ns.z,s[6]=lo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],f=i[10],m=i[14],v=i[3],w=i[7],M=i[11],R=i[15],A=s[0],x=s[4],E=s[8],y=s[12],S=s[1],I=s[5],N=s[9],B=s[13],P=s[2],k=s[6],q=s[10],z=s[14],et=s[3],W=s[7],O=s[11],X=s[15];return r[0]=a*A+o*S+l*P+c*et,r[4]=a*x+o*I+l*k+c*W,r[8]=a*E+o*N+l*q+c*O,r[12]=a*y+o*B+l*z+c*X,r[1]=u*A+h*S+d*P+p*et,r[5]=u*x+h*I+d*k+p*W,r[9]=u*E+h*N+d*q+p*O,r[13]=u*y+h*B+d*z+p*X,r[2]=g*A+_*S+f*P+m*et,r[6]=g*x+_*I+f*k+m*W,r[10]=g*E+_*N+f*q+m*O,r[14]=g*y+_*B+f*z+m*X,r[3]=v*A+w*S+M*P+R*et,r[7]=v*x+w*I+M*k+R*W,r[11]=v*E+w*N+M*q+R*O,r[15]=v*y+w*B+M*z+R*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],g=t[3],_=t[7],f=t[11],m=t[15],v=l*p-c*d,w=o*p-c*h,M=o*d-l*h,R=a*p-c*u,A=a*d-l*u,x=a*h-o*u;return e*(_*v-f*w+m*M)-i*(g*v-f*R+m*A)+s*(g*w-_*R+m*x)-r*(g*M-_*A+f*x)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],g=t[12],_=t[13],f=t[14],m=t[15],v=e*o-i*a,w=e*l-s*a,M=e*c-r*a,R=i*l-s*o,A=i*c-r*o,x=s*c-r*l,E=u*_-h*g,y=u*f-d*g,S=u*m-p*g,I=h*f-d*_,N=h*m-p*_,B=d*m-p*f,P=v*B-w*N+M*I+R*S-A*y+x*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return t[0]=(o*B-l*N+c*I)*k,t[1]=(s*N-i*B-r*I)*k,t[2]=(_*x-f*A+m*R)*k,t[3]=(d*A-h*x-p*R)*k,t[4]=(l*S-a*B-c*y)*k,t[5]=(e*B-s*S+r*y)*k,t[6]=(f*M-g*x-m*w)*k,t[7]=(u*x-d*M+p*w)*k,t[8]=(a*N-o*S+c*E)*k,t[9]=(i*S-e*N-r*E)*k,t[10]=(g*A-_*M+m*v)*k,t[11]=(h*M-u*A-p*v)*k,t[12]=(o*y-a*I-l*E)*k,t[13]=(e*I-i*y+s*E)*k,t[14]=(_*w-g*R-f*v)*k,t[15]=(u*R-h*w+d*v)*k,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,_=a*u,f=a*h,m=o*h,v=l*c,w=l*u,M=l*h,R=i.x,A=i.y,x=i.z;return s[0]=(1-(_+m))*R,s[1]=(p+M)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+m))*A,s[6]=(f+v)*A,s[7]=0,s[8]=(g+w)*x,s[9]=(f-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length();const o=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);const c=1/a,u=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ei,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ba)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ei,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ei)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ba)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Al.prototype.isMatrix4=!0;let Gt=Al;const tr=new L,Yn=new Gt,yv=new L(0,0,0),Sv=new L(1,1,1),ns=new L,lo=new L,Pn=new L,Yd=new Gt,Zd=new Qe;class bi{constructor(t=0,e=0,i=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class A0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bv=0;const Jd=new L,er=new Qe,Ci=new Gt,co=new L,Yr=new L,Ev=new L,Tv=new Qe,jd=new L(1,0,0),Qd=new L(0,1,0),tf=new L(0,0,1),ef={type:"added"},Av={type:"removed"},nr={type:"childadded",child:null},Ql={type:"childremoved",child:null};class he extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=he.DEFAULT_UP.clone();const t=new L,e=new bi,i=new Qe,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new kt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=he.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new A0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Yr,co,this.up):Ci.lookAt(co,Yr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ci),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),nr.child=t,this.dispatchEvent(nr),nr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Av),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Ev),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Tv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}he.DEFAULT_UP=new L(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Re extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wv={type:"move"};class tc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,i),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const w0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},uo={h:0,s:0,l:0};function ec(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=vh(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const i=w0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Qt.workingToColorSpace(hn.copy(this),t),Math.round(te(hn.r*255,0,255))*65536+Math.round(te(hn.g*255,0,255))*256+Math.round(te(hn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(hn.copy(this),e);const i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=He){Qt.workingToColorSpace(hn.copy(this),t);const e=hn.r,i=hn.g,s=hn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(uo);const i=Ea(is.h,uo.h,e),s=Ea(is.s,uo.s,e),r=Ea(is.l,uo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new yt;yt.NAMES=w0;class bh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=i}clone(){return new bh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class R0 extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Zn=new L,Ii=new L,nc=new L,Li=new L,ir=new L,sr=new L,nf=new L,ic=new L,sc=new L,rc=new L,ac=new _e,oc=new _e,lc=new _e;class jn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),Ii.subVectors(i,e),nc.subVectors(t,e);const a=Zn.dot(Zn),o=Zn.dot(Ii),l=Zn.dot(nc),c=Ii.dot(Ii),u=Ii.dot(nc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Ii.subVectors(t,e),Zn.cross(Ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Zn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return jn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ir.subVectors(s,i),sr.subVectors(r,i),ic.subVectors(t,i);const l=ir.dot(ic),c=sr.dot(ic);if(l<=0&&c<=0)return e.copy(i);sc.subVectors(t,s);const u=ir.dot(sc),h=sr.dot(sc);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(ir,a);rc.subVectors(t,r);const p=ir.dot(rc),g=sr.dot(rc);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(sr,o);const f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return nf.subVectors(r,s),o=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(nf,o);const m=1/(f+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ri{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),fo.subVectors(this.max,Zr),rr.subVectors(t.a,Zr),ar.subVectors(t.b,Zr),or.subVectors(t.c,Zr),ss.subVectors(ar,rr),rs.subVectors(or,ar),Rs.subVectors(rr,or);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Rs.z,Rs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Rs.z,0,-Rs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Rs.y,Rs.x,0];return!cc(e,rr,ar,or,fo)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,rr,ar,or,fo))?!1:(po.crossVectors(ss,rs),e=[po.x,po.y,po.z],cc(e,rr,ar,or,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pi=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,ho=new ri,rr=new L,ar=new L,or=new L,ss=new L,rs=new L,Rs=new L,Zr=new L,fo=new L,po=new L,Cs=new L;function cc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cs.fromArray(n,r);const o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),u=i.dot(Cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const ke=new L,mo=new jt;let Rv=0;class Cn extends Es{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=y0,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.array)}}class C0 extends Cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class I0 extends Cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Pe extends Cn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Cv=new ri,Jr=new L,uc=new L;class oi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Cv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);const e=Jr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(uc)),this.expandByPoint(Jr.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Iv=0;const kn=new Gt,hc=new he,lr=new L,Dn=new ri,jr=new ri,Ze=new L;class nn extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yx(t)?I0:C0)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Dn.min,jr.min),Dn.expandByPoint(Ze),Ze.addVectors(Dn.max,jr.max),Dn.expandByPoint(Ze)):(Dn.expandByPoint(jr.min),Dn.expandByPoint(jr.max))}Dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ze.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(t,c),Ze.add(lr)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let y=0;y<i.count;y++)o[y]=new L,l[y]=new L;const u=new L,h=new L,d=new L,p=new jt,g=new jt,_=new jt,f=new L,m=new L;function v(y,S,I){c[y]=c[S]=c[I]=1,u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,I),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),_.fromBufferAttribute(r,I),h.sub(u),d.sub(u),g.sub(p),_.sub(p);const N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(f.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(N),o[y].add(f),o[S].add(f),o[I].add(f),l[y].add(m),l[S].add(m),l[I].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let y=0,S=w.length;y<S;++y){const I=w[y],N=I.start,B=I.count;for(let P=N,k=N+B;P<k;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new L,R=new L,A=new L,x=new L;function E(y){A.fromBufferAttribute(s,y),x.copy(A);const S=o[y];M.copy(S),M.sub(A.multiplyScalar(A.dot(S))).normalize(),R.crossVectors(x,S);const N=R.dot(l[y])<0?-1:1;a.setXYZW(y,M.x,M.y,M.z,N)}for(let y=0,S=i.count;y<S;++y)c[y]&&E(y);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[p++]}return new Cn(d,u,h)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=y0,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function sf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=wi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Mn=new L;class Eh{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?wl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Eh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.data.array)}}const dc=new L,Pv=new L,Dv=new kt;class ls{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=dc.subVectors(i,e).cross(Pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Dv.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Nv=0;class ii extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Tr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qm,this.blendDst=t0,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kl,this.stencilZFail=Kl,this.stencilZPass=Kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ls().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Di=new L,fc=new L,go=new L,_o=new L;class Rl{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fc.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),_o.copy(this.origin).sub(fc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(go),o=_o.dot(this.direction),l=-_o.dot(go),c=_o.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fc).addScaledVector(go,d),p}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);const i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,_=e.y-a.y,f=e.z-a.z,m=i.x-a.x,v=i.y-a.y,w=i.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(u);let x,E,y,S,I,N,B,P,k,q,z,et;if(M>=R&&M>=A?(y=l,N=h,k=g,et=m,l>=0?(x=c,E=u,S=d,I=p,B=_,P=f,q=v,z=w):(x=u,E=c,S=p,I=d,B=f,P=_,q=w,z=v)):R>=A?(y=c,N=d,k=_,et=v,c>=0?(x=u,E=l,S=p,I=h,B=f,P=g,q=w,z=m):(x=l,E=u,S=h,I=p,B=g,P=f,q=m,z=w)):(y=u,N=p,k=f,et=w,u>=0?(x=l,E=c,S=h,I=d,B=g,P=_,q=m,z=v):(x=c,E=l,S=d,I=h,B=_,P=g,q=v,z=m)),y===0)return null;const W=x/y,O=E/y,X=1/y,at=S-W*N,bt=I-O*N,K=B-W*k,it=P-O*k,xt=q-W*et,wt=z-O*et,pt=xt*it-wt*K,Ot=at*wt-bt*xt,ie=K*bt-it*at;if(s){if(pt<0||Ot<0||ie<0)return null}else if((pt<0||Ot<0||ie<0)&&(pt>0||Ot>0||ie>0))return null;const Rt=pt+Ot+ie;if(Rt===0)return null;const Bt=X*(pt*N+Ot*k+ie*et);return(Rt>0?Bt<0:Bt>0)?null:this.at(Bt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hi extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rf=new Gt,Is=new Rl,xo=new oi,af=new L,vo=new L,Mo=new L,yo=new L,pc=new L,So=new L,of=new L,bo=new L;class Yt extends he{constructor(t=new nn,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(pc.fromBufferAttribute(h,t),a?So.addScaledVector(pc,u):So.addScaledVector(pc.sub(e),u))}e.add(So)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(xo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(xo,af)===null||Is.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(rf.copy(r).invert(),Is.copy(t.ray).applyMatrix4(rf),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=w;M<R;M+=3){const A=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);s=Eo(this,m,t,i,c,u,h,A,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=o.getX(f),w=o.getX(f+1),M=o.getX(f+2);s=Eo(this,a,t,i,c,u,h,v,w,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),w=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=w;M<R;M+=3){const A=M,x=M+1,E=M+2;s=Eo(this,m,t,i,c,u,h,A,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=f,w=f+1,M=f+2;s=Eo(this,a,t,i,c,u,h,v,w,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Uv(n,t,e,i,s,r,a,o){let l;if(t.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===vs,o),l===null)return null;bo.copy(o),bo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:n}}function Eo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,vo),n.getVertexPosition(l,Mo),n.getVertexPosition(c,yo);const u=Uv(n,t,e,i,vo,Mo,yo,of);if(u){const h=new L;jn.getBarycoord(of,vo,Mo,yo,h),s&&(u.uv=jn.getInterpolatedAttribute(s,o,l,c,h,new jt)),r&&(u.uv1=jn.getInterpolatedAttribute(r,o,l,c,h,new jt)),a&&(u.normal=jn.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};jn.getNormal(vo,Mo,yo,d.normal),u.face=d,u.barycoord=h}return u}const Qr=new _e,lf=new _e,cf=new _e,Fv=new _e,uf=new Gt,To=new L,mc=new oi,hf=new Gt,gc=new Rl;class Ov extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hd,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,To),this.boundingSphere.expandByPoint(To)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),t.ray.intersectsSphere(mc)!==!1&&(hf.copy(s).invert(),gc.copy(t.ray).applyMatrix4(hf),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fx?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;lf.fromBufferAttribute(s.attributes.skinIndex,t),cf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Qr.copy(e),e.set(0,0,0,0)):(Qr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=cf.getComponent(r);if(a!==0){const o=lf.getComponent(r);uf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Fv.copy(Qr).applyMatrix4(uf),a)}}return e.isVector4&&(e.w=Qr.w),e.applyMatrix4(this.bindMatrixInverse)}}class L0 extends he{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Th extends Xe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ve,u=Ve,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const df=new Gt,Bv=new Gt;class Ah{constructor(t=[],e=[]){this.uuid=wi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:Bv;df.multiplyMatrices(o,e[r]),df.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ah(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Th(e,t,t,ti,$n);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let a=e[r];a===void 0&&(Pt("Skeleton: No bone found with UUID:",r),a=new L0),this.bones.push(a),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=i[s];t.boneInverses.push(o.toArray())}return t}}class ka extends Cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cr=new Gt,ff=new Gt,Ao=[],pf=new ri,zv=new Gt,ta=new Yt,ea=new oi;class Ta extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ka(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cr),pf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(pf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cr),ea.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),t.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),ff.multiplyMatrices(i,cr),ta.matrixWorld=ff,ta.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){const l=Ao[a];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Th(new Float32Array(s*this.count),s,this.count,ph,$n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ls=new oi,kv=new jt(.5,.5),wo=new L;class Ha{constructor(t=new ls,e=new ls,i=new ls,s=new ls,r=new ls,a=new ls){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ei,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],v=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,m-g,R-v).normalize(),s[1].setComponents(c+a,p+u,m+g,R+v).normalize(),s[2].setComponents(c+o,p+h,m+_,R+w).normalize(),s[3].setComponents(c-o,p-h,m-_,R-w).normalize(),i)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,p-d,m-f,R-M).normalize();else if(s[4].setComponents(c-l,p-d,m-f,R-M).normalize(),e===ei)s[5].setComponents(c+l,p+d,m+f,R+M).normalize();else if(e===Ba)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);const e=kv.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mf=new Gt;class wh{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ha),i[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ha),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new wh().copy(this)}}class P0 extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ml=new L,gl=new L,gf=new Gt,na=new Rl,Ro=new oi,_c=new L,_f=new L;class Rh extends he{constructor(t=new nn,e=new P0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ml.fromBufferAttribute(e,s-1),gl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ml.distanceTo(gl);t.setAttribute("lineDistance",new Pe(i,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;gf.copy(s).invert(),na.copy(t.ray).applyMatrix4(gf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=u.getX(_),v=u.getX(_+1),w=Co(this,t,na,l,m,v,_);w&&e.push(w)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(p),m=Co(this,t,na,l,_,f,g-1);m&&e.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=Co(this,t,na,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Co(this,t,na,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Co(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(ml.fromBufferAttribute(o,s),gl.fromBufferAttribute(o,r),e.distanceSqToSegment(ml,gl,_c,_f)>i)return;_c.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:_f.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const xf=new L,vf=new L;class Hv extends Rh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)xf.fromBufferAttribute(e,s),vf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+xf.distanceTo(vf);t.setAttribute("lineDistance",new Pe(i,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gv extends Rh{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class D0 extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mf=new Gt,Cu=new Rl,Io=new oi,Lo=new L;class Ch extends he{constructor(t=new nn,e=new D0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;Mf.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(Mf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const f=c.getX(g);Lo.fromBufferAttribute(h,f),yf(Lo,f,l,s,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,_=p;g<_;g++)Lo.fromBufferAttribute(h,g),yf(Lo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yf(n,t,e,i,s,r,a){const o=Cu.distanceSqToPoint(n);if(o<e){const l=new L;Cu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class N0 extends Xe{constructor(t=[],e=Ur,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ih extends Xe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Br extends Xe{constructor(t,e,i=yi,s,r,a,o=Ve,l=Ve,c,u=Ms,h=1){if(u!==Ms&&u!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class U0 extends Br{constructor(t,e=yi,i=Ur,s,r,a=Ve,o=Ve,l,c=Ms){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class F0 extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ei extends nn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(h,2));function g(_,f,m,v,w,M,R,A,x,E,y){const S=M/x,I=R/E,N=M/2,B=R/2,P=A/2,k=x+1,q=E+1;let z=0,et=0;const W=new L;for(let O=0;O<q;O++){const X=O*I-B;for(let at=0;at<k;at++){const bt=at*S-N;W[_]=bt*v,W[f]=X*w,W[m]=P,c.push(W.x,W.y,W.z),W[_]=0,W[f]=0,W[m]=A>0?1:-1,u.push(W.x,W.y,W.z),h.push(at/x),h.push(1-O/E),z+=1}}for(let O=0;O<E;O++)for(let X=0;X<x;X++){const at=d+X+k*O,bt=d+X+k*(O+1),K=d+(X+1)+k*(O+1),it=d+(X+1)+k*O;l.push(at,bt,it),l.push(bt,K,it),et+=6}o.addGroup(p,et,y),p+=et,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Aa extends nn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,p=2*h+d,g=i*2+r,_=s+1,f=new L,m=new L;for(let v=0;v<=g;v++){let w=0,M=0,R=0,A=0;if(v<=i){const y=v/i,S=y*Math.PI/2;M=-u-t*Math.cos(S),R=t*Math.sin(S),A=-t*Math.cos(S),w=y*h}else if(v<=i+r){const y=(v-i)/r;M=-u+y*e,R=t,A=0,w=h+y*d}else{const y=(v-i-r)/i,S=y*Math.PI/2;M=u+t*Math.sin(S),R=t*Math.cos(S),A=t*Math.sin(S),w=h+d+y*h}const x=Math.max(0,Math.min(1,w/p));let E=0;v===0?E=.5/s:v===g&&(E=-.5/s);for(let y=0;y<=s;y++){const S=y/s,I=S*Math.PI*2,N=Math.sin(I),B=Math.cos(I);m.x=-R*B,m.y=M,m.z=R*N,o.push(m.x,m.y,m.z),f.set(-R*B,A,R*N),f.normalize(),l.push(f.x,f.y,f.z),c.push(S+E,x)}if(v>0){const y=(v-1)*_;for(let S=0;S<s;S++){const I=y+S,N=y+S+1,B=v*_+S,P=v*_+S+1;a.push(I,N,B),a.push(N,P,B)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Vs extends nn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const _=[],f=i/2;let m=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Pe(h,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2));function v(){const M=new L,R=new L;let A=0;const x=(e-t)/i;for(let E=0;E<=r;E++){const y=[],S=E/r,I=S*(e-t)+t;for(let N=0;N<=s;N++){const B=N/s,P=B*l+o,k=Math.sin(P),q=Math.cos(P);R.x=I*k,R.y=-S*i+f,R.z=I*q,h.push(R.x,R.y,R.z),M.set(k,x,q).normalize(),d.push(M.x,M.y,M.z),p.push(B,1-S),y.push(g++)}_.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){const S=_[y][E],I=_[y+1][E],N=_[y+1][E+1],B=_[y][E+1];(t>0||y!==0)&&(u.push(S,I,B),A+=3),(e>0||y!==r-1)&&(u.push(I,N,B),A+=3)}c.addGroup(m,A,0),m+=A}function w(M){const R=g,A=new jt,x=new L;let E=0;const y=M===!0?t:e,S=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,f*S,0),d.push(0,S,0),p.push(.5,.5),g++;const I=g;for(let N=0;N<=s;N++){const P=N/s*l+o,k=Math.cos(P),q=Math.sin(P);x.x=y*q,x.y=f*S,x.z=y*k,h.push(x.x,x.y,x.z),d.push(0,S,0),A.x=k*.5+.5,A.y=q*.5*S+.5,p.push(A.x,A.y),g++}for(let N=0;N<s;N++){const B=R+N,P=I+N;M===!0?u.push(P,P+1,B):u.push(P+1,P,B),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ki extends Vs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ki(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yi extends nn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,p=[],g=[],_=[],f=[];for(let m=0;m<u;m++){const v=m*d-a;for(let w=0;w<c;w++){const M=w*h-r;g.push(M,-v,0),_.push(0,0,1),f.push(w/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const w=v+c*m,M=v+c*(m+1),R=v+1+c*(m+1),A=v+1+c*m;p.push(w,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gi extends nn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new L,d=new L,p=[],g=[],_=[],f=[];for(let m=0;m<=i;m++){const v=[],w=m/i,M=a+w*o,R=t*Math.cos(M),A=Math.sqrt(t*t-R*R);let x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const y=E/e,S=s+y*r;h.x=-A*Math.cos(S),h.y=R,h.z=A*Math.sin(S),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),f.push(y+x,1-w),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const w=u[m][v+1],M=u[m][v],R=u[m+1][v],A=u[m+1][v+1];(m!==0||a>0)&&p.push(w,M,A),(m!==i-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vi extends nn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new L,p=new L,g=new L;for(let _=0;_<=i;_++){const f=a+_/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(t+e*Math.cos(f))*Math.cos(v),p.y=(t+e*Math.cos(f))*Math.sin(v),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){const m=(s+1)*_+f-1,v=(s+1)*(_-1)+f-1,w=(s+1)*(_-1)+f,M=(s+1)*_+f;l.push(m,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function zr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Sf(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Sf(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function yn(n){const t={};for(let e=0;e<n.length;e++){const i=zr(n[e]);for(const s in i)t[s]=i[s]}return t}function Sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function O0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Wv={clone:zr,merge:yn};var Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=Vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class qv extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ys extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class li extends ys{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Iu extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=uh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kv extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yv extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function cs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ha(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Zv(n){function t(s,r){return n[s]-n[r]}const e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function bf(n,t,e){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=n[o+l]}return s}function Jv(n,t,e,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=n[s++];while(r!==void 0)}class Vr{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){const o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class jv extends Vr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(t,e,i){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _r:r=t,o=2*e-i;break;case hl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _r:a=t,l=2*i-e;break;case hl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}const c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-p)*f+(1.5+p)*_+.5*g,M=p*f-p*_;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+v*a[c+R]+w*a[l+R]+M*a[h+R];return r}}class B0 extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class Qv extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class tM extends Vr{interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(i-e)/(s-e),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}const d=o*2,p=t-1;for(let g=0;g!==o;++g){const _=a[c+g],f=a[l+g],m=p*d+g*2,v=h[m],w=h[m+1],M=t*d+g*2,R=u[M],A=u[M+1],x=nM(i,e,v,R,s);r[g]=z0(x,_,w,A,f)}return r}}function z0(n,t,e,i,s){const r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function eM(n,t,e,i,s){const r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function nM(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){const o=z0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;const l=eM(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ci{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cs(e,this.TimeBufferType),this.values=cs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cs(t.times,Array),values:cs(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ha(t.settings)&&(i.settings={inTangents:cs(t.settings.inTangents,Array),outTangents:cs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new B0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new tM(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break;case Gd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return ql;case this.InterpolantFactoryMethodBezier:return Gd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ha(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ha(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zx(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ql,r=t.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{const h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){const _=e[h+g];if(_!==e[d+g]||_!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const h=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Ef(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Tf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Oa;class Wr extends ci{constructor(t,e,i){super(t,e,i)}}Wr.prototype.ValueTypeName="bool";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Fa;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;class k0 extends ci{constructor(t,e,i,s){super(t,e,i,s)}}k0.prototype.ValueTypeName="color";class Ga extends ci{constructor(t,e,i,s){super(t,e,i,s)}}Ga.prototype.ValueTypeName="number";class iM extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e);let c=t*o;for(let u=c+o;c!==u;c+=4)Qe.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Va extends ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new iM(this.times,this.values,this.getValueSize(),t)}}Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;class Xr extends ci{constructor(t,e,i){super(t,e,i)}}Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Fa;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class _l extends ci{constructor(t,e,i,s){super(t,e,i,s)}}_l.prototype.ValueTypeName="vector";class Lu{constructor(t="",e=-1,i=[],s=xh){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(rM(i[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(ci.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(t,e,i,s){const r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=Zv(l);l=bf(l,1,u),c=bf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ga(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,i));return a}resetDuration(){const t=this.tracks;let e=0;for(let i=0,s=t.length;i!==s;++i){const r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function sM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ga;case"vector":case"vector2":case"vector3":case"vector4":return _l;case"color":return k0;case"quaternion":return Va;case"bool":case"boolean":return Wr;case"string":return Xr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function rM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=sM(n.type);if(n.times===void 0){const i=[],s=[];Jv(n.keys,i,s,"value"),n.times=i,n.values=s}let e;return t.parse!==void 0?e=t.parse(n):e=new t(n.name,n.times,n.values,n.interpolation),ha(n.settings)&&(e.settings={inTangents:cs(n.settings.inTangents,Float32Array),outTangents:cs(n.settings.outTangents,Float32Array)}),e}const Wi={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Af(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Af(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Af(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class aM{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const oM=new aM;class $r{constructor(t){this.manager=t!==void 0?t:oM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}$r.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ni={};class lM extends Error{constructor(t,e){super(t),this.response=e}}class H0 extends $r{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Wi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ni[t]!==void 0){Ni[t].push({onLoad:e,onProgress:i,onError:s});return}Ni[t]=[],Ni[t].push({onLoad:e,onProgress:i,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ni[t],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let _=0;const f=new ReadableStream({start(m){v();function v(){h.read().then(({done:w,value:M})=>{if(w)m.close();else{_+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let A=0,x=u.length;A<x;A++){const E=u[A];E.onProgress&&E.onProgress(R)}m.enqueue(M),v()}},w=>{m.error(w)})}}});return new Response(f)}else throw new lM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Wi.add(`file:${t}`,c);const u=Ni[t];delete Ni[t];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Ni[t];if(u===void 0)throw this.manager.itemError(t),c;delete Ni[t];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ur=new WeakMap;class cM extends $r{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Wi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=ur.get(a);h===void 0&&(h=[],ur.set(a,h)),h.push({onLoad:e,onError:s})}return a}const o=za("img");function l(){u(),e&&e(this);const h=ur.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}ur.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Wi.remove(`image:${t}`);const d=ur.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(h)}ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class G0 extends $r{constructor(t){super(t)}load(t,e,i,s){const r=new Xe,a=new cM(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Cl extends he{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class uM extends Cl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const xc=new Gt,wf=new L,Rf=new L;class Lh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ba||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Po=new L,Do=new Qe,ui=new L;class V0 extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Po,Do,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Do,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Po,Do,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Do,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const as=new L,Cf=new jt,If=new jt;class wn extends V0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,If),e.subVectors(If,Cf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ba*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class hM extends Lh{constructor(){super(new wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class dM extends Cl{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class fM extends Lh{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}}class pM extends Cl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ph extends V0{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mM extends Lh{constructor(){super(new Ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pu extends Cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new mM}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class wa{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class gM extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const vc=new WeakMap;class _M extends $r{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Wi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{vc.has(a)===!0?(s&&s(vc.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Wi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),vc.set(l,c),Wi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Wi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hr=-90,dr=1;class Du extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(hr,dr,t,e);s.layers=this.layers,this.add(s);const r=new wn(hr,dr,t,e);r.layers=this.layers,this.add(r);const a=new wn(hr,dr,t,e);a.layers=this.layers,this.add(a);const o=new wn(hr,dr,t,e);o.layers=this.layers,this.add(o);const l=new wn(hr,dr,t,e);l.layers=this.layers,this.add(l);const c=new wn(hr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class xM extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class vM{constructor(t,e,i){this.binding=t,this.valueSize=i;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const i=this.buffer,s=this.valueSize,r=t*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,i=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(i,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,i=this.valueSize,s=i*this._origIndex;t.getValue(e,s);for(let r=i,a=s;r!==a;++r)e[r]=e[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[i+a]}_slerp(t,e,i,s){Qe.slerpFlat(t,e,t,e,t,i,s)}_slerpAdditive(t,e,i,s,r){const a=this._workIndex*r;Qe.multiplyQuaternionsFlat(t,a,t,e,t,i),Qe.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,i,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=e+o;t[l]=t[l]*a+t[i+o]*s}}_lerpAdditive(t,e,i,s,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[i+a]*s}}}const Dh="\\[\\]\\.:\\/",MM=new RegExp("["+Dh+"]","g"),Nh="[^"+Dh+"]",yM="[^"+Dh.replace("\\.","")+"]",SM=/((?:WC+[\/:])*)/.source.replace("WC",Nh),bM=/(WCOD+)?/.source.replace("WCOD",yM),EM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),TM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),AM=new RegExp("^"+SM+bM+EM+TM+"$"),wM=["material","materials","bones","map"];class RM{constructor(t,e,i){const s=i||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class ce{constructor(t,e,i){this.path=e,this.parsedPath=i||ce.parseTrackName(e),this.node=ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new ce.Composite(t,e,i):new ce(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(MM,"")}static parseTrackName(t){const e=AM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);wM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ce.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[s];if(a===void 0){const c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ce.Composite=RM;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class CM{constructor(t,e,i=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=s;const r=e.tracks,a=r.length,o=new Array(a),l={endingStart:gr,endingEnd:gr};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=g0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){const s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zx:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case xh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(t)[0];e*=s,t>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(t)[0];e*=s,t>i.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,i=this.loop;let s=this.time+t,r=this._loopCount;const a=i===Bx;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(i===Ox){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){const o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,i){const s=this._interpolantSettings;i?(s.endingStart=_r,s.endingEnd=_r):(t?s.endingStart=this.zeroSlopeAtStart?_r:gr:s.endingStart=hl,e?s.endingEnd=this.zeroSlopeAtEnd?_r:gr:s.endingEnd=hl)}_scheduleFading(t,e,i){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=i,this}}const IM=new Float32Array(1);class LM extends Es{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){const i=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],p=d.name;let g=u[p];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}const _=e&&e._propertyBindings[h].binding.parsedPath;g=new vM(ce.create(i,p,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const i=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,i)}const e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){const r=e[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){const s=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot[i]=t}_removeInactiveAction(t){const e=this._actions,i=e[e.length-1],s=t._cacheIndex;i._cacheIndex=s,e[s]=i,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;const h=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){const r=e[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,i=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_takeBackAction(t){const e=this._actions,i=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_addInactiveBinding(t,e,i){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[e];a===void 0&&(a={},s[e]=a),a[i]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,i=t.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(t){const e=this._bindings,i=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_takeBackBinding(t){const e=this._bindings,i=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=i,e[i]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let i=t[e];return i===void 0&&(i=new B0(new Float32Array(2),new Float32Array(2),1,IM),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){const e=this._controlInterpolants,i=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=i,e[i]=r}clipAction(t,e,i){const s=e||this._root,r=s.uuid;let a=typeof t=="string"?Lu.findByName(s,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=xh),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new CM(this,a,e,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(t,e){const i=e||this._root,s=i.uuid,r=typeof t=="string"?Lu.findByName(i,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;const e=this._actions,i=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(s,t,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,i=t.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(t){const e=t.uuid,i=this._actionsByClip;for(const a in i){const o=i[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function Lf(n,t,e,i){const s=PM(i);switch(e){case p0:return n*t;case ph:return n*t/s.components*s.byteLength;case mh:return n*t/s.components*s.byteLength;case $s:return n*t*2/s.components*s.byteLength;case gh:return n*t*2/s.components*s.byteLength;case m0:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case _h:return n*t*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:case eu:return Math.max(n,16)*Math.max(t,8)/4;case jc:case tu:return Math.max(n,8)*Math.max(t,8)/2;case nu:case iu:case ru:case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case su:case cl:case ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Su:case bu:case Eu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tu:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ul:case wu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function PM(n){switch(n){case Nn:case u0:return{byteLength:1,components:1};case Ua:case h0:case Si:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case yi:case hh:case $n:return{byteLength:4,components:1};case d0:case f0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ch}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ch);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function W0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function DM(n){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var NM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UM=`#ifdef USE_ALPHAHASH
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
#endif`,FM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kM=`#ifdef USE_AOMAP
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
#endif`,HM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GM=`#ifdef USE_BATCHING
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
#endif`,VM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$M=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qM=`#ifdef USE_IRIDESCENCE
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
#endif`,KM=`#ifdef USE_BUMPMAP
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
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iy=`#define PI 3.141592653589793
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
} // validated`,sy=`vec3 transformedNormal = objectNormal;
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
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,My=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Ly=`uniform sampler2D dfgLUT;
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
}`,Py=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ky=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`#ifdef USE_MORPHTARGETS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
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
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_S=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xS=`float getShadowMask() {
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
}`,vS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MS=`#ifdef USE_SKINNING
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
#endif`,yS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SS=`#ifdef USE_SKINNING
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
#endif`,bS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ES=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NS=`uniform sampler2D t2D;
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`uniform float backgroundBlurriness;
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`#include <common>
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
}`,kS=`#if DEPTH_PACKING == 3200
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
}`,HS=`#define DISTANCE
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
}`,GS=`#define DISTANCE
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
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`uniform float scale;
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
}`,$S=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,KS=`uniform vec3 diffuse;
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
}`,YS=`#define LAMBERT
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
}`,ZS=`#define LAMBERT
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
}`,JS=`#define MATCAP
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
}`,jS=`#define MATCAP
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
}`,QS=`#define NORMAL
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
}`,tb=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,nb=`#define PHONG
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
}`,ib=`#define STANDARD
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
}`,sb=`#define STANDARD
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
}`,rb=`#define TOON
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
}`,ab=`#define TOON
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
}`,ob=`uniform float size;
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,ub=`uniform vec3 color;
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
}`,hb=`uniform float rotation;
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
}`,db=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:NM,alphahash_pars_fragment:UM,alphamap_fragment:FM,alphamap_pars_fragment:OM,alphatest_fragment:BM,alphatest_pars_fragment:zM,aomap_fragment:kM,aomap_pars_fragment:HM,batching_pars_vertex:GM,batching_vertex:VM,begin_vertex:WM,beginnormal_vertex:XM,bsdfs:$M,iridescence_fragment:qM,bumpmap_pars_fragment:KM,clipping_planes_fragment:YM,clipping_planes_pars_fragment:ZM,clipping_planes_pars_vertex:JM,clipping_planes_vertex:jM,color_fragment:QM,color_pars_fragment:ty,color_pars_vertex:ey,color_vertex:ny,common:iy,defaultnormal_vertex:sy,displacementmap_pars_vertex:ry,displacementmap_vertex:ay,emissivemap_fragment:oy,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:uy,envmap_fragment:hy,envmap_common_pars_fragment:dy,envmap_pars_fragment:fy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ty,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:_y,fog_fragment:xy,fog_pars_fragment:vy,gradientmap_pars_fragment:My,lightmap_pars_fragment:yy,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:by,lights_pars_begin:Ey,lights_toon_fragment:Ay,lights_toon_pars_fragment:wy,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Iy,lights_physical_pars_fragment:Ly,lights_fragment_begin:Py,lights_fragment_maps:Dy,lights_fragment_end:Ny,lightprobes_pars_fragment:Uy,logdepthbuf_fragment:Fy,logdepthbuf_pars_fragment:Oy,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:zy,map_fragment:ky,map_pars_fragment:Hy,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:$y,morphcolor_vertex:qy,morphnormal_vertex:Ky,morphtarget_pars_vertex:Yy,morphtarget_vertex:Zy,normal_fragment_begin:Jy,normal_fragment_maps:jy,normal_pars_fragment:Qy,normal_pars_vertex:tS,normal_vertex:eS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:sS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:aS,opaque_fragment:oS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:uS,dithering_fragment:hS,dithering_pars_fragment:dS,roughnessmap_fragment:fS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:_S,shadowmask_pars_fragment:xS,skinbase_vertex:vS,skinning_pars_vertex:MS,skinning_vertex:yS,skinnormal_vertex:SS,specularmap_fragment:bS,specularmap_pars_fragment:ES,tonemapping_fragment:TS,tonemapping_pars_fragment:AS,transmission_fragment:wS,transmission_pars_fragment:RS,uv_pars_fragment:CS,uv_pars_vertex:IS,uv_vertex:LS,worldpos_vertex:PS,background_vert:DS,background_frag:NS,backgroundCube_vert:US,backgroundCube_frag:FS,cube_vert:OS,cube_frag:BS,depth_vert:zS,depth_frag:kS,distance_vert:HS,distance_frag:GS,equirect_vert:VS,equirect_frag:WS,linedashed_vert:XS,linedashed_frag:$S,meshbasic_vert:qS,meshbasic_frag:KS,meshlambert_vert:YS,meshlambert_frag:ZS,meshmatcap_vert:JS,meshmatcap_frag:jS,meshnormal_vert:QS,meshnormal_frag:tb,meshphong_vert:eb,meshphong_frag:nb,meshphysical_vert:ib,meshphysical_frag:sb,meshtoon_vert:rb,meshtoon_frag:ab,points_vert:ob,points_frag:lb,shadow_vert:cb,shadow_frag:ub,sprite_vert:hb,sprite_frag:db},Mt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},pi={basic:{uniforms:yn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:yn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:yn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:yn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:yn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:yn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:yn([Mt.points,Mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:yn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:yn([Mt.common,Mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:yn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:yn([Mt.sprite,Mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:yn([Mt.common,Mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:yn([Mt.lights,Mt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};pi.physical={uniforms:yn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const No={r:0,b:0,g:0},fb=new Gt,X0=new kt;X0.set(-1,0,0,0,1,0,0,0,1);function pb(n,t,e,i,s,r){const a=new yt(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){const M=v.backgroundBlurriness>0;w=t.get(w,M)}return w}function g(v){let w=!1;const M=p(v);M===null?f(a,o):M&&M.isColor&&(f(M,1),w=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,w){const M=p(w);M&&M.isCubeTexture?(c===void 0&&(c=new Yt(new Ei(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:zr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fb.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(X0),c.material.toneMapped=Qt.getTransfer(M.colorSpace)!==pe,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Yt(new Yi(2,2),new On({name:"BackgroundMaterial",uniforms:zr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,w){v.getRGB(No,O0(n)),e.buffers.color.setClear(No.r,No.g,No.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:g,addToRenderList:_,dispose:m}}function mb(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(I,N,B,P,k){let q=!1;const z=h(I,P,B,N);r!==z&&(r=z,c(r.object)),q=p(I,P,B,k),q&&g(I,P,B,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(I,N,B,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,N,B,P){const k=P.wireframe===!0;let q=i[N.id];q===void 0&&(q={},i[N.id]=q);const z=I.isInstancedMesh===!0?I.id:0;let et=q[z];et===void 0&&(et={},q[z]=et);let W=et[B.id];W===void 0&&(W={},et[B.id]=W);let O=W[k];return O===void 0&&(O=d(l()),W[k]=O),O}function d(I){const N=[],B=[],P=[];for(let k=0;k<e;k++)N[k]=0,B[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,N,B,P){const k=r.attributes,q=N.attributes;let z=0;const et=B.getAttributes();for(const W in et)if(et[W].location>=0){const X=k[W];let at=q[W];if(at===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),X===void 0||X.attribute!==at||at&&X.data!==at.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(I,N,B,P){const k={},q=N.attributes;let z=0;const et=B.getAttributes();for(const W in et)if(et[W].location>=0){let X=q[W];X===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));const at={};at.attribute=X,X&&X.data&&(at.data=X.data),k[W]=at,z++}r.attributes=k,r.attributesNum=z,r.index=P}function _(){const I=r.newAttributes;for(let N=0,B=I.length;N<B;N++)I[N]=0}function f(I){m(I,0)}function m(I,N){const B=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;B[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),k[I]!==N&&(n.vertexAttribDivisor(I,N),k[I]=N)}function v(){const I=r.newAttributes,N=r.enabledAttributes;for(let B=0,P=N.length;B<P;B++)N[B]!==I[B]&&(n.disableVertexAttribArray(B),N[B]=0)}function w(I,N,B,P,k,q,z){z===!0?n.vertexAttribIPointer(I,N,B,k,q):n.vertexAttribPointer(I,N,B,P,k,q)}function M(I,N,B,P){_();const k=P.attributes,q=B.getAttributes(),z=N.defaultAttributeValues;for(const et in q){const W=q[et];if(W.location>=0){let O=k[et];if(O===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){const X=O.normalized,at=O.itemSize,bt=t.get(O);if(bt===void 0)continue;const K=bt.buffer,it=bt.type,xt=bt.bytesPerElement,wt=it===n.INT||it===n.UNSIGNED_INT||O.gpuType===hh;if(O.isInterleavedBufferAttribute){const pt=O.data,Ot=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ie=O.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt,pt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)f(W.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Rt=0;Rt<W.locationSize;Rt++)w(W.location+Rt,at/W.locationSize,it,X,Ot*xt,(ie+at/W.locationSize*Rt)*xt,wt)}else{if(O.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt,O.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let pt=0;pt<W.locationSize;pt++)w(W.location+pt,at/W.locationSize,it,X,at*xt,at/W.locationSize*pt*xt,wt)}}else if(z!==void 0){const X=z[et];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(W.location,X);break;case 3:n.vertexAttrib3fv(W.location,X);break;case 4:n.vertexAttrib4fv(W.location,X);break;default:n.vertexAttrib1fv(W.location,X)}}}}v()}function R(){y();for(const I in i){const N=i[I];for(const B in N){const P=N[B];for(const k in P){const q=P[k];for(const z in q)u(q[z].object),delete q[z];delete P[k]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;const N=i[I.id];for(const B in N){const P=N[B];for(const k in P){const q=P[k];for(const z in q)u(q[z].object),delete q[z];delete P[k]}}delete i[I.id]}function x(I){for(const N in i){const B=i[N];for(const P in B){const k=B[P];if(k[I.id]===void 0)continue;const q=k[I.id];for(const z in q)u(q[z].object),delete q[z];delete k[I.id]}}}function E(I){for(const N in i){const B=i[N],P=I.isInstancedMesh===!0?I.id:0,k=B[P];if(k!==void 0){for(const q in k){const z=k[q];for(const et in z)u(z[et].object),delete z[et];delete k[q]}delete B[P],Object.keys(B).length===0&&delete i[N]}}}function y(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function gb(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _b(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ti&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const E=x===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==$n&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Pt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:A}}function xb(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ls,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const v=r?0:i,w=v*4;let M=m.clippingState||null;l.value=M,M=u(g,d,w,p);for(let R=0;R!==w;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const m=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,M=p;w!==_;++w,M+=4)a.copy(h[w]).applyMatrix4(v,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}class Uh extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new N0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Er});r.uniforms.tEquirect.value=e;const a=new Yt(s,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=tn),new Du(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Pf=256,vb=3,Mb=20,$0=256,q0=16,yb=3,Sb=new L,bb=new yt;class xl{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Du(1,10,null),this._boxMesh=new Yt(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Sb}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(bb));const f=new Du(i,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,E0(t))}_fromTexture(t,e){t.mapping===Ur||t.mapping===Na?this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Df(t,!1,!1),i=Math.log2(t)-vb;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Df(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ur||t.mapping===Na?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eb(),this._integrationMaterial=Tb());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/q0);for(let a=0;a<=i;a++){const o=xl.lodToRoughness(a,i);if(a>i-yb)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/($0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ab());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function Df(n,t,e){return new Uh(n,{minFilter:Qn,generateMipmaps:t,type:Si,colorSpace:Fn,depthBuffer:e})}function Qa(n,t,e){return new On({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:bn,blending:Er,depthTest:!1,depthWrite:!1})}function Eb(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$0}u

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
	`)}function Tb(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:q0}},`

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
	`)}function Ab(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mb}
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
	`)}function Nf(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wb(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Xl||p===$l)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Uh(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===Xl||p===$l,_=p===Ur||p===Na;if(g||_){let f=e.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new xl(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{const v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new xl(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===Xl?d.mapping=Ur:p===$l&&(d.mapping=Na),d}function l(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Rb(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ar("WebGLRenderer: "+i+" extension not supported."),s}}}function Cb(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(g){const _=g.attributes;for(const f in _)t.update(_[f],n.ARRAY_BUFFER)}function h(g){const _=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const v=_!==null?_.array.length:f.array.length/3-1,w=f.count>=65535?I0:C0,M=new w(Math.ceil(v/3)*6,1),R=M.array;if(_!==null){const x=_.array;m=_.version;for(let E=0,y=0;E<v;E+=3){const S=x[E+0],I=x[E+1],N=x[E+2];R[y++]=S,R[y++]=I,R[y++]=I,R[y++]=N,R[y++]=N,R[y++]=S}}else{m=f.version;for(let x=0,E=0;x<v;x+=3){const y=x+0,S=x+1,I=x+2;R[E++]=y,R[E++]=S,R[E++]=S,R[E++]=I,R[E++]=I,R[E++]=y}}M.version=m;const A=r.get(g);A&&t.remove(A),r.set(g,M)}function d(g){const _=r.get(g);if(_){const f=g.index;f!==null&&_.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Ib(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),e.update(d,i,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let _=0;for(let f=0;f<p;f++)_+=d[f];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Lb(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pb(n,t,e){const i=new WeakMap,s=new _e;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let y=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const A=new Float32Array(M*R*4*h),x=new T0(A,M,R,h);x.type=$n,x.needsUpdate=!0;const E=w*4;for(let S=0;S<h;S++){const I=f[S],N=m[S],B=v[S],P=M*R*4*S;for(let k=0;k<I.count;k++){const q=k*E;p===!0&&(s.fromBufferAttribute(I,k),A[P+q+0]=s.x,A[P+q+1]=s.y,A[P+q+2]=s.z,A[P+q+3]=0),g===!0&&(s.fromBufferAttribute(N,k),A[P+q+4]=s.x,A[P+q+5]=s.y,A[P+q+6]=s.z,A[P+q+7]=0),_===!0&&(s.fromBufferAttribute(B,k),A[P+q+8]=s.x,A[P+q+9]=s.y,A[P+q+10]=s.z,A[P+q+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new jt(M,R)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Db(n,t,e,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const Nb={[e0]:"LINEAR_TONE_MAPPING",[n0]:"REINHARD_TONE_MAPPING",[i0]:"CINEON_TONE_MAPPING",[s0]:"ACES_FILMIC_TONE_MAPPING",[a0]:"AGX_TONE_MAPPING",[o0]:"NEUTRAL_TONE_MAPPING",[r0]:"CUSTOM_TONE_MAPPING"};function Ub(n,t,e,i,s,r){const a=new vi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new nn;u.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pe([0,2,0,0,2,0],2));const h=new qv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(u,h),p=new Ph(-1,1,1,-1,0,1);let g=null,_=null,f=!1,m,v=null,w=[],M=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let x=0;x<w.length;x++){const E=w[x];E.setSize&&E.setSize(R,A)}},this.setEffects=function(R){w=R,M=w.length>0&&w[0].isRenderPass===!0;const A=a.width,x=a.height;w.length>0&&o===null&&(o=new vi(A,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new vi(A,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&w.some(y=>y.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Br(A,x),r===!0&&(c.format=fs,c.type=Fr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let y=0;y<w.length;y++){const S=w[y];S.setSize&&S.setSize(A,x),E&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(c)}},this.begin=function(R,A){if(f||R.toneMapping===qi&&w.length===0)return!1;if(v=A,A!==null){const x=A.width,E=A.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return M===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=m,f=!0;let x=a,E=o;for(let y=0;y<w.length;y++){const S=w[y];S.enabled!==!1&&(S.render(R,E,x,A),S.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,h.defines={},Qt.getTransfer(g)===pe&&(h.defines.SRGB_TRANSFER="");const y=Nb[_];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(v),R.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const K0=new Xe,Y0=new Br(1,1),Z0=new U0(1),J0=new T0,j0=new Mv,Q0=new N0,Ff=[],Of=[],Bf=new Float32Array(16),zf=new Float32Array(9),kf=new Float32Array(4);function qr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Il(n,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fb(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ob(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function Bb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function zb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function kb(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;kf.set(i),n.uniformMatrix2fv(this.addr,!1,kf),qe(e,i)}}function Hb(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;zf.set(i),n.uniformMatrix3fv(this.addr,!1,zf),qe(e,i)}}function Gb(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;Bf.set(i),n.uniformMatrix4fv(this.addr,!1,Bf),qe(e,i)}}function Vb(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function Xb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function $b(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function qb(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function Yb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function Zb(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function Ll(n){return n.version===0&&(n.compareFunction=M0,n.needsUpdate=!0),n}function Jb(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ll(Y0):r=K0,e.setTexture2D(t||r,s)}function jb(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||j0,s)}function Qb(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ll(Z0):r=Q0,e.setTextureCube(t||r,s)}function tE(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||J0,s)}function eE(n){switch(n){case 5126:return Fb;case 35664:return Ob;case 35665:return Bb;case 35666:return zb;case 35674:return kb;case 35675:return Hb;case 35676:return Gb;case 5124:case 35670:return Vb;case 35667:case 35671:return Wb;case 35668:case 35672:return Xb;case 35669:case 35673:return $b;case 5125:return qb;case 36294:return Kb;case 36295:return Yb;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Jb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return tE}}function nE(n,t){n.uniform1fv(this.addr,t)}function iE(n,t){const e=qr(t,this.size,2);n.uniform2fv(this.addr,e)}function sE(n,t){const e=qr(t,this.size,3);n.uniform3fv(this.addr,e)}function rE(n,t){const e=qr(t,this.size,4);n.uniform4fv(this.addr,e)}function aE(n,t){const e=qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function oE(n,t){const e=qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lE(n,t){const e=qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cE(n,t){n.uniform1iv(this.addr,t)}function uE(n,t){n.uniform2iv(this.addr,t)}function hE(n,t){n.uniform3iv(this.addr,t)}function dE(n,t){n.uniform4iv(this.addr,t)}function fE(n,t){n.uniform1uiv(this.addr,t)}function pE(n,t){n.uniform2uiv(this.addr,t)}function mE(n,t){n.uniform3uiv(this.addr,t)}function gE(n,t){n.uniform4uiv(this.addr,t)}function _E(n,t,e){const i=this.cache,s=t.length,r=Il(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ll(Y0):a=K0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xE(n,t,e){const i=this.cache,s=t.length,r=Il(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||j0,r[a])}function vE(n,t,e){const i=this.cache,s=t.length,r=Il(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ll(Z0):a=Q0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ME(n,t,e){const i=this.cache,s=t.length,r=Il(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||J0,r[a])}function yE(n){switch(n){case 5126:return nE;case 35664:return iE;case 35665:return sE;case 35666:return rE;case 35674:return aE;case 35675:return oE;case 35676:return lE;case 5124:case 35670:return cE;case 35667:case 35671:return uE;case 35668:case 35672:return hE;case 35669:case 35673:return dE;case 5125:return fE;case 36294:return pE;case 36295:return mE;case 36296:return gE;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return xE;case 35680:case 36300:case 36308:case 36293:return vE;case 36289:case 36303:case 36311:case 36292:return ME}}class SE{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eE(e.type)}}class bE{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yE(e.type)}}class EE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Mc=/(\w+)(\])?(\[|\.)?/g;function Hf(n,t){n.seq.push(t),n.map[t.id]=t}function TE(n,t,e){const i=n.name,s=i.length;for(Mc.lastIndex=0;;){const r=Mc.exec(i),a=Mc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hf(e,c===void 0?new SE(o,n,t):new bE(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new EE(o),Hf(e,h)),e=h}}}class nl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);TE(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Gf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const AE=37297;let wE=0;function RE(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Vf=new kt;function CE(n){Qt._getMatrix(Vf,Qt.workingColorSpace,n);const t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case fl:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+RE(n.getShaderSource(t),o)}else return r}function IE(n,t){const e=CE(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const LE={[e0]:"Linear",[n0]:"Reinhard",[i0]:"Cineon",[s0]:"ACESFilmic",[a0]:"AgX",[o0]:"Neutral",[r0]:"Custom"};function PE(n,t){const e=LE[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Uo=new L;function DE(){Qt.getLuminanceCoefficients(Uo);const n=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function UE(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function FE(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function da(n){return n!==""}function Xf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $f(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const OE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(OE,BE)}function BE(n,t){const e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}const zE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(n){return n.replace(zE,kE)}function kE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const HE={[Sa]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function GE(n){return HE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const VE={[Na]:"ENVMAP_MODE_REFRACTION"};function WE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":VE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const XE={[uh]:"ENVMAP_BLENDING_MULTIPLY",[Nx]:"ENVMAP_BLENDING_MIX",[Ux]:"ENVMAP_BLENDING_ADD"};function $E(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":XE[n.combine]||"ENVMAP_BLENDING_NONE"}function qE(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=GE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=WE(e),h=$E(e),d=NE(e),p=UE(r),g=s.createProgram();let _,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(da).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(da).join(`
`),f.length>0&&(f+=`
`)):(_=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),f=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==qi?PE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,IE("linearToOutputTexel",e.outputColorSpace),DE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=Nu(a),a=Xf(a,e),a=$f(a,e),o=Nu(o),o=Xf(o,e),o=$f(o,e),a=qf(a),o=qf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+_+a,w=m+f+o,M=Gf(s,s.VERTEX_SHADER,v),R=Gf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(S){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(R)||"",P=I.trim(),k=N.trim(),q=B.trim();let z=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,R);else{const W=Wf(s,M,"vertex"),O=Wf(s,R,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+P+`
`+W+`
`+O)}else P!==""?Pt("WebGLProgram: Program Info Log:",P):(k===""||q==="")&&(et=!1);et&&(S.diagnostics={runnable:z,programLog:P,vertexShader:{log:k,prefix:_},fragmentShader:{log:q,prefix:f}})}s.deleteShader(M),s.deleteShader(R),x=new nl(s,g),E=FE(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,AE)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wE++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}let KE=0;class YE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ZE(t),e.set(t,i)),i}}class ZE{constructor(t){this.id=KE++,this.code=t,this.usedTimes=0}}function JE(n){return n===$s||n===cl||n===ul}function jE(n,t,e,i,s,r){const a=new A0,o=new YE,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,y,S,I,N){const B=S.fog,P=I.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?S.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||k,q),et=d[x.type];let W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));const O=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,X=O!==void 0?O.length:0;let at=0;P.morphAttributes.position!==void 0&&(at=1),P.morphAttributes.normal!==void 0&&(at=2),P.morphAttributes.color!==void 0&&(at=3);let bt,K,it,xt;if(et){const vt=pi[et];bt=vt.vertexShader,K=vt.fragmentShader}else{bt=x.vertexShader,K=x.fragmentShader;const vt=o.getVertexShaderStage(x),de=o.getFragmentShaderStage(x);o.update(x,vt,de),it=vt.id,xt=de.id}const wt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,ie=I.isBatchedMesh===!0,Rt=!!x.map,Bt=!!x.matcap,$t=!!z,Nt=$t&&z.isPMREMTexture===!0,xe=!!x.aoMap,Be=!!x.lightMap,sn=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,Ln=!!x.displacementMap,Fe=!!x.emissiveMap,gn=!!x.metalnessMap,En=!!x.roughnessMap,_n=x.anisotropy>0,F=x.clearcoat>0,xn=x.diffuseRoughness>0,Te=x.dispersion>0,Ft=x.retroreflectivity>0,nt=x.iridescence>0,le=x.sheen>0,It=x.transmission>0,Ut=_n&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,G=F&&!!x.clearcoatRoughnessMap,st=xn&&!!x.diffuseRoughnessMap,tt=nt&&!!x.iridescenceMap,ct=nt&&!!x.iridescenceThicknessMap,gt=le&&!!x.sheenColorMap,J=le&&!!x.sheenRoughnessMap,j=!!x.specularMap,ht=!!x.specularColorMap,D=!!x.specularIntensityMap,Q=It&&!!x.transmissionMap,Y=It&&!!x.thicknessMap,dt=!!x.gradientMap,ot=!!x.alphaMap,ut=x.alphaTest>0,Lt=!!x.alphaHash,Zt=!!x.extensions;let rt=qi;x.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(rt=n.toneMapping);const Dt=Nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:K,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ie,batchingColor:ie&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:Bt,envMap:$t,envMapMode:$t&&z.mapping,envMapPMREM:Nt,envMapMaxLod:Nt?Dt.length-1:null,envMapSize:Nt?Dt[0].width:null,aoMap:xe,lightMap:Be,bumpMap:sn,normalMap:Se,displacementMap:Ln,emissiveMap:Fe,normalMapObjectSpace:Se&&x.normalMapType===Gx,normalMapTangentSpace:Se&&x.normalMapType===dl,packedNormalMap:Se&&x.normalMapType===dl&&JE(x.normalMap.format),metalnessMap:gn,roughnessMap:En,anisotropy:_n,anisotropyMap:Ut,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:xn,diffuseRoughnessMap:st,dispersion:Te,retroreflection:Ft,iridescence:nt,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:le,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:j,specularColorMap:ht,specularIntensityMap:D,transmission:It,transmissionMap:Q,thicknessMap:Y,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Tr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:ut,alphaHash:Lt,combine:x.combine,mapUv:Rt&&p(x.map.channel),aoMapUv:xe&&p(x.aoMap.channel),lightMapUv:Be&&p(x.lightMap.channel),bumpMapUv:sn&&p(x.bumpMap.channel),normalMapUv:Se&&p(x.normalMap.channel),displacementMapUv:Ln&&p(x.displacementMap.channel),emissiveMapUv:Fe&&p(x.emissiveMap.channel),metalnessMapUv:gn&&p(x.metalnessMap.channel),roughnessMapUv:En&&p(x.roughnessMap.channel),anisotropyMapUv:Ut&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:j&&p(x.specularMap.channel),specularColorMapUv:ht&&p(x.specularColorMap.channel),specularIntensityMapUv:D&&p(x.specularIntensityMap.channel),transmissionMapUv:Q&&p(x.transmissionMap.channel),thicknessMapUv:Y&&p(x.thicknessMap.channel),alphaMapUv:ot&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Se||_n),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Rt||ot),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:at,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xn,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function _(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const y in x.defines)E.push(y),E.push(x.defines[y]);return x.isRawShaderMaterial===!1&&(f(E,x),m(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function f(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const E=d[x.type];let y;if(E){const S=pi[E];y=Wv.clone(S.uniforms)}else y=x.uniforms;return y}function w(x,E){let y=u.get(E);return y!==void 0?++y.usedTimes:(y=new qE(n,E,x,s),c.push(y),u.set(E,y)),y}function M(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function QE(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function t1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Yf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Zf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,_,f,m){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},n[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=f,v.group=m),t++,v}function l(d,p,g,_,f,m,v){v.reversedDepth===!0&&(f=-f);const w=o(d,p,g,_,f,m);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(d,p,g,_,f,m){const v=o(d,p,g,_,f,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,p){e.length>1&&e.sort(d||t1),i.length>1&&i.sort(p||Yf),s.length>1&&s.sort(p||Yf)}function h(){for(let d=t,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function e1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Zf,n.set(i,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function n1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new yt};break;case"SpotLight":e={position:new L,direction:new L,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function i1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let s1=0;function r1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function a1(n){const t=new n1,e=i1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new Gt,a=new Gt;function o(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,v=0,w=0,M=0,R=0,A=0,x=0,E=0,y=0,S=0;c.sort(r1);for(let N=0,B=c.length;N<B;N++){const P=c[N],k=P.color,q=P.intensity,z=P.distance;let et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===$s?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*q,h+=k.g*q,d+=k.b*q;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],q);S++}else if(P.isSunLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=et;const at=O.getViewportCount();for(let bt=0;bt<at;bt++)i.sunShadowMatrix[_+bt]=O.getMatrix(bt),i.sunShadowCascade[_+bt]=O._cascadeData[bt];_+=at,g++}i.sun[p]=W,p++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=et,i.directionalShadowMatrix[f]=P.shadow.matrix,R++}i.directional[f]=W,f++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(k).multiplyScalar(q),W.distance=z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[v]=W;const O=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,O.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[v]=O.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=et,x++}v++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(k).multiplyScalar(q),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=W,w++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const O=P.shadow,X=e.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=et,i.pointShadowMatrix[m]=P.shadow.matrix,A++}i.point[m]=W,m++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(q),W.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[M]=W,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const I=i.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==w||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==R||I.numPointShadows!==A||I.numSpotShadows!==x||I.numSpotMaps!==E||I.numLightProbes!==S)&&(i.sun.length=p,i.directional.length=f,i.spot.length=v,i.rectArea.length=w,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-y,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,I.sunLength=p,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=w,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=R,I.numPointShadows=A,I.numSpotShadows=x,I.numSpotMaps=E,I.numLightProbes=S,i.version=s1++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0,f=0;const m=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const M=c[v];if(M.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const R=i.hemi[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Jf(n){const t=new a1(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o1(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Jf(n),t.set(s,[o])):r>=a.length?(o=new Jf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const l1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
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
}`,u1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],h1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],jf=new Gt,ia=new L,yc=new L;function d1(n,t,e){let i=new Ha;const s=new jt,r=new jt,a=new _e,o=new Kv,l=new Yv,c={},u=e.maxTextureSize,h={[vs]:bn,[bn]:vs,[Xn]:Xn},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:l1,fragmentShader:c1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Yt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let m=this.type;this.render=function(A,x,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===mx&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);const y=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Er),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=m!==this.type;B&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=A.length;P<k;P++){const q=A[P],z=q.shadow;if(z===void 0){Pt("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const et=z.getFrameExtents();s.multiply(et),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,z.mapSize.y=r.y));const W=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ca){if(q.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new vi(s.x,s.y,{format:$s,type:Si,minFilter:tn,magFilter:tn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Br(s.x,s.y,$n),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Ms,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve}else q.isPointLight?(z.map=new Uh(s.x),z.map.depthTexture=new U0(s.x,yi)):(z.map=new vi(s.x,s.y),z.map.depthTexture=new Br(s.x,s.y,yi)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Ms,this.type===Sa?(z.map.depthTexture.compareFunction=W?v0:x0,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const O=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,E);const X=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let at=0;at<O;at++){const bt=z.getCamera(at);if(q.isPointLight){const K=z.camera,it=z.matrix,xt=q.distance||K.far;xt!==K.far&&(K.far=xt,K.updateProjectionMatrix()),ia.setFromMatrixPosition(q.matrixWorld),K.position.copy(ia),yc.copy(K.position),yc.add(u1[at]),K.up.copy(h1[at]),K.lookAt(yc),K.updateMatrixWorld(),it.makeTranslation(-ia.x,-ia.y,-ia.z),jf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jf,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,at),n.clear();else{at===0&&(n.setRenderTarget(z.map),n.clear());const K=z.getViewport(at);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}i=z.getFrustum(at),M(x,E,bt,q,X,this.type)}z.isPointLightShadow!==!0&&this.type===ca&&v(z,E),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(y,S,I)};function v(A,x){const E=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new vi(s.x,s.y,{format:$s,type:Si}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,E,p,_,null)}function w(A,x,E,y){let S=null;const I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)S=I;else if(S=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const N=S.uuid,B=x.uuid;let P=c[N];P===void 0&&(P={},c[N]=P);let k=P[B];k===void 0&&(k=S.clone(),P[B]=k,x.addEventListener("dispose",R)),S=k}if(S.visible=x.visible,S.wireframe=x.wireframe,y===ca?S.side=x.shadowSide!==null?x.shadowSide:x.side:S.side=x.shadowSide!==null?x.shadowSide:h[x.side],S.alphaMap=x.alphaMap,S.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,S.map=x.map,S.clipShadows=x.clipShadows,S.clippingPlanes=x.clippingPlanes,S.clipIntersection=x.clipIntersection,S.displacementMap=x.displacementMap,S.displacementScale=x.displacementScale,S.displacementBias=x.displacementBias,S.wireframeLinewidth=x.wireframeLinewidth,S.linewidth=x.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=E}return S}function M(A,x,E,y,S,I){if(A.visible===!1)return;if(A.layers.test(S)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===ca)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const P=t.update(A),k=A.material;if(Array.isArray(k)){const q=P.groups;for(let z=0,et=q.length;z<et;z++){const W=q[z],O=k[W.materialIndex];if(O&&O.visible){const X=w(A,O,y,I);A.onBeforeShadow(n,A,x,E,P,X,W),n.renderBufferDirect(E,null,P,X,A,W),A.onAfterShadow(n,A,x,E,P,X,W)}}}else if(k.visible){const q=w(A,k,y,I);A.onBeforeShadow(n,A,x,E,P,q,null),n.renderBufferDirect(E,null,P,q,A,null),A.onAfterShadow(n,A,x,E,P,q,null)}}const B=A.children;for(let P=0,k=B.length;P<k;P++)M(B[P],x,E,y,S,I)}function R(A){A.target.removeEventListener("dispose",R);for(const E in c){const y=c[E],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function f1(n,t){function e(){let D=!1;const Q=new _e;let Y=null;const dt=new _e(0,0,0,0);return{setMask:function(ot){Y!==ot&&!D&&(n.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){D=ot},setClear:function(ot,ut,Lt,Zt,rt){rt===!0&&(ot*=Zt,ut*=Zt,Lt*=Zt),Q.set(ot,ut,Lt,Zt),dt.equals(Q)===!1&&(n.clearColor(ot,ut,Lt,Zt),dt.copy(Q))},reset:function(){D=!1,Y=null,dt.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,Y=null,dt=null,ot=null;return{setReversed:function(ut){if(Q!==ut){const Lt=t.get("EXT_clip_control");ut?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Q=ut;const Zt=ot;ot=null,this.setClear(Zt)}},getReversed:function(){return Q},setTest:function(ut){ut?pt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!D&&(n.depthMask(ut),Y=ut)},setFunc:function(ut){if(Q&&(ut=Qx[ut]),dt!==ut){switch(ut){case Xc:n.depthFunc(n.NEVER);break;case $c:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Da:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case Zc:n.depthFunc(n.GREATER);break;case Jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=ut}},setLocked:function(ut){D=ut},setClear:function(ut){ot!==ut&&(ot=ut,Q&&(ut=1-ut),n.clearDepth(ut))},reset:function(){D=!1,Y=null,dt=null,ot=null,Q=!1}}}function s(){let D=!1,Q=null,Y=null,dt=null,ot=null,ut=null,Lt=null,Zt=null,rt=null;return{setTest:function(Dt){D||(Dt?pt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(Dt){Q!==Dt&&!D&&(n.stencilMask(Dt),Q=Dt)},setFunc:function(Dt,qt,vt){(Y!==Dt||dt!==qt||ot!==vt)&&(n.stencilFunc(Dt,qt,vt),Y=Dt,dt=qt,ot=vt)},setOp:function(Dt,qt,vt){(ut!==Dt||Lt!==qt||Zt!==vt)&&(n.stencilOp(Dt,qt,vt),ut=Dt,Lt=qt,Zt=vt)},setLocked:function(Dt){D=Dt},setClear:function(Dt){rt!==Dt&&(n.clearStencil(Dt),rt=Dt)},reset:function(){D=!1,Q=null,Y=null,dt=null,ot=null,ut=null,Lt=null,Zt=null,rt=null}}}const r=new e,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,w=null,M=null,R=null,A=null,x=null,E=new yt(0,0,0),y=0,S=!1,I=null,N=null,B=null,P=null,k=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,et=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=et>=2);let O=null,X={};const at=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),K=new _e().fromArray(at),it=new _e().fromArray(bt);function xt(D,Q,Y,dt){const ot=new Uint8Array(4),ut=n.createTexture();n.bindTexture(D,ut),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<Y;Lt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(Q+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ut}const wt={};wt[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(n.DEPTH_TEST),a.setFunc(Da),sn(!1),Se(Bd),pt(n.CULL_FACE),xe(Er);function pt(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ot(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function ie(D,Q){return d[D]!==Q?(n.bindFramebuffer(D,Q),d[D]=Q,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Rt(D,Q){let Y=g,dt=!1;if(D){Y=p.get(Q),Y===void 0&&(Y=[],p.set(Q,Y));const ot=D.textures;if(Y.length!==ot.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Lt=ot.length;ut<Lt;ut++)Y[ut]=n.COLOR_ATTACHMENT0+ut;Y.length=ot.length,dt=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,dt=!0);dt&&n.drawBuffers(Y)}function Bt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}const $t={[mr]:n.FUNC_ADD,[_x]:n.FUNC_SUBTRACT,[xx]:n.FUNC_REVERSE_SUBTRACT};$t[vx]=n.MIN,$t[Mx]=n.MAX;const Nt={[yx]:n.ZERO,[Sx]:n.ONE,[bx]:n.SRC_COLOR,[Qm]:n.SRC_ALPHA,[Cx]:n.SRC_ALPHA_SATURATE,[wx]:n.DST_COLOR,[Tx]:n.DST_ALPHA,[Ex]:n.ONE_MINUS_SRC_COLOR,[t0]:n.ONE_MINUS_SRC_ALPHA,[Rx]:n.ONE_MINUS_DST_COLOR,[Ax]:n.ONE_MINUS_DST_ALPHA,[Ix]:n.CONSTANT_COLOR,[Lx]:n.ONE_MINUS_CONSTANT_COLOR,[Px]:n.CONSTANT_ALPHA,[Dx]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(D,Q,Y,dt,ot,ut,Lt,Zt,rt,Dt){if(D===Er){f===!0&&(Ot(n.BLEND),f=!1);return}if(f===!1&&(pt(n.BLEND),f=!0),D!==gx){if(D!==m||Dt!==S){if((v!==mr||R!==mr)&&(n.blendEquation(n.FUNC_ADD),v=mr,R=mr),Dt)switch(D){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFunc(n.ONE,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",D);break}else switch(D){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zd:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kd:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",D);break}w=null,M=null,A=null,x=null,E.set(0,0,0),y=0,m=D,S=Dt}return}ot=ot||Q,ut=ut||Y,Lt=Lt||dt,(Q!==v||ot!==R)&&(n.blendEquationSeparate($t[Q],$t[ot]),v=Q,R=ot),(Y!==w||dt!==M||ut!==A||Lt!==x)&&(n.blendFuncSeparate(Nt[Y],Nt[dt],Nt[ut],Nt[Lt]),w=Y,M=dt,A=ut,x=Lt),(Zt.equals(E)===!1||rt!==y)&&(n.blendColor(Zt.r,Zt.g,Zt.b,rt),E.copy(Zt),y=rt),m=D,S=!1}function Be(D,Q){D.side===Xn?Ot(n.CULL_FACE):pt(n.CULL_FACE);let Y=D.side===bn;Q&&(Y=!Y),sn(Y),D.blending===Tr&&D.transparent===!1?xe(Er):xe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const dt=D.stencilWrite;o.setTest(dt),dt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function sn(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function Se(D){D!==fx?(pt(n.CULL_FACE),D!==N&&(D===Bd?n.cullFace(n.BACK):D===px?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),N=D}function Ln(D){D!==B&&(z&&n.lineWidth(D),B=D)}function Fe(D,Q,Y){D?(pt(n.POLYGON_OFFSET_FILL),(P!==Q||k!==Y)&&(P=Q,k=Y,a.getReversed()&&(Q=-Q,Y=-Y),n.polygonOffset(Q,Y))):Ot(n.POLYGON_OFFSET_FILL)}function gn(D){D?pt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function En(D){D===void 0&&(D=n.TEXTURE0+q-1),O!==D&&(n.activeTexture(D),O=D)}function _n(D,Q,Y){Y===void 0&&(O===null?Y=n.TEXTURE0+q-1:Y=O);let dt=X[Y];dt===void 0&&(dt={type:void 0,texture:void 0},X[Y]=dt),(dt.type!==D||dt.texture!==Q)&&(O!==Y&&(n.activeTexture(Y),O=Y),n.bindTexture(D,Q||wt[D]),dt.type=D,dt.texture=Q)}function F(){const D=X[O];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function xn(){try{n.compressedTexImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ft(){try{n.texSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function nt(){try{n.texSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ut(){try{n.texStorage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function C(){try{n.texStorage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function b(){try{n.texImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function st(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function tt(D,Q){h[D]!==Q&&(n.pixelStorei(D,Q),h[D]=Q)}function ct(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function gt(D){it.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),it.copy(D))}function J(D,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let dt=Y.get(D);dt===void 0&&(dt=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,dt,dt),Y.set(D,dt))}function j(D,Q,Y){const ot=c.get(Q).get(D);l[ot]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,Y),l[ot]=Y)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},O=null,X={},d={},l={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,w=null,M=null,R=null,A=null,x=null,E=new yt(0,0,0),y=0,S=!1,I=null,N=null,B=null,P=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ot,bindFramebuffer:ie,drawBuffers:Rt,useProgram:Bt,setBlending:xe,setMaterial:Be,setFlipSided:sn,setCullFace:Se,setLineWidth:Ln,setPolygonOffset:Fe,setScissorTest:gn,activeTexture:En,bindTexture:_n,unbindTexture:F,compressedTexImage2D:xn,compressedTexImage3D:Te,texImage2D:b,texImage3D:G,pixelStorei:tt,getParameter:st,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Ut,texStorage3D:C,texSubImage2D:Ft,texSubImage3D:nt,compressedTexSubImage2D:le,compressedTexSubImage3D:It,scissor:ct,viewport:gt,reset:ht}}function p1(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,u=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return f?new OffscreenCanvas(C,b):za("canvas")}function v(C,b,G){let st=1;const tt=Ut(C);if((tt.width>G||tt.height>G)&&(st=G/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ct=Math.floor(st*tt.width),gt=Math.floor(st*tt.height);d===void 0&&(d=m(ct,gt));const J=b?m(ct,gt):d;return J.width=ct,J.height=gt,J.getContext("2d").drawImage(C,0,0,ct,gt),Pt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+gt+")."),J}else return"data"in C&&Pt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function w(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,b,G,st,tt,ct=!1){if(C!==null){if(n[C]!==void 0)return n[C];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),G===n.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),b===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),G===n.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),G===n.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){const j=ct?fl:Qt.getTransfer(tt);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=j===pe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),G===n.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,b){let G;return C?b===null||b===yi||b===Fr?G=n.DEPTH24_STENCIL8:b===$n?G=n.DEPTH32F_STENCIL8:b===Ua&&(G=n.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===Fr?G=n.DEPTH_COMPONENT24:b===$n?G=n.DEPTH_COMPONENT32F:b===Ua&&(G=n.DEPTH_COMPONENT16),G}function E(C,b){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function y(C){const b=new WeakRef(C);i.get(C).__ref=b,g.add(b),_.register(C,b,b)}function S(C){const b=i.get(C).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function I(C){B(C.target)}function N(C){P(C.target)}function B(C){C.removeEventListener("dispose",I),S(C),q(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function P(C){C.removeEventListener("dispose",N),S(C),et(C)}function k(){for(const C of g){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):B(b))}g.clear(),h.clear()}function q(C){const b=i.get(C);if(b.__webglInit===void 0)return;const G=C.source,st=p.get(G);if(st){const tt=st[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(C),Object.keys(st).length===0&&p.delete(G)}i.remove(C)}function z(C){const b=i.get(C);n.deleteTexture(b.__webglTexture);const G=C.source,st=p.get(G);delete st[b.__cacheKey],a.memory.textures--}function et(C){const b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&B(G),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ct=0;ct<b.__webglFramebuffer[tt].length;ct++)n.deleteFramebuffer(b.__webglFramebuffer[tt][ct]);else n.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)n.deleteFramebuffer(b.__webglFramebuffer[tt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const st=C.textures;for(let tt=0,ct=st.length;tt<ct;tt++){const gt=i.get(st[tt]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(st[tt])}i.remove(C)}let W=0;function O(){W=0}function X(){return W}function at(C){W=C}function bt(){const C=W;return C>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function K(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function it(C,b){const G=i.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const st=C.image;if(st===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function xt(C,b){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Be(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function wt(C,b){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Be(G,C,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function pt(C,b){const G=i.get(C);if(C.version>0&&G.__version!==C.version){sn(G,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const Ot={[Xs]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},ie={[Ve]:n.NEAREST,[c0]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[Jo]:n.LINEAR_MIPMAP_NEAREST,[Qn]:n.LINEAR_MIPMAP_LINEAR},Rt={[Wx]:n.NEVER,[M0]:n.ALWAYS,[Xx]:n.LESS,[x0]:n.LEQUAL,[$x]:n.EQUAL,[v0]:n.GEQUAL,[qx]:n.GREATER,[Kx]:n.NOTEQUAL};function Bt(C,b){if(b.type===$n&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===tn||b.magFilter===Jo||b.magFilter===ua||b.magFilter===Qn||b.minFilter===tn||b.minFilter===Jo||b.minFilter===ua||b.minFilter===Qn)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ot[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ot[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ot[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ie[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ie[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ve||b.minFilter!==ua&&b.minFilter!==Qn||b.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function $t(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),y(b));const st=b.source;let tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));const ct=K(b);if(ct!==C.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[ct].usedTimes++;const gt=tt[C.__cacheKey];gt!==void 0&&(tt[C.__cacheKey].usedTimes--,gt.usedTimes===0&&z(b)),C.__cacheKey=ct,C.__webglTexture=tt[ct].texture}return G}function Nt(C,b,G){return Math.floor(Math.floor(C/G)/b)}function xe(C,b,G,st){const ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,st,b.data);else{ct.sort((D,Q)=>D.start-Q.start);let gt=0;for(let D=1;D<ct.length;D++){const Q=ct[gt],Y=ct[D],dt=Q.start+Q.count,ot=Nt(Y.start,b.width,4),ut=Nt(Q.start,b.width,4);Y.start<=dt+1&&ot===ut&&Nt(Y.start+Y.count-1,b.width,4)===ot?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++gt,ct[gt]=Y)}ct.length=gt+1;const J=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let D=0,Q=ct.length;D<Q;D++){const Y=ct[D],dt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),ut=dt%b.width,Lt=Math.floor(dt/b.width),Zt=ot,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(n.TEXTURE_2D,0,ut,Lt,Zt,rt,G,st,b.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Be(C,b,G){let st=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=n.TEXTURE_3D);const tt=$t(C,b),ct=b.source;e.bindTexture(st,C.__webglTexture,n.TEXTURE0+G);const gt=i.get(ct);if(ct.version!==gt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const rt=Qt.getPrimaries(Qt.workingColorSpace),Dt=b.colorSpace===hs?null:Qt.getPrimaries(b.colorSpace),qt=b.colorSpace===hs||rt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let j=v(b.image,!1,s.maxTextureSize);j=It(b,j);const ht=r.convert(b.format,b.colorSpace),D=r.convert(b.type);let Q=A(b.internalFormat,ht,D,b.normalized,b.colorSpace,b.isVideoTexture);Bt(st,b);let Y;const dt=b.mipmaps,ot=b.isVideoTexture!==!0,ut=gt.__version===void 0||tt===!0,Lt=ct.dataReady,Zt=E(b,j);if(b.isDepthTexture)Q=x(b.format===fs,b.type),ut&&(ot?e.texStorage2D(n.TEXTURE_2D,1,Q,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ht,D,null));else if(b.isDataTexture)if(dt.length>0){ot&&ut&&e.texStorage2D(n.TEXTURE_2D,Zt,Q,dt[0].width,dt[0].height);for(let rt=0,Dt=dt.length;rt<Dt;rt++)Y=dt[rt],ot?Lt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Y.width,Y.height,ht,D,Y.data):e.texImage2D(n.TEXTURE_2D,rt,Q,Y.width,Y.height,0,ht,D,Y.data);b.generateMipmaps=!1}else ot?(ut&&e.texStorage2D(n.TEXTURE_2D,Zt,Q,j.width,j.height),Lt&&xe(b,j,ht,D)):e.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ht,D,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,Q,dt[0].width,dt[0].height,j.depth);for(let rt=0,Dt=dt.length;rt<Dt;rt++)if(Y=dt[rt],b.format!==ti)if(ht!==null)if(ot){if(Lt)if(b.layerUpdates.size>0){const qt=Lf(Y.width,Y.height,b.format,b.type);for(const vt of b.layerUpdates){const de=Y.data.subarray(vt*qt/Y.data.BYTES_PER_ELEMENT,(vt+1)*qt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,vt,Y.width,Y.height,1,ht,de)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,j.depth,ht,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Q,Y.width,Y.height,j.depth,0,Y.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,j.depth,ht,D,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Q,Y.width,Y.height,j.depth,0,ht,D,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&ut&&e.texStorage2D(n.TEXTURE_2D,Zt,Q,dt[0].width,dt[0].height);for(let rt=0,Dt=dt.length;rt<Dt;rt++)Y=dt[rt],b.format!==ti?ht!==null?ot?Lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Q,Y.width,Y.height,0,Y.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Lt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Y.width,Y.height,ht,D,Y.data):e.texImage2D(n.TEXTURE_2D,rt,Q,Y.width,Y.height,0,ht,D,Y.data)}else if(b.isDataArrayTexture)if(ot){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,Q,j.width,j.height,j.depth),Lt)if(b.layerUpdates.size>0){const rt=Lf(j.width,j.height,b.format,b.type);for(const Dt of b.layerUpdates){const qt=j.data.subarray(Dt*rt/j.data.BYTES_PER_ELEMENT,(Dt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Dt,j.width,j.height,1,ht,D,qt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,D,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,ht,D,j.data);else if(b.isData3DTexture)ot?(ut&&e.texStorage3D(n.TEXTURE_3D,Zt,Q,j.width,j.height,j.depth),Lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,D,j.data)):e.texImage3D(n.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,ht,D,j.data);else if(b.isFramebufferTexture){if(ut)if(ot)e.texStorage2D(n.TEXTURE_2D,Zt,Q,j.width,j.height);else{let rt=j.width,Dt=j.height;for(let qt=0;qt<Zt;qt++)e.texImage2D(n.TEXTURE_2D,qt,Q,rt,Dt,0,ht,D,null),rt>>=1,Dt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const rt=n.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),j.parentNode!==rt){rt.appendChild(j),h.add(b),rt.onpaint=Dt=>{const qt=Dt.changedElements;for(const vt of h)qt.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{const qt=n.RGBA,vt=n.RGBA,de=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qt,vt,de,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ot&&ut){const rt=Ut(dt[0]);e.texStorage2D(n.TEXTURE_2D,Zt,Q,rt.width,rt.height)}for(let rt=0,Dt=dt.length;rt<Dt;rt++)Y=dt[rt],ot?Lt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ht,D,Y):e.texImage2D(n.TEXTURE_2D,rt,Q,ht,D,Y);b.generateMipmaps=!1}else if(ot){if(ut){const rt=Ut(j);e.texStorage2D(n.TEXTURE_2D,Zt,Q,rt.width,rt.height)}Lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,D,j)}else e.texImage2D(n.TEXTURE_2D,0,Q,ht,D,j);w(b)&&b.mipmapsAutoUpdate===!0&&M(st),gt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function sn(C,b,G){if(b.image.length!==6)return;const st=$t(C,b),tt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);const ct=i.get(tt);if(tt.version!==ct.__version||st===!0){e.activeTexture(n.TEXTURE0+G);const gt=Qt.getPrimaries(Qt.workingColorSpace),J=b.colorSpace===hs?null:Qt.getPrimaries(b.colorSpace),j=b.colorSpace===hs||gt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ht=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let vt=0;vt<6;vt++)!ht&&!D?Q[vt]=v(b.image[vt],!0,s.maxCubemapSize):Q[vt]=D?b.image[vt].image:b.image[vt],Q[vt]=It(b,Q[vt]);const Y=Q[0],dt=r.convert(b.format,b.colorSpace),ot=r.convert(b.type);let ut=A(b.internalFormat,dt,ot,b.normalized,b.colorSpace);const Lt=b.isVideoTexture!==!0,Zt=ct.__version===void 0||st===!0,rt=tt.dataReady;let Dt=E(b,Y);Bt(n.TEXTURE_CUBE_MAP,b);let qt;if(b.isDepthTexture){if(ut=x(b.format===fs,b.type),Zt)if(Lt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,Y.width,Y.height,0,dt,ot,null)}else if(ht){Lt&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ut,Y.width,Y.height);for(let vt=0;vt<6;vt++){qt=Q[vt].mipmaps;for(let de=0;de<qt.length;de++){const Ke=qt[de];b.format!==ti?dt!==null?Lt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de,0,0,Ke.width,Ke.height,dt,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de,ut,Ke.width,Ke.height,0,Ke.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de,0,0,Ke.width,Ke.height,dt,ot,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de,ut,Ke.width,Ke.height,0,dt,ot,Ke.data)}}}else{if(qt=b.mipmaps,Lt&&Zt){qt.length>0&&Dt++;const vt=Ut(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(D){Lt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Q[vt].width,Q[vt].height,dt,ot,Q[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,Q[vt].width,Q[vt].height,0,dt,ot,Q[vt].data);for(let de=0;de<qt.length;de++){const ts=qt[de].image[vt].image;Lt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de+1,0,0,ts.width,ts.height,dt,ot,ts.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de+1,ut,ts.width,ts.height,0,dt,ot,ts.data)}}else{Lt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt,ot,Q[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,dt,ot,Q[vt]);for(let de=0;de<qt.length;de++){const Ke=qt[de];Lt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de+1,0,0,dt,ot,Ke.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,de+1,ut,dt,ot,Ke.image[vt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ct.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Se(C,b,G,st,tt,ct){const gt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),j=A(G.internalFormat,gt,J,G.normalized,G.colorSpace),ht=i.get(b),D=i.get(G);if(D.__renderTarget=b,!ht.__hasExternalTextures){const Q=Math.max(1,b.width>>ct),Y=Math.max(1,b.height>>ct);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,j,Q,Y,b.depth,0,gt,J,null):e.texImage2D(tt,ct,j,Q,Y,0,gt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),nt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,tt,D.__webglTexture,0,Ft(b)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,tt,D.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(C,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){const st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ct=x(b.stencilBuffer,tt),gt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;nt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(b),ct,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(b),ct,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ct,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,C)}else{const st=b.textures;for(let tt=0;tt<st.length;tt++){const ct=st[tt],gt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),j=A(ct.internalFormat,gt,J,ct.normalized,ct.colorSpace);nt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(b),j,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(b),j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(C,b,G){const st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=i.get(b.depthTexture);tt.__renderTarget=b;const ct=st?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),st?pt(b.depthTexture,0):it(b.depthTexture,0);const gt=tt.__webglTexture,J=Ft(b),j=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ht=b.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ms)nt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,j,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,j,gt,0);else if(b.depthTexture.format===fs)nt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,j,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(C){const b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const st=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Fe(b.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],C,0):Fe(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=n.createRenderbuffer(),Ln(b.__webglDepthbuffer[st],C,!1);else{const tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ln(b.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function En(C,b,G){const st=i.get(C);b!==void 0&&Se(st.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&gn(C)}function _n(C){const b=C.texture,G=i.get(C),st=i.get(b);C.addEventListener("dispose",N),y(C);const tt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=b.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<b.mipmaps.length;j++)G.__webglFramebuffer[J][j]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(gt)for(let J=0,j=tt.length;J<j;J++){const ht=i.get(tt[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&nt(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){const j=tt[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);const ht=r.convert(j.format,j.colorSpace),D=r.convert(j.type),Q=A(j.internalFormat,ht,D,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),Y=Ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ln(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Se(G.__webglFramebuffer[J][j],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Se(G.__webglFramebuffer[J],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,j=tt.length;J<j;J++){const ht=tt[J],D=i.get(ht);let Q=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,D.__webglTexture),Bt(Q,ht),Se(G.__webglFramebuffer,C,ht,n.COLOR_ATTACHMENT0+J,Q,0),w(ht)&&M(Q)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Bt(J,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Se(G.__webglFramebuffer[j],C,b,n.COLOR_ATTACHMENT0,J,j);else Se(G.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,J,0);w(b)?M(J):b.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&gn(C)}function F(C){const b=C.textures;for(let G=0,st=b.length;G<st;G++){const tt=b[G];if(w(tt)&&tt.mipmapsAutoUpdate===!0){const ct=R(C),gt=i.get(tt).__webglTexture;e.bindTexture(ct,gt),M(ct),e.unbindTexture()}}}const xn=[];function Te(C){if(C.samples>0){if(nt(C)===!1){const b=C.textures,G=C.width,st=C.height;let tt=n.COLOR_BUFFER_BIT;const ct=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(C),J=b.length>1;if(J)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);const D=i.get(b[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,st,0,0,G,st,tt,n.NEAREST),l===!0&&(xn.length=0,xn.push(n.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&xn.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);const D=i.get(b[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,D,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ft(C){return Math.min(s.maxSamples,C.samples)}function nt(C){const b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function le(C){const b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function It(C,b){const G=C.colorSpace,st=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Fn&&G!==hs&&(Qt.getTransfer(G)===pe?(st!==ti||tt!==Nn)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",G)),b}function Ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=O,this.getTextureUnits=X,this.setTextureUnits=at,this.setTexture2D=it,this.setTexture2DArray=xt,this.setTexture3D=wt,this.setTextureCube=pt,this.rebindTextures=En,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=nt,this.dispose=k}function m1(n,t){function e(i,s=hs){let r;const a=Qt.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===dh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===d0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===f0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===u0)return n.BYTE;if(i===h0)return n.SHORT;if(i===Ua)return n.UNSIGNED_SHORT;if(i===hh)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===p0)return n.ALPHA;if(i===m0)return n.RGB;if(i===ti)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===ph)return n.RED;if(i===mh)return n.RED_INTEGER;if(i===$s)return n.RG;if(i===gh)return n.RG_INTEGER;if(i===_h)return n.RGBA_INTEGER;if(i===jo||i===Qo||i===tl||i===el)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===tu||i===eu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===su||i===ru||i===au||i===cl||i===ou)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nu||i===iu)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===su)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ru)return r.COMPRESSED_R11_EAC;if(i===au)return r.COMPRESSED_SIGNED_R11_EAC;if(i===cl)return r.COMPRESSED_RG11_EAC;if(i===ou)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lu||i===cu||i===uu||i===hu||i===du||i===fu||i===pu||i===mu||i===gu||i===_u||i===xu||i===vu||i===Mu||i===yu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_u)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Su||i===bu||i===Eu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Su)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tu||i===Au||i===ul||i===wu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class x1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new F0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new On({vertexShader:g1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v1 extends Es{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new x1,m={},v=e.getContextAttributes();let w=null,M=null;const R=[],A=[],x=new jt;let E=null,y=null;const S=new wn;S.viewport=new _e;const I=new wn;I.viewport=new _e;const N=[S,I],B=new xM;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=R[K];return it===void 0&&(it=new tc,R[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=R[K];return it===void 0&&(it=new tc,R[K]=it),it.getGripSpace()},this.getHand=function(K){let it=R[K];return it===void 0&&(it=new tc,R[K]=it),it.getHandSpace()};function q(K){const it=A.indexOf(K.inputSource);if(it===-1)return;const xt=R[it];xt!==void 0&&(xt.update(K.inputSource,K.frame,c||a),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",et);for(let K=0;K<R.length;K++){const it=A[K];it!==null&&(A[K]=null,R[K].disconnect(it))}P=null,k=null,f.reset();for(const K in m)delete m[K];if(t.setRenderTarget(w),p=null,d=null,h=null,s=null,M=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),y!==null){const K=y.camera;K.fov=y.fov,K.zoom=y.zoom,K.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,wt=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?fs:Ms,wt=v.stencil?Fr:yi);const Ot={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new vi(d.textureWidth,d.textureHeight,{format:ti,type:Nn,depthTexture:new Br(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new vi(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function et(K){for(let it=0;it<K.removed.length;it++){const xt=K.removed[it],wt=A.indexOf(xt);wt>=0&&(A[wt]=null,R[wt].disconnect(xt))}for(let it=0;it<K.added.length;it++){const xt=K.added[it];let wt=A.indexOf(xt);if(wt===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=A.length){A.push(xt),wt=Ot;break}else if(A[Ot]===null){A[Ot]=xt,wt=Ot;break}if(wt===-1)break}const pt=R[wt];pt&&pt.connect(xt)}}function W(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let it=K.near,xt=K.far;f.texture!==null&&(f.depthNear>0&&(it=f.depthNear),f.depthFar>0&&(xt=f.depthFar)),B.near=I.near=S.near=it,B.far=I.far=S.far=xt,(P!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,k=B.far),B.layers.mask=K.layers.mask|6,S.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;const wt=K.parent,pt=B.cameras;W(B,wt);for(let Ot=0;Ot<pt.length;Ot++)W(pt[Ot],wt);B.projectionMatrix.copy(S.projectionMatrix),B.projectionMatrixInverse.copy(S.projectionMatrixInverse),y===null&&K.isPerspectiveCamera&&(y={camera:K,fov:K.fov,zoom:K.zoom}),O(K,B,wt)};function O(K,it,xt){xt===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Or*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(K){return m[K]};let X=null;function at(K,it){if(u=it.getViewerPose(c||a),g=it,u!==null){const xt=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let wt=!1;xt.length!==B.cameras.length&&(B.cameras.length=0,wt=!0);for(let Rt=0;Rt<xt.length;Rt++){const Bt=xt[Rt];let $t=null;if(p!==null)$t=p.getViewport(Bt);else{const xe=h.getViewSubImage(d,Bt);$t=xe.viewport,Rt===0&&(t.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(M))}let Nt=N[Rt];Nt===void 0&&(Nt=new wn,Nt.layers.enable(Rt),Nt.viewport=new _e,N[Rt]=Nt),Nt.matrix.fromArray(Bt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Bt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set($t.x,$t.y,$t.width,$t.height),Rt===0&&(B.matrix.copy(Nt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),wt===!0&&B.cameras.push(Nt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Rt=h.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&f.init(Rt,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let Rt=0;Rt<xt.length;Rt++){const Bt=xt[Rt].camera;if(Bt){let $t=m[Bt];$t||($t=new F0,m[Bt]=$t);const Nt=h.getCameraImage(Bt);$t.sourceTexture=Nt}}}}for(let xt=0;xt<R.length;xt++){const wt=A[xt],pt=R[xt];wt!==null&&pt!==void 0&&pt.update(wt,it,c||a)}X&&X(K,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const bt=new W0;bt.setAnimationLoop(at),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}}const M1=new Gt,tg=new kt;tg.set(-1,0,0,0,1,0,0,0,1);function y1(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,O0(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,w):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===bn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===bn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=t.get(m),w=v.envMap,M=v.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(tg),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=w*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S1(n,t,e,i){let s={},r={};function a(v,w){const M=w.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));const R=w.program;i.updateUBOMapping(v,R);const A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){const w=n.createBuffer(),M=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){const w=s[v.id],M=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,x=M.length;A<x;A++){const E=M[A];if(Array.isArray(E))for(let y=0,S=E.length;y<S;y++)u(E[y],A,y,R);else u(E,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,w,M,R){if(d(v,w,M,R)===!0){const A=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let y=0;y<x.length;y++){const S=x[y],I=_(S,!0);h(S,v.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function h(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,R){const A=v.value,x=w+"_"+M;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);const E=R[x];let y=!1;for(let S=0;S<A.length;S++)p(A[S],E,S)===!0&&(y=!0);return y}return p(A,R,x)}function p(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{const R=w[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){const w=v.uniforms;let M=0;const R=16;for(let x=0,E=w.length;x<E;x++){const y=Array.isArray(w[x])?w[x]:[w[x]];for(let S=0,I=y.length;S<I;S++){const N=y[S],B=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(w[x])||Array.isArray(N.value);let k=M;for(let z=0,et=B.length;z<et;z++){const W=B[z],O=_(W,P),X=M%R,at=X%O.boundary,bt=X+at;M+=at,bt!==0&&R-bt<O.storage&&(M+=R-bt),z===0&&(k=M),M+=O.storage}const q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((M-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}const A=M%R;return A>0&&(M+=R-A),v.__size=M,v.__cache={},this}function _(v,w){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){const w=v.target;w.removeEventListener("dispose",f),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const b1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hi=null;function E1(){return hi===null&&(hi=new Th(b1,16,16,$s,Si),hi.name="DFG_LUT",hi.minFilter=tn,hi.magFilter=tn,hi.wrapS=gi,hi.wrapT=gi,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}class T1{constructor(t={}){const{canvas:e=Jx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Nn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=p,f=new Set([_h,gh,mh]),m=new Set([Nn,yi,Ua,Fr,dh,fh]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const x=[],E=[];let y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let I=!1,N=null,B=null,P=null,k=null;this._outputColorSpace=He;let q=0,z=0,et=null,W=-1,O=null;const X=new _e,at=new _e;let bt=null;const K=new yt(0);let it=0,xt=e.width,wt=e.height,pt=1,Ot=null,ie=null;const Rt=new _e(0,0,xt,wt),Bt=new _e(0,0,xt,wt);let $t=!1;const Nt=new Ha,xe=new wh;let Be=!1,sn=!1;const Se=new Gt,Ln=new L,Fe=new _e,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let En=!1;function _n(){return et===null?pt:1}let F=i;function xn(T,U){return e.getContext(T,U)}let Te,Ft,nt,le,It,Ut,C,b,G,st,tt,ct,gt,J,j,ht,D,Q,Y,dt,ot,ut,Lt;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ch}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){const U="webgl2";if(F=xn(U,T),F===null)throw xn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(T){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),zt("WebGLRenderer: "+T.message),T}function Zt(){Te=new Rb(F),Te.init(),ot=new m1(F,Te),Ft=new _b(F,Te,t,ot),nt=new f1(F,Te),Ft.reversedDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),B=F.createFramebuffer(),P=F.createFramebuffer(),k=F.createFramebuffer(),le=new Lb(F),It=new QE,Ut=new p1(F,Te,nt,It,Ft,ot,le),C=new wb(S),b=new DM(F),ut=new mb(F,b),G=new Cb(F,b,le,ut),st=new Db(F,G,b,ut,le),Q=new Pb(F,Ft,Ut),j=new xb(It),tt=new jE(S,C,Te,Ft,ut,j),ct=new y1(S,It),gt=new e1,J=new o1(Te),D=new pb(S,C,nt,st,g,l),ht=new d1(S,st,Ft),Lt=new S1(F,le,Ft,nt),Y=new gb(F,Te,le),dt=new Ib(F,Te,le),le.programs=tt.programs,S.capabilities=Ft,S.extensions=Te,S.properties=It,S.renderLists=gt,S.shadowMap=ht,S.state=nt,S.info=le}_!==Nn&&(y=new Ub(_,e.width,e.height,o,s,r));const rt=new v1(S,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T!==void 0&&(pt=T,this.setSize(xt,wt,!1))},this.getSize=function(T){return T.set(xt,wt)},this.setSize=function(T,U,$=!0){if(rt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=T,wt=U,e.width=Math.floor(T*pt),e.height=Math.floor(U*pt),$===!0&&(e.style.width=T+"px",e.style.height=U+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(xt*pt,wt*pt).floor()},this.setDrawingBufferSize=function(T,U,$){xt=T,wt=U,pt=$,e.width=Math.floor(T*$),e.height=Math.floor(U*$),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===Nn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(X)},this.getViewport=function(T){return T.copy(Rt)},this.setViewport=function(T,U,$,H){T.isVector4?Rt.set(T.x,T.y,T.z,T.w):Rt.set(T,U,$,H),nt.viewport(X.copy(Rt).multiplyScalar(_n()).round())},this.getScissor=function(T){return T.copy(Bt)},this.setScissor=function(T,U,$,H){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,U,$,H),nt.scissor(at.copy(Bt).multiplyScalar(_n()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(T){nt.setScissorTest($t=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){ie=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let H=0;if(T){let V=!1;if(et!==null){const _t=et.texture.format;V=f.has(_t)}if(V){const _t=et.texture.type,Et=m.has(_t),mt=D.getClearColor(),St=D.getClearAlpha(),Ct=mt.r,Vt=mt.g,ee=mt.b;Et?(v[0]=Ct,v[1]=Vt,v[2]=ee,v[3]=St,F.clearBufferuiv(F.COLOR,0,v)):(w[0]=Ct,w[1]=Vt,w[2]=ee,w[3]=St,F.clearBufferiv(F.COLOR,0,w))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),D.dispose(),gt.dispose(),J.dispose(),Ut.dispose(),It.dispose(),C.dispose(),st.dispose(),G.dispose(),ut.dispose(),Lt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Rd),rt.removeEventListener("sessionend",Cd),Ts.stop()};function Dt(T){T.preventDefault(),pl("WebGLRenderer: Context Lost."),I=!0}function qt(){pl("WebGLRenderer: Context Restored."),I=!1;const T=le.autoReset,U=ht.enabled,$=ht.autoUpdate,H=ht.needsUpdate,V=ht.type;Zt(),le.autoReset=T,ht.enabled=U,ht.autoUpdate=$,ht.needsUpdate=H,ht.type=V}function vt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function de(T){const U=T.target;U.removeEventListener("dispose",de),Ke(U)}function Ke(T){ts(T),It.remove(T)}function ts(T){const U=It.get(T).programs;U!==void 0&&(U.forEach(function($){tt.releaseProgram($)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,H,V,_t){U===null&&(U=gn);const Et=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=lx(T,U,$,H,V);nt.setMaterial(H,Et);let St=$.index,Ct=1;if(H.wireframe===!0){if(St=G.getWireframeAttribute($),St===void 0)return;Ct=2}const Vt=$.drawRange,ee=$.attributes.position;let Tt=Vt.start*Ct,ne=(Vt.start+Vt.count)*Ct;_t!==null&&(Tt=Math.max(Tt,_t.start*Ct),ne=Math.min(ne,(_t.start+_t.count)*Ct)),St!==null?(Tt=Math.max(Tt,0),ne=Math.min(ne,St.count)):ee!=null&&(Tt=Math.max(Tt,0),ne=Math.min(ne,ee.count));const ze=ne-Tt;if(ze<0||ze===1/0)return;ut.setup(V,H,mt,$,St);let Ae,be=Y;if(St!==null&&(Ae=b.get(St),be=dt,be.setIndex(Ae)),V.isMesh)H.wireframe===!0?(nt.setLineWidth(H.wireframeLinewidth*_n()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(V.isLine){let ln=H.linewidth;ln===void 0&&(ln=1),nt.setLineWidth(ln*_n()),V.isLineSegments?be.setMode(F.LINES):V.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else V.isPoints?be.setMode(F.POINTS):V.isSprite&&be.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ln=V._multiDrawStarts,At=V._multiDrawCounts,vn=V._multiDrawCount,re=St?b.get(St).bytesPerElement:1,As=It.get(H).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)As.setValue(F,"_gl_DrawID",cn),be.render(ln[cn]/re,At[cn])}else if(V.isInstancedMesh)be.renderInstances(Tt,ze,V.count);else if($.isInstancedBufferGeometry){const ln=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,At=Math.min($.instanceCount,ln);be.renderInstances(Tt,ze,At)}else be.render(Tt,ze)};function wd(T,U,$,H){N!==null&&T.isNodeMaterial&&N.setObject(H,T),Be===!0&&j.setState(T,$,!1),T.transparent===!0&&T.side===Xn&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,Kr(T,U,H),T.side=vs,T.needsUpdate=!0,Kr(T,U,H),T.side=Xn):Kr(T,U,H)}this.compile=function(T,U,$=null){$===null&&($=T),N!==null&&N.renderStart(T,U,$),A=J.get($),A.init(U),E.push(A),$.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),T!==$&&T.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),sn=this.localClippingEnabled,Be=j.init(this.clippingPlanes,sn),Be===!0&&j.setGlobalState(this.clippingPlanes,U),N!==null&&ht.render(A.state.shadowsArray,$,U);const H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const _t=V.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){const mt=_t[Et];wd(mt,$,U,V),H.add(mt)}else wd(_t,$,U,V),H.add(_t)}),A=E.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(T,U,$=null){const H=this.compile(T,U,$);return new Promise(V=>{function _t(){if(H.forEach(function(Et){const St=It.get(Et).currentProgram;(St===void 0||St.isReady())&&H.delete(Et)}),H.size===0){V(T);return}setTimeout(_t,10)}Te.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Vl=null;function ax(T){Vl&&Vl(T)}function Rd(){Ts.stop()}function Cd(){Ts.start()}const Ts=new W0;Ts.setAnimationLoop(ax),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(T){Vl=T,rt.setAnimationLoop(T),T===null?Ts.stop():Ts.start()},rt.addEventListener("sessionstart",Rd),rt.addEventListener("sessionend",Cd),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,U);const $=rt.enabled===!0&&rt.isPresenting===!0,H=y!==null&&(et===null||$)&&y.begin(S,et);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,U,et),A=J.get(T,E.length),A.init(U),A.state.textureUnits=Ut.getTextureUnits(),E.push(A),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?xe.setFromArrayCamera(U):Nt.setFromProjectionMatrix(Se,ei,U.reversedDepth),sn=this.localClippingEnabled,Be=j.init(this.clippingPlanes,sn),R=gt.get(T,x.length),R.init(),x.push(R),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Et=S.xr.getDepthSensingMesh();Et!==null&&Wl(Et,U,-1/0,S.sortObjects)}Wl(T,U,0,S.sortObjects),R.finish(),N!==null&&N.updateLights(A.state.lightsArray),S.sortObjects===!0&&R.sort(Ot,ie),En=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,En&&D.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Be===!0&&j.beginShadows();const V=A.state.shadowsArray;if(ht.render(V,T,U),Be===!0&&j.endShadows(),(H&&y.hasRenderPass())===!1){const Et=R.opaque,mt=R.transmissive;if(A.setupLights(),U.isArrayCamera){const St=U.cameras;if(mt.length>0)for(let Ct=0,Vt=St.length;Ct<Vt;Ct++){const ee=St[Ct];Ld(Et,mt,T,ee)}En&&D.render(T);for(let Ct=0,Vt=St.length;Ct<Vt;Ct++){const ee=St[Ct];Id(R,T,ee,ee.viewport)}}else mt.length>0&&Ld(Et,mt,T,U),En&&D.render(T),Id(R,T,U)}et!==null&&z===0&&(Ut.updateMultisampleRenderTarget(et),Ut.updateRenderTargetMipmap(et)),H&&y.end(S),T.isScene===!0&&T.onAfterRender(S,T,U),ut.resetDefaultState(),W=-1,O=null,E.pop(),E.length>0?(A=E[E.length-1],Ut.setTextureUnits(A.state.textureUnits),Be===!0&&j.setGlobalState(S.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function Wl(T,U,$,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const Et=U.isArrayCamera?xe:Nt;if(!T.frustumCulled||T.intersectsFrustum(Et)){H&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);const mt=st.update(T),St=T.material;St.visible&&R.push(T,mt,St,$,Fe.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Et=U.isArrayCamera?xe:Nt;if(!T.frustumCulled||T.intersectsFrustum(Et)){const mt=st.update(T),St=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Fe.copy(mt.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(St)){const Ct=mt.groups;for(let Vt=0,ee=Ct.length;Vt<ee;Vt++){const Tt=Ct[Vt],ne=St[Tt.materialIndex];ne&&ne.visible&&R.push(T,mt,ne,$,Fe.z,Tt,U)}}else St.visible&&R.push(T,mt,St,$,Fe.z,null,U)}}}const _t=T.children;for(let Et=0,mt=_t.length;Et<mt;Et++)Wl(_t[Et],U,$,H)}function Id(T,U,$,H){const{opaque:V,transmissive:_t,transparent:Et}=T;A.setupLightsView($),Be===!0&&j.setGlobalState(S.clippingPlanes,$),H&&nt.viewport(X.copy(H)),V.length>0&&ao(V,U,$),_t.length>0&&ao(_t,U,$),Et.length>0&&ao(Et,U,$),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Ld(T,U,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){const Tt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new vi(1,1,{generateMipmaps:!0,type:Tt?Si:Nn,minFilter:Qn,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}const _t=A.state.transmissionRenderTarget[H.id],Et=H.viewport||X;_t.setSize(Et.z*S.transmissionResolutionScale,Et.w*S.transmissionResolutionScale);const mt=S.getRenderTarget(),St=S.getActiveCubeFace(),Ct=S.getActiveMipmapLevel();S.setRenderTarget(_t),S.getClearColor(K),it=S.getClearAlpha(),it<1&&S.setClearColor(16777215,.5),S.clear(),En&&D.render($);const Vt=S.toneMapping;S.toneMapping=qi;const ee=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Be===!0&&j.setGlobalState(S.clippingPlanes,H),ao(T,$,H),Ut.updateMultisampleRenderTarget(_t),Ut.updateRenderTargetMipmap(_t),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ne=0,ze=U.length;ne<ze;ne++){const Ae=U[ne],{object:be,geometry:ln,material:At,group:vn}=Ae;if(At.side===Xn&&be.layers.test(H.layers)){const re=At.side;At.side=bn,At.needsUpdate=!0,Pd(be,$,H,ln,At,vn),At.side=re,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ut.updateMultisampleRenderTarget(_t),Ut.updateRenderTargetMipmap(_t))}S.setRenderTarget(mt,St,Ct),S.setClearColor(K,it),ee!==void 0&&(H.viewport=ee),S.toneMapping=Vt}function ao(T,U,$){const H=U.isScene===!0?U.overrideMaterial:null;for(let V=0,_t=T.length;V<_t;V++){const Et=T[V],{object:mt,geometry:St,group:Ct}=Et;let Vt=Et.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),mt.layers.test($.layers)&&Pd(mt,U,$,St,Vt,Ct)}}function Pd(T,U,$,H,V,_t){N!==null&&V.isNodeMaterial&&N.setObject(T,V),T.onBeforeRender(S,U,$,H,V,_t),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(S,U,$,H,T,_t),V.transparent===!0&&V.side===Xn&&V.forceSinglePass===!1?(V.side=bn,V.needsUpdate=!0,S.renderBufferDirect($,U,H,V,T,_t),V.side=vs,V.needsUpdate=!0,S.renderBufferDirect($,U,H,V,T,_t),V.side=Xn):S.renderBufferDirect($,U,H,V,T,_t),T.onAfterRender(S,U,$,H,V,_t)}function Dd(T){let U=0;for(const $ of T)$.texture!==null&&U++;return U}function Kr(T,U,$){U.isScene!==!0&&(U=gn);const H=It.get(T),V=A.state.lights,_t=A.state.shadowsArray,Et=V.state.version,mt=tt.getParameters(T,V.state,_t,U,$,A.state.lightProbeGridArray),St=tt.getProgramCacheKey(mt);let Ct=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Vt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,Vt),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",de),Ct=new Map,H.programs=Ct,H.programVariants=new Map);let ee=Ct.get(St);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===Et)return Ud(T,mt),ee}else mt.uniforms=tt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,$,mt),T.onBeforeCompile(mt,S),ee=tt.acquireProgram(mt,St),Ct.set(St,ee),H.uniforms=mt.uniforms;const Tt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=j.uniform),Ud(T,mt),H.needsLights=ux(T),H.lightsStateVersion=Et,H.needsLights&&(Tt.ambientLightColor.value=V.state.ambient,Tt.lightProbe.value=V.state.probe,Tt.sunLights.value=V.state.sun,Tt.sunLightShadows.value=V.state.sunShadow,Tt.directionalLights.value=V.state.directional,Tt.directionalLightShadows.value=V.state.directionalShadow,Tt.spotLights.value=V.state.spot,Tt.spotLightShadows.value=V.state.spotShadow,Tt.rectAreaLights.value=V.state.rectArea,Tt.ltc_1.value=V.state.rectAreaLTC1,Tt.ltc_2.value=V.state.rectAreaLTC2,Tt.pointLights.value=V.state.point,Tt.pointLightShadows.value=V.state.pointShadow,Tt.hemisphereLights.value=V.state.hemi,Tt.sunShadowMatrix.value=V.state.sunShadowMatrix,Tt.sunShadowCascade.value=V.state.sunShadowCascade,Tt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Tt.spotLightMatrix.value=V.state.spotLightMatrix,Tt.spotLightMap.value=V.state.spotLightMap,Tt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Dd(A.state.lightProbeGridArray),H.currentProgram=ee,H.uniformsList=null,ee}function ox(T,U,$,H,V){const _t=It.get(T),Et=_t.currentProgram.id+","+H+","+V;let mt=_t.programVariants.get(Et);return mt===void 0?(mt=Kr(T,U,$),_t.programVariants.set(Et,mt)):(_t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=H,_t.toneMapping=V),mt}function Nd(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=nl.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Ud(T,U){const $=It.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function lx(T,U,$,H,V){U.isScene!==!0&&(U=gn),Ut.resetTextureUnits();const _t=U.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,mt=et===null?S.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Qt.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ct=C.get(H.envMap||Et,St),Vt=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ee=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!$.morphAttributes.position,ne=!!$.morphAttributes.normal,ze=!!$.morphAttributes.color;let Ae=qi;H.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ae=S.toneMapping);const be=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ln=be!==void 0?be.length:0,At=It.get(H),vn=A.state.lights;if(Be===!0&&(sn===!0||T!==O)){const Ne=T===O&&H.id===W;j.setState(H,T,Ne)}let re=!1,As=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==vn.state.version||V.isBatchedMesh&&At.batching===!1||!V.isBatchedMesh&&At.batching===!0||V.isBatchedMesh&&At.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&At.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&At.instancing===!1||!V.isInstancedMesh&&At.instancing===!0||V.isSkinnedMesh&&At.skinning===!1||!V.isSkinnedMesh&&At.skinning===!0||V.isInstancedMesh&&At.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&At.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&At.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&At.instancingMorph===!1&&V.morphTexture!==null||At.envMap!==Ct||H.fog===!0&&At.fog!==_t||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==j.numPlanes||At.numIntersection!==j.numIntersection)||At.vertexAlphas!==Vt||At.vertexTangents!==ee||At.morphTargets!==Tt||At.morphNormals!==ne||At.morphColors!==ze||At.morphTargetsCount!==ln||At.numLightProbeGrids!==Dd(A.state.lightProbeGridArray)?re=!0:(At.outputColorSpace!==mt||At.toneMapping!==Ae)&&(As=!0):(re=!0,At.__version=H.version);let cn=At.currentProgram;(re===!0||As===!0)&&(cn=As===!0?ox(H,U,V,mt,Ae):Kr(H,U,V),N&&H.isNodeMaterial&&N.onUpdateProgram(H,cn,At));let oo=!1,es=!1,ws=!1;const se=cn.getUniforms(),rn=At.uniforms;if(nt.useProgram(cn.program)&&(oo=!0,es=!0,ws=!0),H.id!==W&&(W=H.id,es=!0),oo||O!==T){nt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),se.setValue(F,"projectionMatrix",T.projectionMatrix),se.setValue(F,"viewMatrix",T.matrixWorldInverse);const Ye=se.map.cameraPosition;Ye!==void 0&&Ye.setValue(F,Ln.setFromMatrixPosition(T.matrixWorld)),Ft.logarithmicDepthBuffer&&se.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&se.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,es=!0,ws=!0)}if(At.needsLights&&(vn.state.sunShadowMap.length>0&&se.setValue(F,"sunShadowMap",vn.state.sunShadowMap,Ut),vn.state.directionalShadowMap.length>0&&se.setValue(F,"directionalShadowMap",vn.state.directionalShadowMap,Ut),vn.state.spotShadowMap.length>0&&se.setValue(F,"spotShadowMap",vn.state.spotShadowMap,Ut),vn.state.pointShadowMap.length>0&&se.setValue(F,"pointShadowMap",vn.state.pointShadowMap,Ut)),V.isSkinnedMesh){se.setOptional(F,V,"bindMatrix"),se.setOptional(F,V,"bindMatrixInverse");const Ne=V.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),se.setValue(F,"boneTexture",Ne.boneTexture,Ut))}V.isBatchedMesh&&(se.setOptional(F,V,"batchingTexture"),se.setValue(F,"batchingTexture",V._matricesTexture,Ut),se.setOptional(F,V,"batchingIdTexture"),se.setValue(F,"batchingIdTexture",V._indirectTexture,Ut),se.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&se.setValue(F,"batchingColorTexture",V._colorsTexture,Ut));const Kn=$.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&Q.update(V,$,cn),(es||At.receiveShadow!==V.receiveShadow)&&(At.receiveShadow=V.receiveShadow,se.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=E1()),es){if(se.setValue(F,"toneMappingExposure",S.toneMappingExposure),At.needsLights&&cx(rn,ws),_t&&H.fog===!0&&ct.refreshFogUniforms(rn,_t),ct.refreshMaterialUniforms(rn,H,pt,wt,A.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){const Ne=M;let Ye=0;for(const Ri of A.state.lightProbeGridArray)Ri.texture!==null&&(Ne.textures[Ye]=Ri.texture,Ne.min[Ye]=Ri.boundingBox.min,Ne.max[Ye]=Ri.boundingBox.max,Ne.resolution[Ye]=Ri.resolution,Ye++);for(const Ri in Ne)Ne[Ri].length=Ye;rn.probesSH.value=Ne.textures,rn.probesMin.value=Ne.min,rn.probesMax.value=Ne.max,rn.probesResolution.value=Ne.resolution}nl.upload(F,Nd(At),rn,Ut)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(nl.upload(F,Nd(At),rn,Ut),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&se.setValue(F,"center",V.center),se.setValue(F,"modelViewMatrix",V.modelViewMatrix),se.setValue(F,"normalMatrix",V.normalMatrix),se.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const Ne=H.uniformsGroups;for(let Ye=0,Ri=Ne.length;Ye<Ri;Ye++){const Od=Ne[Ye];Lt.update(Od,cn),Lt.bind(Od,cn)}}return cn}function cx(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function ux(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(T,U,$){const H=It.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),It.get(T.texture).__webglTexture=U,It.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const $=It.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){et=T,q=U,z=$;let H=null,V=!1,_t=!1;if(T){const mt=It.get(T);if(mt.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(F.FRAMEBUFFER,mt.__webglFramebuffer),X.copy(T.viewport),at.copy(T.scissor),bt=T.scissorTest,nt.viewport(X),nt.scissor(at),nt.setScissorTest(bt),W=-1;return}else if(mt.__webglFramebuffer===void 0)Ut.setupRenderTarget(T);else if(mt.__hasExternalTextures)Ut.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Vt=T.depthTexture;if(mt.__boundDepthTexture!==Vt){if(Vt!==null&&It.has(Vt)&&(T.width!==Vt.image.width||T.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(T)}}const St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(_t=!0);const Ct=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[U])?H=Ct[U][$]:H=Ct[U],V=!0):T.samples>0&&Ut.useMultisampledRTT(T)===!1?H=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?H=Ct[$]:H=Ct,X.copy(T.viewport),at.copy(T.scissor),bt=T.scissorTest}else X.copy(Rt).multiplyScalar(pt).floor(),at.copy(Bt).multiplyScalar(pt).floor(),bt=$t;if($!==0&&(H=B),nt.bindFramebuffer(F.FRAMEBUFFER,H)&&nt.drawBuffers(T,H),nt.viewport(X),nt.scissor(at),nt.setScissorTest(bt),V){const mt=It.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,$)}else if(_t){const mt=U;for(let St=0;St<T.textures.length;St++){const Ct=It.get(T.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,Ct.__webglTexture,$,mt)}}else if(T!==null&&$!==0){const mt=It.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,$)}W=-1};function Fd(T){const U=It.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Ft.textureFormatReadable(T.format),U.__typeReadable=Ft.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,H,V,_t,Et,mt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St){nt.bindFramebuffer(F.FRAMEBUFFER,St);try{const Ct=T.textures[mt],Vt=Ct.format,ee=Ct.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);const Tt=Fd(Ct);if(Tt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&$>=0&&$<=T.height-V&&F.readPixels(U,$,H,V,ot.convert(Vt),ot.convert(ee),_t)}finally{const Ct=et!==null?It.get(et).__webglFramebuffer:null;nt.bindFramebuffer(F.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,H,V,_t,Et,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St)if(U>=0&&U<=T.width-H&&$>=0&&$<=T.height-V){nt.bindFramebuffer(F.FRAMEBUFFER,St);const Ct=T.textures[mt],Vt=Ct.format,ee=Ct.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);const Tt=Fd(Ct);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(U,$,H,V,ot.convert(Vt),ot.convert(ee),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const ze=et!==null?It.get(et).__webglFramebuffer:null;nt.bindFramebuffer(F.FRAMEBUFFER,ze);const Ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await jx(F,Ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ne),F.deleteSync(Ae),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){const H=Math.pow(2,-$),V=Math.floor(T.image.width*H),_t=Math.floor(T.image.height*H),Et=U!==null?U.x:0,mt=U!==null?U.y:0;Ut.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Et,mt,V,_t),nt.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,H=null,V=0,_t=0){let Et,mt,St,Ct,Vt,ee,Tt,ne,ze;const Ae=T.isCompressedTexture?T.mipmaps[_t]:T.image;if($!==null)Et=$.max.x-$.min.x,mt=$.max.y-$.min.y,St=$.isBox3?$.max.z-$.min.z:1,Ct=$.min.x,Vt=$.min.y,ee=$.isBox3?$.min.z:0;else{const se=Math.pow(2,-V);Et=Math.floor(Ae.width*se),mt=Math.floor(Ae.height*se),T.isDataArrayTexture?St=Ae.depth:T.isData3DTexture?St=Math.floor(Ae.depth*se):St=1,Ct=0,Vt=0,ee=0}H!==null?(Tt=H.x,ne=H.y,ze=H.z):(Tt=0,ne=0,ze=0);const be=ot.convert(U.format),ln=ot.convert(U.type);let At;U.isData3DTexture?(Ut.setTexture3D(U,0),At=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ut.setTexture2DArray(U,0),At=F.TEXTURE_2D_ARRAY):(Ut.setTexture2D(U,0),At=F.TEXTURE_2D),nt.activeTexture(F.TEXTURE0),nt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),nt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),nt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const vn=nt.getParameter(F.UNPACK_ROW_LENGTH),re=nt.getParameter(F.UNPACK_IMAGE_HEIGHT),As=nt.getParameter(F.UNPACK_SKIP_PIXELS),cn=nt.getParameter(F.UNPACK_SKIP_ROWS),oo=nt.getParameter(F.UNPACK_SKIP_IMAGES);nt.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),nt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),nt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),nt.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),nt.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);const es=T.isDataArrayTexture||T.isData3DTexture,ws=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const se=It.get(T),rn=It.get(U),Kn=It.get(se.__renderTarget),Ne=It.get(rn.__renderTarget);nt.bindFramebuffer(F.READ_FRAMEBUFFER,Kn.__webglFramebuffer),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ye=0;Ye<St;Ye++)es&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(T).__webglTexture,V,ee+Ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(U).__webglTexture,_t,ze+Ye)),F.blitFramebuffer(Ct,Vt,Ct+Et,Vt+mt,Tt,ne,Tt+Et,ne+mt,F.DEPTH_BUFFER_BIT,F.NEAREST);nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||It.has(T)){const se=It.get(T),rn=It.get(U);nt.bindFramebuffer(F.READ_FRAMEBUFFER,P),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Kn=0;Kn<St;Kn++)es?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,se.__webglTexture,V,ee+Kn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,se.__webglTexture,V),ws?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,_t,ze+Kn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,_t),V!==0?F.blitFramebuffer(Ct,Vt,Ct+Et,Vt+mt,Tt,ne,Tt+Et,ne+mt,F.COLOR_BUFFER_BIT,F.NEAREST):ws?F.copyTexSubImage3D(At,_t,Tt,ne,ze+Kn,Ct,Vt,Et,mt):F.copyTexSubImage2D(At,_t,Tt,ne,Ct,Vt,Et,mt);nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ws?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(At,_t,Tt,ne,ze,Et,mt,St,be,ln,Ae.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(At,_t,Tt,ne,ze,Et,mt,St,be,Ae.data):F.texSubImage3D(At,_t,Tt,ne,ze,Et,mt,St,be,ln,Ae):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Tt,ne,Et,mt,be,ln,Ae.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Tt,ne,Ae.width,Ae.height,be,Ae.data):F.texSubImage2D(F.TEXTURE_2D,_t,Tt,ne,Et,mt,be,ln,Ae);nt.pixelStorei(F.UNPACK_ROW_LENGTH,vn),nt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),nt.pixelStorei(F.UNPACK_SKIP_PIXELS,As),nt.pixelStorei(F.UNPACK_SKIP_ROWS,cn),nt.pixelStorei(F.UNPACK_SKIP_IMAGES,oo),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(At),nt.unbindTexture()},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&Ut.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ut.setTextureCube(T,0):T.isData3DTexture?Ut.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ut.setTexture2DArray(T,0):Ut.setTexture2D(T,0),nt.unbindTexture()},this.resetState=function(){q=0,z=0,et=null,nt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}const Ps={name:"ルミ",hairColor:"#e5639a",hairStyle:"bob",eyeColor:"#4455cc",outfitColor:"#7a6ff0",outfitPattern:"plain",ear:"cat",weapon:"blaster",back:"wing",personality:"cheerful"},A1=["bob","twin","long","ponytail","braid","short"],w1=["none","cat","antenna","rabbit","headgear"],R1=["blade","blaster","wand","hammer","dagger","missile"],C1=["none","wing","pack","jet","ribbon"],I1=["plain","stripe","dot","check"];function Fh(n){const t={...Ps,...n??{}};return A1.includes(t.hairStyle)||(t.hairStyle=Ps.hairStyle),w1.includes(t.ear)||(t.ear=Ps.ear),R1.includes(t.weapon)||(t.weapon=Ps.weapon),C1.includes(t.back)||(t.back=Ps.back),I1.includes(t.outfitPattern)||(t.outfitPattern="plain"),Bu.includes(t.personality)||(t.personality=Ps.personality),t.name||(t.name=Ps.name),t}const Xt={blade:{id:"blade",label:"ブレード",kind:"melee",range:70,aim:.03,speed:1,move:1,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"命中・連射・機動のバランス型"},blaster:{id:"blaster",label:"ブラスター",kind:"ranged",range:999,aim:-.03,speed:.95,move:1.02,volley:3,volleyIntervalMs:80,projectileSpeed:150,profile:"3連射のバースト。狙いは甘め"},wand:{id:"wand",label:"ステッキ",kind:"ranged",range:999,aim:.08,speed:1.25,move:.96,volley:4,volleyIntervalMs:70,projectileSpeed:170,profile:"精密な4連射。判断の間隔と機動は鈍い"},hammer:{id:"hammer",label:"ハンマー",kind:"melee",range:64,aim:.12,speed:1.35,move:.9,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最も避けにくい一撃。溜め・連射・機動すべて重い"},dagger:{id:"dagger",label:"デュアルダガー",kind:"melee",range:62,aim:-.08,speed:.6,move:1.08,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最速の連打と機動。一撃は見切られやすい"},missile:{id:"missile",label:"ミサイルランチャー",kind:"ranged",range:999,aim:.05,speed:1.4,move:.94,volley:4,volleyIntervalMs:0,projectileSpeed:38,profile:"ロックオンして誘導弾4発を一斉発射。横へ大きく振られると外れる"}},L1={dagger:180,blade:240,wand:240,blaster:280,hammer:380,missile:380},P1={dagger:144,blade:228,wand:238,blaster:248,hammer:418,missile:400},D1=440;function N1(n){return Math.round(D1*Xt[n].speed)}const Oh=90;function kr(n){return n==="ranged"?14:1.1}const Pl=.6,Dl=1.2,Rn=100,Rr={x:55,z:0},U1=32,F1=1700263,Qf=12,tp=6,O1=6,ep=10;function to(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function B1(){const n=to(F1),t=[],e=[{x:-55,z:Rr.z},{x:Rr.x,z:-0}],i=a=>{const o=Math.hypot(a.x,a.z);if(o-a.r<Qf||o+a.r>Rn-tp||Math.abs(a.z)<a.r+1.5&&Math.abs(a.x)<Rr.x+ep)return!1;for(const l of e)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r<ep)return!1;for(const l of t)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r-l.r<O1)return!1;return!0},s=Qf+1.5,r=Rn-tp-1.5;for(let a=0;a<2e4&&t.length<U1*2;a++){const o=n()*Math.PI*2,l=Math.sqrt(s*s+n()*(r*r-s*s)),c=Math.round((1.5+n()*2)*20)/20,u=Math.round((10+n()*20)*2)/2,h={x:Math.cos(o)*l,z:Math.sin(o)*l,r:c,h:u};if(!i(h))continue;t.push(h);const d={...h,x:-h.x,z:-h.z};if(!i(d)){t.pop();continue}t.push(d)}return t}const en=B1();function eg(n,t,e,i=en){for(const s of i){const r=s.r+e;let a=n-s.x,o=t-s.z;const l=Math.hypot(a,o);if(!(l>=r)){if(l<1e-6){const c=Math.hypot(s.x,s.z);a=c>1e-6?s.x/c:1,o=c>1e-6?s.z/c:0}else a/=l,o/=l;n=s.x+a*r,t=s.z+o*r}}return{x:n,z:t}}function Bh(n,t,e,i,s,r=en){const a=e-n,o=i-t,l=a*a+o*o;let c=null,u=1/0;for(const h of r){const d=l>0?Math.min(1,Math.max(0,((h.x-n)*a+(h.z-t)*o)/l)):0;Math.hypot(n+a*d-h.x,t+o*d-h.z)<h.r+s&&d<u&&(c=h,u=d)}return c}function ai(n,t,e,i,s,r,a,o=en){const l=i-n,c=s-t,u=r-e,h=l*l+u*u;let d=null,p=1/0;for(const g of o){const _=g.r+a,f=n-g.x,m=e-g.z,v=f*f+m*m-_*_;let w,M;if(h<1e-12){if(v>=0)continue;w=0,M=1}else{const A=2*(f*l+m*u),x=A*A-4*h*v;if(x<=0)continue;const E=Math.sqrt(x);if(w=Math.max(0,(-A-E)/(2*h)),M=Math.min(1,(-A+E)/(2*h)),w>M)continue}Math.min(t+c*w,t+c*M)<g.h&&w<p&&(d=g,p=w)}return d}const zh=30,z1=10,ng=6,kh=2,ig=5,k1=1.5,H1=3;function sg(n,t,e){const i=n>zh?z1:Math.max(0,t);return e?Math.max(i,ng):i}const eo=14,Wa=26,G1=1.4,V1=9,W1=-20,X1=3,rg=-3,$1=11,ag=22,Uu=1.3,np=.5,q1=.3,K1=24,Y1=.5,Z1=4,J1=9,j1=250,Q1=550,tT=.35,eT=.08;function xr(n){const t=-n;return t>=J1?2:t>=Z1?1:0}function nT(n){return n===2?Q1:n===1?j1:0}function iT(n,t,e){const i=nT(n),s=t+i-e;return i<=0||s<=0||e<t?{tier:0,remainingMs:0,remaining:0}:{tier:n,remainingMs:s,remaining:s/i}}function sT(n){return n===2?eT:n===1?tT:1}function rT(n){return n.tier===2}const aT=0;function oT(n,t){const e=Math.min(V1,Math.max(W1,(t-n)*G1));return t<=0&&n>aT?Math.min(e,-4.5):e}function og(n,t,e){const i=oT(n,e);return n<=0&&i<=0&&t<=0?0:Math.min(Wa,Math.max(0,eo+(i-t)*X1))}const lT=800;function cT(n,t){if(n<t)return 0;const e=(n-t)/lT;return e>=1?Wa:Wa*e*e}function uT(n,t,e,i,s=Wa){const r=Math.max(0,i),a=t+(Math.min(s,og(n,t,e))-eo)*r,o=n+a*r;return o<=0?[0,Math.max(0,a)]:[o,a]}const no=100,hT=22,dT=8,fT=-35,pT=-6,Hh=35,Ra=80,mT=-12;function gT(n,t){return t>0?n>kh?"boost":"flight":n<=0?"ground":"fall"}function _T(n){switch(n){case"boost":return hT;case"flight":return dT;case"ground":return fT;case"fall":return pT}}function xT(n,t,e){return Math.min(no,Math.max(0,n+_T(t)*Math.max(0,e)))}function vT(n,t){return n?t>Hh:t>=no}function MT(n,t){return t?n>Hh:n>=Ra}function yT(n,t,e){const i=Math.max(0,e),s=Math.max(mT,t-eo*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function ST(n,t,e){return n>0&&e<=0&&t<rg}function lg(n,t,e,i,s,r){const a=e-n,o=i-t,l=Math.hypot(a,o),c=Math.max(0,s)*Math.max(0,r);return l<=c?[e,i]:[n+a/l*c,t+o/l*c]}function bT(n){const t=Math.min(1,Math.max(0,n)/K1);return np+(q1-np)*t}function ET(n,t,e,i,s,r){const a=Math.max(0,s),o=Math.max(0,r),l=Math.hypot(n,t);if(l<Y1){const w=Math.hypot(e,i)<l?a*Uu:a;return lg(n,t,e,i,w,o)}const c=n/l,u=t/l,h=e-n,d=i-t,p=h*c+d*u,g=-h*u+d*c,_=(p>=0?a:a*Uu)*o,f=a*bT(l)*o,m=Math.max(-_,Math.min(_,p)),v=Math.max(-f,Math.min(f,g));return m===p&&v===g?[e,i]:[n+m*c-v*u,t+m*u+v*c]}function cg(n){return n>kh?ag:$1}function il(n){return cg(n)*Uu}function TT(n,t){return n>0&&t>0?n*n/(2*t):0}function AT(n,t,e){return TT(Math.max(0,n)+Math.max(0,t),e)}const ug=32,wT=8;function Fu(){return ug/ig}function Xa(n){return n>=k1}function ps(n){return n>kh?ig:1}const Gh=1.7,RT=10,CT=900,IT=30,LT=18,ip=.4,PT=36,DT=1100,NT=-30,UT=-13,FT=-20,OT=1.5,pn=(n,t)=>({x:n.x-t.x,y:n.y-t.y,z:n.z-t.z}),si=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,qs=n=>Math.hypot(n.x,n.y,n.z);function BT(n,t,e,i,s){return n<Gh&&t>=RT&&e&&i-s>=CT}function zT(n){return n>=IT}function Vh(n,t,e,i){const s=pn(n,e),r=pn(pn(t,i),s),a=si(r,r),o=a<1e-12?1:Math.min(1,Math.max(0,-si(s,r)/a));return{dist:qs({x:s.x+r.x*o,y:s.y+r.y*o,z:s.z+r.z*o}),t:o,closing:si(s,r)<0}}function Wh(n,t,e,i,s){const r=pn(n,e),a=pn(pn(t,i),r),o=si(r,r)-s*s;if(o<=0)return 0;const l=si(a,a),c=si(r,a),u=c*c-l*o;if(l<1e-12||u<0)return null;const h=(-c-Math.sqrt(u))/l;return h>=0&&h<=1?h:null}function kT(n,t,e,i){let s=pn(n,e),r=qs(s);r<1e-6&&(s=pn(i,t),r=qs(s),r<1e-6&&(s={x:1,y:0,z:0},r=1)),s={x:s.x/r,y:s.y/r,z:s.z/r};const a=si(pn(t,i),s),o=a<0?-1.55*a/2:0,l={x:(n.x+e.x)/2,y:(n.y+e.y)/2,z:(n.z+e.z)/2},c=Gh/2;return{pa:{x:l.x+s.x*c,y:l.y+s.y*c,z:l.z+s.z*c},va:{x:t.x+s.x*o,y:t.y+s.y*o,z:t.z+s.z*o},pb:{x:l.x-s.x*c,y:l.y-s.y*c,z:l.z-s.z*c},vb:{x:i.x-s.x*o,y:i.y-s.y*o,z:i.z-s.z*o}}}function HT(n,t,e,i){const s=Math.hypot(e,i);if(s<1e-9)return null;const r=e/s,a=i/s,o=n*r+t*a,l=-o;return l<=LT?null:{speed:l,destroys:l>=PT,vx:(n-2*o*r)*ip,vz:(t-2*o*a)*ip}}function GT(n){return n<=FT?"destroyed":n<=UT?"crash":null}function VT(n,t,e){const i=Math.max(0,e),s=Math.max(NT,t-eo*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function WT(n,t){return n&&t?"draw":t?"win":n?"lose":null}function XT(n){return n>=OT}function $T(n,t,e,i){return n<=t&&Math.abs(e-i)<=H1}const $a=14,qT=.9;function Ou(n,t=en){let e=Rn-Math.hypot(n.x,n.z);for(const i of t)e=Math.min(e,Math.hypot(n.x-i.x,n.z-i.z)-i.r);return e}function KT(n,t=en){const e=Math.hypot(n.x,n.z);let i=Rn-e,s=e>1e-6?{x:n.x/e*Rn,z:n.z/e*Rn}:{x:Rn,z:0};for(const r of t){const a=Math.hypot(n.x-r.x,n.z-r.z)-r.r;a<i&&(i=a,s={x:r.x,z:r.z})}return s}function YT(n,t,e,i=en){let s=Bh(n.x,n.z,t.x,t.z,0,i);if(!s){let d=1/0;for(const p of i){const g=Math.hypot(n.x-p.x,n.z-p.z)-p.r;g<d&&(d=g,s=p)}d>$a&&(s=null)}if(!s)return null;let r=s.x-t.x,a=s.z-t.z,o=Math.hypot(r,a);o<1e-6&&(r=n.x-s.x,a=n.z-s.z,o=Math.hypot(r,a),o<1e-6&&(r=1,a=0,o=1));let l=s.x+r/o*(s.r+e),c=s.z+a/o*(s.r+e);const u=Rn-1,h=Math.hypot(l,c);return h>u&&(l*=u/h,c*=u/h),eg(l,c,e,i)}function hg(n,t,e=en){const i=KT(n,e);let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r);if(a<1e-6){const o=Math.hypot(n.x,n.z);s=o>1e-6?-n.x:1,r=o>1e-6?-n.z:0,a=o>1e-6?o:1}return{x:n.x+s/a*t,z:n.z+r/a*t}}function ZT(n){return L1[n]}function sp(n){return P1[n]}const JT=.7;function jT(n,t=1){const e=Math.min(1,Math.max(0,t));return{move:1,dodge:dg[n]*e*JT,aim:0}}const qa={aggressive:{id:"aggressive",label:"好戦的",description:"ぐいぐい前に出て攻める。反応はやや粗い。",weights:{approach:34,shoot:30,evade:8,guard:6,retreat:2,strafe:14,jump:22}},cautious:{id:"cautious",label:"慎重",description:"距離を見て、守りと引き際を大事にする。反応は鋭い。",weights:{approach:12,shoot:24,evade:16,guard:22,retreat:14,strafe:16,jump:6}},calm:{id:"calm",label:"冷静",description:"どの行動も均等に選び、状況補正がそのまま効く。反応はいちばん確か。",weights:{approach:20,shoot:22,evade:14,guard:16,retreat:8,strafe:16,jump:12}},cheerful:{id:"cheerful",label:"元気",description:"よく動き、よく撃つ。回避も多め。反応はふつう。",weights:{approach:24,shoot:26,evade:20,guard:6,retreat:4,strafe:20,jump:18}},free:{id:"free",label:"自由奔放",description:"ウェイトの偏りが小さく、その場の気分(乱数)で大きく揺れる。反応はムラが大きい。",weights:{approach:18,shoot:18,evade:16,guard:14,retreat:14,strafe:20,jump:16}},shy:{id:"shy",label:"臆病",description:"距離を取りたがり、詰められると露骨に下がる。反応は遅れがち。",weights:{approach:8,shoot:20,evade:18,guard:18,retreat:22,strafe:12,jump:5}}},Bu=Object.keys(qa),Sc=480*60*1e3;function QT(n){const t=Math.min(Math.max(0,n),Sc),e=Math.floor(t/6e4);return e<5?{coins:0,minutes:e,capped:n>Sc}:{coins:e*2,minutes:e,capped:n>Sc}}function tA(n){const t=n.foe;return t?t.windingUp&&t.windupKind==="melee"?"windup_melee":t.windingUp&&t.windupKind==="ranged"?"windup_ranged":t.airborne?"airborne":t.dashingToward?"dash_in":t.guarding?"foe_guard":t.tumbling?"foe_tumbling":null:null}const dg={calm:.85,cautious:.8,cheerful:.7,aggressive:.65,shy:.6,free:.5};function fg(n){return Math.min(1,Math.max(0,.45+n*.11))}function eA(n){const t=Math.min(1,Math.max(0,n.skillScale??1));return dg[n.personality]*t}const nA={aggressive:.1,cautious:.2,calm:.26,cheerful:.14,free:.24,shy:.16};function rp(n,t){const e=nA[n];return t===void 0?e:e*fg(t)}const ap=.6,iA=.9,op=600,sA=300,pg=2e3,lp=600,rA=.8,aA=1.2;function oA(n,t,e){const i=ap+(iA-ap)*Math.min(1,Math.max(0,e));return n+t*i}function lA(n){return n.losClear&&n.distW>n.holdDist*aA?"forward":"side"}function cA(n,t,e){return e>=n&&e<=t+sA}function uA(n,t){return t>=n&&t-n<=pg}const hA=.5;function dA(n){return n.baited&&n.startMs>=n.cutAtMs&&n.startMs-n.cutAtMs<=pg?hA:1}function fA(n,t){return Math.max(n,t??0)+rA}const pA={windup_melee:{aggressive:{shoot:1.6,jump:1.5},cautious:{guard:2,evade:1.6},calm:{strafe:1.7,evade:1.3},cheerful:{evade:1.9},free:{jump:1.5},shy:{guard:1.7,retreat:1.8}},windup_ranged:{aggressive:{approach:1.6},cautious:{guard:1.9},calm:{evade:1.7},cheerful:{evade:2,strafe:1.4},free:{evade:1.3,jump:1.3},shy:{guard:1.7}},airborne:{aggressive:{shoot:1.6},cautious:{evade:1.8},calm:{shoot:1.4,evade:1.4},cheerful:{evade:1.8},free:{jump:1.5},shy:{retreat:1.8}},dash_in:{aggressive:{jump:1.6},cautious:{guard:2,evade:1.6},calm:{strafe:1.7},cheerful:{evade:1.8,strafe:1.4},free:{jump:1.3},shy:{retreat:2,guard:1.6}},foe_guard:{aggressive:{shoot:1.3},cautious:{strafe:1.7},calm:{strafe:1.5},cheerful:{strafe:1.6},free:{jump:1.4},shy:{shoot:1.2}},foe_tumbling:{aggressive:{approach:1.5,jump:1.4},cautious:{shoot:1.4},calm:{shoot:1.3},cheerful:{approach:1.4},free:{jump:1.4},shy:{shoot:1.5}}},mA={windup_melee:{guard:"近接予備動作を検知。防御",strafe:"大振り予備動作を検知。側方へ移動",evade:"振りかぶり中に回避",shoot:"振りかぶり中に先制攻撃",jump:"斬撃を跳躍回避。上方から照準",retreat:"斬撃範囲外まで後退"},windup_ranged:{evade:"射撃チャージを検知。発射前に回避",guard:"射撃チャージを検知。正面防御",approach:"発射前に近距離へ進入",strafe:"射線外へ側方移動"},airborne:{shoot:"跳躍中の敵機を射撃",evade:"降下攻撃を回避",jump:"空中迎撃",retreat:"着地点から離脱"},dash_in:{jump:"急接近を検知。跳躍迎撃",guard:"突進を検知。迎撃防御",strafe:"急接近をいなし、側方から後方へ回り込み",evade:"突進を側方跳躍で回避",retreat:"後退して間合いを復元"},foe_guard:{strafe:"正面防御を避けて攻撃角を変更",shoot:"敵機の防御越しに攻撃",jump:"防御を跳び越え、上方から照準"},foe_tumbling:{shoot:"敵機の姿勢制御喪失。回避復帰前に射撃",approach:"敵機の姿勢制御喪失。急速接近",jump:"敵機の姿勢制御喪失。跳躍攻撃"}},gA={windup_melee:"近接攻撃予備動作に対応",windup_ranged:"射撃チャージに対応",airborne:"敵機の跳躍接近に対応",dash_in:"敵機の急接近に対応",foe_guard:"敵機の防御態勢に対応",foe_tumbling:"敵機の姿勢制御喪失に合わせて攻撃を変更"};function Xh(n,t){var e;return((e=mA[n])==null?void 0:e[t])??gA[n]}function mg(n,t){const i={...qa[n.personality].weights},s=[`性格「${qa[n.personality].label}」の基本傾向`],r=Xt[n.weapon].kind,a=r==="melee",o=Zh(n.weapon,n.rangeBand,n.engageRange);if(o){const u=n.distance/Oh,h=Yh(n.engageRange)?`攻撃の間合い(${Nl(n.weapon,n.engageRange).toFixed(1)}m)`:`基本間合い(${o.min.toFixed(1)}〜${o.max.toFixed(1)}m)`;u>o.max?(i.approach*=1.8,i.jump*=1.4,a?(i.shoot*=.4,i.jump*=1.6,s.push(`${h}より遠いので近づきたい(近接武器は遠距離が苦手)`)):s.push(`${h}より遠いので接近を優先`)):u<o.min?(i.retreat*=2.6,i.strafe*=1.8,i.approach*=.3,i.jump*=.5,s.push(`${h}より近いので、下がって距離を取り直す`)):s.push(`${h}の内。動きは相棒の判断に任せる`)}else _A(i,s,n.distance,r);xA(i,s,n);const l=tA(n),c=l!==null&&t!==void 0&&t<eA(n);if(c&&l){const u=pA[l][n.personality];for(const h of Object.keys(u))i[h]*=u[h]??1}return{weights:i,reasons:s,trigger:l,reacted:c}}function _A(n,t,e,i){const s=i==="melee",r=kr(i)*Oh,a=!s&&e<r*Pl,o=!s&&!a&&e<=r*Dl;e>110?(n.approach*=1.8,n.jump*=1.4,s?(n.shoot*=.4,n.jump*=1.6,t.push("遠いので近づきたい(近接武器は遠距離が苦手)")):!a&&!o&&t.push("距離が遠いので接近を優先")):e<=55?(n.approach*=.3,n.shoot*=1.5,n.jump*=.5,n.strafe*=.7,t.push("間合いに入ったので攻撃寄り")):(n.shoot*=1.25,n.strafe*=1.6,t.push("間合いを保ちながら攻撃寄り")),a?(n.retreat*=2.6,n.strafe*=1.8,n.approach*=.3,t.push("射撃の間合いより近いので、下がって距離を取り直す")):o&&(n.approach*=.3,n.shoot*=1.2,n.strafe*=1.3,t.push("射撃の間合いを保って撃ち合う"))}function xA(n,t,e){e.selfHpRatio>.3||(e.personality==="shy"||e.personality==="cautious"?(n.retreat*=2.2,n.guard*=1.8,n.approach*=.4,n.jump*=.3,t.push("HPが少なくて慎重になっている")):e.personality==="aggressive"?(n.shoot*=1.3,n.jump*=1.2,t.push("HPが少ないが攻めの姿勢は崩さない")):(n.evade*=1.5,n.guard*=1.3,n.jump*=.7,t.push("HPが少なくて守りを意識")))}function vA(n,t,e,i){if(i!=null&&i.gambit)return MA(n,i.gambit);const{weights:s,reasons:r,trigger:a,reacted:o}=mg(n,e),l=Object.entries(s),c=l.reduce((g,[,_])=>g+_,0);let u=Math.min(.999999,Math.max(0,t))*c,h="shoot";for(const[g,_]of l)if(u-=_,u<0){h=g;break}const d={base:r[0]};r.length>1&&(d.situation=r.slice(1).join(" / ")),o&&a&&(d.reaction=Xh(a,h));const p=d.reaction?[...r,d.reaction].join(" / "):r.join(" / ");return{action:h,trigger:a,reacted:o,reasonParts:d,reason:p}}function MA(n,t){const{reasons:e}=mg(n),i=NA(t.rule),s=t.action,r=t.rule.cond,a=`ガンビット「${i}」`,o={base:e[0],gambit:a};e.length>1&&(o.situation=e.slice(1).join(" / "));let l=null;PA(r)&&(l=r,o.reaction=Xh(r,s));const c=[...e,a,...o.reaction?[o.reaction]:[]].join(" / ");return{action:s,trigger:l,reacted:o.reaction!==void 0,reasonParts:o,reason:c,gambitLabel:i}}const cp={windup_melee:"近接攻撃予備動作",windup_ranged:"射撃チャージ中",airborne:"跳躍接近",dash_in:"急接近",foe_guard:"防御態勢",foe_tumbling:"姿勢制御喪失"},up={evade:"回避",guard:"ガード",lamp:"灯"},gg=["approach","shoot","evade","guard","retreat","strafe","jump","cover","corner"],_g={approach:"接近",shoot:"攻撃",evade:"回避",guard:"ガード",retreat:"後退",strafe:"回り込み",jump:"ジャンプ",cover:"壁陰に隠れる",corner:"壁際に追い込む"},hp={approach:"前に出る",shoot:"先に打ち込む",evade:"身をかわす",guard:"ガードで受ける",retreat:"下がって間合いを取る",strafe:"横へ回り込む",jump:"跳んで仕掛ける",cover:"壁陰に隠れる",corner:"壁際に追い込む"};function yA(n){if(!n||typeof n!="object")return null;const t=n;return t.version!==1||typeof t.rivalName!="string"||!Array.isArray(t.decisions)||!Array.isArray(t.hits)||t.result!=="win"&&t.result!=="lose"&&t.result!=="draw"||!Bu.includes(t.rivalPersonality)||!Bu.includes(t.playerPersonality)?null:t}function dp(n){let t=null;for(const e of gg)n[e]>0&&(t===null||n[e]>n[t])&&(t=e);return t}function fp(){return{approach:0,shoot:0,evade:0,guard:0,retreat:0,strafe:0,jump:0,cover:0,corner:0}}function SA(n){const t=n.decisions.filter(u=>u.actor==="player"),e=fp(),i=fp();let s=0,r=0;for(const u of t)e[u.action]+=1,u.trigger!==null&&(r+=1,u.reacted&&(s+=1,i[u.action]+=1));const a=qa[n.playerPersonality].label,o=dp(e);if(!o)return{actionCounts:e,reactionsHit:s,reactionsTotal:r,summaryText:`${a}な性格だが、今回は判断を下す前に決着した。`};const l=`${a}らしく、${hp[o]}判断が目立った（${t.length}回中${e[o]}回）。`;let c;if(r===0)c="相手の仕掛けを読む場面はなかった。";else if(s===0)c=`相手の仕掛けには${r}回とも反応できなかった。`;else{const u=dp(i);c=`相手の仕掛けには${r}回中${s}回反応し、${hp[u]}場面が多かった。`}return{actionCounts:e,reactionsHit:s,reactionsTotal:r,summaryText:l+c}}const bA=2500,EA=10,xg=25,TA=1.8,$h={windup_melee:null,windup_ranged:null,airborne:null,dash_in:null,foe_guard:null,foe_tumbling:null,foe_far:{min:2,max:60,def:xg,step:.5,unit:"m"},foe_near:{min:.5,max:20,def:TA,step:.1,unit:"m"},los_blocked:null,foe_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},self_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},foe_overheated:null},Oe=(n,t,e)=>Math.min(e,Math.max(t,n));function vg(n){const t=$h[n.cond];return t?typeof n.param=="number"&&Number.isFinite(n.param)?n.param:t.def:null}function AA(n){const t=n.cooldownSec;return typeof t=="number"&&Number.isFinite(t)&&t>=0?t*1e3:bA}function wA(n,t){const e=$h[n];if(!(!e||typeof t!="number"||!Number.isFinite(t)))return Oe(t,e.min,e.max)}function RA(n){if(!(typeof n!="number"||!Number.isFinite(n)))return Oe(n,0,EA)}const Mg={approach:{label:"停止距離",min:.8,max:30,step:.1,unit:"m"},shoot:{label:"間合い",min:.8,max:60,step:.2,unit:"m"},evade:null,guard:null,retreat:{label:"距離",min:.5,max:40,step:.5,unit:"m"},strafe:{label:"半径",min:.8,max:30,step:.2,unit:"m"},jump:null,cover:{label:"壁からの距離",min:.5,max:3,step:.1,unit:"m"},corner:{label:"間合い",min:.8,max:30,step:.2,unit:"m"}},bc=2500;function yg(n,t){const e=Mg[n];if(!(!e||typeof t!="number"||!Number.isFinite(t)))return Oe(t,e.min,e.max)}function Sg(n){return yg(n.action,n.aparam)??null}const bg=["windup_melee","windup_ranged","airborne","dash_in","foe_guard","foe_tumbling"],CA=[...bg,"foe_far","foe_near","los_blocked","foe_near_wall","self_near_wall","foe_overheated"],IA={windup_ranged:"相手が射撃チャージ",windup_melee:"相手が斬りかかり",airborne:"相手が滞空",dash_in:"相手が詰めてきた",foe_guard:"相手が防御中",foe_tumbling:"相手がタンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線が遮られている",foe_near_wall:"敵が壁際",self_near_wall:"自分が壁際",foe_overheated:"相手がオーバーヒート中"},LA={windup_ranged:"射撃チャージ中",windup_melee:"斬りかかり",airborne:"滞空中",dash_in:"詰めてきた",foe_guard:"防御中",foe_tumbling:"タンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線遮断",foe_near_wall:"敵壁際",self_near_wall:"自分壁際",foe_overheated:"オーバーヒート中"};function PA(n){return bg.includes(n)}function Eg(n,t=!1){const e=(t?LA:IA)[n.cond],i=vg(n),s=$h[n.cond];if(i===null||!s)return e;const r=`${+i.toFixed(2)}${s.unit}`,a=n.cond==="foe_far"?"超":n.cond==="foe_near"?"未満":"以下";return`${e}(${r}${a})`}function DA(n){const t=n.side==="right"?"（右）":n.side==="left"?"（左）":"",e=Sg(n),i=Mg[n.action],s=e!==null&&i?`（${i.label}${e.toFixed(1)}${i.unit}）`:"";return`${_g[n.action]}${t}${s}`}function NA(n){return`${Eg(n)} → ${DA(n)}`}function UA(n,t){const e=t.snap,i=vg(n)??0;switch(n.cond){case"windup_melee":return e.windingUp&&e.windupKind==="melee";case"windup_ranged":return e.windingUp&&e.windupKind==="ranged";case"airborne":return e.airborne;case"dash_in":return e.dashingToward;case"foe_guard":return e.guarding;case"foe_tumbling":return e.tumbling;case"foe_far":return t.distance>i;case"foe_near":return t.distance<i;case"los_blocked":return!!t.selfPos&&!!t.foePos&&ai(t.selfPos.x,t.selfAlt??0,t.selfPos.z,t.foePos.x,t.foeAlt??0,t.foePos.z,0)!==null;case"foe_near_wall":return!!t.foePos&&Ou(t.foePos)<=i;case"self_near_wall":return!!t.selfPos&&Ou(t.selfPos)<=i;case"foe_overheated":return!!e.overheated}}function FA(n,t,e,i){for(const s of n){const r=e[s.id];if(!(r!==void 0&&i-r<AA(s))&&UA(s,t))return{rule:s,action:s.action}}return null}function zu(){return[{id:"g1",cond:"windup_ranged",action:"guard"},{id:"g2",cond:"dash_in",action:"strafe",side:"right"}]}const pp=[[],[{cond:"windup_ranged",action:"guard"}],[{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"}],[{cond:"windup_ranged",action:"retreat"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_ranged",action:"retreat"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"foe_guard",action:"approach"},{cond:"windup_ranged",action:"cover"}]];function OA(n){const t=Math.min(pp.length-1,Math.max(0,Math.floor(n)||0));return pp[t].map((e,i)=>({...e,id:`r${i+1}`}))}function BA(n){if(!Array.isArray(n))return zu();const t=[],e=new Set;for(const i of n){if(!i||typeof i!="object")continue;const s=i;if(typeof s.id!="string"||!s.id||e.has(s.id)||!CA.includes(s.cond)||!gg.includes(s.action))continue;const r={id:s.id,cond:s.cond,action:s.action};(s.side==="left"||s.side==="right")&&(r.side=s.side);const a=wA(r.cond,s.param);a!==void 0&&(r.param=a);const o=RA(s.cooldownSec);o!==void 0&&(r.cooldownSec=o);const l=yg(r.action,s.aparam);l!==void 0&&(r.aparam=l),e.add(s.id),t.push(r)}return n.length>0&&t.length===0?zu():t}const Fo={min:.8,max:60},qh=1.8,zA=1;function Tg(n){return Xt[n].kind==="ranged"?{min:10,max:18}:{min:.8,max:1.6}}function kA(n,t,e="min"){const i=n&&typeof n=="object"?n:null,s=o=>typeof o=="number"&&Number.isFinite(o);if(!i||!s(i.min)||!s(i.max))return Tg(t);let r=Oe(i.min,Fo.min,Fo.max),a=Oe(i.max,Fo.min,Fo.max);return r>a&&(e==="min"?a=r:r=a),{min:r,max:a}}function Kh(n,t){if(Xt[t].kind==="ranged")return{min:n.min,max:n.max};const e=Math.min(n.max,qh);return{min:Math.min(n.min,zA,e),max:e}}function Yh(n){return typeof n=="number"&&Number.isFinite(n)&&n>0}function Nl(n,t){return Xt[n].kind==="melee"?Math.min(t,qh):t}function HA(n,t){const e=Nl(n,t);let i=e*Dl;return Xt[n].kind==="melee"&&(i=Math.min(i,qh)),{min:Math.min(e*Pl,i),max:i}}function Zh(n,t,e){return Yh(e)?HA(n,e):t?Kh(t,n):null}const ku={min:.7,max:1.6},GA=900,VA=["evade","strafe","retreat","guard"];function mp(n){return VA.includes(n)}function io(n,t,e){const i=Xt[n].kind;if(i!=="ranged")return null;const s=kr(i),r=Zh(n,t,e)??{min:s*Pl,max:s*Dl};return{min:r.min*ku.min,max:r.max*ku.max}}function WA(n,t,e,i){const s=io(n,e,i);return s!==null&&t>=s.min&&t<=s.max}function XA(n,t){return Xt[n].kind==="ranged"&&t.inEnvelope&&t.losClear&&t.cooldownReady}const $A={fire_first:"撃てる間合い。かわしながら撃ち返す",counter:"かわした直後、反撃に転じる"};function qA(n,t){const e=Xt[t.weapon].kind==="ranged",i=t.counterUntil>t.nowMs,s=h=>{let d=i?t.counterUntil:0;return e?h.action==="shoot"?d=0:h.reacted&&mp(h.action)&&(d=t.nowMs+GA):d=0,{decision:h,override:null,moveAlong:null,counterUntil:d}};if(n.gambitLabel!==void 0||!e||!t.fireReady||n.action==="shoot")return s(n);let r=null;if(i?r="counter":n.reacted&&mp(n.action)&&(r="fire_first"),!r)return s(n);const a=n.action,o=a==="evade"||a==="strafe"||a==="retreat"?a:null,l={...n.reasonParts};n.reacted&&n.trigger&&(l.reaction=Xh(n.trigger,"shoot"));const c=$A[r],u=[l.base,l.situation,l.reaction,c].filter(h=>!!h);return{decision:{...n,action:"shoot",reasonParts:l,reason:u.join(" / ")},override:r,moveAlong:o,counterUntil:0}}function so(n,t,e){const i=io(n,t,e);return i?i.max:wT}const KA="遠いので全速で間合いへ詰める",gp=["windup_melee","windup_ranged"];function YA(n,t){const e=n.reacted&&n.trigger!==null&&gp.includes(n.trigger);if(n.gambitLabel!==void 0||e||t.distWorld<=so(t.weapon,t.band,t.engageRange))return{decision:n,rush:!1};const{base:i,situation:s}=n.reasonParts,r=[i,s,KA].filter(l=>!!l).join(" / "),a=n.trigger!==null&&gp.includes(n.trigger)?n.trigger:null,o={base:i};return s&&(o.situation=s),{decision:{...n,action:"approach",trigger:a,reacted:!1,reasonParts:o,reason:r},rush:!0}}const _p=[2,2,3,3,4,4];function xp(n,t){const e=Xt[n].volley;if(n!=="missile"||t===void 0||t===null)return e;const i=Math.min(_p.length-1,Math.max(0,Math.floor(t)||0));return Math.min(e,_p[i])}function vp(n,t=Xt[n].volley){return Math.max(0,t-1)*Xt[n].volleyIntervalMs}const ZA=.06;function JA(n,t){return Math.max(0,Math.floor(n))*(1-Oe(t,0,1))*ZA}const Ag=2.4,jA=3500,QA=1.3,tw=.8,ew=300,Mp=.4,nw=.2,iw=.15,sw=Ag,rw=120,Jh=(n,t)=>({x:n.x*t,y:n.y*t,z:n.z*t}),Un=n=>{const t=qs(n);return t>1e-9?Jh(n,1/t):{x:0,y:0,z:1}},wg=(n,t)=>Math.acos(Oe(si(Un(n),Un(t)),-1,1));function aw(n){const t=Math.max(1,Math.floor(n));return Array.from({length:t},(e,i)=>({yaw:t===1?0:-Mp+2*Mp*i/(t-1),pitch:nw}))}function ow(n,t,e,i,s=Xt.missile.projectileSpeed){const r=t.x-n.x,a=t.z-n.z,o=(Math.hypot(r,a)>1e-6?Math.atan2(r,a):0)+e,l=Math.cos(i);return{pos:{...n},vel:{x:Math.sin(o)*l*s,y:Math.sin(i)*s,z:Math.cos(o)*l*s},ageMs:0,locked:!0,los:Un(pn(t,n)),losOverMs:0}}function lw(n,t,e){return e>0?wg(n,t)/e:0}function cw(n,t,e){const i=Un(n),s=Un(t),r=Math.acos(Oe(si(i,s),-1,1)),a=Math.max(0,e);if(r<=a)return s;const o=Math.sin(r);if(o<1e-6){const u=Un({x:i.z,y:0,z:-i.x});return Un({x:i.x*Math.cos(a)+u.x*Math.sin(a),y:i.y*Math.cos(a),z:i.z*Math.cos(a)+u.z*Math.sin(a)})}const l=Math.sin(r-a)/o,c=Math.sin(a)/o;return Un({x:i.x*l+s.x*c,y:i.y*l+s.y*c,z:i.z*l+s.z*c})}function uw(n,t,e){const i=Math.max(0,e),s=qs(n.vel);let r=Un(n.vel),a=n.locked,o=n.los,l=n.losOverMs??0;if(a){const u=pn(t,n.pos),h=Un(u),d=n.ageMs>=ew;d&&o&&(l=lw(o,h,i)>sw?l+i*1e3:0),o=h,d&&(wg(r,u)>tw||l>=rw)?a=!1:r=cw(r,u,Ag*i)}const c=Jh(r,s);return{pos:{x:n.pos.x+c.x*i,y:n.pos.y+c.y*i,z:n.pos.z+c.z*i},vel:c,ageMs:n.ageMs+i*1e3,locked:a,los:o,losOverMs:l}}function hw(n,t,e){const i=pn(t,n),s=si(i,i),r=s<1e-12?0:Oe(si(pn(e,n),i)/s,0,1);return qs(pn(e,{x:n.x+i.x*r,y:n.y+i.y*r,z:n.z+i.z*r}))}function yp(n,t,e,i,s=en){return ai(n.x,n.y,n.z,t.x,t.y,t.z,iw,s)?"tower":hw(n,t,e)<=QA?"hit":t.y<=0?"ground":i>=jA?"expired":null}const Rg=1.2,dw=.5,fw=Math.PI/3,pw=5,mw=25,gw=1.5,_w=8,Hu=.1,xw=120,jh=14,vw=4.3*1.5*1.4*1.6,Mw=5.2,yw=2.2,Sp=(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x});function Sw(n){return Oe(pw-n*mw,gw,_w)}function Cg(n,t,e,i){const s=i>0?qs(pn(t,n))/i:0;return{x:t.x+e.x*s,y:t.y+e.y*s,z:t.z+e.z*s}}function bw(n,t){return Oe(Math.min(n,t),0,1)}function Ew(n,t,e,i,s){const r=Un(n),a=Math.abs(r.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},o=Un(Sp(r,a)),l=Sp(r,o),c=Math.max(0,t)*Math.PI/180*bw(i,s),u=e*Math.PI*2,h=Math.cos(c),d=Math.sin(c),p=o.x*Math.cos(u)+l.x*Math.sin(u),g=o.y*Math.cos(u)+l.y*Math.sin(u),_=o.z*Math.cos(u)+l.z*Math.sin(u);return Un({x:r.x*h+p*d,y:r.y*h+g*d,z:r.z*h+_*d})}function Tw(n,t,e,i,s){const r=s(),a=s(),o=s();return Jh(Ew(pn(t,n),i,r,a,o),e)}function Ig(n,t){const e=-t.x,i=-t.z,s=Math.hypot(e,i);return s<1e-9?!1:(Math.sin(n)*e+Math.cos(n)*i)/s>=Math.cos(fw)-1e-12}function Aw(n,t,e){return n&&Ig(t,e)?dw:Rg}function bp(n,t,e,i,s,r,a=en){const o=Vh(n,t,e,i);if(o.dist<=s){const c=Wh(n,t,e,i,s)??o.t,u={x:n.x+(t.x-n.x)*c,y:n.y+(t.y-n.y)*c,z:n.z+(t.z-n.z)*c},h=ai(n.x,n.y,n.z,u.x,u.y,u.z,Hu,a);return h?{kind:"tower",obstacle:h}:{kind:"hit",t:c}}const l=ai(n.x,n.y,n.z,t.x,t.y,t.z,Hu,a);return l?{kind:"tower",obstacle:l}:t.y<=0?{kind:"ground"}:r>=xw?{kind:"spent"}:null}function Lg(n,t,e,i,s=jh){const r=Math.hypot(e,i);if(r<1e-9)return[n,t];const a=e/r,o=i/r,l=n*a+t*o;return l>=s?[n,t]:[n+a*(s-l),t+o*(s-l)]}const ww=1;function Pg(n,t,e=ww){if(!n)return{x:t.x,y:t.y,z:t.z};const i=Oe(e,0,1);return{x:n.x*i+t.x*(1-i),y:n.y*i+t.y*(1-i),z:n.z*i+t.z*(1-i)}}const Ep=450,Rw=900,Gu=3.1*1.4*1.6,Dg=.8,Cw=1.6,Iw=.6,Lw=8,Qh=.5,Ng=60,Pw=.45;function td(n){return Ep+Oe(n,0,1)*(Rw-Ep)}function Vu(n,t,e){const i=kr(Xt[n].kind),s=Zh(n,t,e)??{min:i*Pl,max:i*Dl};return{hold:(s.min+s.max)/2,far:s.max}}function Dw(n){let t=Gu*Dg*Math.max(0,n.moveMul);n.melee&&n.distW<=Lw&&(t=Math.min(t,Gu/Math.max(1,n.boostMul)));const e=t*Iw,i=Oe((n.distW-n.holdDist)*Cw,-e,e);return{x:n.dirX*i-n.dirZ*n.side*t,z:n.dirZ*i+n.dirX*n.side*t}}const Nw=80,Tp=100,Uw=250,Ap=350,Fw=550;function Ug(n,t,e){const i=e!==null?Nw:Ng,s=e!==null?e:t;if(n>=i)return 0;const r=Math.max(1e-6,i-s);return Pw*Oe((i-n)/r,0,1)}function Ow(n){return Tp+Oe(n,0,1)*(Uw-Tp)}function Bw(n){return Ap+Oe(n,0,1)*(Fw-Ap)}function wp(n,t,e,i,s,r,a,o=en){if(s<=0)return!1;const l=r>0?o.filter(c=>c.h>r):o;return Bh(n,t,n+e*s,t+i*s,a,l)!==null}function zw(n,t,e,i,s=0){const r=Math.hypot(t.x,t.z);if(r<1e-9)return{vx:t.x,vz:t.z};const a=i??r*Qh;if(!(a>0))return{vx:t.x,vz:t.z};const o=t.x/r,l=t.z/r,c=-l,u=o;let h=null;for(const w of e){const M=w.x-n.x,R=w.z-n.z,A=w.r+s,x=M*o+R*l,E=M*c+R*u;x<=0||x-A>a||Math.abs(E)>=A||(!h||x<h.along)&&(h={rx:M,rz:R,along:x,lat:E,c:A})}if(!h)return{vx:t.x,vz:t.z};const d=h.lat>0?-1:1,p=Math.hypot(h.rx,h.rz),g=h.rx/p,_=h.rz/p,f=p>h.c?Math.asin(h.c/p):Math.PI/2,m=Math.cos(f),v=Math.sin(f)*d;return{vx:(g*m-_*v)*r,vz:(_*m+g*v)*r}}const Rp=3.5,kw=16,Hw=3,Cp=1e3,Gw=2e3;function Vw(n,t){return(Math.max(0,n)+Math.max(0,t))/2}function Ww(n){return(Oe(n,0,1)*2-1)*Hw}function Xw(n){return Cp+Oe(n,0,1)*(Gw-Cp)}function $w(n,t,e,i,s,r){if(i===null||r||n>zh||i<Rp)return sg(n,t,e);const a=Oe(i+s,Rp,kw);return e?Math.max(a,ng):a}const qw=700,Ip=250,Kw=500,Yw=ug;function Fg(n,t){return Math.min(vw*Math.max(0,n),Yw/Math.max(1,t))}function Zw(n,t,e,i){const s=i?i==="right"?1:-1:e<.5?1:-1;return{startMs:n,untilMs:n+qw,flipAtMs:n+Ip+Oe(t,0,1)*(Kw-Ip),side:s}}function ed(n,t){return!n||t<n.startMs||t>=n.untilMs?0:t<n.flipAtMs?n.side:n.side===1?-1:1}function vr(n,t,e,i){if(Yh(e))return Nl(n,e);const s=kr(Xt[n].kind);if(!t)return s;const r=Kh(t,n),a=Oe(s,r.min,r.max);return i!==void 0&&i<=a?r.min:a}const Jw={ranged:[{min:6.6,max:30},{min:8,max:26.6},{min:9.4,max:23.4},{min:10,max:20.6},{min:11.4,max:18.6},{min:12,max:16.6}],melee:[{min:.8,max:3},{min:.8,max:2.6},{min:.8,max:2.2},{min:.8,max:1.8},{min:.8,max:1.6},{min:.8,max:1.4}]};function jw(n,t){const e=Jw[Xt[t].kind],i=Math.min(e.length-1,Math.max(0,Math.floor(n)||0));return{...e[i]}}const Og=30;function Qw(n,t){return Xt[t].kind!=="ranged"?{...n}:{min:n.min,max:Math.max(n.max,Og)}}const tR=Og;function eR(n){return Math.max(n,tR)*ku.max}function nR(n,t,e){return n+Math.max(0,t)*(e/1e3)}function iR(n){return Xt[n.weapon].kind==="ranged"&&n.approaching&&n.intent&&!n.windingUp&&!n.tumbling&&n.cooldownReady&&n.distWorld<=n.lockRange&&n.losClear}const fr={normal:.25,rare:.15,super:.05},sR=[{id:"back:ribbon",label:"リボン",kind:"back",value:"ribbon",rarity:"normal",unlockable:!0},{id:"weapon:hammer",label:"ハンマー",kind:"weapon",value:"hammer",rarity:"normal",unlockable:!0},{id:"ear:rabbit",label:"うさ耳",kind:"ear",value:"rabbit",rarity:"rare",unlockable:!0},{id:"back:jet",label:"ジェットパック",kind:"back",value:"jet",rarity:"rare",unlockable:!0},{id:"ear:headgear",label:"ヘッドギア",kind:"ear",value:"headgear",rarity:"super",unlockable:!0},{id:"weapon:dagger",label:"デュアルダガー",kind:"weapon",value:"dagger",rarity:"super",unlockable:!0}];function rR(n,t){const e=Math.min(.999999,Math.max(0,t)),i=e<fr.super?["super","rare","normal"]:e<fr.super+fr.rare?["rare","normal"]:e<fr.super+fr.rare+fr.normal?["normal"]:[];if(i.length===0)return{droppedId:null,rarity:null,bonusCoins:0};for(const s of i){const r=sR.filter(a=>a.rarity===s&&!n.includes(a.id));if(r.length>0){const a=e*997%1;return{droppedId:r[Math.floor(a*r.length)%r.length].id,rarity:s,bonusCoins:0}}}return{droppedId:null,rarity:null,bonusCoins:50}}function aR(n,t){return n?{coins:35+Math.max(0,Math.floor(t)||0)*10}:{coins:8}}const Bs=[{name:"ブロンズ",minWins:0},{name:"シルバー",minWins:5},{name:"ゴールド",minWins:12},{name:"プラチナ",minWins:22},{name:"ダイヤ",minWins:35},{name:"マスター",minWins:55}];function zs(n){let t=0;for(let i=0;i<Bs.length;i++)n>=Bs[i].minWins&&(t=i);const e=t+1<Bs.length?Bs[t+1]:null;return{rank:Bs[t],index:t,next:e,winsToNext:e?e.minWins-n:0}}const Ec=[{name:"ミント",personality:"cheerful",weapon:"blaster",hairStyle:"twin",hairColor:"#57b96a",outfitColor:"#3cb8a6",ear:"cat",back:"wing"},{name:"ソラ",personality:"free",weapon:"blaster",hairStyle:"short",hairColor:"#5aa7e5",outfitColor:"#5aa7e5",ear:"antenna",back:"none"},{name:"ピノ",personality:"shy",weapon:"wand",hairStyle:"braid",hairColor:"#b58a3c",outfitColor:"#e5a83c",ear:"none",back:"pack"},{name:"カエデ",personality:"calm",weapon:"blade",hairStyle:"long",hairColor:"#a03c2e",outfitColor:"#9a6ff0",ear:"none",back:"ribbon"},{name:"ユズ",personality:"aggressive",weapon:"hammer",hairStyle:"ponytail",hairColor:"#e5a83c",outfitColor:"#e56363",ear:"cat",back:"none"},{name:"リン",personality:"cautious",weapon:"wand",hairStyle:"bob",hairColor:"#666f7a",outfitColor:"#7a6ff0",ear:"headgear",back:"pack"},{name:"アカリ",personality:"aggressive",weapon:"dagger",hairStyle:"twin",hairColor:"#e56363",outfitColor:"#e5639a",ear:"rabbit",back:"jet"},{name:"ハヤテ",personality:"cheerful",weapon:"missile",hairStyle:"short",hairColor:"#d9d9e3",outfitColor:"#5a6b8c",ear:"antenna",back:"jet"},{name:"シズク",personality:"calm",weapon:"blade",hairStyle:"braid",hairColor:"#3cb8a6",outfitColor:"#4455cc",ear:"antenna",back:"wing"}];function oR(n){return{spec:Ec[Math.floor(Math.min(.999999,Math.max(0,n))*Ec.length)%Ec.length]}}const lR=6,cR=3.33,uR=10;function hR(n){return n==="foe_low_hp"?"foe_tumbling":n==="self_low_hp"?"windup_ranged":null}function dR(n,t){let e=n.rangeBand;const i=e&&typeof e=="object"?e:null;if(Xt[t].kind==="ranged"&&i&&typeof i.min=="number"&&typeof i.max=="number"&&Number.isFinite(i.min)&&Number.isFinite(i.max)&&i.max<=lR){const r=a=>Math.round(a*cR*100)/100;e={min:r(i.min),max:r(i.max)}}const s=Array.isArray(n.gambits)?n.gambits.map(r=>{if(!r||typeof r!="object")return r;const a=r,o=hR(a.cond);if(o){const l={...a,cond:o};return delete l.param,l}return a.cond==="foe_far"&&typeof a.param=="number"&&a.param<uR?{...a,param:xg}:r}):n.gambits;return{rangeBand:e,gambits:s}}const Wu=3,Bg=3,fR=4e3,pR=5,mR=jh;function gR(n=0){return{lamps:Wu,used:0,lastAttackAt:n,lastThreatAt:n,lastRegenAt:n}}function _R(n,t,e){return n||e<t}function xR(n,t,e){return t||n.lamps<=0?!1:(n.lamps-=1,n.used+=1,n.lastThreatAt=e,!0)}function vR(n,t,e){if(t&&(n.lastAttackAt=e),n.lamps>=Bg)return!1;const i=Math.max(n.lastAttackAt,n.lastThreatAt,n.lastRegenAt);return e-i<fR?!1:(n.lamps+=1,n.lastRegenAt=e,!0)}function MR(n,t=en){const e=Math.hypot(n.shotVel.x,n.shotVel.z),i=e<1e-9?1:-n.shotVel.z/e,s=e<1e-9?0:n.shotVel.x/e,r=(n.center.x-n.shotFrom.x)*i+(n.center.z-n.shotFrom.z)*s,a=n.vel.x*i+n.vel.z*s,o=1e-6,l=r>o?1:r<-o||a<-o?-1:1,c=p=>{const g=pR+(p===l?0:Math.abs(r));return{x:n.center.x+i*p*g,z:n.center.z+s*p*g,dirX:i*p,dirZ:s*p,side:p}},u=p=>Math.hypot(p.x,p.z)>Rn||ai(n.center.x,n.altitude,n.center.z,p.x,n.altitude,p.z,n.bodyR,t)!==null,h=c(l);if(!u(h))return h;const d=c(l===1?-1:1);return u(d)?h:d}const yR=n=>n==="strafe"||n==="evade";function SR(n){const t=yR(n.action)?n.side==="left"?"（左）":"（右）":"";return`${_g[n.action]}${t}`}function bR(n){return`${Eg(n,!0)} → ${SR(n)}`}function ER(n,t){if(!Array.isArray(n))return[];const e=new Set(t.map(s=>s.id)),i=[];for(const s of n)typeof s=="string"&&e.has(s)&&!i.includes(s)&&i.push(s);return i}function TR(n,t){const e=[];return n.forEach((i,s)=>{t.includes(i.id)||e.push({rule:i,no:s+1})}),e}const Qi={minCutIntervalMs:2600,blendMs:450,hardCutDist:14,killcamBlendMs:700,foeCutMs:1100,missileCutMs:1300,dollyRiseMs:160,dollyHoldMs:220,dollyReleaseMs:380,dollyAmount:.045,approachFarDist:90,approachNearDist:25,fovBase:44,fovWide:46,fovDolly:43.5,killcamFollowBreakupMs:1500,killcamFollowGroundMs:600,killcamHoldMs:1400,aimRate:3.5},Lp={back:8,height:-.5,shoulder:1.5},AR={back:4.7,height:-.35,shoulder:1.2},zg=1.2,nd=.6,Pp=.95;function kg(n){return{shot:"base",since:n,until:1/0,lastCutAt:n,cuts:0,dollyFrom:-1/0,dollyLast:-1/0}}const Xu=n=>Math.min(1,Math.max(0,n)),id=n=>{const t=Xu(n);return t*t*(3-2*t)},Tc=(n,t,e)=>n+(t-n)*e,Dp=(n,t,e)=>({x:Tc(n.x,t.x,e),y:Tc(n.y,t.y,e),z:Tc(n.z,t.z,e)});function Hg(n,t,e){const i=Xu((t-n.dollyFrom)/e.dollyRiseMs),s=1-Xu((t-n.dollyLast-e.dollyHoldMs)/e.dollyReleaseMs);return Math.min(i,s)}function wR(n,t,e=Qi){return id(Hg(n,t,e))}function RR(n,t,e,i=Qi){if(t==="ko")return n.shot==="killcam"?n:{...n,shot:"killcam",since:e,until:1/0,lastCutAt:e,cuts:n.cuts+1};if(n.shot==="killcam")return n;if(t==="playerFire"){const r=Hg(n,e,i);return{...n,dollyFrom:e-r*i.dollyRiseMs,dollyLast:e}}if(n.shot==="foeCut")return t==="foeSalvo"?{...n,shot:"missileCut",since:e,until:e+i.missileCutMs}:n;if(n.shot!=="base"||e-n.lastCutAt<i.minCutIntervalMs)return n;const s=t==="foeSalvo";return{...n,shot:s?"missileCut":"foeCut",since:e,until:e+(s?i.missileCutMs:i.foeCutMs),lastCutAt:e,cuts:n.cuts+1}}function CR(n,t,e){return!(n.shot==="foeCut"||n.shot==="missileCut")||!(t>=n.until||n.shot==="missileCut"&&!e&&t-n.since>250)?n:{...n,shot:"base",since:t,until:1/0,lastCutAt:t,cuts:n.cuts+1}}function IR(n,t,e,i=Qi){const s=e?i.killcamFollowBreakupMs:i.killcamFollowGroundMs;return t-n.since<s?"follow":"orbit"}function Oo(n,t){return{...n,shoulder:n.shoulder*Math.min(1,Math.max(.45,t))}}function Ca(n,t){const e=t.x-n.x,i=t.z-n.z,s=Math.hypot(e,i),r=Math.max(-Pp,Math.min(Pp,Math.atan2(t.y-n.y,s)));return{yaw:s>1e-6?Math.atan2(e,i):0,pitch:r}}function Np(n,t,e){let i=(t-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*e}function LR(n,t,e=Qi){const i=e.aimRate*Math.min(1,Math.max(.25,n/4));return 1-Math.exp(-i*t)}const _i=n=>({x:n.x,y:n.y+zg,z:n.z});function Gg(n,t){let e=0,i=0,s=0,r=0;for(const l of t){const c=l.x-n.x,u=l.y-n.y,h=l.z-n.z,d=Math.hypot(c,u,h);d<1e-6||(e+=c/d,i+=u/d,s+=h/d,r+=d)}const a=Math.hypot(e,i,s);if(a<1e-6||r<=0)return t.length>0?{...t[0]}:{...n,z:n.z+1};const o=Math.max(1,r/t.length);return{x:n.x+e/a*o,y:n.y+i/a*o,z:n.z+s/a*o}}const PR=.3;function Bo(n,t,e,i,s,r){const a=_i(n),o=Math.min(i,PR),l=Math.cos(o),c={x:Math.sin(e)*l,y:Math.sin(o),z:Math.cos(e)*l},u={x:-Math.cos(e),z:Math.sin(e)},h={x:a.x-c.x*s.back+u.x*s.shoulder,y:Math.max(nd,a.y-c.y*s.back+s.height),z:a.z-c.z*s.back+u.z*s.shoulder};return{pos:h,look:Gg(h,r??[a,_i(t)])}}function Up(n,t,e,i){const s={x:n.x,y:n.y+zg,z:n.z};return{pos:{x:s.x+Math.sin(t)*e,y:Math.max(nd,s.y+i),z:s.z+Math.cos(t)*e},look:{x:s.x,y:s.y-.1,z:s.z}}}function DR(n,t,e){return e<=0?1:id((n-t)/e)}function NR(n,t,e=Qi){return Math.hypot(t.pos.x-n.pos.x,t.pos.y-n.pos.y,t.pos.z-n.pos.z)>e.hardCutDist}function UR(n,t,e){return{pos:Dp(n.pos,t.pos,e),look:Dp(n.look,t.look,e)}}function FR(n,t,e,i,s=.82){const r={x:n.look.x-n.pos.x,y:n.look.y-n.pos.y,z:n.look.z-n.pos.z},a=Math.hypot(r.x,r.y,r.z)||1;r.x/=a,r.y/=a,r.z/=a;let o={x:-r.z,y:0,z:r.x};const l=Math.hypot(o.x,o.z);l<1e-6?o={x:1,y:0,z:0}:(o.x/=l,o.z/=l);const c={x:o.y*r.z-o.z*r.y,y:o.z*r.x-o.x*r.z,z:o.x*r.y-o.y*r.x},u={x:t.x-n.pos.x,y:t.y-n.pos.y,z:t.z-n.pos.z},h=u.x*r.x+u.y*r.y+u.z*r.z;if(h<=.1)return!1;const d=Math.tan(e*Math.PI/360),p=(u.x*o.x+u.y*o.y+u.z*o.z)/h,g=(u.x*c.x+u.y*c.y+u.z*c.z)/h;return Math.abs(p)<=d*i*s&&Math.abs(g)<=d*s}function Vg(n,t,e){if(t<=0)return n;const i={x:n.pos.x-n.look.x,y:n.pos.y-n.look.y,z:n.pos.z-n.look.z},s=Math.hypot(i.x,i.y,i.z)||1,r={x:n.pos.x+i.x/s*t,y:Math.max(nd,n.pos.y+i.y/s*t),z:n.pos.z+i.z/s*t};return{pos:r,look:e?Gg(r,e):n.look}}function OR(n,t,e,i,s,r=1.5,a=16,o=.82){for(let l=0;l<=a;l++){const c=Vg(n,l*r,s);if(t.every(u=>FR(c,u,e,i,o)))return l*r}return a*r}function BR(n,t,e){return n+((t?1:0)-n)*(1-Math.exp(-2.8*e))}const zR={aggressive:.18,cautious:.45,calm:.39,cheerful:.29,free:.25,shy:.49};function kR(n,t){return zR[n]+Math.min(5,Math.max(0,t))*.075}const Mr=$a,Wg=4,$u=new Map,Xg=(n,t)=>`${n},${t}`;for(const n of en){const t=$a+n.r+Wg+1e-6;for(let e=Math.floor((n.x-t)/Mr);e<=Math.floor((n.x+t)/Mr);e++)for(let i=Math.floor((n.z-t)/Mr);i<=Math.floor((n.z+t)/Mr);i++){const s=Xg(e,i),r=$u.get(s);r?r.push(n):$u.set(s,[n])}}const HR=[];function GR(n,t,e,i,s=en){const r=i+.25,a=s===en&&r>=0&&r<=Wg?$u.get(Xg(Math.floor(n.x/Mr),Math.floor(n.z/Mr)))??HR:s,o=(d,p)=>Math.hypot(d.x-p.x,d.z-p.z),l=d=>Math.hypot(d.x,d.z)<=Rn-r&&Ou(d,a)>=r,c=(d,p)=>!Bh(d.x,d.z,p.x,p.z,r,a);let u=null,h=$a;for(const d of a){if(o(n,d)-d.r>$a)continue;const p=Math.atan2(d.z-t.z,d.x-t.x),g=d.r+r+.65;for(const _ of[p,p+.37,p-.37]){const f={x:d.x+Math.cos(_)*g,z:d.z+Math.sin(_)*g};if(!l(f)||!ai(t.x,t.y,t.z,f.x,e,f.z,-.25,[d]))continue;const m=o(n,f);if(!(m>=h)){if(c(n,f)){u={point:f,via:null,tower:d},h=m;continue}for(const v of[-1,1]){const w=p+v*Math.PI/2,M={x:d.x+Math.cos(w)*g*2,z:d.z+Math.sin(w)*g*2},R=o(n,M)+o(M,f);R>=h||!l(M)||!c(n,M)||!c(M,f)||(u={point:f,via:M,tower:d},h=R)}}}}return u}function $g(n){const t=ZT(n);return Xt[n].kind==="ranged"?Math.round(t*1.4):t}function VR(n,t,e,i){const s=n.x-t.x,r=n.z-t.z;if(!Ig(e,{x:-s,z:-r}))return 0;const a=Math.cos(e)*s-Math.sin(e)*r;return Math.abs(a)<1e-6?i:a>0?1:-1}const Ee="#2a2f38",Ui="#3b424d",Hn="#15181f",we="#4fe3ff",zo="#ffb347",Fp="#5fe8ff",Op="#ffd9c0";function Vn(n,t={}){const e=new ys({color:n,metalness:t.metal??.7,roughness:t.rough??.42,flatShading:t.flat??!1,transparent:t.opacity!==void 0,opacity:t.opacity??1});return t.emissive!==void 0&&(e.emissive.set(t.emissive),e.emissiveIntensity=t.glow??1.3),e}function Fi(n,t=1.4,e){return Vn(n,{metal:.2,rough:.3,emissive:n,glow:t,opacity:e})}const dn={metal:.12,rough:.58},Bp={metal:.03,rough:.72};function zp(n,t){return new yt(n).multiplyScalar(t).getStyle()}function WR(n,t){return new yt(n).lerp(new yt("#ffffff"),t).getStyle()}class XR{constructor(t){Z(this,"group",new Re);Z(this,"inner",new Re);Z(this,"head",new Re);Z(this,"armR",new Re);Z(this,"eyes",[]);Z(this,"mouth");Z(this,"coreMat",null);Z(this,"allMats",[]);Z(this,"flash",!1);Z(this,"swingAt",-1);Z(this,"fallen",!1);Z(this,"fallT",0);Z(this,"celebrate",!1);Z(this,"bank",0);Z(this,"lean",0);Z(this,"expression","normal");Z(this,"flames",[]);Z(this,"thrusterOn",!1);Z(this,"thrusterT",0);Z(this,"weaponTip",new he);this.group.add(this.inner),this.build(t)}reg(t){const e=t.material;return e&&"emissive"in e&&this.allMats.push({m:e,em:e.emissive.clone(),ei:e.emissiveIntensity}),t}box(t,e,i,s,r,a,o,l){const c=new Yt(new Ei(t,e,i),Vn(s,l));return c.position.set(r,a,o),this.reg(c)}glowBox(t,e,i,s,r,a,o,l=1.4){const c=new Yt(new Ei(t,e,i),Fi(s,l));return c.position.set(r,a,o),this.reg(c)}cyl(t,e,i,s,r,a,o,l=12,c){const u=new Yt(new Vs(t,e,i,l),Vn(s,c));return u.position.set(r,a,o),this.reg(u)}sphere(t,e,i,s,r,a=[1,1,1],o){const l=new Yt(new Gi(t,20,16),Vn(e,o));return l.position.set(i,s,r),l.scale.set(a[0],a[1],a[2]),this.reg(l)}glowSphere(t,e,i,s,r,a=1.6){const o=new Yt(new Gi(t,12,10),Fi(e,a));return o.position.set(i,s,r),this.reg(o)}addFlame(t,e,i,s=1){const r=new Re;r.position.copy(e),i==="back"&&(r.rotation.x=Math.PI/2);const a=new Yt(new ki(.07*s,.42*s,10),new ys({color:Fp,emissive:Fp,emissiveIntensity:1.6,transparent:!0,opacity:.5,depthWrite:!1}));a.rotation.x=Math.PI,a.position.y=-.21*s,r.add(a);const o=new Yt(new ki(.04*s,.3*s,8),new ys({color:zo,emissive:zo,emissiveIntensity:2.2,transparent:!0,opacity:.9,depthWrite:!1}));o.rotation.x=Math.PI,o.position.y=-.15*s,r.add(o),r.visible=!1,r.scale.y=.01,t.add(r),this.flames.push(r)}build(t){const e=t.outfitColor,i=zp(e,.55),s=t.hairColor,r=zp(s,.72),a=t.eyeColor,o=WR(a,.25),l=t.outfitPattern,c=l==="check"?i:e,u=l==="check"?e:i,h="#eef3f8",d=this.inner;for(const y of[-1,1]){const S=.16*y;d.add(this.sphere(.085,Ui,S,.84,0)),d.add(this.cyl(.065,.06,.3,Ui,S,.66,0,10)),d.add(this.box(.17,.2,.17,c,S,.69,.01)),d.add(this.sphere(.08,Ee,S,.5,0)),d.add(this.box(.1,.08,.05,u,S,.52,.09)),d.add(this.cyl(.06,.05,.32,Ui,S,.32,0,10)),d.add(this.box(.16,.3,.12,c,S,.31,.06)),d.add(this.glowBox(.04,.2,.015,we,S,.31,.125)),l==="stripe"&&d.add(this.box(.165,.03,.125,h,S,.22,.06,{metal:.5})),d.add(this.box(.19,.13,.3,Ee,S,.065,.04)),d.add(this.box(.2,.08,.14,u,S,.11,.14));const I=this.cyl(.045,.055,.08,Hn,S,.09,-.14,10);I.rotation.x=Math.PI/2,d.add(I),this.addFlame(d,new L(S,.09,-.18),"back",.45)}d.add(this.box(.4,.2,.28,Ui,0,.92,0)),d.add(this.box(.46,.07,.34,Ee,0,1,0)),d.add(this.glowBox(.18,.02,.015,we,0,1,.175));for(const y of[-1,1]){const S=this.box(.19,.3,.035,c,.115*y,.8,.17);S.rotation.x=-.22,S.rotation.z=-.08*y,d.add(S);const I=this.box(.04,.32,.26,u,.26*y,.79,-.01);I.rotation.z=.25*y,d.add(I),l==="dot"&&d.add(this.glowSphere(.02,we,.115*y,.7,.2))}const p=this.box(.38,.28,.035,u,0,.8,-.17);p.rotation.x=.25,d.add(p),d.add(this.cyl(.17,.19,.2,Ui,0,1.12,0,12)),d.add(this.cyl(.2,.18,.05,Hn,0,1.12,0,12)),d.add(this.box(.5,.34,.34,c,0,1.38,0));const g=this.box(.44,.14,.12,u,0,1.5,.17);g.rotation.x=-.6,d.add(g);for(const y of[-1,1]){const S=this.box(.2,.22,.07,u,.15*y,1.36,.18);if(S.rotation.y=.35*y,d.add(S),l==="stripe"){const I=this.box(.03,.2,.075,h,.21*y,1.36,.18,{metal:.5});I.rotation.y=.35*y,d.add(I)}l==="dot"&&d.add(this.glowSphere(.02,we,.15*y,1.46,.23))}const _=this.cyl(.1,.1,.05,Hn,0,1.37,.21,6);_.rotation.x=Math.PI/2,d.add(_);const f=new Yt(new Vs(.065,.065,.03,6),Fi(o,1.5));f.rotation.x=Math.PI/2,f.position.set(0,1.37,.245),d.add(this.reg(f)),this.coreMat=f.material,d.add(this.box(.3,.08,.24,Ee,0,1.58,0)),d.add(this.cyl(.07,.08,.14,Op,0,1.64,0,10,Bp));for(const y of[-1,1]){d.add(this.sphere(.09,Ee,.33*y,1.5,0));const S=new Re;if(S.position.set(.43*y,1.58,0),S.rotation.z=-.3*y,d.add(S),S.add(this.box(.28,.2,.32,c,0,0,0)),S.add(this.box(.22,.07,.26,u,.02*y,.12,0)),S.add(this.glowBox(.02,.02,.26,we,.145*y,.03,0)),l==="stripe"&&S.add(this.box(.29,.035,.33,h,0,-.04,0,{metal:.5})),l==="dot")for(const I of[-.09,.09])S.add(this.glowSphere(.022,we,.146*y,-.04,I))}const m=new Re;if(m.position.set(0,1.3,-.26),d.add(m),t.back!=="none"&&m.add(this.box(.3,.3,.12,Ee,0,.02,-.03)),t.back==="wing")for(const y of[-1,1]){m.add(this.box(.3,.06,.05,Ui,.22*y,.1,-.08));const S=this.box(.72,.16,.03,c,.62*y,.26,-.1);S.rotation.z=.5*y,S.rotation.y=-.25*y,m.add(S);const I=this.glowBox(.66,.025,.035,we,.62*y,.26,-.1);I.rotation.copy(S.rotation),I.position.add(new L(.03*y,.07,0).applyEuler(S.rotation)),m.add(I);const N=this.box(.5,.12,.03,u,.5*y,0,-.1);N.rotation.z=.18*y,N.rotation.y=-.25*y,m.add(N),m.add(this.cyl(.05,.065,.14,Hn,.34*y,0,-.1,10)),this.addFlame(m,new L(.34*y,-.07,-.1),"down",.8)}else if(t.back==="jet"){m.add(this.box(.42,.5,.2,Ee,0,.05,-.12)),m.add(this.box(.46,.1,.22,c,0,.26,-.12)),m.add(this.glowBox(.3,.02,.015,we,0,.1,-.225));for(const y of[-1,1]){m.add(this.cyl(.07,.095,.2,Hn,.12*y,-.28,-.12,12)),m.add(this.glowBox(.09,.02,.09,zo,.12*y,-.36,-.12,1)),this.addFlame(m,new L(.12*y,-.38,-.12),"down",1);const S=this.cyl(.04,.05,.1,Hn,.17*y,.14,-.26,10);S.rotation.x=Math.PI/2,m.add(S),this.addFlame(m,new L(.17*y,.14,-.31),"back",.55)}}else if(t.back==="pack"){m.add(this.box(.46,.5,.22,u,0,0,-.13)),m.add(this.box(.4,.08,.24,Ee,0,.2,-.13)),m.add(this.glowBox(.26,.02,.015,we,0,-.1,-.245)),m.add(this.cyl(.015,.015,.5,Ee,.18,.45,-.14,6)),m.add(this.glowSphere(.03,o,.18,.72,-.14));for(const y of[-1,1]){const S=this.cyl(.04,.045,.56,Ee,.2*y,.34,0,10);S.rotation.x=Math.PI/2-.35,m.add(S);const I=this.cyl(.05,.05,.06,c,.2*y,.43,.26,10);I.rotation.x=Math.PI/2-.35,m.add(I),m.add(this.cyl(.04,.05,.1,Hn,.14*y,-.29,-.13,10)),this.addFlame(m,new L(.14*y,-.34,-.13),"down",.6)}}else if(t.back==="ribbon"){for(const S of[-1,1]){const I=this.box(.34,.14,.025,c,.26*S,.1,-.1);I.rotation.z=.5*S,m.add(I);const N=this.glowBox(.3,.03,.03,we,.26*S,.1,-.1);N.rotation.z=.5*S,N.position.add(new L(0,.06,0).applyEuler(I.rotation)),m.add(N),m.add(this.box(.06,.34,.02,u,.1*S,-.3,-.1))}const y=this.cyl(.08,.08,.06,Ee,0,.1,-.11,8);y.rotation.x=Math.PI/2,m.add(y),m.add(this.glowSphere(.04,o,0,.1,-.15)),m.add(this.cyl(.04,.05,.1,Hn,0,-.18,-.1,10)),this.addFlame(m,new L(0,-.23,-.1),"down",.55)}const v=y=>{const S=new Re;return S.position.set(.33*y,1.5,0),S.add(this.cyl(.05,.045,.26,Ui,0,-.15,0,10)),S.add(this.box(.12,.14,.12,u,.01*y,-.14,0)),S.add(this.sphere(.07,Ee,0,-.3,0)),S.add(this.cyl(.045,.04,.26,Ui,0,-.45,0,10)),S.add(this.box(.14,.24,.15,c,0,-.46,0)),S.add(this.glowBox(.015,.14,.02,we,.075*y,-.46,.02)),l==="stripe"&&S.add(this.box(.145,.03,.155,h,0,-.4,0,{metal:.5})),S.add(this.box(.09,.1,.09,Ee,0,-.63,0)),S.rotation.z=.35*y,S.rotation.x=-.15,d.add(S),S},w=v(-1);this.armR=v(1);const M=new Re;if(M.position.set(0,-.62,.03),this.armR.add(M),t.weapon==="blade"){M.add(this.cyl(.03,.03,.22,Ee,0,-.06,0,8)),M.add(this.box(.18,.05,.09,c,0,-.16,0)),M.add(this.glowBox(.06,.74,.14,we,0,-.55,0,1.6)),M.add(this.glowBox(.025,.74,.06,"#ffffff",0,-.55,0,1.2));const y=new Yt(new ki(.07,.16,4),Fi(we,1.6));y.rotation.x=Math.PI,y.rotation.y=Math.PI/4,y.position.y=-.99,M.add(this.reg(y)),this.weaponTip.position.set(0,-1.02,0)}else if(t.weapon==="blaster"){M.add(this.box(.13,.18,.5,Ee,0,-.08,.16)),M.add(this.box(.1,.06,.4,c,0,.04,.14)),M.add(this.box(.15,.1,.16,u,0,-.1,.36));for(const I of[-1,1])M.add(this.glowBox(.01,.06,.2,we,.07*I,-.08,.14));const y=this.cyl(.045,.045,.3,Ui,0,-.05,.5,10);y.rotation.x=Math.PI/2,M.add(y);const S=new Yt(new Vi(.055,.018,8,16),Fi(we,1.6));S.position.set(0,-.05,.64),M.add(this.reg(S)),this.weaponTip.position.set(0,-.05,.66)}else if(t.weapon==="wand"){M.add(this.cyl(.028,.028,.95,Ee,0,-.2,0,8)),M.add(this.cyl(.04,.04,.1,c,0,-.58,0,8)),M.add(this.glowSphere(.09,o,0,-.76,0,1.6));const y=new Yt(new Vi(.13,.018,8,20),Vn(u));y.position.y=-.76,M.add(this.reg(y));for(let S=0;S<3;S++){const I=this.box(.03,.24,.08,c,0,-.66,0);I.rotation.y=S/3*Math.PI*2,I.position.add(new L(0,0,.1).applyEuler(I.rotation)),M.add(I)}this.weaponTip.position.set(0,-.76,0)}else if(t.weapon==="hammer"){M.add(this.cyl(.035,.035,.82,Ee,0,-.42,0,8)),M.add(this.box(.4,.22,.22,c,0,-.86,0)),M.add(this.box(.08,.26,.26,u,.22,-.86,0)),M.add(this.glowBox(.3,.02,.23,we,0,-.86,0));const y=this.cyl(.07,.09,.12,Hn,-.25,-.86,0,12);y.rotation.z=Math.PI/2,M.add(y),M.add(this.glowBox(.02,.1,.1,zo,-.3,-.86,0,1)),this.weaponTip.position.set(.1,-.86,0)}else if(t.weapon==="missile"){M.add(this.box(.26,.24,.46,Ee,0,-.08,.16)),M.add(this.box(.28,.05,.4,c,0,.07,.15));for(const y of[-1,1])for(const S of[-1,1]){const I=this.cyl(.045,.045,.06,Hn,.065*y,-.08+.06*S,.4,10);I.rotation.x=Math.PI/2,M.add(I),M.add(this.glowBox(.04,.04,.02,we,.065*y,-.08+.06*S,.43,1.4))}M.add(this.glowBox(.05,.05,.08,we,.15,.04,.3,1.6)),this.weaponTip.position.set(0,-.08,.45)}else{for(const[y,S]of[[M,1],[null,-1]]){const I=y??new Re;y||(I.position.set(0,-.62,.03),w.add(I)),I.add(this.cyl(.025,.025,.14,Ee,0,-.04,0,8)),I.add(this.box(.12,.035,.07,c,0,-.1,0)),I.add(this.glowBox(.04,.36,.09,we,0,-.3,0,1.6));const N=new Yt(new ki(.045,.1,4),Fi(we,1.6));N.rotation.x=Math.PI,N.position.y=-.53,I.add(this.reg(N))}this.weaponTip.position.set(0,-.55,0)}M.add(this.weaponTip),this.head.position.y=1.98,d.add(this.head),this.head.add(this.sphere(.42,Op,0,0,0,[1,.94,.96],Bp));for(const y of[-1,1]){this.head.add(this.box(.17,.13,.02,Hn,.16*y,.02,.383));const S=new Yt(new Gi(.066,20,16),Fi(o,1.5));S.position.set(.16*y,.02,.395),S.scale.set(.85,1.25,.55),this.head.add(this.reg(S)),this.eyes.push(S),this.head.add(this.glowSphere(.02,"#ffffff",.16*y+.02,.07,.44,1));const I=this.box(.11,.022,.02,r,.16*y,.17,.415,dn);I.name=`brow${y}`,this.head.add(I)}const R=new Yt(new Vi(.07,.016,6,12,Math.PI),Vn("#b3543f",dn));R.rotation.z=Math.PI,R.position.set(0,-.14,.415),this.head.add(this.reg(R)),this.mouth=R;const A=new Re;this.head.add(A);const x=new Yt(new Gi(.45,20,14,0,Math.PI*2,0,Math.PI*.58),Vn(s,dn));if(x.position.y=.05,A.add(this.reg(x)),A.add(this.sphere(.43,s,0,.18,.04,[1,.55,.95],dn)),A.add(this.sphere(.2,"#ffffff",-.16,.3,.22,[1,.4,.5],{...dn,opacity:.14})),t.hairStyle==="bob"){for(const y of[-1,1])A.add(this.box(.13,.44,.34,s,.4*y,-.18,0,dn));A.add(this.box(.7,.4,.12,s,0,-.16,-.36,dn))}else if(t.hairStyle==="long"){A.add(this.box(.72,1.15,.14,s,0,-.55,-.34,dn));for(const y of[-1,1])A.add(this.box(.11,.5,.3,s,.4*y,-.2,0,dn))}else if(t.hairStyle==="twin")for(const y of[-1,1]){A.add(this.sphere(.13,s,.46*y,.08,0,[1,1,1],dn));const S=new Yt(new Aa(.1,.34,4,8),Vn(s,dn));S.position.set(.5*y,-.28,0),S.rotation.z=.15*y,A.add(this.reg(S));const I=this.cyl(.07,.07,.05,Ee,.5*y,-.05,0,8);A.add(I),A.add(this.glowSphere(.02,we,.5*y+.06*y,-.05,.03))}else if(t.hairStyle==="ponytail"){const y=new Yt(new Aa(.11,.4,4,8),Vn(s,dn));y.position.set(0,.18,-.5),y.rotation.x=.7,A.add(this.reg(y));const S=this.cyl(.08,.08,.06,Ee,0,.32,-.34,8);S.rotation.x=.7,A.add(S)}else if(t.hairStyle==="braid"){for(let y=0;y<4;y++)A.add(this.sphere(.11-y*.012,y%2?r:s,y%2?.05:-.05,-.25-y*.17,-.4,[1,1,1],dn));A.add(this.cyl(.05,.05,.05,Ee,0,-.95,-.4,8));for(const y of[-1,1])A.add(this.box(.1,.3,.26,s,.4*y,-.12,0,dn))}const E=new Re;if(this.head.add(E),t.ear!=="antenna"){for(const y of[-1,1]){const S=this.box(.035,.24,.03,u,.09*y,.44,.3);S.rotation.z=-.55*y,S.rotation.x=-.15,E.add(S);const I=this.glowBox(.012,.2,.012,we,.09*y,.44,.3);I.rotation.copy(S.rotation),I.position.add(new L(0,0,.016).applyEuler(S.rotation)),E.add(I)}E.add(this.box(.14,.06,.06,Ee,0,.33,.36)),E.add(this.glowBox(.08,.025,.02,o,0,.33,.39))}if(t.ear!=="headgear")for(const y of[-1,1])E.add(this.box(.1,.2,.22,Ee,.46*y,-.08,.04)),E.add(this.box(.06,.12,.14,c,.5*y,-.08,.04)),E.add(this.glowSphere(.028,we,.53*y,-.06,.06));if(t.ear==="cat")for(const y of[-1,1]){const S=new Yt(new ki(.11,.26,4),Vn(s,dn));S.position.set(.27*y,.44,0),S.rotation.z=-.25*y,A.add(this.reg(S));const I=new Yt(new ki(.05,.13,4),Fi(we,1.2));I.position.set(.27*y,.43,.05),I.rotation.z=-.25*y,A.add(this.reg(I))}else if(t.ear==="rabbit")for(const y of[-1,1]){const S=new Yt(new Aa(.07,.3,4,8),Vn(s,dn));S.position.set(.2*y,.58,0),S.rotation.z=-.18*y,A.add(this.reg(S));const I=this.glowBox(.025,.22,.02,we,.2*y,.6,.065);I.rotation.z=-.18*y,A.add(I)}else if(t.ear==="antenna"){const y=this.cyl(.018,.018,.34,Ee,.12,.54,0,6);y.rotation.z=-.4,A.add(y),A.add(this.glowSphere(.05,o,.19,.7,0)),A.add(this.box(.12,.05,.08,Ee,.1,.38,0))}else if(t.ear==="headgear"){const y=new Yt(new Vi(.44,.035,8,20,Math.PI),Vn(Hn));y.position.y=.06,A.add(this.reg(y));for(const S of[-1,1]){const I=this.cyl(.13,.13,.08,Ee,.45*S,0,0,12);I.rotation.z=Math.PI/2,A.add(I);const N=new Yt(new Vs(.08,.08,.02,12),Fi(we,1.4));N.rotation.z=Math.PI/2,N.position.set(.5*S,0,0),A.add(this.reg(N))}}}setExpression(t){this.expression=t,t==="smile"?this.mouth.scale.set(1.35,1.3,1):t==="serious"?this.mouth.scale.set(.6,.4,1):this.mouth.scale.set(1,1,1);for(const e of[-1,1]){const i=this.head.getObjectByName(`brow${e}`);i&&(i.rotation.z=t==="serious"?-.45*e:t==="smile"?.25*e:0)}}setFlash(t){if(this.flash!==t){this.flash=t;for(const e of this.allMats)t?(e.m.emissive.setHex(16722474),e.m.emissiveIntensity=Math.max(.85,e.ei)):(e.m.emissive.copy(e.em),e.m.emissiveIntensity=e.ei)}}setBank(t){this.bank=t}setLean(t){this.lean=t}setThruster(t){this.thrusterOn=t}setLocomotion(t){}triggerSwing(t){this.swingAt=t}setFallen(t){this.fallen=t}setCelebrate(t){this.celebrate=t,t||(this.inner.rotation.y=0)}get isFallen(){return this.fallen}update(t){const e=t/1e3,i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12,this.inner.rotation.x=-this.fallT*Math.PI*.48+this.lean*(1-this.fallT),this.inner.rotation.z=this.bank*(1-this.fallT),this.inner.position.y=-this.fallT*.4,this.fallen||(this.celebrate?(this.inner.position.y=Math.abs(Math.sin(e*7))*.22,this.inner.rotation.y=Math.sin(e*3.5)*.7):(this.inner.position.y=Math.sin(e*2.1)*.035,this.head.rotation.z=Math.sin(e*.9)*.05,this.head.rotation.x=Math.sin(e*1.3)*.03));const s=t%3400<110?.12:1,r=this.expression==="smile"?.45:s;for(const o of this.eyes)o.scale.y=1.25*r;if(this.swingAt>0){const o=(t-this.swingAt)/260;o>=1?(this.swingAt=-1,this.armR.rotation.x=-.15):this.armR.rotation.x=-.15-Math.sin(o*Math.PI)*1.9}this.thrusterT+=((this.thrusterOn?1:0)-this.thrusterT)*.28;const a=this.thrusterT>.03;for(let o=0;o<this.flames.length;o++){const l=this.flames[o];if(l.visible=a,!a)continue;const c=.8+.3*Math.sin(t*.045+o*1.7)+.15*Math.sin(t*.11+o);l.scale.set(.85+.15*this.thrusterT,Math.max(.01,this.thrusterT*c),.85+.15*this.thrusterT)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=1.4+Math.sin(e*3)*.35)}}function qg(){const n=new Yt(new Yi(3.6,3.6),new On({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.76}},vertexShader:"varying vec2 point; void main(){ point = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float opacity; varying vec2 point; void main(){ gl_FragColor = vec4(0.045, 0.033, 0.04, opacity * (1.0 - smoothstep(0.12, 1.0, length(point)))); }"}));return n.rotation.x=-Math.PI/2,n}const fe={haze:7300956,skyZenith:1778220,skyHorizon:9075302,skyGlow:16751954,sunDir:new L(.28,.36,-.89).normalize(),sunColor:16761994,sunIntensity:2.7,hemiSky:9676477,hemiGround:6970702,hemiIntensity:.95,rimColor:13624063,rimIntensity:2.1,rimElevation:.36,concrete:[11117723,9999500,11840929],concreteDark:4933956,ground:9274485},$R="varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",qR=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uBelow; uniform vec3 uGlow; uniform vec3 uSun;
varying vec3 vPos;
void main() {
  vec3 ray = normalize(vPos);
  float h = ray.y;
  vec3 col = mix(uHorizon, uZenith, pow(smoothstep(0.0, 0.7, h), 0.55));
  // 太陽側の地平の焼け(円盤は描かない。光のにじみだけ)
  float sd = max(0.0, dot(ray, uSun));
  float low = 1.0 - smoothstep(0.0, 0.55, h) * 0.75;
  col += uGlow * (pow(sd, 5.0) * 0.42 + pow(sd, 40.0) * 0.5) * low;
  // 低い雲の筋
  float band = sin(ray.x * 6.0 + sin(ray.z * 4.0) * 1.4 + h * 34.0) * 0.5 + 0.5;
  col *= 1.0 - 0.16 * band * smoothstep(0.02, 0.16, h) * (1.0 - smoothstep(0.16, 0.5, h));
  col = mix(col, uBelow, smoothstep(-0.02, -0.1, h));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,KR=`
uniform float uTime; uniform vec3 uCam; uniform float uSize;
varying float vFade;
void main() {
  vec3 p = position + vec3(uTime * 0.9, uTime * 0.35 + sin(uTime * 0.7 + position.x) * 0.4, uTime * 0.4);
  p = mod(p - uCam + 30.0, 60.0) - 30.0 + uCam;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = max(-mv.z, 0.5);
  gl_PointSize = clamp(uSize / depth, 1.0, 5.0);
  vFade = smoothstep(30.0, 18.0, depth) * smoothstep(1.0, 4.0, depth) * (0.5 + 0.5 * sin(uTime * 2.3 + position.z * 3.0));
}`,YR=`
varying float vFade;
void main() {
  float r = length(gl_PointCoord * 2.0 - 1.0);
  gl_FragColor = vec4(1.0, 0.62, 0.3, vFade * 0.7 * (1.0 - smoothstep(0.2, 1.0, r)));
  #include <colorspace_fragment>
}`;function ZR(n){const e=document.createElement("canvas");e.width=e.height=1024;const i=e.getContext("2d");i.fillStyle="#ffffff",i.fillRect(0,0,1024,1024);for(let r=0;r<4;r++){const a=215+Math.floor(n()*34);i.fillStyle=`rgb(${a},${a},${a})`,i.fillRect(r%2*512,Math.floor(r/2)*512,512,512)}for(let r=0;r<26e3;r++){const a=1+n()*3;i.fillStyle=n()<.6?"rgba(40,36,30,0.10)":"rgba(255,250,240,0.10)",i.fillRect(n()*1024,n()*1024,a,a)}for(let r=0;r<46;r++){const a=n()*1024,o=n()*1024,l=30+n()*120,c=i.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,`rgba(35,30,26,${.1+n()*.16})`),c.addColorStop(1,"rgba(35,30,26,0)"),i.fillStyle=c,i.fillRect(a-l,o-l,l*2,l*2)}i.strokeStyle="rgba(28,24,20,0.6)";for(let r=0;r<34;r++){let a=n()*1024,o=n()*1024;const l=n()*Math.PI*2;i.beginPath(),i.moveTo(a,o);for(let c=0;c<7;c++){const u=l+(n()-.5)*1.7;a+=Math.cos(u)*(8+n()*24),o+=Math.sin(u)*(8+n()*24),i.lineTo(a,o)}i.lineWidth=1+n()*1.6,i.stroke()}i.fillStyle="rgba(22,19,16,0.72)";for(const r of[0,512])i.fillRect(r-2,0,4,1024),i.fillRect(0,r-2,1024,4);i.fillRect(1022,0,2,1024),i.fillRect(0,1022,1024,2);const s=new Ih(e);return s.colorSpace=He,s.wrapS=s.wrapT=Xs,s}function JR(n){const e=document.createElement("canvas");e.width=e.height=1024;const i=e.getContext("2d");i.clearRect(0,0,1024,1024);const s=(l,c,u,h,d)=>{const p=i.createRadialGradient(l,c,0,l,c,u);p.addColorStop(0,`rgba(${h},${d})`),p.addColorStop(.6,`rgba(${h},${d*.5})`),p.addColorStop(1,`rgba(${h},0)`),i.fillStyle=p,i.fillRect(l-u,c-u,u*2,u*2)};for(let l=0;l<60;l++)s(n()*1024,n()*1024,30+n()*110,"18,15,13",.22+n()*.3);for(let l=0;l<40;l++)s(n()*1024,n()*1024,40+n()*130,"196,170,128",.1+n()*.14);for(let l=0;l<26;l++){const c=n()*1024,u=n()*1024,h=6+n()*14;s(c,u,h*2.2,"205,186,150",.25),s(c,u,h,"10,8,7",.8)}const r=1024/2,a=1024/2/1.1;i.strokeStyle="rgba(226,170,70,0.55)",i.lineWidth=5,i.setLineDash([26,14]),i.beginPath(),i.arc(r,r,a,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(230,225,210,0.28)",i.lineWidth=3,i.beginPath(),i.arc(r,r,a*.12,0,Math.PI*2),i.moveTo(r-a*.2,r),i.lineTo(r+a*.2,r),i.moveTo(r,r-a*.2),i.lineTo(r,r+a*.2),i.stroke();const o=new Ih(e);return o.colorSpace=He,o}function jR(){const n=document.createElement("canvas");n.width=8,n.height=64;const t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"rgba(0,0,0,1)"),e.addColorStop(.65,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,8,64),new Ih(n)}function QR(n,t){const e=to(5427287),i=new R0;i.background=new yt(fe.haze);const s=new bh(fe.haze,30,210);i.fog=s,i.add(new uM(fe.hemiSky,fe.hemiGround,fe.hemiIntensity));const r=new Pu(fe.sunColor,fe.sunIntensity);r.position.copy(fe.sunDir).multiplyScalar(100),i.add(r);const a=new Pu(fe.rimColor,fe.rimIntensity);i.add(a,a.target);const o=new Yt(new Gi(700,32,16),new On({side:bn,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:new yt(fe.skyZenith)},uHorizon:{value:new yt(fe.skyHorizon)},uBelow:{value:new yt(fe.haze)},uGlow:{value:new yt(fe.skyGlow)},uSun:{value:fe.sunDir.clone()}},vertexShader:$R,fragmentShader:qR}));o.renderOrder=-10,o.frustumCulled=!1,i.add(o);const l=ZR(e),c=n*7;l.repeat.setScalar(c/24),l.anisotropy=Math.min(4,Math.max(1,t));const u=new Yt(new Yi(c,c),new Iu({color:fe.ground,map:l}));u.rotation.x=-Math.PI/2,i.add(u);const h=n*2.2,d=new Yt(new Yi(h,h),new Hi({map:JR(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));d.rotation.x=-Math.PI/2,d.position.y=.01,d.renderOrder=-5,i.add(d);const p=new Ei(1,1,1),g=new he,_=new he,f=new Gt,m=new yt,v=[],w=(O,X,at,bt,K,it,xt,wt,pt)=>{_.position.set(O,X,at),_.rotation.set(0,0,xt),_.scale.set(bt,K,it),_.updateMatrix(),v.push({matrix:f.multiplyMatrices(g.matrix,_.matrix).clone(),color:wt,shade:pt})},M=Math.hypot(fe.sunDir.x,fe.sunDir.z),R=Math.atan2(-fe.sunDir.x,-fe.sunDir.z),A=M/fe.sunDir.y,x=new Yi(1,1).rotateX(-Math.PI/2).translate(0,0,.5),E=new Ta(x,new Hi({color:723468,map:jR(),transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),en.length);E.renderOrder=-4;for(const[O,{x:X,z:at,r:bt,h:K}]of en.entries()){g.position.set(X,0,at),g.rotation.set(0,Math.atan2(X,at)+.24,0),g.updateMatrix();const it=bt*Math.SQRT2,xt=(O%2?1:-1)*Math.min(.05,bt*.19/K),wt=fe.concrete[O%fe.concrete.length],pt=.86+e()*.14;for(const[ie,Rt,Bt,$t,Nt]of[[K*.67,0,it,0,1],[K*.24,K*.66,it*.94,-it*.02,.93],[K*.11,K*.89,it*.57,it*.16,.86]]){const xe=Rt+ie/2;w($t-xt*xe,xe,0,Bt,ie,it*.98,xt,wt,pt*Nt)}w(0,.35,0,it*1.3,.7,it*1.3,0,fe.concreteDark,1);const Ot=Math.min(7,Math.floor(K*.86/3.6));for(let ie=1;ie<=Ot;ie++){const Rt=ie*3.6;w(-xt*Rt,Rt,0,it*1.05,.22,it*1.03,xt,fe.concreteDark,.9+e()*.3)}O%3!==0&&w(it*.2-xt*K,K+.9,it*.18,.12,2.4+e()*1.6,.12,xt+(e()-.5)*.3,2762532,1);for(let ie=0;ie<5;ie++){const Rt=e()*Math.PI*2,Bt=it*(.75+e()*.9),$t=.25+e()*.7;_.position.set(Math.cos(Rt)*Bt,$t*.2,Math.sin(Rt)*Bt),_.rotation.set(e()*.6,e()*3,e()*.6),_.scale.set($t,$t*.45,$t*(.6+e())),_.updateMatrix(),v.push({matrix:f.multiplyMatrices(g.matrix,_.matrix).clone(),color:wt,shade:.6+e()*.3})}_.position.set(X,.02,at),_.rotation.set(0,R,0),_.scale.set(it*1.05,1,Math.min(48,K*A)),_.updateMatrix(),E.setMatrixAt(O,_.matrix)}g.position.set(0,0,0),g.rotation.set(0,0,0),g.updateMatrix();for(let O=0;O<260;O++){const X=e()*Math.PI*2,at=Math.sqrt(e())*n,bt=.12+e()*.5;_.position.set(Math.cos(X)*at,bt*.14,Math.sin(X)*at),_.rotation.set(e()*.4,X,e()*.4),_.scale.set(bt,bt*.4,bt*(.6+e())),_.updateMatrix(),v.push({matrix:_.matrix.clone(),color:fe.concrete[O%fe.concrete.length],shade:.55+e()*.4})}const y=new Ta(p,new Iu({color:16777215}),v.length);for(const[O,X]of v.entries())y.setMatrixAt(O,X.matrix),y.setColorAt(O,m.setHex(X.color).multiplyScalar(X.shade));y.frustumCulled=!1,E.frustumCulled=!1,i.add(E,y);const S=new yt(fe.haze).multiplyScalar(.62),I=[],N=11;for(let O=0;O<N;O++){const X=O/N*Math.PI*2+.3,at=n*(2.3+e()*.9);g.position.set(Math.cos(X)*at,0,Math.sin(X)*at),g.rotation.set(0,-X+Math.PI/2,0),g.updateMatrix();const bt=38+e()*70;for(const[K,it,xt,wt,pt]of[[-18,bt*.3,15,bt*.6,14],[14,bt*.5,20,bt,18],[0,bt*.56,40,7,11],[16,bt+6,4,12,4],[-30,bt*.16,9,bt*.32,9]])_.position.set(K,it,0),_.rotation.set(0,0,0),_.scale.set(xt,wt,pt),_.updateMatrix(),I.push(f.multiplyMatrices(g.matrix,_.matrix).clone())}const B=new Ta(p,new Hi({color:S,fog:!1}),I.length);for(const[O,X]of I.entries())B.setMatrixAt(O,X);B.frustumCulled=!1,i.add(B);const P=150,k=new Float32Array(P*3);for(let O=0;O<k.length;O++)k[O]=e()*60;const q=new nn;q.setAttribute("position",new Cn(k,3));const z={uTime:{value:0},uCam:{value:new L},uSize:{value:120}},et=new Ch(q,new On({uniforms:z,vertexShader:KR,fragmentShader:YR,transparent:!0,depthWrite:!1,blending:mi}));et.frustumCulled=!1,et.renderOrder=3,i.add(et);for(const O of[u,d,E,y,B,et])O.updateMatrix(),O.matrixAutoUpdate=!1;const W=new L;return{scene:i,fog:s,update(O,X,at){o.position.copy(O),W.set(X.x-O.x,0,X.z-O.z),W.lengthSq()<1e-6&&W.set(0,0,1),W.normalize(),a.target.position.copy(X),a.position.set(X.x+W.x*40,X.y+40*fe.rimElevation,X.z+W.z*40),z.uTime.value=at,z.uCam.value.copy(O)}}}const kp={explosion:"explosion-flipbook-8x8.png",muzzle:"muzzle-flash-flipbook-8x8.png",impact:"impact-sparks-flipbook-8x8.png",smoke:"smoke-flipbook-8x8.png",thruster:"thruster-flame-flipbook-8x8.png"},ko=["explosion","muzzle","impact","smoke"],tC={explosion:8,muzzle:24,impact:32,smoke:96},eC=[-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],nC=[0,0,1,0,1,1,0,1],Hp=["iA","iB","iC"];class Ho{constructor(t,e,i){Z(this,"mesh");Z(this,"data");Z(this,"attrs");Z(this,"n",0);this.capacity=t;const s=new gM;s.setAttribute("position",new Pe(eC,3)),s.setAttribute("uv",new Pe(nC,2)),s.setIndex([0,1,2,0,2,3]),this.data=Hp.map(()=>new Float32Array(t*4)),this.attrs=this.data.map((r,a)=>{const o=new ka(r,4);return o.setUsage(S0),s.setAttribute(Hp[a],o),o}),s.instanceCount=0,this.mesh=new Yt(s,e),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=i,this.mesh.visible=!1}begin(){this.n=0}push(t,e,i,s,r,a,o,l,c,u,h,d){if(this.n>=this.capacity)return;const p=this.n++*4,[g,_,f]=this.data;g[p]=t,g[p+1]=e,g[p+2]=i,g[p+3]=s,_[p]=r,_[p+1]=a,_[p+2]=o,_[p+3]=l,f[p]=c,f[p+1]=u,f[p+2]=h,f[p+3]=d}commit(){if(this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0,this.n>0)for(const t of this.attrs)t.needsUpdate=!0}}class Ds{constructor(t,e){Z(this,"items");Z(this,"cursor",0);this.items=Array.from({length:t},e)}take(){const t=this.items.length;for(let i=0;i<t;i++){const s=this.items[(this.cursor+i)%t];if(!s.on)return this.cursor=(this.cursor+i+1)%t,s.on=!0,s}const e=this.items[this.cursor];return this.cursor=(this.cursor+1)%t,e.on=!0,e}clear(){for(const t of this.items)t.on=!1}}const Ul="attribute vec4 iA; attribute vec4 iB; attribute vec4 iC;",iC=`
${Ul}
varying vec2 vUv; varying vec4 vColor; varying float vRing;
void main() {
  vec4 mv = viewMatrix * vec4(iA.xyz, 1.0);
  mv.xy += position.xy * iA.w;
  vUv = uv * 2.0 - 1.0; vColor = iB; vRing = iC.x;
  gl_Position = projectionMatrix * mv;
}`,sC=`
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
}`,rC=`
${Ul}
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
}`,aC=`
varying vec2 vUv; varying vec4 vColor; varying float vTail;
void main() {
  float across = 1.0 - abs(vUv.y);
  float core = across * across;
  float along = mix(vTail, 1.0, vUv.x) * smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
  vec3 rgb = mix(vColor.rgb, vec3(1.0), core * core * 0.6);
  gl_FragColor = vec4(rgb, vColor.a * core * along);
  #include <colorspace_fragment>
}`,oC=`
${Ul}
varying vec2 vUv; varying vec4 vColor; varying vec2 vShape;
void main() {
  vec3 w = iA.xyz + vec3(position.x, 0.0, position.y) * iA.w;
  vUv = uv * 2.0 - 1.0; vColor = iB; vShape = iC.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,lC=`
varying vec2 vUv; varying vec4 vColor; varying vec2 vShape;
void main() {
  float r = length(vUv);
  float soft = max(0.02, vShape.y);
  float a = smoothstep(vShape.x - soft, vShape.x, r) * (1.0 - smoothstep(1.0 - soft, 1.0, r));
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
  #include <colorspace_fragment>
}`,Kg=`
vec2 frameUv(float f) {
  float col = mod(f, 8.0);
  float row = floor(f / 8.0);
  return (vec2(col, 7.0 - row) + uv * 0.94 + 0.03) / 8.0;
}`,cC=`
${Ul}
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend; varying vec4 vColor;
${Kg}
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
}`,uC=`
uniform sampler2D map; uniform float uAlphaMap;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend; varying vec4 vColor;
void main() {
  vec4 t = mix(texture2D(map, vUv0), texture2D(map, vUv1), vBlend);
  gl_FragColor = vec4(t.rgb * vColor.rgb, vColor.a * mix(1.0, t.a, uAlphaMap));
  #include <colorspace_fragment>
}`,hC=`
uniform float uFrame;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend;
${Kg}
void main() {
  float f = mod(uFrame, 64.0);
  float f0 = floor(f);
  vBlend = f - f0;
  vUv0 = frameUv(f0);
  vUv1 = frameUv(mod(f0 + 1.0, 64.0));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,dC=`
uniform sampler2D map; uniform vec3 uColor; uniform float uOpacity;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend;
void main() {
  vec3 t = mix(texture2D(map, vUv0).rgb, texture2D(map, vUv1).rgb, vBlend);
  gl_FragColor = vec4(t * uColor, uOpacity);
  #include <colorspace_fragment>
}`;function sa(n,t,e,i={}){return new On({uniforms:i,vertexShader:n,fragmentShader:t,blending:e,transparent:!0,depthWrite:!1,side:Xn})}const fC=new Yi(1,1).translate(0,-.5,0),Gp=24,pC=14;class mC{constructor(t,e,i,s){Z(this,"beams");Z(this,"glows");Z(this,"rings");Z(this,"sheets");Z(this,"sheetTex");Z(this,"thrusterTex");Z(this,"ready",new Set);Z(this,"debrisMesh");Z(this,"sprites",new Ds(160,()=>({on:!1,sheet:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,grav:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1,rot:0,fadeIn:!1})));Z(this,"sparkPool",new Ds(120,()=>({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,grav:0,born:0,life:1,r:1,g:1,b:1,width:.06})));Z(this,"flashes",new Ds(24,()=>({on:!1,x:0,y:0,z:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1,ring:0})));Z(this,"shocks",new Ds(12,()=>({on:!1,x:0,y:0,z:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1})));Z(this,"streaks",new Ds(16,()=>({on:!1,hx:0,hy:0,hz:0,tx:0,ty:0,tz:0,born:0,life:1,width:1,r:1,g:1,b:1,opacity:1})));Z(this,"slashes",new Ds(4,()=>({on:!1,x:0,y:0,z:0,yaw:0,born:0,life:1,r:1,g:1,b:1})));Z(this,"debrisPool",new Ds(Gp,()=>({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,sx:0,sy:0,sz:0,scale:1,born:0,life:1})));Z(this,"rand",to(16429541));Z(this,"col",new yt);Z(this,"dummy",new he);this.clock=s;const r=new G0,a=o=>{const l=r.load(`${i}fx/${o}`,c=>{e.initTexture(c),this.ready.add(c)});return l.colorSpace=He,l.generateMipmaps=!0,l.minFilter=Qn,l.magFilter=tn,l};this.sheetTex=ko.map(o=>a(kp[o])),this.thrusterTex=a(kp.thruster),this.rings=new Ho(24,sa(oC,lC,mi),1),this.sheets=ko.map((o,l)=>new Ho(tC[o],sa(cC,uC,o==="smoke"?Tr:mi,{map:{value:this.sheetTex[l]},uAlphaMap:{value:o==="smoke"?1:0}}),o==="smoke"?2:4)),this.beams=new Ho(160,sa(rC,aC,mi),5),this.glows=new Ho(96,sa(iC,sC,mi),6),this.debrisMesh=new Ta(new Ei(.3,.16,.42),new Iu({color:2763566}),Gp),this.debrisMesh.count=0,this.debrisMesh.frustumCulled=!1,this.debrisMesh.instanceMatrix.setUsage(S0),t.add(this.rings.mesh,...this.sheets.map(o=>o.mesh),this.beams.mesh,this.glows.mesh,this.debrisMesh)}rgb(t){return this.col.setHex(t)}begin(){this.beams.begin(),this.glows.begin(),this.rings.begin();for(const t of this.sheets)t.begin()}commit(){this.beams.commit(),this.glows.commit(),this.rings.commit();for(const t of this.sheets)t.commit()}reset(){this.sprites.clear(),this.sparkPool.clear(),this.flashes.clear(),this.shocks.clear(),this.streaks.clear(),this.slashes.clear(),this.debrisPool.clear(),this.debrisMesh.count=0}sheetReady(t){return this.ready.has(this.sheetTex[ko.indexOf(t)])}beam(t,e,i,s,r,a,o,l,c,u=0){const h=this.rgb(l);this.beams.push(t,e,i,o,s,r,a,u,h.r,h.g,h.b,c)}glow(t,e,i,s,r,a,o=0){const l=this.rgb(r);this.glows.push(t,e,i,s,l.r,l.g,l.b,a,o,0,0,0)}groundRing(t,e,i,s,r,a,o=.08,l=.04){const c=this.rgb(s);this.rings.push(t,l,e,i,c.r,c.g,c.b,r,a,o,0,0)}sparks(t,e,i,s,r,a){const o=this.rgb(e),{r:l,g:c,b:u}=o,h=this.clock();for(let d=0;d<i;d++){const p=this.sparkPool.take(),g=this.rand()*Math.PI*2,_=this.rand()*2-.6,f=Math.sqrt(Math.max(0,1-Math.min(1,_*_))),m=s*(.45+this.rand()*.9);p.x=t.x,p.y=t.y,p.z=t.z,p.vx=Math.cos(g)*f*m,p.vy=Math.min(1,_)*m,p.vz=Math.sin(g)*f*m,p.grav=a,p.born=h,p.life=r*(.6+this.rand()*.7),p.r=l,p.g=c,p.b=u,p.width=.05+this.rand()*.05}}puffs(t,e,i,s,r,a,o=.9,l=.5){for(let c=0;c<i;c++){const u=this.rand()*Math.PI*2,h=s*(.3+this.rand()*.8);this.sprite("smoke",t.x,t.y,t.z,Math.cos(u)*h,a*(.6+this.rand()*.8),Math.sin(u)*h,r*(.7+this.rand()*.6),o*.45,o*(1+this.rand()*.6),e,l,this.rand()*Math.PI*2,!0)}}puffJet(t,e,i,s,r,a,o){if(Math.hypot(e,i)<1e-6)return;const c=Math.atan2(i,e);for(let u=0;u<s;u++){const h=c+(this.rand()-.5)*.9,d=r*(.5+this.rand()*.7);this.sprite("smoke",t.x+(this.rand()-.5)*.4,t.y,t.z+(this.rand()-.5)*.4,Math.cos(h)*d,.3+this.rand()*.5,Math.sin(h)*d,a*(.7+this.rand()*.6),.35,.9+this.rand()*.5,o,.42,this.rand()*Math.PI*2,!0)}}flipbook(t,e,i,s,r,a,o,l=1,c=0){return this.sheetReady(t)?(this.sprite(t,e.x,e.y,e.z,0,c,0,i,s,r,a,l,o??this.rand()*Math.PI*2,t==="smoke"),!0):!1}sprite(t,e,i,s,r,a,o,l,c,u,h,d,p,g){const _=this.rgb(h),f=this.sprites.take();f.sheet=ko.indexOf(t),f.x=e,f.y=i,f.z=s,f.vx=r,f.vy=a,f.vz=o,f.grav=0,f.born=this.clock(),f.life=l,f.from=c,f.to=u,f.r=_.r,f.g=_.g,f.b=_.b,f.opacity=d,f.rot=p,f.fadeIn=g}flash(t,e,i,s,r,a,o=0){const l=this.rgb(r),c=this.flashes.take();c.x=t.x,c.y=t.y,c.z=t.z,c.born=this.clock(),c.life=e,c.from=i,c.to=s,c.r=l.r,c.g=l.g,c.b=l.b,c.opacity=a,c.ring=o}shock(t,e,i,s,r,a,o,l=.05){const c=this.rgb(a),u=this.shocks.take();u.x=t,u.y=l,u.z=e,u.born=this.clock(),u.life=i,u.from=s,u.to=r,u.r=c.r,u.g=c.g,u.b=c.b,u.opacity=o}streak(t,e,i,s,r,a){const o=this.rgb(s),l=this.streaks.take();l.hx=t.x,l.hy=t.y,l.hz=t.z,l.tx=e.x,l.ty=e.y,l.tz=e.z,l.born=this.clock(),l.life=r,l.width=i,l.r=o.r,l.g=o.g,l.b=o.b,l.opacity=a}slash(t,e,i,s){const r=this.rgb(i),a=this.slashes.take();a.x=t.x,a.y=t.y,a.z=t.z,a.yaw=e,a.born=this.clock(),a.life=s,a.r=r.r,a.g=r.g,a.b=r.b}debris(t,e,i,s,r){const a=this.clock();for(let o=0;o<e;o++){const l=this.debrisPool.take(),c=this.rand()*Math.PI*2,u=4+this.rand()*7;l.x=t.x,l.y=t.y,l.z=t.z,l.vx=Math.cos(c)*u+i,l.vy=2+this.rand()*7+s,l.vz=Math.sin(c)*u+r,l.rx=this.rand()*6,l.ry=this.rand()*6,l.rz=this.rand()*6,l.sx=(this.rand()-.5)*18,l.sy=(this.rand()-.5)*18,l.sz=(this.rand()-.5)*18,l.scale=.7+this.rand()*1.5,l.born=a,l.life=2600*(.8+this.rand()*.4)}}update(t){const e=this.clock();for(const s of this.sprites.items){if(!s.on)continue;const r=e-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.vy-=s.grav*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.06&&(s.y=.06);const a=r/s.life,o=1-(1-a)*(1-a);let l=s.opacity*(a<.7?1:(1-a)/.3);s.fadeIn&&(l*=Math.min(1,a*8)),this.sheets[s.sheet].push(s.x,s.y,s.z,s.from+(s.to-s.from)*o,s.r,s.g,s.b,l,a*63,s.rot,0,0)}for(const s of this.sparkPool.items){if(!s.on)continue;const r=e-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.vy-=s.grav*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.04&&(s.y=.04,s.vy=Math.abs(s.vy)*.35,s.vx*=.6,s.vz*=.6);const a=1-r/s.life,o=.045;this.beams.push(s.x,s.y,s.z,s.width,s.x-s.vx*o,s.y-s.vy*o,s.z-s.vz*o,0,s.r,s.g,s.b,a)}for(const s of this.flashes.items){if(!s.on)continue;const r=(e-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=1-(1-r)*(1-r);this.glows.push(s.x,s.y,s.z,s.from+(s.to-s.from)*a,s.r,s.g,s.b,s.opacity*(1-r),s.ring,0,0,0)}for(const s of this.shocks.items){if(!s.on)continue;const r=(e-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=1-(1-r)*(1-r);this.rings.push(s.x,s.y,s.z,s.from+(s.to-s.from)*a,s.r,s.g,s.b,s.opacity*(1-r),.78,.12,0,0)}for(const s of this.streaks.items){if(!s.on)continue;const r=(e-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}this.beams.push(s.hx,s.hy,s.hz,s.width,s.tx,s.ty,s.tz,0,s.r,s.g,s.b,s.opacity*(1-r))}for(const s of this.slashes.items){if(!s.on)continue;const r=(e-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=7,o=1.05,l=-1.25+r*1.6;let c=0,u=0,h=0;for(let d=0;d<=a;d++){const p=s.yaw+l+d/a*1.9-.95,g=d/a*2-1,_=s.x+Math.sin(p)*o,f=s.y+g*.45,m=s.z+Math.cos(p)*o;d>0&&this.beams.push(_,f,m,.22*(1-Math.abs(g)*.6),c,u,h,1,s.r,s.g,s.b,.95*(1-r)),c=_,u=f,h=m}}let i=0;for(const s of this.debrisPool.items){if(!s.on)continue;const r=e-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.y>.08&&(s.vy-=pC*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.rx+=s.sx*t,s.ry+=s.sy*t,s.rz+=s.sz*t,s.y<=.08&&(s.y=.08));const a=Math.min(1,(s.life-r)/400);this.dummy.position.set(s.x,s.y,s.z),this.dummy.rotation.set(s.rx,s.ry,s.rz),this.dummy.scale.setScalar(s.scale*a),this.dummy.updateMatrix(),this.debrisMesh.setMatrixAt(i++,this.dummy.matrix)}this.debrisMesh.count=i,i>0&&(this.debrisMesh.instanceMatrix.needsUpdate=!0)}makeFlame(t){const e=new yt(t),i=[{value:0},{value:0}],s=i.map(a=>sa(hC,dC,mi,{map:{value:this.thrusterTex},uFrame:a,uColor:{value:e},uOpacity:{value:.62}})),r=new Re;return[-.17,.17].forEach((a,o)=>{for(const l of[0,Math.PI/2]){const c=new Yt(fC,s[o]);c.position.set(a,1.15,-.32),c.rotation.set(.3,l,0),c.renderOrder=4,r.add(c)}}),r.visible=!1,{group:r,color:e,setFrame:a=>{i[0].value=a,i[1].value=a+32},dispose:()=>{for(const a of s)a.dispose()}}}}function Vp(n,t){if(t===kx)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===Ru||t===_0){let e=n.getIndex();if(e===null){const r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=e.count-2,s=[];if(t===Ru)for(let r=1;r<=i;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}function Yg(n){const t=new Map,e=new Map,i=n.clone();return Zg(n,i,function(s,r){t.set(r,s),e.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Zg(n,t,e){e(n,t);for(let i=0;i<n.children.length;i++)Zg(n.children[i],t.children[i],e)}class gC extends $r{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new yC(e)}),this.register(function(e){return new SC(e)}),this.register(function(e){return new bC(e)}),this.register(function(e){return new PC(e)}),this.register(function(e){return new DC(e)}),this.register(function(e){return new NC(e)}),this.register(function(e){return new TC(e)}),this.register(function(e){return new AC(e)}),this.register(function(e){return new wC(e)}),this.register(function(e){return new RC(e)}),this.register(function(e){return new MC(e)}),this.register(function(e){return new CC(e)}),this.register(function(e){return new EC(e)}),this.register(function(e){return new LC(e)}),this.register(function(e){return new IC(e)}),this.register(function(e){return new xC(e)}),this.register(function(e){return new Wp(e,Jt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Wp(e,Jt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new UC(e)})}load(t,e,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=wa.extractUrlBase(t);a=wa.resolveURL(c,this.path)}else a=wa.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new H0(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(u){e(u),r.manager.itemEnd(t)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,s){let r;const a={},o={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Jg){try{a[Jt.KHR_BINARY_GLTF]=new FC(t)}catch(h){s&&s(h);return}r=JSON.parse(a[Jt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new YC(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Jt.KHR_MATERIALS_UNLIT:a[h]=new vC;break;case Jt.KHR_DRACO_MESH_COMPRESSION:a[h]=new OC(r,this.dracoLoader);break;case Jt.KHR_TEXTURE_TRANSFORM:a[h]=new BC;break;case Jt.KHR_MESH_QUANTIZATION:a[h]=new zC;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(t,e){const i=this;return new Promise(function(s,r){i.parse(t,e,s,r)})}}function _C(){let n={};return{get:function(t){return n[t]},add:function(t,e){n[t]=e},remove:function(t){delete n[t]},removeAll:function(){n={}}}}function Ue(n,t,e){const i=n.json.materials[t];return i.extensions&&i.extensions[e]?i.extensions[e]:null}const Jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class xC{constructor(t){this.parser=t,this.name=Jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let i=0,s=e.length;i<s;i++){const r=e[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,i="light:"+t;let s=e.cache.get(i);if(s)return s;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const u=new yt(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Fn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new pM(u),c.distance=h;break;case"spot":c=new dM(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(i,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,i=this.parser,r=i.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(e.cache,o,l)})}}class vC{constructor(){this.name=Jt.KHR_MATERIALS_UNLIT}getMaterialType(){return Hi}extendParams(t,e,i){const s=[];t.color=new yt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Fn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(t,"map",r.baseColorTexture,He))}return Promise.all(s)}}class MC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);return i===null||i.emissiveStrength!==void 0&&(e.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class yC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(e.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new jt(r,r)}return Promise.all(s)}}class SC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];return e.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class bC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);return i===null||(e.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class EC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(e.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(e.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class TC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];if(e.sheenColor=new yt(0,0,0),e.sheenRoughness=0,e.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return i.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",i.sheenColorTexture,He)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class AC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(e.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class wC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];e.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",i.thicknessTexture)),e.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return e.attenuationColor=new yt().setRGB(r[0],r[1],r[2],Fn),Promise.all(s)}}class RC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IOR}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);return i===null||(e.ior=i.ior!==void 0?i.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class CC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];e.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return e.specularColor=new yt().setRGB(r[0],r[1],r[2],Fn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",i.specularColorTexture,He)),Promise.all(s)}}class IC{constructor(t){this.parser=t,this.name=Jt.EXT_MATERIALS_BUMP}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];return e.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",i.bumpTexture)),Promise.all(s)}}class LC{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ue(this.parser,t,this.name)!==null?li:null}extendMaterialParams(t,e){const i=Ue(this.parser,t,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(e.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(e.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class PC{constructor(t){this.parser=t,this.name=Jt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,i=e.json,s=i.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}}class DC{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,i=this.parser,s=i.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}}class NC{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,i=this.parser,s=i.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}}class Wp{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class UC{constructor(t){this.name=Jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=e.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const g of h){const _=new Gt,f=new L,m=new Qe,v=new L(1,1,1),w=new Ta(g.geometry,g.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),w.setMatrixAt(R,_.compose(f,m,v));let M=null;for(const R in l)if(R==="_COLOR_0"){const A=l[R];w.instanceColor=new ka(A.array,A.itemSize,A.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(M===null){const x=w.geometry;M=new nn,M.name=x.name;for(const E in x.attributes)M.setAttribute(E,x.attributes[E]);for(const E in x.morphAttributes)M.morphAttributes[E]=x.morphAttributes[E];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const E of x.groups)M.addGroup(E.start,E.count,E.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),w.geometry=M}const A=l[R];M.setAttribute(R,new ka(A.array,A.itemSize,A.normalized))}he.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),p.push(w)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Jg="glTF",ra=12,Xp={JSON:1313821514,BIN:5130562};class FC{constructor(t){this.name=Jt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,ra),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Jg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ra,r=new DataView(t,ra);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Xp.JSON){const c=new Uint8Array(t,ra+a,o);this.content=i.decode(c)}else if(l===Xp.BIN){const c=ra+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class OC{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const i=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=qu[u]||u.toLowerCase();o[h]=a[u]}for(const u in t.attributes){const h=qu[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[t.attributes[u]],p=Cr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const g in p.attributes){const _=p.attributes[g],f=l[g];f!==void 0&&(_.normalized=f)}h(p)},o,c,Fn,d)})})}}class BC{constructor(){this.name=Jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const i=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*i,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*i,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class zC{constructor(){this.name=Jt.KHR_MESH_QUANTIZATION}}class jg extends Vr{constructor(t,e,i,s){super(t,e,i,s)}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=i[r+a];return e}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-e,h=(i-e)/u,d=h*h,p=d*h,g=t*c,_=g-c,f=-2*p+3*d,m=p-d,v=1-f,w=m-d+h;for(let M=0;M!==o;M++){const R=a[_+M+o],A=a[_+M+l]*u,x=a[g+M+o],E=a[g+M]*u;r[M]=v*R+w*A+f*x+m*E}return r}}const kC=new Qe;class HC extends jg{interpolate_(t,e,i,s){const r=super.interpolate_(t,e,i,s);return kC.fromArray(r).normalize().toArray(r),r}}const Wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$p={9728:Ve,9729:tn,9984:c0,9985:Jo,9986:ua,9987:Qn},qp={33071:gi,33648:ll,10497:Xs},Ac={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},GC={CUBICSPLINE:void 0,LINEAR:Oa,STEP:Fa},wc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function VC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ys({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vs})),n.DefaultMaterial}function Ns(n,t,e){for(const i in e.extensions)n[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function fi(n,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(n.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function WC(n,t,e){let i=!1,s=!1,r=!1;for(let c=0,u=t.length;c<u;c++){const h=t[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=t.length;c<u;c++){const h=t[c];if(i){const d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function XC(n,t){if(n.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)n.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(n.morphTargetInfluences.length===e.length){n.morphTargetDictionary={};for(let i=0,s=e.length;i<s;i++)n.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $C(n){let t;const e=n.extensions&&n.extensions[Jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Rc(e.attributes):t=n.indices+":"+Rc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)t+=":"+Rc(n.targets[i]);return t}function Rc(n){let t="";const e=Object.keys(n).sort();for(let i=0,s=e.length;i<s;i++)t+=e[i]+":"+n[e[i]]+";";return t}function Ku(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const KC=new Gt;class YC{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new _C,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new G0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _M(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new H0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ns(r,o,s),fi(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const a=e[s].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;const s=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const s=t(e[i]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&i.push(r)}return i}getDependency(t,e){const i=t+":"+e;let s=this.cache.get(i);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(i,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const i=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return i.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Jt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(wa.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){const s=e.byteLength||0,r=e.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(t){const e=this,i=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const a=Ac[s.type],o=Cr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Cn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Ac[s.type],c=Cr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,f;if(p&&p!==h){const m=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let w=e.cache.get(v);w||(_=new c(o,m*p,s.count*p/u),w=new Lv(_,p/u),e.cache.add(v,w)),f=new Eh(w,l,d%p/u,g)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),f=new Cn(_,l,g);if(s.sparse!==void 0){const m=Ac.SCALAR,v=Cr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new v(a[1],w,s.sparse.count*m),A=new c(a[2],M,s.sparse.count*l);o!==null&&(f=new Cn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let x=0,E=R.length;x<E;x++){const y=R[x];if(f.setX(y,A[x*l]),l>=2&&f.setY(y,A[x*l+1]),l>=3&&f.setZ(y,A[x*l+2]),l>=4&&f.setW(y,A[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(t){const e=this.json,i=this.options,r=e.textures[t].source,a=e.images[r];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,i){const s=this,r=this.json,a=r.textures[t],o=r.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=$p[d.magFilter]||tn,u.minFilter=$p[d.minFilter]||Qn,u.wrapS=qp[d.wrapS]||Xs,u.wrapT=qp[d.wrapT]||Xs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ve&&u.minFilter!==tn,s.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const i=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const a=s.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){e.parse(d,p,g)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,g){let _=p;e.isImageBitmapLoader===!0&&(_=function(f){const m=new Xe(f);m.needsUpdate=!0,p(m)}),e.load(wa.resolveURL(d,r.path),_,void 0,g)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),fi(d,a),d.userData.mimeType=a.mimeType||qC(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=h,h}assignTexture(t,e,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Jt.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Jt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Jt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let i=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new D0,ii.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(t.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new P0,ii.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return ys}loadMaterial(t){const e=this,i=this.json,s=this.extensions,r=i.materials[t];let a;const o={},l=r.extensions||{},c=[];if(l[Jt.KHR_MATERIALS_UNLIT]){const h=s[Jt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,e))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new yt(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Fn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",h.baseColorTexture,He)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Xn);const u=r.alphaMode||wc.OPAQUE;if(u===wc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===wc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Hi&&(c.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new jt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Hi&&(c.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Hi){const h=r.emissiveFactor;o.emissive=new yt().setRGB(h[0],h[1],h[2],Fn)}return r.emissiveTexture!==void 0&&a!==Hi&&c.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,He)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),fi(h,r),e.associations.set(h,{materials:t}),r.extensions&&Ns(s,h,r),h})}createUniqueName(t){const e=ce.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return Kp(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],u=$C(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Jt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Kp(new nn,c,e),c.mode===Wn.TRIANGLE_STRIP?d=d.then(p=>Vp(p,_0)):c.mode===Wn.TRIANGLE_FAN&&(d=d.then(p=>Vp(p,Ru))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,i=this.json,s=this.extensions,r=i.meshes[t],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?VC(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){const _=u[p],f=a[p];let m;const v=c[p];if(f.mode===Wn.TRIANGLES||f.mode===Wn.TRIANGLE_STRIP||f.mode===Wn.TRIANGLE_FAN||f.mode===void 0){const w=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&M?new Ov(_,v):new Yt(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===Wn.LINES)m=new Hv(_,v);else if(f.mode===Wn.LINE_STRIP)m=new Rh(_,v);else if(f.mode===Wn.LINE_LOOP)m=new Gv(_,v);else if(f.mode===Wn.POINTS)m=new Ch(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&XC(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),fi(m,r),f.extensions&&Ns(s,m,f),e.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)e.associations.set(h[p],{meshes:t,primitives:p});if(h.length===1)return r.extensions&&Ns(s,h[0],r),h[0];const d=new Re;r.extensions&&Ns(s,d,r),e.associations.set(d,{meshes:t});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(t){let e;const i=this.json.cameras[t],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new wn(We.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(e=new Ph(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),fi(e,i),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],i=[];for(let s=0,r=e.joints.length;s<r;s++)i.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new Gt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ah(o,l)})}loadAnimation(t){const e=this.json,i=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],g=s.samplers[p.sampler],_=p.target,f=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],g=h[2],_=h[3],f=h[4],m=[];for(let w=0,M=d.length;w<M;w++){const R=d[w],A=p[w],x=g[w],E=_[w],y=f[w];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const S=i._createAnimationTracks(R,A,x,E,y);if(S)for(let I=0;I<S.length;I++)m.push(S[I])}const v=new Lu(r,void 0,m);return fi(v,s),v})}createNodeMesh(t){const e=this.json,i=this,s=e.nodes[t];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(t){const e=this.json,i=this,s=e.nodes[t],r=i._loadNodeShallow(t),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,KC)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,g=h[0];u.pivot=new L().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(t){const e=this.json,i=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new L0:c.length>1?u=new Re:c.length===1?u=c[0]:u=new he,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),fi(u,r),r.extensions&&Ns(i,u,r),r.matrix!==void 0){const h=new Gt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,i=this.json.scenes[t],s=this,r=new Re;i.name&&(r.name=s.createUniqueName(i.name)),fi(r,i),i.extensions&&Ns(e,r,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(Yg(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof ii||d instanceof Xe)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(t,e,i,s,r){const a=[],o=t.name?t.name:t.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}os[r.path]===os.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let u;switch(os[r.path]){case os.weights:u=Ga;break;case os.rotation:u=Va;break;case os.translation:case os.scale:u=_l;break;default:switch(i.itemSize){case 1:u=Ga;break;case 2:case 3:default:u=_l;break}break}const h=s.interpolation!==void 0?GC[s.interpolation]:Oa,d=this._getArrayFromAccessor(i);for(let p=0,g=l.length;p<g;p++){const _=new u(l[p]+"."+os[r.path],e.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const i=Ku(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*i;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const s=this instanceof Va?HC:jg;return new s(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ZC(n,t,e){const i=t.attributes,s=new ri;if(i.POSITION!==void 0){const o=e.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){const u=Ku(Cr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const o=new L,l=new L;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=e.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const _=Ku(Cr[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const a=new oi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Kp(n,t,e){const i=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=qu[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(t.indices!==void 0&&!n.index){const a=e.getDependency("accessor",t.indices).then(function(o){n.setIndex(o)});s.push(a)}return Qt.workingColorSpace!==Fn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qt.workingColorSpace}" not supported.`),fi(n,t),ZC(n,t,e),Promise.all(s).then(function(){return t.targets!==void 0?WC(n,t.targets,e):n})}const xi=(n,t)=>Math.max(-t,Math.min(t,n)),Fl=(n,t,e)=>Math.max(t,Math.min(e,n)),Ol=n=>{const t=Fl(n,0,1);return t*t*(3-2*t)};function Oi(n,t,e,i){return i<=0?n:t+(n-t)*Math.exp(-e*i)}function Cc(n,t,e,i){if(i<=0)return;const s=Math.max(1,Math.ceil(i*120)),r=i/s;for(let a=0;a<s;a++)n.v+=(-t*t*n.x-2*e*t*n.v)*r,n.x+=n.v*r;Math.abs(n.x)<1e-5&&Math.abs(n.v)<1e-4&&(n.x=0,n.v=0)}function Go(n,t){n.v+=t}function Qg(n){const t=Math.hypot(n.x,n.z);return t<1e-9&&Math.abs(n.y)<1e-9?{yaw:0,elev:0}:{yaw:Math.atan2(n.x,n.z),elev:Math.atan2(n.y,t)}}function t_(n,t){const e=Math.cos(t);return{x:Math.sin(n)*e,y:Math.sin(t),z:Math.cos(n)*e}}const JC=.5,e_=.6,jC=.7,QC=.4,t2=.3,e2=.5;function n2(n,t){const e=xi(n*JC,e_),i=xi(n-e,jC),s=xi(-t*QC,t2),r=xi(-t-s,e2);return{torsoYaw:e,torsoPitch:s,headYaw:i,headPitch:r}}const i2=-1.5,s2=.6,r2=1.1;function a2(n){const t=Qg(n);return t_(Fl(t.yaw,i2,s2),xi(t.elev,r2))}const Yp=320;function Zp(n){const t=Ol(n),e=-1.35+(.85+1.35)*t,i=.75+(-.4-.75)*t;return t_(e,i)}function n_(n){return n<=0||n>=1?0:n<.7?1:1-Ol((n-.7)/.3)}function Jp(n){if(n<=0||n>=1)return 0;const t=Ol(Math.min(1,n/.7));return(Yu+(.45-Yu)*t)*n_(n)}const Yu=-.35,o2=.38,l2=.22,c2=.6,u2=.6;function h2(n,t,e){const i=Math.hypot(n,t);return i<1e-9?{pitch:0,roll:0}:{pitch:t/i*e,roll:-(n/i)*e}}function d2(n){return Fl((n-3)/10,0,1)}const f2=.012,p2=.012,jp=.3;function m2(n,t){return{pitch:xi(t*f2,jp),roll:xi(n*p2,jp)}}const g2=[0,.2,.42],_2=[0,.1,.28],x2=.35;function i_(n){return Ol(n/x2)}function Qp(n){return!n||n.tier===0?0:g2[n.tier]*i_(n.remaining)}function v2(n){return!n||n.tier===0?0:_2[n.tier]*i_(n.remaining)}const M2=3.2,y2=-2.6,S2=[1,1.35,1.8],s_={pitch:0,roll:0,yaw:0,headYaw:0,headPitch:0,aimW:0,readyW:0,evadeW:0,flightW:0};function b2(n){if(n.fallen)return{...s_};const t=n.aiming&&n.look?Qg(n.look):{yaw:0,elev:0},e=n2(t.yaw,t.elev),i=n.evade?h2(n.evade.x,n.evade.z,o2):{pitch:0,roll:0},s=Fl(n.flight,0,1),r=n.aiming&&n.melee,a=n.accel?m2(n.accel.x,n.accel.z):{pitch:0,roll:0},o=v2(n.impact);return{pitch:xi(n.lean+i.pitch+s*l2+e.torsoPitch+a.pitch+o,c2),roll:xi(n.bank+i.roll+a.roll,u2),yaw:xi(e.torsoYaw+(r?Yu:0),e_),headYaw:e.headYaw,headPitch:e.headPitch,aimW:n.aiming&&!n.melee?1:0,readyW:r?1:0,evadeW:n.evade?1:0,flightW:s}}const E2="./models/partner.glb",tm=2.35;let aa=null;function T2(){return aa||(aa=new gC().loadAsync(E2).then(t=>{for(const e of t.animations)for(const i of e.tracks)if(i.name.endsWith(".position")&&i.name.includes("Hips")){const s=i.values,r=s[0],a=s[2];for(let o=0;o<s.length;o+=3)s[o]=r,s[o+2]=a}return t}),aa.catch(()=>{aa=null})),aa}function A2(n){const t=n.clone();return t.color.setHex(5527388),t.metalness=.15,t.roughness=.6,t.roughnessMap=null,t.emissive.setHex(0),t.emissiveMap=null,t.emissiveIntensity=0,t.onBeforeCompile=e=>{const i=Kt.map_fragment.replace("diffuseColor *= sampledDiffuseColor;",`
      float gray = dot(sampledDiffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      sampledDiffuseColor.rgb = mix(vec3(gray), sampledDiffuseColor.rgb, 0.12);
      sampledDiffuseColor.rgb = vec3(0.12) + sampledDiffuseColor.rgb * 0.45;
      diffuseColor *= sampledDiffuseColor;
    `);e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",i).replace("#include <opaque_fragment>",`
        float rimEdge = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
        outgoingLight += vec3(0.50, 0.58, 0.68) * rimEdge * 0.30;
        #include <opaque_fragment>
      `)},t}const w2=.2,An=2764600,em=3883597,Us=1382431,nm=16757575,Ic=new L(0,1,0),Gn=[Math.PI/2,0,0],im=[0,0,Math.PI/2],R2={headTop:.3,eyeY:.12,faceZ:.1,headBackZ:-.1,headHalfW:.1,chestFrontZ:.12,chestBackZ:-.1},sm=new WeakMap,us=We.clamp;function C2(n,t,e){const i={...R2};if(t){let s=-1/0;for(let c=0;c<n.length;c+=3){const u=n[c+1];u>t.y&&u>s&&Math.abs(n[c]-t.x)<.2&&Math.abs(n[c+2]-t.z)<.25&&(s=u)}Number.isFinite(s)&&(i.headTop=us(s-t.y,.15,.6)),i.eyeY=i.headTop*.4;const r=t.y+i.eyeY;let a=-1/0,o=1/0,l=0;for(let c=0;c<n.length;c+=3){if(Math.abs(n[c+1]-r)>.02)continue;const u=n[c]-t.x,h=n[c+2]-t.z;Math.abs(u)>.25||Math.abs(h)>.3||(l=Math.max(l,Math.abs(u)),Math.abs(u)<.03&&(a=Math.max(a,h),o=Math.min(o,h)))}Number.isFinite(a)&&(i.faceZ=us(a,.02,.25)),Number.isFinite(o)&&(i.headBackZ=us(o,-.25,-.02)),l>0&&(i.headHalfW=us(l,.05,.2))}if(e){let s=-1/0,r=1/0;for(let a=0;a<n.length;a+=3){if(Math.abs(n[a+1]-e.y)>.03||Math.abs(n[a]-e.x)>.06)continue;const o=n[a+2]-e.z;Math.abs(o)>.4||(s=Math.max(s,o),r=Math.min(r,o))}Number.isFinite(s)&&(i.chestFrontZ=us(s,.04,.3)),Number.isFinite(r)&&(i.chestBackZ=us(r,-.3,-.03))}return i}function I2(n,t){const e=[],i=new Gt,s=new L;n.traverse(o=>{const l=o;if(!l.isMesh)return;const c=l.geometry.getAttribute("position");if(!c)return;i.multiplyMatrices(t,l.matrixWorld);const u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)s.fromBufferAttribute(c,h).applyMatrix4(i),u[h*3]=s.x,u[h*3+1]=s.y,u[h*3+2]=s.z;e.push(u)});const r=new Float32Array(e.reduce((o,l)=>o+l.length,0));let a=0;for(const o of e)r.set(o,a),a+=o.length;return r}const rm=(n,t)=>new yt(n).multiplyScalar(t),am=n=>new yt(An).lerp(new yt(n),.18),Vo=(n,t)=>new yt(n).lerp(new yt(16777215),t),Wt=(n,t,e)=>new Ei(n,t,e),Je=(n,t,e,i=10)=>new Vs(n,t,e,i),di=n=>new Gi(n,12,10),oa=(n,t,e=4)=>new ki(n,t,e);function L2(n,...t){for(const e of t){const i=n.find(s=>e.test(s.name));if(i)return i}return null}const Lc=.35,om=9,Pc=12,lm=14,cm=10,P2=22,D2=.35,N2=7,U2=12,F2=.55,O2=5.5,B2=10,z2=.24,k2=380,H2=new L(-.3,-.6,-.75).normalize(),G2=new L(.3,-.6,-.75).normalize(),um=new L(-.06,-.86,-.5).normalize(),hm=new L(.06,-.86,-.5).normalize(),Wo=new L(1,0,0),V2=new L(-1,0,0),dm=new Qe,W2=.58;class Zu{constructor(){Z(this,"group",new Re);Z(this,"inner",new Re);Z(this,"weaponTip",new he);Z(this,"onFail",null);Z(this,"mixer",null);Z(this,"actions",new Map);Z(this,"current",null);Z(this,"mats",[]);Z(this,"flash",!1);Z(this,"tint",null);Z(this,"fallen",!1);Z(this,"fallT",0);Z(this,"celebrate",!1);Z(this,"celebrateAt",0);Z(this,"swingAt",-1);Z(this,"locomotion","idle");Z(this,"lastNow",-1);Z(this,"failed",!1);Z(this,"config",null);Z(this,"bodyTint",null);Z(this,"mounts",null);Z(this,"partGroups",[]);Z(this,"attachMats",[]);Z(this,"coreMat",null);Z(this,"poseBones",null);Z(this,"poseList",[]);Z(this,"clipQ",[]);Z(this,"bank",0);Z(this,"lean",0);Z(this,"aiming",!1);Z(this,"aimMelee",!1);Z(this,"aimPoint",new L);Z(this,"hasAimPoint",!1);Z(this,"dashVel",new L);Z(this,"dashing",!1);Z(this,"lampDir",new L);Z(this,"lampUntil",-1);Z(this,"flight",0);Z(this,"pose",{...s_});Z(this,"recoil",{x:0,v:0});Z(this,"land",{x:0,v:0});Z(this,"accelW",new L);Z(this,"impact",{tier:0,remaining:0});Z(this,"wobble",{x:0,v:0});Z(this,"qInnerInv",new Qe);Z(this,"qA",new Qe);Z(this,"qB",new Qe);Z(this,"qC",new Qe);Z(this,"eA",new bi);Z(this,"vA",new L);Z(this,"vB",new L);Z(this,"vC",new L);Z(this,"vD",new L);Z(this,"aimArm",new L);Z(this,"swingArmAt",-1);this.group.add(this.inner),this.init()}async init(){var t;try{const e=await T2(),i=Yg(e.scene);i.updateMatrixWorld(!0);const s=new ri,r=new ri;i.traverse(c=>{const u=c;u.isMesh&&(u.geometry.computeBoundingBox(),u.geometry.boundingBox&&(r.copy(u.geometry.boundingBox).applyMatrix4(u.matrixWorld),s.union(r)))});const a=s.max.y-s.min.y,o=a>0?tm/a:1;i.scale.setScalar(o),i.position.y=-s.min.y*o,i.traverse(c=>{const u=c;if(u.isMesh){u.frustumCulled=!1;const h=u.material;if(h&&"emissive"in h){const d=A2(h);u.material=d,this.mats.push({m:d,em:d.emissive.clone(),ei:d.emissiveIntensity,c:d.color.clone()})}}}),this.inner.add(i);let l=null;i.traverse(c=>{!l&&/RightHand$/.test(c.name)&&(l=c)}),(l??i).add(this.weaponTip);try{this.mounts=this.setupMounts(e,i,l??i)}catch(c){console.warn("ModelDoll: アタッチメントの取り付けに失敗",c),this.mounts=null}this.setupPoseBones(i),this.mixer=new LM(i);for(const c of e.animations){const u=this.mixer.clipAction(c);u.loop=g0,this.actions.set(c.name,u)}this.config&&this.rebuildAttachments(),this.applyFlash(),this.applyTint(),this.applyLocomotion(!0)}catch{this.failed=!0,(t=this.onFail)==null||t.call(this)}}get isFailed(){return this.failed}playIdle(){this.setLocomotion("idle")}playMove(){this.setLocomotion("move")}playDash(){this.setLocomotion("dash")}setLocomotion(t){this.locomotion!==t&&(this.locomotion=t,this.applyLocomotion())}applyLocomotion(t=!1){if(!this.mixer)return;let e="Casual_Walk",i=.6;this.celebrate?(e="Casual_Walk",i=1.25):this.locomotion==="move"?(e="Walking",i=1.2):this.locomotion==="dash"&&(e="Running",i=1.3);const s=this.fallen?void 0:this.actions.get(e);if(s===this.current){s&&(s.timeScale=i);return}const r=this.current;r&&(t?r.stop():r.fadeOut(.22)),s&&(s.reset(),s.enabled=!0,s.timeScale=i,t?s.setEffectiveWeight(1):s.fadeIn(.22),s.play()),this.current=s??null}setExpression(t){}setFlash(t){this.flash!==t&&(this.flash=t,this.applyFlash())}applyFlash(){for(const t of[...this.mats,...this.attachMats])this.flash?(t.m.emissive.setHex(16722474),t.m.emissiveIntensity=Math.max(.85,t.ei)):(t.m.emissive.copy(t.em),t.m.emissiveIntensity=t.ei)}setTeamTint(t){this.tint=new yt(t),this.applyTint()}applyTint(){for(const t of this.mats)t.m.color.copy(t.c),this.bodyTint&&t.m.color.multiply(this.bodyTint),this.tint&&t.m.color.multiply(this.tint)}applyConfig(t){this.config={...t},this.bodyTint=new yt(16777215).lerp(new yt(t.outfitColor),w2),this.applyTint(),this.mounts&&this.rebuildAttachments()}setupMounts(t,e,i){const s=[];e.traverse(_=>s.push(_));const r=(..._)=>{for(const f of _){const m=s.find(v=>f.test(v.name));if(m)return m}return null},a=r(/Head$/),o=r(/Spine2$/,/Spine1$/,/Spine$/),l=r(/RightHand$/),c=r(/LeftHand$/);this.inner.updateWorldMatrix(!0,!0);const u=new Gt().copy(this.inner.matrixWorld).invert(),h=_=>new L().setFromMatrixPosition(_.matrixWorld).applyMatrix4(u);let d=sm.get(t);d||(d=C2(I2(e,u),a?h(a):null,o?h(o):null),sm.set(t,d));const p=_=>{if(!_)return null;const f=new L,m=new Qe,v=new L;new Gt().multiplyMatrices(u,_.matrixWorld).decompose(f,m,v);const w=new Re;return w.quaternion.copy(m).invert(),w.scale.setScalar(1/Math.max(1e-6,(Math.abs(v.x)+Math.abs(v.y)+Math.abs(v.z))/3)),_.add(w),w},g=(_,f)=>{if(!_||!f)return new L;const m=h(f).sub(h(_)).multiplyScalar(.55);return m.length()>.12?m.setLength(.12):m};return{head:p(a),chest:p(o),hand:p(l),handL:p(c),grip:g(l,r(/RightHandMiddle1$/)),gripL:g(c,r(/LeftHandMiddle1$/)),tipHome:i,metrics:d}}clearAttachments(){this.mounts&&this.weaponTip.parent!==this.mounts.tipHome&&(this.weaponTip.position.set(0,0,0),this.mounts.tipHome.add(this.weaponTip));for(const t of this.partGroups)t.removeFromParent(),t.traverse(e=>{const i=e;i.isMesh&&(i.geometry.dispose(),i.material.dispose())});this.partGroups=[],this.attachMats=[],this.coreMat=null}rebuildAttachments(){if(this.clearAttachments(),!(!this.config||!this.mounts)){try{this.buildAttachments(this.config,this.mounts)}catch(t){console.warn("ModelDoll: アタッチメントの生成に失敗",t),this.clearAttachments()}this.applyFlash()}}parts(t,e){const i=new Re;return e&&i.position.copy(e),t.add(i),this.partGroups.push(i),i}part(t,e,i,s,r=[0,0,0]){const a=new Yt(e,i);return a.position.set(s[0],s[1],s[2]),a.rotation.set(r[0],r[1],r[2]),t.add(a),this.attachMats.push({m:i,em:i.emissive.clone(),ei:i.emissiveIntensity,c:i.color.clone()}),a}rod(t,e,i,s,r,a){const o=i.clone().normalize(),l=this.part(t,Je(r,r,s,8),a,[0,0,0]);return l.position.copy(e).addScaledVector(o,s/2),l.quaternion.setFromUnitVectors(Ic,o),e.clone().addScaledVector(o,s)}metal(t,e=.7,i=.72){return new ys({color:t,metalness:e,roughness:i})}lit(t,e=1.4,i){const s=new ys({color:t,emissive:t,emissiveIntensity:e*.45,metalness:.2,roughness:.3});return i!==void 0&&(s.transparent=!0,s.opacity=i,s.depthWrite=!1),s}accent(t,e,i,s,r,a=[0,0,0]){if(e.outfitPattern==="stripe")this.part(t,Wt(s,.012,.006),this.metal(i),r,a);else if(e.outfitPattern==="dot"){const o=new Re;o.position.set(r[0],r[1],r[2]),o.rotation.set(a[0],a[1],a[2]),t.add(o);for(const l of[-1,0,1])this.part(o,di(.011),this.metal(i),[l*s*.35,0,0])}}buildAttachments(t,e){const i=t.outfitPattern==="check",s=am(t.hairColor),r=i?Vo(s,.08):rm(s,.55),a=am(t.outfitColor),o=i?Vo(a,.08):rm(a,.55),l=Vo(t.eyeColor,.3),c=Vo(a,.18);if(e.head&&this.buildHead(t,e.head,e.metrics,s,r,l),e.chest&&this.buildChest(t,e.chest,e.metrics,a,o,l,c),e.hand){const u=this.parts(e.hand,e.grip);this.buildWeapon(t,u,a,o,l,!0)}t.weapon==="dagger"&&e.handL&&this.buildWeapon(t,this.parts(e.handL,e.gripL),a,o,l,!1)}buildHead(t,e,i,s,r,a){const o=this.parts(e),l=us(i.headTop/.3,.7,1.3),c=i.headTop,u=i.eyeY,h=i.headHalfW,d=(i.faceZ+i.headBackZ)/2,p=(_,f,m)=>new L(_,f,m),g=us(h*1.3,.07,.18);switch(this.part(o,Wt(g,.022*l,.01),this.lit(a,1.6),[0,u,i.faceZ+.004]),t.hairStyle){case"bob":{this.part(o,Wt(.05*l,.02*l,.14*l),this.metal(r),[0,c-.004,d]);const _=this.part(o,Wt(.018*l,.08*l,.16*l),this.metal(s),[0,c+.035*l,d-.01],[.12,0,0]);this.part(_,Wt(.02*l,.01,.13*l),this.metal(a.clone().multiplyScalar(.2)),[0,.042*l,0]),this.accent(_,t,a,.1*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"twin":{for(const _ of[-1,1]){const f=p(_*h*.72,c-.03*l,d);this.part(o,Je(.022*l,.026*l,.03*l),this.metal(r),[f.x,f.y,f.z],[0,0,-.5*_]);const m=this.rod(o,f,p(.45*_,1,-.15),.2*l,.008*l,this.metal(s));this.part(o,di(.017*l),this.metal(a.clone().multiplyScalar(.2)),[m.x,m.y,m.z])}break}case"long":{const _=p(h*.45,c-.015,d-.02);this.part(o,Wt(.04*l,.03*l,.05*l),this.metal(r),[_.x,_.y,_.z]);const f=this.rod(o,_,p(.2,1,-.5),.34*l,.008*l,this.metal(s));this.part(o,di(.02*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"ponytail":{const _=this.part(o,Wt(.018*l,.06*l,.26*l),this.metal(s),[0,c-.035*l,i.headBackZ-.05*l],[.4,0,0]);this.part(_,Wt(.02*l,.01,.22*l),this.metal(a.clone().multiplyScalar(.2)),[0,.032*l,0]),this.accent(_,t,a,.14*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"braid":{const _=u+.02,f=i.headBackZ-.005;this.part(o,Wt(.1*l,.03*l,.035*l),this.metal(r),[0,_,f]);for(const m of[-1,0,1]){const v=this.rod(o,p(m*.028*l,_,f-.01),p(m*.08,-1,-.3),.2*l,.011*l,this.metal(m===0?r:s));this.part(o,di(.014*l),this.metal(a.clone().multiplyScalar(.2)),[v.x,v.y,v.z])}break}case"short":{for(const _ of[-1,1])this.part(o,Wt(.014*l,.045*l,.1*l),this.metal(s),[_*(h+.004),u+.045*l,d-.015],[.25,0,-.3*_]),this.part(o,di(.01*l),this.metal(a.clone().multiplyScalar(.2)),[_*(h+.012),u+.045*l,d+.03*l]);break}}switch(t.ear){case"cat":{for(const _ of[-1,1]){const f=_*h*.5;this.part(o,oa(.032*l,.075*l),this.metal(r),[f,c+.02*l,d],[0,0,-.3*_]),this.part(o,oa(.016*l,.045*l),this.metal(a.clone().multiplyScalar(.2)),[f,c+.015*l,d+.016*l],[0,0,-.3*_])}break}case"antenna":{const _=-(h+.008);this.part(o,Wt(.025,.05*l,.05*l),this.metal(An),[_,u,d]);const f=this.rod(o,p(_-.004,u+.02*l,d),p(-.15,1,-.1),.22*l,.006*l,this.metal(An));this.part(o,di(.018*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"rabbit":{for(const _ of[-1,1]){const f=this.part(o,Wt(.03*l,.2*l,.045*l),this.metal(s),[_*h*.42,c+.085*l,d-.01],[0,0,-.15*_]);this.part(f,Wt(.012*l,.15*l,.006),this.metal(a.clone().multiplyScalar(.2)),[0,0,.0225*l+.003])}break}case"headgear":{const _=this.part(o,new Vi(h+.012,.012*l,6,20,Math.PI),this.metal(Us),[0,u+.01,d]);_.scale.y=Math.max(1,(c-u+.005)/(h+.012));for(const f of[-1,1])this.part(o,Je(.04*l,.04*l,.03*l,12),this.metal(An),[f*(h+.012),u+.01,d],im),this.part(o,Je(.025*l,.025*l,.006,12),this.metal(a.clone().multiplyScalar(.2)),[f*(h+.012+.018*l),u+.01,d],im);this.part(o,Wt(g+.02,.036*l,.008),this.metal(Us),[0,u,i.faceZ]);break}}}buildChest(t,e,i,s,r,a,o){const l=this.parts(e),c=i.chestFrontZ,u=i.chestBackZ;this.part(l,Je(.042,.042,.012,6),this.metal(Us),[0,0,c+.002],Gn);const h=this.part(l,Je(.028,.028,.012,6),this.lit(o,1.5),[0,0,c+.007],Gn);if(this.coreMat=h.material,t.back!=="none")switch(this.part(l,Wt(.16,.18,.05),this.metal(An),[0,.02,u-.02]),t.back){case"wing":{for(const d of[-1,1]){this.part(l,Wt(.14,.03,.03),this.metal(em),[d*.1,.06,u-.05]);const p=this.part(l,Wt(.42,.09,.02),this.metal(s),[d*.32,.17,u-.07],[0,-.25*d,.5*d]);this.part(p,Wt(.38,.012,.024),this.metal(a.clone().multiplyScalar(.2)),[0,.045,0]),this.accent(p,t,a,.24,[0,-.01,-.012]),this.part(l,Wt(.3,.07,.02),this.metal(r),[d*.26,.02,u-.07],[0,-.25*d,.18*d])}break}case"pack":{this.part(l,Wt(.28,.3,.13),this.metal(s),[0,0,u-.09]),this.part(l,Wt(.24,.05,.14),this.metal(r),[0,.16,u-.09]),this.accent(l,t,a,.2,[0,-.04,u-.157]);const d=this.rod(l,new L(.1,.18,u-.09),Ic,.26,.007,this.metal(An));this.part(l,di(.02),this.metal(a.clone().multiplyScalar(.2)),[d.x,d.y,d.z]);for(const p of[-1,1])this.part(l,Je(.03,.038,.06),this.metal(Us),[p*.08,-.18,u-.09]);break}case"jet":{this.part(l,Wt(.26,.3,.12),this.metal(An),[0,.02,u-.08]),this.part(l,Wt(.28,.06,.13),this.metal(s),[0,.17,u-.08]),this.part(l,Wt(.18,.012,.006),this.metal(a.clone().multiplyScalar(.2)),[0,.06,u-.143]),this.accent(l,t,a,.18,[0,-.04,u-.143]);for(const d of[-1,1])this.part(l,Je(.045,.06,.12,12),this.metal(Us),[d*.075,-.18,u-.08]),this.part(l,Je(.04,.04,.012,12),this.lit(nm,1.2),[d*.075,-.245,u-.08]),this.part(l,oa(.03,.1,10),this.lit(a,1.6,.55),[d*.075,-.3,u-.08],[Math.PI,0,0]);break}case"ribbon":{this.part(l,Je(.05,.05,.04,8),this.metal(An),[0,.04,u-.06],Gn),this.part(l,di(.022),this.metal(a.clone().multiplyScalar(.2)),[0,.04,u-.082]);for(const d of[-1,1]){const p=this.part(l,Wt(.22,.08,.02),this.metal(s),[d*.15,.07,u-.06],[0,0,.45*d]);this.accent(p,t,a,.16,[0,0,-.012]);for(const g of[0,1]){const _=this.rod(l,new L(d*(.03+g*.03),0,u-.06),new L(d*.15,-1,-.12),.26-g*.05,.008,this.metal(r));this.part(l,di(.012),this.metal(a.clone().multiplyScalar(.2)),[_.x,_.y,_.z])}}break}}}buildWeapon(t,e,i,s,r,a){let o=[0,0,0];switch(t.weapon){case"blade":{this.part(e,Je(.022,.022,.16,8),this.metal(An),[0,0,0],Gn),this.part(e,Wt(.04,.13,.035),this.metal(i),[0,0,.095]),this.accent(e,t,r,.08,[.021,0,.095],[0,0,Math.PI/2]),this.part(e,Wt(.016,.055,.58),this.lit(r,1.6),[0,0,.405]),this.part(e,Wt(.008,.025,.58),this.lit(16777215,1.2),[0,0,.405]);const l=this.part(e,oa(.04,.12),this.lit(r,1.6),[0,0,.755],Gn);l.scale.x=.4,o=[0,0,.8];break}case"blaster":{this.part(e,Wt(.085,.12,.32),this.metal(An),[0,0,.08]),this.part(e,Wt(.06,.04,.26),this.metal(i),[0,.08,.07]),this.part(e,Wt(.1,.09,.12),this.metal(s),[0,0,.24]);for(const l of[-1,1])this.part(e,Wt(.006,.03,.16),this.lit(r,1.4),[l*.045,.02,.07]);this.accent(e,t,r,.14,[.0435,-.03,.07],[0,Math.PI/2,0]),this.part(e,Je(.03,.03,.2),this.metal(em),[0,0,.38],Gn),this.part(e,new Vi(.04,.012,8,16),this.lit(r,1.6),[0,0,.48]),o=[0,0,.5];break}case"wand":{this.part(e,Je(.018,.018,.8,8),this.metal(An),[0,0,.2],Gn),this.part(e,Je(.032,.032,.08,8),this.metal(i),[0,0,.52],Gn),this.part(e,di(.065),this.lit(r,1.6),[0,0,.66]),this.part(e,new Vi(.1,.014,8,20),this.metal(s),[0,0,.66]);for(let l=0;l<3;l++){const c=l/3*Math.PI*2;this.part(e,Wt(.022,.07,.16),this.metal(i),[Math.cos(c)*.06,Math.sin(c)*.06,.58],[0,0,c-Math.PI/2])}this.accent(e,t,r,.12,[0,.02,.3],[0,Math.PI/2,0]),o=[0,0,.66];break}case"hammer":{this.part(e,Je(.025,.025,.7,8),this.metal(An),[0,0,.25],Gn),this.part(e,Wt(.16,.3,.16),this.metal(i),[0,0,.66]),this.part(e,Wt(.18,.05,.18),this.metal(s),[0,.165,.66]),this.part(e,Wt(.165,.015,.165),this.lit(r,1.4),[0,.05,.66]),this.accent(e,t,r,.12,[.082,-.04,.66],[0,Math.PI/2,0]),this.part(e,Je(.05,.065,.08,12),this.metal(Us),[0,-.19,.66]),this.part(e,Wt(.06,.012,.06),this.lit(nm,1),[0,-.232,.66]),o=[0,.1,.66];break}case"missile":{this.part(e,Wt(.16,.14,.3),this.metal(An),[0,0,.1]),this.part(e,Wt(.17,.03,.26),this.metal(i),[0,.085,.09]);for(const l of[-1,1])for(const c of[-1,1])this.part(e,Je(.028,.028,.04),this.metal(Us),[l*.04,c*.035,.27],Gn),this.part(e,Wt(.025,.025,.012),this.lit(r,1.4),[l*.04,c*.035,.29]);this.part(e,Wt(.03,.03,.05),this.lit(r,1.6),[.095,.06,.2]),this.accent(e,t,r,.12,[.081,-.03,.1],[0,Math.PI/2,0]),o=[0,0,.3];break}case"dagger":{this.part(e,Je(.018,.018,.11,8),this.metal(An),[0,0,0],Gn),this.part(e,Wt(.03,.09,.03),this.metal(i),[0,0,.065]),this.accent(e,t,r,.05,[.016,0,.065],[0,0,Math.PI/2]),this.part(e,Wt(.012,.045,.28),this.lit(r,1.6),[0,0,.22]);const l=this.part(e,oa(.03,.08),this.lit(r,1.6),[0,0,.4],Gn);l.scale.x=.4,o=[0,0,.42];break}}a&&(this.weaponTip.position.set(o[0],o[1],o[2]),e.add(this.weaponTip))}setBank(t){this.bank=Number.isFinite(t)?t:0}setLean(t){this.lean=Number.isFinite(t)?t:0}setThruster(t){}setAim(t,e){this.aiming=t!==null,this.aimMelee=e,t&&(this.aimPoint.copy(t),this.hasAimPoint=!0)}notifyFire(t){this.fallen||Go(this.recoil,N2*Math.max(0,t))}setEvade(t,e,i){this.dashing=i&&Math.hypot(t,e)>.5,this.dashing&&this.dashVel.set(t,0,e)}triggerEvade(t,e,i){this.lampDir.set(t,0,e),this.lampUntil=i+k2}setFlight(t){this.flight=Number.isFinite(t)?t:0}notifyLanding(t,e=0){if(this.fallen)return;const i=d2(t);i>0&&Go(this.land,O2*i*S2[e]),e===2&&Go(this.wobble,M2)}setAccel(t,e){this.accelW.set(Number.isFinite(t)?t:0,0,Number.isFinite(e)?e:0)}setLandingImpact(t,e){this.impact.tier===2&&t!==2&&!this.fallen&&Go(this.wobble,y2),this.impact.tier=t,this.impact.remaining=Number.isFinite(e)?e:0}setupPoseBones(t){const e=[];t.traverse(r=>e.push(r));const i=r=>L2(e,r),s={spine:[i(/Spine$/),i(/Spine1$/),i(/Spine2$/)].filter(r=>r!==null),head:i(/Head$/),armR:i(/RightArm$/),foreR:i(/RightForeArm$/),handR:i(/RightHand$/),armL:i(/LeftArm$/),foreL:i(/LeftForeArm$/),handL:i(/LeftHand$/),upLegR:i(/RightUpLeg$/),legR:i(/RightLeg$/),footR:i(/RightFoot$/),upLegL:i(/LeftUpLeg$/),legL:i(/LeftLeg$/),footL:i(/LeftFoot$/)};this.poseBones=s,this.poseList=[...s.spine,s.head,s.armR,s.foreR,s.handR,s.armL,s.foreL,s.upLegR,s.legR,s.upLegL,s.legL].filter(r=>r!==null),this.clipQ=this.poseList.map(r=>r.quaternion.clone())}stepPose(t,e){let i=null;this.aiming&&this.hasAimPoint&&(i=this.inner.worldToLocal(this.vA.copy(this.aimPoint)),i.y-=tm*W2);let s=null;const r=t<this.lampUntil?this.lampDir:this.dashing?this.dashVel:null;if(r){const c=this.vB.copy(r).applyQuaternion(this.qInnerInv);s={x:c.x,z:c.z}}const a=this.vC.copy(this.accelW).applyQuaternion(this.qInnerInv),o=b2({bank:this.bank,lean:this.lean,aiming:this.aiming,melee:this.aimMelee,look:i,evade:s,flight:this.flight,fallen:this.fallen,accel:{x:a.x,z:a.z},impact:this.impact}),l=this.pose;l.pitch=Oi(l.pitch,o.pitch,om,e),l.roll=Oi(l.roll,o.roll,om,e),l.yaw=Oi(l.yaw,o.yaw,Pc,e),l.headYaw=Oi(l.headYaw,o.headYaw,Pc,e),l.headPitch=Oi(l.headPitch,o.headPitch,Pc,e),l.aimW=Oi(l.aimW,o.aimW,lm,e),l.readyW=Oi(l.readyW,o.readyW,lm,e),l.evadeW=Oi(l.evadeW,o.evadeW,cm,e),l.flightW=Oi(l.flightW,o.flightW,cm*.6,e),Cc(this.recoil,P2,D2,e),Cc(this.land,U2,F2,e),Cc(this.wobble,B2,z2,e)}rotateInDoll(t,e){const i=t.parent;i&&(i.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),this.qC.copy(this.qB).invert().multiply(e).multiply(this.qB),t.quaternion.premultiply(this.qC).normalize())}posInDoll(t,e){return this.inner.worldToLocal(t.getWorldPosition(e))}pointBone(t,e,i,s){if(!t||!e||s<.001)return;const r=this.posInDoll(e,this.vC).sub(this.posInDoll(t,this.vD));r.lengthSq()<1e-10||(this.qA.setFromUnitVectors(r.normalize(),this.vB.copy(i).normalize()),this.rotateInDoll(t,this.qA.slerp(dm,1-Math.min(1,s))))}turnBone(t,e,i){!t||Math.abs(i)<1e-4||this.rotateInDoll(t,this.qA.setFromAxisAngle(e,i))}weaponForward(t){var i;const e=(i=this.mounts)==null?void 0:i.hand;return e?(e.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),t.set(0,0,1).applyQuaternion(this.qB)):null}applyPose(t){const e=this.poseBones;if(!e)return;const i=this.pose,s=this.swingArmAt>0?(t-this.swingArmAt)/Yp:-1,r=n_(s),a=this.recoil.x,o=We.clamp(this.land.x+(this.fallen?0:Qp(this.impact)),-.05,.75),l=this.fallen?0:We.clamp(this.wobble.x,-.35,.45);if(Math.abs(i.pitch)+Math.abs(i.roll)+Math.abs(i.yaw)+Math.abs(i.headYaw)+Math.abs(i.headPitch)+i.aimW+i.readyW+i.evadeW+i.flightW+Math.abs(a)+Math.abs(o)+Math.abs(l)+r<1e-4)return;const u=1-Lc,h=Math.max(1,e.spine.length),d=i.pitch*u-a*.35+o*.3+l*.6,p=i.yaw+Jp(s);for(const m of e.spine)this.eA.set(d/h,p/h,i.roll*u/h,"YXZ"),this.rotateInDoll(m,this.qA.setFromEuler(this.eA));e.head&&(this.eA.set(i.headPitch-d*.5,i.headYaw-Jp(s)*.6,-i.roll*u*.5,"YXZ"),this.rotateInDoll(e.head,this.qA.setFromEuler(this.eA)));const g=i.evadeW*.8;if(this.pointBone(e.armR,e.foreR,H2,g),this.pointBone(e.armL,e.foreL,G2,g),i.readyW>.001){const m=Zp(0);this.vA.set(m.x,m.y,m.z),this.pointBone(e.armR,e.foreR,this.vA,i.readyW),this.pointBone(e.foreR,e.handR,this.vA,i.readyW*.6)}if(r>.001){const m=Zp(s);this.vA.set(m.x,m.y,m.z),this.pointBone(e.armR,e.foreR,this.vA,r),this.pointBone(e.foreR,e.handR,this.vA,r*.8)}let _=null;if(i.aimW>.001&&this.hasAimPoint&&e.armR){const m=this.inner.worldToLocal(this.vD.copy(this.aimPoint)).sub(this.posInDoll(e.armR,this.vC)),v=a2(m);_=this.aimArm.set(v.x,v.y,v.z),this.pointBone(e.armR,e.foreR,_,i.aimW),this.pointBone(e.foreR,e.handR,_,i.aimW);const w=this.weaponForward(this.vB);w&&e.handR&&w.lengthSq()>1e-10&&(this.qA.setFromUnitVectors(w.normalize(),_),this.rotateInDoll(e.handR,this.qA.slerp(dm,1-Math.min(1,i.aimW))))}if(a>1e-4&&e.armR&&e.foreR){const m=_??this.posInDoll(e.foreR,this.vC).sub(this.posInDoll(e.armR,this.vD)).normalize(),v=this.vB.crossVectors(m,Ic);v.lengthSq()<1e-6&&v.copy(V2),v.normalize(),this.turnBone(e.armR,v,a*.6),this.turnBone(e.foreR,v,a*.6)}const f=i.flightW*.8;f>.001&&(this.pointBone(e.upLegR,e.legR,um,f),this.pointBone(e.legR,e.footR,um,f*.85),this.pointBone(e.upLegL,e.legL,hm,f),this.pointBone(e.legL,e.footL,hm,f*.85)),Math.abs(o)>1e-4&&(this.turnBone(e.upLegR,Wo,-o*.9),this.turnBone(e.upLegL,Wo,-o*.9),this.turnBone(e.legR,Wo,o*1.8),this.turnBone(e.legL,Wo,o*1.8))}triggerSwing(t){this.swingAt=t,this.swingArmAt=t}setFallen(t){this.fallen!==t&&(this.fallen=t,this.applyLocomotion())}setCelebrate(t){this.celebrate!==t&&(this.celebrate=t,t&&(this.celebrateAt=this.lastNow>0?this.lastNow:0),this.applyLocomotion())}get isFallen(){return this.fallen}update(t){const e=this.lastNow<0?0:Math.min(.05,Math.max(0,(t-this.lastNow)/1e3));this.lastNow=t;for(let u=0;u<this.poseList.length;u++)this.poseList[u].quaternion.copy(this.clipQ[u]);this.mixer&&e>0&&this.mixer.update(e);for(let u=0;u<this.poseList.length;u++)this.clipQ[u].copy(this.poseList[u].quaternion);this.swingArmAt>0&&t-this.swingArmAt>=Yp&&(this.swingArmAt=-1);const i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12;let s=0,r=0;if(this.swingAt>0){const u=(t-this.swingAt)/260;if(u>=1)this.swingAt=-1;else{const h=Math.sin(u*Math.PI);s=h*.38,r=h*.16}}let a=0;if(this.celebrate&&!this.fallen){const u=(t-this.celebrateAt)/1e3;a=Math.abs(Math.sin(u*7))*.22,this.inner.rotation.y=Math.sin(u*3.5)*.5}else this.inner.rotation.y=0;const o=1-this.fallT,l=Math.max(0,this.land.x+(this.fallen?0:Qp(this.impact)))*.2,c=this.fallen?0:We.clamp(this.wobble.x,-.35,.45)*.4;this.inner.rotation.x=-this.fallT*Math.PI*.48+(r+this.pose.pitch*Lc+c)*o,this.inner.rotation.z=this.pose.roll*Lc*o,this.inner.position.y=-this.fallT*.4+a-l*o,this.inner.position.z=s*o,this.poseBones&&(this.inner.updateWorldMatrix(!0,!1),this.inner.getWorldQuaternion(this.qInnerInv).invert(),this.stepPose(t,e),this.applyPose(t)),this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=.55+Math.sin(t/1e3*3)*.12)}}const r_="pocket-partner-muted";let an=null,Xi=null,Ia=null,Bl=X2();const fm=new Map;function X2(){try{return typeof localStorage<"u"&&localStorage.getItem(r_)==="1"}catch{return!1}}function $2(){if(typeof window>"u")return null;const n=window;return n.AudioContext??n.webkitAudioContext??null}function a_(){try{if(!an){const n=$2();if(!n)return;an=new n;const t=an.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=6,t.ratio.value=12,t.attack.value=.002,t.release.value=.12,Xi=an.createGain(),Xi.gain.value=Bl?0:.5,Xi.connect(t),t.connect(an.destination),Ia=an.createBuffer(1,an.sampleRate,an.sampleRate);const e=Ia.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1}an.state==="suspended"&&an.resume().catch(()=>{})}catch{an=null,Xi=null,Ia=null}}function q2(n){Bl=n;try{typeof localStorage<"u"&&localStorage.setItem(r_,n?"1":"0")}catch{}try{an&&Xi&&Xi.gain.setTargetAtTime(n?0:.5,an.currentTime,.02)}catch{}}function o_(){return Bl}function K2(n,t){if(Bl||!an||!Xi||!Ia||an.state!=="running")return null;const e=an.currentTime*1e3,i=fm.get(n);return i!==void 0&&e-i<t?null:(fm.set(n,e),an)}function Ce(n,t,e,i,s,r=Xi){const a=n.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+i),a.gain.exponentialRampToValueAtTime(1e-4,t+i+s),a.connect(r),a}function Bn(n,t,e,i){const s=n.createBufferSource();s.buffer=Ia,s.loop=!0,s.connect(i),s.start(t,Math.random()*.8),s.stop(t+e+.02)}function Ss(n,t,e,i,s){const r=n.createBiquadFilter();return r.type=t,r.frequency.value=e,r.Q.value=i,r.connect(s),r}function In(n,t,e,i,s,r,a){const o=n.createOscillator();return o.type=t,o.frequency.setValueAtTime(s,e),r!==s&&o.frequency.exponentialRampToValueAtTime(Math.max(1,r),e+i),o.connect(a),o.start(e),o.stop(e+i+.02),o}function zn(n,t,e){try{const i=K2(n,t);i&&e(i,i.currentTime+.005)}catch{}}function Y2(n=400){zn("charge",60,(t,e)=>{const i=Math.min(1.2,Math.max(.15,n/1e3)),s=t.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.12,e+i*.85),s.gain.exponentialRampToValueAtTime(1e-4,e+i+.05),s.connect(Xi),In(t,"sine",e,i,220,880,s),In(t,"triangle",e,i,223,890,Ce(t,e,.03,i*.8,.1,s));const r=t.createBiquadFilter();r.type="bandpass",r.Q.value=6,r.frequency.setValueAtTime(600,e),r.frequency.exponentialRampToValueAtTime(3200,e+i),r.connect(Ce(t,e,.25,i*.9,.08,s)),Bn(t,e,i,r)})}function l_(){zn("shoot",40,(n,t)=>{const e=n.createBiquadFilter();e.type="lowpass",e.Q.value=8,e.frequency.setValueAtTime(6e3,t),e.frequency.exponentialRampToValueAtTime(300,t+.18),e.connect(Ce(n,t,.32,.004,.2)),In(n,"sawtooth",t,.2,1800,160,e);const i=Ss(n,"highpass",2500,.7,Ce(n,t,.12,.002,.07));Bn(n,t,.08,i)})}function Z2(){zn("swing",40,(n,t)=>{const e=n.createBiquadFilter();e.type="bandpass",e.Q.value=2.2,e.frequency.setValueAtTime(700,t),e.frequency.exponentialRampToValueAtTime(2600,t+.08),e.frequency.exponentialRampToValueAtTime(900,t+.2),e.connect(Ce(n,t,.4,.05,.17)),Bn(n,t,.24,e)})}function c_(n=!1){zn("hit",45,(t,e)=>{const i=Ss(t,"lowpass",n?2600:3800,.8,Ce(t,e,n?.55:.4,.002,n?.16:.09));Bn(t,e,n?.2:.11,i);const s=Ss(t,"bandpass",n?1300:1900,9,Ce(t,e,.18,.002,.12));Bn(t,e,.14,s);const r=Ce(t,e,n?.6:.35,.003,n?.32:.13);In(t,"sine",e,n?.34:.15,n?150:200,n?42:70,r),n&&In(t,"triangle",e,.25,90,35,Ce(t,e,.25,.004,.24))})}function J2(){zn("guard",45,(n,t)=>{for(const[i,s,r]of[[2210,.1,.22],[3370,.07,.16],[5130,.05,.1]])In(n,"sine",t,r,i,i*.985,Ce(n,t,s,.001,r));const e=Ss(n,"highpass",3e3,.7,Ce(n,t,.2,.001,.035));Bn(n,t,.05,e)})}function u_(){zn("dash",120,(n,t)=>{const e=n.createBiquadFilter();e.type="bandpass",e.Q.value=1.4,e.frequency.setValueAtTime(500,t),e.frequency.exponentialRampToValueAtTime(1500,t+.14),e.connect(Ce(n,t,.08,.04,.12)),Bn(n,t,.17,e)})}function j2(n=1){if(n===0)return;const t=n===2;zn("land",90,(e,i)=>{const s=Ce(e,i,t?.6:.38,.003,t?.36:.18);In(e,"sine",i,t?.4:.2,t?110:150,t?34:55,s);const r=Ss(e,"lowpass",t?700:1e3,.7,Ce(e,i,t?.45:.28,.002,t?.22:.12));if(Bn(e,i,t?.26:.14,r),t){const a=Ss(e,"bandpass",820,7,Ce(e,i+.03,.1,.01,.22));Bn(e,i+.03,.24,a)}})}function h_(){zn("whiff",40,(n,t)=>{const e=n.createBiquadFilter();e.type="bandpass",e.Q.value=3,e.frequency.setValueAtTime(1200,t),e.frequency.exponentialRampToValueAtTime(3200,t+.1),e.connect(Ce(n,t,.2,.03,.09)),Bn(n,t,.13,e)})}function Q2(){zn("ko",300,(n,t)=>{const e=n.createBiquadFilter();e.type="lowpass",e.Q.value=6,e.frequency.setValueAtTime(4e3,t),e.frequency.exponentialRampToValueAtTime(200,t+.7),e.connect(Ce(n,t,.22,.01,.7)),In(n,"sawtooth",t,.7,900,60,e),In(n,"sine",t,.6,120,30,Ce(n,t,.7,.003,.6));const i=Ss(n,"lowpass",1800,.7,Ce(n,t,.6,.002,.35));Bn(n,t,.4,i)})}function tI(){zn("alert",500,(n,t)=>{for(const[e,i]of[[0,1480],[.09,1480]])In(n,"square",t+e,.05,i,i,Ce(n,t+e,.07,.002,.05))})}function d_(){zn("boom",250,(n,t)=>{In(n,"sine",t,.9,95,24,Ce(n,t,.85,.004,.85)),In(n,"triangle",t,.4,180,40,Ce(n,t,.3,.003,.35));const e=n.createBiquadFilter();e.type="lowpass",e.Q.value=.8,e.frequency.setValueAtTime(3200,t),e.frequency.exponentialRampToValueAtTime(180,t+1.1),e.connect(Ce(n,t,.7,.003,1.1)),Bn(n,t,1.15,e)})}function eI(n){zn("result",500,(t,e)=>{const i=n?[523.25,659.25,783.99]:[392,329.63,261.63];i.forEach((s,r)=>{const a=e+r*.14,l=r===i.length-1?.5:.16,c=Ce(t,a,.16,.008,l);In(t,"triangle",a,l,s,s,c),In(t,"sine",a,l,s*2,s*2,Ce(t,a,.04,.008,l*.6))})})}function f_(){zn("click",30,(n,t)=>{const e=Ss(n,"bandpass",2400,4,Ce(n,t,.15,.001,.025));Bn(n,t,.03,e)})}const nI="modulepreload",iI=function(n,t){return new URL(n,t).href},pm={},sI=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(e.map(u=>{if(u=iI(u,i),u in pm)return;pm[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=o.length-1;_>=0;_--){const f=o[_];if(f.href===u&&(!h||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":nI,h||(g.as="script"),g.crossOrigin="",g.href=u,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((_,f)=>{g.addEventListener("load",_),g.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var Hr;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Hr||(Hr={}));class Dc extends Error{constructor(t,e,i){super(t),this.message=t,this.code=e,this.data=i}}const rI=n=>{var t,e;return n!=null&&n.androidBridge?"android":!((e=(t=n==null?void 0:n.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},aI=n=>{const t=n.CapacitorCustomPlatform||null,e=n.Capacitor||{},i=e.Plugins=e.Plugins||{},s=()=>t!==null?t.name:rI(n),r=()=>s()!=="web",a=h=>{const d=c.get(h);return!!(d!=null&&d.platforms.has(s())||o(h))},o=h=>{var d;return(d=e.PluginHeaders)===null||d===void 0?void 0:d.find(p=>p.name===h)},l=h=>n.console.error(h),c=new Map,u=(h,d={})=>{const p=c.get(h);if(p)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),p.proxy;const g=s(),_=o(h);let f;const m=async()=>(!f&&g in d?f=typeof d[g]=="function"?f=await d[g]():f=d[g]:t!==null&&!f&&"web"in d&&(f=typeof d.web=="function"?f=await d.web():f=d.web),f),v=(E,y)=>{var S,I;if(_){const N=_==null?void 0:_.methods.find(B=>y===B.name);if(N)return N.rtype==="promise"?B=>e.nativePromise(h,y.toString(),B):(B,P)=>e.nativeCallback(h,y.toString(),B,P);if(E)return(S=E[y])===null||S===void 0?void 0:S.bind(E)}else{if(E)return(I=E[y])===null||I===void 0?void 0:I.bind(E);throw new Dc(`"${h}" plugin is not implemented on ${g}`,Hr.Unimplemented)}},w=E=>{let y;const S=(...I)=>{const N=m().then(B=>{const P=v(B,E);if(P){const k=P(...I);return y=k==null?void 0:k.remove,k}else throw new Dc(`"${h}.${E}()" is not implemented on ${g}`,Hr.Unimplemented)});return E==="addListener"&&(N.remove=async()=>y()),N};return S.toString=()=>`${E.toString()}() { [capacitor code] }`,Object.defineProperty(S,"name",{value:E,writable:!1,configurable:!1}),S},M=w("addListener"),R=w("removeListener"),A=(E,y)=>{const S=M({eventName:E},y),I=async()=>{const B=await S;R({eventName:E,callbackId:B},y)},N=new Promise(B=>S.then(()=>B({remove:I})));return N.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await I()},N},x=new Proxy({},{get(E,y){switch(y){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?A:M;case"removeListener":return R;default:return w(y)}}});return i[h]=x,c.set(h,{name:h,proxy:x,platforms:new Set([...Object.keys(d),..._?[g]:[]])}),x};return e.convertFileSrc||(e.convertFileSrc=h=>h),e.getPlatform=s,e.handleError=l,e.isNativePlatform=r,e.isPluginAvailable=a,e.registerPlugin=u,e.Exception=Dc,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},oI=n=>n.Capacitor=aI(n),Ju=oI(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),zl=Ju.registerPlugin;class sd{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let i=!1;this.listeners[t]||(this.listeners[t]=[],i=!0),this.listeners[t].push(e);const r=this.windowListeners[t];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(t);const a=async()=>this.removeListener(t,e);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,i){const s=this.listeners[t];if(!s){if(i){let r=this.retainedEventArguments[t];r||(r=[]),r.push(e),this.retainedEventArguments[t]=r}return}s.forEach(r=>r(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:i=>{this.notifyListeners(e,i)}}}unimplemented(t="not implemented"){return new Ju.Exception(t,Hr.Unimplemented)}unavailable(t="not available"){return new Ju.Exception(t,Hr.Unavailable)}async removeListener(t,e){const i=this.listeners[t];if(!i)return;const s=i.indexOf(e);s!==-1&&this.listeners[t].splice(s,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(i=>{this.notifyListeners(t,i)}))}}const mm=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),gm=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class lI extends sd{async getCookies(){const t=document.cookie,e={};return t.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=gm(s).trim(),r=gm(r).trim(),e[s]=r}),e}async setCookie(t){try{const e=mm(t.key),i=mm(t.value),s=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",r=(t.path||"/").replace("path=",""),a=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${e}=${i||""}${s}; path=${r}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}zl("CapacitorCookies",{web:()=>new lI});const cI=async n=>new Promise((t,e)=>{const i=new FileReader;i.onload=()=>{const s=i.result;t(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>e(s),i.readAsDataURL(n)}),uI=(n={})=>{const t=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[t[a]],s),{})},hI=(n,t=!0)=>n?Object.entries(n).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=t?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,dI=(n,t={})=>{const e=Object.assign({method:n.method||"GET",headers:n.headers},t),s=uI(n.headers)["content-type"]||"";if(typeof n.data=="string")e.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(n.data||{}))r.set(a,o);e.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(n.data))r.append(o,n.data[o]);e.body=r;const a=new Headers(e.headers);a.delete("content-type"),e.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(e.body=JSON.stringify(n.data));return e};class fI extends sd{async request(t){const e=dI(t,t.webFetchExtra),i=hI(t.params,t.shouldEncodeUrlParams),s=i?`${t.url}?${i}`:t.url,r=await fetch(s,e),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?t:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await cI(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const u={};return r.headers.forEach((h,d)=>{u[d]=h}),{data:l,headers:u,status:r.status,url:r.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}zl("CapacitorHttp",{web:()=>new fI});var _m;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(_m||(_m={}));var xm;(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(xm||(xm={}));class pI extends sd{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}zl("SystemBars",{web:()=>new pI});var vl;(function(n){n.Heavy="HEAVY",n.Medium="MEDIUM",n.Light="LIGHT"})(vl||(vl={}));var vm;(function(n){n.Success="SUCCESS",n.Warning="WARNING",n.Error="ERROR"})(vm||(vm={}));const mI=zl("Haptics",{web:()=>sI(()=>import("./web-IapVIwJS.js"),[],import.meta.url).then(n=>new n.HapticsWeb)}),gI=["projectile","missile","melee","tower-crash","ground-crash","mutual-crash","timeout"],Gr=["stationary","preEvading","moving","guarding","rushing"],p_=1/60,m_=3e5,_I=3,xI=2,vI=200,MI=1e4,yI=.05,SI=28.8,bI=48,EI=["light","strong","heavy"];function TI(n,t){const e=new URLSearchParams(n);if(e.get("sim")!=="1")return null;const i=(l,c,u,h)=>{const d=e.get(l);if(d===null||d==="")return c;const p=Number(d);return!Number.isInteger(p)||p<u||p>h?`${l}=${d} は ${u}〜${h} の整数で指定してください`:p},s=i("rank",0,0,t),r=i("seed",1,0,4294967295),a=i("battles",10,1,MI),o=[s,r,a].find(l=>typeof l=="string");return o!==void 0?{ok:!1,error:o}:{ok:!0,params:{rank:s,seed:r,battles:a}}}const Nc=n=>n!==null&&n>=vI;function AI(n){return Nc(n.evadeElapsedMs)||Nc(n.jumpElapsedMs)||Nc(n.dashElapsedMs)?"preEvading":n.guarding?"guarding":n.rushing?"rushing":n.speed<xI?"stationary":"moving"}function wI(n,t){return!t&&n<=_I}function RI(n){if(n.result!=="win"&&n.result!=="lose")return!1;const t=n.result==="win"?"player":"rival";return n.finishCause==="projectile"?n.shotsFired[t]>0&&n.shotsFired[t]<=n.volley[t]:n.finishCause==="missile"?n.missilesFired[t]>0&&n.missilesFired[t]<=n.volley[t]:!1}function CI(n,t){return Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z)}function II(n,t){const e=Math.hypot(t.x,t.y,t.z);if(e===0)return Math.hypot(n.x,n.y,n.z);const i=t.x/e,s=t.y/e,r=t.z/e,a=n.x*i+n.y*s+n.z*r;return Math.hypot(n.x-a*i,n.y-a*s,n.z-a*r)}function LI(n,t,e){if(n==="timeout")return"timeout";const i=n==="win"?"rival":n==="lose"?"player":e;return(i&&t[i])??"timeout"}function PI(n,t,e){const i=Math.max(t/2,t+Math.max(0,e));return i>0?n/i:1/0}function DI(n,t){return n&&t>yI}function NI(n){return n>=SI&&n<=bI}function UI(n,t,e){NI(t)&&(n.opportunities+=1,e&&(n.choseShoot+=1))}function FI(n,t){if(n!=="draw")return!1;const e=i=>i==="projectile"||i==="missile";return e(t.player)&&e(t.rival)}const Tn=()=>({player:0,rival:0}),Mm=()=>Object.fromEntries(Gr.map(n=>[n,{fired:0,hit:0}])),ym=()=>Object.fromEntries(Gr.map(n=>[n,{bursts:0,kills:0}])),Sm=n=>Object.fromEntries(Gr.map(t=>[t,{...n[t]}])),bm=n=>Object.fromEntries(Gr.map(t=>[t,{...n[t]}]));class OI{constructor(){Z(this,"shotsFired",Tn());Z(this,"projectileHits",Tn());Z(this,"nearMisses",Tn());Z(this,"missilesFired",Tn());Z(this,"missilesHit",Tn());Z(this,"missilesLost",Tn());Z(this,"meleeSwings",Tn());Z(this,"meleeHits",Tn());Z(this,"evadeActions",Tn());Z(this,"shotsByTargetState",{player:Mm(),rival:Mm()});Z(this,"burstsByTargetState",{player:ym(),rival:ym()});Z(this,"tumbles",Tn());Z(this,"bursts",[]);Z(this,"lastEvadeAt",{});Z(this,"causes",{});Z(this,"firstDestroyed",null);Z(this,"leadErr",{n:0,sum:0,rushingN:0,rushingSum:0});Z(this,"latSpeed",{melee:{n:0,sum:0},shooting:{n:0,sum:0}});Z(this,"firstShooter",null);Z(this,"firstShotRec",{by:null,distW:null,flightSec:null,targetWeaving:null});Z(this,"rivalBandShoot",{opportunities:0,choseShoot:0});Z(this,"fireControlEngagedFlag",!1);Z(this,"lampsUsed",Tn());Z(this,"landings",{light:0,strong:0,heavy:0});Z(this,"overheats",Tn());Z(this,"feints",Tn());Z(this,"baits",Tn());Z(this,"feintKillFlag",!1)}feint(t){this.feints[t]+=1}bait(t){this.baits[t]+=1}feintKill(){this.feintKillFlag=!0}overheat(t){this.overheats[t]+=1}lampUsed(t){this.lampsUsed[t]+=1}landing(t){this.landings[EI[t]]+=1}get hasFirstShot(){return this.firstShotRec.by!==null}firstShotKinematics(t){this.firstShotRec.by===null&&(this.firstShotRec={by:t.by,distW:t.distW,flightSec:PI(t.distW,t.projectileSpeed,t.targetClosingSpeed),targetWeaving:DI(t.targetRushing,t.targetTiltAngle)})}rivalDecision(t,e){UI(this.rivalBandShoot,t,e)}fireControlEngage(){this.fireControlEngagedFlag=!0}shot(t,e){this.shotsFired[t]+=1,this.shotsByTargetState[t][e].fired+=1,this.firstShooter===null&&(this.firstShooter=t)}shotKinematics(t){if(t.lockVel){const i=CI(t.lockVel,t.targetVel);this.leadErr.n+=1,this.leadErr.sum+=i,t.state==="rushing"&&(this.leadErr.rushingN+=1,this.leadErr.rushingSum+=i)}const e=this.latSpeed[t.targetWeapon];e.n+=1,e.sum+=II(t.targetVel,t.shotVel)}projectileEnd(t,e,i,s){i?(this.projectileHits[t]+=1,e&&(this.shotsByTargetState[t][e].hit+=1)):wI(s,i)&&(this.nearMisses[t]+=1)}burstStart(t,e){return this.bursts.push({shooter:t,state:e,killed:!1}),this.burstsByTargetState[t][e].bursts+=1,this.bursts.length-1}burstKill(t,e){const i=this.bursts[e];!i||i.shooter!==t||i.killed||(i.killed=!0,this.burstsByTargetState[t][i.state].kills+=1)}tumble(t){this.tumbles[t]+=1}missileFired(t){this.missilesFired[t]+=1,this.firstShooter===null&&(this.firstShooter=t)}missileEnd(t,e){e?this.missilesHit[t]+=1:this.missilesLost[t]+=1}meleeSwing(t){this.meleeSwings[t]+=1}meleeHit(t){this.meleeHits[t]+=1}evade(t,e){this.evadeActions[t]+=1,this.lastEvadeAt[t]=e}msSinceEvade(t,e){const i=this.lastEvadeAt[t];return i===void 0?null:e-i}destroyed(t,e){this.causes[t]||(this.causes[t]=e,this.firstDestroyed===null&&(this.firstDestroyed=t))}finish(t){const e=s=>({...s}),i={rank:t.rank,seed:t.seed,result:t.result,durationSec:t.durationSec,finishCause:LI(t.result,this.causes,this.firstDestroyed),playerWeapon:t.playerWeapon,rivalWeapon:t.rivalWeapon,rivalName:t.rivalName,volley:e(t.volley),shotsFired:e(this.shotsFired),projectileHits:e(this.projectileHits),nearMisses:e(this.nearMisses),missilesFired:e(this.missilesFired),missilesHit:e(this.missilesHit),missilesLost:e(this.missilesLost),meleeSwings:e(this.meleeSwings),meleeHits:e(this.meleeHits),evadeActions:e(this.evadeActions),shotsByTargetState:{player:Sm(this.shotsByTargetState.player),rival:Sm(this.shotsByTargetState.rival)},burstsByTargetState:{player:bm(this.burstsByTargetState.player),rival:bm(this.burstsByTargetState.rival)},tumbles:e(this.tumbles),leadErr:{...this.leadErr},latSpeed:{melee:{...this.latSpeed.melee},shooting:{...this.latSpeed.shooting}},missedBursts:this.bursts.filter(s=>!s.killed).length,firstShooter:this.firstShooter,firstShot:{...this.firstShotRec},rivalWeaponKind:Xt[t.rivalWeapon].kind,rivalBandShoot:{...this.rivalBandShoot},doubleKill:FI(t.result,this.causes),fireControlEngaged:this.fireControlEngagedFlag,lampsUsed:e(this.lampsUsed),lampsLeft:t.lampsLeft?e(t.lampsLeft):{player:Math.max(0,Wu-this.lampsUsed.player),rival:Math.max(0,Wu-this.lampsUsed.rival)},landings:{...this.landings},overheats:e(this.overheats),feints:e(this.feints),baits:e(this.baits),feintKill:this.feintKillFlag};return{...i,oneBurstKill:RI(i)}}}const BI=(n,t)=>({fired:n,hit:t,rate:n>0?t/n:null}),Xo=(n,t)=>({n,sum:t,mean:n>0?t/n:null}),zI=(n,t)=>({bursts:n,kills:t,rate:n>0?t/n:null});function kI(n){if(n.length===0)return null;const t=[...n].sort((i,s)=>i-s),e=Math.floor(t.length/2);return t.length%2===1?t[e]:(t[e-1]+t[e])/2}function HI(n,t){if(n.length===0)return null;const e=[...n].sort((s,r)=>s-r),i=Math.min(e.length,Math.max(1,Math.ceil(t/100*e.length)));return e[i-1]}function GI(n,t){const e=t.length;if(e===0)return null;const i=f=>t.filter(m=>m.result===f).length,s=f=>t.reduce((m,v)=>m+f(v),0),r=Object.fromEntries(gI.map(f=>[f,0]));for(const f of t)r[f.finishCause]+=1;const a=f=>Object.fromEntries(Gr.map(m=>{const v=s(M=>f(M).reduce((R,A)=>R+A[m].fired,0)),w=s(M=>f(M).reduce((R,A)=>R+A[m].hit,0));return[m,BI(v,w)]})),o=f=>Object.fromEntries(Gr.map(m=>{const v=s(M=>f(M).reduce((R,A)=>R+A[m].bursts,0)),w=s(M=>f(M).reduce((R,A)=>R+A[m].kills,0));return[m,zI(v,w)]})),l=t.filter(f=>f.result!=="timeout").map(f=>f.durationSec),c=i("win"),u=(f,m)=>t.filter(v=>v.firstShot.by===f).map(v=>m(v.firstShot)).filter(v=>v!==null),h=f=>{const m=t.filter(v=>v.rivalWeaponKind===f);return{player:m.filter(v=>v.firstShooter==="player").length,rival:m.filter(v=>v.firstShooter==="rival").length,none:m.filter(v=>v.firstShooter===null).length}},d=s(f=>f.rivalBandShoot.opportunities),p=s(f=>f.rivalBandShoot.choseShoot),g=(f,m)=>({player:s(v=>f(v).player)/m,rival:s(v=>f(v).rival)/m}),_=f=>({retreats:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].retreats)??0}),coolingRoutes:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coolingRoutes)??0}),coverArrivals:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coverArrivals)??0}),flanks:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].flanks)??0})});return{rank:n,battles:e,wins:c,losses:i("lose"),draws:i("draw"),timeouts:i("timeout"),winRate:c/e,avgDurationSec:s(f=>f.durationSec)/e,finishCauses:r,avgShotsFired:{player:s(f=>f.shotsFired.player)/e,rival:s(f=>f.shotsFired.rival)/e},avgNearMisses:{player:s(f=>f.nearMisses.player)/e,rival:s(f=>f.nearMisses.rival)/e},hitRateByTargetState:{player:a(f=>[f.shotsByTargetState.player]),rival:a(f=>[f.shotsByTargetState.rival]),all:a(f=>[f.shotsByTargetState.player,f.shotsByTargetState.rival])},oneBurstKills:t.filter(f=>f.oneBurstKill).length,duelTactics:{player:_("player"),rival:_("rival")},medianDurationSecDecided:kI(l),p90DurationSecDecided:HI(l,90),burstKillRateByTargetState:{player:o(f=>[f.burstsByTargetState.player]),rival:o(f=>[f.burstsByTargetState.rival]),all:o(f=>[f.burstsByTargetState.player,f.burstsByTargetState.rival])},avgTumbles:{player:s(f=>f.tumbles.player)/e,rival:s(f=>f.tumbles.rival)/e},leadErr:{all:Xo(s(f=>f.leadErr.n),s(f=>f.leadErr.sum)),rushing:Xo(s(f=>f.leadErr.rushingN),s(f=>f.leadErr.rushingSum))},latSpeed:{melee:Xo(s(f=>f.latSpeed.melee.n),s(f=>f.latSpeed.melee.sum)),shooting:Xo(s(f=>f.latSpeed.shooting.n),s(f=>f.latSpeed.shooting.sum))},missedBursts:s(f=>f.missedBursts),avgMissedBursts:s(f=>f.missedBursts)/e,firstShooter:{player:t.filter(f=>f.firstShooter==="player").length,rival:t.filter(f=>f.firstShooter==="rival").length,none:t.filter(f=>f.firstShooter===null).length},firstShotDistW:{player:u("player",f=>f.distW),rival:u("rival",f=>f.distW)},firstShotFlightSec:{player:u("player",f=>f.flightSec),rival:u("rival",f=>f.flightSec)},firstShotTargetWeaving:{player:t.filter(f=>f.firstShot.by==="player"&&f.firstShot.targetWeaving===!0).length,rival:t.filter(f=>f.firstShot.by==="rival"&&f.firstShot.targetWeaving===!0).length},firstShooterByRivalKind:{ranged:h("ranged"),melee:h("melee")},rivalBandShoot:{opportunities:d,choseShoot:p,rate:d>0?p/d:null},doubleKills:t.filter(f=>f.doubleKill).length,fireControlEngagedBattles:t.filter(f=>f.fireControlEngaged).length,lampsUsed:g(f=>f.lampsUsed,1),avgLampsUsed:g(f=>f.lampsUsed,e),lampsLeft:g(f=>f.lampsLeft,1),avgLampsLeft:g(f=>f.lampsLeft,e),overheats:g(f=>f.overheats??{player:0,rival:0},1),avgOverheats:g(f=>f.overheats??{player:0,rival:0},e),battlesWithOverheat:t.filter(f=>{var m,v;return(((m=f.overheats)==null?void 0:m.player)??0)+(((v=f.overheats)==null?void 0:v.rival)??0)>0}).length,landings:{light:s(f=>{var m;return((m=f.landings)==null?void 0:m.light)??0}),strong:s(f=>{var m;return((m=f.landings)==null?void 0:m.strong)??0}),heavy:s(f=>{var m;return((m=f.landings)==null?void 0:m.heavy)??0})},battlesWithStrongLanding:t.filter(f=>{var m,v;return(((m=f.landings)==null?void 0:m.strong)??0)+(((v=f.landings)==null?void 0:v.heavy)??0)>0}).length,feints:g(f=>f.feints??{player:0,rival:0},1),avgFeints:g(f=>f.feints??{player:0,rival:0},e),baits:g(f=>f.baits??{player:0,rival:0},1),avgBaits:g(f=>f.baits??{player:0,rival:0},e),feintKills:t.filter(f=>f.feintKill===!0).length}}function VI(n){return[...new Set(n.map(e=>e.rank))].sort((e,i)=>e-i).map(e=>GI(e,n.filter(i=>i.rank===e)))}class WI{constructor(){Z(this,"group",new Re);Z(this,"weaponTip",new he);Z(this,"fallen",!1)}get isFallen(){return this.fallen}setExpression(){}setFlash(){}setBank(){}setLean(){}setThruster(){}triggerSwing(){}setFallen(t){this.fallen=t}setCelebrate(){}setLocomotion(){}update(){}}class XI extends R0{add(...t){return this}remove(...t){return this}}function $I(){return{shadowMap:{enabled:!1,type:Sa},setPixelRatio(){},setSize(){},render(){}}}const qI=.35,KI=2;function Em(n,t){return t||n<=0}function g_(){return{active:!1,used:0}}function YI(n,t,e=KI){return n.active?t?n:{active:!1,used:n.used}:t&&n.used<e?{active:!0,used:n.used+1}:n}function ZI(n){return n.realNow<n.hitstopUntil||n.realNow<n.gambitStopUntil?0:n.realNow<n.koSlowUntil?n.koSlowRate:n.decisiveSlow?qI:1}const Tm=1800;function JI(n){return n>=1&&n<=20?String.fromCharCode(9312+n-1):`${n}.`}function jI(n,t){return`${JI(t)} ${bR(n)}`}function QI(n,t,e,i,s={x:0,y:0,visible:!1}){return s.x=Am((n.x+1)/2*t,i.x,t-i.x),s.y=Am((1-n.y)/2*e,i.y,e-i.y),s.visible=n.z<1,s}function Am(n,t,e){return e<t?(t+e)/2:Math.max(t,Math.min(e,n))}function tL(n,t,e){return Math.max(0,Math.min(1,(n-t)/Math.max(1,e-t)))}function eL(n){const t=Math.max(0,Math.min(1,n));return{width:.03+.12*t*t,opacity:.18+.72*t}}function nL(n,t,e,i,s){const r=Xt[n];return r.kind!=="ranged"?null:n==="missile"?{x:e.x,y:e.y,z:e.z}:Cg(t,e,Pg(i,s),r.projectileSpeed)}const ju=TI(location.search,Bs.length-1),De=ju!==null;let wm=0;function __(n){if(De)return;const t=performance.now();if(!(t<wm)){wm=t+300;try{mI.impact({style:n?vl.Heavy:vl.Medium}).catch(()=>{})}catch{}}}const x_="pocket-partner-save-v1",iL=["totalExp","level","training","trainingPool","energy","lastEnergyAt","bond"],v_=10;function sl(n){const t=Fh(null);return{config:t,coins:100,noLevelMigrated:!0,owned:[],wins:0,streak:0,bestStreak:0,lastVisit:n,lastReview:null,battleHistory:[],gambits:zu(),gambitOff:[],rangeBand:Tg(t.weapon)}}function sL(){const n=Date.now(),t=localStorage.getItem(x_);if(!t)return sl(n);try{const e=JSON.parse(t),i={...sl(n),...e,config:Fh(e.config)};for(const r of iL)delete i[r];let s=e;return e.noLevelMigrated!==!0&&(s=dR(e,i.config.weapon),i.noLevelMigrated=!0),i.lastReview=yA(e.lastReview),i.battleHistory=Array.isArray(e.battleHistory)?e.battleHistory.slice(-v_):[],i.gambits=BA(s.gambits),i.gambitOff=ER(e.gambitOff,i.gambits),i.rangeBand=kA(s.rangeBand,i.config.weapon),i.coins+=QT(n-i.lastVisit).coins,i.lastVisit=n,i}catch{return sl(n)}}const ae=De?sl(Date.now()):sL();function M_(){De||(ae.lastVisit=Date.now(),localStorage.setItem(x_,JSON.stringify(ae)))}function mn(n){const t=document.getElementById(n);if(!t)throw new Error(`要素 #${n} がありません`);return t}const y_=()=>zs(ae.wins);function rd(n){document.body.dataset.phase=n}const Ir=Oh;function rl(n,t){return iT(n.landTier,n.landAt,t)}const rL=600;let me=null,ft=null,ad=null;const S_=n=>n.destroyed?0:1,Ie=n=>n.isPlayer?"player":"rival";function ks(n,t,e){n.dashUntil=t+e,n.dashStartAt=t,n.dashFromRush=!1}const La=1,aL=2.4,Qu=Math.round((La-.62)*Ir),fa=n=>n.range+26+Qu,gs=La/2,kl=Hu,oL=3,od=1.6,zi=1.5*1.4*od,th=1.6*1.5*od,$o=1.4*od,lL=2.6,cL=55,Le=1.35,b_=850,uL=2,qo=.35,hL=6,Rm=.6,dL=28,fL=new L,pL=.12,mL=.0025,Cm=600,ld=3.4*zi,Ws=n=>We.clamp(n*2.1,3.2,6.4)*th,Mi=n=>Xt[n.cfg.weapon].move*n.perf.move,gL=2.5,cd=3,_L=10;let Ht=null,ue=!1,ye=0,ud=!1,Lr=null,Pr=null,ve=0,hd=0,Im=0,dd=0;const Uc=900,xL=.3;let al=g_(),pa=1;const fd=1200,eh=fd+400;let $i=!1,E_=0,qn=0,ro=0;const vL=150,Ml=mn("arena"),Zs=De?$I():new T1({canvas:Ml,antialias:!0,powerPreference:"high-performance"}),T_=[1.5,1.25,1];let Fc=0;const A_=n=>Math.min(window.devicePixelRatio,T_[n]),ML=!De&&!navigator.webdriver;Zs.setPixelRatio(A_(0));Zs.setSize(640,360,!1);const Hs=De?null:QR(Rn,Zs.capabilities.getMaxAnisotropy()),fn=Hs?Hs.scene:new XI,lt=De?null:new mC(fn,Zs,"./",()=>ye),ge=new wn(50,640/360,.3,1400),ni=new L(-55,0,Rr.z);let Pa=0;const Ge=new L(ni.x+4,1.4,ni.z+5),on=new L(ni.x,1.5,ni.z);ge.position.copy(Ge);ge.lookAt(on);let Ks="immersive",Sn=kg(0);const je={meYaw:0,mePitch:0,foeYaw:0,foePitch:0};let ma=0,Ko=Qi.fovBase,ga=0,_a=0,yr="",Sr=null,Lm=0,Pm=0,nh=0;const la=new L;function pd(n){Sn=RR(Sn,n,ve)}function w_(){if(!Ht)return;const[n,t]=Ht,e=Ca(_i(n.pos),_i(t.pos)),i=Ca(_i(t.pos),_i(n.pos));je.meYaw=e.yaw,je.mePitch=e.pitch,je.foeYaw=i.yaw,je.foePitch=i.pitch,ma=Ai(n,t),ga=0,_a=0}const md=mn("fx-layer"),ih=mn("ko-hud"),Oc=1800;let Zi=0,Fs=null;function yL(n,t){return n.isPlayer?`ルール${t}`:"相手のルール"}function yl(n,t,e){if(De||ve<Zi)return;const i=document.createElement("div");i.className=`react-callout ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=t;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${n.cfg.name}：${e}`;const a=document.createElement("span");a.className="rc-tag",a.textContent=qa[n.cfg.personality].label,r.appendChild(a),i.append(s,r),gd(i)}function gd(n){ve<Zi||(Zi=ve+Oc,n.style.animationDuration=`${Oc}ms`,Fs==null||Fs.remove(),md.appendChild(n),Fs=n,window.setTimeout(()=>{n.remove(),Fs===n&&(Fs=null)},Oc))}let Js=[],js=[];const SL=to(3461207),R_=3531007,_d=16751164,Ka=n=>n.isPlayer?R_:_d,Ya=14207928;function Me(n,t,e,i,s,r,a=!1,o){lt&&(a?lt.puffs(n,t,Math.max(1,Math.round(e*.6)),i,s*1.5,Math.max(.25,-r),1.1,.45):lt.sparks(n,t,e,i*1.5,s*1.2,r+5))}function Dm(n,t,e,i,s,r){lt==null||lt.puffJet(n,t,e,i,s,r,Ya)}function Ti(n,t,e,i,s,r,a,o){return lt?lt.flipbook(n,t,e,i,s,r,a,(o==null?void 0:o.opacity)??1,(o==null?void 0:o.riseSpeed)??0):!1}let Hl=[];const pr=new L;function bL(n){n.brokenUp=!0,n.doll.group.visible=!1,n.flame&&(n.flame.group.visible=!1),n.guardMesh&&(n.guardMesh.visible=!1),bs(n);const t=n.pos.clone();t.y+=1.2,lt&&(lt.flash(t,240,2,17,16773584,1),lt.flipbook("explosion",t,1500,6.5,12,16777215,0)||lt.flash(t,700,1.5,9,16742954,.9),lt.flash(t,620,1.5,24,16767392,.85,.05),lt.shock(n.pos.x,n.pos.z,900,3,30,16763274,.45),lt.debris(t,14,n.vx*.3,n.vy*.3,n.vz*.3),lt.sparks(t,16765562,36,13,900,9),lt.puffs(t,1841689,8,3.2,2400,1.2,3.4,.7)),Hl.push({f:n,nextSparkAt:ye,landed:!1}),qn=Math.max(qn,.5),ro=ve,d_()}function C_(n,t){let e=0;for(const i of n)t(i)&&(n[e++]=i);n.length=e}function EL(n){for(const t of Hl)!t.landed&&t.f.altitude<=0&&(t.landed=!0,pr.set(t.f.pos.x,.3,t.f.pos.z),Me(pr,16751164,14,3.2,520,6),Me(pr,2762276,6,1.6,1400,-.8,!0),lt==null||lt.shock(t.f.pos.x,t.f.pos.z,520,1.5,9,16756848,.4)),n>=t.nextSparkAt&&(t.nextSparkAt=n+(t.landed?240:50),pr.set(t.f.pos.x,t.f.pos.y+.3,t.f.pos.z),Me(pr,16752704,t.landed?1:2,.8,420,-1.5),t.landed||Me(pr,2762276,1,.4,900,-1,!0))}const Ji=(n,t)=>Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z),Ai=(n,t)=>Math.hypot(n.pos.x-t.pos.x,n.altitude-t.altitude,n.pos.z-t.pos.z),TL=(n,t)=>Ai(n,t)*Ir,Za=(n,t,e)=>$T(Ji(n,t)*Ir,e,n.altitude,t.altitude);function _s(n,t,e=new L){return e.set(t.pos.x-n.pos.x,0,t.pos.z-n.pos.z),e.lengthSq()<1e-4?e.set(1,0,0):e.normalize()}function oe(n,t){var s;if(De)return;const e=document.createElement("li");e.innerHTML=n,t&&(e.className=t);const i=mn("battle-log");for(i.prepend(e);i.children.length>40;)(s=i.lastChild)==null||s.remove()}const Sl=n=>n.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);function Gl(){if(De)return;if(Tl.length=0,!Ht){Gc.replaceChildren();return}Gc.innerHTML=Ht.map(t=>{const e=Array.from({length:Bg},(i,s)=>`<i${s<t.lamp.lamps?' class="on"':""}></i>`).join("");return`<div class="unit ${t.isPlayer?"me":"foe"}${t.destroyed?" lost":""}"><div class="u-name"><span>${Sl(t.cfg.name)}</span><b class="${t.destroyed?"down":"alive"}">${t.destroyed?"撃破":"健在"}</b></div><div class="u-row"><span class="lamps" role="img" aria-label="灯 残り${t.lamp.lamps}">${e}</span><span class="heat" data-side="${Ie(t)}" role="img"><span class="heat-bar"><i></i></span><span class="heat-val"></span></span></div></div>`}).join("");const n=Gc.querySelectorAll(".heat");for(let t=0;t<Ht.length;t++){const e=n[t],i=e.querySelector("i"),s=e.querySelector(".heat-val"),r={fighter:Ht[t],gauge:e,bar:i,value:s,heat:-1,hot:!1,overheated:!1};Tl.push(r),Q_(r)}}const Bc=new L,Nm=new L;function ms(n,t,e){if(!lt)return;const i=Math.max(1.4,e*.3);Bc.set(n.pos.x,n.pos.y+1.2,n.pos.z),Nm.copy(Bc).addScaledVector(t,-i),lt.streak(Bc,Nm,1.5,Ka(n),260,.3)}function Ja(n,t){n.destroyed||(n.destroyed=!0,ft==null||ft.destroyed(Ie(n),t),n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),c_(!0),__(!0),ve>=Im&&(hd=ve+110,Im=ve+450),qn=Math.max(qn,.32),ro=ve,Gl())}function ji(n,t){return n.brokenUp||t<n.tumbleUntil||n.overheated}function xd(n,t,e,i){if(!ue||t.destroyed)return!1;const s=t.pos.clone();s.y=t.altitude+Le;const r=_s(n,t),a=2.8*uL;t.vx+=r.x*a,t.vz+=r.z*a,t.vy=Math.max(t.vy,2.4),lt==null||lt.flash(s,150,1.2,7,16777215,.95),Ti("impact",s,340,1.8,3.6,16769200),Me(s,6285567,12,2.6,480,6),Me(s,16757575,12,3.4,520,5);const o=uA(n.lastFeintCutAt,ye);if(o&&(ft==null||ft.feintKill()),me){const l=t.lastDecision;me.hits.push({tMs:Math.round(ye),attacker:Ie(n),missedReaction:!!l&&l.trigger!==null&&!l.reacted&&ye-l.atMs<=rL,...o?{feintKill:!0}:{}})}return e(`${t.cfg.name} に命中 → <span class="dmg">撃破</span>`),Ja(t,i),!0}function I_(n,t){n.nextActAt=Math.max(n.nextActAt,t)+sp(n.cfg.weapon)+vp(n.cfg.weapon,n.volley),n.attackReadyAt=n.nextActAt,n.lampBusyUntil=t+sp(n.cfg.weapon)+vp(n.cfg.weapon,n.volley)}const AL=1.75;function bl(n,t){return _R(n.pendingAttack!==null,n.lampBusyUntil,t)}function wL(n,t){if(n.destroyed||!vR(n.lamp,bl(n,t),t))return;Gl();const e=new L(n.pos.x,n.altitude+AL,n.pos.z);Me(e,16771496,5,1,380,-.4),lt==null||lt.flash(e,420,2.6,.6,16767370,.7,.07)}function L_(n,t,e,i,s){var u,h;const r=ye;if(!xR(n.lamp,bl(n,r),r))return!1;const a=MR({center:Ys(n),shotFrom:e,shotVel:i,vel:{x:n.vx,z:n.vz},altitude:n.altitude,bodyR:gs}),o=new L(n.pos.x,n.altitude+Le,n.pos.z),l=Math.hypot(a.x-n.pos.x,a.z-n.pos.z);n.pos.x=a.x,n.pos.z=a.z,[n.vx,n.vz]=Lg(n.vx,n.vz,a.dirX,a.dirZ,mR);const c=Ys(n);for(const d of Js)d.target===n&&(d.tgtPrev=c);return ft==null||ft.lampUsed(Ie(n)),Me(o,16771496,10,2.2,420,2),lt==null||lt.flash(o,360,.8,4.2,16767370,.85,.07),ms(n,new L(a.dirX,0,a.dirZ),l/.3),yl(n,`🏮 ${t.cfg.name}：${s}`,`灯を払って回避（残り${n.lamp.lamps}）`),(h=(u=n.doll).triggerEvade)==null||h.call(u,a.dirX,a.dirZ,r),u_(),oe(`🏮 ${n.cfg.name} は灯を払って ${t.cfg.name} の${s}をかわした（灯 残り${n.lamp.lamps}）`,"lamp"),Gl(),rh(n,"lamp",r),!0}function P_(n,t,e){if(n.doll.triggerSwing(e),!lt)return;const i=_s(n,t);lt.slash(new L(n.pos.x+i.x*.3,n.pos.y+1.35,n.pos.z+i.z*.3),n.facing,n.isPlayer?12580095:16767408,240)}function sh(n,t,e,i,s,r=null){var d;const a=Xt[n.cfg.weapon];I_(n,e),((d=n.engage)==null?void 0:d.kind)==="shoot"&&(n.engage=null);const o=s?"空中から":"",l=a.kind==="melee"?`${o}${a.label}の一撃`:`${o}${a.label}の射撃`,c=t.guarding&&!ji(t,e),u=p=>oe(`${n.cfg.name} の${l} → ${p} ${i}`),h=ft&&a.kind==="ranged"?ft.burstStart(Ie(n),sx(t,e)):void 0;n.cfg.weapon==="missile"?CL(n,t,i,h):a.kind==="ranged"?(D_(n,t,0,c,i,s,r,h),n.burst=n.volley>1?{foe:t,next:1,nextAt:e+a.volleyIntervalMs,guard:c,reasonHtml:i,airborne:s,lockVel:r,simBurst:h}:null):(Z2(),P_(n,t,e),ft==null||ft.meleeSwing(Ie(n)),xd(n,t,u,"melee")&&(ft==null||ft.meleeHit(Ie(n)))),t.guarding=!1,t.evading=!1}const Ys=n=>({x:n.pos.x,y:n.altitude+Le,z:n.pos.z});function D_(n,t,e,i,s,r,a,o){var w,M;const l=Xt[n.cfg.weapon];l_(),n.isPlayer&&pd("playerFire"),(M=(w=n.doll).notifyFire)==null||M.call(w,n.volley>1?.6:1);const c=new L;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(c):c.set(n.pos.x,n.altitude+Le,n.pos.z);const u=Ys(t),h=Pg(a,{x:t.vx,y:t.vy,z:t.vz}),d=Cg(c,u,h,l.projectileSpeed),p=l.aim+n.perf.aim-JA(e,n.skill),g=Tw(c,d,l.projectileSpeed,Sw(p),Math.random),_=n.isPlayer?10482175:16761466;Ti("muzzle",c,170,.9,1.8,_),lt==null||lt.flash(c,110,.8,2.6,_,.9);const f=n.volley>1?`（${e+1}/${n.volley}発目）`:"",m=`${r?"空中から":""}${l.label}の射撃${f}`,v=ft?sx(t,ye):void 0;ft&&v&&(rx(n,t,ye),ft.shot(Ie(n),v),ft.shotKinematics({lockVel:a,targetVel:{x:t.vx,y:t.vy,z:t.vz},shotVel:g,state:v,targetWeapon:Xt[t.cfg.weapon].kind==="melee"?"melee":"shooting"})),Js.push({pos:c,color:_,vel:g,traveled:0,owner:n,target:t,tgtPrev:u,guard:i,nearest:1/0,resolved:!1,label:m,reasonHtml:s,simState:v,simBurst:o})}function RL(n,t){const e=n.burst;if(!e)return;if(!ue||n.destroyed||ji(n,t)){n.burst=null;return}const i=Xt[n.cfg.weapon].volleyIntervalMs;for(;n.burst&&t>=e.nextAt;)D_(n,e.foe,e.next,e.guard,e.reasonHtml,e.airborne,e.lockVel,e.simBurst),e.next+=1,e.nextAt+=i,e.next>=n.volley&&(n.burst=null)}function CL(n,t,e,i){var a,o;l_(),(o=(a=n.doll).notifyFire)==null||o.call(a,1.3);const s=new L;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(s):s.set(n.pos.x,n.altitude+Le,n.pos.z);const r={x:t.pos.x,y:t.altitude+Le,z:t.pos.z};Ti("muzzle",s,280,1.8,3.2,Ka(n)),lt==null||lt.flash(s,160,1,4,Ka(n),.9),rx(n,t,ye);for(const l of aw(n.volley))ft==null||ft.missileFired(Ie(n)),js.push({state:ow({x:s.x,y:s.y,z:s.z},r,l.yaw,l.pitch),owner:n,target:t,nextSmokeAt:ye,lostLogged:!1,reasonHtml:e,simBurst:i});oe(`🚀 ${n.cfg.name} はミサイル${n.volley}発を一斉発射！ ${e}`),n.isPlayer&&pd("playerFire")}function IL(n){Ti("impact",n,420,1.8,3.8,16757575),lt==null||lt.flash(n,170,1,5.5,16769712,.85),Me(n,16757575,8,3.2,360,6),Me(n,10133158,4,1.2,600,-.8,!0)}const LL=new L;function PL(n,t){C_(js,e=>{const i=e.target,s={x:i.pos.x,y:i.altitude+Le,z:i.pos.z},r=e.state.pos;e.state=uw(e.state,s,t);const a=e.state.pos;!e.state.locked&&!e.lostLogged&&(e.lostLogged=!0,ue&&!i.destroyed&&oe(`${i.cfg.name} はミサイルを振り切った`));let o=yp(r,a,s,e.state.ageMs);if(o==="hit"&&ue&&!i.destroyed&&L_(i,e.owner,r,e.state.vel,"ミサイル")&&(o=yp(r,a,Ys(i),e.state.ageMs)),o){const l=new L(a.x,Math.max(.2,a.y),a.z);return IL(l),o==="hit"?xd(e.owner,i,u=>oe(`${e.owner.cfg.name} のミサイル → ${u} ${e.reasonHtml}`),"missile")&&(ft==null||ft.missileEnd(Ie(e.owner),!0),e.simBurst!==void 0&&(ft==null||ft.burstKill(Ie(e.owner),e.simBurst))):(ft==null||ft.missileEnd(Ie(e.owner),!1),o==="tower"&&ue&&oe(`${e.owner.cfg.name} のミサイルは塔に当たって爆発した`)),!1}return lt&&n>=e.nextSmokeAt&&(e.nextSmokeAt=n+cL,lt.puffs(LL.set(a.x,a.y,a.z),12106948,1,.25,620,.5,.75,.4)),!0})}function br(){!De&&SL()<.55&&u_()}function DL(n,t,e){const i=Xt[t.cfg.weapon].kind,s=js.some(a=>a.owner===t&&a.target===n&&a.state.locked),r=t.pendingAttack!==null&&t.windupUntil>e||s;return{hpRatio:S_(t),weaponKind:i,windingUp:r,windupKind:r?i:null,dashingToward:t.dashUntil>e&&t.rushUntil<=e&&t.vel.dot(_s(t,n))>1,airborne:Xa(t.altitude),guarding:t.guarding,tumbling:ji(t,e),overheated:t.overheated}}const NL=750,UL=2400,Um=.85;function N_(n,t,e){return ai(t.pos.x,t.altitude+Le,t.pos.z,n.pos.x,e+Le,n.pos.z,0)}function U_(n,t,e){const i=e===0?N_(n,t,e):null;return i&&Math.hypot(n.vx,n.vz)<=2?{point:{x:n.pos.x,z:n.pos.z},via:null,tower:i}:GR(n.pos,{x:t.pos.x,y:t.altitude+Le,z:t.pos.z},e+Le,gs)}function FL(n,t,e){const i=t.pendingAttack;if(!i||e>=t.windupUntil||Xt[t.cfg.weapon].kind!=="ranged"||i.start===n.seenWindupAt||(n.seenWindupAt=i.start,n.duelCover||n.engage&&e<n.engage.until||e<n.explicitActionUntil))return null;const s=n.heatCooling?0:n.altitude,r=U_(n,t,s),a=zs(ae.wins).index;return r&&Math.random()<kR(n.cfg.personality,a)?r:null}function F_(n,t,e,i,s,r){n.lastDecision={trigger:s,reacted:s!==null,atMs:e},me==null||me.decisions.push({tMs:Math.round(e),actor:Ie(n),action:i,trigger:s,reacted:s!==null,reactionLine:r}),!n.isPlayer&&Xt[n.cfg.weapon].kind==="ranged"&&(ft==null||ft.rivalDecision(Ai(n,t),!1))}function OL(n,t,e,i,s,r){n.duelCover={route:e,cooling:i,holdAltitude:n.altitude,arriveBy:r+UL,waitUntil:null},n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.jumpUntil=0,n.jumpAttackPending=!1,s&&n.duelTactics.retreats++,i&&n.duelTactics.coolingRoutes++;const a=s?"射撃の構え":"飛行熱が上昇",o=i?"遮蔽へ移動し冷却":"遮蔽へ退避";F_(n,t,r,"cover",s?"windup_ranged":null,o),oe(`${n.cfg.name}：${a} → ${o}`,"reaction"),yl(n,s?`${t.cfg.name}：${a}`:a,o)}function BL(n,t,e){const i=n.duelCover;if(!i)return;const{route:s}=i;s.via&&Math.hypot(s.via.x-n.pos.x,s.via.z-n.pos.z)<=Um&&(i.route={...s,via:null});const r=i.route.via??s.point,a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=!i.route.via&&l<=Um&&N_(n,t,n.altitude)!==null,u=Math.hypot(n.vx,n.vz)<=2;if(i.waitUntil===null&&c&&u&&(i.waitUntil=e+NL,n.duelTactics.coverArrivals++),i.waitUntil===null?e>=i.arriveBy:e>=i.waitUntil&&(!i.cooling||!n.heatCooling||!c)){n.duelCover=null;return}if(i.waitUntil!==null||l<1e-6){n.vel.set(0,0,0);return}const h=ps(n.altitude),d=Math.sqrt(2*il(n.altitude)*l)*.8,p=Math.min(Ws(l)*Mi(n),d/h,l*cd/h);n.vel.set(a/l*p,0,o/l*p)}function Fm(n,t,e,i){var W;const s=Xt[n.cfg.weapon],r=e>=n.nextActAt&&n.pendingAttack===null;n.nextActAt=Math.max(n.nextActAt,e+N1(n.cfg.weapon));const a=TL(n,t),o=DL(n,t,e),l=S_(n),c=r?FA(n.gambits,{snap:o,distance:Ai(n,t),selfPos:{x:n.pos.x,z:n.pos.z},foePos:{x:t.pos.x,z:t.pos.z},selfAlt:n.altitude+Le,foeAlt:t.altitude+Le},n.gambitLastFired,e):null,u=c?n.gambitNo[c.rule.id]??n.gambits.indexOf(c.rule)+1:0;n.fireIntent=!c||c.action==="shoot",c&&(n.explicitActionUntil=n.nextActAt,n.duelCover=null,n.duelFlanking=!1,n.gambitLastFired[c.rule.id]=e,GP(n,c.rule,u));const h=c?Sg(c.rule):null;if(n.engage&&e>=n.engage.until&&(n.engage=null),c&&n.engage&&n.engage.kind!=="shoot"&&(n.engage=null),c&&c.action==="shoot"&&h!==null&&(n.engage={kind:"shoot",range:h,until:e+bc}),!c&&!n.engage){if(n.duelCover)return;const O=n.heatCooling?i??U_(n,t,0):null,X=i??O;if(X){OL(n,t,X,O!==null,i!==null,e);return}const at=t.guarding&&Ai(n,t)<=so(n.cfg.weapon,n.fireBand,null)?VR(n.pos,t.pos,t.facing,n.strafeDir):0;if(at){n.duelFlanking||(n.duelTactics.flanks++,F_(n,t,e,"strafe","foe_guard","側面へ回り込む"),oe(`${n.cfg.name} はガードの側面へ回り込む`,"reaction"),yl(n,`${t.cfg.name}：ガード`,"側面へ回り込む")),n.duelFlanking=!0,n.strafeDir=at,n.guarding=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.manHold=Vu(n.cfg.weapon,n.rangeBand,null).hold;return}}const d=!c&&n.duelFlanking&&t.guarding;n.duelFlanking=!1;const p=((W=n.engage)==null?void 0:W.kind)==="shoot"?n.engage.range:null,g=vA({distance:a,selfHpRatio:l,weapon:n.cfg.weapon,personality:n.cfg.personality,foe:o,rangeBand:n.rangeBand,engageRange:p,skillScale:n.skill},Math.random(),Math.random(),c?{gambit:c}:void 0),_=a/Ir,f=YA(g,{weapon:n.cfg.weapon,distWorld:_,band:n.fireBand,engageRange:p}),m=e<n.rushUntil;n.rushUntil=0;const v=XA(n.cfg.weapon,{inEnvelope:WA(n.cfg.weapon,_,n.fireBand,p),losClear:ai(n.pos.x,n.altitude+Le,n.pos.z,t.pos.x,t.altitude+Le,t.pos.z,kl)===null,cooldownReady:r}),w=qA(f.decision,{weapon:n.cfg.weapon,fireReady:v,nowMs:e,counterUntil:n.counterUntil});n.counterUntil=w.counterUntil;const M=d&&(v||s.kind==="melee"&&Za(n,t,fa(s))),R=M?void 0:w.moveAlong,A=M?{action:"shoot",reacted:!1,trigger:null,reason:"ガードの側面を取った",reasonParts:{}}:w.decision;ft&&!n.isPlayer&&s.kind==="ranged"&&ft.rivalDecision(_,A.action==="shoot"),(A.action==="evade"||R==="evade")&&(ft==null||ft.evade(Ie(n),e));const{action:x,reason:E}=A;x==="evade"||R==="evade"?rh(n,"evade",e):x==="guard"&&rh(n,"guard",e),x!=="guard"&&(n.guarding=!1),(x==="guard"||A.gambitLabel!==void 0&&x!=="evade"&&x!=="shoot")&&(n.evadeWin=null),n.lastDecision={trigger:A.trigger,reacted:A.reacted,atMs:e},me==null||me.decisions.push({tMs:Math.round(e),actor:Ie(n),trigger:A.trigger,reacted:A.reacted,action:x,...A.reasonParts.reaction?{reactionLine:A.reasonParts.reaction}:{},...A.gambitLabel?{gambitLabel:A.gambitLabel}:{}});const y=`<span class="reason">― ${E}</span>`,S=_s(n,t),I=c&&(x==="strafe"||x==="evade")?c.rule.side:void 0;I&&(n.strafeDir=I==="right"?1:-1,n.manFlipAt=e+td(Math.random()));const N=()=>new L(-S.z,0,S.x).multiplyScalar(n.strafeDir),B=A.gambitLabel??null,P=!B&&A.reacted?A.trigger:null;P&&A.reasonParts.reaction&&yl(n,`⚔ ${t.cfg.name}：${cp[P]}`,A.reasonParts.reaction);const k=O=>B?oe(`<span class="trig">⚙ ${yL(n,u)}「${Sl(B)}」発動 →</span> ${O}`,"gambit"):P?oe(`<span class="trig">${t.cfg.name}：${cp[P]} →</span> ${O}`,"reaction"):oe(O),q=Ji(n,t);x!=="guard"&&x!=="shoot"&&(n.retreatUntil=0);const z=Mi(n),et=Vu(n.cfg.weapon,n.rangeBand,p);if(n.manHold=et.hold,x==="approach"&&f.rush)n.rushUntil=n.nextActAt+150,n.dashUntil=n.rushUntil,n.dashFromRush=!0,n.dashStop=vr(n.cfg.weapon,n.rangeBand,p,q),n.manHold=n.dashStop,n.vel.copy(S).multiplyScalar(Fu()*z),m||(ms(n,S,Fu()*z),br(),k(`${n.cfg.name} はブーストで一気に詰める ${y}`));else if(x==="approach"){const O=Ws(q)*z;n.vel.copy(S).multiplyScalar(O),ks(n,e,260),n.dashStop=h??vr(n.cfg.weapon,n.rangeBand,p,q),n.manHold=n.dashStop,ms(n,S,O),br(),k(`${n.cfg.name} はダッシュで近づいた ${y}`)}else if(x==="strafe"){!I&&Math.random()<.3&&(n.strafeDir=n.strafeDir*-1);const O=h===null?.8:We.clamp((q-h)*1.6,-3.1,3.1);n.vel.copy(N().multiplyScalar(3.1*$o*z).addScaledVector(S,O*$o*z)),ks(n,e,200),n.dashStop=h??vr(n.cfg.weapon,n.rangeBand,p),h!==null&&(n.manHold=h),br(),k(`${n.cfg.name} は横に回り込んだ ${y}`)}else if(x==="jump"){if(n.jumpUntil=e+b_,n.vel.addScaledVector(S,(s.kind==="melee"?3.1:1.1)*th*z),n.jumpAttackPending=!0,ks(n,e,200),n.dashStop=vr(n.cfg.weapon,n.rangeBand,p),n.altitude<.3){const O=n.pos.clone();O.y=.12,Me(O,15261394,6,1.2,380,-.6,!0)}k(`${n.cfg.name} は高く跳んだ！ ${y}`)}else if(x==="retreat")n.manHold=h??et.far,h!==null&&q>=h?n.vel.copy(N().multiplyScalar(.9*zi*z)):(n.vel.copy(S).multiplyScalar(-3.4*zi*z).addScaledVector(N(),.9*zi*z),h!==null&&(n.retreatTo=h,n.retreatUntil=e+Cm)),k(`${n.cfg.name} は後方へステップした ${y}`);else if(x==="cover"){const O=h??qT,X=YT(n.pos,t.pos,O);X?(n.engage={kind:"cover",range:O,until:e+bc,point:X},Bm(n,X,e,0),k(`${n.cfg.name} は壁陰に隠れた ${y}`)):(n.vel.copy(S).multiplyScalar(-3.4*zi*z).addScaledVector(N(),.9*zi*z),k(`${n.cfg.name} は隠れる壁が無く、後方へステップした ${y}`))}else if(x==="corner"){const O=Kh(n.rangeBand,n.cfg.weapon),X=h??(O.min+O.max)/2;n.engage={kind:"corner",range:X,until:e+bc},Bm(n,hg(t.pos,X),e,X),k(`${n.cfg.name} は${t.cfg.name}を壁際に追い込む ${y}`)}else if(x==="evade")Om(n,S,e,I),Math.random()<.5&&(n.vy=Math.max(n.vy,1.9)),n.evading=!0,k(`${n.cfg.name} は横っ跳びで射線を外す ${y}`);else if(x==="guard")n.facing=Math.atan2(S.x,S.z),n.guarding=!0,k(`${n.cfg.name} は防御態勢 ${y}`);else{const O=p!==null?Nl(n.cfg.weapon,p):null,X=O!==null?io(n.cfg.weapon,n.fireBand,p):null;if(O!==null&&(n.manHold=O),s.kind==="melee"&&!Za(n,t,fa(s))){n.retreatUntil=0;const at=Ws(q)*z;n.vel.copy(S).multiplyScalar(at).addScaledVector(N(),.7*th*z),ks(n,e,260),n.dashStop=O!==null?Math.min(O,kr("melee")):kr("melee");const bt=fA(fa(s)/Ir,Xt[t.cfg.weapon].kind==="melee"?fa(Xt[t.cfg.weapon])/Ir:null);q>bt&&Math.random()<n.feintRate&&(n.dashStop=bt,n.manHold=bt,n.feint={kind:"melee",start:e,cutAt:e+lp,cut:!1,baited:null,recIdx:-1},n.nextActAt=Math.max(n.nextActAt,e+lp)),ms(n,S,at),k(`${n.cfg.name} は間合いを詰めた ${y}`)}else if(s.kind==="ranged"&&O!==null&&X&&_>X.max){n.retreatUntil=0;const at=Ws(q)*z;n.vel.copy(S).multiplyScalar(at),ks(n,e,260),n.dashStop=O,ms(n,S,at),br(),k(`${n.cfg.name} は間合い${O.toFixed(1)}mまで詰める ${y}`)}else if(s.kind==="ranged"&&O!==null&&X&&_<X.min)n.vel.copy(S).multiplyScalar(-3.4*zi*z),n.retreatTo=O,n.retreatUntil=e+Cm,k(`${n.cfg.name} は間合い${O.toFixed(1)}mまで下がる ${y}`);else{if(R==="evade"?Om(n,S,e,void 0):R==="strafe"?n.vel.copy(N().multiplyScalar(3.1*$o*z).addScaledVector(S,.8*$o*z)):R==="retreat"&&(n.vel.copy(S).multiplyScalar(-3.4*zi*z).addScaledVector(N(),.9*zi*z),n.manHold=et.far),P||B||w.override||M){const at=R==="retreat"?"下がりながら狙いを定めた":R?"動きながら狙いを定めた":"狙いを定めた";k(`${n.cfg.name} は${s.kind==="melee"?"踏み込んで構えた":at} ${y}`)}z_(n,t,e,y,Xa(n.altitude))}}}function zL(n,t,e){if(Xt[n.cfg.weapon].kind!=="ranged"||t.destroyed)return!1;const i=e<n.rushUntil&&!n.manEngaged;if(!i)return!1;const s=Ai(n,t),r=t.pos.x-n.pos.x,a=t.altitude-n.altitude,o=t.pos.z-n.pos.z,l=s>1e-6?((n.vx-t.vx)*r+(n.vy-t.vy)*a+(n.vz-t.vz)*o)/s:0,c=nR(eR(n.rangeBand.max),l,$g(n.cfg.weapon));if(s>c||!iR({weapon:n.cfg.weapon,approaching:i,intent:n.fireIntent,windingUp:n.pendingAttack!==null,tumbling:ji(n,e),cooldownReady:e>=n.attackReadyAt,distWorld:s,lockRange:c,losClear:ai(n.pos.x,n.altitude+Le,n.pos.z,t.pos.x,t.altitude+Le,t.pos.z,kl)===null}))return!1;const h='<span class="reason">― 射程に入る瞬間に合わせて溜める</span>';return oe(`${n.cfg.name} は詰めながら狙いを定めた ${h}`),z_(n,t,e,h,Xa(n.altitude)),ft==null||ft.fireControlEngage(),!0}function Om(n,t,e,i){const s=Zw(e,Math.random(),Math.random(),i);n.evadeWin=s;const r=Mi(n),a=new L(-t.z,0,t.x).multiplyScalar(s.side);n.vel.copy(a).multiplyScalar(Fg(r,ps(n.altitude))),[n.vx,n.vz]=Lg(n.vx,n.vz,a.x,a.z,jh*r),n.strafeDir=s.side===1?-1:1,n.manFlipAt=s.untilMs+td(Math.random())}function Bm(n,t,e,i){const s=new L(t.x-n.pos.x,0,t.z-n.pos.z),r=s.length();if(r<1e-6)return;s.divideScalar(r);const a=Mi(n);if(r>gL){const o=Ws(r)*a;n.vel.copy(s).multiplyScalar(o),ks(n,e,260),n.dashStop=i,ms(n,s,o),br()}else n.vel.copy(s).multiplyScalar(Math.min(ld*a,r*cd))}function kL(n,t,e,i){const s=n.engage;if(!s||s.kind==="shoot")return;const r=s.kind==="cover"&&s.point?s.point:hg(t.pos,s.range),a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=(e<n.dashUntil?Ws(l):ld)*Mi(n),u=Math.min(c,l*cd),h=l>1e-6?a/l*u:0,d=l>1e-6?o/l*u:0,p=Math.min(1,i*_L);n.vel.x+=(h-n.vel.x)*p,n.vel.z+=(d-n.vel.z)*p}const O_=450;function HL(n,t=1,e=O_){lt==null||lt.shock(n.pos.x,n.pos.z,e,t*1.2,t*4.8,Ya,.4)}const GL={0:{count:7,speed:1.3,ring:1,ringMs:O_},1:{count:12,speed:1.9,ring:1.6,ringMs:520},2:{count:20,speed:2.8,ring:2.4,ringMs:650}},VL=.09,WL=.25,XL=5,$L=80,qL=.82,KL=3,YL=50;function zm(n,t,e){const i=xr(t);i===0||n.destroyed||rl(n,e).tier>i||(n.landTier=i,n.landAt=e,!ft&&(j2(i),i===2&&(qn=Math.max(qn,VL),ro=ve)))}function B_(n,t){const e=GL[xr(t)],i=n.pos.clone();i.y=.12,Me(i,Ya,e.count,e.speed,420,-.6,!0),HL(n,e.ring,e.ringMs)}function ZL(n,t){if(ft||n.altitude>WL||t<n.groundDustAt)return;const e=Math.hypot(n.vx,n.vz);if(e<KL)return;const i=ps(n.altitude),s=n.vel.x*i,r=n.vel.z*i,a=Math.hypot(s,r),o=n.pos.clone();if(o.y=.1,(a>.5?(n.vx*s+n.vz*r)/(e*a):-1)<qL){let c=n.vx,u=n.vz;if(a>.5){const h=s/a,d=r/a,p=n.vx*h+n.vz*d,g=n.vx-p*h,_=n.vz-p*d;Math.hypot(g,_)>=.3*e&&(c=g,u=_)}Dm(o,c,u,3,2.2+e*.08,520),n.groundDustAt=t+YL;return}e<XL||(Dm(o,-n.vx,-n.vz,1,.9,380),n.groundDustAt=t+$L)}function z_(n,t,e,i,s){n.pendingAttack={target:t,reasonHtml:i,airborne:s,start:e,lockVel:{x:t.vx,y:t.vy,z:t.vz}};const r=n.feint,a=r&&r.cut?dA({baited:r.baited!==null,cutAtMs:r.cutAt,startMs:e}):1;a!==1&&(n.feint=null);const o=$g(n.cfg.weapon)*a;n.windupUntil=e+o,Xt[n.cfg.weapon].kind==="ranged"&&Math.random()<n.feintRate&&(n.feint={kind:"ranged",start:e,cutAt:oA(e,o,Math.random()),cut:!1,baited:null,recIdx:-1}),Y2(o),!n.isPlayer&&Xt[n.cfg.weapon].kind==="ranged"&&tI()}function bs(n){n.feint&&n.feint.kind==="ranged"&&!n.feint.cut&&(n.feint=null),n.pendingAttack=null}function JL(n,t){const e=n.pendingAttack;if(bs(n),!e||!ue||n.destroyed)return;const i=e.target,s=Xt[n.cfg.weapon];if(s.kind==="melee"&&!Za(n,i,fa(s))){h_(),P_(n,i,t),ft==null||ft.meleeSwing(Ie(n)),I_(n,t),oe(`${n.cfg.name} の${s.label}は空を切った ${e.reasonHtml}`);return}sh(n,i,t,e.reasonHtml,e.airborne,e.lockVel)}function jL(n,t,e){var a;const i=n.feint;if(!i||i.cut)return;i.cut=!0,n.lastFeintCutAt=e;let s="踏み込みを止めた";if(i.kind==="ranged"){bs(n);const o=_s(n,t),l=Ji(n,t),c=Mi(n),u=lA({distW:l,holdDist:n.manHold,losClear:ai(n.pos.x,n.altitude+Le,n.pos.z,t.pos.x,t.altitude+Le,t.pos.z,kl)===null});n.rushUntil=0,n.evadeWin=null,n.retreatUntil=0;const h=Ws(l)*c;if(u==="forward")n.vel.copy(o).multiplyScalar(h),n.dashStop=vr(n.cfg.weapon,n.rangeBand,((a=n.engage)==null?void 0:a.kind)==="shoot"?n.engage.range:null,l),ms(n,o,h),s="間合いを詰め直す";else{n.strafeDir=n.strafeDir*-1;const d=new L(-o.z,0,o.x).multiplyScalar(n.strafeDir);n.vel.copy(d).multiplyScalar(h),n.dashStop=0,ms(n,d,h),s="横へ切り返した"}ks(n,e,260),br(),n.nextActAt=Math.max(n.nextActAt,e+op),n.attackReadyAt=Math.max(n.attackReadyAt,e+op)}ft==null||ft.feint(Ie(n)),me&&(me.feints??(me.feints=[]),i.recIdx=me.feints.length,me.feints.push({tMs:Math.round(e),actor:Ie(n),kind:i.kind,...i.baited?{baited:i.baited}:{}}));const r=i.kind==="ranged"?"溜め":"踏み込み";oe(`🎭 ${n.cfg.name} の${r}はフェイントだった → ${s}`,"feint"),i.baited&&k_(n,t,i.baited)}function rh(n,t,e){var a;if(!Ht)return;const i=Ht[0]===n?Ht[1]:Ht[0],s=i.feint;if(!s||s.baited||i.destroyed||!cA(s.start,s.cutAt,e)||(s.baited=t,ft==null||ft.bait(Ie(i)),!s.cut))return;const r=(a=me==null?void 0:me.feints)==null?void 0:a[s.recIdx];r&&(r.baited=t),k_(i,n,t)}function k_(n,t,e){if(oe(`<span class="trig">🎭 フェイント成立</span> ${t.cfg.name} の${up[e]}を誘発`,"feint"),De||ve<Zi)return;const i=document.createElement("div");i.className=`react-callout feint ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=`🎭 ${n.cfg.name}：フェイント成立`;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${t.cfg.name}の${up[e]}を誘発`,i.append(s,r),gd(i)}function QL(n){if(De){ue=!1,ad=n;return}const t=n==="win",e=n==="draw";ue=!1;const i=mn("btn-battle");if(!Ht){i.hidden=!1;return}const[s,r]=Ht,a=t?s:r,o=t?r:s;ud=!0,Lr=a,Pr=o,nh=Math.atan2(a.pos.x-o.pos.x,a.pos.z-o.pos.z)+.9,pd("ko"),bs(s),bs(r),dd=ve+Uc,ih.classList.add("show"),Q2(),__(!0),a.guarding=!1,a.evading=!1,o.guarding=!1,o.evading=!1,e||a.doll.setCelebrate(!0);for(const u of e?[s,r]:[o])if(XT(u.altitude))oe(`💥 ${u.cfg.name} は高度 ${u.altitude.toFixed(1)} で空中分解した！`,"impact"),bL(u);else{u.tumbleUntil=0,u.doll.setFallen(!0),u.doll.setExpression("serious");const h=u.pos.clone();h.y+=.9,Me(h,16757575,22,5,700,6),Me(h,1841689,8,1.6,1800,-1,!0),Ti("impact",h,520,2.4,5.2,16761466),lt==null||lt.flash(h,220,1.5,11,16773584,.95),lt==null||lt.shock(u.pos.x,u.pos.z,700,2,18,16763274,.45),d_()}const l=aR(t,y_().index);if(ae.coins+=l.coins,t){ae.wins+=1,ae.streak+=1,ae.bestStreak=Math.max(ae.bestStreak,ae.streak);const u=rR(ae.owned,Math.random());u.droppedId?ae.owned.push(u.droppedId):u.bonusCoins>0&&(ae.coins+=u.bonusCoins)}else ae.streak=0;const c=t?"勝利":e?"引き分け":"敗北";if(oe(t?"バトル終了：勝利":e?"バトル終了： 相打ちで引き分け":"バトル終了： 敗北"),me){me.result=n,me.durationMs=Math.round(ye);const u=SA(me);ae.lastReview=me,ae.battleHistory=[...ae.battleHistory??[],{rivalName:me.rivalName,result:me.result,at:Date.now(),reactionsHit:u.reactionsHit,reactionsTotal:u.reactionsTotal}].slice(-v_),me=null}M_(),q_(),window.setTimeout(()=>{ih.classList.remove("show");const u=mn("battle-result");u.textContent=c,u.dataset.outcome=n,rd("result"),eI(t),i.textContent="再戦",i.hidden=!1},Ks==="immersive"?Uc+Qi.killcamHoldMs:Uc)}const km=["#ff5a5a","#3fd0ff","#ffcf3a","#7cff6b","#c77dff","#ff8ad8"],Hm=["plain","stripe","dot","check"];function tP(n){let t=0;for(const e of n)t=t*31+e.charCodeAt(0)>>>0;return{eyeColor:km[t%km.length],outfitPattern:Hm[(t>>>3)%Hm.length]}}const Dr=1.3,H_=1.35,Yo=4;function eP(n){const t=Array.from({length:Yo},()=>new _e(0,1,0,-1)),e={value:0},i={value:1},s={uTime:e,uCameraFade:i,uPhase:{value:n?0:Math.PI},uColor:{value:new yt(10474751)},uHits:{value:t}},r=`
    uniform float uTime;
    uniform float uPhase;
    uniform vec4 uHits[${Yo}];
  `,a=new On({uniforms:s,transparent:!0,blending:mi,depthWrite:!1,side:Xn,forceSinglePass:!0,vertexShader:`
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
        for (int i = 0; i < ${Yo}; i++) {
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
    `}),o=new Yt(new Gi(Dr,24,16),a);o.visible=!1;const l=144,c=new Float32Array(l*3),u=Math.PI*(3-Math.sqrt(5));for(let p=0;p<l;p++){const g=1-2*(p+.5)/l,_=p*u,f=Dr+.06*Math.sin(p*13.7),m=Math.sqrt(1-g*g)*f;c.set([Math.cos(_)*m,g*f,Math.sin(_)*m],p*3)}const h=new nn;h.setAttribute("position",new Cn(c,3)),h.boundingSphere=new oi(new L,Dr+.5);const d=new Ch(h,new On({uniforms:s,transparent:!0,blending:mi,depthWrite:!1,vertexShader:`
      ${r}
      varying float vOpacity;

      void main() {
        float motion = uTime * 0.23 + uPhase;
        float wobble = sin(dot(position, vec3(16.0, 23.0, 11.0)) + motion * 3.0);
        vec3 dir = normalize(position);
        dir.xz = mat2(cos(motion), sin(motion), -sin(motion), cos(motion)) * dir.xz;
        dir = normalize(dir + vec3(0.012 * wobble, 0.016 * wobble, 0.0));
        float scatter = 0.0;
        for (int i = 0; i < ${Yo}; i++) {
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
    `}));return o.add(d),{mesh:o,points:d,time:e,cameraFade:i,hits:t,nextHit:0}}function Gm(n,t,e,i){var _,f;const s=t?1:fg(zs(ae.wins).index),r=jT(n.personality,s),a=De?new WI:new Zu;(_=a.applyConfig)==null||_.call(a,n),a.group.position.copy(e),a.group.rotation.y=i,fn.add(a.group);const o=De?null:eP(t),l=(o==null?void 0:o.mesh)??null;l&&fn.add(l);const c=De?null:qg();c&&(c.position.set(e.x,.012,e.z),fn.add(c));const u=lt?lt.makeFlame(t?R_:_d):null;u&&fn.add(u.group),t||(f=a.setTeamTint)==null||f.call(a,16763304);const h=t?{...ae.rangeBand}:jw(zs(ae.wins).index,n.weapon),d=t?{...h}:Qw(h,n.weapon),p=t?TR(ae.gambits,ae.gambitOff).map(({rule:m,no:v})=>({rule:{...m},no:v})):OA(zs(ae.wins).index).map((m,v)=>({rule:m,no:v+1})),g={cfg:n,perf:r,skill:s,destroyed:!1,isPlayer:t,guarding:!1,evading:!1,nextActAt:ye+(t?400:650),doll:a,guardMesh:l,guardField:o,pos:e.clone(),vel:new L,vx:0,vz:0,altitude:e.y,vy:0,thrust:0,tiltPitch:0,tiltRoll:0,flame:u,flameLen:0,facing:i,strafeDir:t?1:-1,jumpAttackPending:!1,jumpUntil:0,dashUntil:0,glow:0,contactShadow:c,windupUntil:0,pendingAttack:null,lastDecision:null,gambits:p.map(m=>m.rule),gambitNo:Object.fromEntries(p.map(m=>[m.rule.id,m.no])),gambitLastFired:{},rangeBand:h,fireBand:d,engage:null,dashStop:vr(n.weapon,h),retreatTo:0,retreatUntil:0,counterUntil:0,rushUntil:0,volley:t?xp(n.weapon):xp(n.weapon,zs(ae.wins).index),burst:null,tumbleUntil:0,tumbleSpin:0,brokenUp:!1,manEngaged:!1,manFlipAt:0,rushTiltIn:!1,manHold:Vu(n.weapon,h).hold,manBaseAlt:null,manAltOffset:0,manAltAt:0,evadeWin:null,dashStartAt:0,dashFromRush:!1,fireIntent:!0,attackReadyAt:0,lamp:gR(ye),lampBusyUntil:0,landTier:0,landAt:0,groundDustAt:0,heat:0,overheated:!1,heatCooling:!1,heatFxAt:0,duelCover:null,duelFlanking:!1,seenWindupAt:-1/0,explicitActionUntil:0,duelTactics:{retreats:0,coolingRoutes:0,coverArrivals:0,flanks:0},feintRate:t?rp(n.personality):rp(n.personality,zs(ae.wins).index),feint:null,lastFeintCutAt:-1/0};return a instanceof Zu&&(a.onFail=()=>{if(g.doll!==a)return;fn.remove(a.group);const m=new XR(n);m.group.visible=!g.brokenUp,m.group.position.copy(g.pos),m.group.rotation.y=g.facing,fn.add(m.group),g.doll=m}),g}function G_(){if(Ht)for(const n of Ht){if(fn.remove(n.doll.group),n.guardField){const{mesh:t,points:e}=n.guardField;fn.remove(t),t.material.dispose(),t.geometry.dispose(),e.material.dispose(),e.geometry.dispose()}n.contactShadow&&(fn.remove(n.contactShadow),n.contactShadow.geometry.dispose(),n.contactShadow.material.dispose()),n.flame&&(fn.remove(n.flame.group),n.flame.dispose()),bs(n)}Js=[],js=[],Hl=[],lt==null||lt.reset(),Ht=null,ud=!1,Lr=null,Pr=null,md.innerHTML="",Fs=null,Zi=0,ih.classList.remove("show"),hd=0,dd=0,qn=0,qP(),$i=!1}let V_=640,W_=360;function vd(){const n=Ml.clientWidth,t=Ml.clientHeight;n<2||t<2||(V_=n,W_=t,Zs.setSize(n,t,!1),ge.aspect=n/t,ge.updateProjectionMatrix())}De||new ResizeObserver(vd).observe(Ml);const ol=mn("btn-cam-mode");function X_(){const n=Ks==="immersive";ol.textContent=n?"臨場感":"俯瞰",ol.setAttribute("aria-pressed",String(n)),ol.setAttribute("aria-label",n?"カメラ: 臨場感（タップで俯瞰に切替）":"カメラ: 俯瞰（タップで臨場感に切替）")}ol.addEventListener("click",()=>{f_(),Ks=Ks==="immersive"?"overview":"immersive",w_(),yr="",Sr=null,Ht&&(Pa=(Ht[0].pos.y+Ht[1].pos.y)/2),X_()});X_();const ah=mn("btn-mute");function $_(){const n=o_();ah.textContent=n?"🔇":"🔊",ah.setAttribute("aria-pressed",String(n))}$_();ah.addEventListener("click",()=>{a_(),q2(!o_()),$_(),f_()});let xs=null,ds=null;function nP(){if(De||xs)return;const n=new Zu;n.applyConfig(ae.config),n.group.position.copy(ni),n.group.rotation.y=Math.PI/2,fn.add(n.group),xs=n,ds=qg(),ds.position.set(ni.x,.012,ni.z),fn.add(ds)}function iP(){xs&&fn.remove(xs.group),xs=null,ds&&(fn.remove(ds),ds.geometry.dispose(),ds.material.dispose(),ds=null)}function q_(){if(De)return;const n=ae.streak>1?` ・ ${ae.streak}連勝中`:"";mn("title-sub").textContent=`${y_().rank.name} ・ ${ae.wins}勝${n}`}const Zo=mn("intro-banner");function sP(n,t){Zo.innerHTML=`<span class="me">${Sl(n.cfg.name)}</span><i>VS</i><span class="foe">${Sl(t.cfg.name)}</span>`,Zo.classList.remove("show"),Zo.offsetWidth,Zo.classList.add("show")}function K_(){G_(),ye=0,oh=-1/0;const{spec:n}=oR(Math.random()),t=Fh({name:n.name,personality:n.personality,weapon:n.weapon,hairStyle:n.hairStyle,hairColor:n.hairColor,outfitColor:n.outfitColor,ear:n.ear,back:n.back,...tP(n.name)});Pa=0;const e=new L(-55,0,Rr.z),i=new L(Rr.x,0,-0),s=Gm(ae.config,!0,e,Math.atan2(i.x-e.x,i.z-e.z)),r=Gm(t,!1,i,Math.atan2(e.x-i.x,e.z-i.z));return Ht=[s,r],me={version:1,playerName:s.cfg.name,rivalName:r.cfg.name,rivalPersonality:r.cfg.personality,playerPersonality:s.cfg.personality,result:"lose",durationMs:0,decisions:[],hits:[]},$i=!0,s.nextActAt=eh,r.nextActAt=eh,ue=!0,{me:s,rival:r}}const zc=mn("btn-battle");zc.addEventListener("click",()=>{if(De||zc.hidden)return;a_(),zc.hidden=!0,iP();const{me:n,rival:t}=K_();rd("battle"),sP(n,t),Ks!=="immersive"&&(Ge.copy(tx(0)),on.set(0,1.05,0)),Sn=kg(ve),w_(),yr="start",Sr=null,mn("battle-log").innerHTML="",mn("battle-result").textContent="",Gl(),oe("戦闘開始。自律戦闘モード。行動選択の根拠を記録。")});function Y_(n,t,e=td){t<n.manFlipAt||(n.manFlipAt>0&&(n.strafeDir=n.strafeDir*-1),n.manFlipAt=t+e(Math.random()))}function rP(n,t,e){var r;const i=((r=n.engage)==null?void 0:r.kind)==="shoot"?n.engage.range:null,s=Ji(n,t);Ai(n,t)<=so(n.cfg.weapon,n.rangeBand,i)?n.manEngaged=!0:s>Ng&&(n.manEngaged=!1),s>zh?n.manBaseAlt=null:n.manBaseAlt===null&&(n.manBaseAlt=Vw(n.altitude,t.altitude)),n.manBaseAlt!==null&&e>=n.manAltAt&&(n.manAltOffset=Ww(Math.random()),n.manAltAt=e+Xw(Math.random())),n.evadeWin&&e>=n.evadeWin.untilMs&&(n.evadeWin=null)}function aP(n,t,e,i){n.duelFlanking||Y_(n,i);const s=Mi(n),r=ps(n.altitude),a=Math.max(Math.hypot(n.vx,n.vz),Gu*Dg*s*r)*Qh,o=-e.z*n.strafeDir,l=e.x*n.strafeDir;wp(n.pos.x,n.pos.z,o,l,a,n.altitude,gs)&&!wp(n.pos.x,n.pos.z,-o,-l,a,n.altitude,gs)&&(n.strafeDir=n.strafeDir*-1);const c=Xt[n.cfg.weapon].kind==="melee",u=Dw({dirX:e.x,dirZ:e.z,side:n.strafeDir,distW:Ji(n,t),holdDist:n.manHold,moveMul:s,boostMul:r,melee:c});if(c&&n.pendingAttack){const h=u.x*e.x+u.z*e.z;n.vel.set(e.x*h,0,e.z*h)}else n.vel.set(u.x,0,u.z)}function Z_(n,t){const e=We.clamp(n.altitude/1.5,0,1);return n.pos.y+Math.sin(t*mL+(n.isPlayer?0:1.9))*pL*e}const kc=new L,Hc=[];function J_(n){if(!(n>0))return en;Hc.length=0;for(const t of en)t.h>n&&Hc.push(t);return Hc}function Vm(n,t,e,i){var k,q,z,et,W,O,X,at,bt,K,it,xt,wt,pt,Ot,ie,Rt;const s=Math.max(1,Math.ceil(i/.025)),r=i/s,a=n.vx,o=n.vz;ue&&!ji(n,e)&&rP(n,t,e);for(let Bt=0;Bt<s;Bt++){if(ji(n,e)){n.thrust=0;const Ft=n.overheated&&!n.brokenUp&&e>=n.tumbleUntil,nt=Ft?yT(n.altitude,n.vy,r):VT(n.altitude,n.vy,r);n.altitude=nt.alt,n.vy=nt.vy,n.pos.y=n.altitude,nt.landedVy!==null&&(Ft&&!n.destroyed&&(ft==null||ft.landing(xr(nt.landedVy)),(q=(k=n.doll).notifyLanding)==null||q.call(k,-nt.landedVy,xr(nt.landedVy))),zm(n,nt.landedVy,e),$m(n,nt.landedVy,!0)),Wm(n,e,r),n.altitude<=0&&([n.vx,n.vz]=lg(n.vx,n.vz,0,0,il(0),r)),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,El(n),ja(n.pos),n.brokenUp||Km(n,t,r);continue}const $t=rT(rl(n,e));$t&&(n.dashUntil=Math.min(n.dashUntil,e),n.rushUntil=0);const Nt=ed(n.evadeWin,e),xe=_s(n,t,kc),Be=!!n.engage&&n.engage.kind!=="shoot"&&e<n.engage.until,sn=ue&&!$i&&!n.destroyed&&Nt===0&&(n.manEngaged||n.duelFlanking)&&!Be&&!n.duelCover&&e>=n.rushUntil&&e>=n.dashUntil&&!n.guarding;if(ue&&n.duelCover)BL(n,t,e);else if(Nt!==0)n.vel.set(-xe.z*Nt,0,xe.x*Nt).multiplyScalar(Fg(Mi(n),ps(n.altitude)));else if(sn)aP(n,t,xe,e);else{const Ft=Math.exp(-(e<n.dashUntil?yw:Mw)*r);n.vel.multiplyScalar(Ft)}Nt===0&&n.engage&&n.engage.kind!=="shoot"&&(e>=n.engage.until?n.engage=null:kL(n,t,e,r));const Se=Ji(n,t),Ln=e<n.jumpUntil,Fe=!ue||n.destroyed||$t||n.overheated||n.heatCooling?0:n.duelCover?n.duelCover.holdAltitude:n.manBaseAlt!==null?$w(Se,t.altitude,Ln,n.manBaseAlt,n.manAltOffset,Xt[n.cfg.weapon].kind==="melee"):sg(Se,t.altitude,Ln);if(Nt===0&&e<n.rushUntil){const Ft=((z=n.engage)==null?void 0:z.kind)==="shoot"?n.engage.range:null,nt=((et=io(t.cfg.weapon,t.fireBand))==null?void 0:et.max)??null,le=Ug(Se,so(n.cfg.weapon,n.rangeBand,Ft),nt);le>0?(n.rushTiltIn||(n.rushTiltIn=!0,n.manFlipAt=e+Ow(Math.random())),Y_(n,e,Bw)):n.rushTiltIn=!1;const It=Fu()*Mi(n),Ut=Math.cos(le),C=Math.sin(le)*n.strafeDir;n.vel.set((xe.x*Ut-xe.z*C)*It,0,(xe.z*Ut+xe.x*C)*It)}if(Nt===0&&(e<n.rushUntil||sn)){const Ft=ps(n.altitude),nt=Math.max(Math.hypot(n.vx,n.vz),Math.hypot(n.vel.x,n.vel.z)*Ft)*Qh,le=J_(n.altitude),It=zw(n.pos,{x:n.vel.x,z:n.vel.z},le,nt,gs);n.vel.x=It.vx,n.vel.z=It.vz}if(Nt===0&&e<n.dashUntil){const Ft=_s(n,t,kc),nt=n.vel.dot(Ft),le=n.vx*Ft.x+n.vz*Ft.z,It=-(t.vx*Ft.x+t.vz*Ft.z),Ut=Math.min(il(n.altitude),il(Fe));nt>0&&Ji(n,t)-AT(le,It,Ut)<=n.dashStop&&(n.vel.addScaledVector(Ft,-nt),n.rushUntil=0)}if(Nt===0&&e<n.retreatUntil){const Ft=_s(t,n,kc),nt=n.vel.dot(Ft),le=ld*Mi(n);Ji(n,t)>=n.retreatTo?(nt>0&&n.vel.addScaledVector(Ft,-nt),n.retreatUntil=0):nt<le&&n.vel.addScaledVector(Ft,le-nt)}const gn=n.altitude,En=n.vy,_n=cT(e,eh);n.thrust=Math.min(_n,og(n.altitude,n.vy,Fe));const F=n.vy+(n.thrust-eo)*r;[n.altitude,n.vy]=uT(n.altitude,n.vy,Fe,r,_n),n.pos.y=n.altitude,gn>0&&n.altitude<=0&&(n.destroyed||ft==null||ft.landing(xr(F)),zm(n,F,e),ST(gn,En,n.altitude)&&B_(n,F),$m(n,F,!1),(O=(W=n.doll).notifyLanding)==null||O.call(W,-F,xr(F))),Wm(n,e,r);const xn=ps(n.altitude),Te=cg(n.altitude)*sT(rl(n,e).tier);if([n.vx,n.vz]=ET(n.vx,n.vz,n.vel.x*xn,n.vel.z*xn,Te,r),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,El(n),n.jumpAttackPending&&ue){const Ft=Xt[n.cfg.weapon];Xa(n.altitude)&&(Ft.kind==="ranged"||Za(n,t,Ft.range+46+Qu))?(n.jumpAttackPending=!1,sh(n,t,e,'<span class="reason">― 空中からの攻撃</span>',!0)):e>=n.jumpUntil&&(n.jumpAttackPending=!1,Ft.kind==="ranged"||Za(n,t,Ft.range+70+Qu)?sh(n,t,e,'<span class="reason">― 上昇の終わり際のジャンプ攻撃</span>',Xa(n.altitude)):oe(`${n.cfg.name} のジャンプ攻撃は届かなかった`))}ja(n.pos),Km(n,t,r)}if(n.brokenUp){n.flame&&(n.flame.group.visible=!1),n.guardMesh&&(n.guardMesh.visible=!1),n.contactShadow&&(n.contactShadow.visible=!1),n.glow=0;return}const l=e<n.tumbleUntil,c=Z_(n,e);n.doll.group.position.set(n.pos.x,c,n.pos.z);let h=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z)-n.facing;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;n.guarding||(n.facing+=h*Math.min(1,i*10));const d=Math.sin(n.facing),p=Math.cos(n.facing),g=-d,_=i>0?(n.vx-a)/i:0,f=i>0?(n.vz-o)/i:0,m=We.clamp((_*d+f*p)*.006+(n.vx*d+n.vz*p)*.008-n.vy*.02,-qo,qo),v=We.clamp(-((_*p+f*g)*.006+(n.vx*p+n.vz*g)*.008),-qo,qo),w=n.doll.isFallen?1:Math.min(1,i*hL);n.tiltPitch+=((n.doll.isFallen?0:m)-n.tiltPitch)*w,n.tiltRoll+=((n.doll.isFallen?0:v)-n.tiltRoll)*w,l?n.tumbleSpin+=i*oP:n.tumbleSpin!==0&&(n.tumbleSpin=Math.atan2(Math.sin(n.tumbleSpin),Math.cos(n.tumbleSpin)),n.tumbleSpin*=1-Math.min(1,i*8),Math.abs(n.tumbleSpin)<.01&&(n.tumbleSpin=0)),n.doll.group.rotation.set(n.tiltPitch+n.tumbleSpin,n.facing,n.tiltRoll+n.tumbleSpin*.6,"YXZ"),n.doll.setBank(n.tiltRoll*Rm),n.doll.setLean(n.tiltPitch*Rm);const M=!n.doll.isFallen&&!l&&!n.overheated&&ps(n.altitude)>1,R=(n.thrust/Wa)**2,A=M?Math.min(1,Math.hypot(n.vx,n.vz)*.02+Math.hypot(_,f)/ag):0,x=n.doll.isFallen||n.overheated?0:1.5*Math.max(R,A);if(pP(n,c,e),n.flameLen+=(x-n.flameLen)*Math.min(1,i*12),n.flame){vP(n.isPlayer,n.heat,n.flame.color);const Bt=n.flame.group;if(Bt.visible=n.flameLen>.03,Bt.visible){Bt.position.copy(n.doll.group.position),Bt.rotation.copy(n.doll.group.rotation);const $t=n.flameLen*(.9+Math.sin(e*.06+(n.isPlayer?0:2))*.1);n.flame.setFrame(e/22+(n.isPlayer?0:17));for(const Nt of Bt.children)Nt.scale.set(.5+n.flameLen*.18,$t*1.05,1)}}n.doll.setThruster(!n.doll.isFallen&&!l&&!n.overheated&&(e<n.dashUntil||n.altitude>.05));const E=M?We.clamp(.1+Math.hypot(n.vel.x,n.vel.z)*.008,.1,.22):0;n.glow+=(E-n.glow)*Math.min(1,i*6);const y=Math.hypot(n.vel.x,n.vel.z);n.doll.setLocomotion(n.doll.isFallen?"idle":e<n.dashUntil?"dash":y>.7?"move":"idle");const S=!n.destroyed&&!n.doll.isFallen&&!l,I=Xt[n.cfg.weapon].kind,N=S&&(n.pendingAttack!==null||I==="ranged"&&e<n.lampBusyUntil),B=((X=n.pendingAttack)==null?void 0:X.target)??t;(bt=(at=n.doll).setAim)==null||bt.call(at,N?fL.set(B.pos.x,B.altitude+Le,B.pos.z):null,I==="melee"),(it=(K=n.doll).setEvade)==null||it.call(K,n.vx,n.vz,S&&e<n.dashUntil),(wt=(xt=n.doll).setFlight)==null||wt.call(xt,S&&M?We.clamp(Math.hypot(n.vx,n.vz)/dL,.3,1):0),(Ot=(pt=n.doll).setAccel)==null||Ot.call(pt,S?_:0,S?f:0);const P=rl(n,e);if((Rt=(ie=n.doll).setLandingImpact)==null||Rt.call(ie,S?P.tier:0,S?P.remaining:0),S&&ZL(n,e),n.doll.update(e),n.guardField){const{mesh:Bt,time:$t}=n.guardField;Bt.visible=n.guarding,n.guarding&&(Bt.position.set(n.pos.x,c+H_,n.pos.z),$t.value=e*.001)}n.contactShadow&&(n.contactShadow.position.set(n.pos.x,.012,n.pos.z),n.contactShadow.material.uniforms.opacity.value=.76/(1+n.altitude*.48),n.contactShadow.visible=!0)}function ja(n){const t=Math.hypot(n.x,n.z);t>Rn&&(n.x*=Rn/t,n.z*=Rn/t)}function El(n){const t=J_(n.altitude),{x:e,z:i}=eg(n.pos.x,n.pos.z,gs,t),s=e-n.pos.x,r=i-n.pos.z,a=Math.hypot(s,r);if(a<1e-9)return;n.pos.x=e,n.pos.z=i;const o=(n.vel.x*s+n.vel.z*r)/a;o<0&&(n.vel.x-=s/a*o,n.vel.z-=r/a*o);const l=HT(n.vx,n.vz,s,r);if(l){if(n.vx=l.vx,n.vz=l.vz,ue&&!n.brokenUp&&!n.destroyed){const u=new L(n.pos.x-s/a*gs,n.altitude+1.2,n.pos.z-r/a*gs);Me(u,16769696,12,4,450,8),l.destroys?(oe(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)} → <span class="dmg">撃破</span>`,"impact"),Ja(n,"tower-crash")):(oe(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)}`,"impact"),Md(n),j_(n))}return}const c=(n.vx*s+n.vz*r)/a;c<0&&(n.vx-=s/a*c,n.vz-=r/a*c)}let oh=-1/0;const oP=11;function Md(n){n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),c_(!1),qn=Math.max(qn,.14),ro=ve}function j_(n){n.tumbleUntil=ye+DT,n.nextActAt=Math.max(n.nextActAt,n.tumbleUntil),bs(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),ft==null||ft.tumble(Ie(n)),oe(`🌀 ${n.cfg.name} は制御を失った！`,"impact")}function Wm(n,t,e){n.heat=xT(n.heat,gT(n.altitude,n.thrust),e);const i=n.overheated,s=vT(i,n.heat);s&&!i?ue&&!n.destroyed&&!n.brokenUp&&lP(n,t):!s&&i&&cP(n),n.heatCooling=MT(n.heat,n.heatCooling)}function lP(n,t){if(n.overheated=!0,bs(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),n.heatFxAt=t,ft==null||ft.overheat(Ie(n)),oe(`🔥 ${n.cfg.name}：過熱。推力停止`,"impact"),uP(n),!ft){const e=new L(n.pos.x,n.altitude+1.2,n.pos.z);Me(e,16738874,8,2.2,380,4,!1),Me(e,7040629,6,1,900,-.8,!0)}}function cP(n){n.overheated=!1,ue&&!n.destroyed&&oe(`${n.cfg.name}：冷却完了。飛行可能`)}function uP(n){if(De||ve<Zi)return;const t=document.createElement("div");t.className=`react-callout heat ${n.isPlayer?"me":"foe"}`;const e=document.createElement("div");e.className="rc-trigger",e.textContent=`🔥 ${n.cfg.name}：過熱`;const i=document.createElement("div");i.className="rc-answer",i.textContent=n.isPlayer?"→ 飛行熱過多。冷却完了まで飛行不能":"→ 敵機推力停止。攻撃機会を検出",t.append(e,i),gd(t)}const hP=90,dP=170,fP=8;function pP(n,t,e){if(ft||n.destroyed||n.brokenUp||e<n.heatFxAt)return;const i=-Math.sin(n.facing)*.35,s=-Math.cos(n.facing)*.35;if(n.overheated){n.heatFxAt=e+hP;const r=new L(n.pos.x+i,t+1.25,n.pos.z+s);Ti("smoke",r,1100,.7,2.2,2829360,void 0,{opacity:.6,riseSpeed:.8})||Me(r,6119528,2,.6,950,-1.1,!0)}else if(n.altitude<=0&&n.thrust===0&&n.heat>fP){n.heatFxAt=e+dP;const r=new L(n.pos.x+i*.5,t+1.6,n.pos.z+s*.5);Ti("smoke",r,900,.45,1.2,14674160,void 0,{opacity:.35,riseSpeed:.6})||Me(r,15002610,1,.3,650,-.9,!0)}}const mP=new yt(3531007),gP=new yt(16751164),_P=new yt(16747039),xP=new yt(16720916);function vP(n,t,e){const i=We.clamp((t-40)/(Ra-40),0,1),s=We.clamp((t-Ra)/(no-Ra),0,1);e.copy(n?mP:gP).lerp(_P,i).lerp(xP,s)}function MP(n){const t=We.clamp(n/no,0,1);return`hsl(${Math.round(205*(1-t))}, 90%, ${Math.round(58-6*t)}%)`}const Gc=mn("battle-hp"),Tl=[],yP=100;let Xm=0;function SP(){if(!(Tl.length===0||ve<Xm)){Xm=ve+yP;for(const n of Tl)Q_(n)}}function Q_(n){const{fighter:t,gauge:e,bar:i,value:s}=n,r=Math.round(t.heat),a=!t.overheated&&t.heat>=Ra,o=n.heat!==r,l=n.overheated!==t.overheated;o&&(n.heat=r,i.style.width=`${Math.round(r/no*100)}%`,i.style.background=MP(r)),n.hot!==a&&(n.hot=a,e.classList.toggle("hot",a)),l&&(n.overheated=t.overheated,e.classList.toggle("oh",t.overheated)),(l||o&&!t.overheated)&&(s.textContent=t.overheated?"OH":String(r),e.setAttribute("aria-label",t.overheated?`熱 オーバーヒート(${Hh}以下で回復)`:`熱 ${r}`))}function $m(n,t,e){if(n.brokenUp)return;const i=n.pos.clone();i.y=.12,e&&t<rg&&B_(n,t);const s=GT(t);!s||!ue||n.destroyed||(Me(i,15261394,12,2.6,600,-.6,!0),Me(i,16757575,8,3,380,8),s==="destroyed"?(oe(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-t)} → <span class="dmg">撃破</span>`,"impact"),Ja(n,"ground-crash")):(oe(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-t)}`,"impact"),Md(n)))}const bP=new L,EP=new L,TP=new L,AP=new L;function wP(n,t,e,i){if(!ue||$i||n.brokenUp||t.brokenUp)return;const s=TP.set(n.pos.x,n.altitude,n.pos.z),r=AP.set(t.pos.x,t.altitude,t.pos.z),{dist:a,t:o,closing:l}=Vh(e,s,i,r),c={x:n.vx,y:n.vy,z:n.vz},u={x:t.vx,y:t.vy,z:t.vz},h=Math.hypot(c.x-u.x,c.y-u.y,c.z-u.z);if(!BT(a,h,l,ye,oh))return;oh=ye;const d=Wh(e,s,i,r,Gh)??o,p=(v,w)=>({x:v.x+(w.x-v.x)*d,y:v.y+(w.y-v.y)*d,z:v.z+(w.z-v.z)*d}),g=p(e,s),_=p(i,r),f=kT(g,c,_,u);for(const[v,w,M]of[[n,f.pa,f.va],[t,f.pb,f.vb]])v.pos.x=w.x,v.pos.z=w.z,v.altitude=Math.max(0,w.y),v.pos.y=v.altitude,v.vx=M.x,v.vy=M.y,v.vz=M.z,ja(v.pos);const m=new L((g.x+_.x)/2,(g.y+_.y)/2+1.2,(g.z+_.z)/2);if(Me(m,16769696,18,5,520,8),Me(m,6285567,10,3.5,420,6),zT(h))oe(`💥 高速衝突！ 相対速度 ${Math.round(h)} → <span class="dmg">両機撃破</span>`,"impact"),Ja(n,"mutual-crash"),Ja(t,"mutual-crash");else{oe(`💥 衝突！ 相対速度 ${Math.round(h)} → 両機とも制御を失った`,"impact");for(const v of[n,t])Md(v),j_(v)}}function qm(n){if(!ue||!Ht)return;const t=WT(Ht[0].destroyed,Ht[1].destroyed);t&&(E_=n,QL(t))}function Km(n,t,e){let i=n.pos.x-t.pos.x,s=n.pos.z-t.pos.z,r=Math.hypot(i,s);if(r>=La)return;r<1e-4?(i=Math.cos(n.facing),s=-Math.sin(n.facing),r=0):(i/=r,s/=r);const a=Math.min((La-r)/2,aL*e);if(n.pos.x+=i*a,n.pos.z+=s*a,t.pos.x-=i*a,t.pos.z-=s*a,n.pos.y<=.3&&t.pos.y<=.3){const o=n.vel.x*i+n.vel.z*s;o<0&&(n.vel.x-=i*o,n.vel.z-=s*o);const l=t.vel.x*i+t.vel.z*s;l>0&&(t.vel.x-=i*l,t.vel.z-=s*l);const c=n.vx*i+n.vz*s;c<0&&(n.vx-=i*c,n.vz-=s*c);const u=t.vx*i+t.vz*s;u>0&&(t.vx-=i*u,t.vz-=s*u);const h=Math.max(0,(La-(r+a*2))/2);n.pos.x+=i*h,n.pos.z+=s*h,t.pos.x-=i*h,t.pos.z-=s*h}ja(n.pos),ja(t.pos),El(n),El(t)}function tx(n,t=new L){const e=n*n*(3-2*n),i=-.55+e*1.25,s=80-e*11,r=18+e*17;return t.set(Math.sin(i)*s,r,Math.cos(i)*s)}const ex=[.3,1.3,2.35],lh=[.8,1.5,2],RP=[0,1].map(()=>{const n=ex.map(()=>new L);return{standing:n,all:[...n,...lh.map(()=>new L)]}}),CP=new L,IP=new L,LP=new L,PP=new L,DP=new L;function Os(n){const{standing:t,all:e}=RP[n.isPlayer?0:1];for(let r=0;r<t.length;r++)t[r].copy(n.pos),t[r].y+=ex[r];if(!n.doll.isFallen)return t;const i=-Math.sin(n.facing),s=-Math.cos(n.facing);for(let r=0;r<lh.length;r++){const a=lh[r];e[t.length+r].set(n.pos.x+i*a,n.pos.y+.35,n.pos.z+s*a)}return e}function yd(n,t){Ko+=(n-Ko)*(1-Math.exp(-4*t)),Math.abs(ge.fov-Ko)>.01&&(ge.fov=Ko,ge.updateProjectionMatrix())}function NP(n){if(!Ht)return;const[t,e]=Ht,i=ve,s=Qi,r=ge.aspect;let a=null,o=1/0;for(const y of js){if(y.owner!==e||y.target!==t||!y.state.locked)continue;const S=Math.hypot(y.state.pos.x-t.pos.x,y.state.pos.y-t.altitude-Le,y.state.pos.z-t.pos.z);S<o&&(o=S,a=y)}Sn=CR(Sn,i,a!==null);const l=Sn.shot==="foeCut"?e:t;_a=BR(_a,l.pendingAttack!==null,n);const c=Ai(t,e);ma+=(c-ma)*(1-Math.exp(-1.5*n));const u=_i(t.pos),h=_i(e.pos),d=LR(c,n),p=Ca(u,h),g=Ca(h,u);je.meYaw=Np(je.meYaw,p.yaw,d),je.mePitch+=(p.pitch-je.mePitch)*d,je.foeYaw=Np(je.foeYaw,g.yaw,d),je.foePitch+=(g.pitch-je.foePitch)*d;let _=Sn.shot,f,m=s.fovBase,v=[...Os(t),...Os(e)],w=[u,h];const M=Lr,R=Pr;if(Sn.shot==="killcam"&&M&&R)if(M.destroyed&&R.destroyed){_="killcam-draw";const y={x:(t.pos.x+e.pos.x)/2,y:(t.pos.y+e.pos.y)/2,z:(t.pos.z+e.pos.z)/2},S=We.clamp(6+c*.9,7,120);f=Up(y,nh+(i-Sn.since)/5200,S,2+c*.15),v=[u,h],w=void 0}else{const y=_i(M.pos),S=_i(R.pos),I=IR(Sn,i,R.brokenUp);if(_=`killcam-${I}`,I==="follow"){const N=Ca(y,S);w=[y,S],f=Bo(M.pos,R.pos,N.yaw,N.pitch,Oo(AR,r),w),v=[...Os(M),...R.brokenUp?[S]:Os(R)]}else f=Up(M.pos,nh+(i-Sn.since)/5200,4.7,-.45),v=Os(M),w=void 0}else if(Sn.shot==="missileCut"&&a)yr!==_?la.set(a.state.pos.x,a.state.pos.y,a.state.pos.z):la.lerp(a.state.pos,1-Math.exp(-10*n)),w=[{x:la.x,y:la.y,z:la.z},u],f=Bo(e.pos,t.pos,je.foeYaw,je.foePitch,Oo(Lp,r),w),v=[w[0],...Os(t)];else if(Sn.shot==="foeCut"||Sn.shot==="missileCut"){_="foeCut",w=[h,u];const y=Oo(Lp,r);y.back*=1-s.dollyAmount*_a,f=Bo(e.pos,t.pos,je.foeYaw,je.foePitch,y,w)}else{_="base";const y=Math.max(_a,wR(Sn,i)),S=id((ma-12)/48),I=(6.2+Math.min(ma,60)*.2)*(1-.06*y);m=50-16*S-1.5*y;const N=Oo({back:I,height:1.3+I*.2,shoulder:1.5},r);f=Bo(t.pos,e.pos,je.meYaw,je.mePitch,N,w)}const A=OR(f,v,m,r,w);ga+=(A-ga)*(1-Math.exp(-(A>ga?10:1.2)*n));const x=Vg(f,ga,w);if(_!==yr){const y={pos:{x:Ge.x,y:Ge.y,z:Ge.z},look:{x:on.x,y:on.y,z:on.z}};Sr=yr&&!NR(y,x)?y:null,Lm=i,Pm=_.startsWith("killcam")?s.killcamBlendMs:s.blendMs,yr=_}let E=x;if(Sr){const y=DR(i,Lm,Pm);y>=1?Sr=null:E=UR(Sr,x,y)}Ge.set(E.pos.x,E.pos.y,E.pos.z),on.set(E.look.x,E.look.y,E.look.z),yd(m,n),ge.position.copy(Ge),ge.lookAt(on),ge.updateMatrixWorld()}function UP(n,t){const e=Ks==="immersive"&&Ht!==null;Ht?e?NP(t):OP(n,t):FP(t);let i=Ge.distanceTo(on);if(e&&Ht)for(const s of Ht)i=Math.max(i,Ge.distanceTo(s.pos));if(Hs&&(Hs.fog.near=26+i*.55,Hs.fog.far=Hs.fog.near+190,Hs.update(Ge,on,ve/1e3)),qn>0){const s=1-(ve-ro)/vL;if(s<=0)qn=0;else{const r=qn*s,a=new L().setFromMatrixColumn(ge.matrixWorld,0),o=new L().setFromMatrixColumn(ge.matrixWorld,1),l=a.multiplyScalar(Math.sin(ve*.09)*r).addScaledVector(o,Math.cos(ve*.13)*r*.7);ge.position.copy(Ge).add(l),ge.lookAt(on.clone().add(l))}}if(Ht)for(const{guardField:s}of Ht){if(!(s!=null&&s.mesh.visible))continue;const r=ge.position.distanceTo(s.mesh.position);s.cameraFade.value=We.smoothstep(r,2.5,6)}}function FP(n){yd(40,n);const t=ve/9e3+.9;on.set(ni.x,1.55,ni.z),Ge.set(ni.x+Math.sin(t)*6.6,1.15+Math.sin(ve/5200)*.25,ni.z+Math.cos(t)*6.6),ge.position.copy(Ge),ge.lookAt(on),ge.updateMatrixWorld()}function OP(n,t){yd(Qi.fovBase,t);const e=PP,i=DP;let s=2.4;if(Ht){const[r,a]=Ht,o=LP.copy(r.pos).add(a.pos).multiplyScalar(.5);Pa+=(o.y-Pa)*(1-Math.exp(-1.5*t)),o.y=Pa;const l=Ai(r,a);if(ud&&Lr){const u=(Pr?Math.atan2(Lr.pos.x-Pr.pos.x,Lr.pos.z-Pr.pos.z):0)+.9+n/5200,h=Math.min(1,Math.max(0,(n-E_)/6e3)),d=We.clamp(8+l*.9-h*.8,7,120);e.set(Math.sin(u)*d,3+l*.15,Math.cos(u)*d).add(o),i.copy(o),i.y+=.95}else if($i)tx(Math.min(1,n/fd),e).add(o),i.copy(o),i.y+=1.05,s=7;else{const c=Math.sin(n/11e3)*.75+Math.sin(n/4700)*.18+.65,u=We.clamp(18+l*.55,24,120),h=u*.88,d=u*.45;e.set(Math.sin(c)*h,d,Math.cos(c)*h).add(o),e.y+=Math.sin(n/1900)*.06,i.copy(o),i.y+=1.05}}else e.copy(Ge),i.copy(on);if(Ge.lerp(e,1-Math.exp(-s*t)),on.lerp(i,1-Math.exp(-3.2*t)),ge.position.copy(Ge),ge.lookAt(on),Ht){ge.updateMatrixWorld();for(let r=0;r<6;r++){let a=!1;for(const l of Ht){for(const c of Os(l)){const u=CP.copy(c).project(ge);if(Math.abs(u.x)>.82||u.y>.82||u.y<-.88||u.z>1){a=!0;break}}if(a)break}if(!a)break;const o=IP.copy(Ge).sub(on).normalize();Ge.addScaledVector(o,1.6),Ge.y+=.2,ge.position.copy(Ge),ge.lookAt(on),ge.updateMatrixWorld()}}}function Ym(n){if(n.resolved)return;n.resolved=!0;const t=n.target;if(!ue||t.destroyed)return;const e=s=>oe(`${n.owner.cfg.name} の${n.label} → ${s} ${n.reasonHtml}`),i=new L(t.pos.x,t.altitude+Le,t.pos.z);if(n.guard&&n.nearest<=Rg)Me(i,10482175,4,1.2,300,3),J2(),e(`${t.cfg.name} はガードで受け流した`);else if(n.nearest<=oL){h_();const s=Math.hypot(t.vx,t.vz)>3;e(s?`${t.cfg.name} は動いて射線を外した`:"わずかに逸れた")}else e("外れた")}function BP(n,t,e,i,s){const r=n.target,a=r.guardField;if(!a||n.guardImpactShown||!r.guarding||r.brokenUp)return;const o={x:r.pos.x,y:Z_(r,ye)+H_,z:r.pos.z},l=t.x-o.x,c=t.y-o.y,u=t.z-o.z;if(l*l+c*c+u*u<Dr*Dr)return;const h=Wh(t,e,o,o,Dr);if(h===null||h>i)return;const d=new L(t.x+(e.x-t.x)*h,t.y+(e.y-t.y)*h,t.z+(e.z-t.z)*h);if(s&&ai(t.x,t.y,t.z,d.x,d.y,d.z,kl))return;const p=new L(d.x-o.x,d.y-o.y,d.z-o.z).normalize();p.x*n.vel.x+p.y*n.vel.y+p.z*n.vel.z>=0||(n.guardImpactShown=!0,a.hits[a.nextHit].set(p.x,p.y,p.z,ye*.001),a.nextHit=(a.nextHit+1)%a.hits.length,Ti("impact",d,260,.9,1.7,12576511),lt==null||lt.flash(d,140,.5,2.2,12576511,.8))}function zP(n,t){if(t<=0)return!0;const e=n.target,i={x:n.pos.x,y:n.pos.y,z:n.pos.z},s={x:i.x+n.vel.x*t,y:i.y+n.vel.y*t,z:i.z+n.vel.z*t};n.traveled+=Math.hypot(n.vel.x,n.vel.y,n.vel.z)*t;let r=Ys(e);const a=ue&&!e.destroyed,o=Aw(n.guard&&!ji(e,ye),e.facing,n.vel);let l=bp(i,s,n.tgtPrev,r,a?o:-1,n.traveled);if(n.nearest=Math.min(n.nearest,Vh(i,s,n.tgtPrev,r).dist),n.tgtPrev=r,(l==null?void 0:l.kind)==="hit"&&L_(e,n.owner,i,n.vel,n.label)&&(r=Ys(e),n.tgtPrev=r,n.resolved=!0,l=bp(i,s,r,r,o,n.traveled)),a&&e.guardField){const c=(l==null?void 0:l.kind)==="hit"?l.t:s.y<=0&&i.y>0?i.y/(i.y-s.y):1;BP(n,i,s,c,(l==null?void 0:l.kind)==="tower")}if((l==null?void 0:l.kind)==="hit"){n.resolved=!0;const c=xd(n.owner,e,u=>oe(`${n.owner.cfg.name} の${n.label} → ${u} ${n.reasonHtml}`),"projectile");return ft==null||ft.projectileEnd(Ie(n.owner),n.simState,c,n.nearest),c&&n.simBurst!==void 0&&(ft==null||ft.burstKill(Ie(n.owner),n.simBurst)),!1}if(l&&(ft==null||ft.projectileEnd(Ie(n.owner),n.simState,!1,n.nearest)),(l==null?void 0:l.kind)==="tower"){const c=l.obstacle,u=Math.hypot(i.x-c.x,i.z-c.z)||1,h=new L(c.x+(i.x-c.x)/u*c.r,i.y,c.z+(i.z-c.z)/u*c.r);return Ti("impact",h,360,1.3,2.6,16764826),Me(h,n.color,8,2.4,320,4),Me(h,Ya,3,.9,700,-.4,!0),!n.resolved&&ue&&oe(`${n.owner.cfg.name} の${n.label}は障害物に阻まれた`),n.resolved=!0,!1}if(l){if(l.kind==="ground"){const c=new L(s.x,.05,s.z);Ti("impact",c,320,1.1,2.2,16764826),Me(c,n.color,5,1.8,280,4),Me(c,Ya,3,1,700,-.4,!0)}return Ym(n),!1}return!n.resolved&&(s.x-r.x)*n.vel.x+(s.y-r.y)*n.vel.y+(s.z-r.z)*n.vel.z>0&&Ym(n),n.pos.set(s.x,s.y,s.z),!0}function kP(n,t){PL(n,t),C_(Js,e=>zP(e,t))}function HP(){if(!ue||!Ht)return!1;for(const n of Js){const t=n.target;if(!n.resolved&&!t.destroyed&&Em(t.lamp.lamps,bl(t,ye)))return!0}for(const n of js){const t=n.target;if(n.state.locked&&!t.destroyed&&Em(t.lamp.lamps,bl(t,ye)))return!0}return!1}let Gs=null;const Nr=De?null:new ResizeObserver(([n])=>{var i;const t=Gs;if(!t||(n==null?void 0:n.target)!==t.el)return;const e=(i=n.borderBoxSize)==null?void 0:i[0];e?(t.margin.x=e.inlineSize/2+6,t.margin.y=e.blockSize+6):(t.margin.x=t.el.offsetWidth/2+6,t.margin.y=t.el.offsetHeight+6)});function Sd(){Gs&&(Nr==null||Nr.unobserve(Gs.el),Gs.el.remove(),Gs=null)}function GP(n,t,e){if(De||ve<Zi)return;Sd(),Zi=ve+Tm;const i=document.createElement("div");i.className=`gambit-card ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="gc-who",s.textContent=`⚙ ${n.isPlayer?"":"相手 "}${n.cfg.name}`;const r=document.createElement("div");r.className="gc-text",r.textContent=jI(t,e),i.append(s,r),i.style.visibility="hidden",i.style.animationDuration=`${Tm}ms`,md.appendChild(i),Gs={fighter:n,el:i,until:Zi,margin:{x:0,y:0},x:NaN,y:NaN},Nr==null||Nr.observe(i,{box:"border-box"})}const Zm=new L,VP={x:0,y:0,visible:!1};function WP(){const n=Gs;if(!n)return;if(ve>=n.until){Sd();return}if(n.margin.x===0)return;const t=n.fighter;Zm.set(t.pos.x,t.altitude+Le+1.6,t.pos.z).project(ge);const e=QI(Zm,V_,W_,n.margin,VP),i=e.visible?"visible":"hidden";if(n.el.style.visibility!==i&&(n.el.style.visibility=i),!e.visible)return;const s=Math.round(e.x),r=Math.round(e.y);s===n.x&&r===n.y||(n.x=s,n.y=r,n.el.style.translate=`${s}px ${r}px`)}const Bi=new L;function XP(n,t){const e=n.pendingAttack;if(!lt||!e||!ue||n.destroyed)return;const i=Ka(n),s=tL(t,e.start,n.windupUntil);n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(Bi):Bi.set(n.pos.x,n.altitude+Le,n.pos.z),lt.glow(Bi.x,Bi.y,Bi.z,.5+s*1.6,i,.35+s*.6);const r=e.target,a=nL(n.cfg.weapon,Bi,Ys(r),e.lockVel,{x:r.vx,y:r.vy,z:r.vz});if(!a)return;const o=eL(s);lt.beam(a.x,a.y,a.z,Bi.x,Bi.y,Bi.z,o.width*2.4,i,o.opacity*.8,1),lt.glow(a.x,a.y,a.z,.3+o.width*5,i,o.opacity);const l=r.altitude+Le;lt.glow(r.pos.x,l,r.pos.z,5.4-s*3.5,i,.22+s*.7,.05),s>.6&&lt.glow(r.pos.x,l,r.pos.z,1.9+(1-s)*2,16777215,(s-.6)*1.6,.08)}function $P(n){if(lt){for(const t of Js){const e=Math.hypot(t.vel.x,t.vel.y,t.vel.z)||1,i=lL/e,s=t.pos.x-t.vel.x*i,r=t.pos.y-t.vel.y*i,a=t.pos.z-t.vel.z*i;lt.beam(t.pos.x,t.pos.y,t.pos.z,s,r,a,.42,t.color,.6),lt.beam(t.pos.x,t.pos.y,t.pos.z,s,r,a,.13,16777215,.95),lt.glow(t.pos.x,t.pos.y,t.pos.z,1,t.color,.9)}for(const t of js){const{pos:e,vel:i}=t.state,r=1.1/(Math.hypot(i.x,i.y,i.z)||1);lt.beam(e.x,e.y,e.z,e.x-i.x*r,e.y-i.y*r,e.z-i.z*r,.22,t.owner.isPlayer?14678271:16769216,.95,.5),lt.glow(e.x-i.x*r,e.y-i.y*r,e.z-i.z*r,.9,16752704,.85)}if(Ht){for(const e of Ht){if(e.brokenUp)continue;const i=Ka(e);lt.groundRing(e.pos.x,e.pos.z,2.3,i,e.destroyed?.1:.5,.82,.07),e.glow>.01&&lt.glow(e.pos.x,e.pos.y+1.2,e.pos.z,2.8,i,e.glow),XP(e,n)}const t=Ht[1];if(ue&&Ks==="immersive"&&!t.destroyed){const e=ge.position.distanceTo(t.pos);lt.glow(t.pos.x,t.pos.y+3.2,t.pos.z,Math.max(.22,e*.015),_d,.9)}}for(const t of Hl){const e=.85+Math.sin(n*.05)*.15;lt.glow(t.f.pos.x,t.f.pos.y+.3,t.f.pos.z,(t.landed?1.3:2.2)*e,16747066,.9)}}}function qP(){al=g_(),pa=1,Sd()}const Jm=mn("fps-display");let xa=null,Vc=0,va=0,Ma=0,ya=0;const KP=19;De||document.addEventListener("visibilitychange",()=>{xa=null,va=0,Ma=0,ya=0});function YP(n){if(xa===null){xa=Vc=n;return}va++,Ma=Math.max(Ma,n-Vc),Vc=n;const t=n-xa;if(t<1e3)return;const e=`FPS ${Math.round(va*1e3/t)} · 最悪 ${Ma.toFixed(1)} ms`;Jm.textContent!==e&&(Jm.textContent=e),ML&&n>6e3&&t/va>KP?(ya++,ya>=2&&Fc<T_.length-1&&(Fc++,ya=0,Zs.setPixelRatio(A_(Fc)),vd())):ya=0,xa=n,va=0,Ma=0}let Wc=0;function nx(n){requestAnimationFrame(nx),YP(n);const t=Math.min(.1,Wc>0?(n-Wc)/1e3:.016);Wc=n,ve=n,al=YI(al,HP());const e=ZI({realNow:n,hitstopUntil:hd,gambitStopUntil:0,koSlowUntil:dd,koSlowRate:xL,decisiveSlow:al.active});pa=e===0?0:pa+(e-pa)*(1-Math.exp(-t*12));const i=t*pa;lt==null||lt.begin(),ix(i),lt==null||lt.update(i),$P(ye),lt==null||lt.commit(),xs==null||xs.update(n),SP(),UP(ye,t),WP(),Zs.render(fn,ge)}function ix(n){ye+=n*1e3;const t=ye;if($i&&t>=fd&&($i=!1),ue&&Ht&&!$i){for(let e=0;e<Ht.length;e++){const i=Ht[e];if(wL(i,t),RL(i,t),i.feint&&!i.feint.cut&&t>=i.feint.cutAt&&!i.destroyed){jL(i,Ht[1-e],t);continue}if(i.pendingAttack){t>=i.windupUntil&&JL(i,t);continue}if(i.destroyed||ji(i,t))continue;const s=Ht[1-e],r=FL(i,s,t);if(r){Fm(i,s,t,r);continue}!i.duelCover&&!i.duelFlanking&&!i.heatCooling&&zL(i,s,t)||t>=i.nextActAt&&Fm(i,s,t,null)}qm(t)}if(kP(t,n),Ht){const[e,i]=Ht,s=bP.set(e.pos.x,e.altitude,e.pos.z),r=EP.set(i.pos.x,i.altitude,i.pos.z);Vm(e,i,t,n),Vm(i,e,t,n),wP(e,i,s,r),$i||qm(t)}EL(t)}De||requestAnimationFrame(nx);function sx(n,t){const e=n.evadeWin,i=t<n.rushUntil||n.dashFromRush&&t<n.dashUntil;return AI({speed:Math.hypot(n.vx,n.vy,n.vz),evadeElapsedMs:ed(e,t)!==0&&e?t-e.startMs:null,jumpElapsedMs:t<n.jumpUntil?t-(n.jumpUntil-b_):null,dashElapsedMs:!n.dashFromRush&&t<n.dashUntil?t-n.dashStartAt:null,guarding:n.guarding&&!ji(n,t),rushing:i})}function rx(n,t,e){var u,h;if(!ft||ft.hasFirstShot)return;const i=Ai(n,t),s=n.pos.x-t.pos.x,r=n.altitude-t.altitude,a=n.pos.z-t.pos.z,o=i>1e-6?(t.vx*s+t.vy*r+t.vz*a)/i:0,l=e<t.rushUntil||t.dashFromRush&&e<t.dashUntil;let c=0;if(e<t.rushUntil&&ed(t.evadeWin,e)===0){const d=((u=t.engage)==null?void 0:u.kind)==="shoot"?t.engage.range:null,p=((h=io(n.cfg.weapon,n.fireBand))==null?void 0:h.max)??null;c=Ug(Ji(t,n),so(t.cfg.weapon,t.rangeBand,d),p)}ft.firstShotKinematics({by:Ie(n),distW:i,projectileSpeed:Xt[n.cfg.weapon].projectileSpeed,targetClosingSpeed:o,targetRushing:l,targetTiltAngle:c})}function ZP(){return ad}function JP(n,t){const e=Math.random;Math.random=to(t);const i=new OI;try{ae.wins=Bs[n].minWins,ft=i,ad=null;const{me:s,rival:r}=K_();for(;ue&&ye<m_;)ix(p_);const a=ue?null:ZP();ue=!1;for(const l of Js)i.projectileEnd(Ie(l.owner),l.simState,!1,l.nearest);const o=i.finish({rank:n,seed:t,result:a??"timeout",durationSec:Math.round(ye)/1e3,playerWeapon:s.cfg.weapon,rivalWeapon:r.cfg.weapon,rivalName:r.cfg.name,volley:{player:s.volley,rival:r.volley},lampsLeft:{player:s.lamp.lamps,rival:r.lamp.lamps}});return o.duelTactics={player:s.duelTactics,rival:r.duelTactics},me&&(o.timeline={decisions:me.decisions,hits:me.hits}),o}finally{ft=null,G_(),Math.random=e}}function jm(n){const t=document.createElement("pre");t.id="sim-results",t.textContent=JSON.stringify(n,null,2),document.body.prepend(t),window.__simResults=n,window.__simDone=!0}function jP(n){if(!n.ok){jm({version:1,params:null,error:n.error,battles:[],summary:[]});return}const t=n.params,e=document.createElement("pre");e.id="sim-progress",document.body.prepend(e);const i=[],s=r=>{if(r>=t.battles){e.textContent=`計測完了 ${t.battles}/${t.battles}`,jm({version:1,params:{...t,dtSec:p_,timeLimitSec:m_/1e3},battles:i,summary:VI(i)});return}i.push(JP(t.rank,t.seed+r>>>0)),e.textContent=`計測中 ${r+1}/${t.battles}`,window.setTimeout(()=>s(r+1),0)};e.textContent=`計測中 0/${t.battles}`,window.setTimeout(()=>s(0),0)}ju?(mn("app").hidden=!0,document.body.classList.add("sim-mode"),jP(ju)):(vd(),rd("idle"),q_(),nP(),M_());export{vl as I,vm as N,sd as W};
