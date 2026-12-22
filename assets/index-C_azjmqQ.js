var Bx=Object.defineProperty;var kx=(n,e,t)=>e in n?Bx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Q=(n,e,t)=>kx(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ih="187",Hx=0,cf=1,Gx=2,za=1,Vx=2,Ta=3,Ls=0,Sn=1,jn=2,Ur=0,Fr=1,Ti=2,uf=3,hf=4,Wx=5,Rr=100,Xx=101,$x=102,qx=103,Yx=104,Kx=200,Zx=201,Jx=202,jx=203,L0=204,P0=205,Qx=206,ev=207,tv=208,nv=209,iv=210,sv=211,rv=212,av=213,ov=214,pu=0,mu=1,gu=2,Za=3,_u=4,xu=5,vu=6,Mu=7,Dh=0,lv=1,cv=2,ns=0,I0=1,D0=2,N0=3,U0=4,F0=5,O0=6,z0=7,df="attached",uv="detached",B0=300,qr=301,Ja=302,dc=303,fc=304,ir=1e3,Ai=1001,Cl=1002,Zt=1003,k0=1004,Aa=1005,an=1006,ml=1007,ui=1008,Hn=1009,H0=1010,G0=1011,ja=1012,Nh=1013,Pi=1014,Qn=1015,Ii=1016,Uh=1017,Fh=1018,Yr=1020,V0=35902,W0=35899,X0=1021,$0=1022,hi=1023,Ps=1026,bs=1027,Oh=1028,zh=1029,sr=1030,Bh=1031,kh=1033,gl=33776,_l=33777,xl=33778,vl=33779,yu=35840,Su=35841,bu=35842,Eu=35843,Tu=36196,Au=37492,wu=37496,Ru=37488,Cu=37489,Ll=37490,Lu=37491,Pu=37808,Iu=37809,Du=37810,Nu=37811,Uu=37812,Fu=37813,Ou=37814,zu=37815,Bu=37816,ku=37817,Hu=37818,Gu=37819,Vu=37820,Wu=37821,Xu=36492,$u=36494,qu=36495,Yu=36283,Ku=36284,Pl=36285,Zu=36286,Qa=2300,eo=2301,pc=2302,ff=2303,pf=2400,mf=2401,gf=2402,hv=2500,dv=0,q0=1,Ju=2,fv=3200,Il=0,pv=1,ys="",qt="srgb",Vn="srgb-linear",Dl="linear",mt="srgb",mc=7680,mv=519,gv=512,_v=513,xv=514,Y0=515,vv=516,Mv=517,K0=518,Z0=519,J0=35044,j0=35048,_f="300 es",di=2e3,to=2001;function yv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bv(){const n=no("canvas");return n.style.display="block",n}const xf={};function Nl(...n){const e="THREE."+n.shift();console.log(e,...n)}function Q0(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=Q0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=Q0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Or(...n){const e=n.join(" ");e in xf||(xf[e]=!0,Ie(...n))}function Ev(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Tv={[pu]:pu,[gu]:vu,[_u]:_u,[Za]:xu,[mu]:mu,[vu]:gu,[Mu]:Mu,[xu]:Za};class lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vf=1234567;const Ba=Math.PI/180,Kr=180/Math.PI;function Oi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Hh(n,e){return(n%e+e)%e}function Av(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function wv(n,e,t){return n!==e?(t-n)/(e-n):0}function ka(n,e,t){return(1-t)*n+t*e}function Rv(n,e,t,i){return ka(n,e,1-Math.exp(-t*i))}function Cv(n,e=1){return e-Math.abs(Hh(n,e*2)-e)}function Lv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Iv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dv(n,e){return n+Math.random()*(e-n)}function Nv(n){return n*(.5-Math.random())}function Uv(n){n!==void 0&&(vf=n);let e=vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fv(n){return n*Ba}function Ov(n){return n*Kr}function zv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Bv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function eg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kv(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gh(n,e){if(e.constructor===Float32Array)return n;const t=Yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Vh(n,e){if(e.constructor===Float32Array)return n;const t=Yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Rn={DEG2RAD:Ba,RAD2DEG:Kr,generateUUID:Oi,clamp:tt,euclideanModulo:Hh,mapLinear:Av,inverseLerp:wv,lerp:ka,damp:Rv,pingpong:Cv,smoothstep:Lv,smootherstep:Pv,randInt:Iv,randFloat:Dv,randFloatSpread:Nv,seededRandom:Uv,degToRad:Fv,radToDeg:Ov,isPowerOfTwo:zv,ceilPowerOfTwo:Bv,floorPowerOfTwo:eg,setQuaternionFromProperEuler:kv,normalize:Vh,denormalize:Gh},qd=class qd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qd.prototype.isVector2=!0;let Je=qd;class Mn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*_;f<0&&(d=-d,p=-p,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){const v=Math.acos(f),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+_*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+_*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Yd=class Yd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yd.prototype.isVector3=!0;let P=Yd;const gc=new P,Mf=new Mn,Kd=class Kd{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],f=s[3],m=s[6],v=s[1],w=s[4],M=s[7],R=s[2],A=s[5],x=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*f+o*w+l*A,r[6]=a*m+o*M+l*x,r[1]=c*_+u*v+h*R,r[4]=c*f+u*w+h*A,r[7]=c*m+u*M+h*x,r[2]=d*_+p*v+g*R,r[5]=d*f+p*w+g*A,r[8]=d*m+p*M+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kd.prototype.isMatrix3=!0;let Be=Kd;const _c=new Be,yf=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hv(){const n={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Dl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vn]:{primaries:e,whitePoint:i,transfer:Dl,toXYZ:yf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:yf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}const et=Hv();function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let dr;class Gv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{dr===void 0&&(dr=no("canvas")),dr.width=e.width,dr.height=e.height;const s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=dr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=no("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(is(t[i]/255)*255):t[i]=is(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vv=0;class Wh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Wv=0;const vc=new P;class jt extends lr{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=Ai,s=Ai,r=an,a=ui,o=hi,l=Hn,c=jt.DEFAULT_ANISOTROPY,u=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Oi(),this.name="",this.source=new Wh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=B0;jt.DEFAULT_ANISOTROPY=1;const Zd=class Zd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,M=(p+1)/2,R=(m+1)/2,A=(u+d)/4,x=(h+_)/4,S=(g+f)/4;return w>M&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zd.prototype.isVector4=!0;let vt=Zd;class Xv extends lr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends Xv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class tg extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $v extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ql=class ql{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,f)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qv,e,Yv)}lookAt(e,t,i){const s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),us.crossVectors(i,Fn),us.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),us.crossVectors(i,Fn)),us.normalize(),Co.crossVectors(Fn,us),s[0]=us.x,s[4]=Co.x,s[8]=Fn.x,s[1]=us.y,s[5]=Co.y,s[9]=Fn.y,s[2]=us.z,s[6]=Co.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],f=i[10],m=i[14],v=i[3],w=i[7],M=i[11],R=i[15],A=s[0],x=s[4],S=s[8],y=s[12],E=s[1],C=s[5],N=s[9],z=s[13],I=s[2],X=s[6],H=s[10],B=s[14],te=s[3],O=s[7],k=s[11],Y=s[15];return r[0]=a*A+o*E+l*I+c*te,r[4]=a*x+o*C+l*X+c*O,r[8]=a*S+o*N+l*H+c*k,r[12]=a*y+o*z+l*B+c*Y,r[1]=u*A+h*E+d*I+p*te,r[5]=u*x+h*C+d*X+p*O,r[9]=u*S+h*N+d*H+p*k,r[13]=u*y+h*z+d*B+p*Y,r[2]=g*A+_*E+f*I+m*te,r[6]=g*x+_*C+f*X+m*O,r[10]=g*S+_*N+f*H+m*k,r[14]=g*y+_*z+f*B+m*Y,r[3]=v*A+w*E+M*I+R*te,r[7]=v*x+w*C+M*X+R*O,r[11]=v*S+w*N+M*H+R*k,r[15]=v*y+w*z+M*B+R*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15],v=l*p-c*d,w=o*p-c*h,M=o*d-l*h,R=a*p-c*u,A=a*d-l*u,x=a*h-o*u;return t*(_*v-f*w+m*M)-i*(g*v-f*R+m*A)+s*(g*w-_*R+m*x)-r*(g*M-_*A+f*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],v=t*o-i*a,w=t*l-s*a,M=t*c-r*a,R=i*l-s*o,A=i*c-r*o,x=s*c-r*l,S=u*_-h*g,y=u*f-d*g,E=u*m-p*g,C=h*f-d*_,N=h*m-p*_,z=d*m-p*f,I=v*z-w*N+M*C+R*E-A*y+x*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/I;return e[0]=(o*z-l*N+c*C)*X,e[1]=(s*N-i*z-r*C)*X,e[2]=(_*x-f*A+m*R)*X,e[3]=(d*A-h*x-p*R)*X,e[4]=(l*E-a*z-c*y)*X,e[5]=(t*z-s*E+r*y)*X,e[6]=(f*M-g*x-m*w)*X,e[7]=(u*x-d*M+p*w)*X,e[8]=(a*N-o*E+c*S)*X,e[9]=(i*E-t*N-r*S)*X,e[10]=(g*A-_*M+m*v)*X,e[11]=(h*M-u*A-p*v)*X,e[12]=(o*y-a*C-l*S)*X,e[13]=(t*C-i*y+s*S)*X,e[14]=(_*w-g*R-f*v)*X,e[15]=(u*R-h*w+d*v)*X,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,_=a*u,f=a*h,m=o*h,v=l*c,w=l*u,M=l*h,R=i.x,A=i.y,x=i.z;return s[0]=(1-(_+m))*R,s[1]=(p+M)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+m))*A,s[6]=(f+v)*A,s[7]=0,s[8]=(g+w)*x,s[9]=(f-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=fr.set(s[0],s[1],s[2]).length();const o=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);const c=1/a,u=1/o,h=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=di,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===di)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===to)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=di,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===di)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===to)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ql.prototype.isMatrix4=!0;let ke=ql;const fr=new P,si=new ke,qv=new P(0,0,0),Yv=new P(1,1,1),us=new P,Co=new P,Fn=new P,bf=new ke,Ef=new Mn;class Di{constructor(e=0,t=0,i=0,s=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class ng{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kv=0;const Tf=new P,pr=new Mn,Bi=new ke,Lo=new P,ha=new P,Zv=new P,Jv=new Mn,Af=new P(1,0,0),wf=new P(0,1,0),Rf=new P(0,0,1),Cf={type:"added"},jv={type:"removed"},mr={type:"childadded",child:null},Mc={type:"childremoved",child:null};class ft extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new P,t=new Di,i=new Mn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Be}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ng,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lo.copy(e):Lo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ha,Lo,this.up):Bi.lookAt(Lo,ha,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Bi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cf),mr.child=e,this.dispatchEvent(mr),mr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jv),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,Zv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,Jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ft.DEFAULT_UP=new P(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ct extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qv={type:"move"};class yc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,i),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Sc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Hh(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sc(a,r,e+1/3),this.g=Sc(a,r,e),this.b=Sc(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const i=ig[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return et.workingToColorSpace(xn.copy(this),e),Math.round(tt(xn.r*255,0,255))*65536+Math.round(tt(xn.g*255,0,255))*256+Math.round(tt(xn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(xn.copy(this),t);const i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=qt){et.workingToColorSpace(xn.copy(this),e);const t=xn.r,i=xn.g,s=xn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(Po);const i=ka(hs.h,Po.h,t),s=ka(hs.s,Po.s,t),r=ka(hs.l,Po.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ye;ye.NAMES=ig;class Xh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=i}clone(){return new Xh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sg extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ri=new P,ki=new P,bc=new P,Hi=new P,gr=new P,_r=new P,Lf=new P,Ec=new P,Tc=new P,Ac=new P,wc=new vt,Rc=new vt,Cc=new vt;class ci{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),ki.subVectors(i,t),bc.subVectors(e,t);const a=ri.dot(ri),o=ri.dot(ki),l=ri.dot(bc),c=ki.dot(ki),u=ki.dot(bc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return wc.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),wc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),ki.subVectors(e,t),ri.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ri.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ci.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;gr.subVectors(s,i),_r.subVectors(r,i),Ec.subVectors(e,i);const l=gr.dot(Ec),c=_r.dot(Ec);if(l<=0&&c<=0)return t.copy(i);Tc.subVectors(e,s);const u=gr.dot(Tc),h=_r.dot(Tc);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(gr,a);Ac.subVectors(e,r);const p=gr.dot(Ac),g=_r.dot(Ac);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(_r,o);const f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return Lf.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Lf,o);const m=1/(f+_+d);return a=_*m,o=d*m,t.copy(i).addScaledVector(gr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gi{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Do.subVectors(this.max,da),xr.subVectors(e.a,da),vr.subVectors(e.b,da),Mr.subVectors(e.c,da),ds.subVectors(vr,xr),fs.subVectors(Mr,vr),zs.subVectors(xr,Mr);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-zs.z,zs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,zs.z,0,-zs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-zs.y,zs.x,0];return!Lc(t,xr,vr,Mr,Do)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,xr,vr,Mr,Do))?!1:(No.crossVectors(ds,fs),t=[No.x,No.y,No.z],Lc(t,xr,vr,Mr,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gi=[new P,new P,new P,new P,new P,new P,new P,new P],ai=new P,Io=new gi,xr=new P,vr=new P,Mr=new P,ds=new P,fs=new P,zs=new P,da=new P,Do=new P,No=new P,Bs=new P;function Lc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bs.fromArray(n,r);const o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),u=i.dot(Bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const $t=new P,Uo=new Je;let eM=0;class Dn extends lr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=J0,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Yl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}}class rg extends Dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ag extends Dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Dt extends Dn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const tM=new gi,fa=new P,Pc=new P;class _i{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):tM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);const t=fa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(Pc)),this.expandByPoint(fa.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let nM=0;const qn=new ke,Ic=new ft,yr=new P,On=new gi,pa=new gi,sn=new P;class ln extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yv(e)?ag:rg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(On.min,pa.min),On.expandByPoint(sn),sn.addVectors(On.max,pa.max),On.expandByPoint(sn)):(On.expandByPoint(pa.min),On.expandByPoint(pa.max))}On.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)sn.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(e,c),sn.add(yr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let y=0;y<i.count;y++)o[y]=new P,l[y]=new P;const u=new P,h=new P,d=new P,p=new Je,g=new Je,_=new Je,f=new P,m=new P;function v(y,E,C){c[y]=c[E]=c[C]=1,u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,C),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),h.sub(u),d.sub(u),g.sub(p),_.sub(p);const N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(f.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(N),o[y].add(f),o[E].add(f),o[C].add(f),l[y].add(m),l[E].add(m),l[C].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let y=0,E=w.length;y<E;++y){const C=w[y],N=C.start,z=C.count;for(let I=N,X=N+z;I<X;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new P,R=new P,A=new P,x=new P;function S(y){A.fromBufferAttribute(s,y),x.copy(A);const E=o[y];M.copy(E),M.sub(A.multiplyScalar(A.dot(E))).normalize(),R.crossVectors(x,E);const N=R.dot(l[y])<0?-1:1;a.setXYZW(y,M.x,M.y,M.z,N)}for(let y=0,E=i.count;y<E;++y)c[y]&&S(y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[p++]}return new Dn(d,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ln,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class iM{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=J0,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Pf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Oi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Tn=new P;class $h{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Yl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $h(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.data.array)}}const Dc=new P,sM=new P,rM=new Be;class vs{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Dc.subVectors(i,t).cross(sM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||rM.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let aM=0;class pi extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Fr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=L0,this.blendDst=P0,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Vi=new P,Nc=new P,Fo=new P,Oo=new P;class Kl{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(Nc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nc).addScaledVector(Fo,d),p}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);const i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=i.x-a.x,v=i.y-a.y,w=i.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(u);let x,S,y,E,C,N,z,I,X,H,B,te;if(M>=R&&M>=A?(y=l,N=h,X=g,te=m,l>=0?(x=c,S=u,E=d,C=p,z=_,I=f,H=v,B=w):(x=u,S=c,E=p,C=d,z=f,I=_,H=w,B=v)):R>=A?(y=c,N=d,X=_,te=v,c>=0?(x=u,S=l,E=p,C=h,z=f,I=g,H=w,B=m):(x=l,S=u,E=h,C=p,z=g,I=f,H=m,B=w)):(y=u,N=p,X=f,te=w,u>=0?(x=l,S=c,E=h,C=d,z=g,I=_,H=m,B=v):(x=c,S=l,E=d,C=h,z=_,I=g,H=v,B=m)),y===0)return null;const O=x/y,k=S/y,Y=1/y,ne=E-O*N,ce=C-k*N,$=z-O*X,ie=I-k*X,ae=H-O*te,Te=B-k*te,le=ae*ie-Te*$,Ue=ne*Te-ce*ae,ot=$*ce-ie*ne;if(s){if(le<0||Ue<0||ot<0)return null}else if((le<0||Ue<0||ot<0)&&(le>0||Ue>0||ot>0))return null;const Ce=le+Ue+ot;if(Ce===0)return null;const je=Y*(le*N+Ue*X+ot*te);return(Ce>0?je<0:je>0)?null:this.at(je/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wi extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const If=new ke,ks=new Kl,zo=new _i,Df=new P,Bo=new P,ko=new P,Ho=new P,Uc=new P,Go=new P,Nf=new P,Vo=new P;class qe extends ft{constructor(e=new ln,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Uc.fromBufferAttribute(h,e),a?Go.addScaledVector(Uc,u):Go.addScaledVector(Uc.sub(t),u))}t.add(Go)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(zo.containsPoint(ks.origin)===!1&&(ks.intersectSphere(zo,Df)===null||ks.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(If.copy(r).invert(),ks.copy(e.ray).applyMatrix4(If),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=w;M<R;M+=3){const A=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=Wo(this,m,e,i,c,u,h,A,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=o.getX(f),w=o.getX(f+1),M=o.getX(f+2);s=Wo(this,a,e,i,c,u,h,v,w,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),w=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=w;M<R;M+=3){const A=M,x=M+1,S=M+2;s=Wo(this,m,e,i,c,u,h,A,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const v=f,w=f+1,M=f+2;s=Wo(this,a,e,i,c,u,h,v,w,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function oM(n,e,t,i,s,r,a,o){let l;if(e.side===Sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ls,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:n}}function Wo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Bo),n.getVertexPosition(l,ko),n.getVertexPosition(c,Ho);const u=oM(n,e,t,i,Bo,ko,Ho,Nf);if(u){const h=new P;ci.getBarycoord(Nf,Bo,ko,Ho,h),s&&(u.uv=ci.getInterpolatedAttribute(s,o,l,c,h,new Je)),r&&(u.uv1=ci.getInterpolatedAttribute(r,o,l,c,h,new Je)),a&&(u.normal=ci.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};ci.getNormal(Bo,ko,Ho,d.normal),u.face=d,u.barycoord=h}return u}const ma=new vt,Uf=new vt,Ff=new vt,lM=new vt,Of=new ke,Xo=new P,Fc=new _i,zf=new ke,Oc=new Kl;class og extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xo),this.boundingSphere.expandByPoint(Xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(s),e.ray.intersectsSphere(Fc)!==!1&&(zf.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(zf),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===uv?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;Uf.fromBufferAttribute(s.attributes.skinIndex,e),Ff.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ma.copy(t),t.set(0,0,0,0)):(ma.set(t.x,t.y,t.z,1),t.set(0,0,0)),ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Ff.getComponent(r);if(a!==0){const o=Uf.getComponent(r);Of.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(lM.copy(ma).applyMatrix4(Of),a)}}return t.isVector4&&(t.w=ma.w),t.applyMatrix4(this.bindMatrixInverse)}}class lg extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qh extends jt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Zt,u=Zt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bf=new ke,cM=new ke;class Yh{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:cM;Bf.multiplyMatrices(o,t[r]),Bf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Yh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new qh(t,e,e,hi,Qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new lg),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class io extends Dn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Sr=new ke,kf=new ke,$o=[],Hf=new gi,uM=new ke,ga=new qe,_a=new _i;class Ha extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sr),Hf.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Hf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sr),_a.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),kf.multiplyMatrices(i,Sr),ga.matrixWorld=kf,ga.raycast(e,$o);for(let a=0,o=$o.length;a<o;a++){const l=$o[a];l.instanceId=r,l.object=this,t.push(l)}$o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qh(new Float32Array(s*this.count),s,this.count,Oh,Qn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hs=new _i,hM=new Je(.5,.5),qo=new P;class so{constructor(e=new vs,t=new vs,i=new vs,s=new vs,r=new vs,a=new vs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],v=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,m-g,R-v).normalize(),s[1].setComponents(c+a,p+u,m+g,R+v).normalize(),s[2].setComponents(c+o,p+h,m+_,R+w).normalize(),s[3].setComponents(c-o,p-h,m-_,R-w).normalize(),i)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,p-d,m-f,R-M).normalize();else if(s[4].setComponents(c-l,p-d,m-f,R-M).normalize(),t===di)s[5].setComponents(c+l,p+d,m+f,R+M).normalize();else if(t===to)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);const t=hM.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gf=new ke;class Kh{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new so),i[s].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new so),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Kh().copy(this)}}class cg extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ul=new P,Fl=new P,Vf=new ke,xa=new Kl,Yo=new _i,zc=new P,Wf=new P;class Zh extends ft{constructor(e=new ln,t=new cg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ul.fromBufferAttribute(t,s-1),Fl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ul.distanceTo(Fl);e.setAttribute("lineDistance",new Dt(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;Vf.copy(s).invert(),xa.copy(e.ray).applyMatrix4(Vf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=u.getX(_),v=u.getX(_+1),w=Ko(this,e,xa,l,m,v,_);w&&t.push(w)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(p),m=Ko(this,e,xa,l,_,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=Ko(this,e,xa,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Ko(this,e,xa,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ko(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(Ul.fromBufferAttribute(o,s),Fl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ul,Fl,zc,Wf)>i)return;zc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(zc);if(!(c<e.near||c>e.far))return{distance:c,point:Wf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Xf=new P,$f=new P;class dM extends Zh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Xf.fromBufferAttribute(t,s),$f.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xf.distanceTo($f);e.setAttribute("lineDistance",new Dt(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fM extends Zh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ug extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qf=new ke,ju=new Kl,Zo=new _i,Jo=new P;class Jh extends ft{constructor(e=new ln,t=new ug){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;qf.copy(s).invert(),ju.copy(e.ray).applyMatrix4(qf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const f=c.getX(g);Jo.fromBufferAttribute(h,f),Yf(Jo,f,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,_=p;g<_;g++)Jo.fromBufferAttribute(h,g),Yf(Jo,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yf(n,e,t,i,s,r,a){const o=ju.distanceSqToPoint(n);if(o<t){const l=new P;ju.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class hg extends jt{constructor(e=[],t=qr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jh extends jt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zr extends jt{constructor(e,t,i=Pi,s,r,a,o=Zt,l=Zt,c,u=Ps,h=1){if(u!==Ps&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class dg extends Zr{constructor(e,t=Pi,i=qr,s,r,a=Zt,o=Zt,l,c=Ps){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fg extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ni extends ln{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function g(_,f,m,v,w,M,R,A,x,S,y){const E=M/x,C=R/S,N=M/2,z=R/2,I=A/2,X=x+1,H=S+1;let B=0,te=0;const O=new P;for(let k=0;k<H;k++){const Y=k*C-z;for(let ne=0;ne<X;ne++){const ce=ne*E-N;O[_]=ce*v,O[f]=Y*w,O[m]=I,c.push(O.x,O.y,O.z),O[_]=0,O[f]=0,O[m]=A>0?1:-1,u.push(O.x,O.y,O.z),h.push(ne/x),h.push(1-k/S),B+=1}}for(let k=0;k<S;k++)for(let Y=0;Y<x;Y++){const ne=d+Y+X*k,ce=d+Y+X*(k+1),$=d+(Y+1)+X*(k+1),ie=d+(Y+1)+X*k;l.push(ne,ce,ie),l.push(ce,$,ie),te+=6}o.addGroup(p,te,y),p+=te,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ga extends ln{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+r,_=s+1,f=new P,m=new P;for(let v=0;v<=g;v++){let w=0,M=0,R=0,A=0;if(v<=i){const y=v/i,E=y*Math.PI/2;M=-u-e*Math.cos(E),R=e*Math.sin(E),A=-e*Math.cos(E),w=y*h}else if(v<=i+r){const y=(v-i)/r;M=-u+y*t,R=e,A=0,w=h+y*d}else{const y=(v-i-r)/i,E=y*Math.PI/2;M=u+e*Math.sin(E),R=e*Math.cos(E),A=e*Math.sin(E),w=h+d+y*h}const x=Math.max(0,Math.min(1,w/p));let S=0;v===0?S=.5/s:v===g&&(S=-.5/s);for(let y=0;y<=s;y++){const E=y/s,C=E*Math.PI*2,N=Math.sin(C),z=Math.cos(C);m.x=-R*z,m.y=M,m.z=R*N,o.push(m.x,m.y,m.z),f.set(-R*z,A,R*N),f.normalize(),l.push(f.x,f.y,f.z),c.push(E+S,x)}if(v>0){const y=(v-1)*_;for(let E=0;E<s;E++){const C=y+E,N=y+E+1,z=v*_+E,I=v*_+E+1;a.push(C,N,z),a.push(N,I,z)}}}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class tr extends ln{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const _=[],f=i/2;let m=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(p,2));function v(){const M=new P,R=new P;let A=0;const x=(t-e)/i;for(let S=0;S<=r;S++){const y=[],E=S/r,C=E*(t-e)+e;for(let N=0;N<=s;N++){const z=N/s,I=z*l+o,X=Math.sin(I),H=Math.cos(I);R.x=C*X,R.y=-E*i+f,R.z=C*H,h.push(R.x,R.y,R.z),M.set(X,x,H).normalize(),d.push(M.x,M.y,M.z),p.push(z,1-E),y.push(g++)}_.push(y)}for(let S=0;S<s;S++)for(let y=0;y<r;y++){const E=_[y][S],C=_[y+1][S],N=_[y+1][S+1],z=_[y][S+1];(e>0||y!==0)&&(u.push(E,C,z),A+=3),(t>0||y!==r-1)&&(u.push(C,N,z),A+=3)}c.addGroup(m,A,0),m+=A}function w(M){const R=g,A=new Je,x=new P;let S=0;const y=M===!0?e:t,E=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,f*E,0),d.push(0,E,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const I=N/s*l+o,X=Math.cos(I),H=Math.sin(I);x.x=y*H,x.y=f*E,x.z=y*X,h.push(x.x,x.y,x.z),d.push(0,E,0),A.x=X*.5+.5,A.y=H*.5*E+.5,p.push(A.x,A.y),g++}for(let N=0;N<s;N++){const z=R+N,I=C+N;M===!0?u.push(I,I+1,z):u.push(I+1,I,z),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki extends tr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ki(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ss extends ln{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],_=[],f=[];for(let m=0;m<u;m++){const v=m*d-a;for(let w=0;w<c;w++){const M=w*h-r;g.push(M,-v,0),_.push(0,0,1),f.push(w/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const w=v+c*m,M=v+c*(m+1),R=v+1+c*(m+1),A=v+1+c*m;p.push(w,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ji extends ln{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new P,d=new P,p=[],g=[],_=[],f=[];for(let m=0;m<=i;m++){const v=[],w=m/i,M=a+w*o,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R);let x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const y=S/t,E=s+y*r;h.x=-A*Math.cos(E),h.y=R,h.z=A*Math.sin(E),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),f.push(y+x,1-w),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const w=u[m][v+1],M=u[m][v],R=u[m+1][v],A=u[m+1][v+1];(m!==0||a>0)&&p.push(w,M,A),(m!==i-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ji extends ln{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new P,p=new P,g=new P;for(let _=0;_<=i;_++){const f=a+_/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(f))*Math.cos(v),p.y=(e+t*Math.cos(f))*Math.sin(v),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){const m=(s+1)*_+f-1,v=(s+1)*(_-1)+f-1,w=(s+1)*(_-1)+f,M=(s+1)*_+f;l.push(m,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Jr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Kf(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Kf(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function An(n){const e={};for(let t=0;t<n.length;t++){const i=Jr(n[t]);for(const s in i)e[s]=i[s]}return e}function Kf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pM(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pg(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const mM={clone:Jr,merge:An};var gM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_M=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gM,this.fragmentShader=_M,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=pM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xM extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Is extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xi extends Is{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qu extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Dh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vM extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class MM extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ms(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function yM(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Zf(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function SM(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}class ra{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class bM extends ra{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mf:r=e,o=2*t-i;break;case gf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mf:a=e,l=2*i-t;break;case gf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-p)*f+(1.5+p)*_+.5*g,M=p*f-p*_;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+v*a[c+R]+w*a[l+R]+M*a[h+R];return r}}class EM extends ra{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class TM extends ra{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class AM extends ra{interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(i-t)/(s-t),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}const d=o*2,p=e-1;for(let g=0;g!==o;++g){const _=a[c+g],f=a[l+g],m=p*d+g*2,v=h[m],w=h[m+1],M=e*d+g*2,R=u[M],A=u[M+1],x=RM(i,t,v,R,s);r[g]=mg(x,_,w,A,f)}return r}}function mg(n,e,t,i,s){const r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function wM(n,e,t,i,s){const r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function RM(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){const o=mg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;const l=wM(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class vi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wa(e.settings)&&(i.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new TM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new EM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new AM(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break;case ff:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return ff}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;wa(this.settings)&&(Jf(this.settings.inTangents,e),Jf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wa(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sv(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){const _=t[h+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=eo;class aa extends vi{constructor(e,t,i){super(e,t,i)}}aa.prototype.ValueTypeName="bool";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=Qa;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;class gg extends vi{constructor(e,t,i,s){super(e,t,i,s)}}gg.prototype.ValueTypeName="color";class ro extends vi{constructor(e,t,i,s){super(e,t,i,s)}}ro.prototype.ValueTypeName="number";class CM extends ra{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ao extends vi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new CM(this.times,this.values,this.getValueSize(),e)}}ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;class oa extends vi{constructor(e,t,i){super(e,t,i)}}oa.prototype.ValueTypeName="string";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=Qa;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ol extends vi{constructor(e,t,i,s){super(e,t,i,s)}}Ol.prototype.ValueTypeName="vector";class LM{constructor(e="",t=-1,i=[],s=hv){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(IM(i[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(vi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=yM(l);l=Zf(l,1,u),c=Zf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ro(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function PM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ro;case"vector":case"vector2":case"vector3":case"vector4":return Ol;case"color":return gg;case"quaternion":return ao;case"bool":case"boolean":return aa;case"string":return oa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function IM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=PM(n.type);if(n.times===void 0){const i=[],s=[];SM(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),wa(n.settings)&&(t.settings={inTangents:Ms(n.settings.inTangents,Float32Array),outTangents:Ms(n.settings.outTangents,Float32Array)}),t}const Qi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Qf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Qf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Qf(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class DM{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const NM=new DM;class la{constructor(e){this.manager=e!==void 0?e:NM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}la.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wi={};class UM extends Error{constructor(e,t){super(e),this.response=t}}class _g extends la{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:i,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Wi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let _=0;const f=new ReadableStream({start(m){v();function v(){h.read().then(({done:w,value:M})=>{if(w)m.close();else{_+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let A=0,x=u.length;A<x;A++){const S=u[A];S.onProgress&&S.onProgress(R)}m.enqueue(M),v()}},w=>{m.error(w)})}}});return new Response(f)}else throw new UM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Qi.add(`file:${e}`,c);const u=Wi[e];delete Wi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Wi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const br=new WeakMap;class FM extends la{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=br.get(a);h===void 0&&(h=[],br.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=no("img");function l(){u(),t&&t(this);const h=br.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}br.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Qi.remove(`image:${e}`);const d=br.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(h)}br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class xg extends la{constructor(e){super(e)}load(e,t,i,s){const r=new jt,a=new FM(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Zl extends ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class OM extends Zl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Bc=new ke,ep=new P,tp=new P;class Qh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jo=new P,Qo=new Mn,Mi=new P;class vg extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,Qo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jo,Qo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ps=new P,np=new Je,ip=new Je;class Pn extends vg{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,np,ip),t.subVectors(ip,np)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class zM extends Qh{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Kr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class BM extends Zl{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class kM extends Qh{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}}class HM extends Zl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ed extends vg{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class GM extends Qh{constructor(){super(new ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eh extends Zl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new GM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Va{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class VM extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const kc=new WeakMap;class WM extends la{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Qi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{kc.has(a)===!0?(s&&s(kc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),kc.set(l,c),Qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Er=-90,Tr=1;class th extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(Er,Tr,e,t);s.layers=this.layers,this.add(s);const r=new Pn(Er,Tr,e,t);r.layers=this.layers,this.add(r);const a=new Pn(Er,Tr,e,t);a.layers=this.layers,this.add(a);const o=new Pn(Er,Tr,e,t);o.layers=this.layers,this.add(o);const l=new Pn(Er,Tr,e,t);l.layers=this.layers,this.add(l);const c=new Pn(Er,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class XM extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const td="\\[\\]\\.:\\/",$M=new RegExp("["+td+"]","g"),nd="[^"+td+"]",qM="[^"+td.replace("\\.","")+"]",YM=/((?:WC+[\/:])*)/.source.replace("WC",nd),KM=/(WCOD+)?/.source.replace("WCOD",qM),ZM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),JM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),jM=new RegExp("^"+YM+KM+ZM+JM+"$"),QM=["material","materials","bones","map"];class ey{constructor(e,t,i){const s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class gt{constructor(e,t,i){this.path=t,this.parsedPath=i||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,i):new gt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($M,"")}static parseTrackName(e){const t=jM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);QM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=ey;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function sp(n,e,t,i){const s=ty(i);switch(t){case X0:return n*e;case Oh:return n*e/s.components*s.byteLength;case zh:return n*e/s.components*s.byteLength;case sr:return n*e*2/s.components*s.byteLength;case Bh:return n*e*2/s.components*s.byteLength;case $0:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case kh:return n*e*4/s.components*s.byteLength;case gl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:case Eu:return Math.max(n,16)*Math.max(e,8)/4;case yu:case bu:return Math.max(n,8)*Math.max(e,8)/2;case Tu:case Au:case Ru:case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wu:case Ll:case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xu:case $u:case qu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yu:case Ku:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pl:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ty(n){switch(n){case Hn:case H0:return{byteLength:1,components:1};case ja:case G0:case Ii:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case Pi:case Nh:case Qn:return{byteLength:4,components:1};case V0:case W0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ny(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var iy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sy=`#ifdef USE_ALPHAHASH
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
#endif`,ry=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cy=`#ifdef USE_AOMAP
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
#endif`,uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hy=`#ifdef USE_BATCHING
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
#endif`,dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,py=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,my=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gy=`#ifdef USE_IRIDESCENCE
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
#endif`,_y=`#ifdef USE_BUMPMAP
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
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ay=`#define PI 3.141592653589793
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
} // validated`,wy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Uy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vy=`#ifdef USE_GRADIENTMAP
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
}`,Wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qy=`PhysicalMaterial material;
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
#endif`,eS=`uniform sampler2D dfgLUT;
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
}`,tS=`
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
#endif`,nS=`#if defined( RE_IndirectDiffuse )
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
#endif`,iS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dS=`#if defined( USE_POINTS_UV )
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
#endif`,fS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gS=`#if defined( USE_MORPHCOLORS )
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
#endif`,_S=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`#ifdef USE_MORPHTARGETS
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
#endif`,vS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ES=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TS=`#ifdef USE_NORMALMAP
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
#endif`,AS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,US=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HS=`float getShadowMask() {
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
}`,GS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,WS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XS=`#ifdef USE_SKINNING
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
#endif`,$S=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,JS=`#ifdef USE_TRANSMISSION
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
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform float backgroundBlurriness;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`#include <common>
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
}`,c1=`#if DEPTH_PACKING == 3200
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
}`,u1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,S1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,A1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,C1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:iy,alphahash_pars_fragment:sy,alphamap_fragment:ry,alphamap_pars_fragment:ay,alphatest_fragment:oy,alphatest_pars_fragment:ly,aomap_fragment:cy,aomap_pars_fragment:uy,batching_pars_vertex:hy,batching_vertex:dy,begin_vertex:fy,beginnormal_vertex:py,bsdfs:my,iridescence_fragment:gy,bumpmap_pars_fragment:_y,clipping_planes_fragment:xy,clipping_planes_pars_fragment:vy,clipping_planes_pars_vertex:My,clipping_planes_vertex:yy,color_fragment:Sy,color_pars_fragment:by,color_pars_vertex:Ey,color_vertex:Ty,common:Ay,defaultnormal_vertex:wy,displacementmap_pars_vertex:Ry,displacementmap_vertex:Cy,emissivemap_fragment:Ly,emissivemap_pars_fragment:Py,colorspace_fragment:Iy,colorspace_pars_fragment:Dy,envmap_fragment:Ny,envmap_common_pars_fragment:Uy,envmap_pars_fragment:Fy,envmap_pars_vertex:Oy,envmap_physical_pars_fragment:Yy,envmap_vertex:zy,fog_vertex:By,fog_pars_vertex:ky,fog_fragment:Hy,fog_pars_fragment:Gy,gradientmap_pars_fragment:Vy,lightmap_pars_fragment:Wy,lights_lambert_fragment:Xy,lights_lambert_pars_fragment:$y,lights_pars_begin:qy,lights_toon_fragment:Ky,lights_toon_pars_fragment:Zy,lights_phong_fragment:Jy,lights_phong_pars_fragment:jy,lights_physical_fragment:Qy,lights_physical_pars_fragment:eS,lights_fragment_begin:tS,lights_fragment_maps:nS,lights_fragment_end:iS,lightprobes_pars_fragment:sS,logdepthbuf_fragment:rS,logdepthbuf_pars_fragment:aS,logdepthbuf_pars_vertex:oS,logdepthbuf_vertex:lS,map_fragment:cS,map_pars_fragment:uS,map_particle_fragment:hS,map_particle_pars_fragment:dS,metalnessmap_fragment:fS,metalnessmap_pars_fragment:pS,morphinstance_vertex:mS,morphcolor_vertex:gS,morphnormal_vertex:_S,morphtarget_pars_vertex:xS,morphtarget_vertex:vS,normal_fragment_begin:MS,normal_fragment_maps:yS,normal_pars_fragment:SS,normal_pars_vertex:bS,normal_vertex:ES,normalmap_pars_fragment:TS,clearcoat_normal_fragment_begin:AS,clearcoat_normal_fragment_maps:wS,clearcoat_pars_fragment:RS,iridescence_pars_fragment:CS,opaque_fragment:LS,packing:PS,premultiplied_alpha_fragment:IS,project_vertex:DS,dithering_fragment:NS,dithering_pars_fragment:US,roughnessmap_fragment:FS,roughnessmap_pars_fragment:OS,shadowmap_pars_fragment:zS,shadowmap_pars_vertex:BS,shadowmap_vertex:kS,shadowmask_pars_fragment:HS,skinbase_vertex:GS,skinning_pars_vertex:VS,skinning_vertex:WS,skinnormal_vertex:XS,specularmap_fragment:$S,specularmap_pars_fragment:qS,tonemapping_fragment:YS,tonemapping_pars_fragment:KS,transmission_fragment:ZS,transmission_pars_fragment:JS,uv_pars_fragment:jS,uv_pars_vertex:QS,uv_vertex:e1,worldpos_vertex:t1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:a1,cube_frag:o1,depth_vert:l1,depth_frag:c1,distance_vert:u1,distance_frag:h1,equirect_vert:d1,equirect_frag:f1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:_1,meshlambert_vert:x1,meshlambert_frag:v1,meshmatcap_vert:M1,meshmatcap_frag:y1,meshnormal_vert:S1,meshnormal_frag:b1,meshphong_vert:E1,meshphong_frag:T1,meshphysical_vert:A1,meshphysical_frag:w1,meshtoon_vert:R1,meshtoon_frag:C1,points_vert:L1,points_frag:P1,shadow_vert:I1,shadow_frag:D1,sprite_vert:N1,sprite_frag:U1},be={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Ei={basic:{uniforms:An([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:An([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:An([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:An([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:An([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ye(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:An([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:An([be.points,be.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:An([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:An([be.common,be.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:An([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:An([be.sprite,be.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:An([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:An([be.lights,be.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ei.physical={uniforms:An([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const el={r:0,b:0,g:0},F1=new ke,yg=new Be;yg.set(-1,0,0,0,1,0,0,0,1);function O1(n,e,t,i,s,r){const a=new ye(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){const M=v.backgroundBlurriness>0;w=e.get(w,M)}return w}function g(v){let w=!1;const M=p(v);M===null?f(a,o):M&&M.isColor&&(f(M,1),w=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,w){const M=p(w);M&&M.isCubeTexture?(c===void 0&&(c=new qe(new Ni(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Jr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yg),c.material.toneMapped=et.getTransfer(M.colorSpace)!==mt,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new qe(new ss(2,2),new Wn({name:"BackgroundMaterial",uniforms:Jr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=et.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,w){v.getRGB(el,pg(n)),t.buffers.color.setClear(el.r,el.g,el.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:g,addToRenderList:_,dispose:m}}function z1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(C,N,z,I,X){let H=!1;const B=h(C,I,z,N);r!==B&&(r=B,c(r.object)),H=p(C,I,z,X),H&&g(C,I,z,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(C,N,z,I),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,N,z,I){const X=I.wireframe===!0;let H=i[N.id];H===void 0&&(H={},i[N.id]=H);const B=C.isInstancedMesh===!0?C.id:0;let te=H[B];te===void 0&&(te={},H[B]=te);let O=te[z.id];O===void 0&&(O={},te[z.id]=O);let k=O[X];return k===void 0&&(k=d(l()),O[X]=k),k}function d(C){const N=[],z=[],I=[];for(let X=0;X<t;X++)N[X]=0,z[X]=0,I[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:I,object:C,attributes:{},index:null}}function p(C,N,z,I){const X=r.attributes,H=N.attributes;let B=0;const te=z.getAttributes();for(const O in te)if(te[O].location>=0){const Y=X[O];let ne=H[O];if(ne===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),Y===void 0||Y.attribute!==ne||ne&&Y.data!==ne.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(C,N,z,I){const X={},H=N.attributes;let B=0;const te=z.getAttributes();for(const O in te)if(te[O].location>=0){let Y=H[O];Y===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));const ne={};ne.attribute=Y,Y&&Y.data&&(ne.data=Y.data),X[O]=ne,B++}r.attributes=X,r.attributesNum=B,r.index=I}function _(){const C=r.newAttributes;for(let N=0,z=C.length;N<z;N++)C[N]=0}function f(C){m(C,0)}function m(C,N){const z=r.newAttributes,I=r.enabledAttributes,X=r.attributeDivisors;z[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),X[C]!==N&&(n.vertexAttribDivisor(C,N),X[C]=N)}function v(){const C=r.newAttributes,N=r.enabledAttributes;for(let z=0,I=N.length;z<I;z++)N[z]!==C[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function w(C,N,z,I,X,H,B){B===!0?n.vertexAttribIPointer(C,N,z,X,H):n.vertexAttribPointer(C,N,z,I,X,H)}function M(C,N,z,I){_();const X=I.attributes,H=z.getAttributes(),B=N.defaultAttributeValues;for(const te in H){const O=H[te];if(O.location>=0){let k=X[te];if(k===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){const Y=k.normalized,ne=k.itemSize,ce=e.get(k);if(ce===void 0)continue;const $=ce.buffer,ie=ce.type,ae=ce.bytesPerElement,Te=ie===n.INT||ie===n.UNSIGNED_INT||k.gpuType===Nh;if(k.isInterleavedBufferAttribute){const le=k.data,Ue=le.isInterleavedBuffer===!0?le.stride:le.itemSize,ot=k.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ce=0;Ce<O.locationSize;Ce++)m(O.location+Ce,le.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ce=0;Ce<O.locationSize;Ce++)f(O.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ce=0;Ce<O.locationSize;Ce++)w(O.location+Ce,ne/O.locationSize,ie,Y,Ue*ae,(ot+ne/O.locationSize*Ce)*ae,Te)}else{if(k.isInstancedBufferAttribute){for(let le=0;le<O.locationSize;le++)m(O.location+le,k.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let le=0;le<O.locationSize;le++)f(O.location+le);n.bindBuffer(n.ARRAY_BUFFER,$);for(let le=0;le<O.locationSize;le++)w(O.location+le,ne/O.locationSize,ie,Y,ne*ae,ne/O.locationSize*le*ae,Te)}}else if(B!==void 0){const Y=B[te];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(O.location,Y);break;case 3:n.vertexAttrib3fv(O.location,Y);break;case 4:n.vertexAttrib4fv(O.location,Y);break;default:n.vertexAttrib1fv(O.location,Y)}}}}v()}function R(){y();for(const C in i){const N=i[C];for(const z in N){const I=N[z];for(const X in I){const H=I[X];for(const B in H)u(H[B].object),delete H[B];delete I[X]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const z in N){const I=N[z];for(const X in I){const H=I[X];for(const B in H)u(H[B].object),delete H[B];delete I[X]}}delete i[C.id]}function x(C){for(const N in i){const z=i[N];for(const I in z){const X=z[I];if(X[C.id]===void 0)continue;const H=X[C.id];for(const B in H)u(H[B].object),delete H[B];delete X[C.id]}}}function S(C){for(const N in i){const z=i[N],I=C.isInstancedMesh===!0?C.id:0,X=z[I];if(X!==void 0){for(const H in X){const B=X[H];for(const te in B)u(B[te].object),delete B[te];delete X[H]}delete z[I],Object.keys(z).length===0&&delete i[N]}}}function y(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function B1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==hi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const S=x===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Hn&&x!==Qn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:A}}function H1(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new vs,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const v=r?0:i,w=v*4;let M=m.clippingState||null;l.value=M,M=u(g,d,w,p);for(let R=0;R!==w;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const m=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,M=p;w!==_;++w,M+=4)a.copy(h[w]).applyMatrix4(v,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}class id extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new hg(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Ur});r.uniforms.tEquirect.value=t;const a=new qe(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=an),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const rp=256,G1=3,V1=20,Sg=256,bg=16,W1=3,X1=new P,$1=new ye;class zl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new th(1,10,null),this._boxMesh=new qe(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=X1}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor($1));const f=new th(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rp,eg(e))}_fromTexture(e,t){e.mapping===qr||e.mapping===Ja?this._setSize(e.image.length===0?rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=ap(e,!1,!1),i=Math.log2(e)-G1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ap(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qr||e.mapping===Ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=Y1());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bg);for(let a=0;a<=i;a++){const o=zl.lodToRoughness(a,i);if(a>i-W1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Sg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K1());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function ap(n,e,t){return new id(n,{minFilter:ui,generateMipmaps:e,type:Ii,colorSpace:Vn,depthBuffer:t})}function vo(n,e,t){return new Wn({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Sn,blending:Ur,depthTest:!1,depthWrite:!1})}function q1(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function Y1(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bg}},`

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
	`)}function K1(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V1}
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
	`)}function op(){return vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(){return vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Z1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===dc||p===fc)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new id(g.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===dc||p===fc,_=p===qr||p===Ja;if(g||_){let f=t.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new zl(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new zl(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===dc?d.mapping=qr:p===fc&&(d.mapping=Ja),d}function l(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function J1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Or("WebGLRenderer: "+i+" extension not supported."),s}}}function j1(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){const _=g.attributes;for(const f in _)e.update(_[f],n.ARRAY_BUFFER)}function h(g){const _=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const v=_!==null?_.array.length:f.array.length/3-1,w=f.count>=65535?ag:rg,M=new w(Math.ceil(v/3)*6,1),R=M.array;if(_!==null){const x=_.array;m=_.version;for(let S=0,y=0;S<v;S+=3){const E=x[S+0],C=x[S+1],N=x[S+2];R[y++]=E,R[y++]=C,R[y++]=C,R[y++]=N,R[y++]=N,R[y++]=E}}else{m=f.version;for(let x=0,S=0;x<v;x+=3){const y=x+0,E=x+1,C=x+2;R[S++]=y,R[S++]=E,R[S++]=E,R[S++]=C,R[S++]=C,R[S++]=y}}M.version=m;const A=r.get(g);A&&e.remove(A),r.set(g,M)}function d(g){const _=r.get(g);if(_){const f=g.index;f!==null&&_.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Q1(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let _=0;for(let f=0;f<p;f++)_+=d[f];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function eb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tb(n,e,t){const i=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let y=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*R*4*h),x=new tg(A,M,R,h);x.type=Qn,x.needsUpdate=!0;const S=w*4;for(let E=0;E<h;E++){const C=f[E],N=m[E],z=v[E],I=M*R*4*E;for(let X=0;X<C.count;X++){const H=X*S;p===!0&&(s.fromBufferAttribute(C,X),A[I+H+0]=s.x,A[I+H+1]=s.y,A[I+H+2]=s.z,A[I+H+3]=0),g===!0&&(s.fromBufferAttribute(N,X),A[I+H+4]=s.x,A[I+H+5]=s.y,A[I+H+6]=s.z,A[I+H+7]=0),_===!0&&(s.fromBufferAttribute(z,X),A[I+H+8]=s.x,A[I+H+9]=s.y,A[I+H+10]=s.z,A[I+H+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Je(M,R)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function nb(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const ib={[I0]:"LINEAR_TONE_MAPPING",[D0]:"REINHARD_TONE_MAPPING",[N0]:"CINEON_TONE_MAPPING",[U0]:"ACES_FILMIC_TONE_MAPPING",[O0]:"AGX_TONE_MAPPING",[z0]:"NEUTRAL_TONE_MAPPING",[F0]:"CUSTOM_TONE_MAPPING"};function sb(n,e,t,i,s,r){const a=new Ri(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new ln;u.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Dt([0,2,0,0,2,0],2));const h=new xM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qe(u,h),p=new ed(-1,1,1,-1,0,1);let g=null,_=null,f=!1,m,v=null,w=[],M=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let x=0;x<w.length;x++){const S=w[x];S.setSize&&S.setSize(R,A)}},this.setEffects=function(R){w=R,M=w.length>0&&w[0].isRenderPass===!0;const A=a.width,x=a.height;w.length>0&&o===null&&(o=new Ri(A,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(A,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&w.some(y=>y.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Zr(A,x),r===!0&&(c.format=bs,c.type=Yr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let y=0;y<w.length;y++){const E=w[y];E.setSize&&E.setSize(A,x),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(R,A){if(f||R.toneMapping===ns&&w.length===0)return!1;if(v=A,A!==null){const x=A.width,S=A.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return M===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=ns,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=m,f=!0;let x=a,S=o;for(let y=0;y<w.length;y++){const E=w[y];E.enabled!==!1&&(E.render(R,S,x,A),E.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,h.defines={},et.getTransfer(g)===mt&&(h.defines.SRGB_TRANSFER="");const y=ib[_];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(v),R.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Eg=new jt,Tg=new Zr(1,1),Ag=new dg(1),wg=new tg,Rg=new $v,Cg=new hg,cp=[],up=[],hp=new Float32Array(16),dp=new Float32Array(9),fp=new Float32Array(4);function ca(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=cp[s];if(r===void 0&&(r=new Float32Array(s),cp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jl(n,e){let t=up[e];t===void 0&&(t=new Int32Array(e),up[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function cb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;fp.set(i),n.uniformMatrix2fv(this.addr,!1,fp),en(t,i)}}function ub(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;dp.set(i),n.uniformMatrix3fv(this.addr,!1,dp),en(t,i)}}function hb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;hp.set(i),n.uniformMatrix4fv(this.addr,!1,hp),en(t,i)}}function db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function gb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function jl(n){return n.version===0&&(n.compareFunction=Z0,n.needsUpdate=!0),n}function Mb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jl(Tg):r=Eg,t.setTexture2D(e||r,s)}function yb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rg,s)}function Sb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jl(Ag):r=Cg,t.setTextureCube(e||r,s)}function bb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wg,s)}function Eb(n){switch(n){case 5126:return rb;case 35664:return ab;case 35665:return ob;case 35666:return lb;case 35674:return cb;case 35675:return ub;case 35676:return hb;case 5124:case 35670:return db;case 35667:case 35671:return fb;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return _b;case 36295:return xb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return bb}}function Tb(n,e){n.uniform1fv(this.addr,e)}function Ab(n,e){const t=ca(e,this.size,2);n.uniform2fv(this.addr,t)}function wb(n,e){const t=ca(e,this.size,3);n.uniform3fv(this.addr,t)}function Rb(n,e){const t=ca(e,this.size,4);n.uniform4fv(this.addr,t)}function Cb(n,e){const t=ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lb(n,e){const t=ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Pb(n,e){const t=ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ib(n,e){n.uniform1iv(this.addr,e)}function Db(n,e){n.uniform2iv(this.addr,e)}function Nb(n,e){n.uniform3iv(this.addr,e)}function Ub(n,e){n.uniform4iv(this.addr,e)}function Fb(n,e){n.uniform1uiv(this.addr,e)}function Ob(n,e){n.uniform2uiv(this.addr,e)}function zb(n,e){n.uniform3uiv(this.addr,e)}function Bb(n,e){n.uniform4uiv(this.addr,e)}function kb(n,e,t){const i=this.cache,s=e.length,r=Jl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jl(Tg):a=Eg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hb(n,e,t){const i=this.cache,s=e.length,r=Jl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rg,r[a])}function Gb(n,e,t){const i=this.cache,s=e.length,r=Jl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jl(Ag):a=Cg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Vb(n,e,t){const i=this.cache,s=e.length,r=Jl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wg,r[a])}function Wb(n){switch(n){case 5126:return Tb;case 35664:return Ab;case 35665:return wb;case 35666:return Rb;case 35674:return Cb;case 35675:return Lb;case 35676:return Pb;case 5124:case 35670:return Ib;case 35667:case 35671:return Db;case 35668:case 35672:return Nb;case 35669:case 35673:return Ub;case 5125:return Fb;case 36294:return Ob;case 36295:return zb;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Vb}}class Xb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eb(t.type)}}class $b{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wb(t.type)}}class qb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Hc=/(\w+)(\])?(\[|\.)?/g;function pp(n,e){n.seq.push(e),n.map[e.id]=e}function Yb(n,e,t){const i=n.name,s=i.length;for(Hc.lastIndex=0;;){const r=Hc.exec(i),a=Hc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pp(t,c===void 0?new Xb(o,n,e):new $b(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new qb(o),pp(t,h)),t=h}}}class Ml{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yb(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function mp(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Kb=37297;let Zb=0;function Jb(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const gp=new Be;function jb(n){et._getMatrix(gp,et.workingColorSpace,n);const e=`mat3( ${gp.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Dl:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _p(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jb(n.getShaderSource(e),o)}else return r}function Qb(n,e){const t=jb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const eE={[I0]:"Linear",[D0]:"Reinhard",[N0]:"Cineon",[U0]:"ACESFilmic",[O0]:"AgX",[z0]:"Neutral",[F0]:"Custom"};function tE(n,e){const t=eE[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tl=new P;function nE(){et.getLuminanceCoefficients(tl);const n=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function sE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ra(n){return n!==""}function xp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const aE=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(aE,oE)}function oE(n,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(t)}const lE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(lE,cE)}function cE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const uE={[za]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function hE(n){return uE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dE={[Ja]:"ENVMAP_MODE_REFRACTION"};function fE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pE={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[lv]:"ENVMAP_BLENDING_MIX",[cv]:"ENVMAP_BLENDING_ADD"};function mE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pE[n.combine]||"ENVMAP_BLENDING_NONE"}function gE(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=hE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fE(t),h=mE(t),d=iE(t),p=sE(r),g=s.createProgram();let _,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),f.length>0&&(f+=`
`)):(_=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),f=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?$e.tonemapping_pars_fragment:"",t.toneMapping!==ns?tE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Qb("linearToOutputTexel",t.outputColorSpace),nE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=nh(a),a=xp(a,t),a=vp(a,t),o=nh(o),o=xp(o,t),o=vp(o,t),a=Mp(a),o=Mp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===_f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+_+a,w=m+f+o,M=mp(s,s.VERTEX_SHADER,v),R=mp(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(E){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(R)||"",I=C.trim(),X=N.trim(),H=z.trim();let B=!0,te=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,R);else{const O=_p(s,M,"vertex"),k=_p(s,R,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+O+`
`+k)}else I!==""?Ie("WebGLProgram: Program Info Log:",I):(X===""||H==="")&&(te=!1);te&&(E.diagnostics={runnable:B,programLog:I,vertexShader:{log:X,prefix:_},fragmentShader:{log:H,prefix:f}})}s.deleteShader(M),s.deleteShader(R),x=new Ml(s,g),S=rE(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,Kb)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}let _E=0;class xE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vE(e),t.set(e,i)),i}}class vE{constructor(e){this.id=_E++,this.code=e,this.usedTimes=0}}function ME(n){return n===sr||n===Ll||n===Pl}function yE(n,e,t,i,s,r){const a=new ng,o=new xE,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,y,E,C,N){const z=E.fog,I=C.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||X,H),te=d[x.type];let O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));const k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=k!==void 0?k.length:0;let ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let ce,$,ie,ae;if(te){const Se=Ei[te];ce=Se.vertexShader,$=Se.fragmentShader}else{ce=x.vertexShader,$=x.fragmentShader;const Se=o.getVertexShaderStage(x),pt=o.getFragmentShaderStage(x);o.update(x,Se,pt),ie=Se.id,ae=pt.id}const Te=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),Ue=C.isInstancedMesh===!0,ot=C.isBatchedMesh===!0,Ce=!!x.map,je=!!x.matcap,Qe=!!B,We=Qe&&B.isPMREMTexture===!0,Ut=!!x.aoMap,Vt=!!x.lightMap,cn=!!x.bumpMap&&x.wireframe===!1,ht=!!x.normalMap,Un=!!x.displacementMap,Wt=!!x.emissiveMap,Ye=!!x.metalnessMap,rt=!!x.roughnessMap,Ft=x.anisotropy>0,F=x.clearcoat>0,un=x.diffuseRoughness>0,bt=x.dispersion>0,Nt=x.retroreflectivity>0,Me=x.iridescence>0,Kt=x.sheen>0,Fe=x.transmission>0,ze=Ft&&!!x.anisotropyMap,L=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,se=un&&!!x.diffuseRoughnessMap,ee=Me&&!!x.iridescenceMap,de=Me&&!!x.iridescenceThicknessMap,xe=Kt&&!!x.sheenColorMap,Z=Kt&&!!x.sheenRoughnessMap,J=!!x.specularMap,pe=!!x.specularColorMap,D=!!x.specularIntensityMap,j=Fe&&!!x.transmissionMap,K=Fe&&!!x.thicknessMap,me=!!x.gradientMap,ue=!!x.alphaMap,fe=x.alphaTest>0,Pe=!!x.alphaHash,Ke=!!x.extensions;let oe=ns;x.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(oe=n.toneMapping);const Ne=We?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Xe={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:$,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:ot,batchingColor:ot&&C._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&C.instanceColor!==null,instancingMorph:Ue&&C.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:je,envMap:Qe,envMapMode:Qe&&B.mapping,envMapPMREM:We,envMapMaxLod:We?Ne.length-1:null,envMapSize:We?Ne[0].width:null,aoMap:Ut,lightMap:Vt,bumpMap:cn,normalMap:ht,displacementMap:Un,emissiveMap:Wt,normalMapObjectSpace:ht&&x.normalMapType===pv,normalMapTangentSpace:ht&&x.normalMapType===Il,packedNormalMap:ht&&x.normalMapType===Il&&ME(x.normalMap.format),metalnessMap:Ye,roughnessMap:rt,anisotropy:Ft,anisotropyMap:ze,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:un,diffuseRoughnessMap:se,dispersion:bt,retroreflection:Nt,iridescence:Me,iridescenceMap:ee,iridescenceThicknessMap:de,sheen:Kt,sheenColorMap:xe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:pe,specularIntensityMap:D,transmission:Fe,transmissionMap:j,thicknessMap:K,gradientMap:me,opaque:x.transparent===!1&&x.blending===Fr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:fe,alphaHash:Pe,combine:x.combine,mapUv:Ce&&p(x.map.channel),aoMapUv:Ut&&p(x.aoMap.channel),lightMapUv:Vt&&p(x.lightMap.channel),bumpMapUv:cn&&p(x.bumpMap.channel),normalMapUv:ht&&p(x.normalMap.channel),displacementMapUv:Un&&p(x.displacementMap.channel),emissiveMapUv:Wt&&p(x.emissiveMap.channel),metalnessMapUv:Ye&&p(x.metalnessMap.channel),roughnessMapUv:rt&&p(x.roughnessMap.channel),anisotropyMapUv:ze&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:pe&&p(x.specularColorMap.channel),specularIntensityMapUv:D&&p(x.specularIntensityMap.channel),transmissionMapUv:j&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:ue&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ht||Ft),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Ce||ue),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&ht===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ne,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&et.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&et.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jn,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const y in x.defines)S.push(y),S.push(x.defines[y]);return x.isRawShaderMaterial===!1&&(f(S,x),m(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function f(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const S=d[x.type];let y;if(S){const E=Ei[S];y=mM.clone(E.uniforms)}else y=x.uniforms;return y}function w(x,S){let y=u.get(S);return y!==void 0?++y.usedTimes:(y=new gE(n,S,x,s),c.push(y),u.set(S,y)),y}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function SE(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function bE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bp(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,_,f,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=f,v.group=m),e++,v}function l(d,p,g,_,f,m,v){v.reversedDepth===!0&&(f=-f);const w=o(d,p,g,_,f,m);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,p,g,_,f,m){const v=o(d,p,g,_,f,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||bE),i.length>1&&i.sort(p||Sp),s.length>1&&s.sort(p||Sp)}function h(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function EE(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new bp,n.set(i,[a])):s>=r.length?(a=new bp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function TE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ye};break;case"SpotLight":t={position:new P,direction:new P,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function AE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let wE=0;function RE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function CE(n){const e=new TE,t=AE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new ke,a=new ke;function o(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,v=0,w=0,M=0,R=0,A=0,x=0,S=0,y=0,E=0;c.sort(RE);for(let N=0,z=c.length;N<z;N++){const I=c[N],X=I.color,H=I.intensity,B=I.distance;let te=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===sr?te=I.shadow.map.texture:te=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=X.r*H,h+=X.g*H,d+=X.b*H;else if(I.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(I.sh.coefficients[O],H);E++}else if(I.isSunLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,Y=t.get(I);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=te;const ne=k.getViewportCount();for(let ce=0;ce<ne;ce++)i.sunShadowMatrix[_+ce]=k.getMatrix(ce),i.sunShadowCascade[_+ce]=k._cascadeData[ce];_+=ne,g++}i.sun[p]=O,p++}else if(I.isDirectionalLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,Y=t.get(I);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=te,i.directionalShadowMatrix[f]=I.shadow.matrix,R++}i.directional[f]=O,f++}else if(I.isSpotLight){const O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(X).multiplyScalar(H),O.distance=B,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[v]=O;const k=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,k.updateMatrices(I),I.castShadow&&y++),i.spotLightMatrix[v]=k.matrix,I.castShadow){const Y=t.get(I);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=te,x++}v++}else if(I.isRectAreaLight){const O=e.get(I);O.color.copy(X).multiplyScalar(H),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=O,w++}else if(I.isPointLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const k=I.shadow,Y=t.get(I);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=te,i.pointShadowMatrix[m]=I.shadow.matrix,A++}i.point[m]=O,m++}else if(I.isHemisphereLight){const O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(H),O.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[M]=O,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.sunLength!==p||C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==R||C.numPointShadows!==A||C.numSpotShadows!==x||C.numSpotMaps!==S||C.numLightProbes!==E)&&(i.sun.length=p,i.directional.length=f,i.spot.length=v,i.rectArea.length=w,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-y,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=E,C.sunLength=p,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=R,C.numPointShadows=A,C.numSpotShadows=x,C.numSpotMaps=S,C.numLightProbes=E,i.version=wE++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0,f=0;const m=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){const M=c[v];if(M.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const R=i.hemi[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Ep(n){const e=new CE(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function LE(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ep(n),e.set(s,[o])):r>=a.length?(o=new Ep(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const PE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IE=`uniform sampler2D shadow_pass;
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
}`,DE=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],NE=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Tp=new ke,va=new P,Gc=new P;function UE(n,e,t){let i=new so;const s=new Je,r=new Je,a=new vt,o=new vM,l=new MM,c={},u=t.maxTextureSize,h={[Ls]:Sn,[Sn]:Ls,[jn]:jn},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:PE,fragmentShader:IE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qe(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let m=this.type;this.render=function(A,x,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===Vx&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);const y=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ur),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=m!==this.type;z&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(X=>X.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,X=A.length;I<X;I++){const H=A[I],B=H.shadow;if(B===void 0){Ie("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const te=B.getFrameExtents();s.multiply(te),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,B.mapSize.y=r.y));const O=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ta){if(H.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ri(s.x,s.y,{format:sr,type:Ii,minFilter:an,magFilter:an,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Zr(s.x,s.y,Qn),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Ps,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Zt,B.map.depthTexture.magFilter=Zt}else H.isPointLight?(B.map=new id(s.x),B.map.depthTexture=new dg(s.x,Pi)):(B.map=new Ri(s.x,s.y),B.map.depthTexture=new Zr(s.x,s.y,Pi)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Ps,this.type===za?(B.map.depthTexture.compareFunction=O?K0:Y0,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Zt,B.map.depthTexture.magFilter=Zt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,S);const Y=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ne=0;ne<k;ne++){const ce=B.getCamera(ne);if(H.isPointLight){const $=B.camera,ie=B.matrix,ae=H.distance||$.far;ae!==$.far&&($.far=ae,$.updateProjectionMatrix()),va.setFromMatrixPosition(H.matrixWorld),$.position.copy(va),Gc.copy($.position),Gc.add(DE[ne]),$.up.copy(NE[ne]),$.lookAt(Gc),$.updateMatrixWorld(),ie.makeTranslation(-va.x,-va.y,-va.z),Tp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Tp,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(B.map),n.clear());const $=B.getViewport(ne);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}i=B.getFrustum(ne),M(x,S,ce,H,Y,this.type)}B.isPointLightShadow!==!0&&this.type===Ta&&v(B,S),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(y,E,C)};function v(A,x){const S=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ri(s.x,s.y,{format:sr,type:Ii}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,S,p,_,null)}function w(A,x,S,y){let E=null;const C=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const N=E.uuid,z=x.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let X=I[z];X===void 0&&(X=E.clone(),I[z]=X,x.addEventListener("dispose",R)),E=X}if(E.visible=x.visible,E.wireframe=x.wireframe,y===Ta?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:h[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=n.properties.get(E);N.light=S}return E}function M(A,x,S,y,E,C){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===Ta)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const I=e.update(A),X=A.material;if(Array.isArray(X)){const H=I.groups;for(let B=0,te=H.length;B<te;B++){const O=H[B],k=X[O.materialIndex];if(k&&k.visible){const Y=w(A,k,y,C);A.onBeforeShadow(n,A,x,S,I,Y,O),n.renderBufferDirect(S,null,I,Y,A,O),A.onAfterShadow(n,A,x,S,I,Y,O)}}}else if(X.visible){const H=w(A,X,y,C);A.onBeforeShadow(n,A,x,S,I,H,null),n.renderBufferDirect(S,null,I,H,A,null),A.onAfterShadow(n,A,x,S,I,H,null)}}const z=A.children;for(let I=0,X=z.length;I<X;I++)M(z[I],x,S,y,E,C)}function R(A){A.target.removeEventListener("dispose",R);for(const S in c){const y=c[S],E=A.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function FE(n,e){function t(){let D=!1;const j=new vt;let K=null;const me=new vt(0,0,0,0);return{setMask:function(ue){K!==ue&&!D&&(n.colorMask(ue,ue,ue,ue),K=ue)},setLocked:function(ue){D=ue},setClear:function(ue,fe,Pe,Ke,oe){oe===!0&&(ue*=Ke,fe*=Ke,Pe*=Ke),j.set(ue,fe,Pe,Ke),me.equals(j)===!1&&(n.clearColor(ue,fe,Pe,Ke),me.copy(j))},reset:function(){D=!1,K=null,me.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,K=null,me=null,ue=null;return{setReversed:function(fe){if(j!==fe){const Pe=e.get("EXT_clip_control");fe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),j=fe;const Ke=ue;ue=null,this.setClear(Ke)}},getReversed:function(){return j},setTest:function(fe){fe?le(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(fe){K!==fe&&!D&&(n.depthMask(fe),K=fe)},setFunc:function(fe){if(j&&(fe=Tv[fe]),me!==fe){switch(fe){case pu:n.depthFunc(n.NEVER);break;case mu:n.depthFunc(n.ALWAYS);break;case gu:n.depthFunc(n.LESS);break;case Za:n.depthFunc(n.LEQUAL);break;case _u:n.depthFunc(n.EQUAL);break;case xu:n.depthFunc(n.GEQUAL);break;case vu:n.depthFunc(n.GREATER);break;case Mu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=fe}},setLocked:function(fe){D=fe},setClear:function(fe){ue!==fe&&(ue=fe,j&&(fe=1-fe),n.clearDepth(fe))},reset:function(){D=!1,K=null,me=null,ue=null,j=!1}}}function s(){let D=!1,j=null,K=null,me=null,ue=null,fe=null,Pe=null,Ke=null,oe=null;return{setTest:function(Ne){D||(Ne?le(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Ne){j!==Ne&&!D&&(n.stencilMask(Ne),j=Ne)},setFunc:function(Ne,Xe,Se){(K!==Ne||me!==Xe||ue!==Se)&&(n.stencilFunc(Ne,Xe,Se),K=Ne,me=Xe,ue=Se)},setOp:function(Ne,Xe,Se){(fe!==Ne||Pe!==Xe||Ke!==Se)&&(n.stencilOp(Ne,Xe,Se),fe=Ne,Pe=Xe,Ke=Se)},setLocked:function(Ne){D=Ne},setClear:function(Ne){oe!==Ne&&(n.clearStencil(Ne),oe=Ne)},reset:function(){D=!1,j=null,K=null,me=null,ue=null,fe=null,Pe=null,Ke=null,oe=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,w=null,M=null,R=null,A=null,x=null,S=new ye(0,0,0),y=0,E=!1,C=null,N=null,z=null,I=null,X=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,te=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=te>=1):O.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=te>=2);let k=null,Y={};const ne=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),$=new vt().fromArray(ne),ie=new vt().fromArray(ce);function ae(D,j,K,me){const ue=new Uint8Array(4),fe=n.createTexture();n.bindTexture(D,fe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<K;Pe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(j+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return fe}const Te={};Te[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(Za),cn(!1),ht(cf),le(n.CULL_FACE),Ut(Ur);function le(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ue(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function ot(D,j){return d[D]!==j?(n.bindFramebuffer(D,j),d[D]=j,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ce(D,j){let K=g,me=!1;if(D){K=p.get(j),K===void 0&&(K=[],p.set(j,K));const ue=D.textures;if(K.length!==ue.length||K[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Pe=ue.length;fe<Pe;fe++)K[fe]=n.COLOR_ATTACHMENT0+fe;K.length=ue.length,me=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,me=!0);me&&n.drawBuffers(K)}function je(D){return _!==D?(n.useProgram(D),_=D,!0):!1}const Qe={[Rr]:n.FUNC_ADD,[Xx]:n.FUNC_SUBTRACT,[$x]:n.FUNC_REVERSE_SUBTRACT};Qe[qx]=n.MIN,Qe[Yx]=n.MAX;const We={[Kx]:n.ZERO,[Zx]:n.ONE,[Jx]:n.SRC_COLOR,[L0]:n.SRC_ALPHA,[iv]:n.SRC_ALPHA_SATURATE,[tv]:n.DST_COLOR,[Qx]:n.DST_ALPHA,[jx]:n.ONE_MINUS_SRC_COLOR,[P0]:n.ONE_MINUS_SRC_ALPHA,[nv]:n.ONE_MINUS_DST_COLOR,[ev]:n.ONE_MINUS_DST_ALPHA,[sv]:n.CONSTANT_COLOR,[rv]:n.ONE_MINUS_CONSTANT_COLOR,[av]:n.CONSTANT_ALPHA,[ov]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(D,j,K,me,ue,fe,Pe,Ke,oe,Ne){if(D===Ur){f===!0&&(Ue(n.BLEND),f=!1);return}if(f===!1&&(le(n.BLEND),f=!0),D!==Wx){if(D!==m||Ne!==E){if((v!==Rr||R!==Rr)&&(n.blendEquation(n.FUNC_ADD),v=Rr,R=Rr),Ne)switch(D){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uf:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}w=null,M=null,A=null,x=null,S.set(0,0,0),y=0,m=D,E=Ne}return}ue=ue||j,fe=fe||K,Pe=Pe||me,(j!==v||ue!==R)&&(n.blendEquationSeparate(Qe[j],Qe[ue]),v=j,R=ue),(K!==w||me!==M||fe!==A||Pe!==x)&&(n.blendFuncSeparate(We[K],We[me],We[fe],We[Pe]),w=K,M=me,A=fe,x=Pe),(Ke.equals(S)===!1||oe!==y)&&(n.blendColor(Ke.r,Ke.g,Ke.b,oe),S.copy(Ke),y=oe),m=D,E=!1}function Vt(D,j){D.side===jn?Ue(n.CULL_FACE):le(n.CULL_FACE);let K=D.side===Sn;j&&(K=!K),cn(K),D.blending===Fr&&D.transparent===!1?Ut(Ur):Ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const me=D.stencilWrite;o.setTest(me),me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Wt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function cn(D){C!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),C=D)}function ht(D){D!==Hx?(le(n.CULL_FACE),D!==N&&(D===cf?n.cullFace(n.BACK):D===Gx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),N=D}function Un(D){D!==z&&(B&&n.lineWidth(D),z=D)}function Wt(D,j,K){D?(le(n.POLYGON_OFFSET_FILL),(I!==j||X!==K)&&(I=j,X=K,a.getReversed()&&(j=-j,K=-K),n.polygonOffset(j,K))):Ue(n.POLYGON_OFFSET_FILL)}function Ye(D){D?le(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function rt(D){D===void 0&&(D=n.TEXTURE0+H-1),k!==D&&(n.activeTexture(D),k=D)}function Ft(D,j,K){K===void 0&&(k===null?K=n.TEXTURE0+H-1:K=k);let me=Y[K];me===void 0&&(me={type:void 0,texture:void 0},Y[K]=me),(me.type!==D||me.texture!==j)&&(k!==K&&(n.activeTexture(K),k=K),n.bindTexture(D,j||Te[D]),me.type=D,me.texture=j)}function F(){const D=Y[k];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function un(){try{n.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function bt(){try{n.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Me(){try{n.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Kt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ze(){try{n.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function L(){try{n.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function b(){try{n.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function V(){try{n.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function se(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ee(D,j){h[D]!==j&&(n.pixelStorei(D,j),h[D]=j)}function de(D){$.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function xe(D){ie.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function Z(D,j){let K=c.get(j);K===void 0&&(K=new WeakMap,c.set(j,K));let me=K.get(D);me===void 0&&(me=n.getUniformBlockIndex(j,D.name),n.uniformBlockBinding(j,me,me),K.set(D,me))}function J(D,j,K){const ue=c.get(j).get(D);l[ue]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,K),l[ue]=K)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,Y={},d={},l={},p=new WeakMap,g=[],_=null,f=!1,m=null,v=null,w=null,M=null,R=null,A=null,x=null,S=new ye(0,0,0),y=0,E=!1,C=null,N=null,z=null,I=null,X=null,$.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ue,bindFramebuffer:ot,drawBuffers:Ce,useProgram:je,setBlending:Ut,setMaterial:Vt,setFlipSided:cn,setCullFace:ht,setLineWidth:Un,setPolygonOffset:Wt,setScissorTest:Ye,activeTexture:rt,bindTexture:Ft,unbindTexture:F,compressedTexImage2D:un,compressedTexImage3D:bt,texImage2D:b,texImage3D:V,pixelStorei:ee,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:ze,texStorage3D:L,texSubImage2D:Nt,texSubImage3D:Me,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Fe,scissor:de,viewport:xe,reset:pe}}function OE(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(L=>g.delete(L));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,b){return f?new OffscreenCanvas(L,b):no("canvas")}function v(L,b,V){let se=1;const ee=ze(L);if((ee.width>V||ee.height>V)&&(se=V/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const de=Math.floor(se*ee.width),xe=Math.floor(se*ee.height);d===void 0&&(d=m(de,xe));const Z=b?m(de,xe):d;return Z.width=de,Z.height=xe,Z.getContext("2d").drawImage(L,0,0,de,xe),Ie("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+xe+")."),Z}else return"data"in L&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function w(L){return L.generateMipmaps}function M(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(L,b,V,se,ee,de=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe;se&&(xe=e.get("EXT_texture_norm16"),xe||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8),V===n.UNSIGNED_SHORT&&xe&&(Z=xe.R16_EXT),V===n.SHORT&&xe&&(Z=xe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),b===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8),V===n.UNSIGNED_SHORT&&xe&&(Z=xe.RG16_EXT),V===n.SHORT&&xe&&(Z=xe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_SHORT&&xe&&(Z=xe.RGB16_EXT),V===n.SHORT&&xe&&(Z=xe.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){const J=de?Dl:et.getTransfer(ee);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=J===mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&xe&&(Z=xe.RGBA16_EXT),V===n.SHORT&&xe&&(Z=xe.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(L,b){let V;return L?b===null||b===Pi||b===Yr?V=n.DEPTH24_STENCIL8:b===Qn?V=n.DEPTH32F_STENCIL8:b===ja&&(V=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pi||b===Yr?V=n.DEPTH_COMPONENT24:b===Qn?V=n.DEPTH_COMPONENT32F:b===ja&&(V=n.DEPTH_COMPONENT16),V}function S(L,b){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==Zt&&L.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function y(L){const b=new WeakRef(L);i.get(L).__ref=b,g.add(b),_.register(L,b,b)}function E(L){const b=i.get(L).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function C(L){z(L.target)}function N(L){I(L.target)}function z(L){L.removeEventListener("dispose",C),E(L),H(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function I(L){L.removeEventListener("dispose",N),E(L),te(L)}function X(){for(const L of g){const b=L.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):z(b))}g.clear(),h.clear()}function H(L){const b=i.get(L);if(b.__webglInit===void 0)return;const V=L.source,se=p.get(V);if(se){const ee=se[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(L),Object.keys(se).length===0&&p.delete(V)}i.remove(L)}function B(L){const b=i.get(L);n.deleteTexture(b.__webglTexture);const V=L.source,se=p.get(V);delete se[b.__cacheKey],a.memory.textures--}function te(L){const b=i.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();const V=L.depthTexture;if(V&&V.renderTarget===L&&z(V),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let de=0;de<b.__webglFramebuffer[ee].length;de++)n.deleteFramebuffer(b.__webglFramebuffer[ee][de]);else n.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[ee]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const se=L.textures;for(let ee=0,de=se.length;ee<de;ee++){const xe=i.get(se[ee]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(L)}let O=0;function k(){O=0}function Y(){return O}function ne(L){O=L}function ce(){const L=O;return L>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function $(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ie(L,b){const V=i.get(L);if(L.isVideoTexture&&Kt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const se=L.image;if(se===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(V,L,b);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function ae(L,b){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Vt(V,L,b);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function Te(L,b){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Vt(V,L,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function le(L,b){const V=i.get(L);if(L.version>0&&V.__version!==L.version){cn(V,L,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const Ue={[ir]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},ot={[Zt]:n.NEAREST,[k0]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},Ce={[gv]:n.NEVER,[Z0]:n.ALWAYS,[_v]:n.LESS,[Y0]:n.LEQUAL,[xv]:n.EQUAL,[K0]:n.GEQUAL,[vv]:n.GREATER,[Mv]:n.NOTEQUAL};function je(L,b){if(b.type===Qn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===an||b.magFilter===ml||b.magFilter===Aa||b.magFilter===ui||b.minFilter===an||b.minFilter===ml||b.minFilter===Aa||b.minFilter===ui)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ue[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ue[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ue[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ot[b.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Aa&&b.minFilter!==ui||b.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Qe(L,b){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",C),y(b));const se=b.source;let ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));const de=$(b);if(de!==L.__cacheKey){ee[de]===void 0&&(ee[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[de].usedTimes++;const xe=ee[L.__cacheKey];xe!==void 0&&(ee[L.__cacheKey].usedTimes--,xe.usedTimes===0&&B(b)),L.__cacheKey=de,L.__webglTexture=ee[de].texture}return V}function We(L,b,V){return Math.floor(Math.floor(L/V)/b)}function Ut(L,b,V,se){const de=L.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,se,b.data);else{de.sort((D,j)=>D.start-j.start);let xe=0;for(let D=1;D<de.length;D++){const j=de[xe],K=de[D],me=j.start+j.count,ue=We(K.start,b.width,4),fe=We(j.start,b.width,4);K.start<=me+1&&ue===fe&&We(K.start+K.count-1,b.width,4)===ue?j.count=Math.max(j.count,K.start+K.count-j.start):(++xe,de[xe]=K)}de.length=xe+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let D=0,j=de.length;D<j;D++){const K=de[D],me=Math.floor(K.start/4),ue=Math.ceil(K.count/4),fe=me%b.width,Pe=Math.floor(me/b.width),Ke=ue,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,fe,Pe,Ke,oe,V,se,b.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Vt(L,b,V){let se=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(se=n.TEXTURE_3D);const ee=Qe(L,b),de=b.source;t.bindTexture(se,L.__webglTexture,n.TEXTURE0+V);const xe=i.get(de);if(de.version!==xe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const oe=et.getPrimaries(et.workingColorSpace),Ne=b.colorSpace===ys?null:et.getPrimaries(b.colorSpace),Xe=b.colorSpace===ys||oe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let J=v(b.image,!1,s.maxTextureSize);J=Fe(b,J);const pe=r.convert(b.format,b.colorSpace),D=r.convert(b.type);let j=A(b.internalFormat,pe,D,b.normalized,b.colorSpace,b.isVideoTexture);je(se,b);let K;const me=b.mipmaps,ue=b.isVideoTexture!==!0,fe=xe.__version===void 0||ee===!0,Pe=de.dataReady,Ke=S(b,J);if(b.isDepthTexture)j=x(b.format===bs,b.type),fe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,j,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,pe,D,null));else if(b.isDataTexture)if(me.length>0){ue&&fe&&t.texStorage2D(n.TEXTURE_2D,Ke,j,me[0].width,me[0].height);for(let oe=0,Ne=me.length;oe<Ne;oe++)K=me[oe],ue?Pe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,pe,D,K.data):t.texImage2D(n.TEXTURE_2D,oe,j,K.width,K.height,0,pe,D,K.data);b.generateMipmaps=!1}else ue?(fe&&t.texStorage2D(n.TEXTURE_2D,Ke,j,J.width,J.height),Pe&&Ut(b,J,pe,D)):t.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,pe,D,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ue&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,j,me[0].width,me[0].height,J.depth);for(let oe=0,Ne=me.length;oe<Ne;oe++)if(K=me[oe],b.format!==hi)if(pe!==null)if(ue){if(Pe)if(b.layerUpdates.size>0){const Xe=sp(K.width,K.height,b.format,b.type);for(const Se of b.layerUpdates){const pt=K.data.subarray(Se*Xe/K.data.BYTES_PER_ELEMENT,(Se+1)*Xe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Se,K.width,K.height,1,pe,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,J.depth,pe,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,j,K.width,K.height,J.depth,0,K.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,J.depth,pe,D,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,j,K.width,K.height,J.depth,0,pe,D,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ue&&fe&&t.texStorage2D(n.TEXTURE_2D,Ke,j,me[0].width,me[0].height);for(let oe=0,Ne=me.length;oe<Ne;oe++)K=me[oe],b.format!==hi?pe!==null?ue?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,pe,K.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,j,K.width,K.height,0,K.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Pe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,pe,D,K.data):t.texImage2D(n.TEXTURE_2D,oe,j,K.width,K.height,0,pe,D,K.data)}else if(b.isDataArrayTexture)if(ue){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,j,J.width,J.height,J.depth),Pe)if(b.layerUpdates.size>0){const oe=sp(J.width,J.height,b.format,b.type);for(const Ne of b.layerUpdates){const Xe=J.data.subarray(Ne*oe/J.data.BYTES_PER_ELEMENT,(Ne+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,J.width,J.height,1,pe,D,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,D,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,pe,D,J.data);else if(b.isData3DTexture)ue?(fe&&t.texStorage3D(n.TEXTURE_3D,Ke,j,J.width,J.height,J.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,D,J.data)):t.texImage3D(n.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,pe,D,J.data);else if(b.isFramebufferTexture){if(fe)if(ue)t.texStorage2D(n.TEXTURE_2D,Ke,j,J.width,J.height);else{let oe=J.width,Ne=J.height;for(let Xe=0;Xe<Ke;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,j,oe,Ne,0,pe,D,null),oe>>=1,Ne>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),J.parentNode!==oe){oe.appendChild(J),h.add(b),oe.onpaint=Ne=>{const Xe=Ne.changedElements;for(const Se of h)Xe.includes(Se.image)&&(Se.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const Xe=n.RGBA,Se=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,Se,pt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ue&&fe){const oe=ze(me[0]);t.texStorage2D(n.TEXTURE_2D,Ke,j,oe.width,oe.height)}for(let oe=0,Ne=me.length;oe<Ne;oe++)K=me[oe],ue?Pe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,pe,D,K):t.texImage2D(n.TEXTURE_2D,oe,j,pe,D,K);b.generateMipmaps=!1}else if(ue){if(fe){const oe=ze(J);t.texStorage2D(n.TEXTURE_2D,Ke,j,oe.width,oe.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,D,J)}else t.texImage2D(n.TEXTURE_2D,0,j,pe,D,J);w(b)&&b.mipmapsAutoUpdate===!0&&M(se),xe.__version=de.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function cn(L,b,V){if(b.image.length!==6)return;const se=Qe(L,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const de=i.get(ee);if(ee.version!==de.__version||se===!0){t.activeTexture(n.TEXTURE0+V);const xe=et.getPrimaries(et.workingColorSpace),Z=b.colorSpace===ys?null:et.getPrimaries(b.colorSpace),J=b.colorSpace===ys||xe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,j=[];for(let Se=0;Se<6;Se++)!pe&&!D?j[Se]=v(b.image[Se],!0,s.maxCubemapSize):j[Se]=D?b.image[Se].image:b.image[Se],j[Se]=Fe(b,j[Se]);const K=j[0],me=r.convert(b.format,b.colorSpace),ue=r.convert(b.type);let fe=A(b.internalFormat,me,ue,b.normalized,b.colorSpace);const Pe=b.isVideoTexture!==!0,Ke=de.__version===void 0||se===!0,oe=ee.dataReady;let Ne=S(b,K);je(n.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(fe=x(b.format===bs,b.type),Ke)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,K.width,K.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,K.width,K.height,0,me,ue,null)}else if(pe){Pe&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,fe,K.width,K.height);for(let Se=0;Se<6;Se++){Xe=j[Se].mipmaps;for(let pt=0;pt<Xe.length;pt++){const tn=Xe[pt];b.format!==hi?me!==null?Pe?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,tn.width,tn.height,me,tn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,fe,tn.width,tn.height,0,tn.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,tn.width,tn.height,me,ue,tn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,fe,tn.width,tn.height,0,me,ue,tn.data)}}}else{if(Xe=b.mipmaps,Pe&&Ke){Xe.length>0&&Ne++;const Se=ze(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,fe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(D){Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,j[Se].width,j[Se].height,me,ue,j[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,j[Se].width,j[Se].height,0,me,ue,j[Se].data);for(let pt=0;pt<Xe.length;pt++){const ls=Xe[pt].image[Se].image;Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,ls.width,ls.height,me,ue,ls.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,fe,ls.width,ls.height,0,me,ue,ls.data)}}else{Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,ue,j[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,me,ue,j[Se]);for(let pt=0;pt<Xe.length;pt++){const tn=Xe[pt];Pe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,me,ue,tn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,fe,me,ue,tn.image[Se])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),de.__version=ee.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ht(L,b,V,se,ee,de){const xe=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),J=A(V.internalFormat,xe,Z,V.normalized,V.colorSpace),pe=i.get(b),D=i.get(V);if(D.__renderTarget=b,!pe.__hasExternalTextures){const j=Math.max(1,b.width>>de),K=Math.max(1,b.height>>de);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,J,j,K,b.depth,0,xe,Z,null):t.texImage2D(ee,de,J,j,K,0,xe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,D.__webglTexture,0,Nt(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,D.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(L,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){const se=b.depthTexture,ee=se&&se.isDepthTexture?se.type:null,de=x(b.stencilBuffer,ee),xe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(b),de,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(b),de,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,de,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{const se=b.textures;for(let ee=0;ee<se.length;ee++){const de=se[ee],xe=r.convert(de.format,de.colorSpace),Z=r.convert(de.type),J=A(de.internalFormat,xe,Z,de.normalized,de.colorSpace);Me(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(b),J,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(b),J,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,J,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(L,b,V){const se=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(b.depthTexture);ee.__renderTarget=b;const de=se?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||de.width!==b.width||de.height!==b.height)&&(de.width=b.width,de.height=b.height,b.depthTexture.needsUpdate=!0),se?le(b.depthTexture,0):ie(b.depthTexture,0);const xe=ee.__webglTexture,Z=Nt(b),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,pe=b.depthTexture.format===bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ps)Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,J,xe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,pe,J,xe,0);else if(b.depthTexture.format===bs)Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,J,xe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,pe,J,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(L){const b=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const se=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),se){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=se}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let se=0;se<6;se++)Wt(b.__webglFramebuffer[se],L,se);else L.texture.mipmaps.length>0?Wt(b.__webglFramebuffer[0],L,0):Wt(b.__webglFramebuffer,L,0);else if(V){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=n.createRenderbuffer(),Un(b.__webglDepthbuffer[se],L,!1);else{const ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=b.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,de)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Un(b.__webglDepthbuffer,L,!1);else{const ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(L,b,V){const se=i.get(L);b!==void 0&&ht(se.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ye(L)}function Ft(L){const b=L.texture,V=i.get(L),se=i.get(b);L.addEventListener("dispose",N),y(L);const ee=L.textures,de=L.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=b.version,a.memory.textures++),de){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)V.__webglFramebuffer[Z][J]=n.createFramebuffer()}else V.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)V.__webglFramebuffer[Z]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(xe)for(let Z=0,J=ee.length;Z<J;Z++){const pe=i.get(ee[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Me(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){const J=ee[Z];V.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const pe=r.convert(J.format,J.colorSpace),D=r.convert(J.type),j=A(J.internalFormat,pe,D,J.normalized,J.colorSpace,L.isXRRenderTarget===!0),K=Nt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,j,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Un(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),je(n.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ht(V.__webglFramebuffer[Z][J],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ht(V.__webglFramebuffer[Z],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Z=0,J=ee.length;Z<J;Z++){const pe=ee[Z],D=i.get(pe);let j=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,D.__webglTexture),je(j,pe),ht(V.__webglFramebuffer,L,pe,n.COLOR_ATTACHMENT0+Z,j,0),w(pe)&&M(j)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),je(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ht(V.__webglFramebuffer[J],L,b,n.COLOR_ATTACHMENT0,Z,J);else ht(V.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,Z,0);w(b)?M(Z):b.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ye(L)}function F(L){const b=L.textures;for(let V=0,se=b.length;V<se;V++){const ee=b[V];if(w(ee)&&ee.mipmapsAutoUpdate===!0){const de=R(L),xe=i.get(ee).__webglTexture;t.bindTexture(de,xe),M(de),t.unbindTexture()}}}const un=[];function bt(L){if(L.samples>0){if(Me(L)===!1){const b=L.textures,V=L.width,se=L.height;let ee=n.COLOR_BUFFER_BIT;const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),Z=b.length>1;if(Z)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const D=i.get(b[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,V,se,0,0,V,se,ee,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&un.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);const D=i.get(b[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Nt(L){return Math.min(s.maxSamples,L.samples)}function Me(L){const b=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(L){const b=a.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Fe(L,b){const V=L.colorSpace,se=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Vn&&V!==ys&&(et.getTransfer(V)===mt?(se!==hi||ee!==Hn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",V)),b}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=k,this.getTextureUnits=Y,this.setTextureUnits=ne,this.setTexture2D=ie,this.setTexture2DArray=ae,this.setTexture3D=Te,this.setTextureCube=le,this.rebindTextures=rt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Me,this.dispose=X}function zE(n,e){function t(i,s=ys){let r;const a=et.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Uh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===V0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===W0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===H0)return n.BYTE;if(i===G0)return n.SHORT;if(i===ja)return n.UNSIGNED_SHORT;if(i===Nh)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===X0)return n.ALPHA;if(i===$0)return n.RGB;if(i===hi)return n.RGBA;if(i===Ps)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===Oh)return n.RED;if(i===zh)return n.RED_INTEGER;if(i===sr)return n.RG;if(i===Bh)return n.RG_INTEGER;if(i===kh)return n.RGBA_INTEGER;if(i===gl||i===_l||i===xl||i===vl)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yu||i===Su||i===bu||i===Eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tu||i===Au||i===wu||i===Ru||i===Cu||i===Ll||i===Lu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tu||i===Au)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ru)return r.COMPRESSED_R11_EAC;if(i===Cu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ll)return r.COMPRESSED_RG11_EAC;if(i===Lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pu||i===Iu||i===Du||i===Nu||i===Uu||i===Fu||i===Ou||i===zu||i===Bu||i===ku||i===Hu||i===Gu||i===Vu||i===Wu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Iu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Du)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ou)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ku)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xu||i===$u||i===qu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xu)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===Ku||i===Pl||i===Zu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const BE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kE=`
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

}`;class HE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new fg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wn({vertexShader:BE,fragmentShader:kE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GE extends lr{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new HE,m={},v=t.getContextAttributes();let w=null,M=null;const R=[],A=[],x=new Je;let S=null,y=null;const E=new Pn;E.viewport=new vt;const C=new Pn;C.viewport=new vt;const N=[E,C],z=new XM;let I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=R[$];return ie===void 0&&(ie=new yc,R[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=R[$];return ie===void 0&&(ie=new yc,R[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=R[$];return ie===void 0&&(ie=new yc,R[$]=ie),ie.getHandSpace()};function H($){const ie=A.indexOf($.inputSource);if(ie===-1)return;const ae=R[ie];ae!==void 0&&(ae.update($.inputSource,$.frame,c||a),ae.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",te);for(let $=0;$<R.length;$++){const ie=A[$];ie!==null&&(A[$]=null,R[$].disconnect(ie))}I=null,X=null,f.reset();for(const $ in m)delete m[$];if(e.setRenderTarget(w),p=null,d=null,h=null,s=null,M=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),y!==null){const $=y.camera;$.fov=y.fov,$.zoom=y.zoom,$.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Te=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?bs:Ps,Te=v.stencil?Yr:Pi);const Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ri(d.textureWidth,d.textureHeight,{format:hi,type:Hn,depthTexture:new Zr(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ri(p.framebufferWidth,p.framebufferHeight,{format:hi,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function te($){for(let ie=0;ie<$.removed.length;ie++){const ae=$.removed[ie],Te=A.indexOf(ae);Te>=0&&(A[Te]=null,R[Te].disconnect(ae))}for(let ie=0;ie<$.added.length;ie++){const ae=$.added[ie];let Te=A.indexOf(ae);if(Te===-1){for(let Ue=0;Ue<R.length;Ue++)if(Ue>=A.length){A.push(ae),Te=Ue;break}else if(A[Ue]===null){A[Ue]=ae,Te=Ue;break}if(Te===-1)break}const le=R[Te];le&&le.connect(ae)}}function O($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ie=$.near,ae=$.far;f.texture!==null&&(f.depthNear>0&&(ie=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),z.near=C.near=E.near=ie,z.far=C.far=E.far=ae,(I!==z.near||X!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,X=z.far),z.layers.mask=$.layers.mask|6,E.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;const Te=$.parent,le=z.cameras;O(z,Te);for(let Ue=0;Ue<le.length;Ue++)O(le[Ue],Te);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),y===null&&$.isPerspectiveCamera&&(y={camera:$,fov:$.fov,zoom:$.zoom}),k($,z,Te)};function k($,ie,ae){ae===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Kr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(z)},this.getCameraTexture=function($){return m[$]};let Y=null;function ne($,ie){if(u=ie.getViewerPose(c||a),g=ie,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Te=!1;ae.length!==z.cameras.length&&(z.cameras.length=0,Te=!0);for(let Ce=0;Ce<ae.length;Ce++){const je=ae[Ce];let Qe=null;if(p!==null)Qe=p.getViewport(je);else{const Ut=h.getViewSubImage(d,je);Qe=Ut.viewport,Ce===0&&(e.setRenderTargetTextures(M,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(M))}let We=N[Ce];We===void 0&&(We=new Pn,We.layers.enable(Ce),We.viewport=new vt,N[Ce]=We),We.matrix.fromArray(je.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(je.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ce===0&&(z.matrix.copy(We.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Te===!0&&z.cameras.push(We)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Ce=h.getDepthInformation(ae[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Ce=0;Ce<ae.length;Ce++){const je=ae[Ce].camera;if(je){let Qe=m[je];Qe||(Qe=new fg,m[je]=Qe);const We=h.getCameraImage(je);Qe.sourceTexture=We}}}}for(let ae=0;ae<R.length;ae++){const Te=A[ae],le=R[ae];Te!==null&&le!==void 0&&le.update(Te,ie,c||a)}Y&&Y($,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const ce=new Mg;ce.setAnimationLoop(ne),this.setAnimationLoop=function($){Y=$},this.dispose=function(){}}}const VE=new ke,Lg=new Be;Lg.set(-1,0,0,0,1,0,0,0,1);function WE(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,pg(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,w):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Sn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Sn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=e.get(m),w=v.envMap,M=v.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(VE.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Lg),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=w*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function XE(n,e,t,i){let s={},r={};function a(v,w){const M=w.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));const R=w.program;i.updateUBOMapping(v,R);const A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){const w=n.createBuffer(),M=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){const w=s[v.id],M=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,x=M.length;A<x;A++){const S=M[A];if(Array.isArray(S))for(let y=0,E=S.length;y<E;y++)u(S[y],A,y,R);else u(S,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,w,M,R){if(d(v,w,M,R)===!0){const A=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let y=0;y<x.length;y++){const E=x[y],C=_(E,!0);h(E,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function h(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,R){const A=v.value,x=w+"_"+M;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);const S=R[x];let y=!1;for(let E=0;E<A.length;E++)p(A[E],S,E)===!0&&(y=!0);return y}return p(A,R,x)}function p(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{const R=w[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){const w=v.uniforms;let M=0;const R=16;for(let x=0,S=w.length;x<S;x++){const y=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,C=y.length;E<C;E++){const N=y[E],z=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(w[x])||Array.isArray(N.value);let X=M;for(let B=0,te=z.length;B<te;B++){const O=z[B],k=_(O,I),Y=M%R,ne=Y%k.boundary,ce=Y+ne;M+=ne,ce!==0&&R-ce<k.storage&&(M+=R-ce),B===0&&(X=M),M+=k.storage}const H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((M-X)/Float32Array.BYTES_PER_ELEMENT),N.__offset=X}}const A=M%R;return A>0&&(M+=R-A),v.__size=M,v.__cache={},this}function _(v,w){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){const w=v.target;w.removeEventListener("dispose",f),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const $E=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function qE(){return yi===null&&(yi=new qh($E,16,16,sr,Ii),yi.name="DFG_LUT",yi.minFilter=an,yi.magFilter=an,yi.wrapS=Ai,yi.wrapT=Ai,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class YE{constructor(e={}){const{canvas:t=bv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Hn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=p,f=new Set([kh,Bh,zh]),m=new Set([Hn,Pi,ja,Yr,Uh,Fh]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const x=[],S=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,N=null,z=null,I=null,X=null;this._outputColorSpace=qt;let H=0,B=0,te=null,O=-1,k=null;const Y=new vt,ne=new vt;let ce=null;const $=new ye(0);let ie=0,ae=t.width,Te=t.height,le=1,Ue=null,ot=null;const Ce=new vt(0,0,ae,Te),je=new vt(0,0,ae,Te);let Qe=!1;const We=new so,Ut=new Kh;let Vt=!1,cn=!1;const ht=new ke,Un=new P,Wt=new vt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Ft(){return te===null?le:1}let F=i;function un(T,U){return t.getContext(T,U)}let bt,Nt,Me,Kt,Fe,ze,L,b,V,se,ee,de,xe,Z,J,pe,D,j,K,me,ue,fe,Pe;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),F===null){const U="webgl2";if(F=un(U,T),F===null)throw un(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(T){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Oe("WebGLRenderer: "+T.message),T}function Ke(){bt=new J1(F),bt.init(),ue=new zE(F,bt),Nt=new k1(F,bt,e,ue),Me=new FE(F,bt),Nt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),z=F.createFramebuffer(),I=F.createFramebuffer(),X=F.createFramebuffer(),Kt=new eb(F),Fe=new SE,ze=new OE(F,bt,Me,Fe,Nt,ue,Kt),L=new Z1(E),b=new ny(F),fe=new z1(F,b),V=new j1(F,b,Kt,fe),se=new nb(F,V,b,fe,Kt),j=new tb(F,Nt,ze),J=new H1(Fe),ee=new yE(E,L,bt,Nt,fe,J),de=new WE(E,Fe),xe=new EE,Z=new LE(bt),D=new O1(E,L,Me,se,g,l),pe=new UE(E,se,Nt),Pe=new XE(F,Kt,Nt,Me),K=new B1(F,bt,Kt),me=new Q1(F,bt,Kt),Kt.programs=ee.programs,E.capabilities=Nt,E.extensions=bt,E.properties=Fe,E.renderLists=xe,E.shadowMap=pe,E.state=Me,E.info=Kt}_!==Hn&&(y=new sb(_,t.width,t.height,o,s,r));const oe=new GE(E,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(ae,Te,!1))},this.getSize=function(T){return T.set(ae,Te)},this.setSize=function(T,U,q=!0){if(oe.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=T,Te=U,t.width=Math.floor(T*le),t.height=Math.floor(U*le),q===!0&&(t.style.width=T+"px",t.style.height=U+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(ae*le,Te*le).floor()},this.setDrawingBufferSize=function(T,U,q){ae=T,Te=U,le=q,t.width=Math.floor(T*q),t.height=Math.floor(U*q),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===Hn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(Ce)},this.setViewport=function(T,U,q,G){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,U,q,G),Me.viewport(Y.copy(Ce).multiplyScalar(Ft()).round())},this.getScissor=function(T){return T.copy(je)},this.setScissor=function(T,U,q,G){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,U,q,G),Me.scissor(ne.copy(je).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(T){Me.setScissorTest(Qe=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,q=!0){let G=0;if(T){let W=!1;if(te!==null){const ve=te.texture.format;W=f.has(ve)}if(W){const ve=te.texture.type,Ae=m.has(ve),_e=D.getClearColor(),Ee=D.getClearAlpha(),Le=_e.r,He=_e.g,nt=_e.b;Ae?(v[0]=Le,v[1]=He,v[2]=nt,v[3]=Ee,F.clearBufferuiv(F.COLOR,0,v)):(w[0]=Le,w[1]=He,w[2]=nt,w[3]=Ee,F.clearBufferiv(F.COLOR,0,w))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),D.dispose(),xe.dispose(),Z.dispose(),ze.dispose(),Fe.dispose(),L.dispose(),se.dispose(),V.dispose(),fe.dispose(),Pe.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",jd),oe.removeEventListener("sessionend",Qd),Us.stop()};function Ne(T){T.preventDefault(),Nl("WebGLRenderer: Context Lost."),C=!0}function Xe(){Nl("WebGLRenderer: Context Restored."),C=!1;const T=Kt.autoReset,U=pe.enabled,q=pe.autoUpdate,G=pe.needsUpdate,W=pe.type;Ke(),Kt.autoReset=T,pe.enabled=U,pe.autoUpdate=q,pe.needsUpdate=G,pe.type=W}function Se(T){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pt(T){const U=T.target;U.removeEventListener("dispose",pt),tn(U)}function tn(T){ls(T),Fe.remove(T)}function ls(T){const U=Fe.get(T).programs;U!==void 0&&(U.forEach(function(q){ee.releaseProgram(q)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,q,G,W,ve){U===null&&(U=Ye);const Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=Fx(T,U,q,G,W);Me.setMaterial(G,Ae);let Ee=q.index,Le=1;if(G.wireframe===!0){if(Ee=V.getWireframeAttribute(q),Ee===void 0)return;Le=2}const He=q.drawRange,nt=q.attributes.position;let we=He.start*Le,it=(He.start+He.count)*Le;ve!==null&&(we=Math.max(we,ve.start*Le),it=Math.min(it,(ve.start+ve.count)*Le)),Ee!==null?(we=Math.max(we,0),it=Math.min(it,Ee.count)):nt!=null&&(we=Math.max(we,0),it=Math.min(it,nt.count));const Xt=it-we;if(Xt<0||Xt===1/0)return;fe.setup(W,G,_e,q,Ee);let wt,Et=K;if(Ee!==null&&(wt=b.get(Ee),Et=me,Et.setIndex(wt)),W.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*Ft()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(W.isLine){let mn=G.linewidth;mn===void 0&&(mn=1),Me.setLineWidth(mn*Ft()),W.isLineSegments?Et.setMode(F.LINES):W.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else W.isPoints?Et.setMode(F.POINTS):W.isSprite&&Et.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const mn=W._multiDrawStarts,Re=W._multiDrawCounts,En=W._multiDrawCount,ct=Ee?b.get(Ee).bytesPerElement:1,Fs=Fe.get(G).currentProgram.getUniforms();for(let gn=0;gn<En;gn++)Fs.setValue(F,"_gl_DrawID",gn),Et.render(mn[gn]/ct,Re[gn])}else if(W.isInstancedMesh)Et.renderInstances(we,Xt,W.count);else if(q.isInstancedBufferGeometry){const mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Re=Math.min(q.instanceCount,mn);Et.renderInstances(we,Xt,Re)}else Et.render(we,Xt)};function Jd(T,U,q,G){N!==null&&T.isNodeMaterial&&N.setObject(G,T),Vt===!0&&J.setState(T,q,!1),T.transparent===!0&&T.side===jn&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,ua(T,U,G),T.side=Ls,T.needsUpdate=!0,ua(T,U,G),T.side=jn):ua(T,U,G)}this.compile=function(T,U,q=null){q===null&&(q=T),N!==null&&N.renderStart(T,U,q),A=Z.get(q),A.init(U),S.push(A),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),cn=this.localClippingEnabled,Vt=J.init(this.clippingPlanes,cn),Vt===!0&&J.setGlobalState(this.clippingPlanes,U),N!==null&&pe.render(A.state.shadowsArray,q,U);const G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ve=W.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){const _e=ve[Ae];Jd(_e,q,U,W),G.add(_e)}else Jd(ve,q,U,W),G.add(ve)}),A=S.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(T,U,q=null){const G=this.compile(T,U,q);return new Promise(W=>{function ve(){if(G.forEach(function(Ae){const Ee=Fe.get(Ae).currentProgram;(Ee===void 0||Ee.isReady())&&G.delete(Ae)}),G.size===0){W(T);return}setTimeout(ve,10)}bt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let uc=null;function Nx(T){uc&&uc(T)}function jd(){Us.stop()}function Qd(){Us.start()}const Us=new Mg;Us.setAnimationLoop(Nx),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(T){uc=T,oe.setAnimationLoop(T),T===null?Us.stop():Us.start()},oe.addEventListener("sessionstart",jd),oe.addEventListener("sessionend",Qd),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(T,U);const q=oe.enabled===!0&&oe.isPresenting===!0,G=y!==null&&(te===null||q)&&y.begin(E,te);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,U,te),A=Z.get(T,S.length),A.init(U),A.state.textureUnits=ze.getTextureUnits(),S.push(A),ht.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ut.setFromArrayCamera(U):We.setFromProjectionMatrix(ht,di,U.reversedDepth),cn=this.localClippingEnabled,Vt=J.init(this.clippingPlanes,cn),R=xe.get(T,x.length),R.init(),x.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Ae=E.xr.getDepthSensingMesh();Ae!==null&&hc(Ae,U,-1/0,E.sortObjects)}hc(T,U,0,E.sortObjects),R.finish(),N!==null&&N.updateLights(A.state.lightsArray),E.sortObjects===!0&&R.sort(Ue,ot),rt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,rt&&D.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&J.beginShadows();const W=A.state.shadowsArray;if(pe.render(W,T,U),Vt===!0&&J.endShadows(),(G&&y.hasRenderPass())===!1){const Ae=R.opaque,_e=R.transmissive;if(A.setupLights(),U.isArrayCamera){const Ee=U.cameras;if(_e.length>0)for(let Le=0,He=Ee.length;Le<He;Le++){const nt=Ee[Le];tf(Ae,_e,T,nt)}rt&&D.render(T);for(let Le=0,He=Ee.length;Le<He;Le++){const nt=Ee[Le];ef(R,T,nt,nt.viewport)}}else _e.length>0&&tf(Ae,_e,T,U),rt&&D.render(T),ef(R,T,U)}te!==null&&B===0&&(ze.updateMultisampleRenderTarget(te),ze.updateRenderTargetMipmap(te)),G&&y.end(E),T.isScene===!0&&T.onAfterRender(E,T,U),fe.resetDefaultState(),O=-1,k=null,S.pop(),S.length>0?(A=S[S.length-1],ze.setTextureUnits(A.state.textureUnits),Vt===!0&&J.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function hc(T,U,q,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const Ae=U.isArrayCamera?Ut:We;if(!T.frustumCulled||T.intersectsFrustum(Ae)){G&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);const _e=se.update(T),Ee=T.material;Ee.visible&&R.push(T,_e,Ee,q,Wt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Ae=U.isArrayCamera?Ut:We;if(!T.frustumCulled||T.intersectsFrustum(Ae)){const _e=se.update(T),Ee=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Wt.copy(_e.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Ee)){const Le=_e.groups;for(let He=0,nt=Le.length;He<nt;He++){const we=Le[He],it=Ee[we.materialIndex];it&&it.visible&&R.push(T,_e,it,q,Wt.z,we,U)}}else Ee.visible&&R.push(T,_e,Ee,q,Wt.z,null,U)}}}const ve=T.children;for(let Ae=0,_e=ve.length;Ae<_e;Ae++)hc(ve[Ae],U,q,G)}function ef(T,U,q,G){const{opaque:W,transmissive:ve,transparent:Ae}=T;A.setupLightsView(q),Vt===!0&&J.setGlobalState(E.clippingPlanes,q),G&&Me.viewport(Y.copy(G)),W.length>0&&wo(W,U,q),ve.length>0&&wo(ve,U,q),Ae.length>0&&wo(Ae,U,q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function tf(T,U,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){const we=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Ri(1,1,{generateMipmaps:!0,type:we?Ii:Hn,minFilter:ui,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const ve=A.state.transmissionRenderTarget[G.id],Ae=G.viewport||Y;ve.setSize(Ae.z*E.transmissionResolutionScale,Ae.w*E.transmissionResolutionScale);const _e=E.getRenderTarget(),Ee=E.getActiveCubeFace(),Le=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor($),ie=E.getClearAlpha(),ie<1&&E.setClearColor(16777215,.5),E.clear(),rt&&D.render(q);const He=E.toneMapping;E.toneMapping=ns;const nt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),Vt===!0&&J.setGlobalState(E.clippingPlanes,G),wo(T,q,G),ze.updateMultisampleRenderTarget(ve),ze.updateRenderTargetMipmap(ve),bt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let it=0,Xt=U.length;it<Xt;it++){const wt=U[it],{object:Et,geometry:mn,material:Re,group:En}=wt;if(Re.side===jn&&Et.layers.test(G.layers)){const ct=Re.side;Re.side=Sn,Re.needsUpdate=!0,nf(Et,q,G,mn,Re,En),Re.side=ct,Re.needsUpdate=!0,we=!0}}we===!0&&(ze.updateMultisampleRenderTarget(ve),ze.updateRenderTargetMipmap(ve))}E.setRenderTarget(_e,Ee,Le),E.setClearColor($,ie),nt!==void 0&&(G.viewport=nt),E.toneMapping=He}function wo(T,U,q){const G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ve=T.length;W<ve;W++){const Ae=T[W],{object:_e,geometry:Ee,group:Le}=Ae;let He=Ae.material;He.allowOverride===!0&&G!==null&&(He=G),_e.layers.test(q.layers)&&nf(_e,U,q,Ee,He,Le)}}function nf(T,U,q,G,W,ve){N!==null&&W.isNodeMaterial&&N.setObject(T,W),T.onBeforeRender(E,U,q,G,W,ve),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(E,U,q,G,T,ve),W.transparent===!0&&W.side===jn&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,E.renderBufferDirect(q,U,G,W,T,ve),W.side=Ls,W.needsUpdate=!0,E.renderBufferDirect(q,U,G,W,T,ve),W.side=jn):E.renderBufferDirect(q,U,G,W,T,ve),T.onAfterRender(E,U,q,G,W,ve)}function sf(T){let U=0;for(const q of T)q.texture!==null&&U++;return U}function ua(T,U,q){U.isScene!==!0&&(U=Ye);const G=Fe.get(T),W=A.state.lights,ve=A.state.shadowsArray,Ae=W.state.version,_e=ee.getParameters(T,W.state,ve,U,q,A.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(_e);let Le=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const He=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=L.get(T.envMap||G.environment,He),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Le===void 0&&(T.addEventListener("dispose",pt),Le=new Map,G.programs=Le,G.programVariants=new Map);let nt=Le.get(Ee);if(nt!==void 0){if(G.currentProgram===nt&&G.lightsStateVersion===Ae)return af(T,_e),nt}else _e.uniforms=ee.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,q,_e),T.onBeforeCompile(_e,E),nt=ee.acquireProgram(_e,Ee),Le.set(Ee,nt),G.uniforms=_e.uniforms;const we=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(we.clippingPlanes=J.uniform),af(T,_e),G.needsLights=zx(T),G.lightsStateVersion=Ae,G.needsLights&&(we.ambientLightColor.value=W.state.ambient,we.lightProbe.value=W.state.probe,we.sunLights.value=W.state.sun,we.sunLightShadows.value=W.state.sunShadow,we.directionalLights.value=W.state.directional,we.directionalLightShadows.value=W.state.directionalShadow,we.spotLights.value=W.state.spot,we.spotLightShadows.value=W.state.spotShadow,we.rectAreaLights.value=W.state.rectArea,we.ltc_1.value=W.state.rectAreaLTC1,we.ltc_2.value=W.state.rectAreaLTC2,we.pointLights.value=W.state.point,we.pointLightShadows.value=W.state.pointShadow,we.hemisphereLights.value=W.state.hemi,we.sunShadowMatrix.value=W.state.sunShadowMatrix,we.sunShadowCascade.value=W.state.sunShadowCascade,we.directionalShadowMatrix.value=W.state.directionalShadowMatrix,we.spotLightMatrix.value=W.state.spotLightMatrix,we.spotLightMap.value=W.state.spotLightMap,we.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=sf(A.state.lightProbeGridArray),G.currentProgram=nt,G.uniformsList=null,nt}function Ux(T,U,q,G,W){const ve=Fe.get(T),Ae=ve.currentProgram.id+","+G+","+W;let _e=ve.programVariants.get(Ae);return _e===void 0?(_e=ua(T,U,q),ve.programVariants.set(Ae,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=W),_e}function rf(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Ml.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function af(T,U){const q=Fe.get(T);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Fx(T,U,q,G,W){U.isScene!==!0&&(U=Ye),ze.resetTextureUnits();const ve=U.fog,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,_e=te===null?E.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:et.workingColorSpace,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=L.get(G.envMap||Ae,Ee),He=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,nt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,Xt=!!q.morphAttributes.color;let wt=ns;G.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(wt=E.toneMapping);const Et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mn=Et!==void 0?Et.length:0,Re=Fe.get(G),En=A.state.lights;if(Vt===!0&&(cn===!0||T!==k)){const Ot=T===k&&G.id===O;J.setState(G,T,Ot)}let ct=!1,Fs=!1;G.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==En.state.version||W.isBatchedMesh&&Re.batching===!1||!W.isBatchedMesh&&Re.batching===!0||W.isBatchedMesh&&Re.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Re.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Re.instancing===!1||!W.isInstancedMesh&&Re.instancing===!0||W.isSkinnedMesh&&Re.skinning===!1||!W.isSkinnedMesh&&Re.skinning===!0||W.isInstancedMesh&&Re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Re.instancingMorph===!1&&W.morphTexture!==null||Re.envMap!==Le||G.fog===!0&&Re.fog!==ve||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==J.numPlanes||Re.numIntersection!==J.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==nt||Re.morphTargets!==we||Re.morphNormals!==it||Re.morphColors!==Xt||Re.morphTargetsCount!==mn||Re.numLightProbeGrids!==sf(A.state.lightProbeGridArray)?ct=!0:(Re.outputColorSpace!==_e||Re.toneMapping!==wt)&&(Fs=!0):(ct=!0,Re.__version=G.version);let gn=Re.currentProgram;(ct===!0||Fs===!0)&&(gn=Fs===!0?Ux(G,U,W,_e,wt):ua(G,U,W),N&&G.isNodeMaterial&&N.onUpdateProgram(G,gn,Re));let Ro=!1,cs=!1,Os=!1;const at=gn.getUniforms(),hn=Re.uniforms;if(Me.useProgram(gn.program)&&(Ro=!0,cs=!0,Os=!0),G.id!==O&&(O=G.id,cs=!0),Ro||k!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",T.projectionMatrix),at.setValue(F,"viewMatrix",T.matrixWorldInverse);const nn=at.map.cameraPosition;nn!==void 0&&nn.setValue(F,Un.setFromMatrixPosition(T.matrixWorld)),Nt.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&at.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),k!==T&&(k=T,cs=!0,Os=!0)}if(Re.needsLights&&(En.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",En.state.sunShadowMap,ze),En.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",En.state.directionalShadowMap,ze),En.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",En.state.spotShadowMap,ze),En.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",En.state.pointShadowMap,ze)),W.isSkinnedMesh){at.setOptional(F,W,"bindMatrix"),at.setOptional(F,W,"bindMatrixInverse");const Ot=W.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),at.setValue(F,"boneTexture",Ot.boneTexture,ze))}W.isBatchedMesh&&(at.setOptional(F,W,"batchingTexture"),at.setValue(F,"batchingTexture",W._matricesTexture,ze),at.setOptional(F,W,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",W._indirectTexture,ze),at.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",W._colorsTexture,ze));const ii=q.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&j.update(W,q,gn),(cs||Re.receiveShadow!==W.receiveShadow)&&(Re.receiveShadow=W.receiveShadow,at.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(hn.envMapIntensity.value=U.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=qE()),cs){if(at.setValue(F,"toneMappingExposure",E.toneMappingExposure),Re.needsLights&&Ox(hn,Os),ve&&G.fog===!0&&de.refreshFogUniforms(hn,ve),de.refreshMaterialUniforms(hn,G,le,Te,A.state.transmissionRenderTarget[T.id]),Re.needsLights&&Re.numLightProbeGrids>0){const Ot=M;let nn=0;for(const zi of A.state.lightProbeGridArray)zi.texture!==null&&(Ot.textures[nn]=zi.texture,Ot.min[nn]=zi.boundingBox.min,Ot.max[nn]=zi.boundingBox.max,Ot.resolution[nn]=zi.resolution,nn++);for(const zi in Ot)Ot[zi].length=nn;hn.probesSH.value=Ot.textures,hn.probesMin.value=Ot.min,hn.probesMax.value=Ot.max,hn.probesResolution.value=Ot.resolution}Ml.upload(F,rf(Re),hn,ze)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ml.upload(F,rf(Re),hn,ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&at.setValue(F,"center",W.center),at.setValue(F,"modelViewMatrix",W.modelViewMatrix),at.setValue(F,"normalMatrix",W.normalMatrix),at.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const Ot=G.uniformsGroups;for(let nn=0,zi=Ot.length;nn<zi;nn++){const lf=Ot[nn];Pe.update(lf,gn),Pe.bind(lf,gn)}}return gn}function Ox(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function zx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(T,U,q){const G=Fe.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(T.texture).__webglTexture=U,Fe.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const q=Fe.get(T);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,q=0){te=T,H=U,B=q;let G=null,W=!1,ve=!1;if(T){const _e=Fe.get(T);if(_e.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),Y.copy(T.viewport),ne.copy(T.scissor),ce=T.scissorTest,Me.viewport(Y),Me.scissor(ne),Me.setScissorTest(ce),O=-1;return}else if(_e.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(_e.__hasExternalTextures)ze.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const He=T.depthTexture;if(_e.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}const Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);const Le=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?G=Le[U][q]:G=Le[U],W=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?G=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[q]:G=Le,Y.copy(T.viewport),ne.copy(T.scissor),ce=T.scissorTest}else Y.copy(Ce).multiplyScalar(le).floor(),ne.copy(je).multiplyScalar(le).floor(),ce=Qe;if(q!==0&&(G=z),Me.bindFramebuffer(F.FRAMEBUFFER,G)&&Me.drawBuffers(T,G),Me.viewport(Y),Me.scissor(ne),Me.setScissorTest(ce),W){const _e=Fe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,q)}else if(ve){const _e=U;for(let Ee=0;Ee<T.textures.length;Ee++){const Le=Fe.get(T.textures[Ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ee,Le.__webglTexture,q,_e)}}else if(T!==null&&q!==0){const _e=Fe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,q)}O=-1};function of(T){const U=Fe.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Nt.textureFormatReadable(T.format),U.__typeReadable=Nt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,q,G,W,ve,Ae,_e=0){if(!(T&&T.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Me.bindFramebuffer(F.FRAMEBUFFER,Ee);try{const Le=T.textures[_e],He=Le.format,nt=Le.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const we=of(Le);if(we.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&q>=0&&q<=T.height-W&&F.readPixels(U,q,G,W,ue.convert(He),ue.convert(nt),ve)}finally{const Le=te!==null?Fe.get(te).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,U,q,G,W,ve,Ae,_e=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(U>=0&&U<=T.width-G&&q>=0&&q<=T.height-W){Me.bindFramebuffer(F.FRAMEBUFFER,Ee);const Le=T.textures[_e],He=Le.format,nt=Le.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const we=of(Le);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels(U,q,G,W,ue.convert(He),ue.convert(nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Xt=te!==null?Fe.get(te).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Xt);const wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ev(F,wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(it),F.deleteSync(wt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,q=0){const G=Math.pow(2,-q),W=Math.floor(T.image.width*G),ve=Math.floor(T.image.height*G),Ae=U!==null?U.x:0,_e=U!==null?U.y:0;ze.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ae,_e,W,ve),Me.unbindTexture()},this.copyTextureToTexture=function(T,U,q=null,G=null,W=0,ve=0){let Ae,_e,Ee,Le,He,nt,we,it,Xt;const wt=T.isCompressedTexture?T.mipmaps[ve]:T.image;if(q!==null)Ae=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Le=q.min.x,He=q.min.y,nt=q.isBox3?q.min.z:0;else{const at=Math.pow(2,-W);Ae=Math.floor(wt.width*at),_e=Math.floor(wt.height*at),T.isDataArrayTexture?Ee=wt.depth:T.isData3DTexture?Ee=Math.floor(wt.depth*at):Ee=1,Le=0,He=0,nt=0}G!==null?(we=G.x,it=G.y,Xt=G.z):(we=0,it=0,Xt=0);const Et=ue.convert(U.format),mn=ue.convert(U.type);let Re;U.isData3DTexture?(ze.setTexture3D(U,0),Re=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ze.setTexture2DArray(U,0),Re=F.TEXTURE_2D_ARRAY):(ze.setTexture2D(U,0),Re=F.TEXTURE_2D),Me.activeTexture(F.TEXTURE0),Me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const En=Me.getParameter(F.UNPACK_ROW_LENGTH),ct=Me.getParameter(F.UNPACK_IMAGE_HEIGHT),Fs=Me.getParameter(F.UNPACK_SKIP_PIXELS),gn=Me.getParameter(F.UNPACK_SKIP_ROWS),Ro=Me.getParameter(F.UNPACK_SKIP_IMAGES);Me.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),Me.pixelStorei(F.UNPACK_SKIP_ROWS,He),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,nt);const cs=T.isDataArrayTexture||T.isData3DTexture,Os=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const at=Fe.get(T),hn=Fe.get(U),ii=Fe.get(at.__renderTarget),Ot=Fe.get(hn.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,ii.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let nn=0;nn<Ee;nn++)cs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,W,nt+nn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,ve,Xt+nn)),F.blitFramebuffer(Le,He,Le+Ae,He+_e,we,it,we+Ae,it+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Fe.has(T)){const at=Fe.get(T),hn=Fe.get(U);Me.bindFramebuffer(F.READ_FRAMEBUFFER,I),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let ii=0;ii<Ee;ii++)cs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,W,nt+ii):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,W),Os?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,ve,Xt+ii):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,ve),W!==0?F.blitFramebuffer(Le,He,Le+Ae,He+_e,we,it,we+Ae,it+_e,F.COLOR_BUFFER_BIT,F.NEAREST):Os?F.copyTexSubImage3D(Re,ve,we,it,Xt+ii,Le,He,Ae,_e):F.copyTexSubImage2D(Re,ve,we,it,Le,He,Ae,_e);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Os?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Re,ve,we,it,Xt,Ae,_e,Ee,Et,mn,wt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,ve,we,it,Xt,Ae,_e,Ee,Et,wt.data):F.texSubImage3D(Re,ve,we,it,Xt,Ae,_e,Ee,Et,mn,wt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ve,we,it,Ae,_e,Et,mn,wt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ve,we,it,wt.width,wt.height,Et,wt.data):F.texSubImage2D(F.TEXTURE_2D,ve,we,it,Ae,_e,Et,mn,wt);Me.pixelStorei(F.UNPACK_ROW_LENGTH,En),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,Fs),Me.pixelStorei(F.UNPACK_SKIP_ROWS,gn),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,Ro),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Re),Me.unbindTexture()},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){H=0,B=0,te=null,Me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}const Gs={name:"ルミ",hairColor:"#e5639a",hairStyle:"bob",eyeColor:"#4455cc",outfitColor:"#7a6ff0",outfitPattern:"plain",ear:"cat",weapon:"blaster",back:"wing",personality:"cheerful"},KE=["bob","twin","long","ponytail","braid","short"],ZE=["none","cat","antenna","rabbit","headgear"],JE=["blade","blaster","wand","hammer","dagger","missile"],jE=["none","wing","pack","jet","ribbon"],QE=["plain","stripe","dot","check"];function sd(n){const e={...Gs,...n??{}};return KE.includes(e.hairStyle)||(e.hairStyle=Gs.hairStyle),ZE.includes(e.ear)||(e.ear=Gs.ear),JE.includes(e.weapon)||(e.weapon=Gs.weapon),jE.includes(e.back)||(e.back=Gs.back),QE.includes(e.outfitPattern)||(e.outfitPattern="plain"),ah.includes(e.personality)||(e.personality=Gs.personality),e.name||(e.name=Gs.name),e}const Ge={blade:{id:"blade",label:"ブレード",kind:"melee",range:70,aim:.03,speed:1,move:1,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"命中・連射・機動のバランス型"},blaster:{id:"blaster",label:"ブラスター",kind:"ranged",range:999,aim:-.03,speed:.95,move:1.02,volley:3,volleyIntervalMs:80,projectileSpeed:150,profile:"3連射のバースト。狙いは甘め"},wand:{id:"wand",label:"ステッキ",kind:"ranged",range:999,aim:.08,speed:1.25,move:.96,volley:4,volleyIntervalMs:70,projectileSpeed:170,profile:"精密な4連射。判断の間隔と機動は鈍い"},hammer:{id:"hammer",label:"ハンマー",kind:"melee",range:64,aim:.12,speed:1.35,move:.9,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最も避けにくい一撃。溜め・連射・機動すべて重い"},dagger:{id:"dagger",label:"デュアルダガー",kind:"melee",range:62,aim:-.08,speed:.6,move:1.08,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最速の連打と機動。一撃は見切られやすい"},missile:{id:"missile",label:"ミサイルランチャー",kind:"ranged",range:999,aim:.05,speed:1.4,move:.94,volley:4,volleyIntervalMs:0,projectileSpeed:38,profile:"ロックオンして誘導弾4発を一斉発射。横へ大きく振られると外れる"}},eT={dagger:180,blade:240,wand:240,blaster:280,hammer:380,missile:380},tT={dagger:144,blade:228,wand:238,blaster:248,hammer:418,missile:400},nT=440;function iT(n){return Math.round(nT*Ge[n].speed)}const rd=90;function jr(n){return n==="ranged"?14:1.1}const Ql=.6,ec=1.2,In=100,Br={x:55,z:0},sT=32,rT=1700263,Ap=12,wp=6,aT=6,Rp=10;function Mo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function oT(){const n=Mo(rT),e=[],t=[{x:-55,z:Br.z},{x:Br.x,z:-0}],i=a=>{const o=Math.hypot(a.x,a.z);if(o-a.r<Ap||o+a.r>In-wp||Math.abs(a.z)<a.r+1.5&&Math.abs(a.x)<Br.x+Rp)return!1;for(const l of t)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r<Rp)return!1;for(const l of e)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r-l.r<aT)return!1;return!0},s=Ap+1.5,r=In-wp-1.5;for(let a=0;a<2e4&&e.length<sT*2;a++){const o=n()*Math.PI*2,l=Math.sqrt(s*s+n()*(r*r-s*s)),c=Math.round((1.5+n()*2)*20)/20,u=Math.round((10+n()*20)*2)/2,h={x:Math.cos(o)*l,z:Math.sin(o)*l,r:c,h:u};if(!i(h))continue;e.push(h);const d={...h,x:-h.x,z:-h.z};if(!i(d)){e.pop();continue}e.push(d)}return e}const on=oT();function Pg(n,e,t,i=on){for(const s of i){const r=s.r+t;let a=n-s.x,o=e-s.z;const l=Math.hypot(a,o);if(!(l>=r)){if(l<1e-6){const c=Math.hypot(s.x,s.z);a=c>1e-6?s.x/c:1,o=c>1e-6?s.z/c:0}else a/=l,o/=l;n=s.x+a*r,e=s.z+o*r}}return{x:n,z:e}}function ad(n,e,t,i,s,r=on){const a=t-n,o=i-e,l=a*a+o*o;let c=null,u=1/0;for(const h of r){const d=l>0?Math.min(1,Math.max(0,((h.x-n)*a+(h.z-e)*o)/l)):0;Math.hypot(n+a*d-h.x,e+o*d-h.z)<h.r+s&&d<u&&(c=h,u=d)}return c}function ni(n,e,t,i,s,r,a,o=on){const l=i-n,c=s-e,u=r-t,h=l*l+u*u;let d=null,p=1/0;for(const g of o){const _=g.r+a,f=n-g.x,m=t-g.z,v=f*f+m*m-_*_;let w,M;if(h<1e-12){if(v>=0)continue;w=0,M=1}else{const A=2*(f*l+m*u),x=A*A-4*h*v;if(x<=0)continue;const S=Math.sqrt(x);if(w=Math.max(0,(-A-S)/(2*h)),M=Math.min(1,(-A+S)/(2*h)),w>M)continue}Math.min(e+c*w,e+c*M)<g.h&&w<p&&(d=g,p=w)}return d}const od=30,lT=10,Ig=6,ld=2,Dg=5,cT=1.5,uT=3;function Ng(n,e,t){const i=n>od?lT:Math.max(0,e);return t?Math.max(i,Ig):i}const yo=14,Qr=26,hT=1.4,dT=9,fT=-20,pT=3,Ug=-3,mT=11,Fg=22,ih=1.3,Cp=.5,gT=.3,_T=24,xT=.5,vT=4,MT=9,yT=250,ST=550,bT=.35,ET=.08;function Cr(n){const e=-n;return e>=MT?2:e>=vT?1:0}function TT(n){return n===2?ST:n===1?yT:0}function AT(n,e,t){const i=TT(n),s=e+i-t;return i<=0||s<=0||t<e?{tier:0,remainingMs:0,remaining:0}:{tier:n,remainingMs:s,remaining:s/i}}function wT(n){return n===2?ET:n===1?bT:1}function RT(n){return n.tier===2}const CT=0;function LT(n,e){const t=Math.min(dT,Math.max(fT,(e-n)*hT));return e<=0&&n>CT?Math.min(t,-4.5):t}function Og(n,e,t){const i=LT(n,t);return n<=0&&i<=0&&e<=0?0:Math.min(Qr,Math.max(0,yo+(i-e)*pT))}const PT=800;function IT(n,e){if(n<e)return 0;const t=(n-e)/PT;return t>=1?Qr:Qr*t*t}function DT(n,e,t,i,s=Qr){const r=Math.max(0,i),a=e+(Math.min(s,Og(n,e,t))-yo)*r,o=n+a*r;return o<=0?[0,Math.max(0,a)]:[o,a]}const tc=100,NT=22,UT=8,FT=-35,OT=-6,cd=35,Wa=80,zT=-12;function BT(n,e){return e>0?n>ld?"boost":"flight":n<=0?"ground":"fall"}function kT(n){switch(n){case"boost":return NT;case"flight":return UT;case"ground":return FT;case"fall":return OT}}function HT(n,e,t){return Math.min(tc,Math.max(0,n+kT(e)*Math.max(0,t)))}function GT(n,e){return n?e>cd:e>=tc}function VT(n,e,t=Wa){return e?n>cd:n>=t}function WT(n,e,t){const i=Math.max(0,t),s=Math.max(zT,e-yo*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function XT(n,e,t){return n>0&&t<=0&&e<Ug}function zg(n,e,t,i,s,r){const a=t-n,o=i-e,l=Math.hypot(a,o),c=Math.max(0,s)*Math.max(0,r);return l<=c?[t,i]:[n+a/l*c,e+o/l*c]}function $T(n){const e=Math.min(1,Math.max(0,n)/_T);return Cp+(gT-Cp)*e}function qT(n,e,t,i,s,r){const a=Math.max(0,s),o=Math.max(0,r),l=Math.hypot(n,e);if(l<xT){const w=Math.hypot(t,i)<l?a*ih:a;return zg(n,e,t,i,w,o)}const c=n/l,u=e/l,h=t-n,d=i-e,p=h*c+d*u,g=-h*u+d*c,_=(p>=0?a:a*ih)*o,f=a*$T(l)*o,m=Math.max(-_,Math.min(_,p)),v=Math.max(-f,Math.min(f,g));return m===p&&v===g?[t,i]:[n+m*c-v*u,e+m*u+v*c]}function Bg(n){return n>ld?Fg:mT}function yl(n){return Bg(n)*ih}function YT(n,e){return n>0&&e>0?n*n/(2*e):0}function KT(n,e,t){return YT(Math.max(0,n)+Math.max(0,e),t)}const kg=32,ZT=8;function sh(){return kg/Dg}function oo(n){return n>=cT}function Es(n){return n>ld?Dg:1}const ud=1.7,JT=10,jT=900,QT=30,eA=18,Lp=.4,tA=36,nA=1100,iA=-30,sA=-13,rA=-20,aA=1.5,bn=(n,e)=>({x:n.x-e.x,y:n.y-e.y,z:n.z-e.z}),mi=(n,e)=>n.x*e.x+n.y*e.y+n.z*e.z,rr=n=>Math.hypot(n.x,n.y,n.z);function oA(n,e,t,i,s){return n<ud&&e>=JT&&t&&i-s>=jT}function lA(n){return n>=QT}function hd(n,e,t,i){const s=bn(n,t),r=bn(bn(e,i),s),a=mi(r,r),o=a<1e-12?1:Math.min(1,Math.max(0,-mi(s,r)/a));return{dist:rr({x:s.x+r.x*o,y:s.y+r.y*o,z:s.z+r.z*o}),t:o,closing:mi(s,r)<0}}function dd(n,e,t,i,s){const r=bn(n,t),a=bn(bn(e,i),r),o=mi(r,r)-s*s;if(o<=0)return 0;const l=mi(a,a),c=mi(r,a),u=c*c-l*o;if(l<1e-12||u<0)return null;const h=(-c-Math.sqrt(u))/l;return h>=0&&h<=1?h:null}function cA(n,e,t,i){let s=bn(n,t),r=rr(s);r<1e-6&&(s=bn(i,e),r=rr(s),r<1e-6&&(s={x:1,y:0,z:0},r=1)),s={x:s.x/r,y:s.y/r,z:s.z/r};const a=mi(bn(e,i),s),o=a<0?-1.55*a/2:0,l={x:(n.x+t.x)/2,y:(n.y+t.y)/2,z:(n.z+t.z)/2},c=ud/2;return{pa:{x:l.x+s.x*c,y:l.y+s.y*c,z:l.z+s.z*c},va:{x:e.x+s.x*o,y:e.y+s.y*o,z:e.z+s.z*o},pb:{x:l.x-s.x*c,y:l.y-s.y*c,z:l.z-s.z*c},vb:{x:i.x-s.x*o,y:i.y-s.y*o,z:i.z-s.z*o}}}function uA(n,e,t,i){const s=Math.hypot(t,i);if(s<1e-9)return null;const r=t/s,a=i/s,o=n*r+e*a,l=-o;return l<=eA?null:{speed:l,destroys:l>=tA,vx:(n-2*o*r)*Lp,vz:(e-2*o*a)*Lp}}function hA(n){return n<=rA?"destroyed":n<=sA?"crash":null}function dA(n,e,t){const i=Math.max(0,t),s=Math.max(iA,e-yo*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function fA(n,e){return n&&e?"draw":e?"win":n?"lose":null}function pA(n){return n>=aA}function mA(n,e,t,i){return n<=e&&Math.abs(t-i)<=uT}const lo=14,gA=.9;function rh(n,e=on){let t=In-Math.hypot(n.x,n.z);for(const i of e)t=Math.min(t,Math.hypot(n.x-i.x,n.z-i.z)-i.r);return t}function _A(n,e=on){const t=Math.hypot(n.x,n.z);let i=In-t,s=t>1e-6?{x:n.x/t*In,z:n.z/t*In}:{x:In,z:0};for(const r of e){const a=Math.hypot(n.x-r.x,n.z-r.z)-r.r;a<i&&(i=a,s={x:r.x,z:r.z})}return s}function xA(n,e,t,i=on){let s=ad(n.x,n.z,e.x,e.z,0,i);if(!s){let d=1/0;for(const p of i){const g=Math.hypot(n.x-p.x,n.z-p.z)-p.r;g<d&&(d=g,s=p)}d>lo&&(s=null)}if(!s)return null;let r=s.x-e.x,a=s.z-e.z,o=Math.hypot(r,a);o<1e-6&&(r=n.x-s.x,a=n.z-s.z,o=Math.hypot(r,a),o<1e-6&&(r=1,a=0,o=1));let l=s.x+r/o*(s.r+t),c=s.z+a/o*(s.r+t);const u=In-1,h=Math.hypot(l,c);return h>u&&(l*=u/h,c*=u/h),Pg(l,c,t,i)}function Hg(n,e,t=on){const i=_A(n,t);let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r);if(a<1e-6){const o=Math.hypot(n.x,n.z);s=o>1e-6?-n.x:1,r=o>1e-6?-n.z:0,a=o>1e-6?o:1}return{x:n.x+s/a*e,z:n.z+r/a*e}}function vA(n){return eT[n]}function Pp(n){return tT[n]}const MA=.7;function yA(n,e=1){const t=Math.min(1,Math.max(0,e));return{move:1,dodge:Gg[n]*t*MA,aim:0}}const co={aggressive:{id:"aggressive",label:"好戦的",description:"ぐいぐい前に出て攻める。反応はやや粗い。",weights:{approach:34,shoot:30,evade:8,guard:6,retreat:2,strafe:14,jump:22}},cautious:{id:"cautious",label:"慎重",description:"距離を見て、守りと引き際を大事にする。反応は鋭い。",weights:{approach:12,shoot:24,evade:16,guard:22,retreat:14,strafe:16,jump:6}},calm:{id:"calm",label:"冷静",description:"どの行動も均等に選び、状況補正がそのまま効く。反応はいちばん確か。",weights:{approach:20,shoot:22,evade:14,guard:16,retreat:8,strafe:16,jump:12}},cheerful:{id:"cheerful",label:"元気",description:"よく動き、よく撃つ。回避も多め。反応はふつう。",weights:{approach:24,shoot:26,evade:20,guard:6,retreat:4,strafe:20,jump:18}},free:{id:"free",label:"自由奔放",description:"ウェイトの偏りが小さく、その場の気分(乱数)で大きく揺れる。反応はムラが大きい。",weights:{approach:18,shoot:18,evade:16,guard:14,retreat:14,strafe:20,jump:16}},shy:{id:"shy",label:"臆病",description:"距離を取りたがり、詰められると露骨に下がる。反応は遅れがち。",weights:{approach:8,shoot:20,evade:18,guard:18,retreat:22,strafe:12,jump:5}}},ah=Object.keys(co),Vc=480*60*1e3;function SA(n){const e=Math.min(Math.max(0,n),Vc),t=Math.floor(e/6e4);return t<5?{coins:0,minutes:t,capped:n>Vc}:{coins:t*2,minutes:t,capped:n>Vc}}function bA(n){const e=n.foe;return e?e.windingUp&&e.windupKind==="melee"?"windup_melee":e.windingUp&&e.windupKind==="ranged"?"windup_ranged":e.airborne?"airborne":e.dashingToward?"dash_in":e.guarding?"foe_guard":e.tumbling?"foe_tumbling":null:null}const Gg={calm:.85,cautious:.8,cheerful:.7,aggressive:.65,shy:.6,free:.5};function Vg(n){return Math.min(1,Math.max(0,.45+n*.11))}function EA(n){const e=Math.min(1,Math.max(0,n.skillScale??1));return Gg[n.personality]*e}const TA={aggressive:.1,cautious:.2,calm:.26,cheerful:.14,free:.24,shy:.16};function Ip(n,e){const t=TA[n];return e===void 0?t:t*Vg(e)}const Dp=.6,AA=.9,Np=600,wA=300,Wg=2e3,Up=600,RA=.8,CA=1.2;function LA(n,e,t){const i=Dp+(AA-Dp)*Math.min(1,Math.max(0,t));return n+e*i}function PA(n){return n.losClear&&n.distW>n.holdDist*CA?"forward":"side"}function IA(n,e,t){return t>=n&&t<=e+wA}function DA(n,e){return e>=n&&e-n<=Wg}const NA=.5;function UA(n){return n.baited&&n.startMs>=n.cutAtMs&&n.startMs-n.cutAtMs<=Wg?NA:1}function FA(n,e){return Math.max(n,e??0)+RA}const OA={windup_melee:{aggressive:{shoot:1.6,jump:1.5},cautious:{guard:2,evade:1.6},calm:{strafe:1.7,evade:1.3},cheerful:{evade:1.9},free:{jump:1.5},shy:{guard:1.7,retreat:1.8}},windup_ranged:{aggressive:{approach:1.6},cautious:{guard:1.9},calm:{evade:1.7},cheerful:{evade:2,strafe:1.4},free:{evade:1.3,jump:1.3},shy:{guard:1.7}},airborne:{aggressive:{shoot:1.6},cautious:{evade:1.8},calm:{shoot:1.4,evade:1.4},cheerful:{evade:1.8},free:{jump:1.5},shy:{retreat:1.8}},dash_in:{aggressive:{jump:1.6},cautious:{guard:2,evade:1.6},calm:{strafe:1.7},cheerful:{evade:1.8,strafe:1.4},free:{jump:1.3},shy:{retreat:2,guard:1.6}},foe_guard:{aggressive:{shoot:1.3},cautious:{strafe:1.7},calm:{strafe:1.5},cheerful:{strafe:1.6},free:{jump:1.4},shy:{shoot:1.2}},foe_tumbling:{aggressive:{approach:1.5,jump:1.4},cautious:{shoot:1.4},calm:{shoot:1.3},cheerful:{approach:1.4},free:{jump:1.4},shy:{shoot:1.5}}},zA={windup_melee:{guard:"近接予備動作を検知。防御",strafe:"大振り予備動作を検知。側方へ移動",evade:"振りかぶり中に回避",shoot:"振りかぶり中に先制攻撃",jump:"斬撃を跳躍回避。上方から照準",retreat:"斬撃範囲外まで後退"},windup_ranged:{evade:"射撃チャージを検知。発射前に回避",guard:"射撃チャージを検知。正面防御",approach:"発射前に近距離へ進入",strafe:"射線外へ側方移動"},airborne:{shoot:"跳躍中の敵機を射撃",evade:"降下攻撃を回避",jump:"空中迎撃",retreat:"着地点から離脱"},dash_in:{jump:"急接近を検知。跳躍迎撃",guard:"突進を検知。迎撃防御",strafe:"急接近をいなし、側方から後方へ回り込み",evade:"突進を側方跳躍で回避",retreat:"後退して間合いを復元"},foe_guard:{strafe:"正面防御を避けて攻撃角を変更",shoot:"敵機の防御越しに攻撃",jump:"防御を跳び越え、上方から照準"},foe_tumbling:{shoot:"敵機の姿勢制御喪失。回避復帰前に射撃",approach:"敵機の姿勢制御喪失。急速接近",jump:"敵機の姿勢制御喪失。跳躍攻撃"}},BA={windup_melee:"近接攻撃予備動作に対応",windup_ranged:"射撃チャージに対応",airborne:"敵機の跳躍接近に対応",dash_in:"敵機の急接近に対応",foe_guard:"敵機の防御態勢に対応",foe_tumbling:"敵機の姿勢制御喪失に合わせて攻撃を変更"};function fd(n,e){var t;return((t=zA[n])==null?void 0:t[e])??BA[n]}function Xg(n,e){const i={...co[n.personality].weights},s=[`性格「${co[n.personality].label}」の基本傾向`],r=Ge[n.weapon].kind,a=r==="melee",o=xd(n.weapon,n.rangeBand,n.engageRange);if(o){const u=n.distance/rd,h=_d(n.engageRange)?`攻撃の間合い(${nc(n.weapon,n.engageRange).toFixed(1)}m)`:`基本間合い(${o.min.toFixed(1)}〜${o.max.toFixed(1)}m)`;u>o.max?(i.approach*=1.8,i.jump*=1.4,a?(i.shoot*=.4,i.jump*=1.6,s.push(`${h}より遠いので近づきたい(近接武器は遠距離が苦手)`)):s.push(`${h}より遠いので接近を優先`)):u<o.min?(i.retreat*=2.6,i.strafe*=1.8,i.approach*=.3,i.jump*=.5,s.push(`${h}より近いので、下がって距離を取り直す`)):s.push(`${h}の内。動きは相棒の判断に任せる`)}else kA(i,s,n.distance,r);HA(i,s,n);const l=bA(n),c=l!==null&&e!==void 0&&e<EA(n);if(c&&l){const u=OA[l][n.personality];for(const h of Object.keys(u))i[h]*=u[h]??1}return{weights:i,reasons:s,trigger:l,reacted:c}}function kA(n,e,t,i){const s=i==="melee",r=jr(i)*rd,a=!s&&t<r*Ql,o=!s&&!a&&t<=r*ec;t>110?(n.approach*=1.8,n.jump*=1.4,s?(n.shoot*=.4,n.jump*=1.6,e.push("遠いので近づきたい(近接武器は遠距離が苦手)")):!a&&!o&&e.push("距離が遠いので接近を優先")):t<=55?(n.approach*=.3,n.shoot*=1.5,n.jump*=.5,n.strafe*=.7,e.push("間合いに入ったので攻撃寄り")):(n.shoot*=1.25,n.strafe*=1.6,e.push("間合いを保ちながら攻撃寄り")),a?(n.retreat*=2.6,n.strafe*=1.8,n.approach*=.3,e.push("射撃の間合いより近いので、下がって距離を取り直す")):o&&(n.approach*=.3,n.shoot*=1.2,n.strafe*=1.3,e.push("射撃の間合いを保って撃ち合う"))}function HA(n,e,t){t.selfHpRatio>.3||(t.personality==="shy"||t.personality==="cautious"?(n.retreat*=2.2,n.guard*=1.8,n.approach*=.4,n.jump*=.3,e.push("HPが少なくて慎重になっている")):t.personality==="aggressive"?(n.shoot*=1.3,n.jump*=1.2,e.push("HPが少ないが攻めの姿勢は崩さない")):(n.evade*=1.5,n.guard*=1.3,n.jump*=.7,e.push("HPが少なくて守りを意識")))}function GA(n,e,t,i){if(i!=null&&i.gambit)return VA(n,i.gambit);const{weights:s,reasons:r,trigger:a,reacted:o}=Xg(n,t),l=Object.entries(s),c=l.reduce((g,[,_])=>g+_,0);let u=Math.min(.999999,Math.max(0,e))*c,h="shoot";for(const[g,_]of l)if(u-=_,u<0){h=g;break}const d={base:r[0]};r.length>1&&(d.situation=r.slice(1).join(" / ")),o&&a&&(d.reaction=fd(a,h));const p=d.reaction?[...r,d.reaction].join(" / "):r.join(" / ");return{action:h,trigger:a,reacted:o,reasonParts:d,reason:p}}function VA(n,e){const{reasons:t}=Xg(n),i=iw(e.rule),s=e.action,r=e.rule.cond,a=`ガンビット「${i}」`,o={base:t[0],gambit:a};t.length>1&&(o.situation=t.slice(1).join(" / "));let l=null;tw(r)&&(l=r,o.reaction=fd(r,s));const c=[...t,a,...o.reaction?[o.reaction]:[]].join(" / ");return{action:s,trigger:l,reacted:o.reaction!==void 0,reasonParts:o,reason:c,gambitLabel:i}}const Fp={windup_melee:"近接攻撃予備動作",windup_ranged:"射撃チャージ中",airborne:"跳躍接近",dash_in:"急接近",foe_guard:"防御態勢",foe_tumbling:"姿勢制御喪失"},Op={evade:"回避",guard:"ガード",lamp:"灯"},$g=["approach","shoot","evade","guard","retreat","strafe","jump","cover","corner"],qg={approach:"接近",shoot:"攻撃",evade:"回避",guard:"ガード",retreat:"後退",strafe:"回り込み",jump:"ジャンプ",cover:"壁陰に隠れる",corner:"壁際に追い込む"},zp={approach:"前に出る",shoot:"先に打ち込む",evade:"身をかわす",guard:"ガードで受ける",retreat:"下がって間合いを取る",strafe:"横へ回り込む",jump:"跳んで仕掛ける",cover:"壁陰に隠れる",corner:"壁際に追い込む"};function WA(n){if(!n||typeof n!="object")return null;const e=n;return e.version!==1||typeof e.rivalName!="string"||!Array.isArray(e.decisions)||!Array.isArray(e.hits)||e.result!=="win"&&e.result!=="lose"&&e.result!=="draw"||!ah.includes(e.rivalPersonality)||!ah.includes(e.playerPersonality)?null:e}function Bp(n){let e=null;for(const t of $g)n[t]>0&&(e===null||n[t]>n[e])&&(e=t);return e}function kp(){return{approach:0,shoot:0,evade:0,guard:0,retreat:0,strafe:0,jump:0,cover:0,corner:0}}function XA(n){const e=n.decisions.filter(u=>u.actor==="player"),t=kp(),i=kp();let s=0,r=0;for(const u of e)t[u.action]+=1,u.trigger!==null&&(r+=1,u.reacted&&(s+=1,i[u.action]+=1));const a=co[n.playerPersonality].label,o=Bp(t);if(!o)return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:`${a}な性格だが、今回は判断を下す前に決着した。`};const l=`${a}らしく、${zp[o]}判断が目立った（${e.length}回中${t[o]}回）。`;let c;if(r===0)c="相手の仕掛けを読む場面はなかった。";else if(s===0)c=`相手の仕掛けには${r}回とも反応できなかった。`;else{const u=Bp(i);c=`相手の仕掛けには${r}回中${s}回反応し、${zp[u]}場面が多かった。`}return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:l+c}}const $A=2500,qA=10,Yg=25,YA=1.8,pd={windup_melee:null,windup_ranged:null,airborne:null,dash_in:null,foe_guard:null,foe_tumbling:null,foe_far:{min:2,max:60,def:Yg,step:.5,unit:"m"},foe_near:{min:.5,max:20,def:YA,step:.1,unit:"m"},los_blocked:null,foe_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},self_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},foe_overheated:null},Gt=(n,e,t)=>Math.min(t,Math.max(e,n));function Kg(n){const e=pd[n.cond];return e?typeof n.param=="number"&&Number.isFinite(n.param)?n.param:e.def:null}function KA(n){const e=n.cooldownSec;return typeof e=="number"&&Number.isFinite(e)&&e>=0?e*1e3:$A}function ZA(n,e){const t=pd[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Gt(e,t.min,t.max)}function JA(n){if(!(typeof n!="number"||!Number.isFinite(n)))return Gt(n,0,qA)}const Zg={approach:{label:"停止距離",min:.8,max:30,step:.1,unit:"m"},shoot:{label:"間合い",min:.8,max:60,step:.2,unit:"m"},evade:null,guard:null,retreat:{label:"距離",min:.5,max:40,step:.5,unit:"m"},strafe:{label:"半径",min:.8,max:30,step:.2,unit:"m"},jump:null,cover:{label:"壁からの距離",min:.5,max:3,step:.1,unit:"m"},corner:{label:"間合い",min:.8,max:30,step:.2,unit:"m"}},Wc=2500;function Jg(n,e){const t=Zg[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Gt(e,t.min,t.max)}function jg(n){return Jg(n.action,n.aparam)??null}const Qg=["windup_melee","windup_ranged","airborne","dash_in","foe_guard","foe_tumbling"],jA=[...Qg,"foe_far","foe_near","los_blocked","foe_near_wall","self_near_wall","foe_overheated"],QA={windup_ranged:"相手が射撃チャージ",windup_melee:"相手が斬りかかり",airborne:"相手が滞空",dash_in:"相手が詰めてきた",foe_guard:"相手が防御中",foe_tumbling:"相手がタンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線が遮られている",foe_near_wall:"敵が壁際",self_near_wall:"自分が壁際",foe_overheated:"相手がオーバーヒート中"},ew={windup_ranged:"射撃チャージ中",windup_melee:"斬りかかり",airborne:"滞空中",dash_in:"詰めてきた",foe_guard:"防御中",foe_tumbling:"タンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線遮断",foe_near_wall:"敵壁際",self_near_wall:"自分壁際",foe_overheated:"オーバーヒート中"};function tw(n){return Qg.includes(n)}function e_(n,e=!1){const t=(e?ew:QA)[n.cond],i=Kg(n),s=pd[n.cond];if(i===null||!s)return t;const r=`${+i.toFixed(2)}${s.unit}`,a=n.cond==="foe_far"?"超":n.cond==="foe_near"?"未満":"以下";return`${t}(${r}${a})`}function nw(n){const e=n.side==="right"?"（右）":n.side==="left"?"（左）":"",t=jg(n),i=Zg[n.action],s=t!==null&&i?`（${i.label}${t.toFixed(1)}${i.unit}）`:"";return`${qg[n.action]}${e}${s}`}function iw(n){return`${e_(n)} → ${nw(n)}`}function sw(n,e){const t=e.snap,i=Kg(n)??0;switch(n.cond){case"windup_melee":return t.windingUp&&t.windupKind==="melee";case"windup_ranged":return t.windingUp&&t.windupKind==="ranged";case"airborne":return t.airborne;case"dash_in":return t.dashingToward;case"foe_guard":return t.guarding;case"foe_tumbling":return t.tumbling;case"foe_far":return e.distance>i;case"foe_near":return e.distance<i;case"los_blocked":return!!e.selfPos&&!!e.foePos&&ni(e.selfPos.x,e.selfAlt??0,e.selfPos.z,e.foePos.x,e.foeAlt??0,e.foePos.z,0)!==null;case"foe_near_wall":return!!e.foePos&&rh(e.foePos)<=i;case"self_near_wall":return!!e.selfPos&&rh(e.selfPos)<=i;case"foe_overheated":return!!t.overheated}}function rw(n,e,t,i){for(const s of n){const r=t[s.id];if(!(r!==void 0&&i-r<KA(s))&&sw(s,e))return{rule:s,action:s.action}}return null}function oh(){return[{id:"g1",cond:"windup_ranged",action:"guard"},{id:"g2",cond:"dash_in",action:"strafe",side:"right"}]}const Hp=[[],[{cond:"windup_ranged",action:"guard"}],[{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"}],[{cond:"windup_ranged",action:"retreat"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_ranged",action:"retreat"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"foe_guard",action:"approach"},{cond:"windup_ranged",action:"cover"}]];function aw(n){const e=Math.min(Hp.length-1,Math.max(0,Math.floor(n)||0));return Hp[e].map((t,i)=>({...t,id:`r${i+1}`}))}function ow(n){if(!Array.isArray(n))return oh();const e=[],t=new Set;for(const i of n){if(!i||typeof i!="object")continue;const s=i;if(typeof s.id!="string"||!s.id||t.has(s.id)||!jA.includes(s.cond)||!$g.includes(s.action))continue;const r={id:s.id,cond:s.cond,action:s.action};(s.side==="left"||s.side==="right")&&(r.side=s.side);const a=ZA(r.cond,s.param);a!==void 0&&(r.param=a);const o=JA(s.cooldownSec);o!==void 0&&(r.cooldownSec=o);const l=Jg(r.action,s.aparam);l!==void 0&&(r.aparam=l),t.add(s.id),e.push(r)}return n.length>0&&e.length===0?oh():e}const nl={min:.8,max:60},md=1.8,lw=1;function t_(n){return Ge[n].kind==="ranged"?{min:10,max:18}:{min:.8,max:1.6}}function cw(n,e,t="min"){const i=n&&typeof n=="object"?n:null,s=o=>typeof o=="number"&&Number.isFinite(o);if(!i||!s(i.min)||!s(i.max))return t_(e);let r=Gt(i.min,nl.min,nl.max),a=Gt(i.max,nl.min,nl.max);return r>a&&(t==="min"?a=r:r=a),{min:r,max:a}}function gd(n,e){if(Ge[e].kind==="ranged")return{min:n.min,max:n.max};const t=Math.min(n.max,md);return{min:Math.min(n.min,lw,t),max:t}}function _d(n){return typeof n=="number"&&Number.isFinite(n)&&n>0}function nc(n,e){return Ge[n].kind==="melee"?Math.min(e,md):e}function uw(n,e){const t=nc(n,e);let i=t*ec;return Ge[n].kind==="melee"&&(i=Math.min(i,md)),{min:Math.min(t*Ql,i),max:i}}function xd(n,e,t){return _d(t)?uw(n,t):e?gd(e,n):null}const lh={min:.7,max:1.6},hw=900,dw=["evade","strafe","retreat","guard"];function Gp(n){return dw.includes(n)}function So(n,e,t){const i=Ge[n].kind;if(i!=="ranged")return null;const s=jr(i),r=xd(n,e,t)??{min:s*Ql,max:s*ec};return{min:r.min*lh.min,max:r.max*lh.max}}function fw(n,e,t,i){const s=So(n,t,i);return s!==null&&e>=s.min&&e<=s.max}function pw(n,e){return Ge[n].kind==="ranged"&&e.inEnvelope&&e.losClear&&e.cooldownReady}const mw={fire_first:"撃てる間合い。かわしながら撃ち返す",counter:"かわした直後、反撃に転じる"};function gw(n,e){const t=Ge[e.weapon].kind==="ranged",i=e.counterUntil>e.nowMs,s=h=>{let d=i?e.counterUntil:0;return t?h.action==="shoot"?d=0:h.reacted&&Gp(h.action)&&(d=e.nowMs+hw):d=0,{decision:h,override:null,moveAlong:null,counterUntil:d}};if(n.gambitLabel!==void 0||!t||!e.fireReady||n.action==="shoot")return s(n);let r=null;if(i?r="counter":n.reacted&&Gp(n.action)&&(r="fire_first"),!r)return s(n);const a=n.action,o=a==="evade"||a==="strafe"||a==="retreat"?a:null,l={...n.reasonParts};n.reacted&&n.trigger&&(l.reaction=fd(n.trigger,"shoot"));const c=mw[r],u=[l.base,l.situation,l.reaction,c].filter(h=>!!h);return{decision:{...n,action:"shoot",reasonParts:l,reason:u.join(" / ")},override:r,moveAlong:o,counterUntil:0}}function bo(n,e,t){const i=So(n,e,t);return i?i.max:ZT}const _w="遠いので全速で間合いへ詰める",Vp=["windup_melee","windup_ranged"];function xw(n,e){const t=n.reacted&&n.trigger!==null&&Vp.includes(n.trigger);if(n.gambitLabel!==void 0||t||e.distWorld<=bo(e.weapon,e.band,e.engageRange))return{decision:n,rush:!1};const{base:i,situation:s}=n.reasonParts,r=[i,s,_w].filter(l=>!!l).join(" / "),a=n.trigger!==null&&Vp.includes(n.trigger)?n.trigger:null,o={base:i};return s&&(o.situation=s),{decision:{...n,action:"approach",trigger:a,reacted:!1,reasonParts:o,reason:r},rush:!0}}const Wp=[2,2,3,3,4,4];function Xp(n,e){const t=Ge[n].volley;if(n!=="missile"||e===void 0||e===null)return t;const i=Math.min(Wp.length-1,Math.max(0,Math.floor(e)||0));return Math.min(t,Wp[i])}function $p(n,e=Ge[n].volley){return Math.max(0,e-1)*Ge[n].volleyIntervalMs}const vw=.06;function Mw(n,e){return Math.max(0,Math.floor(n))*(1-Gt(e,0,1))*vw}const n_=2.4,yw=3500,Sw=1.3,bw=.8,Ew=300,qp=.4,Tw=.2,Aw=.15,ww=n_,Rw=120,vd=(n,e)=>({x:n.x*e,y:n.y*e,z:n.z*e}),Gn=n=>{const e=rr(n);return e>1e-9?vd(n,1/e):{x:0,y:0,z:1}},i_=(n,e)=>Math.acos(Gt(mi(Gn(n),Gn(e)),-1,1));function Cw(n){const e=Math.max(1,Math.floor(n));return Array.from({length:e},(t,i)=>({yaw:e===1?0:-qp+2*qp*i/(e-1),pitch:Tw}))}function Lw(n,e,t,i,s=Ge.missile.projectileSpeed){const r=e.x-n.x,a=e.z-n.z,o=(Math.hypot(r,a)>1e-6?Math.atan2(r,a):0)+t,l=Math.cos(i);return{pos:{...n},vel:{x:Math.sin(o)*l*s,y:Math.sin(i)*s,z:Math.cos(o)*l*s},ageMs:0,locked:!0,los:Gn(bn(e,n)),losOverMs:0}}function Pw(n,e,t){return t>0?i_(n,e)/t:0}function Iw(n,e,t){const i=Gn(n),s=Gn(e),r=Math.acos(Gt(mi(i,s),-1,1)),a=Math.max(0,t);if(r<=a)return s;const o=Math.sin(r);if(o<1e-6){const u=Gn({x:i.z,y:0,z:-i.x});return Gn({x:i.x*Math.cos(a)+u.x*Math.sin(a),y:i.y*Math.cos(a),z:i.z*Math.cos(a)+u.z*Math.sin(a)})}const l=Math.sin(r-a)/o,c=Math.sin(a)/o;return Gn({x:i.x*l+s.x*c,y:i.y*l+s.y*c,z:i.z*l+s.z*c})}function Dw(n,e,t){const i=Math.max(0,t),s=rr(n.vel);let r=Gn(n.vel),a=n.locked,o=n.los,l=n.losOverMs??0;if(a){const u=bn(e,n.pos),h=Gn(u),d=n.ageMs>=Ew;d&&o&&(l=Pw(o,h,i)>ww?l+i*1e3:0),o=h,d&&(i_(r,u)>bw||l>=Rw)?a=!1:r=Iw(r,u,n_*i)}const c=vd(r,s);return{pos:{x:n.pos.x+c.x*i,y:n.pos.y+c.y*i,z:n.pos.z+c.z*i},vel:c,ageMs:n.ageMs+i*1e3,locked:a,los:o,losOverMs:l}}function Nw(n,e,t){const i=bn(e,n),s=mi(i,i),r=s<1e-12?0:Gt(mi(bn(t,n),i)/s,0,1);return rr(bn(t,{x:n.x+i.x*r,y:n.y+i.y*r,z:n.z+i.z*r}))}function Yp(n,e,t,i,s=on){return ni(n.x,n.y,n.z,e.x,e.y,e.z,Aw,s)?"tower":Nw(n,e,t)<=Sw?"hit":e.y<=0?"ground":i>=yw?"expired":null}const s_=1.2,Uw=.5,Fw=Math.PI/3,Ow=5,zw=25,Bw=1.5,kw=8,ch=.1,Hw=120,Md=14,Gw=4.3*1.5*1.4*1.6,Vw=5.2,Ww=2.2,Kp=(n,e)=>({x:n.y*e.z-n.z*e.y,y:n.z*e.x-n.x*e.z,z:n.x*e.y-n.y*e.x});function Xw(n){return Gt(Ow-n*zw,Bw,kw)}function r_(n,e,t,i){const s=i>0?rr(bn(e,n))/i:0;return{x:e.x+t.x*s,y:e.y+t.y*s,z:e.z+t.z*s}}function $w(n,e){return Gt(Math.min(n,e),0,1)}function qw(n,e,t,i,s){const r=Gn(n),a=Math.abs(r.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},o=Gn(Kp(r,a)),l=Kp(r,o),c=Math.max(0,e)*Math.PI/180*$w(i,s),u=t*Math.PI*2,h=Math.cos(c),d=Math.sin(c),p=o.x*Math.cos(u)+l.x*Math.sin(u),g=o.y*Math.cos(u)+l.y*Math.sin(u),_=o.z*Math.cos(u)+l.z*Math.sin(u);return Gn({x:r.x*h+p*d,y:r.y*h+g*d,z:r.z*h+_*d})}function Yw(n,e,t,i,s){const r=s(),a=s(),o=s();return vd(qw(bn(e,n),i,r,a,o),t)}function a_(n,e){const t=-e.x,i=-e.z,s=Math.hypot(t,i);return s<1e-9?!1:(Math.sin(n)*t+Math.cos(n)*i)/s>=Math.cos(Fw)-1e-12}function Kw(n,e,t){return n&&a_(e,t)?Uw:s_}function Zp(n,e,t,i,s,r,a=on){const o=hd(n,e,t,i);if(o.dist<=s){const c=dd(n,e,t,i,s)??o.t,u={x:n.x+(e.x-n.x)*c,y:n.y+(e.y-n.y)*c,z:n.z+(e.z-n.z)*c},h=ni(n.x,n.y,n.z,u.x,u.y,u.z,ch,a);return h?{kind:"tower",obstacle:h}:{kind:"hit",t:c}}const l=ni(n.x,n.y,n.z,e.x,e.y,e.z,ch,a);return l?{kind:"tower",obstacle:l}:e.y<=0?{kind:"ground"}:r>=Hw?{kind:"spent"}:null}function o_(n,e,t,i,s=Md){const r=Math.hypot(t,i);if(r<1e-9)return[n,e];const a=t/r,o=i/r,l=n*a+e*o;return l>=s?[n,e]:[n+a*(s-l),e+o*(s-l)]}const Zw=1;function l_(n,e,t=Zw){if(!n)return{x:e.x,y:e.y,z:e.z};const i=Gt(t,0,1);return{x:n.x*i+e.x*(1-i),y:n.y*i+e.y*(1-i),z:n.z*i+e.z*(1-i)}}const Jp=450,Jw=900,uh=3.1*1.4*1.6,c_=.8,jw=1.6,Qw=.6,eR=8,yd=.5,u_=60,tR=.45;function Sd(n){return Jp+Gt(n,0,1)*(Jw-Jp)}function Bl(n,e,t){const i=jr(Ge[n].kind),s=xd(n,e,t)??{min:i*Ql,max:i*ec};return{hold:(s.min+s.max)/2,far:s.max}}function nR(n){let e=uh*c_*Math.max(0,n.moveMul);n.melee&&n.distW<=eR&&(e=Math.min(e,uh/Math.max(1,n.boostMul)));const t=e*Qw,i=Gt((n.distW-n.holdDist)*jw,-t,t);return{x:n.dirX*i-n.dirZ*n.side*e,z:n.dirZ*i+n.dirX*n.side*e}}const iR=80,jp=100,sR=250,Qp=350,rR=550;function h_(n,e,t){const i=t!==null?iR:u_,s=t!==null?t:e;if(n>=i)return 0;const r=Math.max(1e-6,i-s);return tR*Gt((i-n)/r,0,1)}function aR(n){return jp+Gt(n,0,1)*(sR-jp)}function oR(n){return Qp+Gt(n,0,1)*(rR-Qp)}function em(n,e,t,i,s,r,a,o=on){if(s<=0)return!1;const l=r>0?o.filter(c=>c.h>r):o;return ad(n,e,n+t*s,e+i*s,a,l)!==null}function lR(n,e,t,i,s=0){const r=Math.hypot(e.x,e.z);if(r<1e-9)return{vx:e.x,vz:e.z};const a=i??r*yd;if(!(a>0))return{vx:e.x,vz:e.z};const o=e.x/r,l=e.z/r,c=-l,u=o;let h=null;for(const w of t){const M=w.x-n.x,R=w.z-n.z,A=w.r+s,x=M*o+R*l,S=M*c+R*u;x<=0||x-A>a||Math.abs(S)>=A||(!h||x<h.along)&&(h={rx:M,rz:R,along:x,lat:S,c:A})}if(!h)return{vx:e.x,vz:e.z};const d=h.lat>0?-1:1,p=Math.hypot(h.rx,h.rz),g=h.rx/p,_=h.rz/p,f=p>h.c?Math.asin(h.c/p):Math.PI/2,m=Math.cos(f),v=Math.sin(f)*d;return{vx:(g*m-_*v)*r,vz:(_*m+g*v)*r}}const tm=3.5,cR=16,uR=3,nm=1e3,hR=2e3;function dR(n,e){return(Math.max(0,n)+Math.max(0,e))/2}function fR(n){return(Gt(n,0,1)*2-1)*uR}function pR(n){return nm+Gt(n,0,1)*(hR-nm)}function mR(n,e,t,i,s,r){if(i===null||r||n>od||i<tm)return Ng(n,e,t);const a=Gt(i+s,tm,cR);return t?Math.max(a,Ig):a}const gR=700,im=250,_R=500,xR=kg;function d_(n,e){return Math.min(Gw*Math.max(0,n),xR/Math.max(1,e))}function vR(n,e,t,i){const s=i?i==="right"?1:-1:t<.5?1:-1;return{startMs:n,untilMs:n+gR,flipAtMs:n+im+Gt(e,0,1)*(_R-im),side:s}}function bd(n,e){return!n||e<n.startMs||e>=n.untilMs?0:e<n.flipAtMs?n.side:n.side===1?-1:1}function Lr(n,e,t,i){if(_d(t))return nc(n,t);const s=jr(Ge[n].kind);if(!e)return s;const r=gd(e,n),a=Gt(s,r.min,r.max);return i!==void 0&&i<=a?r.min:a}const MR={ranged:[{min:6.6,max:30},{min:8,max:26.6},{min:9.4,max:23.4},{min:10,max:20.6},{min:11.4,max:18.6},{min:12,max:16.6}],melee:[{min:.8,max:3},{min:.8,max:2.6},{min:.8,max:2.2},{min:.8,max:1.8},{min:.8,max:1.6},{min:.8,max:1.4}]};function yR(n,e){const t=MR[Ge[e].kind],i=Math.min(t.length-1,Math.max(0,Math.floor(n)||0));return{...t[i]}}const f_=30;function SR(n,e){return Ge[e].kind!=="ranged"?{...n}:{min:n.min,max:Math.max(n.max,f_)}}const bR=f_;function ER(n){return Math.max(n,bR)*lh.max}function TR(n,e,t){return n+Math.max(0,e)*(t/1e3)}function AR(n){return Ge[n.weapon].kind==="ranged"&&n.approaching&&n.intent&&!n.windingUp&&!n.tumbling&&n.cooldownReady&&n.distWorld<=n.lockRange&&n.losClear}const Ar={normal:.25,rare:.15,super:.05},wR=[{id:"back:ribbon",label:"リボン",kind:"back",value:"ribbon",rarity:"normal",unlockable:!0},{id:"weapon:hammer",label:"ハンマー",kind:"weapon",value:"hammer",rarity:"normal",unlockable:!0},{id:"ear:rabbit",label:"うさ耳",kind:"ear",value:"rabbit",rarity:"rare",unlockable:!0},{id:"back:jet",label:"ジェットパック",kind:"back",value:"jet",rarity:"rare",unlockable:!0},{id:"ear:headgear",label:"ヘッドギア",kind:"ear",value:"headgear",rarity:"super",unlockable:!0},{id:"weapon:dagger",label:"デュアルダガー",kind:"weapon",value:"dagger",rarity:"super",unlockable:!0}];function RR(n,e){const t=Math.min(.999999,Math.max(0,e)),i=t<Ar.super?["super","rare","normal"]:t<Ar.super+Ar.rare?["rare","normal"]:t<Ar.super+Ar.rare+Ar.normal?["normal"]:[];if(i.length===0)return{droppedId:null,rarity:null,bonusCoins:0};for(const s of i){const r=wR.filter(a=>a.rarity===s&&!n.includes(a.id));if(r.length>0){const a=t*997%1;return{droppedId:r[Math.floor(a*r.length)%r.length].id,rarity:s,bonusCoins:0}}}return{droppedId:null,rarity:null,bonusCoins:50}}function CR(n,e){return n?{coins:35+Math.max(0,Math.floor(e)||0)*10}:{coins:8}}const Zs=[{name:"ブロンズ",minWins:0},{name:"シルバー",minWins:5},{name:"ゴールド",minWins:12},{name:"プラチナ",minWins:22},{name:"ダイヤ",minWins:35},{name:"マスター",minWins:55}];function Js(n){let e=0;for(let i=0;i<Zs.length;i++)n>=Zs[i].minWins&&(e=i);const t=e+1<Zs.length?Zs[e+1]:null;return{rank:Zs[e],index:e,next:t,winsToNext:t?t.minWins-n:0}}const Xc=[{name:"ミント",personality:"cheerful",weapon:"blaster",hairStyle:"twin",hairColor:"#57b96a",outfitColor:"#3cb8a6",ear:"cat",back:"wing"},{name:"ソラ",personality:"free",weapon:"blaster",hairStyle:"short",hairColor:"#5aa7e5",outfitColor:"#5aa7e5",ear:"antenna",back:"none"},{name:"ピノ",personality:"shy",weapon:"wand",hairStyle:"braid",hairColor:"#b58a3c",outfitColor:"#e5a83c",ear:"none",back:"pack"},{name:"カエデ",personality:"calm",weapon:"blade",hairStyle:"long",hairColor:"#a03c2e",outfitColor:"#9a6ff0",ear:"none",back:"ribbon"},{name:"ユズ",personality:"aggressive",weapon:"hammer",hairStyle:"ponytail",hairColor:"#e5a83c",outfitColor:"#e56363",ear:"cat",back:"none"},{name:"リン",personality:"cautious",weapon:"wand",hairStyle:"bob",hairColor:"#666f7a",outfitColor:"#7a6ff0",ear:"headgear",back:"pack"},{name:"アカリ",personality:"aggressive",weapon:"dagger",hairStyle:"twin",hairColor:"#e56363",outfitColor:"#e5639a",ear:"rabbit",back:"jet"},{name:"ハヤテ",personality:"cheerful",weapon:"missile",hairStyle:"short",hairColor:"#d9d9e3",outfitColor:"#5a6b8c",ear:"antenna",back:"jet"},{name:"シズク",personality:"calm",weapon:"blade",hairStyle:"braid",hairColor:"#3cb8a6",outfitColor:"#4455cc",ear:"antenna",back:"wing"}];function LR(n){return{spec:Xc[Math.floor(Math.min(.999999,Math.max(0,n))*Xc.length)%Xc.length]}}const PR=6,IR=3.33,DR=10;function NR(n){return n==="foe_low_hp"?"foe_tumbling":n==="self_low_hp"?"windup_ranged":null}function UR(n,e){let t=n.rangeBand;const i=t&&typeof t=="object"?t:null;if(Ge[e].kind==="ranged"&&i&&typeof i.min=="number"&&typeof i.max=="number"&&Number.isFinite(i.min)&&Number.isFinite(i.max)&&i.max<=PR){const r=a=>Math.round(a*IR*100)/100;t={min:r(i.min),max:r(i.max)}}const s=Array.isArray(n.gambits)?n.gambits.map(r=>{if(!r||typeof r!="object")return r;const a=r,o=NR(a.cond);if(o){const l={...a,cond:o};return delete l.param,l}return a.cond==="foe_far"&&typeof a.param=="number"&&a.param<DR?{...a,param:Yg}:r}):n.gambits;return{rangeBand:t,gambits:s}}const hh=3,p_=3,FR=4e3,OR=5,zR=Md;function BR(n=0){return{lamps:hh,used:0,lastAttackAt:n,lastThreatAt:n,lastRegenAt:n}}function kR(n,e,t){return n||t<e}function HR(n,e,t){return e||n.lamps<=0?!1:(n.lamps-=1,n.used+=1,n.lastThreatAt=t,!0)}function GR(n,e,t){if(e&&(n.lastAttackAt=t),n.lamps>=p_)return!1;const i=Math.max(n.lastAttackAt,n.lastThreatAt,n.lastRegenAt);return t-i<FR?!1:(n.lamps+=1,n.lastRegenAt=t,!0)}function VR(n,e=on){const t=Math.hypot(n.shotVel.x,n.shotVel.z),i=t<1e-9?1:-n.shotVel.z/t,s=t<1e-9?0:n.shotVel.x/t,r=(n.center.x-n.shotFrom.x)*i+(n.center.z-n.shotFrom.z)*s,a=n.vel.x*i+n.vel.z*s,o=1e-6,l=r>o?1:r<-o||a<-o?-1:1,c=p=>{const g=OR+(p===l?0:Math.abs(r));return{x:n.center.x+i*p*g,z:n.center.z+s*p*g,dirX:i*p,dirZ:s*p,side:p}},u=p=>Math.hypot(p.x,p.z)>In||ni(n.center.x,n.altitude,n.center.z,p.x,n.altitude,p.z,n.bodyR,e)!==null,h=c(l);if(!u(h))return h;const d=c(l===1?-1:1);return u(d)?h:d}const WR=n=>n==="strafe"||n==="evade";function XR(n){const e=WR(n.action)?n.side==="left"?"（左）":"（右）":"";return`${qg[n.action]}${e}`}function $R(n){return`${e_(n,!0)} → ${XR(n)}`}function qR(n,e){if(!Array.isArray(n))return[];const t=new Set(e.map(s=>s.id)),i=[];for(const s of n)typeof s=="string"&&t.has(s)&&!i.includes(s)&&i.push(s);return i}function YR(n,e){const t=[];return n.forEach((i,s)=>{e.includes(i.id)||t.push({rule:i,no:s+1})}),t}const os={minCutIntervalMs:2600,blendMs:450,hardCutDist:14,killcamBlendMs:700,foeCutMs:1100,missileCutMs:1300,dollyRiseMs:160,dollyHoldMs:220,dollyReleaseMs:380,dollyAmount:.045,approachFarDist:90,approachNearDist:25,fovBase:44,fovWide:46,fovDolly:43.5,killcamFollowBreakupMs:1500,killcamFollowGroundMs:600,killcamHoldMs:1400,aimRate:3.5},sm={back:8,height:-.5,shoulder:1.5},KR={back:4.7,height:-.35,shoulder:1.2},m_=1.2,ic=.6,rm=.95;function g_(n){return{shot:"base",since:n,until:1/0,lastCutAt:n,cuts:0,dollyFrom:-1/0,dollyLast:-1/0}}const uo=n=>Math.min(1,Math.max(0,n)),Xa=n=>{const e=uo(n);return e*e*(3-2*e)},kr=(n,e,t)=>n+(e-n)*t,am=(n,e,t)=>({x:kr(n.x,e.x,t),y:kr(n.y,e.y,t),z:kr(n.z,e.z,t)});function __(n,e,t){const i=uo((e-n.dollyFrom)/t.dollyRiseMs),s=1-uo((e-n.dollyLast-t.dollyHoldMs)/t.dollyReleaseMs);return Math.min(i,s)}function ZR(n,e,t=os){return Xa(__(n,e,t))}function JR(n,e,t,i=os){if(e==="ko")return n.shot==="killcam"?n:{...n,shot:"killcam",since:t,until:1/0,lastCutAt:t,cuts:n.cuts+1};if(n.shot==="killcam")return n;if(e==="playerFire"){const r=__(n,t,i);return{...n,dollyFrom:t-r*i.dollyRiseMs,dollyLast:t}}if(n.shot==="foeCut")return e==="foeSalvo"?{...n,shot:"missileCut",since:t,until:t+i.missileCutMs}:n;if(n.shot!=="base"||t-n.lastCutAt<i.minCutIntervalMs)return n;const s=e==="foeSalvo";return{...n,shot:s?"missileCut":"foeCut",since:t,until:t+(s?i.missileCutMs:i.foeCutMs),lastCutAt:t,cuts:n.cuts+1}}function jR(n,e,t){return!(n.shot==="foeCut"||n.shot==="missileCut")||!(e>=n.until||n.shot==="missileCut"&&!t&&e-n.since>250)?n:{...n,shot:"base",since:e,until:1/0,lastCutAt:e,cuts:n.cuts+1}}function QR(n,e,t,i=os){const s=t?i.killcamFollowBreakupMs:i.killcamFollowGroundMs;return e-n.since<s?"follow":"orbit"}function $c(n,e){return{...n,shoulder:n.shoulder*Math.min(1,Math.max(.45,e))}}function $a(n,e){const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=Math.max(-rm,Math.min(rm,Math.atan2(e.y-n.y,s)));return{yaw:s>1e-6?Math.atan2(t,i):0,pitch:r}}function om(n,e,t){let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t}function e2(n,e,t=os){const i=t.aimRate*Math.min(1,Math.max(.25,n/4));return 1-Math.exp(-i*e)}const ei=n=>({x:n.x,y:n.y+m_,z:n.z});function x_(n,e){let t=0,i=0,s=0,r=0;for(const l of e){const c=l.x-n.x,u=l.y-n.y,h=l.z-n.z,d=Math.hypot(c,u,h);d<1e-6||(t+=c/d,i+=u/d,s+=h/d,r+=d)}const a=Math.hypot(t,i,s);if(a<1e-6||r<=0)return e.length>0?{...e[0]}:{...n,z:n.z+1};const o=Math.max(1,r/e.length);return{x:n.x+t/a*o,y:n.y+i/a*o,z:n.z+s/a*o}}const t2=.3;function qc(n,e,t,i,s,r){const a=ei(n),o=Math.min(i,t2),l=Math.cos(o),c={x:Math.sin(t)*l,y:Math.sin(o),z:Math.cos(t)*l},u={x:-Math.cos(t),z:Math.sin(t)},h={x:a.x-c.x*s.back+u.x*s.shoulder,y:Math.max(ic,a.y-c.y*s.back+s.height),z:a.z-c.z*s.back+u.z*s.shoulder};return{pos:h,look:x_(h,r??[a,ei(e)])}}const Ht={fovNear:50,fovFar:36,backNear:6,backFar:8.6,nearDist:12,farDist:60,height:2.4,shoulder:.75,lookBias:.75,lookBiasFar:.62,aboveMax:8,heightPerAbove:.3,shoulderAbove:.75,meleeDist:8,meleeSpan:6,meleeBack:1,meleeHeight:.6,meleeShoulder:.4,meleeYaw:.85,dollyBack:.06,dollyFov:1.5};function n2(n){const e=Xa((n.dist-Ht.nearDist)/(Ht.farDist-Ht.nearDist)),t=Xa((Ht.meleeDist-n.dist)/Ht.meleeSpan),i=Math.min(Ht.aboveMax,Math.max(0,n.above)),s=uo(n.dolly),r=Math.min(1,Math.max(.45,n.aspect))/.46;return{params:{back:(kr(Ht.backNear,Ht.backFar,e)+Ht.meleeBack*t)*(1-Ht.dollyBack*s),height:Ht.height-Ht.heightPerAbove*i+Ht.meleeHeight*t,shoulder:(Ht.shoulder+Ht.shoulderAbove*Xa(i/3)+Ht.meleeShoulder*t)*r,yawOffset:Ht.meleeYaw*t,lookBias:kr(Ht.lookBias,Ht.lookBiasFar,e)},fov:kr(Ht.fovNear,Ht.fovFar,e)-Ht.dollyFov*s}}function i2(n,e,t,i){const s=p=>{const g=p.x-n.x,_=p.y-n.y,f=p.z-n.z,m=Math.hypot(g,_,f);return m<1e-6?{x:0,y:0,z:0,len:0}:{x:g/m,y:_/m,z:f/m,len:m}},r=s(e),a=s(t),o=uo(i),l=r.x*(1-o)+a.x*o,c=r.y*(1-o)+a.y*o,u=r.z*(1-o)+a.z*o,h=Math.hypot(l,c,u);if(h<1e-6)return{...t};const d=Math.max(1,a.len);return{x:n.x+l/h*d,y:n.y+c/h*d,z:n.z+u/h*d}}function s2(n,e,t,i){const s=ei(n),r=t+i.yawOffset,a=Math.sin(r),o=Math.cos(r),l={x:s.x-a*i.back-o*i.shoulder,y:Math.max(ic,s.y+i.height),z:s.z-o*i.back+a*i.shoulder};return{pos:l,look:i2(l,s,ei(e),i.lookBias)}}function lm(n,e,t,i){const s={x:n.x,y:n.y+m_,z:n.z};return{pos:{x:s.x+Math.sin(e)*t,y:Math.max(ic,s.y+i),z:s.z+Math.cos(e)*t},look:{x:s.x,y:s.y-.1,z:s.z}}}function r2(n,e,t){return t<=0?1:Xa((n-e)/t)}function a2(n,e,t=os){return Math.hypot(e.pos.x-n.pos.x,e.pos.y-n.pos.y,e.pos.z-n.pos.z)>t.hardCutDist}function o2(n,e,t){return{pos:am(n.pos,e.pos,t),look:am(n.look,e.look,t)}}function l2(n,e,t,i,s=.82){const r={x:n.look.x-n.pos.x,y:n.look.y-n.pos.y,z:n.look.z-n.pos.z},a=Math.hypot(r.x,r.y,r.z)||1;r.x/=a,r.y/=a,r.z/=a;let o={x:-r.z,y:0,z:r.x};const l=Math.hypot(o.x,o.z);l<1e-6?o={x:1,y:0,z:0}:(o.x/=l,o.z/=l);const c={x:o.y*r.z-o.z*r.y,y:o.z*r.x-o.x*r.z,z:o.x*r.y-o.y*r.x},u={x:e.x-n.pos.x,y:e.y-n.pos.y,z:e.z-n.pos.z},h=u.x*r.x+u.y*r.y+u.z*r.z;if(h<=.1)return!1;const d=Math.tan(t*Math.PI/360),p=(u.x*o.x+u.y*o.y+u.z*o.z)/h,g=(u.x*c.x+u.y*c.y+u.z*c.z)/h;return Math.abs(p)<=d*i*s&&Math.abs(g)<=d*s}function v_(n,e,t){if(e<=0)return n;const i={x:n.pos.x-n.look.x,y:n.pos.y-n.look.y,z:n.pos.z-n.look.z},s=Math.hypot(i.x,i.y,i.z)||1,r={x:n.pos.x+i.x/s*e,y:Math.max(ic,n.pos.y+i.y/s*e),z:n.pos.z+i.z/s*e};return{pos:r,look:t?x_(r,t):n.look}}function c2(n,e,t,i,s,r=1.5,a=16,o=.82){for(let l=0;l<=a;l++){const c=v_(n,l*r,s);if(e.every(u=>l2(c,u,t,i,o)))return l*r}return a*r}function u2(n,e,t){return n+((e?1:0)-n)*(1-Math.exp(-2.8*t))}const h2={aggressive:.18,cautious:.45,calm:.39,cheerful:.29,free:.25,shy:.49};function d2(n,e){return h2[n]+Math.min(5,Math.max(0,e))*.075}const Pr=lo,M_=4,dh=new Map,y_=(n,e)=>`${n},${e}`;for(const n of on){const e=lo+n.r+M_+1e-6;for(let t=Math.floor((n.x-e)/Pr);t<=Math.floor((n.x+e)/Pr);t++)for(let i=Math.floor((n.z-e)/Pr);i<=Math.floor((n.z+e)/Pr);i++){const s=y_(t,i),r=dh.get(s);r?r.push(n):dh.set(s,[n])}}const f2=[];function p2(n,e,t,i,s=on){const r=i+.25,a=s===on&&r>=0&&r<=M_?dh.get(y_(Math.floor(n.x/Pr),Math.floor(n.z/Pr)))??f2:s,o=(d,p)=>Math.hypot(d.x-p.x,d.z-p.z),l=d=>Math.hypot(d.x,d.z)<=In-r&&rh(d,a)>=r,c=(d,p)=>!ad(d.x,d.z,p.x,p.z,r,a);let u=null,h=lo;for(const d of a){if(o(n,d)-d.r>lo)continue;const p=Math.atan2(d.z-e.z,d.x-e.x),g=d.r+r+.65;for(const _ of[p,p+.37,p-.37]){const f={x:d.x+Math.cos(_)*g,z:d.z+Math.sin(_)*g};if(!l(f)||!ni(e.x,e.y,e.z,f.x,t,f.z,-.25,[d]))continue;const m=o(n,f);if(!(m>=h)){if(c(n,f)){u={point:f,via:null,tower:d},h=m;continue}for(const v of[-1,1]){const w=p+v*Math.PI/2,M={x:d.x+Math.cos(w)*g*2,z:d.z+Math.sin(w)*g*2},R=o(n,M)+o(M,f);R>=h||!l(M)||!c(n,M)||!c(M,f)||(u={point:f,via:M,tower:d},h=R)}}}}return u}function S_(n){const e=vA(n);return Ge[n].kind==="ranged"?Math.round(e*1.4):e}function m2(n,e,t,i){const s=n.x-e.x,r=n.z-e.z;if(!a_(t,{x:-s,z:-r}))return 0;const a=Math.cos(t)*s-Math.sin(t)*r;return Math.abs(a)<1e-6?i:a>0?1:-1}const Eo=n=>Math.min(1,Math.max(0,n)),cm=["duel","press","kite","peek","orbit","high"],um={duel:"撃ち合う",press:"詰めて圧をかける",kite:"離れて立て直す",peek:"塔の陰から撃つ",orbit:"大きく回り込む",high:"頭上を取る"},g2={duel:"撃ち合い",press:"詰める",kite:"離れる",peek:"塔から撃つ",orbit:"回り込む",high:"頭上を取る"},Ed={aggressive:{holdBias:.15,heatLand:88,evadeLean:.45,coverWaitMs:450,feintUp:.2,feintBack:0},cautious:{holdBias:.75,heatLand:68,evadeLean:-.3,coverWaitMs:1100,feintUp:0,feintBack:.4},calm:{holdBias:.5,heatLand:76,evadeLean:0,coverWaitMs:850,feintUp:.1,feintBack:.2},cheerful:{holdBias:.4,heatLand:84,evadeLean:.2,coverWaitMs:600,feintUp:.35,feintBack:0},free:{holdBias:.55,heatLand:80,evadeLean:0,coverWaitMs:700,feintUp:.3,feintBack:.3},shy:{holdBias:.95,heatLand:64,evadeLean:-.5,coverWaitMs:1300,feintUp:0,feintBack:.5}},_2={aggressive:{duel:30,press:40,kite:4,peek:4,orbit:16,high:16},cautious:{duel:30,press:8,kite:22,peek:30,orbit:10,high:6},calm:{duel:34,press:16,kite:14,peek:18,orbit:18,high:12},cheerful:{duel:30,press:22,kite:8,peek:6,orbit:24,high:22},free:{duel:18,press:18,kite:14,peek:14,orbit:20,high:22},shy:{duel:26,press:4,kite:32,peek:30,orbit:8,high:4}},hm=1,x2=65,v2=60,M2=6e3,y2=2400,S2={duel:2400,press:2600,kite:2e3,peek:3800,orbit:2400,high:2800},b2=900;function E2(n){const e={..._2[n.personality]},t={},i={},s=Eo(n.skill),r=(l,c,u)=>{const h=1+(c-1)*s;e[l]*=h,h>(i[l]??1)&&(i[l]=h,t[l]=u)},a=n.personality==="aggressive",o=n.personality==="cautious"||n.personality==="shy"||n.personality==="calm";if(e.duel*=1.6-.9*s,n.ownLamps<=hm){const l=`灯が残り${Math.max(0,n.ownLamps)}`;r("press",a?.8:.35,l),r("kite",a?1.3:2.2,l),r("peek",a?1.3:2.4,l),r("high",.6,l)}if(n.foeLamps<=hm&&n.ownLamps>n.foeLamps){const l=`相手の灯が残り${Math.max(0,n.foeLamps)}`;r("press",2.4,l),r("kite",.4,l)}return n.foeOverheated?(r("press",3,"相手が過熱"),r("kite",.3,"相手が過熱")):n.foeHeat>=x2&&(r("press",1.9,"相手の熱が高い"),r("high",.7,"相手の熱が高い")),n.ownHeat>=v2&&(r("high",.2,"熱が高い"),r("press",.7,"熱が高い"),r("peek",1.8,"熱が高い"),r("kite",1.4,"熱が高い")),n.foeHidden&&(r("duel",.5,"相手が塔の陰"),r("orbit",o?1.6:3.2,"相手が塔の陰"),o&&r("kite",1.8,"相手が塔の陰。深追いしない")),n.stalledMs>=M2&&(r("press",3,"膠着"),r("orbit",2,"膠着"),e.kite=0,e.peek*=.2),n.current!=="duel"&&(e[n.current]*=.5),n.coverNear||(e.peek=0),n.melee&&(e.kite=0,e.peek=0,e.high=0),{weights:e,reasons:t}}function T2(n,e){const{weights:t,reasons:i}=E2(n);let s=0;for(const a of cm)s+=Math.max(0,t[a]);if(!(s>0))return{plan:"duel",reason:null};let r=Math.min(.999999,Math.max(0,e))*s;for(const a of cm)if(r-=Math.max(0,t[a]),r<0)return{plan:a,reason:i[a]??null};return{plan:"duel",reason:null}}function A2(n,e){return S2[n]+Eo(e)*b2}const w2=7,R2=3,C2=6,L2=-3,P2=2;function I2(n,e,t,i){const s=(n.min+n.max)/2;if(i)return{band:{min:n.min,max:n.max},hold:s};const r=Math.min((n.max-n.min)/2,w2);if(e==="press")return{band:{min:n.min*.85,max:n.max},hold:Math.max(n.min*.9,s-r*.9)};if(e==="kite"){const a=Math.min(s+r*.9+R2,n.max*1.45);return{band:{min:s,max:Math.max(n.max,a*1.15)},hold:a}}return{band:{min:n.min,max:n.max},hold:s+r*(Eo(t)*2-1)*.6}}function D2(n){return n==="high"?C2:n==="press"?L2:null}function N2(n,e){return n==="free"?Eo(e)-.5:Ed[n].evadeLean}const U2=10;function b_(n,e,t,i){const s=-e*t+n*i,r=n*t+e*i,a=Math.hypot(s,r)||1;return{x:s/a,z:r/a}}function F2(n,e){const t=Ed[n],i=Eo(e);return i<t.feintUp?"up":i<t.feintUp+t.feintBack?"back":"base"}const Tt="#2a2f38",Xi="#3b424d",Yn="#15181f",Rt="#4fe3ff",il="#ffb347",dm="#5fe8ff",fm="#ffd9c0";function Zn(n,e={}){const t=new Is({color:n,metalness:e.metal??.7,roughness:e.rough??.42,flatShading:e.flat??!1,transparent:e.opacity!==void 0,opacity:e.opacity??1});return e.emissive!==void 0&&(t.emissive.set(e.emissive),t.emissiveIntensity=e.glow??1.3),t}function $i(n,e=1.4,t){return Zn(n,{metal:.2,rough:.3,emissive:n,glow:e,opacity:t})}const vn={metal:.12,rough:.58},pm={metal:.03,rough:.72};function mm(n,e){return new ye(n).multiplyScalar(e).getStyle()}function O2(n,e){return new ye(n).lerp(new ye("#ffffff"),e).getStyle()}class z2{constructor(e){Q(this,"group",new Ct);Q(this,"inner",new Ct);Q(this,"head",new Ct);Q(this,"armR",new Ct);Q(this,"eyes",[]);Q(this,"mouth");Q(this,"coreMat",null);Q(this,"allMats",[]);Q(this,"flash",!1);Q(this,"swingAt",-1);Q(this,"fallen",!1);Q(this,"fallT",0);Q(this,"celebrate",!1);Q(this,"bank",0);Q(this,"lean",0);Q(this,"expression","normal");Q(this,"flames",[]);Q(this,"thrusterOn",!1);Q(this,"thrusterT",0);Q(this,"weaponTip",new ft);this.group.add(this.inner),this.build(e)}reg(e){const t=e.material;return t&&"emissive"in t&&this.allMats.push({m:t,em:t.emissive.clone(),ei:t.emissiveIntensity}),e}box(e,t,i,s,r,a,o,l){const c=new qe(new Ni(e,t,i),Zn(s,l));return c.position.set(r,a,o),this.reg(c)}glowBox(e,t,i,s,r,a,o,l=1.4){const c=new qe(new Ni(e,t,i),$i(s,l));return c.position.set(r,a,o),this.reg(c)}cyl(e,t,i,s,r,a,o,l=12,c){const u=new qe(new tr(e,t,i,l),Zn(s,c));return u.position.set(r,a,o),this.reg(u)}sphere(e,t,i,s,r,a=[1,1,1],o){const l=new qe(new Ji(e,20,16),Zn(t,o));return l.position.set(i,s,r),l.scale.set(a[0],a[1],a[2]),this.reg(l)}glowSphere(e,t,i,s,r,a=1.6){const o=new qe(new Ji(e,12,10),$i(t,a));return o.position.set(i,s,r),this.reg(o)}addFlame(e,t,i,s=1){const r=new Ct;r.position.copy(t),i==="back"&&(r.rotation.x=Math.PI/2);const a=new qe(new Ki(.07*s,.42*s,10),new Is({color:dm,emissive:dm,emissiveIntensity:1.6,transparent:!0,opacity:.5,depthWrite:!1}));a.rotation.x=Math.PI,a.position.y=-.21*s,r.add(a);const o=new qe(new Ki(.04*s,.3*s,8),new Is({color:il,emissive:il,emissiveIntensity:2.2,transparent:!0,opacity:.9,depthWrite:!1}));o.rotation.x=Math.PI,o.position.y=-.15*s,r.add(o),r.visible=!1,r.scale.y=.01,e.add(r),this.flames.push(r)}build(e){const t=e.outfitColor,i=mm(t,.55),s=e.hairColor,r=mm(s,.72),a=e.eyeColor,o=O2(a,.25),l=e.outfitPattern,c=l==="check"?i:t,u=l==="check"?t:i,h="#eef3f8",d=this.inner;for(const y of[-1,1]){const E=.16*y;d.add(this.sphere(.085,Xi,E,.84,0)),d.add(this.cyl(.065,.06,.3,Xi,E,.66,0,10)),d.add(this.box(.17,.2,.17,c,E,.69,.01)),d.add(this.sphere(.08,Tt,E,.5,0)),d.add(this.box(.1,.08,.05,u,E,.52,.09)),d.add(this.cyl(.06,.05,.32,Xi,E,.32,0,10)),d.add(this.box(.16,.3,.12,c,E,.31,.06)),d.add(this.glowBox(.04,.2,.015,Rt,E,.31,.125)),l==="stripe"&&d.add(this.box(.165,.03,.125,h,E,.22,.06,{metal:.5})),d.add(this.box(.19,.13,.3,Tt,E,.065,.04)),d.add(this.box(.2,.08,.14,u,E,.11,.14));const C=this.cyl(.045,.055,.08,Yn,E,.09,-.14,10);C.rotation.x=Math.PI/2,d.add(C),this.addFlame(d,new P(E,.09,-.18),"back",.45)}d.add(this.box(.4,.2,.28,Xi,0,.92,0)),d.add(this.box(.46,.07,.34,Tt,0,1,0)),d.add(this.glowBox(.18,.02,.015,Rt,0,1,.175));for(const y of[-1,1]){const E=this.box(.19,.3,.035,c,.115*y,.8,.17);E.rotation.x=-.22,E.rotation.z=-.08*y,d.add(E);const C=this.box(.04,.32,.26,u,.26*y,.79,-.01);C.rotation.z=.25*y,d.add(C),l==="dot"&&d.add(this.glowSphere(.02,Rt,.115*y,.7,.2))}const p=this.box(.38,.28,.035,u,0,.8,-.17);p.rotation.x=.25,d.add(p),d.add(this.cyl(.17,.19,.2,Xi,0,1.12,0,12)),d.add(this.cyl(.2,.18,.05,Yn,0,1.12,0,12)),d.add(this.box(.5,.34,.34,c,0,1.38,0));const g=this.box(.44,.14,.12,u,0,1.5,.17);g.rotation.x=-.6,d.add(g);for(const y of[-1,1]){const E=this.box(.2,.22,.07,u,.15*y,1.36,.18);if(E.rotation.y=.35*y,d.add(E),l==="stripe"){const C=this.box(.03,.2,.075,h,.21*y,1.36,.18,{metal:.5});C.rotation.y=.35*y,d.add(C)}l==="dot"&&d.add(this.glowSphere(.02,Rt,.15*y,1.46,.23))}const _=this.cyl(.1,.1,.05,Yn,0,1.37,.21,6);_.rotation.x=Math.PI/2,d.add(_);const f=new qe(new tr(.065,.065,.03,6),$i(o,1.5));f.rotation.x=Math.PI/2,f.position.set(0,1.37,.245),d.add(this.reg(f)),this.coreMat=f.material,d.add(this.box(.3,.08,.24,Tt,0,1.58,0)),d.add(this.cyl(.07,.08,.14,fm,0,1.64,0,10,pm));for(const y of[-1,1]){d.add(this.sphere(.09,Tt,.33*y,1.5,0));const E=new Ct;if(E.position.set(.43*y,1.58,0),E.rotation.z=-.3*y,d.add(E),E.add(this.box(.28,.2,.32,c,0,0,0)),E.add(this.box(.22,.07,.26,u,.02*y,.12,0)),E.add(this.glowBox(.02,.02,.26,Rt,.145*y,.03,0)),l==="stripe"&&E.add(this.box(.29,.035,.33,h,0,-.04,0,{metal:.5})),l==="dot")for(const C of[-.09,.09])E.add(this.glowSphere(.022,Rt,.146*y,-.04,C))}const m=new Ct;if(m.position.set(0,1.3,-.26),d.add(m),e.back!=="none"&&m.add(this.box(.3,.3,.12,Tt,0,.02,-.03)),e.back==="wing")for(const y of[-1,1]){m.add(this.box(.3,.06,.05,Xi,.22*y,.1,-.08));const E=this.box(.72,.16,.03,c,.62*y,.26,-.1);E.rotation.z=.5*y,E.rotation.y=-.25*y,m.add(E);const C=this.glowBox(.66,.025,.035,Rt,.62*y,.26,-.1);C.rotation.copy(E.rotation),C.position.add(new P(.03*y,.07,0).applyEuler(E.rotation)),m.add(C);const N=this.box(.5,.12,.03,u,.5*y,0,-.1);N.rotation.z=.18*y,N.rotation.y=-.25*y,m.add(N),m.add(this.cyl(.05,.065,.14,Yn,.34*y,0,-.1,10)),this.addFlame(m,new P(.34*y,-.07,-.1),"down",.8)}else if(e.back==="jet"){m.add(this.box(.42,.5,.2,Tt,0,.05,-.12)),m.add(this.box(.46,.1,.22,c,0,.26,-.12)),m.add(this.glowBox(.3,.02,.015,Rt,0,.1,-.225));for(const y of[-1,1]){m.add(this.cyl(.07,.095,.2,Yn,.12*y,-.28,-.12,12)),m.add(this.glowBox(.09,.02,.09,il,.12*y,-.36,-.12,1)),this.addFlame(m,new P(.12*y,-.38,-.12),"down",1);const E=this.cyl(.04,.05,.1,Yn,.17*y,.14,-.26,10);E.rotation.x=Math.PI/2,m.add(E),this.addFlame(m,new P(.17*y,.14,-.31),"back",.55)}}else if(e.back==="pack"){m.add(this.box(.46,.5,.22,u,0,0,-.13)),m.add(this.box(.4,.08,.24,Tt,0,.2,-.13)),m.add(this.glowBox(.26,.02,.015,Rt,0,-.1,-.245)),m.add(this.cyl(.015,.015,.5,Tt,.18,.45,-.14,6)),m.add(this.glowSphere(.03,o,.18,.72,-.14));for(const y of[-1,1]){const E=this.cyl(.04,.045,.56,Tt,.2*y,.34,0,10);E.rotation.x=Math.PI/2-.35,m.add(E);const C=this.cyl(.05,.05,.06,c,.2*y,.43,.26,10);C.rotation.x=Math.PI/2-.35,m.add(C),m.add(this.cyl(.04,.05,.1,Yn,.14*y,-.29,-.13,10)),this.addFlame(m,new P(.14*y,-.34,-.13),"down",.6)}}else if(e.back==="ribbon"){for(const E of[-1,1]){const C=this.box(.34,.14,.025,c,.26*E,.1,-.1);C.rotation.z=.5*E,m.add(C);const N=this.glowBox(.3,.03,.03,Rt,.26*E,.1,-.1);N.rotation.z=.5*E,N.position.add(new P(0,.06,0).applyEuler(C.rotation)),m.add(N),m.add(this.box(.06,.34,.02,u,.1*E,-.3,-.1))}const y=this.cyl(.08,.08,.06,Tt,0,.1,-.11,8);y.rotation.x=Math.PI/2,m.add(y),m.add(this.glowSphere(.04,o,0,.1,-.15)),m.add(this.cyl(.04,.05,.1,Yn,0,-.18,-.1,10)),this.addFlame(m,new P(0,-.23,-.1),"down",.55)}const v=y=>{const E=new Ct;return E.position.set(.33*y,1.5,0),E.add(this.cyl(.05,.045,.26,Xi,0,-.15,0,10)),E.add(this.box(.12,.14,.12,u,.01*y,-.14,0)),E.add(this.sphere(.07,Tt,0,-.3,0)),E.add(this.cyl(.045,.04,.26,Xi,0,-.45,0,10)),E.add(this.box(.14,.24,.15,c,0,-.46,0)),E.add(this.glowBox(.015,.14,.02,Rt,.075*y,-.46,.02)),l==="stripe"&&E.add(this.box(.145,.03,.155,h,0,-.4,0,{metal:.5})),E.add(this.box(.09,.1,.09,Tt,0,-.63,0)),E.rotation.z=.35*y,E.rotation.x=-.15,d.add(E),E},w=v(-1);this.armR=v(1);const M=new Ct;if(M.position.set(0,-.62,.03),this.armR.add(M),e.weapon==="blade"){M.add(this.cyl(.03,.03,.22,Tt,0,-.06,0,8)),M.add(this.box(.18,.05,.09,c,0,-.16,0)),M.add(this.glowBox(.06,.74,.14,Rt,0,-.55,0,1.6)),M.add(this.glowBox(.025,.74,.06,"#ffffff",0,-.55,0,1.2));const y=new qe(new Ki(.07,.16,4),$i(Rt,1.6));y.rotation.x=Math.PI,y.rotation.y=Math.PI/4,y.position.y=-.99,M.add(this.reg(y)),this.weaponTip.position.set(0,-1.02,0)}else if(e.weapon==="blaster"){M.add(this.box(.13,.18,.5,Tt,0,-.08,.16)),M.add(this.box(.1,.06,.4,c,0,.04,.14)),M.add(this.box(.15,.1,.16,u,0,-.1,.36));for(const C of[-1,1])M.add(this.glowBox(.01,.06,.2,Rt,.07*C,-.08,.14));const y=this.cyl(.045,.045,.3,Xi,0,-.05,.5,10);y.rotation.x=Math.PI/2,M.add(y);const E=new qe(new ji(.055,.018,8,16),$i(Rt,1.6));E.position.set(0,-.05,.64),M.add(this.reg(E)),this.weaponTip.position.set(0,-.05,.66)}else if(e.weapon==="wand"){M.add(this.cyl(.028,.028,.95,Tt,0,-.2,0,8)),M.add(this.cyl(.04,.04,.1,c,0,-.58,0,8)),M.add(this.glowSphere(.09,o,0,-.76,0,1.6));const y=new qe(new ji(.13,.018,8,20),Zn(u));y.position.y=-.76,M.add(this.reg(y));for(let E=0;E<3;E++){const C=this.box(.03,.24,.08,c,0,-.66,0);C.rotation.y=E/3*Math.PI*2,C.position.add(new P(0,0,.1).applyEuler(C.rotation)),M.add(C)}this.weaponTip.position.set(0,-.76,0)}else if(e.weapon==="hammer"){M.add(this.cyl(.035,.035,.82,Tt,0,-.42,0,8)),M.add(this.box(.4,.22,.22,c,0,-.86,0)),M.add(this.box(.08,.26,.26,u,.22,-.86,0)),M.add(this.glowBox(.3,.02,.23,Rt,0,-.86,0));const y=this.cyl(.07,.09,.12,Yn,-.25,-.86,0,12);y.rotation.z=Math.PI/2,M.add(y),M.add(this.glowBox(.02,.1,.1,il,-.3,-.86,0,1)),this.weaponTip.position.set(.1,-.86,0)}else if(e.weapon==="missile"){M.add(this.box(.26,.24,.46,Tt,0,-.08,.16)),M.add(this.box(.28,.05,.4,c,0,.07,.15));for(const y of[-1,1])for(const E of[-1,1]){const C=this.cyl(.045,.045,.06,Yn,.065*y,-.08+.06*E,.4,10);C.rotation.x=Math.PI/2,M.add(C),M.add(this.glowBox(.04,.04,.02,Rt,.065*y,-.08+.06*E,.43,1.4))}M.add(this.glowBox(.05,.05,.08,Rt,.15,.04,.3,1.6)),this.weaponTip.position.set(0,-.08,.45)}else{for(const[y,E]of[[M,1],[null,-1]]){const C=y??new Ct;y||(C.position.set(0,-.62,.03),w.add(C)),C.add(this.cyl(.025,.025,.14,Tt,0,-.04,0,8)),C.add(this.box(.12,.035,.07,c,0,-.1,0)),C.add(this.glowBox(.04,.36,.09,Rt,0,-.3,0,1.6));const N=new qe(new Ki(.045,.1,4),$i(Rt,1.6));N.rotation.x=Math.PI,N.position.y=-.53,C.add(this.reg(N))}this.weaponTip.position.set(0,-.55,0)}M.add(this.weaponTip),this.head.position.y=1.98,d.add(this.head),this.head.add(this.sphere(.42,fm,0,0,0,[1,.94,.96],pm));for(const y of[-1,1]){this.head.add(this.box(.17,.13,.02,Yn,.16*y,.02,.383));const E=new qe(new Ji(.066,20,16),$i(o,1.5));E.position.set(.16*y,.02,.395),E.scale.set(.85,1.25,.55),this.head.add(this.reg(E)),this.eyes.push(E),this.head.add(this.glowSphere(.02,"#ffffff",.16*y+.02,.07,.44,1));const C=this.box(.11,.022,.02,r,.16*y,.17,.415,vn);C.name=`brow${y}`,this.head.add(C)}const R=new qe(new ji(.07,.016,6,12,Math.PI),Zn("#b3543f",vn));R.rotation.z=Math.PI,R.position.set(0,-.14,.415),this.head.add(this.reg(R)),this.mouth=R;const A=new Ct;this.head.add(A);const x=new qe(new Ji(.45,20,14,0,Math.PI*2,0,Math.PI*.58),Zn(s,vn));if(x.position.y=.05,A.add(this.reg(x)),A.add(this.sphere(.43,s,0,.18,.04,[1,.55,.95],vn)),A.add(this.sphere(.2,"#ffffff",-.16,.3,.22,[1,.4,.5],{...vn,opacity:.14})),e.hairStyle==="bob"){for(const y of[-1,1])A.add(this.box(.13,.44,.34,s,.4*y,-.18,0,vn));A.add(this.box(.7,.4,.12,s,0,-.16,-.36,vn))}else if(e.hairStyle==="long"){A.add(this.box(.72,1.15,.14,s,0,-.55,-.34,vn));for(const y of[-1,1])A.add(this.box(.11,.5,.3,s,.4*y,-.2,0,vn))}else if(e.hairStyle==="twin")for(const y of[-1,1]){A.add(this.sphere(.13,s,.46*y,.08,0,[1,1,1],vn));const E=new qe(new Ga(.1,.34,4,8),Zn(s,vn));E.position.set(.5*y,-.28,0),E.rotation.z=.15*y,A.add(this.reg(E));const C=this.cyl(.07,.07,.05,Tt,.5*y,-.05,0,8);A.add(C),A.add(this.glowSphere(.02,Rt,.5*y+.06*y,-.05,.03))}else if(e.hairStyle==="ponytail"){const y=new qe(new Ga(.11,.4,4,8),Zn(s,vn));y.position.set(0,.18,-.5),y.rotation.x=.7,A.add(this.reg(y));const E=this.cyl(.08,.08,.06,Tt,0,.32,-.34,8);E.rotation.x=.7,A.add(E)}else if(e.hairStyle==="braid"){for(let y=0;y<4;y++)A.add(this.sphere(.11-y*.012,y%2?r:s,y%2?.05:-.05,-.25-y*.17,-.4,[1,1,1],vn));A.add(this.cyl(.05,.05,.05,Tt,0,-.95,-.4,8));for(const y of[-1,1])A.add(this.box(.1,.3,.26,s,.4*y,-.12,0,vn))}const S=new Ct;if(this.head.add(S),e.ear!=="antenna"){for(const y of[-1,1]){const E=this.box(.035,.24,.03,u,.09*y,.44,.3);E.rotation.z=-.55*y,E.rotation.x=-.15,S.add(E);const C=this.glowBox(.012,.2,.012,Rt,.09*y,.44,.3);C.rotation.copy(E.rotation),C.position.add(new P(0,0,.016).applyEuler(E.rotation)),S.add(C)}S.add(this.box(.14,.06,.06,Tt,0,.33,.36)),S.add(this.glowBox(.08,.025,.02,o,0,.33,.39))}if(e.ear!=="headgear")for(const y of[-1,1])S.add(this.box(.1,.2,.22,Tt,.46*y,-.08,.04)),S.add(this.box(.06,.12,.14,c,.5*y,-.08,.04)),S.add(this.glowSphere(.028,Rt,.53*y,-.06,.06));if(e.ear==="cat")for(const y of[-1,1]){const E=new qe(new Ki(.11,.26,4),Zn(s,vn));E.position.set(.27*y,.44,0),E.rotation.z=-.25*y,A.add(this.reg(E));const C=new qe(new Ki(.05,.13,4),$i(Rt,1.2));C.position.set(.27*y,.43,.05),C.rotation.z=-.25*y,A.add(this.reg(C))}else if(e.ear==="rabbit")for(const y of[-1,1]){const E=new qe(new Ga(.07,.3,4,8),Zn(s,vn));E.position.set(.2*y,.58,0),E.rotation.z=-.18*y,A.add(this.reg(E));const C=this.glowBox(.025,.22,.02,Rt,.2*y,.6,.065);C.rotation.z=-.18*y,A.add(C)}else if(e.ear==="antenna"){const y=this.cyl(.018,.018,.34,Tt,.12,.54,0,6);y.rotation.z=-.4,A.add(y),A.add(this.glowSphere(.05,o,.19,.7,0)),A.add(this.box(.12,.05,.08,Tt,.1,.38,0))}else if(e.ear==="headgear"){const y=new qe(new ji(.44,.035,8,20,Math.PI),Zn(Yn));y.position.y=.06,A.add(this.reg(y));for(const E of[-1,1]){const C=this.cyl(.13,.13,.08,Tt,.45*E,0,0,12);C.rotation.z=Math.PI/2,A.add(C);const N=new qe(new tr(.08,.08,.02,12),$i(Rt,1.4));N.rotation.z=Math.PI/2,N.position.set(.5*E,0,0),A.add(this.reg(N))}}}setExpression(e){this.expression=e,e==="smile"?this.mouth.scale.set(1.35,1.3,1):e==="serious"?this.mouth.scale.set(.6,.4,1):this.mouth.scale.set(1,1,1);for(const t of[-1,1]){const i=this.head.getObjectByName(`brow${t}`);i&&(i.rotation.z=e==="serious"?-.45*t:e==="smile"?.25*t:0)}}setFlash(e){if(this.flash!==e){this.flash=e;for(const t of this.allMats)e?(t.m.emissive.setHex(16722474),t.m.emissiveIntensity=Math.max(.85,t.ei)):(t.m.emissive.copy(t.em),t.m.emissiveIntensity=t.ei)}}setBank(e){this.bank=e}setLean(e){this.lean=e}setThruster(e){this.thrusterOn=e}setLocomotion(e){}triggerSwing(e){this.swingAt=e}setFallen(e){this.fallen=e}setCelebrate(e){this.celebrate=e,e||(this.inner.rotation.y=0)}get isFallen(){return this.fallen}update(e){const t=e/1e3,i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12,this.inner.rotation.x=-this.fallT*Math.PI*.48+this.lean*(1-this.fallT),this.inner.rotation.z=this.bank*(1-this.fallT),this.inner.position.y=-this.fallT*.4,this.fallen||(this.celebrate?(this.inner.position.y=Math.abs(Math.sin(t*7))*.22,this.inner.rotation.y=Math.sin(t*3.5)*.7):(this.inner.position.y=Math.sin(t*2.1)*.035,this.head.rotation.z=Math.sin(t*.9)*.05,this.head.rotation.x=Math.sin(t*1.3)*.03));const s=e%3400<110?.12:1,r=this.expression==="smile"?.45:s;for(const o of this.eyes)o.scale.y=1.25*r;if(this.swingAt>0){const o=(e-this.swingAt)/260;o>=1?(this.swingAt=-1,this.armR.rotation.x=-.15):this.armR.rotation.x=-.15-Math.sin(o*Math.PI)*1.9}this.thrusterT+=((this.thrusterOn?1:0)-this.thrusterT)*.28;const a=this.thrusterT>.03;for(let o=0;o<this.flames.length;o++){const l=this.flames[o];if(l.visible=a,!a)continue;const c=.8+.3*Math.sin(e*.045+o*1.7)+.15*Math.sin(e*.11+o);l.scale.set(.85+.15*this.thrusterT,Math.max(.01,this.thrusterT*c),.85+.15*this.thrusterT)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=1.4+Math.sin(t*3)*.35)}}function E_(){const n=new qe(new ss(3.6,3.6),new Wn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.76}},vertexShader:"varying vec2 point; void main(){ point = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float opacity; varying vec2 point; void main(){ gl_FragColor = vec4(0.045, 0.033, 0.04, opacity * (1.0 - smoothstep(0.12, 1.0, length(point)))); }"}));return n.rotation.x=-Math.PI/2,n}const st={haze:7300956,skyZenith:1317671,skyMid:5068132,skyHorizon:14853484,skyGlow:16749640,sunDir:new P(.99,.087,-.08).normalize(),sunColor:16758904,sunIntensity:3.6,hemiSky:10660278,hemiGround:6970702,hemiIntensity:1.25,rimColor:13624063,rimIntensity:1.6,rimElevation:.36,ashCount:320,ashSize:190,ashMaxPx:9,concrete:[11117723,9999500,11840929],concreteDark:4933956,ground:9274485},B2="varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",k2=`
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
}`,H2=`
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
}`,G2=`
varying float vFade;
void main() {
  float r = length(gl_PointCoord * 2.0 - 1.0);
  gl_FragColor = vec4(1.0, 0.62, 0.3, vFade * 0.9 * (1.0 - smoothstep(0.2, 1.0, r)));
  #include <colorspace_fragment>
}`;function V2(n){const t=document.createElement("canvas");t.width=t.height=1024;const i=t.getContext("2d");i.fillStyle="#ffffff",i.fillRect(0,0,1024,1024);for(let r=0;r<4;r++){const a=215+Math.floor(n()*34);i.fillStyle=`rgb(${a},${a},${a})`,i.fillRect(r%2*512,Math.floor(r/2)*512,512,512)}for(let r=0;r<26e3;r++){const a=1+n()*3;i.fillStyle=n()<.6?"rgba(40,36,30,0.10)":"rgba(255,250,240,0.10)",i.fillRect(n()*1024,n()*1024,a,a)}for(let r=0;r<46;r++){const a=n()*1024,o=n()*1024,l=30+n()*120,c=i.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,`rgba(35,30,26,${.1+n()*.16})`),c.addColorStop(1,"rgba(35,30,26,0)"),i.fillStyle=c,i.fillRect(a-l,o-l,l*2,l*2)}i.strokeStyle="rgba(28,24,20,0.6)";for(let r=0;r<34;r++){let a=n()*1024,o=n()*1024;const l=n()*Math.PI*2;i.beginPath(),i.moveTo(a,o);for(let c=0;c<7;c++){const u=l+(n()-.5)*1.7;a+=Math.cos(u)*(8+n()*24),o+=Math.sin(u)*(8+n()*24),i.lineTo(a,o)}i.lineWidth=1+n()*1.6,i.stroke()}i.fillStyle="rgba(22,19,16,0.72)";for(const r of[0,512])i.fillRect(r-2,0,4,1024),i.fillRect(0,r-2,1024,4);i.fillRect(1022,0,2,1024),i.fillRect(0,1022,1024,2);const s=new jh(t);return s.colorSpace=qt,s.wrapS=s.wrapT=ir,s}function W2(n){const t=document.createElement("canvas");t.width=t.height=1024;const i=t.getContext("2d");i.clearRect(0,0,1024,1024);const s=(l,c,u,h,d)=>{const p=i.createRadialGradient(l,c,0,l,c,u);p.addColorStop(0,`rgba(${h},${d})`),p.addColorStop(.6,`rgba(${h},${d*.5})`),p.addColorStop(1,`rgba(${h},0)`),i.fillStyle=p,i.fillRect(l-u,c-u,u*2,u*2)};for(let l=0;l<60;l++)s(n()*1024,n()*1024,30+n()*110,"18,15,13",.22+n()*.3);for(let l=0;l<40;l++)s(n()*1024,n()*1024,40+n()*130,"196,170,128",.1+n()*.14);for(let l=0;l<26;l++){const c=n()*1024,u=n()*1024,h=6+n()*14;s(c,u,h*2.2,"205,186,150",.25),s(c,u,h,"10,8,7",.8)}const r=1024/2,a=1024/2/1.1;i.strokeStyle="rgba(226,170,70,0.55)",i.lineWidth=5,i.setLineDash([26,14]),i.beginPath(),i.arc(r,r,a,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(230,225,210,0.28)",i.lineWidth=3,i.beginPath(),i.arc(r,r,a*.12,0,Math.PI*2),i.moveTo(r-a*.2,r),i.lineTo(r+a*.2,r),i.moveTo(r,r-a*.2),i.lineTo(r,r+a*.2),i.stroke();const o=new jh(t);return o.colorSpace=qt,o}function X2(){const n=document.createElement("canvas");n.width=8,n.height=64;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,64);return t.addColorStop(0,"rgba(0,0,0,1)"),t.addColorStop(.65,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,8,64),new jh(n)}function $2(n,e){const t=Mo(5427287),i=new sg;i.background=new ye(st.haze);const s=new Xh(st.haze,30,210);i.fog=s,i.add(new OM(st.hemiSky,st.hemiGround,st.hemiIntensity));const r=new eh(st.sunColor,st.sunIntensity);r.position.copy(st.sunDir).multiplyScalar(100),i.add(r);const a=new eh(st.rimColor,st.rimIntensity);i.add(a,a.target);const o=new qe(new Ji(700,32,16),new Wn({side:Sn,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:new ye(st.skyZenith)},uMid:{value:new ye(st.skyMid)},uHorizon:{value:new ye(st.skyHorizon)},uBelow:{value:new ye(st.haze)},uGlow:{value:new ye(st.skyGlow)},uSun:{value:st.sunDir.clone()}},vertexShader:B2,fragmentShader:k2}));o.renderOrder=-10,o.frustumCulled=!1,i.add(o);const l=V2(t),c=n*7;l.repeat.setScalar(c/24),l.anisotropy=Math.min(4,Math.max(1,e));const u=new qe(new ss(c,c),new Qu({color:st.ground,map:l}));u.rotation.x=-Math.PI/2,i.add(u);const h=n*2.2,d=new qe(new ss(h,h),new wi({map:W2(t),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));d.rotation.x=-Math.PI/2,d.position.y=.01,d.renderOrder=-5,i.add(d);const p=new Ni(1,1,1),g=new ft,_=new ft,f=new ke,m=new ye,v=[],w=(k,Y,ne,ce,$,ie,ae,Te,le)=>{_.position.set(k,Y,ne),_.rotation.set(0,0,ae),_.scale.set(ce,$,ie),_.updateMatrix(),v.push({matrix:f.multiplyMatrices(g.matrix,_.matrix).clone(),color:Te,shade:le})},M=Math.hypot(st.sunDir.x,st.sunDir.z),R=Math.atan2(-st.sunDir.x,-st.sunDir.z),A=M/st.sunDir.y,x=new ss(1,1).rotateX(-Math.PI/2).translate(0,0,.5),S=new Ha(x,new wi({color:723468,map:X2(),transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),on.length);S.renderOrder=-4;for(const[k,{x:Y,z:ne,r:ce,h:$}]of on.entries()){g.position.set(Y,0,ne),g.rotation.set(0,Math.atan2(Y,ne)+.24,0),g.updateMatrix();const ie=ce*Math.SQRT2,ae=(k%2?1:-1)*Math.min(.05,ce*.19/$),Te=st.concrete[k%st.concrete.length],le=.86+t()*.14;for(const[ot,Ce,je,Qe,We]of[[$*.67,0,ie,0,1],[$*.24,$*.66,ie*.94,-ie*.02,.93],[$*.11,$*.89,ie*.57,ie*.16,.86]]){const Ut=Ce+ot/2;w(Qe-ae*Ut,Ut,0,je,ot,ie*.98,ae,Te,le*We)}w(0,.35,0,ie*1.3,.7,ie*1.3,0,st.concreteDark,1);const Ue=Math.min(7,Math.floor($*.86/3.6));for(let ot=1;ot<=Ue;ot++){const Ce=ot*3.6;w(-ae*Ce,Ce,0,ie*1.05,.22,ie*1.03,ae,st.concreteDark,.9+t()*.3)}k%3!==0&&w(ie*.2-ae*$,$+.9,ie*.18,.12,2.4+t()*1.6,.12,ae+(t()-.5)*.3,2762532,1);for(let ot=0;ot<5;ot++){const Ce=t()*Math.PI*2,je=ie*(.75+t()*.9),Qe=.25+t()*.7;_.position.set(Math.cos(Ce)*je,Qe*.2,Math.sin(Ce)*je),_.rotation.set(t()*.6,t()*3,t()*.6),_.scale.set(Qe,Qe*.45,Qe*(.6+t())),_.updateMatrix(),v.push({matrix:f.multiplyMatrices(g.matrix,_.matrix).clone(),color:Te,shade:.6+t()*.3})}_.position.set(Y,.02,ne),_.rotation.set(0,R,0),_.scale.set(ie*1.05,1,Math.min(48,$*A)),_.updateMatrix(),S.setMatrixAt(k,_.matrix)}g.position.set(0,0,0),g.rotation.set(0,0,0),g.updateMatrix();for(let k=0;k<260;k++){const Y=t()*Math.PI*2,ne=Math.sqrt(t())*n,ce=.12+t()*.5;_.position.set(Math.cos(Y)*ne,ce*.14,Math.sin(Y)*ne),_.rotation.set(t()*.4,Y,t()*.4),_.scale.set(ce,ce*.4,ce*(.6+t())),_.updateMatrix(),v.push({matrix:_.matrix.clone(),color:st.concrete[k%st.concrete.length],shade:.55+t()*.4})}const y=new Ha(p,new Qu({color:16777215}),v.length);for(const[k,Y]of v.entries())y.setMatrixAt(k,Y.matrix),y.setColorAt(k,m.setHex(Y.color).multiplyScalar(Y.shade));y.frustumCulled=!1,S.frustumCulled=!1,i.add(S,y);const E=new ye(st.haze).multiplyScalar(.7).lerp(new ye(st.skyHorizon),.2),C=[],N=11;for(let k=0;k<N;k++){const Y=k/N*Math.PI*2+.3,ne=n*(2.3+t()*.9);g.position.set(Math.cos(Y)*ne,0,Math.sin(Y)*ne),g.rotation.set(0,-Y+Math.PI/2,0),g.updateMatrix();const ce=38+t()*70;for(const[$,ie,ae,Te,le]of[[-18,ce*.3,15,ce*.6,14],[14,ce*.5,20,ce,18],[0,ce*.56,40,7,11],[16,ce+6,4,12,4],[-30,ce*.16,9,ce*.32,9]])_.position.set($,ie,0),_.rotation.set(0,0,0),_.scale.set(ae,Te,le),_.updateMatrix(),C.push(f.multiplyMatrices(g.matrix,_.matrix).clone())}const z=new Ha(p,new wi({color:E,fog:!1}),C.length);for(const[k,Y]of C.entries())z.setMatrixAt(k,Y);z.frustumCulled=!1,i.add(z);const I=st.ashCount,X=new Float32Array(I*3);for(let k=0;k<X.length;k++)X[k]=t()*60;const H=new ln;H.setAttribute("position",new Dn(X,3));const B={uTime:{value:0},uCam:{value:new P},uSize:{value:st.ashSize},uMaxPx:{value:st.ashMaxPx}},te=new Jh(H,new Wn({uniforms:B,vertexShader:H2,fragmentShader:G2,transparent:!0,depthWrite:!1,blending:Ti}));te.frustumCulled=!1,te.renderOrder=3,i.add(te);for(const k of[u,d,S,y,z,te])k.updateMatrix(),k.matrixAutoUpdate=!1;const O=new P;return{scene:i,fog:s,update(k,Y,ne){o.position.copy(k),O.set(Y.x-k.x,0,Y.z-k.z),O.lengthSq()<1e-6&&O.set(0,0,1),O.normalize(),a.target.position.copy(Y),a.position.set(Y.x+O.x*40,Y.y+40*st.rimElevation,Y.z+O.z*40),B.uTime.value=ne,B.uCam.value.copy(k)}}}const gm={explosion:"explosion-flipbook-8x8.png",muzzle:"muzzle-flash-flipbook-8x8.png",impact:"impact-sparks-flipbook-8x8.png",smoke:"smoke-flipbook-8x8.png",thruster:"thruster-flame-flipbook-8x8.png"},sl=["explosion","muzzle","impact","smoke"],q2={explosion:8,muzzle:24,impact:32,smoke:96},Y2=[-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],K2=[0,0,1,0,1,1,0,1],_m=["iA","iB","iC"];class rl{constructor(e,t,i){Q(this,"mesh");Q(this,"data");Q(this,"attrs");Q(this,"n",0);this.capacity=e;const s=new VM;s.setAttribute("position",new Dt(Y2,3)),s.setAttribute("uv",new Dt(K2,2)),s.setIndex([0,1,2,0,2,3]),this.data=_m.map(()=>new Float32Array(e*4)),this.attrs=this.data.map((r,a)=>{const o=new io(r,4);return o.setUsage(j0),s.setAttribute(_m[a],o),o}),s.instanceCount=0,this.mesh=new qe(s,t),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=i,this.mesh.visible=!1}begin(){this.n=0}push(e,t,i,s,r,a,o,l,c,u,h,d){if(this.n>=this.capacity)return;const p=this.n++*4,[g,_,f]=this.data;g[p]=e,g[p+1]=t,g[p+2]=i,g[p+3]=s,_[p]=r,_[p+1]=a,_[p+2]=o,_[p+3]=l,f[p]=c,f[p+1]=u,f[p+2]=h,f[p+3]=d}commit(){if(this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0,this.n>0)for(const e of this.attrs)e.needsUpdate=!0}}class Vs{constructor(e,t){Q(this,"items");Q(this,"cursor",0);this.items=Array.from({length:e},t)}take(){const e=this.items.length;for(let i=0;i<e;i++){const s=this.items[(this.cursor+i)%e];if(!s.on)return this.cursor=(this.cursor+i+1)%e,s.on=!0,s}const t=this.items[this.cursor];return this.cursor=(this.cursor+1)%e,t.on=!0,t}clear(){for(const e of this.items)e.on=!1}}const sc="attribute vec4 iA; attribute vec4 iB; attribute vec4 iC;",Z2=`
${sc}
varying vec2 vUv; varying vec4 vColor; varying float vRing;
void main() {
  vec4 mv = viewMatrix * vec4(iA.xyz, 1.0);
  mv.xy += position.xy * iA.w;
  vUv = uv * 2.0 - 1.0; vColor = iB; vRing = iC.x;
  gl_Position = projectionMatrix * mv;
}`,J2=`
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
}`,j2=`
${sc}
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
}`,Q2=`
varying vec2 vUv; varying vec4 vColor; varying float vTail;
void main() {
  float across = 1.0 - abs(vUv.y);
  float core = across * across;
  float along = mix(vTail, 1.0, vUv.x) * smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
  vec3 rgb = mix(vColor.rgb, vec3(1.0), core * core * 0.6);
  gl_FragColor = vec4(rgb, vColor.a * core * along);
  #include <colorspace_fragment>
}`,eC=`
${sc}
varying vec2 vUv; varying vec4 vColor; varying vec2 vShape;
void main() {
  vec3 w = iA.xyz + vec3(position.x, 0.0, position.y) * iA.w;
  vUv = uv * 2.0 - 1.0; vColor = iB; vShape = iC.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,tC=`
varying vec2 vUv; varying vec4 vColor; varying vec2 vShape;
void main() {
  float r = length(vUv);
  float soft = max(0.02, vShape.y);
  float a = smoothstep(vShape.x - soft, vShape.x, r) * (1.0 - smoothstep(1.0 - soft, 1.0, r));
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
  #include <colorspace_fragment>
}`,T_=`
vec2 frameUv(float f) {
  float col = mod(f, 8.0);
  float row = floor(f / 8.0);
  return (vec2(col, 7.0 - row) + uv * 0.94 + 0.03) / 8.0;
}`,nC=`
${sc}
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend; varying vec4 vColor;
${T_}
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
}`,iC=`
uniform sampler2D map; uniform float uAlphaMap;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend; varying vec4 vColor;
void main() {
  vec4 t = mix(texture2D(map, vUv0), texture2D(map, vUv1), vBlend);
  gl_FragColor = vec4(t.rgb * vColor.rgb, vColor.a * mix(1.0, t.a, uAlphaMap));
  #include <colorspace_fragment>
}`,sC=`
uniform float uFrame;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend;
${T_}
void main() {
  float f = mod(uFrame, 64.0);
  float f0 = floor(f);
  vBlend = f - f0;
  vUv0 = frameUv(f0);
  vUv1 = frameUv(mod(f0 + 1.0, 64.0));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,rC=`
uniform sampler2D map; uniform vec3 uColor; uniform float uOpacity;
varying vec2 vUv0; varying vec2 vUv1; varying float vBlend;
void main() {
  vec3 t = mix(texture2D(map, vUv0).rgb, texture2D(map, vUv1).rgb, vBlend);
  gl_FragColor = vec4(t * uColor, uOpacity);
  #include <colorspace_fragment>
}`;function Ma(n,e,t,i={}){return new Wn({uniforms:i,vertexShader:n,fragmentShader:e,blending:t,transparent:!0,depthWrite:!1,side:jn})}const aC=new ss(1,1).translate(0,-.5,0),xm=24,oC=14;class lC{constructor(e,t,i,s){Q(this,"beams");Q(this,"glows");Q(this,"rings");Q(this,"sheets");Q(this,"sheetTex");Q(this,"thrusterTex");Q(this,"ready",new Set);Q(this,"debrisMesh");Q(this,"sprites",new Vs(160,()=>({on:!1,sheet:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,grav:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1,rot:0,fadeIn:!1})));Q(this,"sparkPool",new Vs(120,()=>({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,grav:0,born:0,life:1,r:1,g:1,b:1,width:.06})));Q(this,"flashes",new Vs(24,()=>({on:!1,x:0,y:0,z:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1,ring:0})));Q(this,"shocks",new Vs(12,()=>({on:!1,x:0,y:0,z:0,born:0,life:1,from:1,to:1,r:1,g:1,b:1,opacity:1})));Q(this,"streaks",new Vs(16,()=>({on:!1,hx:0,hy:0,hz:0,tx:0,ty:0,tz:0,born:0,life:1,width:1,r:1,g:1,b:1,opacity:1})));Q(this,"slashes",new Vs(4,()=>({on:!1,x:0,y:0,z:0,yaw:0,born:0,life:1,r:1,g:1,b:1})));Q(this,"debrisPool",new Vs(xm,()=>({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,sx:0,sy:0,sz:0,scale:1,born:0,life:1})));Q(this,"rand",Mo(16429541));Q(this,"col",new ye);Q(this,"dummy",new ft);this.clock=s;const r=new xg,a=o=>{const l=r.load(`${i}fx/${o}`,c=>{t.initTexture(c),this.ready.add(c)});return l.colorSpace=qt,l.generateMipmaps=!0,l.minFilter=ui,l.magFilter=an,l};this.sheetTex=sl.map(o=>a(gm[o])),this.thrusterTex=a(gm.thruster),this.rings=new rl(24,Ma(eC,tC,Ti),1),this.sheets=sl.map((o,l)=>new rl(q2[o],Ma(nC,iC,o==="smoke"?Fr:Ti,{map:{value:this.sheetTex[l]},uAlphaMap:{value:o==="smoke"?1:0}}),o==="smoke"?2:4)),this.beams=new rl(160,Ma(j2,Q2,Ti),5),this.glows=new rl(96,Ma(Z2,J2,Ti),6),this.debrisMesh=new Ha(new Ni(.3,.16,.42),new Qu({color:2763566}),xm),this.debrisMesh.count=0,this.debrisMesh.frustumCulled=!1,this.debrisMesh.instanceMatrix.setUsage(j0),e.add(this.rings.mesh,...this.sheets.map(o=>o.mesh),this.beams.mesh,this.glows.mesh,this.debrisMesh)}rgb(e){return this.col.setHex(e)}begin(){this.beams.begin(),this.glows.begin(),this.rings.begin();for(const e of this.sheets)e.begin()}commit(){this.beams.commit(),this.glows.commit(),this.rings.commit();for(const e of this.sheets)e.commit()}reset(){this.sprites.clear(),this.sparkPool.clear(),this.flashes.clear(),this.shocks.clear(),this.streaks.clear(),this.slashes.clear(),this.debrisPool.clear(),this.debrisMesh.count=0}sheetReady(e){return this.ready.has(this.sheetTex[sl.indexOf(e)])}beam(e,t,i,s,r,a,o,l,c,u=0){const h=this.rgb(l);this.beams.push(e,t,i,o,s,r,a,u,h.r,h.g,h.b,c)}glow(e,t,i,s,r,a,o=0){const l=this.rgb(r);this.glows.push(e,t,i,s,l.r,l.g,l.b,a,o,0,0,0)}groundRing(e,t,i,s,r,a,o=.08,l=.04){const c=this.rgb(s);this.rings.push(e,l,t,i,c.r,c.g,c.b,r,a,o,0,0)}sparks(e,t,i,s,r,a){const o=this.rgb(t),{r:l,g:c,b:u}=o,h=this.clock();for(let d=0;d<i;d++){const p=this.sparkPool.take(),g=this.rand()*Math.PI*2,_=this.rand()*2-.6,f=Math.sqrt(Math.max(0,1-Math.min(1,_*_))),m=s*(.45+this.rand()*.9);p.x=e.x,p.y=e.y,p.z=e.z,p.vx=Math.cos(g)*f*m,p.vy=Math.min(1,_)*m,p.vz=Math.sin(g)*f*m,p.grav=a,p.born=h,p.life=r*(.6+this.rand()*.7),p.r=l,p.g=c,p.b=u,p.width=.05+this.rand()*.05}}puffs(e,t,i,s,r,a,o=.9,l=.5){for(let c=0;c<i;c++){const u=this.rand()*Math.PI*2,h=s*(.3+this.rand()*.8);this.sprite("smoke",e.x,e.y,e.z,Math.cos(u)*h,a*(.6+this.rand()*.8),Math.sin(u)*h,r*(.7+this.rand()*.6),o*.45,o*(1+this.rand()*.6),t,l,this.rand()*Math.PI*2,!0)}}puffJet(e,t,i,s,r,a,o){if(Math.hypot(t,i)<1e-6)return;const c=Math.atan2(i,t);for(let u=0;u<s;u++){const h=c+(this.rand()-.5)*.9,d=r*(.5+this.rand()*.7);this.sprite("smoke",e.x+(this.rand()-.5)*.4,e.y,e.z+(this.rand()-.5)*.4,Math.cos(h)*d,.3+this.rand()*.5,Math.sin(h)*d,a*(.7+this.rand()*.6),.35,.9+this.rand()*.5,o,.42,this.rand()*Math.PI*2,!0)}}flipbook(e,t,i,s,r,a,o,l=1,c=0){return this.sheetReady(e)?(this.sprite(e,t.x,t.y,t.z,0,c,0,i,s,r,a,l,o??this.rand()*Math.PI*2,e==="smoke"),!0):!1}sprite(e,t,i,s,r,a,o,l,c,u,h,d,p,g){const _=this.rgb(h),f=this.sprites.take();f.sheet=sl.indexOf(e),f.x=t,f.y=i,f.z=s,f.vx=r,f.vy=a,f.vz=o,f.grav=0,f.born=this.clock(),f.life=l,f.from=c,f.to=u,f.r=_.r,f.g=_.g,f.b=_.b,f.opacity=d,f.rot=p,f.fadeIn=g}flash(e,t,i,s,r,a,o=0){const l=this.rgb(r),c=this.flashes.take();c.x=e.x,c.y=e.y,c.z=e.z,c.born=this.clock(),c.life=t,c.from=i,c.to=s,c.r=l.r,c.g=l.g,c.b=l.b,c.opacity=a,c.ring=o}shock(e,t,i,s,r,a,o,l=.05){const c=this.rgb(a),u=this.shocks.take();u.x=e,u.y=l,u.z=t,u.born=this.clock(),u.life=i,u.from=s,u.to=r,u.r=c.r,u.g=c.g,u.b=c.b,u.opacity=o}streak(e,t,i,s,r,a){const o=this.rgb(s),l=this.streaks.take();l.hx=e.x,l.hy=e.y,l.hz=e.z,l.tx=t.x,l.ty=t.y,l.tz=t.z,l.born=this.clock(),l.life=r,l.width=i,l.r=o.r,l.g=o.g,l.b=o.b,l.opacity=a}slash(e,t,i,s){const r=this.rgb(i),a=this.slashes.take();a.x=e.x,a.y=e.y,a.z=e.z,a.yaw=t,a.born=this.clock(),a.life=s,a.r=r.r,a.g=r.g,a.b=r.b}debris(e,t,i,s,r){const a=this.clock();for(let o=0;o<t;o++){const l=this.debrisPool.take(),c=this.rand()*Math.PI*2,u=4+this.rand()*7;l.x=e.x,l.y=e.y,l.z=e.z,l.vx=Math.cos(c)*u+i,l.vy=2+this.rand()*7+s,l.vz=Math.sin(c)*u+r,l.rx=this.rand()*6,l.ry=this.rand()*6,l.rz=this.rand()*6,l.sx=(this.rand()-.5)*18,l.sy=(this.rand()-.5)*18,l.sz=(this.rand()-.5)*18,l.scale=.7+this.rand()*1.5,l.born=a,l.life=2600*(.8+this.rand()*.4)}}update(e){const t=this.clock();for(const s of this.sprites.items){if(!s.on)continue;const r=t-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.vy-=s.grav*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.y<.06&&(s.y=.06);const a=r/s.life,o=1-(1-a)*(1-a);let l=s.opacity*(a<.7?1:(1-a)/.3);s.fadeIn&&(l*=Math.min(1,a*8)),this.sheets[s.sheet].push(s.x,s.y,s.z,s.from+(s.to-s.from)*o,s.r,s.g,s.b,l,a*63,s.rot,0,0)}for(const s of this.sparkPool.items){if(!s.on)continue;const r=t-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.vy-=s.grav*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.y<.04&&(s.y=.04,s.vy=Math.abs(s.vy)*.35,s.vx*=.6,s.vz*=.6);const a=1-r/s.life,o=.045;this.beams.push(s.x,s.y,s.z,s.width,s.x-s.vx*o,s.y-s.vy*o,s.z-s.vz*o,0,s.r,s.g,s.b,a)}for(const s of this.flashes.items){if(!s.on)continue;const r=(t-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=1-(1-r)*(1-r);this.glows.push(s.x,s.y,s.z,s.from+(s.to-s.from)*a,s.r,s.g,s.b,s.opacity*(1-r),s.ring,0,0,0)}for(const s of this.shocks.items){if(!s.on)continue;const r=(t-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=1-(1-r)*(1-r);this.rings.push(s.x,s.y,s.z,s.from+(s.to-s.from)*a,s.r,s.g,s.b,s.opacity*(1-r),.78,.12,0,0)}for(const s of this.streaks.items){if(!s.on)continue;const r=(t-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}this.beams.push(s.hx,s.hy,s.hz,s.width,s.tx,s.ty,s.tz,0,s.r,s.g,s.b,s.opacity*(1-r))}for(const s of this.slashes.items){if(!s.on)continue;const r=(t-s.born)/s.life;if(r>=1||r<0){s.on=!1;continue}const a=7,o=1.05,l=-1.25+r*1.6;let c=0,u=0,h=0;for(let d=0;d<=a;d++){const p=s.yaw+l+d/a*1.9-.95,g=d/a*2-1,_=s.x+Math.sin(p)*o,f=s.y+g*.45,m=s.z+Math.cos(p)*o;d>0&&this.beams.push(_,f,m,.22*(1-Math.abs(g)*.6),c,u,h,1,s.r,s.g,s.b,.95*(1-r)),c=_,u=f,h=m}}let i=0;for(const s of this.debrisPool.items){if(!s.on)continue;const r=t-s.born;if(r>=s.life||r<0){s.on=!1;continue}s.y>.08&&(s.vy-=oC*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rx+=s.sx*e,s.ry+=s.sy*e,s.rz+=s.sz*e,s.y<=.08&&(s.y=.08));const a=Math.min(1,(s.life-r)/400);this.dummy.position.set(s.x,s.y,s.z),this.dummy.rotation.set(s.rx,s.ry,s.rz),this.dummy.scale.setScalar(s.scale*a),this.dummy.updateMatrix(),this.debrisMesh.setMatrixAt(i++,this.dummy.matrix)}this.debrisMesh.count=i,i>0&&(this.debrisMesh.instanceMatrix.needsUpdate=!0)}makeFlame(e){const t=new ye(e),i=[{value:0},{value:0}],s=i.map(a=>Ma(sC,rC,Ti,{map:{value:this.thrusterTex},uFrame:a,uColor:{value:t},uOpacity:{value:.62}})),r=new Ct;return[-.17,.17].forEach((a,o)=>{for(const l of[0,Math.PI/2]){const c=new qe(aC,s[o]);c.position.set(a,1.15,-.32),c.rotation.set(.3,l,0),c.renderOrder=4,r.add(c)}}),r.visible=!1,{group:r,color:t,setFrame:a=>{i[0].value=a,i[1].value=a+32},dispose:()=>{for(const a of s)a.dispose()}}}}function vm(n,e){if(e===dv)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ju||e===q0){let t=n.getIndex();if(t===null){const r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Ju)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function A_(n){const e=new Map,t=new Map,i=n.clone();return w_(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function w_(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)w_(n.children[i],e.children[i],t)}class cC extends la{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pC(t)}),this.register(function(t){return new mC(t)}),this.register(function(t){return new gC(t)}),this.register(function(t){return new TC(t)}),this.register(function(t){return new AC(t)}),this.register(function(t){return new wC(t)}),this.register(function(t){return new xC(t)}),this.register(function(t){return new vC(t)}),this.register(function(t){return new MC(t)}),this.register(function(t){return new yC(t)}),this.register(function(t){return new fC(t)}),this.register(function(t){return new SC(t)}),this.register(function(t){return new _C(t)}),this.register(function(t){return new EC(t)}),this.register(function(t){return new bC(t)}),this.register(function(t){return new hC(t)}),this.register(function(t){return new Mm(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mm(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new RC(t)})}load(e,t,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Va.extractUrlBase(e);a=Va.resolveURL(c,this.path)}else a=Va.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _g(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===R_){try{a[Ze.KHR_BINARY_GLTF]=new CC(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new GC(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ze.KHR_MATERIALS_UNLIT:a[h]=new dC;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[h]=new LC(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[h]=new PC;break;case Ze.KHR_MESH_QUANTIZATION:a[h]=new IC;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function uC(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Bt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class hC{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new ye(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Vn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new eh(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new HM(u),c.distance=h;break;case"spot":c=new BM(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class dC{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return wi}extendParams(e,t,i){const s=[];e.color=new ye(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(s)}}class fC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class pC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(r,r)}return Promise.all(s)}}class mC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class gC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class _C{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class xC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,qt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class vC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class MC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}}class yC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class SC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(r[0],r[1],r[2],Vn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,qt)),Promise.all(s)}}class bC{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class EC{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){const i=Bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class TC{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class AC{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class wC{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class Mm{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class RC{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const g of h){const _=new ke,f=new P,m=new Mn,v=new P(1,1,1),w=new Ha(g.geometry,g.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),w.setMatrixAt(R,_.compose(f,m,v));let M=null;for(const R in l)if(R==="_COLOR_0"){const A=l[R];w.instanceColor=new io(A.array,A.itemSize,A.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(M===null){const x=w.geometry;M=new ln,M.name=x.name;for(const S in x.attributes)M.setAttribute(S,x.attributes[S]);for(const S in x.morphAttributes)M.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const S of x.groups)M.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),w.geometry=M}const A=l[R];M.setAttribute(R,new io(A.array,A.itemSize,A.normalized))}ft.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),p.push(w)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const R_="glTF",ya=12,ym={JSON:1313821514,BIN:5130562};class CC{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ya),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==R_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ya,r=new DataView(e,ya);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===ym.JSON){const c=new Uint8Array(e,ya+a,o);this.content=i.decode(c)}else if(l===ym.BIN){const c=ya+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class LC{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=fh[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=fh[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[e.attributes[u]],p=Hr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const g in p.attributes){const _=p.attributes[g],f=l[g];f!==void 0&&(_.normalized=f)}h(p)},o,c,Vn,d)})})}}class PC{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class IC{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class C_ extends ra{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(i-t)/u,d=h*h,p=d*h,g=e*c,_=g-c,f=-2*p+3*d,m=p-d,v=1-f,w=m-d+h;for(let M=0;M!==o;M++){const R=a[_+M+o],A=a[_+M+l]*u,x=a[g+M+o],S=a[g+M]*u;r[M]=v*R+w*A+f*x+m*S}return r}}const DC=new Mn;class NC extends C_{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return DC.fromArray(r).normalize().toArray(r),r}}const Jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sm={9728:Zt,9729:an,9984:k0,9985:ml,9986:Aa,9987:ui},bm={33071:Ai,33648:Cl,10497:ir},Yc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},UC={CUBICSPLINE:void 0,LINEAR:eo,STEP:Qa},Kc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function FC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ls})),n.DefaultMaterial}function Ws(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function OC(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function zC(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function BC(n){let e;const t=n.extensions&&n.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zc(t.attributes):e=n.indices+":"+Zc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Zc(n.targets[i]);return e}function Zc(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ph(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const HC=new ke;class GC{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uC,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new xg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new WM(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _g(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ws(r,o,s),bi(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(Va.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Yc[s.type],o=Hr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Dn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Yc[s.type],c=Hr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,f;if(p&&p!==h){const m=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let w=t.cache.get(v);w||(_=new c(o,m*p,s.count*p/u),w=new iM(_,p/u),t.cache.add(v,w)),f=new $h(w,l,d%p/u,g)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),f=new Dn(_,l,g);if(s.sparse!==void 0){const m=Yc.SCALAR,v=Hr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new v(a[1],w,s.sparse.count*m),A=new c(a[2],M,s.sparse.count*l);o!==null&&(f=new Dn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let x=0,S=R.length;x<S;x++){const y=R[x];if(f.setX(y,A[x*l]),l>=2&&f.setY(y,A[x*l+1]),l>=3&&f.setZ(y,A[x*l+2]),l>=4&&f.setW(y,A[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Sm[d.magFilter]||an,u.minFilter=Sm[d.minFilter]||ui,u.wrapS=bm[d.wrapS]||ir,u.wrapT=bm[d.wrapT]||ir,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Zt&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){t.parse(d,p,g)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,g){let _=p;t.isImageBitmapLoader===!0&&(_=function(f){const m=new jt(f);m.needsUpdate=!0,p(m)}),t.load(Va.resolveURL(d,r.path),_,void 0,g)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),bi(d,a),d.userData.mimeType=a.mimeType||kC(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new ug,pi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new cg,pi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Is}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){const h=s[Ze.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Vn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,qt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=jn);const u=r.alphaMode||Kc.OPAQUE;if(u===Kc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Kc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wi&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==wi&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wi){const h=r.emissiveFactor;o.emissive=new ye().setRGB(h[0],h[1],h[2],Vn)}return r.emissiveTexture!==void 0&&a!==wi&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,qt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ws(s,h,r),h})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Em(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=BC(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Em(new ln,c,t),c.mode===Jn.TRIANGLE_STRIP?d=d.then(p=>vm(p,q0)):c.mode===Jn.TRIANGLE_FAN&&(d=d.then(p=>vm(p,Ju))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?FC(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){const _=u[p],f=a[p];let m;const v=c[p];if(f.mode===Jn.TRIANGLES||f.mode===Jn.TRIANGLE_STRIP||f.mode===Jn.TRIANGLE_FAN||f.mode===void 0){const w=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&M?new og(_,v):new qe(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===Jn.LINES)m=new dM(_,v);else if(f.mode===Jn.LINE_STRIP)m=new Zh(_,v);else if(f.mode===Jn.LINE_LOOP)m=new fM(_,v);else if(f.mode===Jn.POINTS)m=new Jh(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&zC(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),bi(m,r),f.extensions&&Ws(s,m,f),t.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Ws(s,h[0],r),h[0];const d=new Ct;r.extensions&&Ws(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pn(Rn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ed(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bi(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Yh(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],g=s.samplers[p.sampler],_=p.target,f=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],g=h[2],_=h[3],f=h[4],m=[];for(let w=0,M=d.length;w<M;w++){const R=d[w],A=p[w],x=g[w],S=_[w],y=f[w];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const E=i._createAnimationTracks(R,A,x,S,y);if(E)for(let C=0;C<E.length;C++)m.push(E[C])}const v=new LM(r,void 0,m);return bi(v,s),v})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,HC)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,g=h[0];u.pivot=new P().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new lg:c.length>1?u=new Ct:c.length===1?u=c[0]:u=new ft,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),bi(u,r),r.extensions&&Ws(i,u,r),r.matrix!==void 0){const h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new Ct;i.name&&(r.name=s.createUniqueName(i.name)),bi(r,i),i.extensions&&Ws(t,r,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(A_(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof pi||d instanceof jt)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}ms[r.path]===ms.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ms[r.path]){case ms.weights:u=ro;break;case ms.rotation:u=ao;break;case ms.translation:case ms.scale:u=Ol;break;default:switch(i.itemSize){case 1:u=ro;break;case 2:case 3:default:u=Ol;break}break}const h=s.interpolation!==void 0?UC[s.interpolation]:eo,d=this._getArrayFromAccessor(i);for(let p=0,g=l.length;p<g;p++){const _=new u(l[p]+"."+ms[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=ph(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof ao?NC:C_;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function VC(n,e,t){const i=e.attributes,s=new gi;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){const u=ph(Hr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const _=ph(Hr[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const a=new _i;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Em(n,e,t){const i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=fh[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return et.workingColorSpace!==Vn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),bi(n,e),VC(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?OC(n,e.targets,t):n})}const Bn=(n,e)=>Math.max(-e,Math.min(e,n)),Td=(n,e,t)=>Math.max(e,Math.min(t,n)),Ad=n=>{const e=Td(n,0,1);return e*e*(3-2*e)};function zt(n,e,t,i){return i<=0?n:e+(n-e)*Math.exp(-t*i)}function $s(n,e,t,i){if(i<=0)return;const s=Math.max(1,Math.ceil(i*120)),r=i/s;for(let a=0;a<s;a++)n.v+=(-e*e*n.x-2*t*e*n.v)*r,n.x+=n.v*r;Math.abs(n.x)<1e-5&&Math.abs(n.v)<1e-4&&(n.x=0,n.v=0)}function kn(n,e){n.v+=e}function wd(n){const e=Math.hypot(n.x,n.z);return e<1e-9&&Math.abs(n.y)<1e-9?{yaw:0,elev:0}:{yaw:Math.atan2(n.x,n.z),elev:Math.atan2(n.y,e)}}function Rd(n,e){const t=Math.cos(e);return{x:Math.sin(n)*t,y:Math.sin(e),z:Math.cos(n)*t}}const WC=-1.5,XC=.6,$C=1.1;function qC(n){const e=wd(n);return Rd(Td(e.yaw,WC,XC),Bn(e.elev,$C))}function Tm(n){const e=Ad(n),t=-1.35+(.85+1.35)*e,i=.75+(-.4-.75)*e;return Rd(t,i)}function YC(n){return n<=0||n>=1?0:n<.7?1:1-Ad((n-.7)/.3)}function KC(n){return Td((n-3)/10,0,1)}const ZC=.35;function JC(n){return Ad(n/ZC)}const jC=3.2,QC=-2.6,qs=(n,e,t)=>Math.max(e,Math.min(t,n)),Ca=n=>qs(n,0,1),Jc=n=>{const e=Ca(n);return e*e*(3-2*e)},re={armRU:0,armRF:3,armLU:6,armLF:9,legRT:12,legRS:15,legLT:18,legLS:21,weapon:24,spinePitch:27,spineYaw:28,spineRoll:29,headPitch:30,headYaw:31,headRoll:32,bodyPitch:33,bodyRoll:34,bodyYaw:35,bodyZ:36},ea=37,Ts=[0,-1,0],Am=[0,0,0];function kt(n){var r,a,o,l,c,u;const e=new Float32Array(ea),t=(h,d)=>{const p=Math.hypot(d[0],d[1],d[2])||1;e[h]=d[0]/p,e[h+1]=d[1]/p,e[h+2]=d[2]/p};t(re.armRU,n.armR[0]),t(re.armRF,n.armR[1]),t(re.armLU,n.armL[0]),t(re.armLF,n.armL[1]),t(re.legRT,((r=n.legR)==null?void 0:r[0])??Ts),t(re.legRS,((a=n.legR)==null?void 0:a[1])??Ts),t(re.legLT,((o=n.legL)==null?void 0:o[0])??Ts),t(re.legLS,((l=n.legL)==null?void 0:l[1])??Ts),t(re.weapon,n.weapon);const i=n.spine??Am;e[re.spinePitch]=i[0],e[re.spineYaw]=i[1],e[re.spineRoll]=i[2],e[re.headPitch]=((c=n.head)==null?void 0:c[0])??0,e[re.headYaw]=((u=n.head)==null?void 0:u[1])??0;const s=n.body??Am;return e[re.bodyPitch]=s[0],e[re.bodyRoll]=s[1],e[re.bodyYaw]=s[2],e}function ho(n,e,t,i,s){if(t<=0)return;const r=Math.min(1,t);for(let a=i;a<s;a++)n[a]+=(e[a]-n[a])*r}const gs=(n,e,t)=>ho(n,e,t,0,ea),oi=(n,e,t)=>{ho(n,e,t,0,re.legRT),ho(n,e,t,re.weapon,ea)},eL=(n,e,t)=>ho(n,e,t,0,re.legRT),tL=(n,e,t)=>ho(n,e,t,re.legRT,re.weapon);function _s(n,e,t,i,s){n[e]+=t,n[e+1]+=i,n[e+2]+=s}const mh=kt({armR:[[-.32,-.9,-.12],[-.12,-.62,.74]],armL:[[.36,-.9,.02],[.2,-.8,.52]],legR:[[-.2,-.96,-.06],[-.04,-.97,-.22]],legL:[[.18,-.92,.3],[.03,-.99,-.1]],weapon:[.05,-.22,1],spine:[.06,-.14,0],body:[0,0,-.18]}),nL=kt({armR:[[-.4,-.8,-.2],[-.05,-.35,.93]],armL:[[.48,-.8,.15],[.05,-.45,.89]],legR:[[-.45,-.35,.55],[-.02,-.8,-.75]],legL:[[.42,-.3,.7],[0,-.9,-.42]],weapon:[0,-.1,1],spine:[.38,-.2,0],body:[.1,0,-.2]}),iL=kt({armR:[[-.42,-.85,-.15],[-.2,-.6,.75]],armL:[[.5,-.82,-.1],[.38,-.8,.45]],legR:[[-.16,-.9,.4],[-.06,-.78,-.62]],legL:[[.14,-.97,.12],[.05,-.9,-.42]],weapon:[0,-.2,1],spine:[.05,-.08,0]}),sL=kt({armR:[[-.3,-.9,-.3],[-.22,-.9,.25]],armL:[[.34,-.88,-.32],[.26,-.92,.18]],legR:[[-.08,-.99,-.08],[-.04,-.97,-.22]],legL:[[.08,-.995,.05],[.04,-.98,-.18]],weapon:[0,-.5,.85],spine:[-.18,0,0],head:[-.1,0]}),rL=kt({armR:[[-.8,-.45,.1],[-.55,-.35,.75]],armL:[[.85,-.35,.05],[.7,-.05,.55]],legR:[[-.4,-.72,.5],[-.1,-.92,-.36]],legL:[[.38,-.8,.42],[.08,-.95,-.28]],weapon:[0,-.15,1],spine:[.2,0,0],head:[.15,0]}),aL=kt({armR:[Ts,Ts],armL:[Ts,Ts],weapon:[0,0,1],legR:[[-.22,-.55,.8],[-.06,-.8,-.6]],legL:[[.2,-.7,.7],[.05,-.85,-.52]]}),oL=kt({armR:[[-.1,-.1,1],[-.1,-.1,1]],armL:[[-.05,-.5,.86],[-.62,.05,.78]],weapon:[0,0,1],spine:[.22,-.42,0],body:[.06,0,-.25]}),lL=kt({armR:[[-.35,.45,.8],[-.35,.45,.8]],armL:[[.8,-.35,-.45],[.85,-.5,-.1]],weapon:[0,.35,1],spine:[-.28,.3,-.15],head:[.1,0],body:[-.04,0,.15]}),cL=kt({armR:[[-.71,.68,.16],[-.25,.75,-.6]],armL:[[.25,-.35,.9],[-.15,-.1,.98]],weapon:[-.2,.7,-.7],spine:[.3,-.6,0],body:[.1,0,-.3]}),uL=kt({armR:[[-.3,-.4,.86],[.5,.72,.48]],armL:[[.3,-.4,.86],[-.5,.72,.48]],weapon:[.6,.75,.3],spine:[.32,0,0],head:[.28,0],body:[.06,0,0]}),hL=kt({armR:[[-.35,-.75,.1],[-.05,.55,.83]],armL:[[.3,-.8,.3],[-.3,-.2,.93]],weapon:[0,.85,.5],spine:[.3,.25,0],body:[.08,0,.1]}),dL=kt({armR:[[-.25,-.45,.86],[-.1,-.2,.97]],armL:[[.45,-.75,-.48],[.4,-.6,-.69]],weapon:[0,-.12,1],spine:[.42,-.1,0],body:[.16,0,-.1]}),fL=kt({armR:[[-.4,-.8,.25],[-.1,.1,.99]],armL:[[.85,-.45,.1],[.8,-.3,.5]],weapon:[0,.25,.97],spine:[-.22,.12,0],body:[-.1,0,.12]}),pL=kt({armR:[[-.7,-.6,.38],[-.4,-.35,.85]],armL:[[.78,-.55,.3],[.6,-.5,.62]],weapon:[0,-.15,1],spine:[.2,0,0],body:[.06,0,0]}),mL=kt({armR:[[-.35,-.7,.6],[-.1,-.55,.83]],armL:[[.7,-.6,.3],[.55,-.75,.35]],legR:[[-.18,-.95,-.25],[-.08,-.8,-.6]],legL:[[.25,-.55,.8],[.08,-.85,-.52]],weapon:[0,-.45,.89],spine:[.3,0,0],body:[.12,0,0]}),gL=kt({armR:[[-.5,-.7,-.35],[-.45,-.55,.55]],armL:[[.25,-.8,.55],[.1,-.97,.2]],weapon:[-.2,-.3,.93],spine:[.55,.15,0],head:[.35,0],body:[.14,0,0]}),_L=kt({armR:[[-.75,.45,-.2],[-.55,.8,.1]],armL:[[.8,.35,-.25],[.6,.75,.15]],legR:[[-.3,-.85,.4],[-.15,-.7,-.7]],legL:[[.35,-.9,.15],[.2,-.8,-.55]],weapon:[-.2,.6,.5],spine:[.5,.1,.1],head:[.7,0]}),xL=kt({armR:[[-.3,-.92,.22],[-.18,-.9,.4]],armL:[[.3,-.92,.25],[.15,-.85,.5]],weapon:[0,-.95,.3],spine:[.75,0,.06],head:[.6,0],body:[.1,0,0]}),wm=kt({armR:[[-.85,.4,-.3],[-.9,.1,.4]],armL:[[.8,.55,.2],[.6,.3,-.7]],legR:[[-.5,-.7,.5],[-.4,-.6,-.7]],legL:[[.45,-.85,-.3],[.5,-.5,-.7]],weapon:[-.5,.5,.7],spine:[-.25,.3,.2],head:[-.3,.3]}),vL=kt({armR:[[-.35,-.88,.05],[-.12,.85,.5]],armL:[[.34,-.93,-.05],[.25,-.95,.15]],weapon:[0,1,.12],spine:[-.05,-.1,0],head:[.12,0],body:[0,0,-.12]}),ML=kt({armR:[[-.5,-.8,-.15],[-.65,-.72,-.1]],armL:[[.34,-.93,-.05],[.25,-.95,.15]],weapon:[-.55,-.75,.35],spine:[-.05,-.1,0],head:[.12,0],body:[0,0,-.12]}),yL=kt({armR:[[-.25,-.95,.15],[-.15,-.97,.2]],armL:[[.25,-.95,.15],[.15,-.97,.2]],legR:[[-.25,-.45,.85],[-.05,-.15,-.98]],legL:[[.3,-.5,.8],[.1,-.35,-.93]],weapon:[0,-.9,.4],spine:[.85,.15,.2],head:[.7,0],body:[.15,0,0]}),SL=kt({armR:[[-.75,.45,.35],[-.5,.8,.3]],armL:[[.6,-.5,.6],[.3,-.8,.5]],legR:[[-.2,-.9,.3],[-.1,-.75,-.65]],legL:[[.25,-.97,0],[.15,-.85,-.5]],weapon:[-.4,.8,.4],spine:[.25,.3,.15],head:[.2,.5],body:[1.38,.3,.2]}),Rm=7,Cm=.45,Lm=12,bL=30,Pm=30,Im=.3,EL=.85,xs=.45,TL=.38,AL=.18,wL=.4,RL=9,CL=12,LL=.55,PL=2.5,IL=7,DL=[1,1.35,1.8],Dm=[0,.55,1],kl=8,NL=5,UL=22,FL=.35,OL=7,zL=14,BL=.4,kL=5,HL=10,GL=.24,VL=13,WL=.3,XL=6,$L=9,jc={beam:.45,missile:.5,melee:.6},Qc=.22,Nm=.6,qL=.38,YL=.38,KL=.7,Um=.12,ZL=.62,Fm=.65,JL=1.2,al=.8,jL=.24,QL=.32;function e3(){return{vx:0,vy:0,vz:0,ax:0,az:0,altitude:0,thrust:0,dashing:!1,weapon:"beam",windup:-1,aiming:!1,look:null,guarding:!1,overheated:!1,tumbling:!1,cover:0,stance:"none",stanceSide:0,impactTier:0,impactRemaining:0,fallen:!1,victory:!1}}const qi=()=>({x:0,v:0});function t3(){const n=new Float32Array(ea);return n.set(mh),{pose:n,aimW:0,aimLoft:0,armKick:0,groundW:1,sprawl:0,crouch:0,airPose:new Float32Array(ea),dragX:qi(),dragZ:qi(),dragY:qi(),crouchS:qi(),tuckS:qi(),kickS:qi(),armKickS:qi(),wobbleS:qi(),joltS:qi(),wBeam:0,wMissile:0,wMelee:0,charge:0,wGuard:0,wCover:0,wWait:0,wHeat:0,wFlail:0,wVictory:0,wStrong:0,wHeavy:0,wPress:0,wKite:0,wOrbit:0,wHigh:0,orbitSide:0,thrust:0,lookYaw:0,lookElev:0,phase:0,fallT:-1,swingT:-1,prevDash:!1,prevAir:!1,prevTier:0}}function n3(n,e){const t=Math.max(0,e);kn(n.armKickS,OL*t),kn(n.kickS,kL*t)}function i3(n,e,t){kn(n.crouchS,(PL+IL*KC(e))*DL[t]),t===2&&kn(n.wobbleS,jC)}function s3(n,e){kn(n.joltS,XL*Math.max(0,e))}function r3(n,e,t){const i=Math.hypot(e,t);i<1e-9||(n.dragX.x=Bn(n.dragX.x-e/i*.9,1.3),n.dragZ.x=Bn(n.dragZ.x-t/i*.9,1.3),kn(n.tuckS,kl),kn(n.crouchS,kl*.6))}function a3(n){n.swingT=0}function eu(n,e,t,i,s){n.x-=e,$s(n,t,i,s),n.x+=e}function o3(n,e,t){const i=n.pose;n.phase+=t;const s=Jc((e.altitude-.05)/.9),r=1-s,a=e.fallen||e.tumbling||e.overheated;e.dashing&&!n.prevDash?(kn(n.crouchS,kl*r),kn(n.tuckS,kl*s)):!e.dashing&&n.prevDash&&kn(n.crouchS,NL*r),n.prevDash=e.dashing,!n.prevAir&&s>.5?(n.prevAir=!0,kn(n.crouchS,-5)):n.prevAir&&s<.1&&(n.prevAir=!1),n.prevTier===2&&e.impactTier!==2&&!e.fallen&&kn(n.wobbleS,QC),n.prevTier=e.impactTier;const o=Lm+(bL-Lm)*s;let l=-(e.vx/o)*.8-e.ax/Pm*.5,c=-(e.vz/o)*.8-e.az/Pm*.5;const u=Math.hypot(l,c);u>1&&(l/=u,c/=u),eu(n.dragX,l,Rm,Cm,t),eu(n.dragZ,c,Rm,Cm,t),eu(n.dragY,qs(-e.vy/RL,-1,1),8,.6,t);const h=Bn(n.dragX.x,1.3),d=Bn(n.dragZ.x,1.3),p=Math.min(1,Math.hypot(h,d));$s(n.crouchS,CL,LL,t),$s(n.tuckS,10,.6,t),$s(n.kickS,zL,BL,t),$s(n.armKickS,UL,FL,t),$s(n.wobbleS,HL,GL,t),$s(n.joltS,VL,WL,t);const g=n.kickS.x,_=n.joltS.x,f=e.fallen?0:qs(n.wobbleS.x,-.35,.45),m=e.aiming&&!a,v=e.windup>=0?1:Nm;n.wBeam=zt(n.wBeam,m&&e.weapon==="beam"?v:0,12,t),n.wMissile=zt(n.wMissile,m&&e.weapon==="missile"?v:0,12,t),n.wMelee=zt(n.wMelee,m&&e.weapon==="melee"?v:0,12,t),n.charge=zt(n.charge,m&&e.windup>=0?Ca(e.windup):0,10,t),n.aimW=zt(n.aimW,m&&e.weapon!=="melee"?1:0,14,t),n.wGuard=zt(n.wGuard,e.guarding&&!a?1:0,14,t),n.wCover=zt(n.wCover,e.cover===1&&!a?1:0,6,t),n.wWait=zt(n.wWait,e.cover===2&&!a?1:0,6,t),n.wHeat=zt(n.wHeat,e.overheated&&!e.fallen?1:0,6,t),n.wFlail=zt(n.wFlail,e.tumbling&&!e.fallen?1:0,10,t),n.wVictory=zt(n.wVictory,e.victory&&!e.fallen?1:0,3,t);const w=e.impactTier>0&&!a?JC(e.impactRemaining):0;n.wStrong=zt(n.wStrong,e.impactTier===1?w:0,28,t),n.wHeavy=zt(n.wHeavy,e.impactTier===2?w:0,28,t),n.thrust=zt(n.thrust,Ca(e.thrust),8,t);const M=!a&&!e.victory&&e.cover===0&&!e.guarding;n.wPress=zt(n.wPress,M&&e.stance==="press"?1:0,5,t),n.wKite=zt(n.wKite,M&&e.stance==="kite"?1:0,5,t),n.wOrbit=zt(n.wOrbit,M&&e.stance==="orbit"?1:0,5,t),n.wHigh=zt(n.wHigh,M&&e.stance==="high"?1:0,5,t),n.orbitSide=zt(n.orbitSide,qs(e.stanceSide,-1,1),6,t);const R=n.charge,A=Math.min(1,n.wBeam+n.wMissile+n.wMelee),x=Math.sin(n.phase*1.5),S=Math.sin(n.phase*5)*n.wHeat,y=qs(p*wL+n.crouchS.x+Dm[1]*n.wStrong+Dm[2]*n.wHeavy+n.wBeam*(jc.beam+Qc*R)+n.wMissile*(jc.missile+Qc*R)+n.wMelee*(jc.melee+Qc*R)+n.wGuard*.65+n.wCover*.45+n.wWait*.85+n.wHeat*.7+n.wPress*.3+n.wOrbit*.35-n.wKite*.08+Math.max(0,g)*.6+Math.abs(_)*.5-n.wVictory*.1+x*.035+S*.05,-.2,1.1);n.crouch=y;for(let O=0;O<ea;O++)i[O]=mh[O]+(nL[O]-mh[O])*y;if(s>0){const O=n.airPose;O.set(iL);const k=n.dragY.x;k>0?gs(O,rL,k):gs(O,sL,-k*(.35+.65*n.thrust)),tL(O,aL,Ca(n.tuckS.x+n.wGuard+.7*A)),gs(i,O,s)}const E=Im+(EL-Im)*s,C=Math.sin(n.phase*1.9)*.05*s;_s(i,re.legRT,h*E,0,d*E+C),_s(i,re.legLT,h*E,0,d*E-C),_s(i,re.legRS,h*E*1.3,0,d*E*1.3),_s(i,re.legLS,h*E*1.3,0,d*E*1.3),_s(i,re.armRU,h*xs,0,d*xs),_s(i,re.armLU,h*xs,0,d*xs),_s(i,re.armRF,h*xs*1.4,0,d*xs*1.4),_s(i,re.armLF,h*xs*1.4,0,d*xs*1.4);const N=TL*r+AL*s;if(i[re.spinePitch]+=-d*N+x*.015-.08*n.thrust*s,i[re.spineRoll]+=h*N+Math.sin(n.phase*.7)*.03,oi(i,dL,n.wPress*al),oi(i,fL,n.wKite*al),oi(i,pL,n.wOrbit*al),i[re.bodyRoll]+=jL*n.orbitSide*n.wOrbit,i[re.spineYaw]-=QL*n.orbitSide*n.wOrbit,gs(i,mL,n.wHigh*s*al),i[re.spinePitch]+=.25*n.wCover,oi(i,hL,n.wWait),oi(i,oL,n.wBeam),i[re.spinePitch]+=.1*R*n.wBeam,i[re.spineYaw]-=.15*R*n.wBeam,oi(i,lL,n.wMissile),i[re.spinePitch]-=.1*R*n.wMissile,oi(i,cL,n.wMelee),i[re.spineYaw]-=.2*R*n.wMelee,oi(i,uL,n.wGuard),i[re.spinePitch]+=.2*n.wStrong,oi(i,gL,n.wHeavy),gs(i,_L,n.wHeat*s),oi(i,xL,n.wHeat*r),i[re.spinePitch]+=S*.05,eL(i,wm,Math.abs(_)*2),gs(i,wm,n.wFlail),oi(i,e.weapon==="melee"?ML:vL,n.wVictory),n.swingT>=0){n.swingT+=t;const O=n.swingT/YL;if(O>=1||e.fallen)n.swingT=-1;else{const k=YC(O),Y=Tm(O),ne=Tm(Math.min(1,O+.12)),ce=re.armRU;i[ce]+=(Y.x-i[ce])*k,i[ce+1]+=(Y.y-i[ce+1])*k,i[ce+2]+=(Y.z-i[ce+2])*k;for(const ae of[re.armRF,re.weapon])i[ae]+=(ne.x-i[ae])*k,i[ae+1]+=(ne.y-i[ae+1])*k,i[ae+2]+=(ne.z-i[ae+2])*k;i[re.armLU]+=(.5-i[re.armLU])*k*.7,i[re.armLU+2]+=(-.6-i[re.armLU+2])*k*.7;const $=Jc(O/.7),ie=Math.sin(O*Math.PI);i[re.spineYaw]+=(-.6+1.3*$-i[re.spineYaw])*k,i[re.spinePitch]+=.2*k,i[re.bodyZ]+=ie*KL,i[re.bodyPitch]+=ie*.28}}let z=0;if(e.fallen){n.fallT<0?(n.fallT=0,kn(n.joltS,$L)):n.fallT+=t;const O=Jc((n.fallT-Um)/(ZL-Um)),k=Ca((n.fallT-Fm)/(JL-Fm));z=k*k,gs(i,yL,O),gs(i,SL,z),n.sprawl=Math.max(O,z)}else n.fallT=-1,n.sprawl=0;const I=Math.max(n.wHeat,n.wFlail,n.sprawl);let X=i[re.headYaw],H=i[re.headPitch];if(e.look){const O=wd(e.look);n.lookYaw=zt(n.lookYaw,Bn(O.yaw,1.2),12,t),n.lookElev=zt(n.lookElev,Bn(O.elev,1),12,t)}else n.lookYaw=zt(n.lookYaw,Math.sin(n.phase*.45)*.22,4,t),n.lookElev=zt(n.lookElev,0,4,t);const B=1-I;X+=n.lookYaw*B,H+=-n.lookElev*B,i[re.spineYaw]+=Bn(n.lookYaw*.5,.6)*A*B,i[re.spinePitch]+=Bn(-n.lookElev*.4,.3)*A*B,i[re.spinePitch]+=-g*1.3+f*.6-_*1.2,i[re.spineYaw]+=-g*.5,i[re.bodyPitch]+=f*.4*(1-z),i[re.bodyZ]+=-g*.5-_*.3*(1-z),i[re.spinePitch]=qs(i[re.spinePitch],-.7,1),i[re.spineYaw]=Bn(i[re.spineYaw],.9),i[re.spineRoll]=Bn(i[re.spineRoll],.5);const te=.85*B;i[re.headPitch]=qs(H-te*(i[re.spinePitch]+i[re.bodyPitch])+g*.5-_*.6,-.7,.7),i[re.headYaw]=Bn(X-te*(i[re.spineYaw]+i[re.bodyYaw]),1),i[re.headRoll]=Bn(-te*.6*(i[re.spineRoll]+i[re.bodyRoll]),.4),n.aimLoft=qL*Math.min(1,n.wMissile/Nm),n.armKick=e.fallen?0:n.armKickS.x,n.groundW=r}function L_(){return{vx:0,vy:0,vz:0,ax:0,az:0,altitude:0,thrust:0,dashing:!1,weapon:"beam",windup:-1,aiming:!1,hasFoe:!1,foeX:0,foeY:0,foeZ:0,guarding:!1,overheated:!1,tumbling:!1,cover:0,stance:"none",stanceSide:0,impactTier:0,impactRemaining:0}}const zn=n=>Number.isFinite(n)?n:0,l3="./models/partner.glb",tu=2.35;let Sa=null;function c3(){return Sa||(Sa=new cC().loadAsync(l3),Sa.catch(()=>{Sa=null})),Sa}const ol={color:4869458,texFloor:.1,texGain:.32,normalScale:.55},P_=5228784,u3=16747066,Om=.55,h3=.004;function d3(n,e){const t=new wi({side:Sn});return t.color=n,t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * ${e.toExponential(4)};`)},t}function f3(n){const e=n.clone();return e.color.setHex(ol.color),e.normalScale.multiplyScalar(ol.normalScale),e.metalness=.15,e.roughness=.6,e.roughnessMap=null,e.emissive.setHex(0),e.emissiveMap=null,e.emissiveIntensity=0,e.onBeforeCompile=t=>{const i=$e.map_fragment.replace("diffuseColor *= sampledDiffuseColor;",`
      float gray = dot(sampledDiffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      sampledDiffuseColor.rgb = mix(vec3(gray), sampledDiffuseColor.rgb, 0.12);
      sampledDiffuseColor.rgb = vec3(${ol.texFloor.toFixed(3)}) + sampledDiffuseColor.rgb * ${ol.texGain.toFixed(3)};
      diffuseColor *= sampledDiffuseColor;
    `);t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",i)},e}const p3=.2,Ln=2764600,zm=3883597,Xs=1382431,Bm=16757575,nu=new P(0,1,0),Kn=[Math.PI/2,0,0],km=[0,0,Math.PI/2],m3={headTop:.3,eyeY:.12,faceZ:.1,headBackZ:-.1,headHalfW:.1,chestFrontZ:.12,chestBackZ:-.1},Hm=new WeakMap,Zi=Rn.clamp;function g3(n,e,t){const i={...m3};if(e){let s=-1/0;for(let c=0;c<n.length;c+=3){const u=n[c+1];u>e.y&&u>s&&Math.abs(n[c]-e.x)<.2&&Math.abs(n[c+2]-e.z)<.25&&(s=u)}Number.isFinite(s)&&(i.headTop=Zi(s-e.y,.15,.6)),i.eyeY=i.headTop*.4;const r=e.y+i.eyeY;let a=-1/0,o=1/0,l=0;for(let c=0;c<n.length;c+=3){if(Math.abs(n[c+1]-r)>.02)continue;const u=n[c]-e.x,h=n[c+2]-e.z;Math.abs(u)>.25||Math.abs(h)>.3||(l=Math.max(l,Math.abs(u)),Math.abs(u)<.03&&(a=Math.max(a,h),o=Math.min(o,h)))}Number.isFinite(a)&&(i.faceZ=Zi(a,.02,.25)),Number.isFinite(o)&&(i.headBackZ=Zi(o,-.25,-.02)),l>0&&(i.headHalfW=Zi(l,.05,.2))}if(t){let s=-1/0,r=1/0;for(let a=0;a<n.length;a+=3){if(Math.abs(n[a+1]-t.y)>.03||Math.abs(n[a]-t.x)>.06)continue;const o=n[a+2]-t.z;Math.abs(o)>.4||(s=Math.max(s,o),r=Math.min(r,o))}Number.isFinite(s)&&(i.chestFrontZ=Zi(s,.04,.3)),Number.isFinite(r)&&(i.chestBackZ=Zi(r,-.3,-.03))}return i}function _3(n,e){const t=[],i=new ke,s=new P;n.traverse(o=>{const l=o;if(!l.isMesh)return;const c=l.geometry.getAttribute("position");if(!c)return;i.multiplyMatrices(e,l.matrixWorld);const u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)s.fromBufferAttribute(c,h).applyMatrix4(i),u[h*3]=s.x,u[h*3+1]=s.y,u[h*3+2]=s.z;t.push(u)});const r=new Float32Array(t.reduce((o,l)=>o+l.length,0));let a=0;for(const o of t)r.set(o,a),a+=o.length;return r}const Gm=(n,e)=>new ye(n).multiplyScalar(e),Vm=n=>new ye(Ln).lerp(new ye(n),.18),ll=(n,e)=>new ye(n).lerp(new ye(16777215),e),Ve=(n,e,t)=>new Ni(n,e,t),rn=(n,e,t,i=10)=>new tr(n,e,t,i),Si=n=>new Ji(n,12,10),ba=(n,e,t=4)=>new Ki(n,e,t);function x3(n,...e){for(const t of e){const i=n.find(s=>t.test(s.name));if(i)return i}return null}const v3=new P(-1,0,0),M3=new Mn,y3=.58,S3=.13,b3=.6;class gh{constructor(){Q(this,"group",new Ct);Q(this,"inner",new Ct);Q(this,"weaponTip",new ft);Q(this,"onFail",null);Q(this,"mats",[]);Q(this,"rim",new ye(P_).multiplyScalar(Om));Q(this,"flash",!1);Q(this,"tint",null);Q(this,"fallen",!1);Q(this,"celebrate",!1);Q(this,"lastNow",-1);Q(this,"failed",!1);Q(this,"config",null);Q(this,"bodyTint",null);Q(this,"mounts",null);Q(this,"partGroups",[]);Q(this,"attachMats",[]);Q(this,"coreMat",null);Q(this,"poseBones",null);Q(this,"poseList",[]);Q(this,"restQ",[]);Q(this,"ankleY",.16);Q(this,"toeY",.04);Q(this,"toeDirR",new P(0,-.5,.87));Q(this,"toeDirL",new P(0,-.5,.87));Q(this,"frame",L_());Q(this,"input",e3());Q(this,"motion",t3());Q(this,"look",{x:0,y:0,z:1});Q(this,"aimPoint",new P);Q(this,"hasAimPoint",!1);Q(this,"qInnerInv",new Mn);Q(this,"qA",new Mn);Q(this,"qB",new Mn);Q(this,"qC",new Mn);Q(this,"qS",new Mn);Q(this,"eA",new Di);Q(this,"vA",new P);Q(this,"vB",new P);Q(this,"vC",new P);Q(this,"vD",new P);Q(this,"aimArm",new P);this.group.add(this.inner),this.init()}async init(){var e;try{const t=await c3(),i=A_(t.scene);i.updateMatrixWorld(!0);const s=new gi,r=new gi;i.traverse(h=>{const d=h;d.isMesh&&(d.geometry.computeBoundingBox(),d.geometry.boundingBox&&(r.copy(d.geometry.boundingBox).applyMatrix4(d.matrixWorld),s.union(r)))});const a=s.max.y-s.min.y,o=a>0?tu/a:1;i.scale.setScalar(o),i.position.y=-s.min.y*o,i.updateMatrixWorld(!0);const l=[];i.traverse(h=>{const d=h;if(d.isMesh){d.frustumCulled=!1;const p=d.material;if(p&&"emissive"in p){const g=f3(p);d.material=g,this.mats.push({m:g,em:g.emissive.clone(),ei:g.emissiveIntensity,c:g.color.clone()}),d.isSkinnedMesh&&l.push(d)}}});const c=new P;for(const h of l){const d=h.getWorldScale(c).x||1,p=new og(h.geometry,d3(this.rim,tu*h3/d));p.bind(h.skeleton,h.bindMatrix),p.frustumCulled=!1,h.add(p)}this.inner.add(i);let u=null;i.traverse(h=>{!u&&/RightHand$/.test(h.name)&&(u=h)}),(u??i).add(this.weaponTip);try{this.mounts=this.setupMounts(t,i,u??i)}catch(h){console.warn("ModelDoll: アタッチメントの取り付けに失敗",h),this.mounts=null}this.setupPoseBones(i),this.config&&this.rebuildAttachments(),this.applyFlash(),this.applyTint()}catch{this.failed=!0,(e=this.onFail)==null||e.call(this)}}get isFailed(){return this.failed}setExpression(e){}setFlash(e){this.flash!==e&&(this.flash=e,this.applyFlash())}applyFlash(){for(const e of[...this.mats,...this.attachMats])this.flash?(e.m.emissive.setHex(16722474),e.m.emissiveIntensity=Math.max(.85,e.ei)):(e.m.emissive.copy(e.em),e.m.emissiveIntensity=e.ei)}setTeamTint(e){this.tint=new ye(e),this.applyTint()}setTeamRim(e){this.rim.setHex(e).multiplyScalar(Om)}applyTint(){for(const e of this.mats)e.m.color.copy(e.c),this.bodyTint&&e.m.color.multiply(this.bodyTint),this.tint&&e.m.color.multiply(this.tint)}applyConfig(e){this.config={...e},this.bodyTint=new ye(16777215).lerp(new ye(e.outfitColor),p3),this.applyTint(),this.mounts&&this.rebuildAttachments()}setupMounts(e,t,i){const s=[];t.traverse(_=>s.push(_));const r=(..._)=>{for(const f of _){const m=s.find(v=>f.test(v.name));if(m)return m}return null},a=r(/Head$/),o=r(/Spine2$/,/Spine1$/,/Spine$/),l=r(/RightHand$/),c=r(/LeftHand$/);this.inner.updateWorldMatrix(!0,!0);const u=new ke().copy(this.inner.matrixWorld).invert(),h=_=>new P().setFromMatrixPosition(_.matrixWorld).applyMatrix4(u);let d=Hm.get(e);d||(d=g3(_3(t,u),a?h(a):null,o?h(o):null),Hm.set(e,d));const p=_=>{if(!_)return null;const f=new P,m=new Mn,v=new P;new ke().multiplyMatrices(u,_.matrixWorld).decompose(f,m,v);const w=new Ct;return w.quaternion.copy(m).invert(),w.scale.setScalar(1/Math.max(1e-6,(Math.abs(v.x)+Math.abs(v.y)+Math.abs(v.z))/3)),_.add(w),w},g=(_,f)=>{if(!_||!f)return new P;const m=h(f).sub(h(_)).multiplyScalar(.55);return m.length()>.12?m.setLength(.12):m};return{head:p(a),chest:p(o),hand:p(l),handL:p(c),grip:g(l,r(/RightHandMiddle1$/)),gripL:g(c,r(/LeftHandMiddle1$/)),tipHome:i,metrics:d}}clearAttachments(){this.mounts&&this.weaponTip.parent!==this.mounts.tipHome&&(this.weaponTip.position.set(0,0,0),this.mounts.tipHome.add(this.weaponTip));for(const e of this.partGroups)e.removeFromParent(),e.traverse(t=>{const i=t;i.isMesh&&(i.geometry.dispose(),i.material.dispose())});this.partGroups=[],this.attachMats=[],this.coreMat=null}rebuildAttachments(){if(this.clearAttachments(),!(!this.config||!this.mounts)){try{this.buildAttachments(this.config,this.mounts)}catch(e){console.warn("ModelDoll: アタッチメントの生成に失敗",e),this.clearAttachments()}this.applyFlash()}}parts(e,t){const i=new Ct;return t&&i.position.copy(t),e.add(i),this.partGroups.push(i),i}part(e,t,i,s,r=[0,0,0]){const a=new qe(t,i);return a.position.set(s[0],s[1],s[2]),a.rotation.set(r[0],r[1],r[2]),e.add(a),this.attachMats.push({m:i,em:i.emissive.clone(),ei:i.emissiveIntensity,c:i.color.clone()}),a}rod(e,t,i,s,r,a){const o=i.clone().normalize(),l=this.part(e,rn(r,r,s,8),a,[0,0,0]);return l.position.copy(t).addScaledVector(o,s/2),l.quaternion.setFromUnitVectors(nu,o),t.clone().addScaledVector(o,s)}metal(e,t=.7,i=.72){return new Is({color:e,metalness:t,roughness:i})}lit(e,t=1.4,i){const s=new Is({color:e,emissive:e,emissiveIntensity:t*.45,metalness:.2,roughness:.3});return i!==void 0&&(s.transparent=!0,s.opacity=i,s.depthWrite=!1),s}accent(e,t,i,s,r,a=[0,0,0]){if(t.outfitPattern==="stripe")this.part(e,Ve(s,.012,.006),this.metal(i),r,a);else if(t.outfitPattern==="dot"){const o=new Ct;o.position.set(r[0],r[1],r[2]),o.rotation.set(a[0],a[1],a[2]),e.add(o);for(const l of[-1,0,1])this.part(o,Si(.011),this.metal(i),[l*s*.35,0,0])}}buildAttachments(e,t){const i=e.outfitPattern==="check",s=Vm(e.hairColor),r=i?ll(s,.08):Gm(s,.55),a=Vm(e.outfitColor),o=i?ll(a,.08):Gm(a,.55),l=ll(e.eyeColor,.3),c=ll(a,.18);if(t.head&&this.buildHead(e,t.head,t.metrics,s,r,l),t.chest&&this.buildChest(e,t.chest,t.metrics,a,o,l,c),t.hand){const u=this.parts(t.hand,t.grip);this.buildWeapon(e,u,a,o,l,!0)}e.weapon==="dagger"&&t.handL&&this.buildWeapon(e,this.parts(t.handL,t.gripL),a,o,l,!1)}buildHead(e,t,i,s,r,a){const o=this.parts(t),l=Zi(i.headTop/.3,.7,1.3),c=i.headTop,u=i.eyeY,h=i.headHalfW,d=(i.faceZ+i.headBackZ)/2,p=(_,f,m)=>new P(_,f,m),g=Zi(h*1.3,.07,.18);switch(this.part(o,Ve(g,.022*l,.01),this.lit(a,1.6),[0,u,i.faceZ+.004]),e.hairStyle){case"bob":{this.part(o,Ve(.05*l,.02*l,.14*l),this.metal(r),[0,c-.004,d]);const _=this.part(o,Ve(.018*l,.08*l,.16*l),this.metal(s),[0,c+.035*l,d-.01],[.12,0,0]);this.part(_,Ve(.02*l,.01,.13*l),this.metal(a.clone().multiplyScalar(.2)),[0,.042*l,0]),this.accent(_,e,a,.1*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"twin":{for(const _ of[-1,1]){const f=p(_*h*.72,c-.03*l,d);this.part(o,rn(.022*l,.026*l,.03*l),this.metal(r),[f.x,f.y,f.z],[0,0,-.5*_]);const m=this.rod(o,f,p(.45*_,1,-.15),.2*l,.008*l,this.metal(s));this.part(o,Si(.017*l),this.metal(a.clone().multiplyScalar(.2)),[m.x,m.y,m.z])}break}case"long":{const _=p(h*.45,c-.015,d-.02);this.part(o,Ve(.04*l,.03*l,.05*l),this.metal(r),[_.x,_.y,_.z]);const f=this.rod(o,_,p(.2,1,-.5),.34*l,.008*l,this.metal(s));this.part(o,Si(.02*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"ponytail":{const _=this.part(o,Ve(.018*l,.06*l,.26*l),this.metal(s),[0,c-.035*l,i.headBackZ-.05*l],[.4,0,0]);this.part(_,Ve(.02*l,.01,.22*l),this.metal(a.clone().multiplyScalar(.2)),[0,.032*l,0]),this.accent(_,e,a,.14*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"braid":{const _=u+.02,f=i.headBackZ-.005;this.part(o,Ve(.1*l,.03*l,.035*l),this.metal(r),[0,_,f]);for(const m of[-1,0,1]){const v=this.rod(o,p(m*.028*l,_,f-.01),p(m*.08,-1,-.3),.2*l,.011*l,this.metal(m===0?r:s));this.part(o,Si(.014*l),this.metal(a.clone().multiplyScalar(.2)),[v.x,v.y,v.z])}break}case"short":{for(const _ of[-1,1])this.part(o,Ve(.014*l,.045*l,.1*l),this.metal(s),[_*(h+.004),u+.045*l,d-.015],[.25,0,-.3*_]),this.part(o,Si(.01*l),this.metal(a.clone().multiplyScalar(.2)),[_*(h+.012),u+.045*l,d+.03*l]);break}}switch(e.ear){case"cat":{for(const _ of[-1,1]){const f=_*h*.5;this.part(o,ba(.032*l,.075*l),this.metal(r),[f,c+.02*l,d],[0,0,-.3*_]),this.part(o,ba(.016*l,.045*l),this.metal(a.clone().multiplyScalar(.2)),[f,c+.015*l,d+.016*l],[0,0,-.3*_])}break}case"antenna":{const _=-(h+.008);this.part(o,Ve(.025,.05*l,.05*l),this.metal(Ln),[_,u,d]);const f=this.rod(o,p(_-.004,u+.02*l,d),p(-.15,1,-.1),.22*l,.006*l,this.metal(Ln));this.part(o,Si(.018*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"rabbit":{for(const _ of[-1,1]){const f=this.part(o,Ve(.03*l,.2*l,.045*l),this.metal(s),[_*h*.42,c+.085*l,d-.01],[0,0,-.15*_]);this.part(f,Ve(.012*l,.15*l,.006),this.metal(a.clone().multiplyScalar(.2)),[0,0,.0225*l+.003])}break}case"headgear":{const _=this.part(o,new ji(h+.012,.012*l,6,20,Math.PI),this.metal(Xs),[0,u+.01,d]);_.scale.y=Math.max(1,(c-u+.005)/(h+.012));for(const f of[-1,1])this.part(o,rn(.04*l,.04*l,.03*l,12),this.metal(Ln),[f*(h+.012),u+.01,d],km),this.part(o,rn(.025*l,.025*l,.006,12),this.metal(a.clone().multiplyScalar(.2)),[f*(h+.012+.018*l),u+.01,d],km);this.part(o,Ve(g+.02,.036*l,.008),this.metal(Xs),[0,u,i.faceZ]);break}}}buildChest(e,t,i,s,r,a,o){const l=this.parts(t),c=i.chestFrontZ,u=i.chestBackZ;this.part(l,rn(.042,.042,.012,6),this.metal(Xs),[0,0,c+.002],Kn);const h=this.part(l,rn(.028,.028,.012,6),this.lit(o,1.5),[0,0,c+.007],Kn);if(this.coreMat=h.material,e.back!=="none")switch(this.part(l,Ve(.16,.18,.05),this.metal(Ln),[0,.02,u-.02]),e.back){case"wing":{for(const d of[-1,1]){this.part(l,Ve(.14,.03,.03),this.metal(zm),[d*.1,.06,u-.05]);const p=this.part(l,Ve(.42,.09,.02),this.metal(s),[d*.32,.17,u-.07],[0,-.25*d,.5*d]);this.part(p,Ve(.38,.012,.024),this.metal(a.clone().multiplyScalar(.2)),[0,.045,0]),this.accent(p,e,a,.24,[0,-.01,-.012]),this.part(l,Ve(.3,.07,.02),this.metal(r),[d*.26,.02,u-.07],[0,-.25*d,.18*d])}break}case"pack":{this.part(l,Ve(.28,.3,.13),this.metal(s),[0,0,u-.09]),this.part(l,Ve(.24,.05,.14),this.metal(r),[0,.16,u-.09]),this.accent(l,e,a,.2,[0,-.04,u-.157]);const d=this.rod(l,new P(.1,.18,u-.09),nu,.26,.007,this.metal(Ln));this.part(l,Si(.02),this.metal(a.clone().multiplyScalar(.2)),[d.x,d.y,d.z]);for(const p of[-1,1])this.part(l,rn(.03,.038,.06),this.metal(Xs),[p*.08,-.18,u-.09]);break}case"jet":{this.part(l,Ve(.26,.3,.12),this.metal(Ln),[0,.02,u-.08]),this.part(l,Ve(.28,.06,.13),this.metal(s),[0,.17,u-.08]),this.part(l,Ve(.18,.012,.006),this.metal(a.clone().multiplyScalar(.2)),[0,.06,u-.143]),this.accent(l,e,a,.18,[0,-.04,u-.143]);for(const d of[-1,1])this.part(l,rn(.045,.06,.12,12),this.metal(Xs),[d*.075,-.18,u-.08]),this.part(l,rn(.04,.04,.012,12),this.lit(Bm,1.2),[d*.075,-.245,u-.08]),this.part(l,ba(.03,.1,10),this.lit(a,1.6,.55),[d*.075,-.3,u-.08],[Math.PI,0,0]);break}case"ribbon":{this.part(l,rn(.05,.05,.04,8),this.metal(Ln),[0,.04,u-.06],Kn),this.part(l,Si(.022),this.metal(a.clone().multiplyScalar(.2)),[0,.04,u-.082]);for(const d of[-1,1]){const p=this.part(l,Ve(.22,.08,.02),this.metal(s),[d*.15,.07,u-.06],[0,0,.45*d]);this.accent(p,e,a,.16,[0,0,-.012]);for(const g of[0,1]){const _=this.rod(l,new P(d*(.03+g*.03),0,u-.06),new P(d*.15,-1,-.12),.26-g*.05,.008,this.metal(r));this.part(l,Si(.012),this.metal(a.clone().multiplyScalar(.2)),[_.x,_.y,_.z])}}break}}}buildWeapon(e,t,i,s,r,a){let o=[0,0,0];switch(e.weapon){case"blade":{this.part(t,rn(.022,.022,.16,8),this.metal(Ln),[0,0,0],Kn),this.part(t,Ve(.04,.13,.035),this.metal(i),[0,0,.095]),this.accent(t,e,r,.08,[.021,0,.095],[0,0,Math.PI/2]),this.part(t,Ve(.016,.055,.58),this.lit(r,1.6),[0,0,.405]),this.part(t,Ve(.008,.025,.58),this.lit(16777215,1.2),[0,0,.405]);const l=this.part(t,ba(.04,.12),this.lit(r,1.6),[0,0,.755],Kn);l.scale.x=.4,o=[0,0,.8];break}case"blaster":{this.part(t,Ve(.085,.12,.32),this.metal(Ln),[0,0,.08]),this.part(t,Ve(.06,.04,.26),this.metal(i),[0,.08,.07]),this.part(t,Ve(.1,.09,.12),this.metal(s),[0,0,.24]);for(const l of[-1,1])this.part(t,Ve(.006,.03,.16),this.lit(r,1.4),[l*.045,.02,.07]);this.accent(t,e,r,.14,[.0435,-.03,.07],[0,Math.PI/2,0]),this.part(t,rn(.03,.03,.2),this.metal(zm),[0,0,.38],Kn),this.part(t,new ji(.04,.012,8,16),this.lit(r,1.6),[0,0,.48]),o=[0,0,.5];break}case"wand":{this.part(t,rn(.018,.018,.8,8),this.metal(Ln),[0,0,.2],Kn),this.part(t,rn(.032,.032,.08,8),this.metal(i),[0,0,.52],Kn),this.part(t,Si(.065),this.lit(r,1.6),[0,0,.66]),this.part(t,new ji(.1,.014,8,20),this.metal(s),[0,0,.66]);for(let l=0;l<3;l++){const c=l/3*Math.PI*2;this.part(t,Ve(.022,.07,.16),this.metal(i),[Math.cos(c)*.06,Math.sin(c)*.06,.58],[0,0,c-Math.PI/2])}this.accent(t,e,r,.12,[0,.02,.3],[0,Math.PI/2,0]),o=[0,0,.66];break}case"hammer":{this.part(t,rn(.025,.025,.7,8),this.metal(Ln),[0,0,.25],Kn),this.part(t,Ve(.16,.3,.16),this.metal(i),[0,0,.66]),this.part(t,Ve(.18,.05,.18),this.metal(s),[0,.165,.66]),this.part(t,Ve(.165,.015,.165),this.lit(r,1.4),[0,.05,.66]),this.accent(t,e,r,.12,[.082,-.04,.66],[0,Math.PI/2,0]),this.part(t,rn(.05,.065,.08,12),this.metal(Xs),[0,-.19,.66]),this.part(t,Ve(.06,.012,.06),this.lit(Bm,1),[0,-.232,.66]),o=[0,.1,.66];break}case"missile":{this.part(t,Ve(.16,.14,.3),this.metal(Ln),[0,0,.1]),this.part(t,Ve(.17,.03,.26),this.metal(i),[0,.085,.09]);for(const l of[-1,1])for(const c of[-1,1])this.part(t,rn(.028,.028,.04),this.metal(Xs),[l*.04,c*.035,.27],Kn),this.part(t,Ve(.025,.025,.012),this.lit(r,1.4),[l*.04,c*.035,.29]);this.part(t,Ve(.03,.03,.05),this.lit(r,1.6),[.095,.06,.2]),this.accent(t,e,r,.12,[.081,-.03,.1],[0,Math.PI/2,0]),o=[0,0,.3];break}case"dagger":{this.part(t,rn(.018,.018,.11,8),this.metal(Ln),[0,0,0],Kn),this.part(t,Ve(.03,.09,.03),this.metal(i),[0,0,.065]),this.accent(t,e,r,.05,[.016,0,.065],[0,0,Math.PI/2]),this.part(t,Ve(.012,.045,.28),this.lit(r,1.6),[0,0,.22]);const l=this.part(t,ba(.03,.08),this.lit(r,1.6),[0,0,.4],Kn);l.scale.x=.4,o=[0,0,.42];break}}a&&(this.weaponTip.position.set(o[0],o[1],o[2]),t.add(this.weaponTip))}setBank(e){}setLean(e){}setThruster(e){}setLocomotion(e){}setMotion(e){const t=this.frame;t.vx=zn(e.vx),t.vy=zn(e.vy),t.vz=zn(e.vz),t.ax=zn(e.ax),t.az=zn(e.az),t.altitude=zn(e.altitude),t.thrust=zn(e.thrust),t.dashing=e.dashing,t.weapon=e.weapon,t.windup=zn(e.windup),t.aiming=e.aiming,t.hasFoe=e.hasFoe,t.foeX=zn(e.foeX),t.foeY=zn(e.foeY),t.foeZ=zn(e.foeZ),t.guarding=e.guarding,t.overheated=e.overheated,t.tumbling=e.tumbling,t.cover=e.cover,t.stance=e.stance,t.stanceSide=zn(e.stanceSide),t.impactTier=e.impactTier,t.impactRemaining=zn(e.impactRemaining)}notifyFire(e){this.fallen||n3(this.motion,e)}triggerEvade(e,t,i){if(this.fallen)return;this.group.getWorldQuaternion(this.qB).invert();const s=this.vA.set(e,0,t).applyQuaternion(this.qB);r3(this.motion,s.x,s.z)}notifyLanding(e,t=0){this.fallen||i3(this.motion,e,t)}notifyJolt(e){this.fallen||s3(this.motion,e)}setupPoseBones(e){const t=[];e.traverse(o=>t.push(o));const i=o=>x3(t,o),s={hips:i(/Hips$/),spine:[i(/Spine$/),i(/Spine1$/),i(/Spine2$/)].filter(o=>o!==null),head:i(/Head$/),armR:i(/RightArm$/),foreR:i(/RightForeArm$/),handR:i(/RightHand$/),armL:i(/LeftArm$/),foreL:i(/LeftForeArm$/),handL:i(/LeftHand$/),upLegR:i(/RightUpLeg$/),legR:i(/RightLeg$/),footR:i(/RightFoot$/),toeR:i(/RightToeBase$/),upLegL:i(/LeftUpLeg$/),legL:i(/LeftLeg$/),footL:i(/LeftFoot$/),toeL:i(/LeftToeBase$/)};this.poseList=[...s.spine,s.head,s.armR,s.foreR,s.handR,s.armL,s.foreL,s.handL,s.upLegR,s.legR,s.footR,s.upLegL,s.legL,s.footL].filter(o=>o!==null),this.restQ=this.poseList.map(o=>o.quaternion.clone()),this.inner.updateWorldMatrix(!0,!0);const r=(o,l)=>o?Zi(this.posInDoll(o,this.vA).y,0,.4):l;this.ankleY=(r(s.footR,.16)+r(s.footL,.16))/2,this.toeY=(r(s.toeR,.04)+r(s.toeL,.04))/2;const a=(o,l,c)=>{if(!o||!l)return;const u=this.posInDoll(l,this.vA).sub(this.posInDoll(o,this.vB));u.lengthSq()>1e-8&&c.copy(u.normalize())};a(s.footR,s.toeR,this.toeDirR),a(s.footL,s.toeL,this.toeDirL),this.poseBones=s}fillInput(){const e=this.frame,t=this.input;this.group.getWorldQuaternion(this.qB).invert();const i=this.vA.set(e.vx,0,e.vz).applyQuaternion(this.qB);t.vx=i.x,t.vz=i.z,t.vy=e.vy;const s=this.vA.set(e.ax,0,e.az).applyQuaternion(this.qB);if(t.ax=s.x,t.az=s.z,t.altitude=e.altitude,t.thrust=e.thrust,t.dashing=e.dashing,t.weapon=e.weapon,t.windup=e.windup,t.aiming=e.aiming,e.hasFoe){this.aimPoint.set(e.foeX,e.foeY,e.foeZ),this.hasAimPoint=!0;const r=this.group.worldToLocal(this.vA.copy(this.aimPoint));this.look.x=r.x,this.look.y=r.y-tu*y3,this.look.z=r.z,t.look=this.look}else t.look=null;t.guarding=e.guarding,t.overheated=e.overheated,t.tumbling=e.tumbling,t.cover=e.cover,t.stance=e.stance,t.stanceSide=e.stanceSide,t.impactTier=e.impactTier,t.impactRemaining=e.impactRemaining,t.fallen=this.fallen,t.victory=this.celebrate}rotateInDoll(e,t){const i=e.parent;i&&(i.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),this.qC.copy(this.qB).invert().multiply(t).multiply(this.qB),e.quaternion.premultiply(this.qC).normalize())}posInDoll(e,t){return this.inner.worldToLocal(e.getWorldPosition(t))}pointBone(e,t,i,s){if(!e||!t||s<.001)return;const r=this.posInDoll(t,this.vC).sub(this.posInDoll(e,this.vD));r.lengthSq()<1e-10||(this.qA.setFromUnitVectors(r.normalize(),this.vB.copy(i).normalize()),this.rotateInDoll(e,this.qA.slerp(M3,1-Math.min(1,s))))}turnBone(e,t,i){!e||Math.abs(i)<1e-4||this.rotateInDoll(e,this.qA.setFromAxisAngle(t,i))}mountForward(e,t){return e.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),t.set(0,0,1).applyQuaternion(this.qB)}alignWeapon(e,t,i){if(!e||!t)return;const s=this.mountForward(t,this.vB);s.lengthSq()<1e-10||this.rotateInDoll(e,this.qA.setFromUnitVectors(s.normalize(),i))}dirOf(e,t){const i=this.motion.pose;return t.set(i[e],i[e+1],i[e+2]),t.lengthSq()<1e-8?t.set(0,-1,0):t.normalize()}yInGroup(e){return this.group.worldToLocal(e.getWorldPosition(this.vC)).y}applyMotion(e){var p,g,_;const t=this.motion,i=t.pose;this.inner.rotation.set(i[re.bodyPitch],i[re.bodyYaw],i[re.bodyRoll],"YXZ"),this.inner.position.set(0,0,i[re.bodyZ]),this.inner.updateWorldMatrix(!0,!1),this.inner.getWorldQuaternion(this.qInnerInv).invert();const s=Math.max(1,e.spine.length);this.eA.set(i[re.spinePitch]/s,i[re.spineYaw]/s,i[re.spineRoll]/s,"YXZ"),this.qS.setFromEuler(this.eA);for(const f of e.spine)this.rotateInDoll(f,this.qS);e.head&&(this.eA.set(i[re.headPitch],i[re.headYaw],i[re.headRoll],"YXZ"),this.rotateInDoll(e.head,this.qS.setFromEuler(this.eA)));let r=null;const a=Math.min(1,t.aimW);if(a>.001&&this.hasAimPoint&&e.armR){const f=this.inner.worldToLocal(this.vD.copy(this.aimPoint)).sub(this.posInDoll(e.armR,this.vC)),m=wd(f),v=qC(Rd(m.yaw,m.elev+t.aimLoft));r=this.aimArm.set(v.x,v.y,v.z)}const o=this.dirOf(re.armRU,this.vA);r&&o.lerp(r,a).normalize(),this.pointBone(e.armR,e.foreR,o,1);const l=this.dirOf(re.armRF,this.vA);r&&l.lerp(r,a).normalize(),this.pointBone(e.foreR,e.handR,l,1),this.pointBone(e.armL,e.foreL,this.dirOf(re.armLU,this.vA),1),this.pointBone(e.foreL,e.handL,this.dirOf(re.armLF,this.vA),1);const c=this.dirOf(re.weapon,this.vA);r&&c.lerp(r,a).normalize(),this.alignWeapon(e.handR,(p=this.mounts)==null?void 0:p.hand,c),((g=this.config)==null?void 0:g.weapon)==="dagger"&&this.alignWeapon(e.handL,(_=this.mounts)==null?void 0:_.handL,c);const u=t.armKick;if(u>1e-4&&e.armR&&e.foreR){const f=r??this.posInDoll(e.foreR,this.vC).sub(this.posInDoll(e.armR,this.vD)).normalize(),m=this.vB.crossVectors(f,nu);m.lengthSq()<1e-6&&m.copy(v3),m.normalize(),this.turnBone(e.armR,m,u*.6),this.turnBone(e.foreR,m,u*.6)}this.pointBone(e.upLegR,e.legR,this.dirOf(re.legRT,this.vA),1),this.pointBone(e.legR,e.footR,this.dirOf(re.legRS,this.vA),1),this.pointBone(e.upLegL,e.legL,this.dirOf(re.legLT,this.vA),1),this.pointBone(e.legL,e.footL,this.dirOf(re.legLS,this.vA),1);const h=t.groundW,d=1-t.sprawl;if(d>.001){const f=b3*(1-h);this.vA.copy(this.toeDirR).y-=f,this.pointBone(e.footR,e.toeR,this.vA,d),this.vA.copy(this.toeDirL).y-=f,this.pointBone(e.footL,e.toeL,this.vA,d)}if(h>.001){let f=1/0;if(e.footR&&(f=Math.min(f,this.yInGroup(e.footR)-this.ankleY)),e.footL&&(f=Math.min(f,this.yInGroup(e.footL)-this.ankleY)),e.toeR&&(f=Math.min(f,this.yInGroup(e.toeR)-this.toeY)),e.toeL&&(f=Math.min(f,this.yInGroup(e.toeL)-this.toeY)),t.sprawl>.001)for(const m of[e.hips,e.spine[e.spine.length-1],e.head,e.handR,e.handL,e.legR,e.legL])m&&(f=Math.min(f,this.yInGroup(m)-S3));Number.isFinite(f)&&(this.inner.position.y-=f*h)}}triggerSwing(e){this.fallen||a3(this.motion)}setFallen(e){this.fallen=e}setCelebrate(e){this.celebrate=e}get isFallen(){return this.fallen}update(e){const t=this.lastNow<0?0:Math.min(.05,Math.max(0,(e-this.lastNow)/1e3));this.lastNow=e;const i=this.poseBones;if(i){for(let s=0;s<this.poseList.length;s++)this.poseList[s].quaternion.copy(this.restQ[s]);this.fillInput(),o3(this.motion,this.input,t),this.applyMotion(i)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=.55+Math.sin(e/1e3*3)*.12)}}const I_="pocket-partner-muted";let fn=null,es=null,qa=null,rc=E3();const Wm=new Map;function E3(){try{return typeof localStorage<"u"&&localStorage.getItem(I_)==="1"}catch{return!1}}function T3(){if(typeof window>"u")return null;const n=window;return n.AudioContext??n.webkitAudioContext??null}function D_(){try{if(!fn){const n=T3();if(!n)return;fn=new n;const e=fn.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.12,es=fn.createGain(),es.gain.value=rc?0:.5,es.connect(e),e.connect(fn.destination),qa=fn.createBuffer(1,fn.sampleRate,fn.sampleRate);const t=qa.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}fn.state==="suspended"&&fn.resume().catch(()=>{})}catch{fn=null,es=null,qa=null}}function A3(n){rc=n;try{typeof localStorage<"u"&&localStorage.setItem(I_,n?"1":"0")}catch{}try{fn&&es&&es.gain.setTargetAtTime(n?0:.5,fn.currentTime,.02)}catch{}}function N_(){return rc}function w3(n,e){if(rc||!fn||!es||!qa||fn.state!=="running")return null;const t=fn.currentTime*1e3,i=Wm.get(n);return i!==void 0&&t-i<e?null:(Wm.set(n,t),fn)}function Lt(n,e,t,i,s,r=es){const a=n.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t,e+i),a.gain.exponentialRampToValueAtTime(1e-4,e+i+s),a.connect(r),a}function Xn(n,e,t,i){const s=n.createBufferSource();s.buffer=qa,s.loop=!0,s.connect(i),s.start(e,Math.random()*.8),s.stop(e+t+.02)}function Ds(n,e,t,i,s){const r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=i,r.connect(s),r}function Nn(n,e,t,i,s,r,a){const o=n.createOscillator();return o.type=e,o.frequency.setValueAtTime(s,t),r!==s&&o.frequency.exponentialRampToValueAtTime(Math.max(1,r),t+i),o.connect(a),o.start(t),o.stop(t+i+.02),o}function $n(n,e,t){try{const i=w3(n,e);i&&t(i,i.currentTime+.005)}catch{}}function R3(n=400){$n("charge",60,(e,t)=>{const i=Math.min(1.2,Math.max(.15,n/1e3)),s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.12,t+i*.85),s.gain.exponentialRampToValueAtTime(1e-4,t+i+.05),s.connect(es),Nn(e,"sine",t,i,220,880,s),Nn(e,"triangle",t,i,223,890,Lt(e,t,.03,i*.8,.1,s));const r=e.createBiquadFilter();r.type="bandpass",r.Q.value=6,r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3200,t+i),r.connect(Lt(e,t,.25,i*.9,.08,s)),Xn(e,t,i,r)})}function U_(){$n("shoot",40,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=8,t.frequency.setValueAtTime(6e3,e),t.frequency.exponentialRampToValueAtTime(300,e+.18),t.connect(Lt(n,e,.32,.004,.2)),Nn(n,"sawtooth",e,.2,1800,160,t);const i=Ds(n,"highpass",2500,.7,Lt(n,e,.12,.002,.07));Xn(n,e,.08,i)})}function C3(){$n("swing",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(700,e),t.frequency.exponentialRampToValueAtTime(2600,e+.08),t.frequency.exponentialRampToValueAtTime(900,e+.2),t.connect(Lt(n,e,.4,.05,.17)),Xn(n,e,.24,t)})}function F_(n=!1){$n("hit",45,(e,t)=>{const i=Ds(e,"lowpass",n?2600:3800,.8,Lt(e,t,n?.55:.4,.002,n?.16:.09));Xn(e,t,n?.2:.11,i);const s=Ds(e,"bandpass",n?1300:1900,9,Lt(e,t,.18,.002,.12));Xn(e,t,.14,s);const r=Lt(e,t,n?.6:.35,.003,n?.32:.13);Nn(e,"sine",t,n?.34:.15,n?150:200,n?42:70,r),n&&Nn(e,"triangle",t,.25,90,35,Lt(e,t,.25,.004,.24))})}function L3(){$n("guard",45,(n,e)=>{for(const[i,s,r]of[[2210,.1,.22],[3370,.07,.16],[5130,.05,.1]])Nn(n,"sine",e,r,i,i*.985,Lt(n,e,s,.001,r));const t=Ds(n,"highpass",3e3,.7,Lt(n,e,.2,.001,.035));Xn(n,e,.05,t)})}function O_(){$n("dash",120,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=1.4,t.frequency.setValueAtTime(500,e),t.frequency.exponentialRampToValueAtTime(1500,e+.14),t.connect(Lt(n,e,.08,.04,.12)),Xn(n,e,.17,t)})}function P3(n=1){if(n===0)return;const e=n===2;$n("land",90,(t,i)=>{const s=Lt(t,i,e?.6:.38,.003,e?.36:.18);Nn(t,"sine",i,e?.4:.2,e?110:150,e?34:55,s);const r=Ds(t,"lowpass",e?700:1e3,.7,Lt(t,i,e?.45:.28,.002,e?.22:.12));if(Xn(t,i,e?.26:.14,r),e){const a=Ds(t,"bandpass",820,7,Lt(t,i+.03,.1,.01,.22));Xn(t,i+.03,.24,a)}})}function z_(){$n("whiff",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=3,t.frequency.setValueAtTime(1200,e),t.frequency.exponentialRampToValueAtTime(3200,e+.1),t.connect(Lt(n,e,.2,.03,.09)),Xn(n,e,.13,t)})}function I3(){$n("ko",300,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=6,t.frequency.setValueAtTime(4e3,e),t.frequency.exponentialRampToValueAtTime(200,e+.7),t.connect(Lt(n,e,.22,.01,.7)),Nn(n,"sawtooth",e,.7,900,60,t),Nn(n,"sine",e,.6,120,30,Lt(n,e,.7,.003,.6));const i=Ds(n,"lowpass",1800,.7,Lt(n,e,.6,.002,.35));Xn(n,e,.4,i)})}function D3(){$n("alert",500,(n,e)=>{for(const[t,i]of[[0,1480],[.09,1480]])Nn(n,"square",e+t,.05,i,i,Lt(n,e+t,.07,.002,.05))})}function B_(){$n("boom",250,(n,e)=>{Nn(n,"sine",e,.9,95,24,Lt(n,e,.85,.004,.85)),Nn(n,"triangle",e,.4,180,40,Lt(n,e,.3,.003,.35));const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=.8,t.frequency.setValueAtTime(3200,e),t.frequency.exponentialRampToValueAtTime(180,e+1.1),t.connect(Lt(n,e,.7,.003,1.1)),Xn(n,e,1.15,t)})}function N3(n){$n("result",500,(e,t)=>{const i=n?[523.25,659.25,783.99]:[392,329.63,261.63];i.forEach((s,r)=>{const a=t+r*.14,l=r===i.length-1?.5:.16,c=Lt(e,a,.16,.008,l);Nn(e,"triangle",a,l,s,s,c),Nn(e,"sine",a,l,s*2,s*2,Lt(e,a,.04,.008,l*.6))})})}function k_(){$n("click",30,(n,e)=>{const t=Ds(n,"bandpass",2400,4,Lt(n,e,.15,.001,.025));Xn(n,e,.03,t)})}const U3="modulepreload",F3=function(n,e){return new URL(n,e).href},Xm={},O3=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(t.map(u=>{if(u=F3(u,i),u in Xm)return;Xm[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=o.length-1;_>=0;_--){const f=o[_];if(f.href===u&&(!h||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":U3,h||(g.as="script"),g.crossOrigin="",g.href=u,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((_,f)=>{g.addEventListener("load",_),g.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var ta;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(ta||(ta={}));class iu extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}}const z3=n=>{var e,t;return n!=null&&n.androidBridge?"android":!((t=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},B3=n=>{const e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},i=t.Plugins=t.Plugins||{},s=()=>e!==null?e.name:z3(n),r=()=>s()!=="web",a=h=>{const d=c.get(h);return!!(d!=null&&d.platforms.has(s())||o(h))},o=h=>{var d;return(d=t.PluginHeaders)===null||d===void 0?void 0:d.find(p=>p.name===h)},l=h=>n.console.error(h),c=new Map,u=(h,d={})=>{const p=c.get(h);if(p)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),p.proxy;const g=s(),_=o(h);let f;const m=async()=>(!f&&g in d?f=typeof d[g]=="function"?f=await d[g]():f=d[g]:e!==null&&!f&&"web"in d&&(f=typeof d.web=="function"?f=await d.web():f=d.web),f),v=(S,y)=>{var E,C;if(_){const N=_==null?void 0:_.methods.find(z=>y===z.name);if(N)return N.rtype==="promise"?z=>t.nativePromise(h,y.toString(),z):(z,I)=>t.nativeCallback(h,y.toString(),z,I);if(S)return(E=S[y])===null||E===void 0?void 0:E.bind(S)}else{if(S)return(C=S[y])===null||C===void 0?void 0:C.bind(S);throw new iu(`"${h}" plugin is not implemented on ${g}`,ta.Unimplemented)}},w=S=>{let y;const E=(...C)=>{const N=m().then(z=>{const I=v(z,S);if(I){const X=I(...C);return y=X==null?void 0:X.remove,X}else throw new iu(`"${h}.${S}()" is not implemented on ${g}`,ta.Unimplemented)});return S==="addListener"&&(N.remove=async()=>y()),N};return E.toString=()=>`${S.toString()}() { [capacitor code] }`,Object.defineProperty(E,"name",{value:S,writable:!1,configurable:!1}),E},M=w("addListener"),R=w("removeListener"),A=(S,y)=>{const E=M({eventName:S},y),C=async()=>{const z=await E;R({eventName:S,callbackId:z},y)},N=new Promise(z=>E.then(()=>z({remove:C})));return N.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await C()},N},x=new Proxy({},{get(S,y){switch(y){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?A:M;case"removeListener":return R;default:return w(y)}}});return i[h]=x,c.set(h,{name:h,proxy:x,platforms:new Set([...Object.keys(d),..._?[g]:[]])}),x};return t.convertFileSrc||(t.convertFileSrc=h=>h),t.getPlatform=s,t.handleError=l,t.isNativePlatform=r,t.isPluginAvailable=a,t.registerPlugin=u,t.Exception=iu,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},k3=n=>n.Capacitor=B3(n),_h=k3(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ac=_h.registerPlugin;class Cd{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,t);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){const s=this.listeners[e];if(!s){if(i){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}s.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:i=>{this.notifyListeners(t,i)}}}unimplemented(e="not implemented"){return new _h.Exception(e,ta.Unimplemented)}unavailable(e="not available"){return new _h.Exception(e,ta.Unavailable)}async removeListener(e,t){const i=this.listeners[e];if(!i)return;const s=i.indexOf(t);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(i=>{this.notifyListeners(e,i)}))}}const $m=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),qm=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class H3 extends Cd{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=qm(s).trim(),r=qm(r).trim(),t[s]=r}),t}async setCookie(e){try{const t=$m(e.key),i=$m(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${s}; path=${r}; ${a};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}ac("CapacitorCookies",{web:()=>new H3});const G3=async n=>new Promise((e,t)=>{const i=new FileReader;i.onload=()=>{const s=i.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>t(s),i.readAsDataURL(n)}),V3=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[e[a]],s),{})},W3=(n,e=!0)=>n?Object.entries(n).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,X3=(n,e={})=>{const t=Object.assign({method:n.method||"GET",headers:n.headers},e),s=V3(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(n.data||{}))r.set(a,o);t.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(n.data))r.append(o,n.data[o]);t.body=r;const a=new Headers(t.headers);a.delete("content-type"),t.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t};class $3 extends Cd{async request(e){const t=X3(e,e.webFetchExtra),i=W3(e.params,e.shouldEncodeUrlParams),s=i?`${e.url}?${i}`:e.url,r=await fetch(s,t),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await G3(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const u={};return r.headers.forEach((h,d)=>{u[d]=h}),{data:l,headers:u,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}ac("CapacitorHttp",{web:()=>new $3});var Ym;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Ym||(Ym={}));var Km;(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Km||(Km={}));class q3 extends Cd{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}ac("SystemBars",{web:()=>new q3});var Hl;(function(n){n.Heavy="HEAVY",n.Medium="MEDIUM",n.Light="LIGHT"})(Hl||(Hl={}));var Zm;(function(n){n.Success="SUCCESS",n.Warning="WARNING",n.Error="ERROR"})(Zm||(Zm={}));const Y3=ac("Haptics",{web:()=>O3(()=>import("./web-DEulfAq6.js"),[],import.meta.url).then(n=>new n.HapticsWeb)}),K3=["projectile","missile","melee","tower-crash","ground-crash","mutual-crash","timeout"],na=["stationary","preEvading","moving","guarding","rushing"],H_=1/60,G_=3e5,Z3=3,J3=2,j3=200,Q3=1e4,eP=.05,tP=28.8,nP=48,iP=["light","strong","heavy"];function sP(n,e){const t=new URLSearchParams(n);if(t.get("sim")!=="1")return null;const i=(l,c,u,h)=>{const d=t.get(l);if(d===null||d==="")return c;const p=Number(d);return!Number.isInteger(p)||p<u||p>h?`${l}=${d} は ${u}〜${h} の整数で指定してください`:p},s=i("rank",0,0,e),r=i("seed",1,0,4294967295),a=i("battles",10,1,Q3),o=[s,r,a].find(l=>typeof l=="string");return o!==void 0?{ok:!1,error:o}:{ok:!0,params:{rank:s,seed:r,battles:a}}}const su=n=>n!==null&&n>=j3;function rP(n){return su(n.evadeElapsedMs)||su(n.jumpElapsedMs)||su(n.dashElapsedMs)?"preEvading":n.guarding?"guarding":n.rushing?"rushing":n.speed<J3?"stationary":"moving"}function aP(n,e){return!e&&n<=Z3}function oP(n){if(n.result!=="win"&&n.result!=="lose")return!1;const e=n.result==="win"?"player":"rival";return n.finishCause==="projectile"?n.shotsFired[e]>0&&n.shotsFired[e]<=n.volley[e]:n.finishCause==="missile"?n.missilesFired[e]>0&&n.missilesFired[e]<=n.volley[e]:!1}function lP(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function cP(n,e){const t=Math.hypot(e.x,e.y,e.z);if(t===0)return Math.hypot(n.x,n.y,n.z);const i=e.x/t,s=e.y/t,r=e.z/t,a=n.x*i+n.y*s+n.z*r;return Math.hypot(n.x-a*i,n.y-a*s,n.z-a*r)}function uP(n,e,t){if(n==="timeout")return"timeout";const i=n==="win"?"rival":n==="lose"?"player":t;return(i&&e[i])??"timeout"}function hP(n,e,t){const i=Math.max(e/2,e+Math.max(0,t));return i>0?n/i:1/0}function dP(n,e){return n&&e>eP}function fP(n){return n>=tP&&n<=nP}function pP(n,e,t){fP(e)&&(n.opportunities+=1,t&&(n.choseShoot+=1))}function mP(n,e){if(n!=="draw")return!1;const t=i=>i==="projectile"||i==="missile";return t(e.player)&&t(e.rival)}const Cn=()=>({player:0,rival:0}),Jm=()=>Object.fromEntries(na.map(n=>[n,{fired:0,hit:0}])),jm=()=>Object.fromEntries(na.map(n=>[n,{bursts:0,kills:0}])),Qm=n=>Object.fromEntries(na.map(e=>[e,{...n[e]}])),e0=n=>Object.fromEntries(na.map(e=>[e,{...n[e]}]));class gP{constructor(){Q(this,"shotsFired",Cn());Q(this,"projectileHits",Cn());Q(this,"nearMisses",Cn());Q(this,"missilesFired",Cn());Q(this,"missilesHit",Cn());Q(this,"missilesLost",Cn());Q(this,"meleeSwings",Cn());Q(this,"meleeHits",Cn());Q(this,"evadeActions",Cn());Q(this,"shotsByTargetState",{player:Jm(),rival:Jm()});Q(this,"burstsByTargetState",{player:jm(),rival:jm()});Q(this,"tumbles",Cn());Q(this,"bursts",[]);Q(this,"lastEvadeAt",{});Q(this,"causes",{});Q(this,"firstDestroyed",null);Q(this,"leadErr",{n:0,sum:0,rushingN:0,rushingSum:0});Q(this,"latSpeed",{melee:{n:0,sum:0},shooting:{n:0,sum:0}});Q(this,"firstShooter",null);Q(this,"firstShotRec",{by:null,distW:null,flightSec:null,targetWeaving:null});Q(this,"rivalBandShoot",{opportunities:0,choseShoot:0});Q(this,"fireControlEngagedFlag",!1);Q(this,"lampsUsed",Cn());Q(this,"landings",{light:0,strong:0,heavy:0});Q(this,"overheats",Cn());Q(this,"feints",Cn());Q(this,"baits",Cn());Q(this,"feintKillFlag",!1)}feint(e){this.feints[e]+=1}bait(e){this.baits[e]+=1}feintKill(){this.feintKillFlag=!0}overheat(e){this.overheats[e]+=1}lampUsed(e){this.lampsUsed[e]+=1}landing(e){this.landings[iP[e]]+=1}get hasFirstShot(){return this.firstShotRec.by!==null}firstShotKinematics(e){this.firstShotRec.by===null&&(this.firstShotRec={by:e.by,distW:e.distW,flightSec:hP(e.distW,e.projectileSpeed,e.targetClosingSpeed),targetWeaving:dP(e.targetRushing,e.targetTiltAngle)})}rivalDecision(e,t){pP(this.rivalBandShoot,e,t)}fireControlEngage(){this.fireControlEngagedFlag=!0}shot(e,t){this.shotsFired[e]+=1,this.shotsByTargetState[e][t].fired+=1,this.firstShooter===null&&(this.firstShooter=e)}shotKinematics(e){if(e.lockVel){const i=lP(e.lockVel,e.targetVel);this.leadErr.n+=1,this.leadErr.sum+=i,e.state==="rushing"&&(this.leadErr.rushingN+=1,this.leadErr.rushingSum+=i)}const t=this.latSpeed[e.targetWeapon];t.n+=1,t.sum+=cP(e.targetVel,e.shotVel)}projectileEnd(e,t,i,s){i?(this.projectileHits[e]+=1,t&&(this.shotsByTargetState[e][t].hit+=1)):aP(s,i)&&(this.nearMisses[e]+=1)}burstStart(e,t){return this.bursts.push({shooter:e,state:t,killed:!1}),this.burstsByTargetState[e][t].bursts+=1,this.bursts.length-1}burstKill(e,t){const i=this.bursts[t];!i||i.shooter!==e||i.killed||(i.killed=!0,this.burstsByTargetState[e][i.state].kills+=1)}tumble(e){this.tumbles[e]+=1}missileFired(e){this.missilesFired[e]+=1,this.firstShooter===null&&(this.firstShooter=e)}missileEnd(e,t){t?this.missilesHit[e]+=1:this.missilesLost[e]+=1}meleeSwing(e){this.meleeSwings[e]+=1}meleeHit(e){this.meleeHits[e]+=1}evade(e,t){this.evadeActions[e]+=1,this.lastEvadeAt[e]=t}msSinceEvade(e,t){const i=this.lastEvadeAt[e];return i===void 0?null:t-i}destroyed(e,t){this.causes[e]||(this.causes[e]=t,this.firstDestroyed===null&&(this.firstDestroyed=e))}finish(e){const t=s=>({...s}),i={rank:e.rank,seed:e.seed,result:e.result,durationSec:e.durationSec,finishCause:uP(e.result,this.causes,this.firstDestroyed),playerWeapon:e.playerWeapon,rivalWeapon:e.rivalWeapon,rivalName:e.rivalName,volley:t(e.volley),shotsFired:t(this.shotsFired),projectileHits:t(this.projectileHits),nearMisses:t(this.nearMisses),missilesFired:t(this.missilesFired),missilesHit:t(this.missilesHit),missilesLost:t(this.missilesLost),meleeSwings:t(this.meleeSwings),meleeHits:t(this.meleeHits),evadeActions:t(this.evadeActions),shotsByTargetState:{player:Qm(this.shotsByTargetState.player),rival:Qm(this.shotsByTargetState.rival)},burstsByTargetState:{player:e0(this.burstsByTargetState.player),rival:e0(this.burstsByTargetState.rival)},tumbles:t(this.tumbles),leadErr:{...this.leadErr},latSpeed:{melee:{...this.latSpeed.melee},shooting:{...this.latSpeed.shooting}},missedBursts:this.bursts.filter(s=>!s.killed).length,firstShooter:this.firstShooter,firstShot:{...this.firstShotRec},rivalWeaponKind:Ge[e.rivalWeapon].kind,rivalBandShoot:{...this.rivalBandShoot},doubleKill:mP(e.result,this.causes),fireControlEngaged:this.fireControlEngagedFlag,lampsUsed:t(this.lampsUsed),lampsLeft:e.lampsLeft?t(e.lampsLeft):{player:Math.max(0,hh-this.lampsUsed.player),rival:Math.max(0,hh-this.lampsUsed.rival)},landings:{...this.landings},overheats:t(this.overheats),feints:t(this.feints),baits:t(this.baits),feintKill:this.feintKillFlag};return{...i,oneBurstKill:oP(i)}}}const _P=(n,e)=>({fired:n,hit:e,rate:n>0?e/n:null}),cl=(n,e)=>({n,sum:e,mean:n>0?e/n:null}),xP=(n,e)=>({bursts:n,kills:e,rate:n>0?e/n:null});function vP(n){if(n.length===0)return null;const e=[...n].sort((i,s)=>i-s),t=Math.floor(e.length/2);return e.length%2===1?e[t]:(e[t-1]+e[t])/2}function MP(n,e){if(n.length===0)return null;const t=[...n].sort((s,r)=>s-r),i=Math.min(t.length,Math.max(1,Math.ceil(e/100*t.length)));return t[i-1]}function yP(n,e){const t=e.length;if(t===0)return null;const i=f=>e.filter(m=>m.result===f).length,s=f=>e.reduce((m,v)=>m+f(v),0),r=Object.fromEntries(K3.map(f=>[f,0]));for(const f of e)r[f.finishCause]+=1;const a=f=>Object.fromEntries(na.map(m=>{const v=s(M=>f(M).reduce((R,A)=>R+A[m].fired,0)),w=s(M=>f(M).reduce((R,A)=>R+A[m].hit,0));return[m,_P(v,w)]})),o=f=>Object.fromEntries(na.map(m=>{const v=s(M=>f(M).reduce((R,A)=>R+A[m].bursts,0)),w=s(M=>f(M).reduce((R,A)=>R+A[m].kills,0));return[m,xP(v,w)]})),l=e.filter(f=>f.result!=="timeout").map(f=>f.durationSec),c=i("win"),u=(f,m)=>e.filter(v=>v.firstShot.by===f).map(v=>m(v.firstShot)).filter(v=>v!==null),h=f=>{const m=e.filter(v=>v.rivalWeaponKind===f);return{player:m.filter(v=>v.firstShooter==="player").length,rival:m.filter(v=>v.firstShooter==="rival").length,none:m.filter(v=>v.firstShooter===null).length}},d=s(f=>f.rivalBandShoot.opportunities),p=s(f=>f.rivalBandShoot.choseShoot),g=(f,m)=>({player:s(v=>f(v).player)/m,rival:s(v=>f(v).rival)/m}),_=f=>({retreats:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].retreats)??0}),coolingRoutes:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coolingRoutes)??0}),coverArrivals:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coverArrivals)??0}),flanks:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].flanks)??0})});return{rank:n,battles:t,wins:c,losses:i("lose"),draws:i("draw"),timeouts:i("timeout"),winRate:c/t,avgDurationSec:s(f=>f.durationSec)/t,finishCauses:r,avgShotsFired:{player:s(f=>f.shotsFired.player)/t,rival:s(f=>f.shotsFired.rival)/t},avgNearMisses:{player:s(f=>f.nearMisses.player)/t,rival:s(f=>f.nearMisses.rival)/t},hitRateByTargetState:{player:a(f=>[f.shotsByTargetState.player]),rival:a(f=>[f.shotsByTargetState.rival]),all:a(f=>[f.shotsByTargetState.player,f.shotsByTargetState.rival])},oneBurstKills:e.filter(f=>f.oneBurstKill).length,duelTactics:{player:_("player"),rival:_("rival")},medianDurationSecDecided:vP(l),p90DurationSecDecided:MP(l,90),burstKillRateByTargetState:{player:o(f=>[f.burstsByTargetState.player]),rival:o(f=>[f.burstsByTargetState.rival]),all:o(f=>[f.burstsByTargetState.player,f.burstsByTargetState.rival])},avgTumbles:{player:s(f=>f.tumbles.player)/t,rival:s(f=>f.tumbles.rival)/t},leadErr:{all:cl(s(f=>f.leadErr.n),s(f=>f.leadErr.sum)),rushing:cl(s(f=>f.leadErr.rushingN),s(f=>f.leadErr.rushingSum))},latSpeed:{melee:cl(s(f=>f.latSpeed.melee.n),s(f=>f.latSpeed.melee.sum)),shooting:cl(s(f=>f.latSpeed.shooting.n),s(f=>f.latSpeed.shooting.sum))},missedBursts:s(f=>f.missedBursts),avgMissedBursts:s(f=>f.missedBursts)/t,firstShooter:{player:e.filter(f=>f.firstShooter==="player").length,rival:e.filter(f=>f.firstShooter==="rival").length,none:e.filter(f=>f.firstShooter===null).length},firstShotDistW:{player:u("player",f=>f.distW),rival:u("rival",f=>f.distW)},firstShotFlightSec:{player:u("player",f=>f.flightSec),rival:u("rival",f=>f.flightSec)},firstShotTargetWeaving:{player:e.filter(f=>f.firstShot.by==="player"&&f.firstShot.targetWeaving===!0).length,rival:e.filter(f=>f.firstShot.by==="rival"&&f.firstShot.targetWeaving===!0).length},firstShooterByRivalKind:{ranged:h("ranged"),melee:h("melee")},rivalBandShoot:{opportunities:d,choseShoot:p,rate:d>0?p/d:null},doubleKills:e.filter(f=>f.doubleKill).length,fireControlEngagedBattles:e.filter(f=>f.fireControlEngaged).length,lampsUsed:g(f=>f.lampsUsed,1),avgLampsUsed:g(f=>f.lampsUsed,t),lampsLeft:g(f=>f.lampsLeft,1),avgLampsLeft:g(f=>f.lampsLeft,t),overheats:g(f=>f.overheats??{player:0,rival:0},1),avgOverheats:g(f=>f.overheats??{player:0,rival:0},t),battlesWithOverheat:e.filter(f=>{var m,v;return(((m=f.overheats)==null?void 0:m.player)??0)+(((v=f.overheats)==null?void 0:v.rival)??0)>0}).length,landings:{light:s(f=>{var m;return((m=f.landings)==null?void 0:m.light)??0}),strong:s(f=>{var m;return((m=f.landings)==null?void 0:m.strong)??0}),heavy:s(f=>{var m;return((m=f.landings)==null?void 0:m.heavy)??0})},battlesWithStrongLanding:e.filter(f=>{var m,v;return(((m=f.landings)==null?void 0:m.strong)??0)+(((v=f.landings)==null?void 0:v.heavy)??0)>0}).length,feints:g(f=>f.feints??{player:0,rival:0},1),avgFeints:g(f=>f.feints??{player:0,rival:0},t),baits:g(f=>f.baits??{player:0,rival:0},1),avgBaits:g(f=>f.baits??{player:0,rival:0},t),feintKills:e.filter(f=>f.feintKill===!0).length}}function SP(n){return[...new Set(n.map(t=>t.rank))].sort((t,i)=>t-i).map(t=>yP(t,n.filter(i=>i.rank===t)))}class bP{constructor(){Q(this,"group",new Ct);Q(this,"weaponTip",new ft);Q(this,"fallen",!1)}get isFallen(){return this.fallen}setExpression(){}setFlash(){}setBank(){}setLean(){}setThruster(){}triggerSwing(){}setFallen(e){this.fallen=e}setCelebrate(){}setLocomotion(){}update(){}}class EP extends sg{add(...e){return this}remove(...e){return this}}function TP(){return{shadowMap:{enabled:!1,type:za},setPixelRatio(){},setSize(){},render(){}}}const AP=.35,wP=2;function t0(n,e){return e||n<=0}function V_(){return{active:!1,used:0}}function RP(n,e,t=wP){return n.active?e?n:{active:!1,used:n.used}:e&&n.used<t?{active:!0,used:n.used+1}:n}function CP(n){return n.realNow<n.hitstopUntil||n.realNow<n.gambitStopUntil?0:n.realNow<n.koSlowUntil?n.koSlowRate:n.decisiveSlow?AP:1}const n0=1800;function LP(n){return n>=1&&n<=20?String.fromCharCode(9312+n-1):`${n}.`}function PP(n,e){return`${LP(e)} ${$R(n)}`}function IP(n,e,t,i,s={x:0,y:0,visible:!1}){return s.x=i0((n.x+1)/2*e,i.x,e-i.x),s.y=i0((1-n.y)/2*t,i.y,t-i.y),s.visible=n.z<1,s}function i0(n,e,t){return t<e?(e+t)/2:Math.max(e,Math.min(t,n))}function W_(n,e,t){return Math.max(0,Math.min(1,(n-e)/Math.max(1,t-e)))}function DP(n){const e=Math.max(0,Math.min(1,n));return{width:.03+.12*e*e,opacity:.18+.72*e}}function NP(n,e,t,i,s){const r=Ge[n];return r.kind!=="ranged"?null:n==="missile"?{x:t.x,y:t.y,z:t.z}:r_(e,t,l_(i,s),r.projectileSpeed)}const xh=sP(location.search,Zs.length-1),Pt=xh!==null;let s0=0;function X_(n){if(Pt)return;const e=performance.now();if(!(e<s0)){s0=e+300;try{Y3.impact({style:n?Hl.Heavy:Hl.Medium}).catch(()=>{})}catch{}}}const $_="pocket-partner-save-v1",UP=["totalExp","level","training","trainingPool","energy","lastEnergyAt","bond"],q_=10;function Sl(n){const e=sd(null);return{config:e,coins:100,noLevelMigrated:!0,owned:[],wins:0,streak:0,bestStreak:0,lastVisit:n,lastReview:null,battleHistory:[],gambits:oh(),gambitOff:[],rangeBand:t_(e.weapon)}}function FP(){const n=Date.now(),e=localStorage.getItem($_);if(!e)return Sl(n);try{const t=JSON.parse(e),i={...Sl(n),...t,config:sd(t.config)};for(const r of UP)delete i[r];let s=t;return t.noLevelMigrated!==!0&&(s=UR(t,i.config.weapon),i.noLevelMigrated=!0),i.lastReview=WA(t.lastReview),i.battleHistory=Array.isArray(t.battleHistory)?t.battleHistory.slice(-q_):[],i.gambits=ow(s.gambits),i.gambitOff=qR(t.gambitOff,i.gambits),i.rangeBand=cw(s.rangeBand,i.config.weapon),i.coins+=SA(n-i.lastVisit).coins,i.lastVisit=n,i}catch{return Sl(n)}}const ut=Pt?Sl(Date.now()):FP();function Y_(){Pt||(ut.lastVisit=Date.now(),localStorage.setItem($_,JSON.stringify(ut)))}function Jt(n){const e=document.getElementById(n);if(!e)throw new Error(`要素 #${n} がありません`);return e}const K_=()=>Js(ut.wins);function Ld(n){document.body.dataset.phase=n}const Gr=rd;function bl(n,e){return AT(n.landTier,n.landAt,e)}const OP=600;let _t=null,ge=null,Pd=null;const Z_=n=>n.destroyed?0:1,It=n=>n.isPlayer?"player":"rival";function js(n,e,t){n.dashUntil=e+t,n.dashStartAt=e,n.dashFromRush=!1}const Ya=1,zP=2.4,vh=Math.round((Ya-.62)*Gr),La=n=>n.range+26+vh,ws=Ya/2,To=ch,BP=3,Id=1.6,li=1.5*1.4*Id,Mh=1.6*1.5*Id,ul=1.4*Id,kP=2.6,HP=55,At=1.35,J_=850,GP=2,VP=.5,r0=.16,WP=6,a0=.6,XP=L_(),$P=.12,qP=.0025,yh=600,Dd=3.4*li,nr=n=>Rn.clamp(n*2.1,3.2,6.4)*Mh,Ci=n=>Ge[n.cfg.weapon].move*n.perf.move,YP=2.5,Nd=3,KP=10;let De=null,dt=!1,St=0,Ud=!1,Vr=null,Wr=null,Mt=0,Fd=0,o0=0,Od=0;const ru=900,ZP=.3;let El=V_(),Pa=1;const zd=1200,Sh=zd+400;let ts=!1,j_=0,ti=0,Ao=0;const JP=150,Gl=Jt("arena"),cr=Pt?TP():new YE({canvas:Gl,antialias:!0,powerPreference:"high-performance"}),Q_=[1.5,1.25,1];let au=0;const ex=n=>Math.min(window.devicePixelRatio,Q_[n]),jP=!Pt&&!navigator.webdriver;cr.setPixelRatio(ex(0));cr.setSize(640,360,!1);const Qs=Pt?null:$2(In,cr.capabilities.getMaxAnisotropy()),yn=Qs?Qs.scene:new EP,he=Pt?null:new lC(yn,cr,"./",()=>St),xt=new Pn(50,640/360,.3,1400),fi=new P(-55,0,Br.z);let Ka=0;const Yt=new P(fi.x+4,1.4,fi.z+5),pn=new P(fi.x,1.5,fi.z);xt.position.copy(Yt);xt.lookAt(pn);let ar="immersive",wn=g_(0);const dn={meYaw:0,mePitch:0,foeYaw:0,foePitch:0};let Tl=0,hl=os.fovBase,Ia=0,Da=0,Al=0,Ir="",Dr=null,l0=0,c0=0,bh=0;const Ea=new P;function Bd(n){wn=JR(wn,n,Mt)}function tx(){if(!De)return;const[n,e]=De,t=$a(ei(n.pos),ei(e.pos)),i=$a(ei(e.pos),ei(n.pos));dn.meYaw=t.yaw,dn.mePitch=t.pitch,dn.foeYaw=i.yaw,dn.foePitch=i.pitch,Tl=Fi(n,e),Ia=0,Da=0,Al=n.altitude-e.altitude}const kd=Jt("fx-layer"),Eh=Jt("ko-hud"),ou=1800;let rs=0,Ys=null;function QP(n,e){return n.isPlayer?`ルール${e}`:"相手のルール"}function fo(n,e,t){if(Pt||Mt<rs)return;const i=document.createElement("div");i.className=`react-callout ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=e;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${n.cfg.name}：${t}`;const a=document.createElement("span");a.className="rc-tag",a.textContent=co[n.cfg.personality].label,r.appendChild(a),i.append(s,r),Hd(i)}function Hd(n){Mt<rs||(rs=Mt+ou,n.style.animationDuration=`${ou}ms`,Ys==null||Ys.remove(),kd.appendChild(n),Ys=n,window.setTimeout(()=>{n.remove(),Ys===n&&(Ys=null)},ou))}let ur=[],hr=[];const eI=Mo(3461207),nx=3531007,ix=16751164,ia=n=>n.isPlayer?nx:ix,po=14207928;function yt(n,e,t,i,s,r,a=!1,o){he&&(a?he.puffs(n,e,Math.max(1,Math.round(t*.6)),i,s*1.5,Math.max(.25,-r),1.1,.45):he.sparks(n,e,t,i*1.5,s*1.2,r+5))}function u0(n,e,t,i,s,r){he==null||he.puffJet(n,e,t,i,s,r,po)}function Ui(n,e,t,i,s,r,a,o){return he?he.flipbook(n,e,t,i,s,r,a,(o==null?void 0:o.opacity)??1,(o==null?void 0:o.riseSpeed)??0):!1}let oc=[];const wr=new P;function tI(n){n.brokenUp=!0,n.doll.group.visible=!1,n.flame&&(n.flame.group.visible=!1),n.guardMesh&&(n.guardMesh.visible=!1),Ns(n);const e=n.pos.clone();e.y+=1.2,he&&(he.flash(e,240,2,17,16773584,1),he.flipbook("explosion",e,1500,6.5,12,16777215,0)||he.flash(e,700,1.5,9,16742954,.9),he.flash(e,620,1.5,24,16767392,.85,.05),he.shock(n.pos.x,n.pos.z,900,3,30,16763274,.45),he.debris(e,14,n.vx*.3,n.vy*.3,n.vz*.3),he.sparks(e,16765562,36,13,900,9),he.puffs(e,1841689,8,3.2,2400,1.2,3.4,.7)),oc.push({f:n,nextSparkAt:St,landed:!1}),ti=Math.max(ti,.5),Ao=Mt,B_()}function sx(n,e){let t=0;for(const i of n)e(i)&&(n[t++]=i);n.length=t}function nI(n){for(const e of oc)!e.landed&&e.f.altitude<=0&&(e.landed=!0,wr.set(e.f.pos.x,.3,e.f.pos.z),yt(wr,16751164,14,3.2,520,6),yt(wr,2762276,6,1.6,1400,-.8,!0),he==null||he.shock(e.f.pos.x,e.f.pos.z,520,1.5,9,16756848,.4)),n>=e.nextSparkAt&&(e.nextSparkAt=n+(e.landed?240:50),wr.set(e.f.pos.x,e.f.pos.y+.3,e.f.pos.z),yt(wr,16752704,e.landed?1:2,.8,420,-1.5),e.landed||yt(wr,2762276,1,.4,900,-1,!0))}const Li=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z),Fi=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.altitude-e.altitude,n.pos.z-e.pos.z),iI=(n,e)=>Fi(n,e)*Gr,mo=(n,e,t)=>mA(Li(n,e)*Gr,t,n.altitude,e.altitude);function Rs(n,e,t=new P){return t.set(e.pos.x-n.pos.x,0,e.pos.z-n.pos.z),t.lengthSq()<1e-4?t.set(1,0,0):t.normalize()}const sI=new RegExp("\\p{Extended_Pictographic}\\p{Variation_Selector}?\\s*","gu");function lt(n,e){var s;if(Pt)return;const t=document.createElement("li");t.innerHTML=n.replace(sI,""),e&&(t.className=e);const i=Jt("battle-log");for(i.prepend(t);i.children.length>40;)(s=i.lastChild)==null||s.remove()}const sa=n=>n.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function lc(){if(Pt)return;if($l.length=0,wl[0]=wl[1]=null,!De){pl.replaceChildren();return}pl.innerHTML=De.map(t=>{const i=Array.from({length:p_},(s,r)=>`<i${r<t.lamp.lamps?' class="on"':""}></i>`).join("");return`<div class="unit ${t.isPlayer?"me":"foe"}${t.destroyed?" lost":""}"><div class="u-name"><span>${sa(t.cfg.name)}</span>${t.destroyed?"<b>撃破</b>":""}</div><div class="u-row"><span class="lamps" role="img" aria-label="灯 残り${t.lamp.lamps}">${i}</span><span class="heat" data-side="${It(t)}" role="img"><span class="heat-bar"><i></i></span><span class="heat-val"></span></span></div><div class="u-plan" aria-label="作戦"></div></div>`}).join("");const n=pl.querySelectorAll(".heat"),e=pl.querySelectorAll(".u-plan");for(let t=0;t<De.length;t++){wl[De[t].isPlayer?0:1]=e[t]??null,Wl(De[t]);const i=n[t],s=i.querySelector("i"),r=i.querySelector(".heat-val"),a={fighter:De[t],gauge:i,bar:s,value:r,heat:-1,hot:!1,overheated:!1};$l.push(a),wx(a)}}const lu=new P,h0=new P;function As(n,e,t){if(!he)return;const i=Math.max(1.4,t*.3);lu.set(n.pos.x,n.pos.y+1.2,n.pos.z),h0.copy(lu).addScaledVector(e,-i),he.streak(lu,h0,1.5,ia(n),260,.3)}function go(n,e){n.destroyed||(n.destroyed=!0,ge==null||ge.destroyed(It(n),e),n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),F_(!0),X_(!0),Mt>=o0&&(Fd=Mt+110,o0=Mt+450),ti=Math.max(ti,.32),Ao=Mt,lc())}function as(n,e){return n.brokenUp||e<n.tumbleUntil||n.overheated}function Gd(n,e,t,i){if(!dt||e.destroyed)return!1;const s=e.pos.clone();s.y=e.altitude+At;const r=Rs(n,e),a=2.8*GP;e.vx+=r.x*a,e.vz+=r.z*a,e.vy=Math.max(e.vy,2.4),he==null||he.flash(s,150,1.2,7,16777215,.95),Ui("impact",s,340,1.8,3.6,16769200),yt(s,6285567,12,2.6,480,6),yt(s,16757575,12,3.4,520,5);const o=DA(n.lastFeintCutAt,St);if(o&&(ge==null||ge.feintKill()),_t){const l=e.lastDecision;_t.hits.push({tMs:Math.round(St),attacker:It(n),missedReaction:!!l&&l.trigger!==null&&!l.reacted&&St-l.atMs<=OP,...o?{feintKill:!0}:{}})}return t(`${e.cfg.name} に命中 → <span class="dmg">撃破</span>`),go(e,i),!0}function rx(n,e){n.nextActAt=Math.max(n.nextActAt,e)+Pp(n.cfg.weapon)+$p(n.cfg.weapon,n.volley),n.attackReadyAt=n.nextActAt,n.lampBusyUntil=e+Pp(n.cfg.weapon)+$p(n.cfg.weapon,n.volley)}const rI=1.75;function Vl(n,e){return kR(n.pendingAttack!==null,n.lampBusyUntil,e)}function aI(n,e){if(n.destroyed||!GR(n.lamp,Vl(n,e),e))return;lc();const t=new P(n.pos.x,n.altitude+rI,n.pos.z);yt(t,16771496,5,1,380,-.4),he==null||he.flash(t,420,2.6,.6,16767370,.7,.07)}function ax(n,e,t,i,s){var u,h;const r=St;if(!HR(n.lamp,Vl(n,r),r))return!1;const a=VR({center:or(n),shotFrom:t,shotVel:i,vel:{x:n.vx,z:n.vz},altitude:n.altitude,bodyR:ws}),o=new P(n.pos.x,n.altitude+At,n.pos.z),l=Math.hypot(a.x-n.pos.x,a.z-n.pos.z);n.pos.x=a.x,n.pos.z=a.z,[n.vx,n.vz]=o_(n.vx,n.vz,a.dirX,a.dirZ,zR);const c=or(n);for(const d of ur)d.target===n&&(d.tgtPrev=c);return ge==null||ge.lampUsed(It(n)),Rh(n,r),Rh(e,r),yt(o,16771496,10,2.2,420,2),he==null||he.flash(o,360,.8,4.2,16767370,.85,.07),As(n,new P(a.dirX,0,a.dirZ),l/.3),fo(n,`${e.cfg.name}：${s}`,`灯を払って回避（残り${n.lamp.lamps}）`),(h=(u=n.doll).triggerEvade)==null||h.call(u,a.dirX,a.dirZ,r),O_(),lt(`🏮 ${n.cfg.name} は灯を払って ${e.cfg.name} の${s}をかわした（灯 残り${n.lamp.lamps}）`,"lamp"),lc(),Ch(n,"lamp",r),!0}function ox(n,e,t){if(n.doll.triggerSwing(t),!he)return;const i=Rs(n,e);he.slash(new P(n.pos.x+i.x*.3,n.pos.y+1.35,n.pos.z+i.z*.3),n.facing,n.isPlayer?12580095:16767408,240)}function Th(n,e,t,i,s,r=null){var d;const a=Ge[n.cfg.weapon];rx(n,t),cc=t,n.plan==="peek"&&(n.peekFired=!0),((d=n.engage)==null?void 0:d.kind)==="shoot"&&(n.engage=null);const o=s?"空中から":"",l=a.kind==="melee"?`${o}${a.label}の一撃`:`${o}${a.label}の射撃`,c=e.guarding&&!as(e,t),u=p=>lt(`${n.cfg.name} の${l} → ${p} ${i}`),h=ge&&a.kind==="ranged"?ge.burstStart(It(n),Ix(e,t)):void 0;n.cfg.weapon==="missile"?lI(n,e,i,h):a.kind==="ranged"?(lx(n,e,0,c,i,s,r,h),n.burst=n.volley>1?{foe:e,next:1,nextAt:t+a.volleyIntervalMs,guard:c,reasonHtml:i,airborne:s,lockVel:r,simBurst:h}:null):(C3(),ox(n,e,t),ge==null||ge.meleeSwing(It(n)),Gd(n,e,u,"melee")&&(ge==null||ge.meleeHit(It(n)))),e.guarding=!1,e.evading=!1}const or=n=>({x:n.pos.x,y:n.altitude+At,z:n.pos.z});function lx(n,e,t,i,s,r,a,o){var w,M;const l=Ge[n.cfg.weapon];U_(),n.isPlayer&&Bd("playerFire"),(M=(w=n.doll).notifyFire)==null||M.call(w,n.volley>1?.6:1);const c=new P;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(c):c.set(n.pos.x,n.altitude+At,n.pos.z);const u=or(e),h=l_(a,{x:e.vx,y:e.vy,z:e.vz}),d=r_(c,u,h,l.projectileSpeed),p=l.aim+n.perf.aim-Mw(t,n.skill),g=Yw(c,d,l.projectileSpeed,Xw(p),Math.random),_=n.isPlayer?10482175:16761466;Ui("muzzle",c,170,.9,1.8,_),he==null||he.flash(c,110,.8,2.6,_,.9);const f=n.volley>1?`（${t+1}/${n.volley}発目）`:"",m=`${r?"空中から":""}${l.label}の射撃${f}`,v=ge?Ix(e,St):void 0;ge&&v&&(Dx(n,e,St),ge.shot(It(n),v),ge.shotKinematics({lockVel:a,targetVel:{x:e.vx,y:e.vy,z:e.vz},shotVel:g,state:v,targetWeapon:Ge[e.cfg.weapon].kind==="melee"?"melee":"shooting"})),ur.push({pos:c,color:_,vel:g,traveled:0,owner:n,target:e,tgtPrev:u,guard:i,nearest:1/0,resolved:!1,label:m,reasonHtml:s,simState:v,simBurst:o})}function oI(n,e){const t=n.burst;if(!t)return;if(!dt||n.destroyed||as(n,e)){n.burst=null;return}const i=Ge[n.cfg.weapon].volleyIntervalMs;for(;n.burst&&e>=t.nextAt;)lx(n,t.foe,t.next,t.guard,t.reasonHtml,t.airborne,t.lockVel,t.simBurst),t.next+=1,t.nextAt+=i,t.next>=n.volley&&(n.burst=null)}function lI(n,e,t,i){var a,o;U_(),(o=(a=n.doll).notifyFire)==null||o.call(a,1.3);const s=new P;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(s):s.set(n.pos.x,n.altitude+At,n.pos.z);const r={x:e.pos.x,y:e.altitude+At,z:e.pos.z};Ui("muzzle",s,280,1.8,3.2,ia(n)),he==null||he.flash(s,160,1,4,ia(n),.9),Dx(n,e,St);for(const l of Cw(n.volley))ge==null||ge.missileFired(It(n)),hr.push({state:Lw({x:s.x,y:s.y,z:s.z},r,l.yaw,l.pitch),owner:n,target:e,nextSmokeAt:St,lostLogged:!1,reasonHtml:t,simBurst:i});lt(`🚀 ${n.cfg.name} はミサイル${n.volley}発を一斉発射！ ${t}`),n.isPlayer&&Bd("playerFire")}function cI(n){Ui("impact",n,420,1.8,3.8,16757575),he==null||he.flash(n,170,1,5.5,16769712,.85),yt(n,16757575,8,3.2,360,6),yt(n,10133158,4,1.2,600,-.8,!0)}const uI=new P;function hI(n,e){sx(hr,t=>{const i=t.target,s={x:i.pos.x,y:i.altitude+At,z:i.pos.z},r=t.state.pos;t.state=Dw(t.state,s,e);const a=t.state.pos;!t.state.locked&&!t.lostLogged&&(t.lostLogged=!0,dt&&!i.destroyed&&lt(`${i.cfg.name} はミサイルを振り切った`));let o=Yp(r,a,s,t.state.ageMs);if(o==="hit"&&dt&&!i.destroyed&&ax(i,t.owner,r,t.state.vel,"ミサイル")&&(o=Yp(r,a,or(i),t.state.ageMs)),o){const l=new P(a.x,Math.max(.2,a.y),a.z);return cI(l),o==="hit"?Gd(t.owner,i,u=>lt(`${t.owner.cfg.name} のミサイル → ${u} ${t.reasonHtml}`),"missile")&&(ge==null||ge.missileEnd(It(t.owner),!0),t.simBurst!==void 0&&(ge==null||ge.burstKill(It(t.owner),t.simBurst))):(ge==null||ge.missileEnd(It(t.owner),!1),o==="tower"&&dt&&lt(`${t.owner.cfg.name} のミサイルは塔に当たって爆発した`)),!1}return he&&n>=t.nextSmokeAt&&(t.nextSmokeAt=n+HP,he.puffs(uI.set(a.x,a.y,a.z),12106948,1,.25,620,.5,.75,.4)),!0})}function Nr(){!Pt&&eI()<.55&&O_()}function dI(n,e,t){const i=Ge[e.cfg.weapon].kind,s=hr.some(a=>a.owner===e&&a.target===n&&a.state.locked),r=e.pendingAttack!==null&&e.windupUntil>t||s;return{hpRatio:Z_(e),weaponKind:i,windingUp:r,windupKind:r?i:null,dashingToward:e.dashUntil>t&&e.rushUntil<=t&&e.vel.dot(Rs(e,n))>1,airborne:oo(e.altitude),guarding:e.guarding,tumbling:as(e,t),overheated:e.overheated}}const fI=2400,d0=.85,pI=300;function mI(n,e){return ni(n.pos.x,n.altitude+At,n.pos.z,e.pos.x,e.altitude+At,e.pos.z,To)===null}function cx(n,e,t){return ni(e.pos.x,e.altitude+At,e.pos.z,n.pos.x,t+At,n.pos.z,0)}function _o(n,e,t){const i=t===0?cx(n,e,t):null;return i&&Math.hypot(n.vx,n.vz)<=2?{point:{x:n.pos.x,z:n.pos.z},via:null,tower:i}:p2(n.pos,{x:e.pos.x,y:e.altitude+At,z:e.pos.z},t+At,ws)}function gI(n,e,t){const i=e.pendingAttack;if(!i||t>=e.windupUntil||Ge[e.cfg.weapon].kind!=="ranged"||i.start===n.seenWindupAt||(n.seenWindupAt=i.start,n.duelCover||n.engage&&t<n.engage.until||t<n.explicitActionUntil))return null;const s=n.heatCooling?0:n.altitude,r=_o(n,e,s),a=Js(ut.wins).index;return r&&Math.random()<d2(n.cfg.personality,a)?r:null}function Ah(n,e,t,i,s,r){n.lastDecision={trigger:s,reacted:s!==null,atMs:t},_t==null||_t.decisions.push({tMs:Math.round(t),actor:It(n),action:i,trigger:s,reacted:s!==null,reactionLine:r}),!n.isPlayer&&Ge[n.cfg.weapon].kind==="ranged"&&(ge==null||ge.rivalDecision(Fi(n,e),!1))}function wh(n,e,t,i,s,r,a){if(n.duelCover={route:t,cooling:i,holdAltitude:n.altitude,arriveBy:r+fI,waitUntil:null,waitMs:n.habit.coverWaitMs+(a?pI:0)},n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.jumpUntil=0,n.jumpAttackPending=!1,s&&n.duelTactics.retreats++,i&&n.duelTactics.coolingRoutes++,a==="in"){Ah(n,e,r,"cover",null,"塔の陰へ入る");return}const o=a?"撃ち終わり":s?"射撃の構え":"飛行熱が上昇",l=a?"塔の陰へ戻る":i?"遮蔽へ移動し冷却":"遮蔽へ退避";Ah(n,e,r,"cover",s?"windup_ranged":null,l),lt(`${n.cfg.name}：${o} → ${l}`,"reaction"),fo(n,s?`${e.cfg.name}：${o}`:o,l)}let cc=0;const wl=[null,null];function Wl(n){if(Pt)return;const e=wl[n.isPlayer?0:1];if(!e)return;const t=n.destroyed?"":n.planSince<0?"接近":g2[n.plan];e.textContent!==t&&(e.textContent=t)}function _I(n,e,t){return t===null?`${n.cfg.name}：作戦変更`:t.startsWith("相手")?t.replace("相手",e.cfg.name):t==="膠着"?t:`${n.cfg.name}：${t}`}function xI(n,e,t,i,s,r,a){n.plan=t,n.planUntil=r,n.planCounts[t]++,n.peekCovers=0,n.peekFired=!1;const o=Ge[n.cfg.weapon].kind==="ranged"?D2(t):null;if(o!==null?(n.manAltOffset=o,n.manAltAt=r):n.manAltAt=Math.min(n.manAltAt,s),Wl(n),a){const l=_I(n,e,i);lt(`<span class="trig">${sa(l)} →</span> ${sa(n.cfg.name)} は${um[t]}`,"reaction"),(i!==null||t!=="duel")&&fo(n,l,um[t])}if(t==="peek"){const l=_o(n,e,n.heatCooling?0:n.altitude);l&&(n.peekCovers=1,wh(n,e,l,n.heatCooling,!1,s,"in"))}}function vI(n,e,t){if(!n.manEngaged){n.planSince>=0&&(n.planSince=-1,n.plan="duel",n.planUntil=0,n.manAltAt=Math.min(n.manAltAt,t),Wl(n));return}if(n.planSince<0){n.planSince=t,n.planUntil=t+y2,Wl(n);return}if(t<n.planUntil||n.pendingAttack||n.duelCover||n.engage&&t<n.engage.until)return;const i=Ge[n.cfg.weapon].kind==="melee",s=T2({personality:n.cfg.personality,skill:n.skill,melee:i,current:n.plan,ownLamps:n.lamp.lamps,foeLamps:e.lamp.lamps,ownHeat:n.heat,foeHeat:e.heat,foeOverheated:e.overheated,foeHidden:!mI(n,e),coverNear:!i&&_o(n,e,n.heatCooling?0:n.altitude)!==null,stalledMs:t-Math.max(cc,n.planSince)},Math.random()),r=t+A2(s.plan,Math.random());xI(n,e,s.plan,s.reason,t,r,s.plan!==n.plan)}function Rh(n,e){n.planSince>=0&&(n.planUntil=Math.min(n.planUntil,e))}function MI(n,e,t){const i=n.duelCover;if(!i)return;const{route:s}=i;s.via&&Math.hypot(s.via.x-n.pos.x,s.via.z-n.pos.z)<=d0&&(i.route={...s,via:null});const r=i.route.via??s.point,a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=!i.route.via&&l<=d0&&cx(n,e,n.altitude)!==null,u=Math.hypot(n.vx,n.vz)<=2;if(i.waitUntil===null&&c&&u&&(i.waitUntil=t+i.waitMs,n.duelTactics.coverArrivals++),i.waitUntil===null?t>=i.arriveBy:t>=i.waitUntil&&(!i.cooling||!n.heatCooling||!c)){n.duelCover=null;return}if(i.waitUntil!==null||l<1e-6){n.vel.set(0,0,0);return}const h=Es(n.altitude),d=Math.sqrt(2*yl(n.altitude)*l)*.8,p=Math.min(nr(l)*Ci(n),d/h,l*Nd/h);n.vel.set(a/l*p,0,o/l*p)}function f0(n,e,t,i){var Y;const s=Ge[n.cfg.weapon],r=t>=n.nextActAt&&n.pendingAttack===null;n.nextActAt=Math.max(n.nextActAt,t+iT(n.cfg.weapon));const a=iI(n,e),o=dI(n,e,t),l=Z_(n),c=r?rw(n.gambits,{snap:o,distance:Fi(n,e),selfPos:{x:n.pos.x,z:n.pos.z},foePos:{x:e.pos.x,z:e.pos.z},selfAlt:n.altitude+At,foeAlt:e.altitude+At},n.gambitLastFired,t):null,u=c?n.gambitNo[c.rule.id]??n.gambits.indexOf(c.rule)+1:0;n.fireIntent=!c||c.action==="shoot",c&&(n.explicitActionUntil=n.nextActAt,n.duelCover=null,n.duelFlanking=!1,n.gambitLastFired[c.rule.id]=t,wD(n,c.rule,u));const h=c?jg(c.rule):null;if(n.engage&&t>=n.engage.until&&(n.engage=null),c&&n.engage&&n.engage.kind!=="shoot"&&(n.engage=null),c&&c.action==="shoot"&&h!==null&&(n.engage={kind:"shoot",range:h,until:t+Wc}),!c&&!n.engage){if(n.duelCover)return;const ne=n.heatCooling?i??_o(n,e,0):null,ce=i??ne;if(ce){wh(n,e,ce,ne!==null,i!==null,t);return}if(n.plan==="peek"&&n.peekFired&&n.peekCovers<P2){const ie=_o(n,e,n.heatCooling?0:n.altitude);if(ie){n.peekFired=!1,n.peekCovers++,wh(n,e,ie,n.heatCooling,!1,t,"back");return}}const $=e.guarding&&Fi(n,e)<=bo(n.cfg.weapon,n.fireBand,null)?m2(n.pos,e.pos,e.facing,n.strafeDir):0;if($){n.duelFlanking||(n.duelTactics.flanks++,Ah(n,e,t,"strafe","foe_guard","側面へ回り込む"),lt(`${n.cfg.name} はガードの側面へ回り込む`,"reaction"),fo(n,`${e.cfg.name}：ガード`,"側面へ回り込む")),n.duelFlanking=!0,n.strafeDir=$,n.guarding=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.manHold=Bl(n.cfg.weapon,n.rangeBand,null).hold;return}}const d=!c&&n.duelFlanking&&e.guarding;n.duelFlanking=!1;const p=((Y=n.engage)==null?void 0:Y.kind)==="shoot"?n.engage.range:null,g=!c&&!n.engage?I2(n.rangeBand,n.planSince>=0?n.plan:"duel",n.habit.holdBias,s.kind==="melee"):null,_=(g==null?void 0:g.band)??n.rangeBand,f=GA({distance:a,selfHpRatio:l,weapon:n.cfg.weapon,personality:n.cfg.personality,foe:o,rangeBand:_,engageRange:p,skillScale:n.skill},Math.random(),Math.random(),c?{gambit:c}:void 0),m=a/Gr,v=xw(f,{weapon:n.cfg.weapon,distWorld:m,band:n.fireBand,engageRange:p}),w=t<n.rushUntil;n.rushUntil=0;const M=pw(n.cfg.weapon,{inEnvelope:fw(n.cfg.weapon,m,n.fireBand,p),losClear:ni(n.pos.x,n.altitude+At,n.pos.z,e.pos.x,e.altitude+At,e.pos.z,To)===null,cooldownReady:r}),R=gw(v.decision,{weapon:n.cfg.weapon,fireReady:M,nowMs:t,counterUntil:n.counterUntil});n.counterUntil=R.counterUntil;const A=d&&(M||s.kind==="melee"&&mo(n,e,La(s))),x=A?void 0:R.moveAlong,S=A?{action:"shoot",reacted:!1,trigger:null,reason:"ガードの側面を取った",reasonParts:{}}:R.decision;ge&&!n.isPlayer&&s.kind==="ranged"&&ge.rivalDecision(m,S.action==="shoot"),(S.action==="evade"||x==="evade")&&(ge==null||ge.evade(It(n),t));const{action:y,reason:E}=S;y==="evade"||x==="evade"?Ch(n,"evade",t):y==="guard"&&Ch(n,"guard",t),y!=="guard"&&(n.guarding=!1),(y==="guard"||S.gambitLabel!==void 0&&y!=="evade"&&y!=="shoot")&&(n.evadeWin=null),n.lastDecision={trigger:S.trigger,reacted:S.reacted,atMs:t},_t==null||_t.decisions.push({tMs:Math.round(t),actor:It(n),trigger:S.trigger,reacted:S.reacted,action:y,...S.reasonParts.reaction?{reactionLine:S.reasonParts.reaction}:{},...S.gambitLabel?{gambitLabel:S.gambitLabel}:{}});const C=`<span class="reason">― ${E}</span>`,N=Rs(n,e),z=c&&(y==="strafe"||y==="evade")?c.rule.side:void 0;z&&(n.strafeDir=z==="right"?1:-1,n.manFlipAt=t+Sd(Math.random()));const I=()=>new P(-N.z,0,N.x).multiplyScalar(n.strafeDir),X=S.gambitLabel??null,H=!X&&S.reacted?S.trigger:null;H&&S.reasonParts.reaction&&fo(n,`${e.cfg.name}：${Fp[H]}`,S.reasonParts.reaction);const B=ne=>X?lt(`<span class="trig">⚙ ${QP(n,u)}「${sa(X)}」発動 →</span> ${ne}`,"gambit"):H?lt(`<span class="trig">${e.cfg.name}：${Fp[H]} →</span> ${ne}`,"reaction"):lt(ne),te=Li(n,e);y!=="guard"&&y!=="shoot"&&(n.retreatUntil=0);const O=Ci(n),k=Bl(n.cfg.weapon,_,p);if(n.manHold=(g==null?void 0:g.hold)??k.hold,y==="approach"&&v.rush)n.rushUntil=n.nextActAt+150,n.dashUntil=n.rushUntil,n.dashFromRush=!0,n.dashStop=Lr(n.cfg.weapon,_,p,te),n.manHold=n.dashStop,n.vel.copy(N).multiplyScalar(sh()*O),w||(As(n,N,sh()*O),Nr(),B(`${n.cfg.name} はブーストで一気に詰める ${C}`));else if(y==="approach"){const ne=nr(te)*O;n.vel.copy(N).multiplyScalar(ne),js(n,t,260),n.dashStop=h??(g&&s.kind==="ranged"?g.hold:Lr(n.cfg.weapon,_,p,te)),n.manHold=n.dashStop,As(n,N,ne),Nr(),B(`${n.cfg.name} はダッシュで近づいた ${C}`)}else if(y==="strafe"){!z&&Math.random()<.3&&(n.strafeDir=n.strafeDir*-1);const ne=h===null?.8:Rn.clamp((te-h)*1.6,-3.1,3.1);n.vel.copy(I().multiplyScalar(3.1*ul*O).addScaledVector(N,ne*ul*O)),js(n,t,200),n.dashStop=h??Lr(n.cfg.weapon,_,p),h!==null&&(n.manHold=h),Nr(),B(`${n.cfg.name} は横に回り込んだ ${C}`)}else if(y==="jump"){if(n.jumpUntil=t+J_,n.vel.addScaledVector(N,(s.kind==="melee"?3.1:1.1)*Mh*O),n.jumpAttackPending=!0,js(n,t,200),n.dashStop=Lr(n.cfg.weapon,_,p),n.altitude<.3){const ne=n.pos.clone();ne.y=.12,yt(ne,15261394,6,1.2,380,-.6,!0)}B(`${n.cfg.name} は高く跳んだ！ ${C}`)}else if(y==="retreat")n.manHold=h??k.far,h!==null&&te>=h?n.vel.copy(I().multiplyScalar(.9*li*O)):(n.vel.copy(N).multiplyScalar(-3.4*li*O).addScaledVector(I(),.9*li*O),h!==null&&(n.retreatTo=h,n.retreatUntil=t+yh)),B(`${n.cfg.name} は後方へステップした ${C}`);else if(y==="cover"){const ne=h??gA,ce=xA(n.pos,e.pos,ne);ce?(n.engage={kind:"cover",range:ne,until:t+Wc,point:ce},m0(n,ce,t,0),B(`${n.cfg.name} は壁陰に隠れた ${C}`)):(n.vel.copy(N).multiplyScalar(-3.4*li*O).addScaledVector(I(),.9*li*O),B(`${n.cfg.name} は隠れる壁が無く、後方へステップした ${C}`))}else if(y==="corner"){const ne=gd(n.rangeBand,n.cfg.weapon),ce=h??(ne.min+ne.max)/2;n.engage={kind:"corner",range:ce,until:t+Wc},m0(n,Hg(e.pos,ce),t,ce),B(`${n.cfg.name} は${e.cfg.name}を壁際に追い込む ${C}`)}else if(y==="evade")p0(n,N,t,z),Math.random()<.5&&(n.vy=Math.max(n.vy,1.9)),n.evading=!0,B(`${n.cfg.name} は横っ跳びで射線を外す ${C}`);else if(y==="guard")n.facing=Math.atan2(N.x,N.z),n.guarding=!0,B(`${n.cfg.name} は防御態勢 ${C}`);else{const ne=p!==null?nc(n.cfg.weapon,p):null,ce=ne!==null?So(n.cfg.weapon,n.fireBand,p):null;if(ne!==null&&(n.manHold=ne),s.kind==="melee"&&!mo(n,e,La(s))){n.retreatUntil=0;const $=nr(te)*O;n.vel.copy(N).multiplyScalar($).addScaledVector(I(),.7*Mh*O),js(n,t,260),n.dashStop=ne!==null?Math.min(ne,jr("melee")):jr("melee");const ie=FA(La(s)/Gr,Ge[e.cfg.weapon].kind==="melee"?La(Ge[e.cfg.weapon])/Gr:null);te>ie&&Math.random()<n.feintRate&&(n.dashStop=ie,n.manHold=ie,n.feint={kind:"melee",start:t,cutAt:t+Up,cut:!1,baited:null,recIdx:-1},n.nextActAt=Math.max(n.nextActAt,t+Up)),As(n,N,$),B(`${n.cfg.name} は間合いを詰めた ${C}`)}else if(s.kind==="ranged"&&ne!==null&&ce&&m>ce.max){n.retreatUntil=0;const $=nr(te)*O;n.vel.copy(N).multiplyScalar($),js(n,t,260),n.dashStop=ne,As(n,N,$),Nr(),B(`${n.cfg.name} は間合い${ne.toFixed(1)}mまで詰める ${C}`)}else if(s.kind==="ranged"&&ne!==null&&ce&&m<ce.min)n.vel.copy(N).multiplyScalar(-3.4*li*O),n.retreatTo=ne,n.retreatUntil=t+yh,B(`${n.cfg.name} は間合い${ne.toFixed(1)}mまで下がる ${C}`);else{if(x==="evade"?p0(n,N,t,void 0):x==="strafe"?n.vel.copy(I().multiplyScalar(3.1*ul*O).addScaledVector(N,.8*ul*O)):x==="retreat"&&(n.vel.copy(N).multiplyScalar(-3.4*li*O).addScaledVector(I(),.9*li*O),n.manHold=k.far),H||X||R.override||A){const $=x==="retreat"?"下がりながら狙いを定めた":x?"動きながら狙いを定めた":"狙いを定めた";B(`${n.cfg.name} は${s.kind==="melee"?"踏み込んで構えた":$} ${C}`)}dx(n,e,t,C,oo(n.altitude))}}g&&s.kind==="ranged"&&(y==="retreat"||x==="retreat")&&(n.manHold=Math.min(n.manHold,g.hold+yI))}const yI=4;function SI(n,e,t){if(Ge[n.cfg.weapon].kind!=="ranged"||e.destroyed)return!1;const i=t<n.rushUntil&&!n.manEngaged;if(!i)return!1;const s=Fi(n,e),r=e.pos.x-n.pos.x,a=e.altitude-n.altitude,o=e.pos.z-n.pos.z,l=s>1e-6?((n.vx-e.vx)*r+(n.vy-e.vy)*a+(n.vz-e.vz)*o)/s:0,c=TR(ER(n.rangeBand.max),l,S_(n.cfg.weapon));if(s>c||!AR({weapon:n.cfg.weapon,approaching:i,intent:n.fireIntent,windingUp:n.pendingAttack!==null,tumbling:as(n,t),cooldownReady:t>=n.attackReadyAt,distWorld:s,lockRange:c,losClear:ni(n.pos.x,n.altitude+At,n.pos.z,e.pos.x,e.altitude+At,e.pos.z,To)===null}))return!1;const h='<span class="reason">― 射程に入る瞬間に合わせて溜める</span>';return lt(`${n.cfg.name} は詰めながら狙いを定めた ${h}`),dx(n,e,t,h,oo(n.altitude)),ge==null||ge.fireControlEngage(),!0}function p0(n,e,t,i){const s=vR(t,Math.random(),Math.random(),i);n.evadeWin=s;const r=Ci(n),a=new P(-e.z,0,e.x).multiplyScalar(s.side),o=N2(n.cfg.personality,Math.random());n.evadeLean=De&&o>0&&Li(n,De[0]===n?De[1]:De[0])<U2?0:o;const l=b_(e.x,e.z,s.side,n.evadeLean);n.vel.set(l.x,0,l.z).multiplyScalar(d_(r,Es(n.altitude))),[n.vx,n.vz]=o_(n.vx,n.vz,a.x,a.z,Md*r),n.strafeDir=s.side===1?-1:1,n.manFlipAt=s.untilMs+Sd(Math.random())}function m0(n,e,t,i){const s=new P(e.x-n.pos.x,0,e.z-n.pos.z),r=s.length();if(r<1e-6)return;s.divideScalar(r);const a=Ci(n);if(r>YP){const o=nr(r)*a;n.vel.copy(s).multiplyScalar(o),js(n,t,260),n.dashStop=i,As(n,s,o),Nr()}else n.vel.copy(s).multiplyScalar(Math.min(Dd*a,r*Nd))}function bI(n,e,t,i){const s=n.engage;if(!s||s.kind==="shoot")return;const r=s.kind==="cover"&&s.point?s.point:Hg(e.pos,s.range),a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=(t<n.dashUntil?nr(l):Dd)*Ci(n),u=Math.min(c,l*Nd),h=l>1e-6?a/l*u:0,d=l>1e-6?o/l*u:0,p=Math.min(1,i*KP);n.vel.x+=(h-n.vel.x)*p,n.vel.z+=(d-n.vel.z)*p}const ux=450;function EI(n,e=1,t=ux){he==null||he.shock(n.pos.x,n.pos.z,t,e*1.2,e*4.8,po,.4)}const TI={0:{count:7,speed:1.3,ring:1,ringMs:ux},1:{count:12,speed:1.9,ring:1.6,ringMs:520},2:{count:20,speed:2.8,ring:2.4,ringMs:650}},AI=.09,wI=.25,RI=5,CI=80,LI=.82,PI=3,II=50;function g0(n,e,t){const i=Cr(e);i===0||n.destroyed||bl(n,t).tier>i||(n.landTier=i,n.landAt=t,!ge&&(P3(i),i===2&&(ti=Math.max(ti,AI),Ao=Mt)))}function hx(n,e){const t=TI[Cr(e)],i=n.pos.clone();i.y=.12,yt(i,po,t.count,t.speed,420,-.6,!0),EI(n,t.ring,t.ringMs)}function DI(n,e){if(ge||n.altitude>wI||e<n.groundDustAt)return;const t=Math.hypot(n.vx,n.vz);if(t<PI)return;const i=Es(n.altitude),s=n.vel.x*i,r=n.vel.z*i,a=Math.hypot(s,r),o=n.pos.clone();if(o.y=.1,(a>.5?(n.vx*s+n.vz*r)/(t*a):-1)<LI){let c=n.vx,u=n.vz;if(a>.5){const h=s/a,d=r/a,p=n.vx*h+n.vz*d,g=n.vx-p*h,_=n.vz-p*d;Math.hypot(g,_)>=.3*t&&(c=g,u=_)}u0(o,c,u,3,2.2+t*.08,520),n.groundDustAt=e+II;return}t<RI||(u0(o,-n.vx,-n.vz,1,.9,380),n.groundDustAt=e+CI)}function dx(n,e,t,i,s){n.pendingAttack={target:e,reasonHtml:i,airborne:s,start:t,lockVel:{x:e.vx,y:e.vy,z:e.vz}};const r=n.feint,a=r&&r.cut?UA({baited:r.baited!==null,cutAtMs:r.cutAt,startMs:t}):1;a!==1&&(n.feint=null);const o=S_(n.cfg.weapon)*a;n.windupUntil=t+o,Ge[n.cfg.weapon].kind==="ranged"&&Math.random()<n.feintRate&&(n.feint={kind:"ranged",start:t,cutAt:LA(t,o,Math.random()),cut:!1,baited:null,recIdx:-1}),R3(o),!n.isPlayer&&Ge[n.cfg.weapon].kind==="ranged"&&D3()}function Ns(n){n.feint&&n.feint.kind==="ranged"&&!n.feint.cut&&(n.feint=null),n.pendingAttack=null}function NI(n,e){const t=n.pendingAttack;if(Ns(n),!t||!dt||n.destroyed)return;const i=t.target,s=Ge[n.cfg.weapon];if(s.kind==="melee"&&!mo(n,i,La(s))){z_(),ox(n,i,e),ge==null||ge.meleeSwing(It(n)),rx(n,e),cc=e,lt(`${n.cfg.name} の${s.label}は空を切った ${t.reasonHtml}`);return}Th(n,i,e,t.reasonHtml,t.airborne,t.lockVel)}const UI=5,FI=3,OI=1400;function zI(n,e,t){var a;const i=n.feint;if(!i||i.cut)return;i.cut=!0,n.lastFeintCutAt=t;let s="踏み込みを止めた";if(i.kind==="ranged"){Ns(n);const o=Rs(n,e),l=Li(n,e),c=Ci(n),u=PA({distW:l,holdDist:n.manHold,losClear:ni(n.pos.x,n.altitude+At,n.pos.z,e.pos.x,e.altitude+At,e.pos.z,To)===null});n.rushUntil=0,n.evadeWin=null,n.retreatUntil=0;const h=nr(l)*c,d=F2(n.cfg.personality,Math.random());if(d==="back"){const p=new P(-o.z,0,o.x).multiplyScalar(n.strafeDir);n.vel.copy(o).multiplyScalar(-3.4*li*c).addScaledVector(p,.9*li*c),n.dashStop=0,n.manHold=Bl(n.cfg.weapon,n.rangeBand,null).far,n.retreatTo=n.manHold,n.retreatUntil=t+yh,s="下がって誘う"}else if(u==="forward")n.vel.copy(o).multiplyScalar(h),n.dashStop=Lr(n.cfg.weapon,n.rangeBand,((a=n.engage)==null?void 0:a.kind)==="shoot"?n.engage.range:null,l),As(n,o,h),s="間合いを詰め直す";else{n.strafeDir=n.strafeDir*-1;const p=new P(-o.z,0,o.x).multiplyScalar(n.strafeDir);n.vel.copy(p).multiplyScalar(h),n.dashStop=0,As(n,p,h),s="横へ切り返した"}d==="up"&&(n.vy=Math.max(n.vy,UI),n.manAltOffset=FI,n.manAltAt=t+OI,s+="、上へ抜けた"),js(n,t,260),Nr(),n.nextActAt=Math.max(n.nextActAt,t+Np),n.attackReadyAt=Math.max(n.attackReadyAt,t+Np)}ge==null||ge.feint(It(n)),_t&&(_t.feints??(_t.feints=[]),i.recIdx=_t.feints.length,_t.feints.push({tMs:Math.round(t),actor:It(n),kind:i.kind,...i.baited?{baited:i.baited}:{}}));const r=i.kind==="ranged"?"溜め":"踏み込み";lt(`🎭 ${n.cfg.name} の${r}はフェイントだった → ${s}`,"feint"),i.baited&&fx(n,e,i.baited)}function Ch(n,e,t){var a;if(!De)return;const i=De[0]===n?De[1]:De[0],s=i.feint;if(!s||s.baited||i.destroyed||!IA(s.start,s.cutAt,t)||(s.baited=e,ge==null||ge.bait(It(i)),!s.cut))return;const r=(a=_t==null?void 0:_t.feints)==null?void 0:a[s.recIdx];r&&(r.baited=e),fx(i,n,e)}function fx(n,e,t){if(lt(`<span class="trig">🎭 フェイント成立</span> ${e.cfg.name} の${Op[t]}を誘発`,"feint"),Pt||Mt<rs)return;const i=document.createElement("div");i.className=`react-callout feint ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=`${n.cfg.name}：フェイント成立`;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${e.cfg.name}の${Op[t]}を誘発`,i.append(s,r),Hd(i)}function BI(n){if(Pt){dt=!1,Pd=n;return}const e=n==="win",t=n==="draw";dt=!1;const i=Jt("btn-battle");if(!De){i.hidden=!1;return}const[s,r]=De,a=e?s:r,o=e?r:s;Ud=!0,Vr=a,Wr=o,bh=Math.atan2(a.pos.x-o.pos.x,a.pos.z-o.pos.z)+.9,Bd("ko"),Ns(s),Ns(r),Od=Mt+ru,Eh.classList.add("show"),I3(),X_(!0),a.guarding=!1,a.evading=!1,o.guarding=!1,o.evading=!1,t||a.doll.setCelebrate(!0);for(const u of t?[s,r]:[o])if(pA(u.altitude))lt(`💥 ${u.cfg.name} は高度 ${u.altitude.toFixed(1)} で空中分解した！`,"impact"),tI(u);else{u.tumbleUntil=0,u.doll.setFallen(!0),u.doll.setExpression("serious");const h=u.pos.clone();h.y+=.9,yt(h,16757575,22,5,700,6),yt(h,1841689,8,1.6,1800,-1,!0),Ui("impact",h,520,2.4,5.2,16761466),he==null||he.flash(h,220,1.5,11,16773584,.95),he==null||he.shock(u.pos.x,u.pos.z,700,2,18,16763274,.45),B_()}const l=CR(e,K_().index);if(ut.coins+=l.coins,e){ut.wins+=1,ut.streak+=1,ut.bestStreak=Math.max(ut.bestStreak,ut.streak);const u=RR(ut.owned,Math.random());u.droppedId?ut.owned.push(u.droppedId):u.bonusCoins>0&&(ut.coins+=u.bonusCoins)}else ut.streak=0;const c=e?"勝利":t?"引き分け":"敗北";if(lt(e?"バトル終了：勝利":t?"バトル終了： 相打ちで引き分け":"バトル終了： 敗北"),_t){_t.result=n,_t.durationMs=Math.round(St);const u=XA(_t);ut.lastReview=_t,ut.battleHistory=[...ut.battleHistory??[],{rivalName:_t.rivalName,result:_t.result,at:Date.now(),reactionsHit:u.reactionsHit,reactionsTotal:u.reactionsTotal}].slice(-q_),_t=null}Y_(),yx(),window.setTimeout(()=>{Eh.classList.remove("show");const u=Jt("battle-result");u.textContent=c,u.dataset.outcome=n,Ld("result"),N3(e),i.textContent="再戦",i.hidden=!1},ar==="immersive"?ru+os.killcamHoldMs:ru)}const _0=["#ff5a5a","#3fd0ff","#ffcf3a","#7cff6b","#c77dff","#ff8ad8"],x0=["plain","stripe","dot","check"];function kI(n){let e=0;for(const t of n)e=e*31+t.charCodeAt(0)>>>0;return{eyeColor:_0[e%_0.length],outfitPattern:x0[(e>>>3)%x0.length]}}const Xr=1.3,px=1.35,dl=4;function HI(n){const e=Array.from({length:dl},()=>new vt(0,1,0,-1)),t={value:0},i={value:1},s={uTime:t,uCameraFade:i,uPhase:{value:n?0:Math.PI},uColor:{value:new ye(10474751)},uHits:{value:e}},r=`
    uniform float uTime;
    uniform float uPhase;
    uniform vec4 uHits[${dl}];
  `,a=new Wn({uniforms:s,transparent:!0,blending:Ti,depthWrite:!1,side:jn,forceSinglePass:!0,vertexShader:`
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
        for (int i = 0; i < ${dl}; i++) {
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
    `}),o=new qe(new Ji(Xr,24,16),a);o.visible=!1;const l=144,c=new Float32Array(l*3),u=Math.PI*(3-Math.sqrt(5));for(let p=0;p<l;p++){const g=1-2*(p+.5)/l,_=p*u,f=Xr+.06*Math.sin(p*13.7),m=Math.sqrt(1-g*g)*f;c.set([Math.cos(_)*m,g*f,Math.sin(_)*m],p*3)}const h=new ln;h.setAttribute("position",new Dn(c,3)),h.boundingSphere=new _i(new P,Xr+.5);const d=new Jh(h,new Wn({uniforms:s,transparent:!0,blending:Ti,depthWrite:!1,vertexShader:`
      ${r}
      varying float vOpacity;

      void main() {
        float motion = uTime * 0.23 + uPhase;
        float wobble = sin(dot(position, vec3(16.0, 23.0, 11.0)) + motion * 3.0);
        vec3 dir = normalize(position);
        dir.xz = mat2(cos(motion), sin(motion), -sin(motion), cos(motion)) * dir.xz;
        dir = normalize(dir + vec3(0.012 * wobble, 0.016 * wobble, 0.0));
        float scatter = 0.0;
        for (int i = 0; i < ${dl}; i++) {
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
    `}));return o.add(d),{mesh:o,points:d,time:t,cameraFade:i,hits:e,nextHit:0}}function v0(n,e,t,i){var _,f,m;const s=e?1:Vg(Js(ut.wins).index),r=yA(n.personality,s),a=Pt?new bP:new gh;(_=a.applyConfig)==null||_.call(a,n),a.group.position.copy(t),a.group.rotation.y=i,yn.add(a.group);const o=Pt?null:HI(e),l=(o==null?void 0:o.mesh)??null;l&&yn.add(l);const c=Pt?null:E_();c&&(c.position.set(t.x,.012,t.z),yn.add(c));const u=he?he.makeFlame(e?nx:ix):null;u&&yn.add(u.group),e||(f=a.setTeamTint)==null||f.call(a,16763304),(m=a.setTeamRim)==null||m.call(a,e?P_:u3);const h=e?{...ut.rangeBand}:yR(Js(ut.wins).index,n.weapon),d=e?{...h}:SR(h,n.weapon),p=e?YR(ut.gambits,ut.gambitOff).map(({rule:v,no:w})=>({rule:{...v},no:w})):aw(Js(ut.wins).index).map((v,w)=>({rule:v,no:w+1})),g={cfg:n,perf:r,skill:s,destroyed:!1,isPlayer:e,guarding:!1,evading:!1,nextActAt:St+(e?400:650),doll:a,guardMesh:l,guardField:o,pos:t.clone(),vel:new P,vx:0,vz:0,altitude:t.y,vy:0,thrust:0,tiltPitch:0,tiltRoll:0,flame:u,flameLen:0,facing:i,strafeDir:e?1:-1,jumpAttackPending:!1,jumpUntil:0,dashUntil:0,glow:0,contactShadow:c,windupUntil:0,pendingAttack:null,lastDecision:null,gambits:p.map(v=>v.rule),gambitNo:Object.fromEntries(p.map(v=>[v.rule.id,v.no])),gambitLastFired:{},rangeBand:h,fireBand:d,engage:null,dashStop:Lr(n.weapon,h),retreatTo:0,retreatUntil:0,counterUntil:0,rushUntil:0,volley:e?Xp(n.weapon):Xp(n.weapon,Js(ut.wins).index),burst:null,tumbleUntil:0,tumbleSpin:0,brokenUp:!1,manEngaged:!1,manFlipAt:0,rushTiltIn:!1,manHold:Bl(n.weapon,h).hold,manBaseAlt:null,manAltOffset:0,manAltAt:0,evadeWin:null,dashStartAt:0,dashFromRush:!1,fireIntent:!0,attackReadyAt:0,lamp:BR(St),lampBusyUntil:0,landTier:0,landAt:0,groundDustAt:0,heat:0,overheated:!1,heatCooling:!1,heatFxAt:0,duelCover:null,duelFlanking:!1,seenWindupAt:-1/0,explicitActionUntil:0,duelTactics:{retreats:0,coolingRoutes:0,coverArrivals:0,flanks:0},habit:Ed[n.personality],plan:"duel",planUntil:0,planSince:-1,planCounts:{duel:0,press:0,kite:0,peek:0,orbit:0,high:0},peekCovers:0,peekFired:!1,evadeLean:0,feintRate:e?Ip(n.personality):Ip(n.personality,Js(ut.wins).index),feint:null,lastFeintCutAt:-1/0};return a instanceof gh&&(a.onFail=()=>{if(g.doll!==a)return;yn.remove(a.group);const v=new z2(n);v.group.visible=!g.brokenUp,v.group.position.copy(g.pos),v.group.rotation.y=g.facing,yn.add(v.group),g.doll=v}),g}function mx(){if(De)for(const n of De){if(yn.remove(n.doll.group),n.guardField){const{mesh:e,points:t}=n.guardField;yn.remove(e),e.material.dispose(),e.geometry.dispose(),t.material.dispose(),t.geometry.dispose()}n.contactShadow&&(yn.remove(n.contactShadow),n.contactShadow.geometry.dispose(),n.contactShadow.material.dispose()),n.flame&&(yn.remove(n.flame.group),n.flame.dispose()),Ns(n)}ur=[],hr=[],oc=[],he==null||he.reset(),De=null,Ud=!1,Vr=null,Wr=null,kd.innerHTML="",Ys=null,rs=0,Eh.classList.remove("show"),Fd=0,Od=0,ti=0,ID(),ts=!1}let gx=640,_x=360;function Vd(){const n=Gl.clientWidth,e=Gl.clientHeight;n<2||e<2||(gx=n,_x=e,cr.setSize(n,e,!1),xt.aspect=n/e,xt.updateProjectionMatrix())}Pt||new ResizeObserver(Vd).observe(Gl);const Rl=Jt("btn-cam-mode");function xx(){const n=ar==="immersive";Rl.textContent=n?"臨場感":"俯瞰",Rl.setAttribute("aria-pressed",String(n)),Rl.setAttribute("aria-label",n?"カメラ: 臨場感（タップで俯瞰に切替）":"カメラ: 俯瞰（タップで臨場感に切替）")}Rl.addEventListener("click",()=>{k_(),ar=ar==="immersive"?"overview":"immersive",tx(),Ir="",Dr=null,De&&(Ka=(De[0].pos.y+De[1].pos.y)/2),xx()});xx();const vx=Jt("btn-mute");function Mx(){const n=N_();vx.setAttribute("aria-pressed",String(n))}Mx();vx.addEventListener("click",()=>{D_(),A3(!N_()),Mx(),k_()});let Cs=null,Ss=null;function GI(){if(Pt||Cs)return;const n=new gh;n.applyConfig(ut.config),n.group.position.copy(fi),n.group.rotation.y=Math.PI/2,yn.add(n.group),Cs=n,Ss=E_(),Ss.position.set(fi.x,.012,fi.z),yn.add(Ss)}function VI(){Cs&&yn.remove(Cs.group),Cs=null,Ss&&(yn.remove(Ss),Ss.geometry.dispose(),Ss.material.dispose(),Ss=null)}function yx(){Pt||(Jt("stat-rank").textContent=K_().rank.name,Jt("stat-wins").textContent=String(ut.wins),Jt("stat-streak").textContent=String(ut.streak),Jt("stat-streak-cell").hidden=ut.streak<=1)}const fl=Jt("intro-banner");function WI(n,e){fl.innerHTML=`<span class="me">${sa(n.cfg.name)}</span><i>VS</i><span class="foe">${sa(e.cfg.name)}</span>`,fl.classList.remove("show"),fl.offsetWidth,fl.classList.add("show")}function Sx(){mx(),St=0,Lh=-1/0,cc=0;const{spec:n}=LR(Math.random()),e=sd({name:n.name,personality:n.personality,weapon:n.weapon,hairStyle:n.hairStyle,hairColor:n.hairColor,outfitColor:n.outfitColor,ear:n.ear,back:n.back,...kI(n.name)});Ka=0;const t=new P(-55,0,Br.z),i=new P(Br.x,0,-0),s=v0(ut.config,!0,t,Math.atan2(i.x-t.x,i.z-t.z)),r=v0(e,!1,i,Math.atan2(t.x-i.x,t.z-i.z));return De=[s,r],_t={version:1,playerName:s.cfg.name,rivalName:r.cfg.name,rivalPersonality:r.cfg.personality,playerPersonality:s.cfg.personality,result:"lose",durationMs:0,decisions:[],hits:[]},ts=!0,s.nextActAt=Sh,r.nextActAt=Sh,dt=!0,{me:s,rival:r}}const cu=Jt("btn-battle");cu.addEventListener("click",()=>{if(Pt||cu.hidden)return;D_(),cu.hidden=!0,VI();const{me:n,rival:e}=Sx();Ld("battle"),WI(n,e),ar!=="immersive"&&(Yt.copy(Rx(0)),pn.set(0,1.05,0)),wn=g_(Mt),tx(),Ir="start",Dr=null,Jt("battle-log").innerHTML="",Jt("battle-result").textContent="",lc(),lt("戦闘開始。自律戦闘モード。行動選択の根拠を記録。")});function bx(n,e,t=Sd){e<n.manFlipAt||(n.manFlipAt>0&&(n.strafeDir=n.strafeDir*-1),n.manFlipAt=e+t(Math.random()))}function XI(n,e,t){var r;const i=((r=n.engage)==null?void 0:r.kind)==="shoot"?n.engage.range:null,s=Li(n,e);Fi(n,e)<=bo(n.cfg.weapon,n.rangeBand,i)?n.manEngaged=!0:s>u_&&(n.manEngaged=!1),s>od?n.manBaseAlt=null:n.manBaseAlt===null&&(n.manBaseAlt=dR(n.altitude,e.altitude)),n.manBaseAlt!==null&&t>=n.manAltAt&&(n.manAltOffset=fR(Math.random()),n.manAltAt=t+pR(Math.random())),n.evadeWin&&t>=n.evadeWin.untilMs&&(n.evadeWin=null)}function $I(n,e,t,i){!n.duelFlanking&&n.plan!=="orbit"&&bx(n,i);const s=Ci(n),r=Es(n.altitude),a=Math.max(Math.hypot(n.vx,n.vz),uh*c_*s*r)*yd,o=-t.z*n.strafeDir,l=t.x*n.strafeDir;em(n.pos.x,n.pos.z,o,l,a,n.altitude,ws)&&!em(n.pos.x,n.pos.z,-o,-l,a,n.altitude,ws)&&(n.strafeDir=n.strafeDir*-1);const c=Ge[n.cfg.weapon].kind==="melee",u=nR({dirX:t.x,dirZ:t.z,side:n.strafeDir,distW:Li(n,e),holdDist:n.manHold,moveMul:s,boostMul:r,melee:c});if(c&&n.pendingAttack){const h=u.x*t.x+u.z*t.z;n.vel.set(t.x*h,0,t.z*h)}else n.vel.set(u.x,0,u.z)}function Ex(n,e){const t=Rn.clamp(n.altitude/1.5,0,1);return n.pos.y+Math.sin(e*qP+(n.isPlayer?0:1.9))*$P*t}const uu=new P,hu=[];function Tx(n){if(!(n>0))return on;hu.length=0;for(const e of on)e.h>n&&hu.push(e);return hu}function M0(n,e,t,i){var te,O,k,Y,ne,ce,$,ie;const s=Math.max(1,Math.ceil(i/.025)),r=i/s,a=n.vx,o=n.vz;dt&&!as(n,t)&&XI(n,e,t);for(let ae=0;ae<s;ae++){if(as(n,t)){n.thrust=0;const Ye=n.overheated&&!n.brokenUp&&t>=n.tumbleUntil,rt=Ye?WT(n.altitude,n.vy,r):dA(n.altitude,n.vy,r);n.altitude=rt.alt,n.vy=rt.vy,n.pos.y=n.altitude,rt.landedVy!==null&&(Ye&&!n.destroyed&&(ge==null||ge.landing(Cr(rt.landedVy)),(O=(te=n.doll).notifyLanding)==null||O.call(te,-rt.landedVy,Cr(rt.landedVy))),g0(n,rt.landedVy,t),b0(n,rt.landedVy,!0)),y0(n,t,r),n.altitude<=0&&([n.vx,n.vz]=zg(n.vx,n.vz,0,0,yl(0),r)),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,Xl(n),xo(n.pos),n.brokenUp||T0(n,e,r);continue}const Te=RT(bl(n,t));Te&&(n.dashUntil=Math.min(n.dashUntil,t),n.rushUntil=0);const le=bd(n.evadeWin,t),Ue=Rs(n,e,uu),ot=!!n.engage&&n.engage.kind!=="shoot"&&t<n.engage.until,Ce=dt&&!ts&&!n.destroyed&&le===0&&(n.manEngaged||n.duelFlanking)&&!ot&&!n.duelCover&&t>=n.rushUntil&&t>=n.dashUntil&&!n.guarding;if(dt&&n.duelCover)MI(n,e,t);else if(le!==0){const Ye=b_(Ue.x,Ue.z,le,n.evadeLean);n.vel.set(Ye.x,0,Ye.z).multiplyScalar(d_(Ci(n),Es(n.altitude)))}else if(Ce)$I(n,e,Ue,t);else{const Ye=Math.exp(-(t<n.dashUntil?Ww:Vw)*r);n.vel.multiplyScalar(Ye)}le===0&&n.engage&&n.engage.kind!=="shoot"&&(t>=n.engage.until?n.engage=null:bI(n,e,t,r));const je=Li(n,e),Qe=t<n.jumpUntil,We=!dt||n.destroyed||Te||n.overheated||n.heatCooling?0:n.duelCover?n.duelCover.holdAltitude:n.manBaseAlt!==null?mR(je,e.altitude,Qe,n.manBaseAlt,n.manAltOffset,Ge[n.cfg.weapon].kind==="melee"):Ng(je,e.altitude,Qe);if(le===0&&t<n.rushUntil){const Ye=((k=n.engage)==null?void 0:k.kind)==="shoot"?n.engage.range:null,rt=((Y=So(e.cfg.weapon,e.fireBand))==null?void 0:Y.max)??null,Ft=h_(je,bo(n.cfg.weapon,n.rangeBand,Ye),rt);Ft>0?(n.rushTiltIn||(n.rushTiltIn=!0,n.manFlipAt=t+aR(Math.random())),bx(n,t,oR)):n.rushTiltIn=!1;const F=sh()*Ci(n),un=Math.cos(Ft),bt=Math.sin(Ft)*n.strafeDir;n.vel.set((Ue.x*un-Ue.z*bt)*F,0,(Ue.z*un+Ue.x*bt)*F)}if(le===0&&(t<n.rushUntil||Ce)){const Ye=Es(n.altitude),rt=Math.max(Math.hypot(n.vx,n.vz),Math.hypot(n.vel.x,n.vel.z)*Ye)*yd,Ft=Tx(n.altitude),F=lR(n.pos,{x:n.vel.x,z:n.vel.z},Ft,rt,ws);n.vel.x=F.vx,n.vel.z=F.vz}if(le===0&&t<n.dashUntil){const Ye=Rs(n,e,uu),rt=n.vel.dot(Ye),Ft=n.vx*Ye.x+n.vz*Ye.z,F=-(e.vx*Ye.x+e.vz*Ye.z),un=Math.min(yl(n.altitude),yl(We));rt>0&&Li(n,e)-KT(Ft,F,un)<=n.dashStop&&(n.vel.addScaledVector(Ye,-rt),n.rushUntil=0)}if(le===0&&t<n.retreatUntil){const Ye=Rs(e,n,uu),rt=n.vel.dot(Ye),Ft=Dd*Ci(n);Li(n,e)>=n.retreatTo?(rt>0&&n.vel.addScaledVector(Ye,-rt),n.retreatUntil=0):rt<Ft&&n.vel.addScaledVector(Ye,Ft-rt)}const Ut=n.altitude,Vt=n.vy,cn=IT(t,Sh);n.thrust=Math.min(cn,Og(n.altitude,n.vy,We));const ht=n.vy+(n.thrust-yo)*r;[n.altitude,n.vy]=DT(n.altitude,n.vy,We,r,cn),n.pos.y=n.altitude,Ut>0&&n.altitude<=0&&(n.destroyed||ge==null||ge.landing(Cr(ht)),g0(n,ht,t),XT(Ut,Vt,n.altitude)&&hx(n,ht),b0(n,ht,!1),(ce=(ne=n.doll).notifyLanding)==null||ce.call(ne,-ht,Cr(ht))),y0(n,t,r);const Un=Es(n.altitude),Wt=Bg(n.altitude)*wT(bl(n,t).tier);if([n.vx,n.vz]=qT(n.vx,n.vz,n.vel.x*Un,n.vel.z*Un,Wt,r),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,Xl(n),n.jumpAttackPending&&dt){const Ye=Ge[n.cfg.weapon];oo(n.altitude)&&(Ye.kind==="ranged"||mo(n,e,Ye.range+46+vh))?(n.jumpAttackPending=!1,Th(n,e,t,'<span class="reason">― 空中からの攻撃</span>',!0)):t>=n.jumpUntil&&(n.jumpAttackPending=!1,Ye.kind==="ranged"||mo(n,e,Ye.range+70+vh)?Th(n,e,t,'<span class="reason">― 上昇の終わり際のジャンプ攻撃</span>',oo(n.altitude)):lt(`${n.cfg.name} のジャンプ攻撃は届かなかった`))}xo(n.pos),T0(n,e,r)}if(n.brokenUp){n.flame&&(n.flame.group.visible=!1),n.guardMesh&&(n.guardMesh.visible=!1),n.contactShadow&&(n.contactShadow.visible=!1),n.glow=0;return}const l=t<n.tumbleUntil,c=Ex(n,t);n.doll.group.position.set(n.pos.x,c,n.pos.z);let h=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-n.facing;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;n.guarding||(n.facing+=h*Math.min(1,i*10));const d=Math.sin(n.facing),p=Math.cos(n.facing),g=-d,_=i>0?(n.vx-a)/i:0,f=i>0?(n.vz-o)/i:0,m=r0+(VP-r0)*Rn.clamp(n.altitude/1.2,0,1),v=Rn.clamp((_*d+f*p)*.006+(n.vx*d+n.vz*p)*.008-n.vy*.02,-m,m),w=Rn.clamp(-((_*p+f*g)*.006+(n.vx*p+n.vz*g)*.008),-m,m),M=n.doll.isFallen?1:Math.min(1,i*WP);n.tiltPitch+=((n.doll.isFallen?0:v)-n.tiltPitch)*M,n.tiltRoll+=((n.doll.isFallen?0:w)-n.tiltRoll)*M,l?n.tumbleSpin+=i*qI:n.tumbleSpin!==0&&(n.tumbleSpin=Math.atan2(Math.sin(n.tumbleSpin),Math.cos(n.tumbleSpin)),n.tumbleSpin*=1-Math.min(1,i*8),Math.abs(n.tumbleSpin)<.01&&(n.tumbleSpin=0)),n.doll.group.rotation.set(n.tiltPitch+n.tumbleSpin,n.facing,n.tiltRoll+n.tumbleSpin*.6,"YXZ"),n.doll.setBank(n.tiltRoll*a0),n.doll.setLean(n.tiltPitch*a0);const R=!n.doll.isFallen&&!l&&!n.overheated&&Es(n.altitude)>1,A=(n.thrust/Qr)**2,x=R?Math.min(1,Math.hypot(n.vx,n.vz)*.02+Math.hypot(_,f)/Fg):0,S=n.doll.isFallen||n.overheated?0:1.5*Math.max(A,x);if(eD(n,c,t),n.flameLen+=(S-n.flameLen)*Math.min(1,i*12),n.flame){rD(n.isPlayer,n.heat,n.flame.color);const ae=n.flame.group;if(ae.visible=n.flameLen>.03,ae.visible){ae.position.copy(n.doll.group.position),ae.rotation.copy(n.doll.group.rotation);const Te=n.flameLen*(.9+Math.sin(t*.06+(n.isPlayer?0:2))*.1);n.flame.setFrame(t/22+(n.isPlayer?0:17));for(const le of ae.children)le.scale.set(.5+n.flameLen*.18,Te*1.05,1)}}n.doll.setThruster(!n.doll.isFallen&&!l&&!n.overheated&&(t<n.dashUntil||n.altitude>.05));const y=R?Rn.clamp(.1+Math.hypot(n.vel.x,n.vel.z)*.008,.1,.22):0;n.glow+=(y-n.glow)*Math.min(1,i*6);const E=Math.hypot(n.vel.x,n.vel.z);n.doll.setLocomotion(n.doll.isFallen?"idle":t<n.dashUntil?"dash":E>.7?"move":"idle");const C=!n.destroyed&&!n.doll.isFallen&&!l,N=Ge[n.cfg.weapon].kind,z=n.pendingAttack,I=(z==null?void 0:z.target)??e,X=bl(n,t),H=XP;H.vx=n.vx,H.vy=n.vy,H.vz=n.vz,H.ax=_,H.az=f,H.altitude=n.altitude,H.thrust=n.thrust/Qr,H.dashing=C&&t<n.dashUntil,H.weapon=n.cfg.weapon==="missile"?"missile":N==="melee"?"melee":"beam",H.windup=C&&z?W_(t,z.start,n.windupUntil):-1,H.aiming=C&&(z!==null||N==="ranged"&&t<n.lampBusyUntil),H.hasFoe=!0,H.foeX=I.pos.x,H.foeY=I.altitude+At,H.foeZ=I.pos.z,H.guarding=C&&n.guarding,H.overheated=n.overheated&&!n.destroyed,H.tumbling=l,H.cover=!C||!n.duelCover?0:n.duelCover.waitUntil!==null?2:1;const B=C&&n.planSince>=0?n.plan:"duel";if(H.stance=B==="duel"||B==="peek"?"none":B,H.stanceSide=B==="orbit"?n.strafeDir:0,H.impactTier=C?X.tier:0,H.impactRemaining=C?X.remaining:0,(ie=($=n.doll).setMotion)==null||ie.call($,H),C&&DI(n,t),n.doll.update(t),n.guardField){const{mesh:ae,time:Te}=n.guardField;ae.visible=n.guarding,n.guarding&&(ae.position.set(n.pos.x,c+px,n.pos.z),Te.value=t*.001)}n.contactShadow&&(n.contactShadow.position.set(n.pos.x,.012,n.pos.z),n.contactShadow.material.uniforms.opacity.value=.76/(1+n.altitude*.48),n.contactShadow.visible=!0)}function xo(n){const e=Math.hypot(n.x,n.z);e>In&&(n.x*=In/e,n.z*=In/e)}function Xl(n){const e=Tx(n.altitude),{x:t,z:i}=Pg(n.pos.x,n.pos.z,ws,e),s=t-n.pos.x,r=i-n.pos.z,a=Math.hypot(s,r);if(a<1e-9)return;n.pos.x=t,n.pos.z=i;const o=(n.vel.x*s+n.vel.z*r)/a;o<0&&(n.vel.x-=s/a*o,n.vel.z-=r/a*o);const l=uA(n.vx,n.vz,s,r);if(l){if(n.vx=l.vx,n.vz=l.vz,dt&&!n.brokenUp&&!n.destroyed){const u=new P(n.pos.x-s/a*ws,n.altitude+1.2,n.pos.z-r/a*ws);yt(u,16769696,12,4,450,8),l.destroys?(lt(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)} → <span class="dmg">撃破</span>`,"impact"),go(n,"tower-crash")):(lt(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)}`,"impact"),Wd(n),Ax(n))}return}const c=(n.vx*s+n.vz*r)/a;c<0&&(n.vx-=s/a*c,n.vz-=r/a*c)}let Lh=-1/0;const qI=11;function Wd(n){var e,t;(t=(e=n.doll).notifyJolt)==null||t.call(e,1),n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),F_(!1),ti=Math.max(ti,.14),Ao=Mt}function Ax(n){n.tumbleUntil=St+nA,n.nextActAt=Math.max(n.nextActAt,n.tumbleUntil),Ns(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),ge==null||ge.tumble(It(n)),lt(`🌀 ${n.cfg.name} は制御を失った！`,"impact")}function y0(n,e,t){n.heat=HT(n.heat,BT(n.altitude,n.thrust),t);const i=n.overheated,s=GT(i,n.heat);s&&!i?dt&&!n.destroyed&&!n.brokenUp&&YI(n,e):!s&&i&&KI(n),n.heatCooling=VT(n.heat,n.heatCooling,n.habit.heatLand)}function YI(n,e){if(n.overheated=!0,Ns(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),n.heatFxAt=e,De&&Rh(De[0]===n?De[1]:De[0],e),ge==null||ge.overheat(It(n)),lt(`🔥 ${n.cfg.name}：過熱。推力停止`,"impact"),ZI(n),!ge){const t=new P(n.pos.x,n.altitude+1.2,n.pos.z);yt(t,16738874,8,2.2,380,4,!1),yt(t,7040629,6,1,900,-.8,!0)}}function KI(n){n.overheated=!1,dt&&!n.destroyed&&lt(`${n.cfg.name}：冷却完了。飛行可能`)}function ZI(n){if(Pt||Mt<rs)return;const e=document.createElement("div");e.className=`react-callout heat ${n.isPlayer?"me":"foe"}`;const t=document.createElement("div");t.className="rc-trigger",t.textContent=`${n.cfg.name}：過熱`;const i=document.createElement("div");i.className="rc-answer",i.textContent=n.isPlayer?"→ 飛行熱過多。冷却完了まで飛行不能":"→ 敵機推力停止。攻撃機会を検出",e.append(t,i),Hd(e)}const JI=90,jI=170,QI=8;function eD(n,e,t){if(ge||n.destroyed||n.brokenUp||t<n.heatFxAt)return;const i=-Math.sin(n.facing)*.35,s=-Math.cos(n.facing)*.35;if(n.overheated){n.heatFxAt=t+JI;const r=new P(n.pos.x+i,e+1.25,n.pos.z+s);Ui("smoke",r,1100,.7,2.2,2829360,void 0,{opacity:.6,riseSpeed:.8})||yt(r,6119528,2,.6,950,-1.1,!0)}else if(n.altitude<=0&&n.thrust===0&&n.heat>QI){n.heatFxAt=t+jI;const r=new P(n.pos.x+i*.5,e+1.6,n.pos.z+s*.5);Ui("smoke",r,900,.45,1.2,14674160,void 0,{opacity:.35,riseSpeed:.6})||yt(r,15002610,1,.3,650,-.9,!0)}}const tD=new ye(3531007),nD=new ye(16751164),iD=new ye(16747039),sD=new ye(16720916);function rD(n,e,t){const i=Rn.clamp((e-40)/(Wa-40),0,1),s=Rn.clamp((e-Wa)/(tc-Wa),0,1);t.copy(n?tD:nD).lerp(iD,i).lerp(sD,s)}const pl=Jt("battle-hp"),$l=[],aD=100;let S0=0;function oD(){if(!($l.length===0||Mt<S0)){S0=Mt+aD;for(const n of $l)wx(n)}}function wx(n){const{fighter:e,gauge:t,bar:i,value:s}=n,r=Math.round(e.heat),a=!e.overheated&&e.heat>=Wa,o=n.heat!==r,l=n.overheated!==e.overheated;o&&(n.heat=r,i.style.width=`${Math.round(r/tc*100)}%`),n.hot!==a&&(n.hot=a,t.classList.toggle("hot",a)),l&&(n.overheated=e.overheated,t.classList.toggle("oh",e.overheated)),(l||o&&!e.overheated)&&(s.textContent=e.overheated?"OH":String(r),t.setAttribute("aria-label",e.overheated?`熱 オーバーヒート(${cd}以下で回復)`:`熱 ${r}`))}function b0(n,e,t){if(n.brokenUp)return;const i=n.pos.clone();i.y=.12,t&&e<Ug&&hx(n,e);const s=hA(e);!s||!dt||n.destroyed||(yt(i,15261394,12,2.6,600,-.6,!0),yt(i,16757575,8,3,380,8),s==="destroyed"?(lt(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)} → <span class="dmg">撃破</span>`,"impact"),go(n,"ground-crash")):(lt(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)}`,"impact"),Wd(n)))}const lD=new P,cD=new P,uD=new P,hD=new P;function dD(n,e,t,i){if(!dt||ts||n.brokenUp||e.brokenUp)return;const s=uD.set(n.pos.x,n.altitude,n.pos.z),r=hD.set(e.pos.x,e.altitude,e.pos.z),{dist:a,t:o,closing:l}=hd(t,s,i,r),c={x:n.vx,y:n.vy,z:n.vz},u={x:e.vx,y:e.vy,z:e.vz},h=Math.hypot(c.x-u.x,c.y-u.y,c.z-u.z);if(!oA(a,h,l,St,Lh))return;Lh=St;const d=dd(t,s,i,r,ud)??o,p=(v,w)=>({x:v.x+(w.x-v.x)*d,y:v.y+(w.y-v.y)*d,z:v.z+(w.z-v.z)*d}),g=p(t,s),_=p(i,r),f=cA(g,c,_,u);for(const[v,w,M]of[[n,f.pa,f.va],[e,f.pb,f.vb]])v.pos.x=w.x,v.pos.z=w.z,v.altitude=Math.max(0,w.y),v.pos.y=v.altitude,v.vx=M.x,v.vy=M.y,v.vz=M.z,xo(v.pos);const m=new P((g.x+_.x)/2,(g.y+_.y)/2+1.2,(g.z+_.z)/2);if(yt(m,16769696,18,5,520,8),yt(m,6285567,10,3.5,420,6),lA(h))lt(`💥 高速衝突！ 相対速度 ${Math.round(h)} → <span class="dmg">両機撃破</span>`,"impact"),go(n,"mutual-crash"),go(e,"mutual-crash");else{lt(`💥 衝突！ 相対速度 ${Math.round(h)} → 両機とも制御を失った`,"impact");for(const v of[n,e])Wd(v),Ax(v)}}function E0(n){if(!dt||!De)return;const e=fA(De[0].destroyed,De[1].destroyed);e&&(j_=n,BI(e))}function T0(n,e,t){let i=n.pos.x-e.pos.x,s=n.pos.z-e.pos.z,r=Math.hypot(i,s);if(r>=Ya)return;r<1e-4?(i=Math.cos(n.facing),s=-Math.sin(n.facing),r=0):(i/=r,s/=r);const a=Math.min((Ya-r)/2,zP*t);if(n.pos.x+=i*a,n.pos.z+=s*a,e.pos.x-=i*a,e.pos.z-=s*a,n.pos.y<=.3&&e.pos.y<=.3){const o=n.vel.x*i+n.vel.z*s;o<0&&(n.vel.x-=i*o,n.vel.z-=s*o);const l=e.vel.x*i+e.vel.z*s;l>0&&(e.vel.x-=i*l,e.vel.z-=s*l);const c=n.vx*i+n.vz*s;c<0&&(n.vx-=i*c,n.vz-=s*c);const u=e.vx*i+e.vz*s;u>0&&(e.vx-=i*u,e.vz-=s*u);const h=Math.max(0,(Ya-(r+a*2))/2);n.pos.x+=i*h,n.pos.z+=s*h,e.pos.x-=i*h,e.pos.z-=s*h}xo(n.pos),xo(e.pos),Xl(n),Xl(e)}function Rx(n,e=new P){const t=n*n*(3-2*n),i=-.55+t*1.25,s=80-t*11,r=18+t*17;return e.set(Math.sin(i)*s,r,Math.cos(i)*s)}const Cx=[.3,1.3,2.35],Ph=[.8,1.5,2],fD=[0,1].map(()=>{const n=Cx.map(()=>new P);return{standing:n,all:[...n,...Ph.map(()=>new P)]}}),pD=new P,mD=new P,gD=new P,_D=new P,xD=new P;function Ks(n){const{standing:e,all:t}=fD[n.isPlayer?0:1];for(let r=0;r<e.length;r++)e[r].copy(n.pos),e[r].y+=Cx[r];if(!n.doll.isFallen)return e;const i=-Math.sin(n.facing),s=-Math.cos(n.facing);for(let r=0;r<Ph.length;r++){const a=Ph[r];t[e.length+r].set(n.pos.x+i*a,n.pos.y+.35,n.pos.z+s*a)}return t}function Xd(n,e){hl+=(n-hl)*(1-Math.exp(-4*e)),Math.abs(xt.fov-hl)>.01&&(xt.fov=hl,xt.updateProjectionMatrix())}function vD(n){if(!De)return;const[e,t]=De,i=Mt,s=os,r=xt.aspect;let a=null,o=1/0;for(const y of hr){if(y.owner!==t||y.target!==e||!y.state.locked)continue;const E=Math.hypot(y.state.pos.x-e.pos.x,y.state.pos.y-e.altitude-At,y.state.pos.z-e.pos.z);E<o&&(o=E,a=y)}wn=jR(wn,i,a!==null);const l=wn.shot==="foeCut"?t:e;Da=u2(Da,l.pendingAttack!==null,n);const c=Fi(e,t);Tl+=(c-Tl)*(1-Math.exp(-1.5*n));const u=ei(e.pos),h=ei(t.pos),d=e2(c,n),p=$a(u,h),g=$a(h,u);dn.meYaw=om(dn.meYaw,p.yaw,d),dn.mePitch+=(p.pitch-dn.mePitch)*d,dn.foeYaw=om(dn.foeYaw,g.yaw,d),dn.foePitch+=(g.pitch-dn.foePitch)*d;let _=wn.shot,f,m=s.fovBase,v=[...Ks(e),...Ks(t)],w=[u,h];const M=Vr,R=Wr;if(wn.shot==="killcam"&&M&&R)if(M.destroyed&&R.destroyed){_="killcam-draw";const y={x:(e.pos.x+t.pos.x)/2,y:(e.pos.y+t.pos.y)/2,z:(e.pos.z+t.pos.z)/2},E=Rn.clamp(6+c*.9,7,120);f=lm(y,bh+(i-wn.since)/5200,E,2+c*.15),v=[u,h],w=void 0}else{const y=ei(M.pos),E=ei(R.pos),C=QR(wn,i,R.brokenUp);if(_=`killcam-${C}`,C==="follow"){const N=$a(y,E);w=[y,E],f=qc(M.pos,R.pos,N.yaw,N.pitch,$c(KR,r),w),v=[...Ks(M),...R.brokenUp?[E]:Ks(R)]}else f=lm(M.pos,bh+(i-wn.since)/5200,4.7,-.45),v=Ks(M),w=void 0}else if(wn.shot==="missileCut"&&a)Ir!==_?Ea.set(a.state.pos.x,a.state.pos.y,a.state.pos.z):Ea.lerp(a.state.pos,1-Math.exp(-10*n)),w=[{x:Ea.x,y:Ea.y,z:Ea.z},u],f=qc(t.pos,e.pos,dn.foeYaw,dn.foePitch,$c(sm,r),w),v=[w[0],...Ks(e)];else if(wn.shot==="foeCut"||wn.shot==="missileCut"){_="foeCut",w=[h,u];const y=$c(sm,r);y.back*=1-s.dollyAmount*Da,f=qc(t.pos,e.pos,dn.foeYaw,dn.foePitch,y,w)}else{_="base";const y=Math.max(Da,ZR(wn,i));Al+=(e.altitude-t.altitude-Al)*(1-Math.exp(-3*n));const E=n2({dist:Tl,above:Al,dolly:y,aspect:r});m=E.fov,f=s2(e.pos,t.pos,dn.meYaw,E.params),w=void 0}const A=c2(f,v,m,r,w);Ia+=(A-Ia)*(1-Math.exp(-(A>Ia?10:1.2)*n));const x=v_(f,Ia,w);if(_!==Ir){const y={pos:{x:Yt.x,y:Yt.y,z:Yt.z},look:{x:pn.x,y:pn.y,z:pn.z}};Dr=Ir&&!a2(y,x)?y:null,l0=i,c0=_.startsWith("killcam")?s.killcamBlendMs:s.blendMs,Ir=_}let S=x;if(Dr){const y=r2(i,l0,c0);y>=1?Dr=null:S=o2(Dr,x,y)}Yt.set(S.pos.x,S.pos.y,S.pos.z),pn.set(S.look.x,S.look.y,S.look.z),Xd(m,n),xt.position.copy(Yt),xt.lookAt(pn),xt.updateMatrixWorld()}function MD(n,e){const t=ar==="immersive"&&De!==null;De?t?vD(e):SD(n,e):yD(e);let i=Yt.distanceTo(pn);if(t&&De)for(const s of De)i=Math.max(i,Yt.distanceTo(s.pos));if(Qs&&(Qs.fog.near=26+i*.55,Qs.fog.far=Qs.fog.near+190,Qs.update(Yt,pn,Mt/1e3)),ti>0){const s=1-(Mt-Ao)/JP;if(s<=0)ti=0;else{const r=ti*s,a=new P().setFromMatrixColumn(xt.matrixWorld,0),o=new P().setFromMatrixColumn(xt.matrixWorld,1),l=a.multiplyScalar(Math.sin(Mt*.09)*r).addScaledVector(o,Math.cos(Mt*.13)*r*.7);xt.position.copy(Yt).add(l),xt.lookAt(pn.clone().add(l))}}if(De)for(const{guardField:s}of De){if(!(s!=null&&s.mesh.visible))continue;const r=xt.position.distanceTo(s.mesh.position);s.cameraFade.value=Rn.smoothstep(r,2.5,6)}}function yD(n){Xd(40,n);const e=Mt/9e3+.9;pn.set(fi.x,1.55,fi.z),Yt.set(fi.x+Math.sin(e)*6.6,1.15+Math.sin(Mt/5200)*.25,fi.z+Math.cos(e)*6.6),xt.position.copy(Yt),xt.lookAt(pn),xt.updateMatrixWorld()}function SD(n,e){Xd(os.fovBase,e);const t=_D,i=xD;let s=2.4;if(De){const[r,a]=De,o=gD.copy(r.pos).add(a.pos).multiplyScalar(.5);Ka+=(o.y-Ka)*(1-Math.exp(-1.5*e)),o.y=Ka;const l=Fi(r,a);if(Ud&&Vr){const u=(Wr?Math.atan2(Vr.pos.x-Wr.pos.x,Vr.pos.z-Wr.pos.z):0)+.9+n/5200,h=Math.min(1,Math.max(0,(n-j_)/6e3)),d=Rn.clamp(8+l*.9-h*.8,7,120);t.set(Math.sin(u)*d,3+l*.15,Math.cos(u)*d).add(o),i.copy(o),i.y+=.95}else if(ts)Rx(Math.min(1,n/zd),t).add(o),i.copy(o),i.y+=1.05,s=7;else{const c=Math.sin(n/11e3)*.75+Math.sin(n/4700)*.18+.65,u=Rn.clamp(18+l*.55,24,120),h=u*.88,d=u*.45;t.set(Math.sin(c)*h,d,Math.cos(c)*h).add(o),t.y+=Math.sin(n/1900)*.06,i.copy(o),i.y+=1.05}}else t.copy(Yt),i.copy(pn);if(Yt.lerp(t,1-Math.exp(-s*e)),pn.lerp(i,1-Math.exp(-3.2*e)),xt.position.copy(Yt),xt.lookAt(pn),De){xt.updateMatrixWorld();for(let r=0;r<6;r++){let a=!1;for(const l of De){for(const c of Ks(l)){const u=pD.copy(c).project(xt);if(Math.abs(u.x)>.82||u.y>.82||u.y<-.88||u.z>1){a=!0;break}}if(a)break}if(!a)break;const o=mD.copy(Yt).sub(pn).normalize();Yt.addScaledVector(o,1.6),Yt.y+=.2,xt.position.copy(Yt),xt.lookAt(pn),xt.updateMatrixWorld()}}}function A0(n){if(n.resolved)return;n.resolved=!0;const e=n.target;if(!dt||e.destroyed)return;const t=s=>lt(`${n.owner.cfg.name} の${n.label} → ${s} ${n.reasonHtml}`),i=new P(e.pos.x,e.altitude+At,e.pos.z);if(n.guard&&n.nearest<=s_)yt(i,10482175,4,1.2,300,3),L3(),t(`${e.cfg.name} はガードで受け流した`);else if(n.nearest<=BP){z_();const s=Math.hypot(e.vx,e.vz)>3;t(s?`${e.cfg.name} は動いて射線を外した`:"わずかに逸れた")}else t("外れた")}function bD(n,e,t,i,s){const r=n.target,a=r.guardField;if(!a||n.guardImpactShown||!r.guarding||r.brokenUp)return;const o={x:r.pos.x,y:Ex(r,St)+px,z:r.pos.z},l=e.x-o.x,c=e.y-o.y,u=e.z-o.z;if(l*l+c*c+u*u<Xr*Xr)return;const h=dd(e,t,o,o,Xr);if(h===null||h>i)return;const d=new P(e.x+(t.x-e.x)*h,e.y+(t.y-e.y)*h,e.z+(t.z-e.z)*h);if(s&&ni(e.x,e.y,e.z,d.x,d.y,d.z,To))return;const p=new P(d.x-o.x,d.y-o.y,d.z-o.z).normalize();p.x*n.vel.x+p.y*n.vel.y+p.z*n.vel.z>=0||(n.guardImpactShown=!0,a.hits[a.nextHit].set(p.x,p.y,p.z,St*.001),a.nextHit=(a.nextHit+1)%a.hits.length,Ui("impact",d,260,.9,1.7,12576511),he==null||he.flash(d,140,.5,2.2,12576511,.8))}function ED(n,e){if(e<=0)return!0;const t=n.target,i={x:n.pos.x,y:n.pos.y,z:n.pos.z},s={x:i.x+n.vel.x*e,y:i.y+n.vel.y*e,z:i.z+n.vel.z*e};n.traveled+=Math.hypot(n.vel.x,n.vel.y,n.vel.z)*e;let r=or(t);const a=dt&&!t.destroyed,o=Kw(n.guard&&!as(t,St),t.facing,n.vel);let l=Zp(i,s,n.tgtPrev,r,a?o:-1,n.traveled);if(n.nearest=Math.min(n.nearest,hd(i,s,n.tgtPrev,r).dist),n.tgtPrev=r,(l==null?void 0:l.kind)==="hit"&&ax(t,n.owner,i,n.vel,n.label)&&(r=or(t),n.tgtPrev=r,n.resolved=!0,l=Zp(i,s,r,r,o,n.traveled)),a&&t.guardField){const c=(l==null?void 0:l.kind)==="hit"?l.t:s.y<=0&&i.y>0?i.y/(i.y-s.y):1;bD(n,i,s,c,(l==null?void 0:l.kind)==="tower")}if((l==null?void 0:l.kind)==="hit"){n.resolved=!0;const c=Gd(n.owner,t,u=>lt(`${n.owner.cfg.name} の${n.label} → ${u} ${n.reasonHtml}`),"projectile");return ge==null||ge.projectileEnd(It(n.owner),n.simState,c,n.nearest),c&&n.simBurst!==void 0&&(ge==null||ge.burstKill(It(n.owner),n.simBurst)),!1}if(l&&(ge==null||ge.projectileEnd(It(n.owner),n.simState,!1,n.nearest)),(l==null?void 0:l.kind)==="tower"){const c=l.obstacle,u=Math.hypot(i.x-c.x,i.z-c.z)||1,h=new P(c.x+(i.x-c.x)/u*c.r,i.y,c.z+(i.z-c.z)/u*c.r);return Ui("impact",h,360,1.3,2.6,16764826),yt(h,n.color,8,2.4,320,4),yt(h,po,3,.9,700,-.4,!0),!n.resolved&&dt&&lt(`${n.owner.cfg.name} の${n.label}は障害物に阻まれた`),n.resolved=!0,!1}if(l){if(l.kind==="ground"){const c=new P(s.x,.05,s.z);Ui("impact",c,320,1.1,2.2,16764826),yt(c,n.color,5,1.8,280,4),yt(c,po,3,1,700,-.4,!0)}return A0(n),!1}return!n.resolved&&(s.x-r.x)*n.vel.x+(s.y-r.y)*n.vel.y+(s.z-r.z)*n.vel.z>0&&A0(n),n.pos.set(s.x,s.y,s.z),!0}function TD(n,e){hI(n,e),sx(ur,t=>ED(t,e))}function AD(){if(!dt||!De)return!1;for(const n of ur){const e=n.target;if(!n.resolved&&!e.destroyed&&t0(e.lamp.lamps,Vl(e,St)))return!0}for(const n of hr){const e=n.target;if(n.state.locked&&!e.destroyed&&t0(e.lamp.lamps,Vl(e,St)))return!0}return!1}let er=null;const $r=Pt?null:new ResizeObserver(([n])=>{var i;const e=er;if(!e||(n==null?void 0:n.target)!==e.el)return;const t=(i=n.borderBoxSize)==null?void 0:i[0];t?(e.margin.x=t.inlineSize/2+6,e.margin.y=t.blockSize+6):(e.margin.x=e.el.offsetWidth/2+6,e.margin.y=e.el.offsetHeight+6)});function $d(){er&&($r==null||$r.unobserve(er.el),er.el.remove(),er=null)}function wD(n,e,t){if(Pt||Mt<rs)return;$d(),rs=Mt+n0;const i=document.createElement("div");i.className=`gambit-card ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="gc-who",s.textContent=`${n.isPlayer?"":"相手 "}${n.cfg.name}`;const r=document.createElement("div");r.className="gc-text",r.textContent=PP(e,t),i.append(s,r),i.style.visibility="hidden",i.style.animationDuration=`${n0}ms`,kd.appendChild(i),er={fighter:n,el:i,until:rs,margin:{x:0,y:0},x:NaN,y:NaN},$r==null||$r.observe(i,{box:"border-box"})}const w0=new P,RD={x:0,y:0,visible:!1};function CD(){const n=er;if(!n)return;if(Mt>=n.until){$d();return}if(n.margin.x===0)return;const e=n.fighter;w0.set(e.pos.x,e.altitude+At+1.6,e.pos.z).project(xt);const t=IP(w0,gx,_x,n.margin,RD),i=t.visible?"visible":"hidden";if(n.el.style.visibility!==i&&(n.el.style.visibility=i),!t.visible)return;const s=Math.round(t.x),r=Math.round(t.y);s===n.x&&r===n.y||(n.x=s,n.y=r,n.el.style.translate=`${s}px ${r}px`)}const Yi=new P;function LD(n,e){const t=n.pendingAttack;if(!he||!t||!dt||n.destroyed)return;const i=ia(n),s=W_(e,t.start,n.windupUntil);n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(Yi):Yi.set(n.pos.x,n.altitude+At,n.pos.z),he.glow(Yi.x,Yi.y,Yi.z,.5+s*1.6,i,.35+s*.6);const r=t.target,a=NP(n.cfg.weapon,Yi,or(r),t.lockVel,{x:r.vx,y:r.vy,z:r.vz});if(!a)return;const o=DP(s);he.beam(a.x,a.y,a.z,Yi.x,Yi.y,Yi.z,o.width*2.4,i,o.opacity*.8,1),he.glow(a.x,a.y,a.z,.3+o.width*5,i,o.opacity);const l=r.altitude+At;he.glow(r.pos.x,l,r.pos.z,5.4-s*3.5,i,.22+s*.7,.05),s>.6&&he.glow(r.pos.x,l,r.pos.z,1.9+(1-s)*2,16777215,(s-.6)*1.6,.08)}function PD(n){if(he){for(const e of ur){const t=Math.hypot(e.vel.x,e.vel.y,e.vel.z)||1,i=kP/t,s=e.pos.x-e.vel.x*i,r=e.pos.y-e.vel.y*i,a=e.pos.z-e.vel.z*i;he.beam(e.pos.x,e.pos.y,e.pos.z,s,r,a,.42,e.color,.6),he.beam(e.pos.x,e.pos.y,e.pos.z,s,r,a,.13,16777215,.95),he.glow(e.pos.x,e.pos.y,e.pos.z,1,e.color,.9)}for(const e of hr){const{pos:t,vel:i}=e.state,r=1.1/(Math.hypot(i.x,i.y,i.z)||1);he.beam(t.x,t.y,t.z,t.x-i.x*r,t.y-i.y*r,t.z-i.z*r,.22,e.owner.isPlayer?14678271:16769216,.95,.5),he.glow(t.x-i.x*r,t.y-i.y*r,t.z-i.z*r,.9,16752704,.85)}if(De){for(const e of De){if(e.brokenUp)continue;const t=ia(e);e.glow>.01&&he.glow(e.pos.x,e.pos.y+1.2,e.pos.z,2.8,t,e.glow),LD(e,n)}if(dt)for(const e of De){if(e.destroyed||e.brokenUp||e.isPlayer&&ar==="immersive")continue;const t=xt.position.distanceTo(e.pos);he.glow(e.pos.x,e.pos.y+3.2,e.pos.z,Math.max(.22,t*.015),ia(e),.9)}}for(const e of oc){const t=.85+Math.sin(n*.05)*.15;he.glow(e.f.pos.x,e.f.pos.y+.3,e.f.pos.z,(e.landed?1.3:2.2)*t,16747066,.9)}}}function ID(){El=V_(),Pa=1,$d()}const R0=Jt("fps-display");let Na=null,du=0,Ua=0,Fa=0,Oa=0;const DD=19;Pt||document.addEventListener("visibilitychange",()=>{Na=null,Ua=0,Fa=0,Oa=0});function ND(n){if(Na===null){Na=du=n;return}Ua++,Fa=Math.max(Fa,n-du),du=n;const e=n-Na;if(e<1e3)return;const t=`FPS ${Math.round(Ua*1e3/e)} · 最悪 ${Fa.toFixed(1)} ms`;R0.textContent!==t&&(R0.textContent=t),jP&&n>6e3&&e/Ua>DD?(Oa++,Oa>=2&&au<Q_.length-1&&(au++,Oa=0,cr.setPixelRatio(ex(au)),Vd())):Oa=0,Na=n,Ua=0,Fa=0}let fu=0;function Lx(n){requestAnimationFrame(Lx),ND(n);const e=Math.min(.1,fu>0?(n-fu)/1e3:.016);fu=n,Mt=n,El=RP(El,AD());const t=CP({realNow:n,hitstopUntil:Fd,gambitStopUntil:0,koSlowUntil:Od,koSlowRate:ZP,decisiveSlow:El.active});Pa=t===0?0:Pa+(t-Pa)*(1-Math.exp(-e*12));const i=e*Pa;he==null||he.begin(),Px(i),he==null||he.update(i),PD(St),he==null||he.commit(),Cs==null||Cs.update(n),oD(),MD(St,e),CD(),cr.render(yn,xt)}function Px(n){St+=n*1e3;const e=St;if(ts&&e>=zd&&(ts=!1),dt&&De&&!ts){for(let t=0;t<De.length;t++){const i=De[t];if(aI(i,e),oI(i,e),i.feint&&!i.feint.cut&&e>=i.feint.cutAt&&!i.destroyed){zI(i,De[1-t],e);continue}if(i.pendingAttack){e>=i.windupUntil&&NI(i,e);continue}if(i.destroyed||as(i,e))continue;const s=De[1-t];vI(i,s,e);const r=gI(i,s,e);if(r){f0(i,s,e,r);continue}!i.duelCover&&!i.duelFlanking&&!i.heatCooling&&SI(i,s,e)||e>=i.nextActAt&&f0(i,s,e,null)}E0(e)}if(TD(e,n),De){const[t,i]=De,s=lD.set(t.pos.x,t.altitude,t.pos.z),r=cD.set(i.pos.x,i.altitude,i.pos.z);M0(t,i,e,n),M0(i,t,e,n),dD(t,i,s,r),ts||E0(e)}nI(e)}Pt||requestAnimationFrame(Lx);function Ix(n,e){const t=n.evadeWin,i=e<n.rushUntil||n.dashFromRush&&e<n.dashUntil;return rP({speed:Math.hypot(n.vx,n.vy,n.vz),evadeElapsedMs:bd(t,e)!==0&&t?e-t.startMs:null,jumpElapsedMs:e<n.jumpUntil?e-(n.jumpUntil-J_):null,dashElapsedMs:!n.dashFromRush&&e<n.dashUntil?e-n.dashStartAt:null,guarding:n.guarding&&!as(n,e),rushing:i})}function Dx(n,e,t){var u,h;if(!ge||ge.hasFirstShot)return;const i=Fi(n,e),s=n.pos.x-e.pos.x,r=n.altitude-e.altitude,a=n.pos.z-e.pos.z,o=i>1e-6?(e.vx*s+e.vy*r+e.vz*a)/i:0,l=t<e.rushUntil||e.dashFromRush&&t<e.dashUntil;let c=0;if(t<e.rushUntil&&bd(e.evadeWin,t)===0){const d=((u=e.engage)==null?void 0:u.kind)==="shoot"?e.engage.range:null,p=((h=So(n.cfg.weapon,n.fireBand))==null?void 0:h.max)??null;c=h_(Li(e,n),bo(e.cfg.weapon,e.rangeBand,d),p)}ge.firstShotKinematics({by:It(n),distW:i,projectileSpeed:Ge[n.cfg.weapon].projectileSpeed,targetClosingSpeed:o,targetRushing:l,targetTiltAngle:c})}function UD(){return Pd}function FD(n,e){const t=Math.random;Math.random=Mo(e);const i=new gP;try{ut.wins=Zs[n].minWins,ge=i,Pd=null;const{me:s,rival:r}=Sx();for(;dt&&St<G_;)Px(H_);const a=dt?null:UD();dt=!1;for(const l of ur)i.projectileEnd(It(l.owner),l.simState,!1,l.nearest);const o=i.finish({rank:n,seed:e,result:a??"timeout",durationSec:Math.round(St)/1e3,playerWeapon:s.cfg.weapon,rivalWeapon:r.cfg.weapon,rivalName:r.cfg.name,volley:{player:s.volley,rival:r.volley},lampsLeft:{player:s.lamp.lamps,rival:r.lamp.lamps}});return o.duelTactics={player:s.duelTactics,rival:r.duelTactics},o.plans={player:s.planCounts,rival:r.planCounts},_t&&(o.timeline={decisions:_t.decisions,hits:_t.hits}),o}finally{ge=null,mx(),Math.random=t}}function C0(n){const e=document.createElement("pre");e.id="sim-results",e.textContent=JSON.stringify(n,null,2),document.body.prepend(e),window.__simResults=n,window.__simDone=!0}function OD(n){if(!n.ok){C0({version:1,params:null,error:n.error,battles:[],summary:[]});return}const e=n.params,t=document.createElement("pre");t.id="sim-progress",document.body.prepend(t);const i=[],s=r=>{if(r>=e.battles){t.textContent=`計測完了 ${e.battles}/${e.battles}`,C0({version:1,params:{...e,dtSec:H_,timeLimitSec:G_/1e3},battles:i,summary:SP(i)});return}i.push(FD(e.rank,e.seed+r>>>0)),t.textContent=`計測中 ${r+1}/${e.battles}`,window.setTimeout(()=>s(r+1),0)};t.textContent=`計測中 0/${e.battles}`,window.setTimeout(()=>s(0),0)}xh?(Jt("app").hidden=!0,document.body.classList.add("sim-mode"),OD(xh)):(Vd(),Ld("idle"),yx(),GI(),Y_());export{Hl as I,Zm as N,Cd as W};
