var _x=Object.defineProperty;var xx=(n,e,t)=>e in n?_x(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ee=(n,e,t)=>xx(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eh="187",vx=0,$d=1,Mx=2,_a=1,a0=2,ua=3,ms=0,bn=1,yn=2,br=0,zs=1,En=2,qd=3,Kd=4,yx=5,mr=100,Sx=101,bx=102,Ex=103,Ax=104,Tx=200,wx=201,Rx=202,Cx=203,o0=204,l0=205,Ix=206,Lx=207,Px=208,Dx=209,Nx=210,Ux=211,Fx=212,Ox=213,Bx=214,iu=0,su=1,ru=2,Ia=3,au=4,ou=5,lu=6,cu=7,c0=0,zx=1,kx=2,Xi=0,u0=1,h0=2,d0=3,f0=4,p0=5,m0=6,g0=7,Yd="attached",Hx="detached",_0=300,Lr=301,La=302,ic=303,sc=304,Vs=1e3,Mi=1001,dl=1002,$t=1003,x0=1004,ha=1005,kt=1006,Ko=1007,yi=1008,Nn=1009,v0=1010,M0=1011,Pa=1012,Ah=1013,Ti=1014,$n=1015,wi=1016,Th=1017,wh=1018,Pr=1020,y0=35902,S0=35899,b0=1021,E0=1022,ei=1023,gs=1026,cs=1027,Rh=1028,Ch=1029,Ws=1030,Ih=1031,Lh=1033,Yo=33776,Zo=33777,Jo=33778,jo=33779,uu=35840,hu=35841,du=35842,fu=35843,pu=36196,mu=37492,gu=37496,_u=37488,xu=37489,fl=37490,vu=37491,Mu=37808,yu=37809,Su=37810,bu=37811,Eu=37812,Au=37813,Tu=37814,wu=37815,Ru=37816,Cu=37817,Iu=37818,Lu=37819,Pu=37820,Du=37821,Nu=36492,Uu=36494,Fu=36495,Ou=36283,Bu=36284,pl=36285,zu=36286,Gx=2200,A0=2201,Vx=2202,Da=2300,Na=2301,rc=2302,Zd=2303,gr=2400,_r=2401,ml=2402,Ph=2500,Wx=2501,Xx=0,T0=1,ku=2,$x=3200,Hu=0,qx=1,ls="",zt="srgb",Bn="srgb-linear",gl="linear",ft="srgb",ac=7680,Kx=519,Yx=512,Zx=513,Jx=514,w0=515,jx=516,Qx=517,R0=518,C0=519,I0=35044,Jd="300 es",ti=2e3,Ua=2001;function ev(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nv(){const n=Fa("canvas");return n.style.display="block",n}const jd={};function _l(...n){const e="THREE."+n.shift();console.log(e,...n)}function L0(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=L0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=L0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Er(...n){const e=n.join(" ");e in jd||(jd[e]=!0,Ie(...n))}function iv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const sv={[iu]:iu,[ru]:lu,[au]:au,[Ia]:ou,[su]:su,[lu]:ru,[cu]:cu,[ou]:Ia};class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qd=1234567;const xa=Math.PI/180,Dr=180/Math.PI;function Ci(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Dh(n,e){return(n%e+e)%e}function rv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function av(n,e,t){return n!==e?(t-n)/(e-n):0}function va(n,e,t){return(1-t)*n+t*e}function ov(n,e,t,i){return va(n,e,1-Math.exp(-t*i))}function lv(n,e=1){return e-Math.abs(Dh(n,e*2)-e)}function cv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function uv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function dv(n,e){return n+Math.random()*(e-n)}function fv(n){return n*(.5-Math.random())}function pv(n){n!==void 0&&(Qd=n);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mv(n){return n*xa}function gv(n){return n*Dr}function _v(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function P0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vv(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(n,e){if(e.constructor===Float32Array)return n;const t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Uh(n,e){if(e.constructor===Float32Array)return n;const t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ht={DEG2RAD:xa,RAD2DEG:Dr,generateUUID:Ci,clamp:Qe,euclideanModulo:Dh,mapLinear:rv,inverseLerp:av,lerp:va,damp:ov,pingpong:lv,smoothstep:cv,smootherstep:uv,randInt:hv,randFloat:dv,randFloatSpread:fv,seededRandom:pv,degToRad:mv,radToDeg:gv,isPowerOfTwo:_v,ceilPowerOfTwo:xv,floorPowerOfTwo:P0,setQuaternionFromProperEuler:vv,normalize:Uh,denormalize:Nh},Ld=class Ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ld.prototype.isVector2=!0;let Oe=Ld;class nn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*x;f<0&&(d=-d,p=-p,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){const v=Math.acos(f),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+x*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pd=class Pd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pd.prototype.isVector3=!0;let L=Pd;const oc=new L,ef=new nn,Dd=class Dd{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],x=s[0],f=s[3],m=s[6],v=s[1],A=s[4],M=s[7],R=s[2],E=s[5],_=s[8];return r[0]=a*x+o*v+l*R,r[3]=a*f+o*A+l*E,r[6]=a*m+o*M+l*_,r[1]=c*x+u*v+h*R,r[4]=c*f+u*A+h*E,r[7]=c*m+u*M+h*_,r[2]=d*x+p*v+g*R,r[5]=d*f+p*A+g*E,r[8]=d*m+p*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dd.prototype.isMatrix3=!0;let He=Dd;const lc=new He,tf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mv(){const n={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?gl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bn]:{primaries:e,whitePoint:i,transfer:gl,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}const je=Mv();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Zs;class yv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zs===void 0&&(Zs=Fa("canvas")),Zs.width=e.width,Zs.height=e.height;const s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Zs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sv=0;class Fh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let bv=0;const uc=new L;class Wt extends ys{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,i=Mi,s=Mi,r=kt,a=yi,o=ei,l=Nn,c=Wt.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Ci(),this.name="",this.source=new Fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=_0;Wt.DEFAULT_ANISOTROPY=1;const Nd=class Nd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,M=(p+1)/2,R=(m+1)/2,E=(u+d)/4,_=(h+x)/4,S=(g+f)/4;return A>M&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=E/i,r=_/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-g)*(f-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nd.prototype.isVector4=!0;let gt=Nd;class Ev extends ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Ev{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class D0 extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Av extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Dl=class Dl{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,x,f)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,x,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tv,e,wv)}lookAt(e,t,i){const s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Qi.crossVectors(i,Ln),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Qi.crossVectors(i,Ln)),Qi.normalize(),ao.crossVectors(Ln,Qi),s[0]=Qi.x,s[4]=ao.x,s[8]=Ln.x,s[1]=Qi.y,s[5]=ao.y,s[9]=Ln.y,s[2]=Qi.z,s[6]=ao.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],x=i[6],f=i[10],m=i[14],v=i[3],A=i[7],M=i[11],R=i[15],E=s[0],_=s[4],S=s[8],y=s[12],b=s[1],C=s[5],N=s[9],O=s[13],P=s[2],k=s[6],X=s[10],B=s[14],te=s[3],$=s[7],V=s[11],j=s[15];return r[0]=a*E+o*b+l*P+c*te,r[4]=a*_+o*C+l*k+c*$,r[8]=a*S+o*N+l*X+c*V,r[12]=a*y+o*O+l*B+c*j,r[1]=u*E+h*b+d*P+p*te,r[5]=u*_+h*C+d*k+p*$,r[9]=u*S+h*N+d*X+p*V,r[13]=u*y+h*O+d*B+p*j,r[2]=g*E+x*b+f*P+m*te,r[6]=g*_+x*C+f*k+m*$,r[10]=g*S+x*N+f*X+m*V,r[14]=g*y+x*O+f*B+m*j,r[3]=v*E+A*b+M*P+R*te,r[7]=v*_+A*C+M*k+R*$,r[11]=v*S+A*N+M*X+R*V,r[15]=v*y+A*O+M*B+R*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],x=e[7],f=e[11],m=e[15],v=l*p-c*d,A=o*p-c*h,M=o*d-l*h,R=a*p-c*u,E=a*d-l*u,_=a*h-o*u;return t*(x*v-f*A+m*M)-i*(g*v-f*R+m*E)+s*(g*A-x*R+m*_)-r*(g*M-x*E+f*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],x=e[13],f=e[14],m=e[15],v=t*o-i*a,A=t*l-s*a,M=t*c-r*a,R=i*l-s*o,E=i*c-r*o,_=s*c-r*l,S=u*x-h*g,y=u*f-d*g,b=u*m-p*g,C=h*f-d*x,N=h*m-p*x,O=d*m-p*f,P=v*O-A*N+M*C+R*b-E*y+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return e[0]=(o*O-l*N+c*C)*k,e[1]=(s*N-i*O-r*C)*k,e[2]=(x*_-f*E+m*R)*k,e[3]=(d*E-h*_-p*R)*k,e[4]=(l*b-a*O-c*y)*k,e[5]=(t*O-s*b+r*y)*k,e[6]=(f*M-g*_-m*A)*k,e[7]=(u*_-d*M+p*A)*k,e[8]=(a*N-o*b+c*S)*k,e[9]=(i*b-t*N-r*S)*k,e[10]=(g*E-x*M+m*v)*k,e[11]=(h*M-u*E-p*v)*k,e[12]=(o*y-a*C-l*S)*k,e[13]=(t*C-i*y+s*S)*k,e[14]=(x*A-g*R-f*v)*k,e[15]=(u*R-h*A+d*v)*k,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,x=a*u,f=a*h,m=o*h,v=l*c,A=l*u,M=l*h,R=i.x,E=i.y,_=i.z;return s[0]=(1-(x+m))*R,s[1]=(p+M)*R,s[2]=(g-A)*R,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(d+m))*E,s[6]=(f+v)*E,s[7]=0,s[8]=(g+A)*_,s[9]=(f-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Js.set(s[0],s[1],s[2]).length();const o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);const c=1/a,u=1/o,h=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ti,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ua)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ua)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Dl.prototype.isMatrix4=!0;let ke=Dl;const Js=new L,Jn=new ke,Tv=new L(0,0,0),wv=new L(1,1,1),Qi=new L,ao=new L,Ln=new L,sf=new ke,rf=new nn;class Ki{constructor(e=0,t=0,i=0,s=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class N0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rv=0;const af=new L,js=new nn,Li=new ke,oo=new L,Kr=new L,Cv=new L,Iv=new nn,of=new L(1,0,0),lf=new L(0,1,0),cf=new L(0,0,1),uf={type:"added"},Lv={type:"removed"},Qs={type:"childadded",child:null},hc={type:"childremoved",child:null};class xt extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new L,t=new Ki,i=new nn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new He}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new N0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,t){return af.copy(e).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Kr,oo,this.up):Li.lookAt(oo,Kr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Li),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lv),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,Cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xt.DEFAULT_UP=new L(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pv={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const f=t.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},lo={h:0,s:0,l:0};function fc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Me{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=Dh(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const i=U0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return je.workingToColorSpace(dn.copy(this),e),Math.round(Qe(dn.r*255,0,255))*65536+Math.round(Qe(dn.g*255,0,255))*256+Math.round(Qe(dn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(dn.copy(this),t);const i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=zt){je.workingToColorSpace(dn.copy(this),e);const t=dn.r,i=dn.g,s=dn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(lo);const i=va(es.h,lo.h,t),s=va(es.s,lo.s,t),r=va(es.l,lo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Me;Me.NAMES=U0;class Oh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new Oh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class F0 extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const jn=new L,Pi=new L,pc=new L,Di=new L,er=new L,tr=new L,hf=new L,mc=new L,gc=new L,_c=new L,xc=new gt,vc=new gt,Mc=new gt;class Xn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),Pi.subVectors(i,t),pc.subVectors(e,t);const a=jn.dot(jn),o=jn.dot(Pi),l=jn.dot(pc),c=Pi.dot(Pi),u=Pi.dot(pc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return xc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),xc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,i),Mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Pi.subVectors(e,t),jn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),jn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Xn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;er.subVectors(s,i),tr.subVectors(r,i),mc.subVectors(e,i);const l=er.dot(mc),c=tr.dot(mc);if(l<=0&&c<=0)return t.copy(i);gc.subVectors(e,s);const u=er.dot(gc),h=tr.dot(gc);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(er,a);_c.subVectors(e,r);const p=er.dot(_c),g=tr.dot(_c);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(tr,o);const f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return hf.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(hf,o);const m=1/(f+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ri{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),uo.subVectors(this.max,Yr),nr.subVectors(e.a,Yr),ir.subVectors(e.b,Yr),sr.subVectors(e.c,Yr),ts.subVectors(ir,nr),ns.subVectors(sr,ir),As.subVectors(nr,sr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-As.z,As.y,ts.z,0,-ts.x,ns.z,0,-ns.x,As.z,0,-As.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-As.y,As.x,0];return!yc(t,nr,ir,sr,uo)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,nr,ir,sr,uo))?!1:(ho.crossVectors(ts,ns),t=[ho.x,ho.y,ho.z],yc(t,nr,ir,sr,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,co=new ri,nr=new L,ir=new L,sr=new L,ts=new L,ns=new L,As=new L,Yr=new L,uo=new L,ho=new L,Ts=new L;function yc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);const o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),u=i.dot(Ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Vt=new L,fo=new Oe;let Dv=0;class On extends ys{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=I0,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.array)}}class O0 extends On{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class B0 extends On{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends On{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Nv=new ri,Zr=new L,Sc=new L;class ci{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Nv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);const t=Zr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Sc)),this.expandByPoint(Zr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Uv=0;const kn=new ke,bc=new xt,rr=new L,Pn=new ri,Jr=new ri,jt=new L;class Yt extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ev(e)?B0:O0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Pn.min,Jr.min),Pn.expandByPoint(jt),jt.addVectors(Pn.max,Jr.max),Pn.expandByPoint(jt)):(Pn.expandByPoint(Jr.min),Pn.expandByPoint(Jr.max))}Pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jt.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(e,c),jt.add(rr)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let y=0;y<i.count;y++)o[y]=new L,l[y]=new L;const u=new L,h=new L,d=new L,p=new Oe,g=new Oe,x=new Oe,f=new L,m=new L;function v(y,b,C){c[y]=c[b]=c[C]=1,u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,C),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),x.fromBufferAttribute(r,C),h.sub(u),d.sub(u),g.sub(p),x.sub(p);const N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(f.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(N),o[y].add(f),o[b].add(f),o[C].add(f),l[y].add(m),l[b].add(m),l[C].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let y=0,b=A.length;y<b;++y){const C=A[y],N=C.start,O=C.count;for(let P=N,k=N+O;P<k;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new L,R=new L,E=new L,_=new L;function S(y){E.fromBufferAttribute(s,y),_.copy(E);const b=o[y];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),R.crossVectors(_,b);const N=R.dot(l[y])<0?-1:1;a.setXYZW(y,M.x,M.y,M.z,N)}for(let y=0,b=i.count;y<b;++y)c[y]&&S(y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[p++]}return new On(d,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class z0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=I0,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function df(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ci()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const xn=new L;class Oa{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Nl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_l("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new On(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Oa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_l("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.data.array)}}const Ec=new L,Fv=new L,Ov=new He;class rs{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ec.subVectors(i,t).cross(Fv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ov.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Bv=0;class ii extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=zs,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o0,this.blendDst=l0,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new rs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ul extends ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ar;const jr=new L,or=new L,lr=new L,cr=new Oe,Qr=new Oe,k0=new ke,po=new L,ea=new L,mo=new L,ff=new Oe,Ac=new Oe,pf=new Oe;class Bh extends xt{constructor(e=new Ul){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new z0(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Oa(i,3,0,!1)),ar.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=ar,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),k0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-lr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;go(po.set(-.5,-.5,0),lr,a,or,s,r),go(ea.set(.5,-.5,0),lr,a,or,s,r),go(mo.set(.5,.5,0),lr,a,or,s,r),ff.set(0,0),Ac.set(1,0),pf.set(1,1);let o=e.ray.intersectTriangle(po,ea,mo,!1,jr);if(o===null&&(go(ea.set(-.5,.5,0),lr,a,or,s,r),Ac.set(0,1),o=e.ray.intersectTriangle(po,mo,ea,!1,jr),o===null))return;const l=e.ray.origin.distanceTo(jr);l<e.near||l>e.far||t.push({distance:l,point:jr.clone(),uv:Xn.getInterpolation(jr,po,ea,mo,ff,Ac,pf,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function go(n,e,t,i,s,r){cr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Qr.x=r*cr.x-s*cr.y,Qr.y=s*cr.x+r*cr.y):Qr.copy(cr),n.copy(e),n.x+=Qr.x,n.y+=Qr.y,n.applyMatrix4(k0)}const Ui=new L,Tc=new L,_o=new L,xo=new L;class Fl{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tc.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(Tc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=xo.dot(this.direction),l=-xo.dot(_o),c=xo.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Tc).addScaledVector(_o,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);const i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,f=t.z-a.z,m=i.x-a.x,v=i.y-a.y,A=i.z-a.z,M=Math.abs(l),R=Math.abs(c),E=Math.abs(u);let _,S,y,b,C,N,O,P,k,X,B,te;if(M>=R&&M>=E?(y=l,N=h,k=g,te=m,l>=0?(_=c,S=u,b=d,C=p,O=x,P=f,X=v,B=A):(_=u,S=c,b=p,C=d,O=f,P=x,X=A,B=v)):R>=E?(y=c,N=d,k=x,te=v,c>=0?(_=u,S=l,b=p,C=h,O=f,P=g,X=A,B=m):(_=l,S=u,b=h,C=p,O=g,P=f,X=m,B=A)):(y=u,N=p,k=f,te=A,u>=0?(_=l,S=c,b=h,C=d,O=g,P=x,X=m,B=v):(_=c,S=l,b=d,C=h,O=x,P=g,X=v,B=m)),y===0)return null;const $=_/y,V=S/y,j=1/y,xe=b-$*N,Ue=C-V*N,Y=O-$*k,pe=P-V*k,ye=X-$*te,Le=B-V*te,me=ye*pe-Le*Y,ze=xe*Le-Ue*ye,Dt=Y*Ue-pe*xe;if(s){if(me<0||ze<0||Dt<0)return null}else if((me<0||ze<0||Dt<0)&&(me>0||ze>0||Dt>0))return null;const Ne=me+ze+Dt;if(Ne===0)return null;const rt=j*(me*N+ze*k+Dt*te);return(Ne>0?rt<0:rt>0)?null:this.at(rt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=c0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mf=new ke,ws=new Fl,vo=new ci,gf=new L,Mo=new L,yo=new L,So=new L,wc=new L,bo=new L,_f=new L,Eo=new L;class Ae extends xt{constructor(e=new Yt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(wc.fromBufferAttribute(h,e),a?bo.addScaledVector(wc,u):bo.addScaledVector(wc.sub(t),u))}t.add(bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(vo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(vo,gf)===null||ws.origin.distanceToSquared(gf)>(e.far-e.near)**2))&&(mf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(mf),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),A=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=A;M<R;M+=3){const E=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);s=Ao(this,m,e,i,c,u,h,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const v=o.getX(f),A=o.getX(f+1),M=o.getX(f+2);s=Ao(this,a,e,i,c,u,h,v,A,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const f=d[g],m=a[f.materialIndex],v=Math.max(f.start,p.start),A=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=v,R=A;M<R;M+=3){const E=M,_=M+1,S=M+2;s=Ao(this,m,e,i,c,u,h,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const v=f,A=f+1,M=f+2;s=Ao(this,a,e,i,c,u,h,v,A,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function zv(n,e,t,i,s,r,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:n}}function Ao(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Mo),n.getVertexPosition(l,yo),n.getVertexPosition(c,So);const u=zv(n,e,t,i,Mo,yo,So,_f);if(u){const h=new L;Xn.getBarycoord(_f,Mo,yo,So,h),s&&(u.uv=Xn.getInterpolatedAttribute(s,o,l,c,h,new Oe)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,o,l,c,h,new Oe)),a&&(u.normal=Xn.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};Xn.getNormal(Mo,yo,So,d.normal),u.face=d,u.barycoord=h}return u}const ta=new gt,xf=new gt,vf=new gt,kv=new gt,Mf=new ke,To=new L,Rc=new ci,yf=new ke,Cc=new Fl;class Hv extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yd,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rc.copy(this.boundingSphere),Rc.applyMatrix4(s),e.ray.intersectsSphere(Rc)!==!1&&(yf.copy(s).invert(),Cc.copy(e.ray).applyMatrix4(yf),!(this.boundingBox!==null&&Cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new gt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hx?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;xf.fromBufferAttribute(s.attributes.skinIndex,e),vf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ta.copy(t),t.set(0,0,0,0)):(ta.set(t.x,t.y,t.z,1),t.set(0,0,0)),ta.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=vf.getComponent(r);if(a!==0){const o=xf.getComponent(r);Mf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(kv.copy(ta).applyMatrix4(Mf),a)}}return t.isVector4&&(t.w=ta.w),t.applyMatrix4(this.bindMatrixInverse)}}class H0 extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zh extends Wt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=$t,u=$t,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Sf=new ke,Gv=new ke;class kh{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Gv;Sf.multiplyMatrices(o,t[r]),Sf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new kh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new zh(t,e,e,ei,$n);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new H0),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class xl extends On{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ur=new ke,bf=new ke,wo=[],Ef=new ri,Vv=new ke,na=new Ae,ia=new ci;class Qo extends Ae{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),Ef.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Ef)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),ia.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),bf.multiplyMatrices(i,ur),na.matrixWorld=bf,na.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){const l=wo[a];l.instanceId=r,l.object=this,t.push(l)}wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zh(new Float32Array(s*this.count),s,this.count,Rh,$n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rs=new ci,Wv=new Oe(.5,.5),Ro=new L;class Ba{constructor(e=new rs,t=new rs,i=new rs,s=new rs,r=new rs,a=new rs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],x=r[9],f=r[10],m=r[11],v=r[12],A=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,m-g,R-v).normalize(),s[1].setComponents(c+a,p+u,m+g,R+v).normalize(),s[2].setComponents(c+o,p+h,m+x,R+A).normalize(),s[3].setComponents(c-o,p-h,m-x,R-A).normalize(),i)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,p-d,m-f,R-M).normalize();else if(s[4].setComponents(c-l,p-d,m-f,R-M).normalize(),t===ti)s[5].setComponents(c+l,p+d,m+f,R+M).normalize();else if(t===Ua)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);const t=Wv.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ro.x=s.normal.x>0?e.max.x:e.min.x,Ro.y=s.normal.y>0?e.max.y:e.min.y,Ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Af=new ke;class Hh{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ba),i[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ba),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Hh().copy(this)}}class G0 extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vl=new L,Ml=new L,Tf=new ke,sa=new Fl,Co=new ci,Ic=new L,wf=new L;class Gh extends xt{constructor(e=new Yt,t=new G0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vl.fromBufferAttribute(t,s-1),Ml.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vl.distanceTo(Ml);e.setAttribute("lineDistance",new vt(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;Tf.copy(s).invert(),sa.copy(e.ray).applyMatrix4(Tf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,f=g-1;x<f;x+=c){const m=u.getX(x),v=u.getX(x+1),A=Io(this,e,sa,l,m,v,x);A&&t.push(A)}if(this.isLineLoop){const x=u.getX(g-1),f=u.getX(p),m=Io(this,e,sa,l,x,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,f=g-1;x<f;x+=c){const m=Io(this,e,sa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=Io(this,e,sa,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Io(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(vl.fromBufferAttribute(o,s),Ml.fromBufferAttribute(o,r),t.distanceSqToSegment(vl,Ml,Ic,wf)>i)return;Ic.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ic);if(!(c<e.near||c>e.far))return{distance:c,point:wf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Rf=new L,Cf=new L;class Xv extends Gh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Rf.fromBufferAttribute(t,s),Cf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Rf.distanceTo(Cf);e.setAttribute("lineDistance",new vt(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $v extends Gh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class V0 extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const If=new ke,Gu=new Fl,Lo=new ci,Po=new L;class W0 extends xt{constructor(e=new Yt,t=new V0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;If.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(If);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){const f=c.getX(g);Po.fromBufferAttribute(h,f),Lf(Po,f,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Po.fromBufferAttribute(h,g),Lf(Po,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lf(n,e,t,i,s,r,a){const o=Gu.distanceSqToPoint(n);if(o<t){const l=new L;Gu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class X0 extends Wt{constructor(e=[],t=Lr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $0 extends Wt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nr extends Wt{constructor(e,t,i=Ti,s,r,a,o=$t,l=$t,c,u=gs,h=1){if(u!==gs&&u!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class q0 extends Nr{constructor(e,t=Ti,i=Lr,s,r,a=$t,o=$t,l,c=gs){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class K0 extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zn extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function g(x,f,m,v,A,M,R,E,_,S,y){const b=M/_,C=R/S,N=M/2,O=R/2,P=E/2,k=_+1,X=S+1;let B=0,te=0;const $=new L;for(let V=0;V<X;V++){const j=V*C-O;for(let xe=0;xe<k;xe++){const Ue=xe*b-N;$[x]=Ue*v,$[f]=j*A,$[m]=P,c.push($.x,$.y,$.z),$[x]=0,$[f]=0,$[m]=E>0?1:-1,u.push($.x,$.y,$.z),h.push(xe/_),h.push(1-V/S),B+=1}}for(let V=0;V<S;V++)for(let j=0;j<_;j++){const xe=d+j+k*V,Ue=d+j+k*(V+1),Y=d+(j+1)+k*(V+1),pe=d+(j+1)+k*V;l.push(xe,Ue,pe),l.push(Ue,Y,pe),te+=6}o.addGroup(p,te,y),p+=te,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ma extends Yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+r,x=s+1,f=new L,m=new L;for(let v=0;v<=g;v++){let A=0,M=0,R=0,E=0;if(v<=i){const y=v/i,b=y*Math.PI/2;M=-u-e*Math.cos(b),R=e*Math.sin(b),E=-e*Math.cos(b),A=y*h}else if(v<=i+r){const y=(v-i)/r;M=-u+y*t,R=e,E=0,A=h+y*d}else{const y=(v-i-r)/i,b=y*Math.PI/2;M=u+e*Math.sin(b),R=e*Math.cos(b),E=e*Math.sin(b),A=h+d+y*h}const _=Math.max(0,Math.min(1,A/p));let S=0;v===0?S=.5/s:v===g&&(S=-.5/s);for(let y=0;y<=s;y++){const b=y/s,C=b*Math.PI*2,N=Math.sin(C),O=Math.cos(C);m.x=-R*O,m.y=M,m.z=R*N,o.push(m.x,m.y,m.z),f.set(-R*O,E,R*N),f.normalize(),l.push(f.x,f.y,f.z),c.push(b+S,_)}if(v>0){const y=(v-1)*x;for(let b=0;b<s;b++){const C=y+b,N=y+b+1,O=v*x+b,P=v*x+b+1;a.push(C,N,O),a.push(N,P,O)}}}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ds extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const x=[],f=i/2;let m=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2));function v(){const M=new L,R=new L;let E=0;const _=(t-e)/i;for(let S=0;S<=r;S++){const y=[],b=S/r,C=b*(t-e)+e;for(let N=0;N<=s;N++){const O=N/s,P=O*l+o,k=Math.sin(P),X=Math.cos(P);R.x=C*k,R.y=-b*i+f,R.z=C*X,h.push(R.x,R.y,R.z),M.set(k,_,X).normalize(),d.push(M.x,M.y,M.z),p.push(O,1-b),y.push(g++)}x.push(y)}for(let S=0;S<s;S++)for(let y=0;y<r;y++){const b=x[y][S],C=x[y+1][S],N=x[y+1][S+1],O=x[y][S+1];(e>0||y!==0)&&(u.push(b,C,O),E+=3),(t>0||y!==r-1)&&(u.push(C,N,O),E+=3)}c.addGroup(m,E,0),m+=E}function A(M){const R=g,E=new Oe,_=new L;let S=0;const y=M===!0?e:t,b=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,f*b,0),d.push(0,b,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const P=N/s*l+o,k=Math.cos(P),X=Math.sin(P);_.x=y*X,_.y=f*b,_.z=y*k,h.push(_.x,_.y,_.z),d.push(0,b,0),E.x=k*.5+.5,E.y=X*.5*b+.5,p.push(E.x,E.y),g++}for(let N=0;N<s;N++){const O=R+N,P=C+N;M===!0?u.push(P,P+1,O):u.push(P+1,P,O),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xi extends ds{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new xi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vh extends Yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const A=new L,M=new L,R=new L;for(let E=0;E<t.length;E+=3)p(t[E+0],A),p(t[E+1],M),p(t[E+2],R),l(A,M,R,v)}function l(v,A,M,R){const E=R+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const y=v.clone().lerp(M,S/E),b=A.clone().lerp(M,S/E),C=E-S;for(let N=0;N<=C;N++)N===0&&S===E?_[S][N]=y:_[S][N]=y.clone().lerp(b,N/C)}for(let S=0;S<E;S++)for(let y=0;y<2*(E-S)-1;y++){const b=Math.floor(y/2);y%2===0?(d(_[S][b+1]),d(_[S+1][b]),d(_[S][b])):(d(_[S][b+1]),d(_[S+1][b+1]),d(_[S+1][b]))}}function c(v){const A=new L;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(v),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function u(){const v=new L;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];const M=f(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;a.push(M,1-R)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const A=a[v+0],M=a[v+2],R=a[v+4],E=Math.max(A,M,R),_=Math.min(A,M,R);E>.9&&_<.1&&(A<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,A){const M=v*3;A.x=e[M+0],A.y=e[M+1],A.z=e[M+2]}function g(){const v=new L,A=new L,M=new L,R=new L,E=new Oe,_=new Oe,S=new Oe;for(let y=0,b=0;y<r.length;y+=9,b+=6){v.set(r[y+0],r[y+1],r[y+2]),A.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),E.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),S.set(a[b+4],a[b+5]),R.copy(v).add(A).add(M).divideScalar(3);const C=f(R);x(E,b+0,v,C),x(_,b+2,A,C),x(S,b+4,M,C)}}function x(v,A,M,R){R<0&&v.x===1&&(a[A]=v.x-1),M.x===0&&M.z===0&&(a[A]=R/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vh(e.vertices,e.indices,e.radius,e.detail)}}class Ys extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],x=[],f=[];for(let m=0;m<u;m++){const v=m*d-a;for(let A=0;A<c;A++){const M=A*h-r;g.push(M,-v,0),x.push(0,0,1),f.push(A/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const A=v+c*m,M=v+c*(m+1),R=v+1+c*(m+1),E=v+1+c*m;p.push(A,M,E),p.push(M,R,E)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.width,e.height,e.widthSegments,e.heightSegments)}}class Za extends Yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,p=new L,g=new Oe;for(let x=0;x<=s;x++){for(let f=0;f<=i;f++){const m=r+f/i*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){const f=x*(i+1);for(let m=0;m<i;m++){const v=m+f,A=v,M=v+i+1,R=v+i+2,E=v+1;o.push(A,M,E),o.push(M,R,E)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class an extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new L,d=new L,p=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){const v=[],A=m/i,M=a+A*o,R=e*Math.cos(M),E=Math.sqrt(e*e-R*R);let _=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const y=S/t,b=s+y*r;h.x=-E*Math.cos(b),h.y=R,h.z=E*Math.sin(b),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),f.push(y+_,1-A),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const A=u[m][v+1],M=u[m][v],R=u[m+1][v],E=u[m+1][v+1];(m!==0||a>0)&&p.push(A,M,E),(m!==i-1||l<Math.PI)&&p.push(M,R,E)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wh extends Vh{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wh(e.radius,e.detail)}}class ni extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new L,p=new L,g=new L;for(let x=0;x<=i;x++){const f=a+x/i*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(f))*Math.cos(v),p.y=(e+t*Math.cos(f))*Math.sin(v),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){const m=(s+1)*x+f-1,v=(s+1)*(x-1)+f-1,A=(s+1)*(x-1)+f,M=(s+1)*x+f;l.push(m,v,M),l.push(v,A,M)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ur(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Pf(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Pf(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function vn(n){const e={};for(let t=0;t<n.length;t++){const i=Ur(n[t]);for(const s in i)e[s]=i[s]}return e}function Pf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Y0(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Kv={clone:Ur,merge:vn};var Yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yv,this.fragmentShader=Zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Jv extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yi extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ui extends Yi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class jv extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$x,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qv extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function as(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function da(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function eM(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Df(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function tM(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}class Hr{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class nM extends Hr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _r:r=e,o=2*t-i;break;case ml:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _r:a=e,l=2*i-t;break;case ml:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,f=x*g,m=-d*f+2*d*x-d*g,v=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,A=(-1-p)*f+(1.5+p)*x+.5*g,M=p*f-p*x;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+v*a[c+R]+A*a[l+R]+M*a[h+R];return r}}class Z0 extends Hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class iM extends Hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class sM extends Hr{interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(i-t)/(s-t),x=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*g;return r}const d=o*2,p=e-1;for(let g=0;g!==o;++g){const x=a[c+g],f=a[l+g],m=p*d+g*2,v=h[m],A=h[m+1],M=e*d+g*2,R=u[M],E=u[M+1],_=aM(i,t,v,R,s);r[g]=J0(_,x,A,E,f)}return r}}function J0(n,e,t,i,s){const r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function rM(n,e,t,i,s){const r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function aM(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){const o=J0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;const l=rM(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class hi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),da(e.settings)&&(i.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new iM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Z0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new sM(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break;case Zd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return Zd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;da(this.settings)&&(Nf(this.settings.inTangents,e),Nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;da(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tv(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){const x=t[h+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Nf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Uf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Na;class Gr extends hi{constructor(e,t,i){super(e,t,i)}}Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=Da;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;class j0 extends hi{constructor(e,t,i,s){super(e,t,i,s)}}j0.prototype.ValueTypeName="color";class za extends hi{constructor(e,t,i,s){super(e,t,i,s)}}za.prototype.ValueTypeName="number";class oM extends Hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ka extends hi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new oM(this.times,this.values,this.getValueSize(),e)}}ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;class Vr extends hi{constructor(e,t,i){super(e,t,i)}}Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Da;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;class yl extends hi{constructor(e,t,i,s){super(e,t,i,s)}}yl.prototype.ValueTypeName="vector";class Vu{constructor(e="",t=-1,i=[],s=Ph){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(cM(i[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(hi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=eM(l);l=Df(l,1,u),c=Df(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new za(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function lM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return za;case"vector":case"vector2":case"vector3":case"vector4":return yl;case"color":return j0;case"quaternion":return ka;case"bool":case"boolean":return Gr;case"string":return Vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function cM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=lM(n.type);if(n.times===void 0){const i=[],s=[];tM(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),da(n.settings)&&(t.settings={inTangents:as(n.settings.inTangents,Float32Array),outTangents:as(n.settings.outTangents,Float32Array)}),t}const Gi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ff(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ff(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ff(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class uM{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const hM=new uM;class Wr{constructor(e){this.manager=e!==void 0?e:hM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class dM extends Error{constructor(e,t){super(e),this.response=t}}class Q0 extends Wr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:i,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Fi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let x=0;const f=new ReadableStream({start(m){v();function v(){h.read().then(({done:A,value:M})=>{if(A)m.close();else{x+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,_=u.length;E<_;E++){const S=u[E];S.onProgress&&S.onProgress(R)}m.enqueue(M),v()}},A=>{m.error(A)})}}});return new Response(f)}else throw new dM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Gi.add(`file:${e}`,c);const u=Fi[e];delete Fi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Fi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Fi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hr=new WeakMap;class fM extends Wr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=hr.get(a);h===void 0&&(h=[],hr.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Fa("img");function l(){u(),t&&t(this);const h=hr.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Gi.remove(`image:${e}`);const d=hr.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(h)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Ol extends Wr{constructor(e){super(e)}load(e,t,i,s){const r=new Wt,a=new fM(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Bl extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Lc=new ke,Of=new L,Bf=new L;class Xh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ua||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Do=new L,No=new nn,pi=new L;class eg extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,No,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Do,No,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const is=new L,zf=new Oe,kf=new Oe;class In extends eg{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,zf,kf),t.subVectors(kf,zf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pM extends Xh{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class mM extends Bl{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class gM extends Xh{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}}class _M extends Bl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class $h extends eg{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class xM extends Xh{constructor(){super(new $h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class el extends Bl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new xM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class vM extends Bl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class ya{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Pc=new WeakMap;class MM extends Wr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Pc.has(a)===!0?(s&&s(Pc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Pc.set(l,c),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const dr=-90,fr=1;class Wu extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(dr,fr,e,t);s.layers=this.layers,this.add(s);const r=new In(dr,fr,e,t);r.layers=this.layers,this.add(r);const a=new In(dr,fr,e,t);a.layers=this.layers,this.add(a);const o=new In(dr,fr,e,t);o.layers=this.layers,this.add(o);const l=new In(dr,fr,e,t);l.layers=this.layers,this.add(l);const c=new In(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class yM extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class SM{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){nn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){const a=this._workIndex*r;nn.multiplyQuaternionsFlat(e,a,e,t,e,i),nn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[i+a]*s}}}const qh="\\[\\]\\.:\\/",bM=new RegExp("["+qh+"]","g"),Kh="[^"+qh+"]",EM="[^"+qh.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",Kh),TM=/(WCOD+)?/.source.replace("WCOD",EM),wM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),RM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),CM=new RegExp("^"+AM+TM+wM+RM+"$"),IM=["material","materials","bones","map"];class LM{constructor(e,t,i){const s=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class lt{constructor(e,t,i){this.path=t,this.parsedPath=i||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new lt.Composite(e,t,i):new lt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bM,"")}static parseTrackName(e){const t=CM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);IM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=LM;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class PM{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:gr,endingEnd:gr};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=A0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Wx:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Ph:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let s=this.time+e,r=this._loopCount;const a=i===Vx;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Gx){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){const s=this._interpolantSettings;i?(s.endingStart=_r,s.endingEnd=_r):(e?s.endingStart=this.zeroSlopeAtStart?_r:gr:s.endingStart=ml,t?s.endingEnd=this.zeroSlopeAtEnd?_r:gr:s.endingEnd=ml)}_scheduleFading(e,t,i){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}}const DM=new Float32Array(1);class NM extends ys{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],p=d.name;let g=u[p];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}const x=t&&t._propertyBindings[h].binding.parsedPath;g=new SM(lt.create(i,p,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new Z0(new Float32Array(2),new Float32Array(2),1,DM),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Vu.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Ph),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new PM(this,a,t,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){const i=t||this._root,s=i.uuid,r=typeof e=="string"?Vu.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const a in i){const o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function Hf(n,e,t,i){const s=UM(i);switch(t){case b0:return n*e;case Rh:return n*e/s.components*s.byteLength;case Ch:return n*e/s.components*s.byteLength;case Ws:return n*e*2/s.components*s.byteLength;case Ih:return n*e*2/s.components*s.byteLength;case E0:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case Lh:return n*e*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hu:case fu:return Math.max(n,16)*Math.max(e,8)/4;case uu:case du:return Math.max(n,8)*Math.max(e,8)/2;case pu:case mu:case _u:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gu:case fl:case vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nu:case Uu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ou:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pl:case zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function UM(n){switch(n){case Nn:case v0:return{byteLength:1,components:1};case Pa:case M0:case wi:return{byteLength:2,components:1};case Th:case wh:return{byteLength:2,components:4};case Ti:case Ah:case $n:return{byteLength:4,components:1};case y0:case S0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eh}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function FM(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var OM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BM=`#ifdef USE_ALPHAHASH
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
#endif`,zM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VM=`#ifdef USE_AOMAP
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
#endif`,WM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XM=`#ifdef USE_BATCHING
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
#endif`,$M=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZM=`#ifdef USE_IRIDESCENCE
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
#endif`,JM=`#ifdef USE_BUMPMAP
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
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ay=`#define PI 3.141592653589793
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
} // validated`,oy=`vec3 transformedNormal = objectNormal;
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
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,My=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,by=`#ifdef USE_GRADIENTMAP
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
}`,Ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Ny=`uniform sampler2D dfgLUT;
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
}`,Uy=`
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,By=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rS=`#ifdef USE_NORMALMAP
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
#endif`,aS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_S=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yS=`float getShadowMask() {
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
}`,SS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bS=`#ifdef USE_SKINNING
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
#endif`,ES=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AS=`#ifdef USE_SKINNING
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
#endif`,TS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,IS=`#ifdef USE_TRANSMISSION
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
#endif`,LS=`#ifdef USE_TRANSMISSION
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,US=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const FS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OS=`uniform sampler2D t2D;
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
}`,BS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zS=`uniform float backgroundBlurriness;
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GS=`#include <common>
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
}`,VS=`#if DEPTH_PACKING == 3200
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
}`,WS=`#define DISTANCE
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
}`,XS=`#define DISTANCE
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
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KS=`uniform float scale;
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
}`,YS=`uniform vec3 diffuse;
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
}`,ZS=`#include <common>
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
}`,JS=`uniform vec3 diffuse;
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
}`,jS=`#define LAMBERT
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
}`,QS=`#define LAMBERT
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
}`,eb=`#define MATCAP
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
}`,tb=`#define MATCAP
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
}`,nb=`#define NORMAL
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
}`,ib=`#define NORMAL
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
}`,sb=`#define PHONG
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
}`,rb=`#define PHONG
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
}`,ab=`#define STANDARD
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
}`,ob=`#define STANDARD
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
}`,lb=`#define TOON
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
}`,cb=`#define TOON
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
}`,ub=`uniform float size;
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
}`,hb=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,fb=`uniform vec3 color;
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
}`,pb=`uniform float rotation;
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
}`,mb=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:OM,alphahash_pars_fragment:BM,alphamap_fragment:zM,alphamap_pars_fragment:kM,alphatest_fragment:HM,alphatest_pars_fragment:GM,aomap_fragment:VM,aomap_pars_fragment:WM,batching_pars_vertex:XM,batching_vertex:$M,begin_vertex:qM,beginnormal_vertex:KM,bsdfs:YM,iridescence_fragment:ZM,bumpmap_pars_fragment:JM,clipping_planes_fragment:jM,clipping_planes_pars_fragment:QM,clipping_planes_pars_vertex:ey,clipping_planes_vertex:ty,color_fragment:ny,color_pars_fragment:iy,color_pars_vertex:sy,color_vertex:ry,common:ay,defaultnormal_vertex:oy,displacementmap_pars_vertex:ly,displacementmap_vertex:cy,emissivemap_fragment:uy,emissivemap_pars_fragment:hy,colorspace_fragment:dy,colorspace_pars_fragment:fy,envmap_fragment:py,envmap_common_pars_fragment:my,envmap_pars_fragment:gy,envmap_pars_vertex:_y,envmap_physical_pars_fragment:Ry,envmap_vertex:xy,fog_vertex:vy,fog_pars_vertex:My,fog_fragment:yy,fog_pars_fragment:Sy,gradientmap_pars_fragment:by,lightmap_pars_fragment:Ey,lights_lambert_fragment:Ay,lights_lambert_pars_fragment:Ty,lights_pars_begin:wy,lights_toon_fragment:Cy,lights_toon_pars_fragment:Iy,lights_phong_fragment:Ly,lights_phong_pars_fragment:Py,lights_physical_fragment:Dy,lights_physical_pars_fragment:Ny,lights_fragment_begin:Uy,lights_fragment_maps:Fy,lights_fragment_end:Oy,lightprobes_pars_fragment:By,logdepthbuf_fragment:zy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:Hy,logdepthbuf_vertex:Gy,map_fragment:Vy,map_pars_fragment:Wy,map_particle_fragment:Xy,map_particle_pars_fragment:$y,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Ky,morphinstance_vertex:Yy,morphcolor_vertex:Zy,morphnormal_vertex:Jy,morphtarget_pars_vertex:jy,morphtarget_vertex:Qy,normal_fragment_begin:eS,normal_fragment_maps:tS,normal_pars_fragment:nS,normal_pars_vertex:iS,normal_vertex:sS,normalmap_pars_fragment:rS,clearcoat_normal_fragment_begin:aS,clearcoat_normal_fragment_maps:oS,clearcoat_pars_fragment:lS,iridescence_pars_fragment:cS,opaque_fragment:uS,packing:hS,premultiplied_alpha_fragment:dS,project_vertex:fS,dithering_fragment:pS,dithering_pars_fragment:mS,roughnessmap_fragment:gS,roughnessmap_pars_fragment:_S,shadowmap_pars_fragment:xS,shadowmap_pars_vertex:vS,shadowmap_vertex:MS,shadowmask_pars_fragment:yS,skinbase_vertex:SS,skinning_pars_vertex:bS,skinning_vertex:ES,skinnormal_vertex:AS,specularmap_fragment:TS,specularmap_pars_fragment:wS,tonemapping_fragment:RS,tonemapping_pars_fragment:CS,transmission_fragment:IS,transmission_pars_fragment:LS,uv_pars_fragment:PS,uv_pars_vertex:DS,uv_vertex:NS,worldpos_vertex:US,background_vert:FS,background_frag:OS,backgroundCube_vert:BS,backgroundCube_frag:zS,cube_vert:kS,cube_frag:HS,depth_vert:GS,depth_frag:VS,distance_vert:WS,distance_frag:XS,equirect_vert:$S,equirect_frag:qS,linedashed_vert:KS,linedashed_frag:YS,meshbasic_vert:ZS,meshbasic_frag:JS,meshlambert_vert:jS,meshlambert_frag:QS,meshmatcap_vert:eb,meshmatcap_frag:tb,meshnormal_vert:nb,meshnormal_frag:ib,meshphong_vert:sb,meshphong_frag:rb,meshphysical_vert:ab,meshphysical_frag:ob,meshtoon_vert:lb,meshtoon_frag:cb,points_vert:ub,points_frag:hb,shadow_vert:db,shadow_frag:fb,sprite_vert:pb,sprite_frag:mb},_e={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},vi={basic:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:vn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:vn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:vn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:vn([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:vn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:vn([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:vn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:vn([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:vn([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:vn([_e.lights,_e.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};vi.physical={uniforms:vn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Uo={r:0,b:0,g:0},gb=new ke,ng=new He;ng.set(-1,0,0,0,1,0,0,0,1);function _b(n,e,t,i,s,r){const a=new Me(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){const M=v.backgroundBlurriness>0;A=e.get(A,M)}return A}function g(v){let A=!1;const M=p(v);M===null?f(a,o):M&&M.isColor&&(f(M,1),A=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,A){const M=p(A);M&&M.isCubeTexture?(c===void 0&&(c=new Ae(new zn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ur(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ng),c.material.toneMapped=je.getTransfer(M.colorSpace)!==ft,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ae(new Ys(2,2),new ai({name:"BackgroundMaterial",uniforms:Ur(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=je.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,A){v.getRGB(Uo,Y0(n)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,A,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,A=1){a.set(v),o=A,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:g,addToRenderList:x,dispose:m}}function xb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(C,N,O,P,k){let X=!1;const B=h(C,P,O,N);r!==B&&(r=B,c(r.object)),X=p(C,P,O,k),X&&g(C,P,O,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(C,N,O,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,N,O,P){const k=P.wireframe===!0;let X=i[N.id];X===void 0&&(X={},i[N.id]=X);const B=C.isInstancedMesh===!0?C.id:0;let te=X[B];te===void 0&&(te={},X[B]=te);let $=te[O.id];$===void 0&&($={},te[O.id]=$);let V=$[k];return V===void 0&&(V=d(l()),$[k]=V),V}function d(C){const N=[],O=[],P=[];for(let k=0;k<t;k++)N[k]=0,O[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,N,O,P){const k=r.attributes,X=N.attributes;let B=0;const te=O.getAttributes();for(const $ in te)if(te[$].location>=0){const j=k[$];let xe=X[$];if(xe===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(xe=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(xe=C.instanceColor)),j===void 0||j.attribute!==xe||xe&&j.data!==xe.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(C,N,O,P){const k={},X=N.attributes;let B=0;const te=O.getAttributes();for(const $ in te)if(te[$].location>=0){let j=X[$];j===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));const xe={};xe.attribute=j,j&&j.data&&(xe.data=j.data),k[$]=xe,B++}r.attributes=k,r.attributesNum=B,r.index=P}function x(){const C=r.newAttributes;for(let N=0,O=C.length;N<O;N++)C[N]=0}function f(C){m(C,0)}function m(C,N){const O=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;O[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),k[C]!==N&&(n.vertexAttribDivisor(C,N),k[C]=N)}function v(){const C=r.newAttributes,N=r.enabledAttributes;for(let O=0,P=N.length;O<P;O++)N[O]!==C[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function A(C,N,O,P,k,X,B){B===!0?n.vertexAttribIPointer(C,N,O,k,X):n.vertexAttribPointer(C,N,O,P,k,X)}function M(C,N,O,P){x();const k=P.attributes,X=O.getAttributes(),B=N.defaultAttributeValues;for(const te in X){const $=X[te];if($.location>=0){let V=k[te];if(V===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){const j=V.normalized,xe=V.itemSize,Ue=e.get(V);if(Ue===void 0)continue;const Y=Ue.buffer,pe=Ue.type,ye=Ue.bytesPerElement,Le=pe===n.INT||pe===n.UNSIGNED_INT||V.gpuType===Ah;if(V.isInterleavedBufferAttribute){const me=V.data,ze=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Dt=V.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ne=0;Ne<$.locationSize;Ne++)m($.location+Ne,me.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ne=0;Ne<$.locationSize;Ne++)f($.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ne=0;Ne<$.locationSize;Ne++)A($.location+Ne,xe/$.locationSize,pe,j,ze*ye,(Dt+xe/$.locationSize*Ne)*ye,Le)}else{if(V.isInstancedBufferAttribute){for(let me=0;me<$.locationSize;me++)m($.location+me,V.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let me=0;me<$.locationSize;me++)f($.location+me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let me=0;me<$.locationSize;me++)A($.location+me,xe/$.locationSize,pe,j,xe*ye,xe/$.locationSize*me*ye,Le)}}else if(B!==void 0){const j=B[te];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv($.location,j);break;case 3:n.vertexAttrib3fv($.location,j);break;case 4:n.vertexAttrib4fv($.location,j);break;default:n.vertexAttrib1fv($.location,j)}}}}v()}function R(){y();for(const C in i){const N=i[C];for(const O in N){const P=N[O];for(const k in P){const X=P[k];for(const B in X)u(X[B].object),delete X[B];delete P[k]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const O in N){const P=N[O];for(const k in P){const X=P[k];for(const B in X)u(X[B].object),delete X[B];delete P[k]}}delete i[C.id]}function _(C){for(const N in i){const O=i[N];for(const P in O){const k=O[P];if(k[C.id]===void 0)continue;const X=k[C.id];for(const B in X)u(X[B].object),delete X[B];delete k[C.id]}}}function S(C){for(const N in i){const O=i[N],P=C.isInstancedMesh===!0?C.id:0,k=O[P];if(k!==void 0){for(const X in k){const B=k[X];for(const te in B)u(B[te].object),delete B[te];delete k[X]}delete O[P],Object.keys(O).length===0&&delete i[N]}}}function y(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function vb(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ei&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==$n&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:R,samples:E}}function yb(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new rs,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const v=r?0:i,A=v*4;let M=m.clippingState||null;l.value=M,M=u(g,d,A,p);for(let R=0;R!==A;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const x=h!==null?h.length:0;let f=null;if(x!==0){if(f=l.value,g!==!0||f===null){const m=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let A=0,M=p;A!==x;++A,M+=4)a.copy(h[A]).applyMatrix4(v,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}class Yh extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new X0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:br});r.uniforms.tEquirect.value=t;const a=new Ae(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=kt),new Wu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Gf=256,Sb=3,bb=20,ig=256,sg=16,Eb=3,Ab=new L,Tb=new Me;class Sl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wu(1,10,null),this._boxMesh=new Ae(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Ab}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Tb));const f=new Wu(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,P0(e))}_fromTexture(e,t){e.mapping===Lr||e.mapping===La?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Vf(e,!1,!1),i=Math.log2(e)-Sb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Lr||e.mapping===La?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wb(),this._integrationMaterial=Rb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sg);for(let a=0;a<=i;a++){const o=Sl.lodToRoughness(a,i);if(a>i-Eb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ig*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cb());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Vf(n,e,t){return new Yh(n,{minFilter:yi,generateMipmaps:e,type:wi,colorSpace:Bn,depthBuffer:t})}function Ja(n,e,t){return new ai({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:bn,blending:br,depthTest:!1,depthWrite:!1})}function wb(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ig}u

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
	`)}function Rb(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sg}},`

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
	`)}function Cb(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bb}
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
	`)}function Wf(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ib(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===ic||p===sc)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new Yh(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===ic||p===sc,x=p===Lr||p===La;if(g||x){let f=t.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Sl(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Sl(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===ic?d.mapping=Lr:p===sc&&(d.mapping=La),d}function l(d){let p=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Lb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Er("WebGLRenderer: "+i+" extension not supported."),s}}}function Pb(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const f in x)e.update(x[f],n.ARRAY_BUFFER)}function h(g){const x=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const v=x!==null?x.array.length:f.array.length/3-1,A=f.count>=65535?B0:O0,M=new A(Math.ceil(v/3)*6,1),R=M.array;if(x!==null){const _=x.array;m=x.version;for(let S=0,y=0;S<v;S+=3){const b=_[S+0],C=_[S+1],N=_[S+2];R[y++]=b,R[y++]=C,R[y++]=C,R[y++]=N,R[y++]=N,R[y++]=b}}else{m=f.version;for(let _=0,S=0;_<v;_+=3){const y=_+0,b=_+1,C=_+2;R[S++]=y,R[S++]=b,R[S++]=b,R[S++]=C,R[S++]=C,R[S++]=y}}M.version=m;const E=r.get(g);E&&e.remove(E),r.set(g,M)}function d(g){const x=r.get(g);if(x){const f=g.index;f!==null&&x.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Db(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let x=0;for(let f=0;f<p;f++)x+=d[f];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Nb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ub(n,e,t){const i=new WeakMap,s=new gt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let y=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let A=0;p===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let M=o.attributes.position.count*A,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*R*4*h),_=new D0(E,M,R,h);_.type=$n,_.needsUpdate=!0;const S=A*4;for(let b=0;b<h;b++){const C=f[b],N=m[b],O=v[b],P=M*R*4*b;for(let k=0;k<C.count;k++){const X=k*S;p===!0&&(s.fromBufferAttribute(C,k),E[P+X+0]=s.x,E[P+X+1]=s.y,E[P+X+2]=s.z,E[P+X+3]=0),g===!0&&(s.fromBufferAttribute(N,k),E[P+X+4]=s.x,E[P+X+5]=s.y,E[P+X+6]=s.z,E[P+X+7]=0),x===!0&&(s.fromBufferAttribute(O,k),E[P+X+8]=s.x,E[P+X+9]=s.y,E[P+X+10]=s.z,E[P+X+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Oe(M,R)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Fb(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Ob={[u0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[d0]:"CINEON_TONE_MAPPING",[f0]:"ACES_FILMIC_TONE_MAPPING",[m0]:"AGX_TONE_MAPPING",[g0]:"NEUTRAL_TONE_MAPPING",[p0]:"CUSTOM_TONE_MAPPING"};function Bb(n,e,t,i,s,r){const a=new Ei(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Yt;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));const h=new Jv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ae(u,h),p=new $h(-1,1,1,-1,0,1);let g=null,x=null,f=!1,m,v=null,A=[],M=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let _=0;_<A.length;_++){const S=A[_];S.setSize&&S.setSize(R,E)}},this.setEffects=function(R){A=R,M=A.length>0&&A[0].isRenderPass===!0;const E=a.width,_=a.height;A.length>0&&o===null&&(o=new Ei(E,_,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Ei(E,_,{type:wi,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&A.some(y=>y.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Nr(E,_),r===!0&&(c.format=cs,c.type=Pr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let y=0;y<A.length;y++){const b=A[y];b.setSize&&b.setSize(E,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(R,E){if(f||R.toneMapping===Xi&&A.length===0)return!1;if(v=E,E!==null){const _=E.width,S=E.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return M===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=Xi,!0},this.hasRenderPass=function(){return M},this.end=function(R,E){R.toneMapping=m,f=!0;let _=a,S=o;for(let y=0;y<A.length;y++){const b=A[y];b.enabled!==!1&&(b.render(R,S,_,E),b.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(g!==R.outputColorSpace||x!==R.toneMapping){g=R.outputColorSpace,x=R.toneMapping,h.defines={},je.getTransfer(g)===ft&&(h.defines.SRGB_TRANSFER="");const y=Ob[x];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(v),R.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const rg=new Wt,ag=new Nr(1,1),og=new q0(1),lg=new D0,cg=new Av,ug=new X0,$f=[],qf=[],Kf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function Xr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zl(n,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function Hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Vb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,i))return;Zf.set(i),n.uniformMatrix2fv(this.addr,!1,Zf),Kt(t,i)}}function Wb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,i))return;Yf.set(i),n.uniformMatrix3fv(this.addr,!1,Yf),Kt(t,i)}}function Xb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),Kt(t,i)}}function $b(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function Yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Zb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function jb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Qb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function kl(n){return n.version===0&&(n.compareFunction=C0,n.needsUpdate=!0),n}function eE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=kl(ag):r=rg,t.setTexture2D(e||r,s)}function tE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cg,s)}function nE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=kl(og):r=ug,t.setTextureCube(e||r,s)}function iE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lg,s)}function sE(n){switch(n){case 5126:return zb;case 35664:return kb;case 35665:return Hb;case 35666:return Gb;case 35674:return Vb;case 35675:return Wb;case 35676:return Xb;case 5124:case 35670:return $b;case 35667:case 35671:return qb;case 35668:case 35672:return Kb;case 35669:case 35673:return Yb;case 5125:return Zb;case 36294:return Jb;case 36295:return jb;case 36296:return Qb;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return tE;case 35680:case 36300:case 36308:case 36293:return nE;case 36289:case 36303:case 36311:case 36292:return iE}}function rE(n,e){n.uniform1fv(this.addr,e)}function aE(n,e){const t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function oE(n,e){const t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function lE(n,e){const t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function cE(n,e){const t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function uE(n,e){const t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hE(n,e){const t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dE(n,e){n.uniform1iv(this.addr,e)}function fE(n,e){n.uniform2iv(this.addr,e)}function pE(n,e){n.uniform3iv(this.addr,e)}function mE(n,e){n.uniform4iv(this.addr,e)}function gE(n,e){n.uniform1uiv(this.addr,e)}function _E(n,e){n.uniform2uiv(this.addr,e)}function xE(n,e){n.uniform3uiv(this.addr,e)}function vE(n,e){n.uniform4uiv(this.addr,e)}function ME(n,e,t){const i=this.cache,s=e.length,r=zl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=kl(ag):a=rg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yE(n,e,t){const i=this.cache,s=e.length,r=zl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cg,r[a])}function SE(n,e,t){const i=this.cache,s=e.length,r=zl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=kl(og):a=ug;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bE(n,e,t){const i=this.cache,s=e.length,r=zl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lg,r[a])}function EE(n){switch(n){case 5126:return rE;case 35664:return aE;case 35665:return oE;case 35666:return lE;case 35674:return cE;case 35675:return uE;case 35676:return hE;case 5124:case 35670:return dE;case 35667:case 35671:return fE;case 35668:case 35672:return pE;case 35669:case 35673:return mE;case 5125:return gE;case 36294:return _E;case 36295:return xE;case 36296:return vE;case 35678:case 36198:case 36298:case 36306:case 35682:return ME;case 35679:case 36299:case 36307:return yE;case 35680:case 36300:case 36308:case 36293:return SE;case 36289:case 36303:case 36311:case 36292:return bE}}class AE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sE(t.type)}}class TE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=EE(t.type)}}class wE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function Jf(n,e){n.seq.push(e),n.map[e.id]=e}function RE(n,e,t){const i=n.name,s=i.length;for(Dc.lastIndex=0;;){const r=Dc.exec(i),a=Dc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jf(t,c===void 0?new AE(o,n,e):new TE(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new wE(o),Jf(t,h)),t=h}}}class tl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);RE(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function jf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const CE=37297;let IE=0;function LE(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Qf=new He;function PE(n){je._getMatrix(Qf,je.workingColorSpace,n);const e=`mat3( ${Qf.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case gl:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ep(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+LE(n.getShaderSource(e),o)}else return r}function DE(n,e){const t=PE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const NE={[u0]:"Linear",[h0]:"Reinhard",[d0]:"Cineon",[f0]:"ACESFilmic",[m0]:"AgX",[g0]:"Neutral",[p0]:"Custom"};function UE(n,e){const t=NE[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fo=new L;function FE(){je.getLuminanceCoefficients(Fo);const n=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function BE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fa(n){return n!==""}function tp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(n){return n.replace(kE,HE)}function HE(n,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}const GE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(n){return n.replace(GE,VE)}function VE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const WE={[_a]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function XE(n){return WE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $E={[La]:"ENVMAP_MODE_REFRACTION"};function qE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$E[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const KE={[c0]:"ENVMAP_BLENDING_MULTIPLY",[zx]:"ENVMAP_BLENDING_MIX",[kx]:"ENVMAP_BLENDING_ADD"};function YE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":KE[n.combine]||"ENVMAP_BLENDING_NONE"}function ZE(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=XE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=qE(t),h=YE(t),d=OE(t),p=BE(r),g=s.createProgram();let x,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fa).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fa).join(`
`),f.length>0&&(f+=`
`)):(x=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),f=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Xi?UE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,DE("linearToOutputTexel",t.outputColorSpace),FE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=Xu(a),a=tp(a,t),a=np(a,t),o=Xu(o),o=tp(o,t),o=np(o,t),a=ip(a),o=ip(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+x+a,A=m+f+o,M=jf(s,s.VERTEX_SHADER,v),R=jf(s,s.FRAGMENT_SHADER,A);s.attachShader(g,M),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(b){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(R)||"",P=C.trim(),k=N.trim(),X=O.trim();let B=!0,te=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,R);else{const $=ep(s,M,"vertex"),V=ep(s,R,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+$+`
`+V)}else P!==""?Ie("WebGLProgram: Program Info Log:",P):(k===""||X==="")&&(te=!1);te&&(b.diagnostics={runnable:B,programLog:P,vertexShader:{log:k,prefix:x},fragmentShader:{log:X,prefix:f}})}s.deleteShader(M),s.deleteShader(R),_=new tl(s,g),S=zE(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,CE)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}let JE=0;class jE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new QE(e),t.set(e,i)),i}}class QE{constructor(e){this.id=JE++,this.code=e,this.usedTimes=0}}function e1(n){return n===Ws||n===fl||n===pl}function t1(n,e,t,i,s,r){const a=new N0,o=new jE,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,y,b,C,N){const O=b.fog,P=C.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||k,X),te=d[_.type];let $=i.precision;_.precision!==null&&($=i.getMaxPrecision(_.precision),$!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));const V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=V!==void 0?V.length:0;let xe=0;P.morphAttributes.position!==void 0&&(xe=1),P.morphAttributes.normal!==void 0&&(xe=2),P.morphAttributes.color!==void 0&&(xe=3);let Ue,Y,pe,ye;if(te){const ge=vi[te];Ue=ge.vertexShader,Y=ge.fragmentShader}else{Ue=_.vertexShader,Y=_.fragmentShader;const ge=o.getVertexShaderStage(_),dt=o.getFragmentShaderStage(_);o.update(_,ge,dt),pe=ge.id,ye=dt.id}const Le=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),ze=C.isInstancedMesh===!0,Dt=C.isBatchedMesh===!0,Ne=!!_.map,rt=!!_.matcap,We=!!B,Fe=We&&B.isPMREMTexture===!0,nt=!!_.aoMap,ht=!!_.lightMap,on=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,Tn=!!_.displacementMap,Bt=!!_.emissiveMap,ln=!!_.metalnessMap,gn=!!_.roughnessMap,wn=_.anisotropy>0,F=_.clearcoat>0,Xt=_.diffuseRoughness>0,bt=_.dispersion>0,Rt=_.retroreflectivity>0,ne=_.iridescence>0,Ye=_.sheen>0,Te=_.transmission>0,De=wn&&!!_.anisotropyMap,I=F&&!!_.clearcoatMap,T=F&&!!_.clearcoatNormalMap,H=F&&!!_.clearcoatRoughnessMap,ie=Xt&&!!_.diffuseRoughnessMap,Q=ne&&!!_.iridescenceMap,ae=ne&&!!_.iridescenceThicknessMap,de=Ye&&!!_.sheenColorMap,K=Ye&&!!_.sheenRoughnessMap,Z=!!_.specularMap,le=!!_.specularColorMap,D=!!_.specularIntensityMap,J=Te&&!!_.transmissionMap,q=Te&&!!_.thicknessMap,ce=!!_.gradientMap,re=!!_.alphaMap,oe=_.alphaTest>0,Ce=!!_.alphaHash,Ze=!!_.extensions;let se=Xi;_.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(se=n.toneMapping);const Pe=Fe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,qe={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:Ue,fragmentShader:Y,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Dt,batchingColor:Dt&&C._colorsTexture!==null,instancing:ze,instancingColor:ze&&C.instanceColor!==null,instancingMorph:ze&&C.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:rt,envMap:We,envMapMode:We&&B.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Pe.length-1:null,envMapSize:Fe?Pe[0].width:null,aoMap:nt,lightMap:ht,bumpMap:on,normalMap:wt,displacementMap:Tn,emissiveMap:Bt,normalMapObjectSpace:wt&&_.normalMapType===qx,normalMapTangentSpace:wt&&_.normalMapType===Hu,packedNormalMap:wt&&_.normalMapType===Hu&&e1(_.normalMap.format),metalnessMap:ln,roughnessMap:gn,anisotropy:wn,anisotropyMap:De,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Xt,diffuseRoughnessMap:ie,dispersion:bt,retroreflection:Rt,iridescence:ne,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:Ye,sheenColorMap:de,sheenRoughnessMap:K,specularMap:Z,specularColorMap:le,specularIntensityMap:D,transmission:Te,transmissionMap:J,thicknessMap:q,gradientMap:ce,opaque:_.transparent===!1&&_.blending===zs&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Ce,combine:_.combine,mapUv:Ne&&p(_.map.channel),aoMapUv:nt&&p(_.aoMap.channel),lightMapUv:ht&&p(_.lightMap.channel),bumpMapUv:on&&p(_.bumpMap.channel),normalMapUv:wt&&p(_.normalMap.channel),displacementMapUv:Tn&&p(_.displacementMap.channel),emissiveMapUv:Bt&&p(_.emissiveMap.channel),metalnessMapUv:ln&&p(_.metalnessMap.channel),roughnessMapUv:gn&&p(_.roughnessMap.channel),anisotropyMapUv:De&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(_.sheenRoughnessMap.channel),specularMapUv:Z&&p(_.specularMap.channel),specularColorMapUv:le&&p(_.specularColorMap.channel),specularIntensityMapUv:D&&p(_.specularIntensityMap.channel),transmissionMapUv:J&&p(_.transmissionMap.channel),thicknessMapUv:q&&p(_.thicknessMap.channel),alphaMapUv:re&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(wt||wn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ne||re),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&je.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&je.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const y in _.defines)S.push(y),S.push(_.defines[y]);return _.isRawShaderMaterial===!1&&(f(S,_),m(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function f(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const S=d[_.type];let y;if(S){const b=vi[S];y=Kv.clone(b.uniforms)}else y=_.uniforms;return y}function A(_,S){let y=u.get(S);return y!==void 0?++y.usedTimes:(y=new ZE(n,S,_,s),c.push(y),u.set(S,y)),y}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:E}}function n1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function i1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,x,f,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=f,v.group=m),e++,v}function l(d,p,g,x,f,m,v){v.reversedDepth===!0&&(f=-f);const A=o(d,p,g,x,f,m);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(d,p,g,x,f,m){const v=o(d,p,g,x,f,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||i1),i.length>1&&i.sort(p||rp),s.length>1&&s.sort(p||rp)}function h(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function s1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new ap,n.set(i,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function r1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Me};break;case"SpotLight":t={position:new L,direction:new L,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function a1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let o1=0;function l1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c1(n){const e=new r1,t=a1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new ke,a=new ke;function o(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,v=0,A=0,M=0,R=0,E=0,_=0,S=0,y=0,b=0;c.sort(l1);for(let N=0,O=c.length;N<O;N++){const P=c[N],k=P.color,X=P.intensity,B=P.distance;let te=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ws?te=P.shadow.map.texture:te=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*X,h+=k.g*X,d+=k.b*X;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],X);b++}else if(P.isSunLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=te;const xe=V.getViewportCount();for(let Ue=0;Ue<xe;Ue++)i.sunShadowMatrix[x+Ue]=V.getMatrix(Ue),i.sunShadowCascade[x+Ue]=V._cascadeData[Ue];x+=xe,g++}i.sun[p]=$,p++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=te,i.directionalShadowMatrix[f]=P.shadow.matrix,R++}i.directional[f]=$,f++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(k).multiplyScalar(X),$.distance=B,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[v]=$;const V=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,V.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[v]=V.matrix,P.castShadow){const j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=te,_++}v++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(k).multiplyScalar(X),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=$,A++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=te,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=$,m++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(X),$.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[M]=$,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.sunLength!==p||C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==A||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==R||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=f,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-y,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,C.sunLength=p,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=A,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=R,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=b,i.version=o1++)}function l(c,u){let h=0,d=0,p=0,g=0,x=0,f=0;const m=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){const M=c[v];if(M.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const R=i.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const R=i.hemi[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function op(n){const e=new c1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function u1(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new op(n),e.set(s,[o])):r>=a.length?(o=new op(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
}`,f1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],p1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],lp=new ke,ra=new L,Nc=new L;function m1(n,e,t){let i=new Ba;const s=new Oe,r=new Oe,a=new gt,o=new jv,l=new Qv,c={},u=t.maxTextureSize,h={[ms]:bn,[bn]:ms,[yn]:yn},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:h1,fragmentShader:d1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ae(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;this.render=function(E,_,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===a0&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const y=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(br),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=m!==this.type;O&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=E.length;P<k;P++){const X=E[P],B=X.shadow;if(B===void 0){Ie("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const te=B.getFrameExtents();s.multiply(te),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,B.mapSize.y=r.y));const $=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ua){if(X.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ei(s.x,s.y,{format:Ws,type:wi,minFilter:kt,magFilter:kt,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Nr(s.x,s.y,$n),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=gs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$t,B.map.depthTexture.magFilter=$t}else X.isPointLight?(B.map=new Yh(s.x),B.map.depthTexture=new q0(s.x,Ti)):(B.map=new Ei(s.x,s.y),B.map.depthTexture=new Nr(s.x,s.y,Ti)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=gs,this.type===_a?(B.map.depthTexture.compareFunction=$?R0:w0,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$t,B.map.depthTexture.magFilter=$t);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,S);const j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let xe=0;xe<V;xe++){const Ue=B.getCamera(xe);if(X.isPointLight){const Y=B.camera,pe=B.matrix,ye=X.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),ra.setFromMatrixPosition(X.matrixWorld),Y.position.copy(ra),Nc.copy(Y.position),Nc.add(f1[xe]),Y.up.copy(p1[xe]),Y.lookAt(Nc),Y.updateMatrixWorld(),pe.makeTranslation(-ra.x,-ra.y,-ra.z),lp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(lp,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,xe),n.clear();else{xe===0&&(n.setRenderTarget(B.map),n.clear());const Y=B.getViewport(xe);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}i=B.getFrustum(xe),M(_,S,Ue,X,j,this.type)}B.isPointLightShadow!==!0&&this.type===ua&&v(B,S),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(y,b,C)};function v(E,_){const S=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ei(s.x,s.y,{format:Ws,type:wi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,S,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,S,p,x,null)}function A(E,_,S,y){let b=null;const C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=S.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=b.uuid,O=_.uuid;let P=c[N];P===void 0&&(P={},c[N]=P);let k=P[O];k===void 0&&(k=b.clone(),P[O]=k,_.addEventListener("dispose",R)),b=k}if(b.visible=_.visible,b.wireframe=_.wireframe,y===ua?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:h[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=n.properties.get(b);N.light=S}return b}function M(E,_,S,y,b,C){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===ua)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const P=e.update(E),k=E.material;if(Array.isArray(k)){const X=P.groups;for(let B=0,te=X.length;B<te;B++){const $=X[B],V=k[$.materialIndex];if(V&&V.visible){const j=A(E,V,y,C);E.onBeforeShadow(n,E,_,S,P,j,$),n.renderBufferDirect(S,null,P,j,E,$),E.onAfterShadow(n,E,_,S,P,j,$)}}}else if(k.visible){const X=A(E,k,y,C);E.onBeforeShadow(n,E,_,S,P,X,null),n.renderBufferDirect(S,null,P,X,E,null),E.onAfterShadow(n,E,_,S,P,X,null)}}const O=E.children;for(let P=0,k=O.length;P<k;P++)M(O[P],_,S,y,b,C)}function R(E){E.target.removeEventListener("dispose",R);for(const S in c){const y=c[S],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function g1(n,e){function t(){let D=!1;const J=new gt;let q=null;const ce=new gt(0,0,0,0);return{setMask:function(re){q!==re&&!D&&(n.colorMask(re,re,re,re),q=re)},setLocked:function(re){D=re},setClear:function(re,oe,Ce,Ze,se){se===!0&&(re*=Ze,oe*=Ze,Ce*=Ze),J.set(re,oe,Ce,Ze),ce.equals(J)===!1&&(n.clearColor(re,oe,Ce,Ze),ce.copy(J))},reset:function(){D=!1,q=null,ce.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,q=null,ce=null,re=null;return{setReversed:function(oe){if(J!==oe){const Ce=e.get("EXT_clip_control");oe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),J=oe;const Ze=re;re=null,this.setClear(Ze)}},getReversed:function(){return J},setTest:function(oe){oe?me(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(oe){q!==oe&&!D&&(n.depthMask(oe),q=oe)},setFunc:function(oe){if(J&&(oe=sv[oe]),ce!==oe){switch(oe){case iu:n.depthFunc(n.NEVER);break;case su:n.depthFunc(n.ALWAYS);break;case ru:n.depthFunc(n.LESS);break;case Ia:n.depthFunc(n.LEQUAL);break;case au:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case lu:n.depthFunc(n.GREATER);break;case cu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=oe}},setLocked:function(oe){D=oe},setClear:function(oe){re!==oe&&(re=oe,J&&(oe=1-oe),n.clearDepth(oe))},reset:function(){D=!1,q=null,ce=null,re=null,J=!1}}}function s(){let D=!1,J=null,q=null,ce=null,re=null,oe=null,Ce=null,Ze=null,se=null;return{setTest:function(Pe){D||(Pe?me(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Pe){J!==Pe&&!D&&(n.stencilMask(Pe),J=Pe)},setFunc:function(Pe,qe,ge){(q!==Pe||ce!==qe||re!==ge)&&(n.stencilFunc(Pe,qe,ge),q=Pe,ce=qe,re=ge)},setOp:function(Pe,qe,ge){(oe!==Pe||Ce!==qe||Ze!==ge)&&(n.stencilOp(Pe,qe,ge),oe=Pe,Ce=qe,Ze=ge)},setLocked:function(Pe){D=Pe},setClear:function(Pe){se!==Pe&&(n.clearStencil(Pe),se=Pe)},reset:function(){D=!1,J=null,q=null,ce=null,re=null,oe=null,Ce=null,Ze=null,se=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,g=[],x=null,f=!1,m=null,v=null,A=null,M=null,R=null,E=null,_=null,S=new Me(0,0,0),y=0,b=!1,C=null,N=null,O=null,P=null,k=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,te=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec($)[1]),B=te>=1):$.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=te>=2);let V=null,j={};const xe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Y=new gt().fromArray(xe),pe=new gt().fromArray(Ue);function ye(D,J,q,ce){const re=new Uint8Array(4),oe=n.createTexture();n.bindTexture(D,oe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<q;Ce++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(J+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return oe}const Le={};Le[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(Ia),on(!1),wt($d),me(n.CULL_FACE),nt(br);function me(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function ze(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Dt(D,J){return d[D]!==J?(n.bindFramebuffer(D,J),d[D]=J,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=J),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Ne(D,J){let q=g,ce=!1;if(D){q=p.get(J),q===void 0&&(q=[],p.set(J,q));const re=D.textures;if(q.length!==re.length||q[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ce=re.length;oe<Ce;oe++)q[oe]=n.COLOR_ATTACHMENT0+oe;q.length=re.length,ce=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ce=!0);ce&&n.drawBuffers(q)}function rt(D){return x!==D?(n.useProgram(D),x=D,!0):!1}const We={[mr]:n.FUNC_ADD,[Sx]:n.FUNC_SUBTRACT,[bx]:n.FUNC_REVERSE_SUBTRACT};We[Ex]=n.MIN,We[Ax]=n.MAX;const Fe={[Tx]:n.ZERO,[wx]:n.ONE,[Rx]:n.SRC_COLOR,[o0]:n.SRC_ALPHA,[Nx]:n.SRC_ALPHA_SATURATE,[Px]:n.DST_COLOR,[Ix]:n.DST_ALPHA,[Cx]:n.ONE_MINUS_SRC_COLOR,[l0]:n.ONE_MINUS_SRC_ALPHA,[Dx]:n.ONE_MINUS_DST_COLOR,[Lx]:n.ONE_MINUS_DST_ALPHA,[Ux]:n.CONSTANT_COLOR,[Fx]:n.ONE_MINUS_CONSTANT_COLOR,[Ox]:n.CONSTANT_ALPHA,[Bx]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(D,J,q,ce,re,oe,Ce,Ze,se,Pe){if(D===br){f===!0&&(ze(n.BLEND),f=!1);return}if(f===!1&&(me(n.BLEND),f=!0),D!==yx){if(D!==m||Pe!==b){if((v!==mr||R!==mr)&&(n.blendEquation(n.FUNC_ADD),v=mr,R=mr),Pe)switch(D){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFunc(n.ONE,n.ONE);break;case qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qd:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kd:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}A=null,M=null,E=null,_=null,S.set(0,0,0),y=0,m=D,b=Pe}return}re=re||J,oe=oe||q,Ce=Ce||ce,(J!==v||re!==R)&&(n.blendEquationSeparate(We[J],We[re]),v=J,R=re),(q!==A||ce!==M||oe!==E||Ce!==_)&&(n.blendFuncSeparate(Fe[q],Fe[ce],Fe[oe],Fe[Ce]),A=q,M=ce,E=oe,_=Ce),(Ze.equals(S)===!1||se!==y)&&(n.blendColor(Ze.r,Ze.g,Ze.b,se),S.copy(Ze),y=se),m=D,b=!1}function ht(D,J){D.side===yn?ze(n.CULL_FACE):me(n.CULL_FACE);let q=D.side===bn;J&&(q=!q),on(q),D.blending===zs&&D.transparent===!1?nt(br):nt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const ce=D.stencilWrite;o.setTest(ce),ce&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function on(D){C!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),C=D)}function wt(D){D!==vx?(me(n.CULL_FACE),D!==N&&(D===$d?n.cullFace(n.BACK):D===Mx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),N=D}function Tn(D){D!==O&&(B&&n.lineWidth(D),O=D)}function Bt(D,J,q){D?(me(n.POLYGON_OFFSET_FILL),(P!==J||k!==q)&&(P=J,k=q,a.getReversed()&&(J=-J,q=-q),n.polygonOffset(J,q))):ze(n.POLYGON_OFFSET_FILL)}function ln(D){D?me(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function gn(D){D===void 0&&(D=n.TEXTURE0+X-1),V!==D&&(n.activeTexture(D),V=D)}function wn(D,J,q){q===void 0&&(V===null?q=n.TEXTURE0+X-1:q=V);let ce=j[q];ce===void 0&&(ce={type:void 0,texture:void 0},j[q]=ce),(ce.type!==D||ce.texture!==J)&&(V!==q&&(n.activeTexture(q),V=q),n.bindTexture(D,J||Le[D]),ce.type=D,ce.texture=J)}function F(){const D=j[V];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Xt(){try{n.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function bt(){try{n.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function ne(){try{n.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function De(){try{n.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function I(){try{n.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function T(){try{n.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function H(){try{n.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ie(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function Q(D,J){h[D]!==J&&(n.pixelStorei(D,J),h[D]=J)}function ae(D){Y.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function de(D){pe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),pe.copy(D))}function K(D,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ce=q.get(D);ce===void 0&&(ce=n.getUniformBlockIndex(J,D.name),n.uniformBlockBinding(J,ce,ce),q.set(D,ce))}function Z(D,J,q){const re=c.get(J).get(D);l[re]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,q),l[re]=q)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,j={},d={},l={},p=new WeakMap,g=[],x=null,f=!1,m=null,v=null,A=null,M=null,R=null,E=null,_=null,S=new Me(0,0,0),y=0,b=!1,C=null,N=null,O=null,P=null,k=null,Y.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:ze,bindFramebuffer:Dt,drawBuffers:Ne,useProgram:rt,setBlending:nt,setMaterial:ht,setFlipSided:on,setCullFace:wt,setLineWidth:Tn,setPolygonOffset:Bt,setScissorTest:ln,activeTexture:gn,bindTexture:wn,unbindTexture:F,compressedTexImage2D:Xt,compressedTexImage3D:bt,texImage2D:T,texImage3D:H,pixelStorei:Q,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:De,texStorage3D:I,texSubImage2D:Rt,texSubImage3D:ne,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Te,scissor:ae,viewport:de,reset:le}}function _1(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return f?new OffscreenCanvas(I,T):Fa("canvas")}function v(I,T,H){let ie=1;const Q=De(I);if((Q.width>H||Q.height>H)&&(ie=H/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ae=Math.floor(ie*Q.width),de=Math.floor(ie*Q.height);d===void 0&&(d=m(ae,de));const K=T?m(ae,de):d;return K.width=ae,K.height=de,K.getContext("2d").drawImage(I,0,0,ae,de),Ie("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+de+")."),K}else return"data"in I&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function A(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,T,H,ie,Q,ae=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;ie&&(de=e.get("EXT_texture_norm16"),de||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8),H===n.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),H===n.SHORT&&de&&(K=de.R16_SNORM_EXT)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),T===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8),H===n.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),H===n.SHORT&&de&&(K=de.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),H===n.SHORT&&de&&(K=de.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){const Z=ae?gl:je.getTransfer(Q);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Z===ft?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),H===n.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(I,T){let H;return I?T===null||T===Ti||T===Pr?H=n.DEPTH24_STENCIL8:T===$n?H=n.DEPTH32F_STENCIL8:T===Pa&&(H=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===Pr?H=n.DEPTH_COMPONENT24:T===$n?H=n.DEPTH_COMPONENT32F:T===Pa&&(H=n.DEPTH_COMPONENT16),H}function S(I,T){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==$t&&I.minFilter!==kt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function y(I){const T=new WeakRef(I);i.get(I).__ref=T,g.add(T),x.register(I,T,T)}function b(I){const T=i.get(I).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function C(I){O(I.target)}function N(I){P(I.target)}function O(I){I.removeEventListener("dispose",C),b(I),X(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function P(I){I.removeEventListener("dispose",N),b(I),te(I)}function k(){for(const I of g){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):O(T))}g.clear(),h.clear()}function X(I){const T=i.get(I);if(T.__webglInit===void 0)return;const H=I.source,ie=p.get(H);if(ie){const Q=ie[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(I),Object.keys(ie).length===0&&p.delete(H)}i.remove(I)}function B(I){const T=i.get(I);n.deleteTexture(T.__webglTexture);const H=I.source,ie=p.get(H);delete ie[T.__cacheKey],a.memory.textures--}function te(I){const T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const H=I.depthTexture;if(H&&H.renderTarget===I&&O(H),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ae=0;ae<T.__webglFramebuffer[Q].length;ae++)n.deleteFramebuffer(T.__webglFramebuffer[Q][ae]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=I.textures;for(let Q=0,ae=ie.length;Q<ae;Q++){const de=i.get(ie[Q]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(ie[Q])}i.remove(I)}let $=0;function V(){$=0}function j(){return $}function xe(I){$=I}function Ue(){const I=$;return I>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function Y(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function pe(I,T){const H=i.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){const ie=I.image;if(ie===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function ye(I,T){const H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ht(H,I,T);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function Le(I,T){const H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ht(H,I,T);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function me(I,T){const H=i.get(I);if(I.version>0&&H.__version!==I.version){on(H,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}const ze={[Vs]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},Dt={[$t]:n.NEAREST,[x0]:n.NEAREST_MIPMAP_NEAREST,[ha]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[Ko]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},Ne={[Yx]:n.NEVER,[C0]:n.ALWAYS,[Zx]:n.LESS,[w0]:n.LEQUAL,[Jx]:n.EQUAL,[R0]:n.GEQUAL,[jx]:n.GREATER,[Qx]:n.NOTEQUAL};function rt(I,T){if(T.type===$n&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===kt||T.magFilter===Ko||T.magFilter===ha||T.magFilter===yi||T.minFilter===kt||T.minFilter===Ko||T.minFilter===ha||T.minFilter===yi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ze[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ze[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ze[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Dt[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Dt[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==ha&&T.minFilter!==yi||T.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function We(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),y(T));const ie=T.source;let Q=p.get(ie);Q===void 0&&(Q={},p.set(ie,Q));const ae=Y(T);if(ae!==I.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ae].usedTimes++;const de=Q[I.__cacheKey];de!==void 0&&(Q[I.__cacheKey].usedTimes--,de.usedTimes===0&&B(T)),I.__cacheKey=ae,I.__webglTexture=Q[ae].texture}return H}function Fe(I,T,H){return Math.floor(Math.floor(I/H)/T)}function nt(I,T,H,ie){const ae=I.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,ie,T.data);else{ae.sort((D,J)=>D.start-J.start);let de=0;for(let D=1;D<ae.length;D++){const J=ae[de],q=ae[D],ce=J.start+J.count,re=Fe(q.start,T.width,4),oe=Fe(J.start,T.width,4);q.start<=ce+1&&re===oe&&Fe(q.start+q.count-1,T.width,4)===re?J.count=Math.max(J.count,q.start+q.count-J.start):(++de,ae[de]=q)}ae.length=de+1;const K=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let D=0,J=ae.length;D<J;D++){const q=ae[D],ce=Math.floor(q.start/4),re=Math.ceil(q.count/4),oe=ce%T.width,Ce=Math.floor(ce/T.width),Ze=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,oe,Ce,Ze,se,H,ie,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function ht(I,T,H){let ie=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=n.TEXTURE_3D);const Q=We(I,T),ae=T.source;t.bindTexture(ie,I.__webglTexture,n.TEXTURE0+H);const de=i.get(ae);if(ae.version!==de.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const se=je.getPrimaries(je.workingColorSpace),Pe=T.colorSpace===ls?null:je.getPrimaries(T.colorSpace),qe=T.colorSpace===ls||se===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=v(T.image,!1,s.maxTextureSize);Z=Te(T,Z);const le=r.convert(T.format,T.colorSpace),D=r.convert(T.type);let J=E(T.internalFormat,le,D,T.normalized,T.colorSpace,T.isVideoTexture);rt(ie,T);let q;const ce=T.mipmaps,re=T.isVideoTexture!==!0,oe=de.__version===void 0||Q===!0,Ce=ae.dataReady,Ze=S(T,Z);if(T.isDepthTexture)J=_(T.format===cs,T.type),oe&&(re?t.texStorage2D(n.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,J,Z.width,Z.height,0,le,D,null));else if(T.isDataTexture)if(ce.length>0){re&&oe&&t.texStorage2D(n.TEXTURE_2D,Ze,J,ce[0].width,ce[0].height);for(let se=0,Pe=ce.length;se<Pe;se++)q=ce[se],re?Ce&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,q.width,q.height,le,D,q.data):t.texImage2D(n.TEXTURE_2D,se,J,q.width,q.height,0,le,D,q.data);T.generateMipmaps=!1}else re?(oe&&t.texStorage2D(n.TEXTURE_2D,Ze,J,Z.width,Z.height),Ce&&nt(T,Z,le,D)):t.texImage2D(n.TEXTURE_2D,0,J,Z.width,Z.height,0,le,D,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,J,ce[0].width,ce[0].height,Z.depth);for(let se=0,Pe=ce.length;se<Pe;se++)if(q=ce[se],T.format!==ei)if(le!==null)if(re){if(Ce)if(T.layerUpdates.size>0){const qe=Hf(q.width,q.height,T.format,T.type);for(const ge of T.layerUpdates){const dt=q.data.subarray(ge*qe/q.data.BYTES_PER_ELEMENT,(ge+1)*qe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ge,q.width,q.height,1,le,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,Z.depth,le,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,J,q.width,q.height,Z.depth,0,q.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,Z.depth,le,D,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,J,q.width,q.height,Z.depth,0,le,D,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(n.TEXTURE_2D,Ze,J,ce[0].width,ce[0].height);for(let se=0,Pe=ce.length;se<Pe;se++)q=ce[se],T.format!==ei?le!==null?re?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,q.width,q.height,le,q.data):t.compressedTexImage2D(n.TEXTURE_2D,se,J,q.width,q.height,0,q.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ce&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,q.width,q.height,le,D,q.data):t.texImage2D(n.TEXTURE_2D,se,J,q.width,q.height,0,le,D,q.data)}else if(T.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,J,Z.width,Z.height,Z.depth),Ce)if(T.layerUpdates.size>0){const se=Hf(Z.width,Z.height,T.format,T.type);for(const Pe of T.layerUpdates){const qe=Z.data.subarray(Pe*se/Z.data.BYTES_PER_ELEMENT,(Pe+1)*se/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,Z.width,Z.height,1,le,D,qe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,D,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,le,D,Z.data);else if(T.isData3DTexture)re?(oe&&t.texStorage3D(n.TEXTURE_3D,Ze,J,Z.width,Z.height,Z.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,D,Z.data)):t.texImage3D(n.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,le,D,Z.data);else if(T.isFramebufferTexture){if(oe)if(re)t.texStorage2D(n.TEXTURE_2D,Ze,J,Z.width,Z.height);else{let se=Z.width,Pe=Z.height;for(let qe=0;qe<Ze;qe++)t.texImage2D(n.TEXTURE_2D,qe,J,se,Pe,0,le,D,null),se>>=1,Pe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Z.parentNode!==se){se.appendChild(Z),h.add(T),se.onpaint=Pe=>{const qe=Pe.changedElements;for(const ge of h)qe.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{const qe=n.RGBA,ge=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,ge,dt,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(re&&oe){const se=De(ce[0]);t.texStorage2D(n.TEXTURE_2D,Ze,J,se.width,se.height)}for(let se=0,Pe=ce.length;se<Pe;se++)q=ce[se],re?Ce&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le,D,q):t.texImage2D(n.TEXTURE_2D,se,J,le,D,q);T.generateMipmaps=!1}else if(re){if(oe){const se=De(Z);t.texStorage2D(n.TEXTURE_2D,Ze,J,se.width,se.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,D,Z)}else t.texImage2D(n.TEXTURE_2D,0,J,le,D,Z);A(T)&&T.mipmapsAutoUpdate===!0&&M(ie),de.__version=ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function on(I,T,H){if(T.image.length!==6)return;const ie=We(I,T),Q=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);const ae=i.get(Q);if(Q.version!==ae.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);const de=je.getPrimaries(je.workingColorSpace),K=T.colorSpace===ls?null:je.getPrimaries(T.colorSpace),Z=T.colorSpace===ls||de===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const le=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,J=[];for(let ge=0;ge<6;ge++)!le&&!D?J[ge]=v(T.image[ge],!0,s.maxCubemapSize):J[ge]=D?T.image[ge].image:T.image[ge],J[ge]=Te(T,J[ge]);const q=J[0],ce=r.convert(T.format,T.colorSpace),re=r.convert(T.type);let oe=E(T.internalFormat,ce,re,T.normalized,T.colorSpace);const Ce=T.isVideoTexture!==!0,Ze=ae.__version===void 0||ie===!0,se=Q.dataReady;let Pe=S(T,q);rt(n.TEXTURE_CUBE_MAP,T);let qe;if(T.isDepthTexture){if(oe=_(T.format===cs,T.type),Ze)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,q.width,q.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,q.width,q.height,0,ce,re,null)}else if(le){Ce&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,oe,q.width,q.height);for(let ge=0;ge<6;ge++){qe=J[ge].mipmaps;for(let dt=0;dt<qe.length;dt++){const Zt=qe[dt];T.format!==ei?ce!==null?Ce?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,0,0,Zt.width,Zt.height,ce,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,oe,Zt.width,Zt.height,0,Zt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,0,0,Zt.width,Zt.height,ce,re,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,oe,Zt.width,Zt.height,0,ce,re,Zt.data)}}}else{if(qe=T.mipmaps,Ce&&Ze){qe.length>0&&Pe++;const ge=De(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(D){Ce?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,J[ge].width,J[ge].height,ce,re,J[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,J[ge].width,J[ge].height,0,ce,re,J[ge].data);for(let dt=0;dt<qe.length;dt++){const Ji=qe[dt].image[ge].image;Ce?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,0,0,Ji.width,Ji.height,ce,re,Ji.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,oe,Ji.width,Ji.height,0,ce,re,Ji.data)}}else{Ce?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ce,re,J[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,ce,re,J[ge]);for(let dt=0;dt<qe.length;dt++){const Zt=qe[dt];Ce?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,0,0,ce,re,Zt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,oe,ce,re,Zt.image[ge])}}}A(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ae.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function wt(I,T,H,ie,Q,ae){const de=r.convert(H.format,H.colorSpace),K=r.convert(H.type),Z=E(H.internalFormat,de,K,H.normalized,H.colorSpace),le=i.get(T),D=i.get(H);if(D.__renderTarget=T,!le.__hasExternalTextures){const J=Math.max(1,T.width>>ae),q=Math.max(1,T.height>>ae);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,Z,J,q,T.depth,0,de,K,null):t.texImage2D(Q,ae,Z,J,q,0,de,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ne(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Q,D.__webglTexture,0,Rt(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,Q,D.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tn(I,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){const ie=T.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,ae=_(T.stencilBuffer,Q),de=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ne(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(T),ae,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(T),ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,I)}else{const ie=T.textures;for(let Q=0;Q<ie.length;Q++){const ae=ie[Q],de=r.convert(ae.format,ae.colorSpace),K=r.convert(ae.type),Z=E(ae.internalFormat,de,K,ae.normalized,ae.colorSpace);ne(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(T),Z,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(T),Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(I,T,H){const ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(T.depthTexture);Q.__renderTarget=T;const ae=ie?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ae.width!==T.width||ae.height!==T.height)&&(ae.width=T.width,ae.height=T.height,T.depthTexture.needsUpdate=!0),ie?me(T.depthTexture,0):pe(T.depthTexture,0);const de=Q.__webglTexture,K=Rt(T),Z=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,le=T.depthTexture.format===cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===gs)ne(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,de,0);else if(T.depthTexture.format===cs)ne(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(I){const T=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const ie=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ie}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)Bt(T.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],I,0):Bt(T.__webglFramebuffer,I,0);else if(H){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=n.createRenderbuffer(),Tn(T.__webglDepthbuffer[ie],I,!1);else{const Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Tn(T.__webglDepthbuffer,I,!1);else{const Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gn(I,T,H){const ie=i.get(I);T!==void 0&&wt(ie.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ln(I)}function wn(I){const T=I.texture,H=i.get(I),ie=i.get(T);I.addEventListener("dispose",N),y(I);const Q=I.textures,ae=I.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=T.version,a.memory.textures++),ae){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[K][Z]=n.createFramebuffer()}else H.__webglFramebuffer[K]=n.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[K]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(de)for(let K=0,Z=Q.length;K<Z;K++){const le=i.get(Q[K]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ne(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){const Z=Q[K];H.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const le=r.convert(Z.format,Z.colorSpace),D=r.convert(Z.type),J=E(Z.internalFormat,le,D,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),q=Rt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,J,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,H.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Tn(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),rt(n.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)wt(H.__webglFramebuffer[K][Z],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else wt(H.__webglFramebuffer[K],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,Z=Q.length;K<Z;K++){const le=Q[K],D=i.get(le);let J=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,D.__webglTexture),rt(J,le),wt(H.__webglFramebuffer,I,le,n.COLOR_ATTACHMENT0+K,J,0),A(le)&&M(J)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),rt(K,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)wt(H.__webglFramebuffer[Z],I,T,n.COLOR_ATTACHMENT0,K,Z);else wt(H.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,K,0);A(T)?M(K):T.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ln(I)}function F(I){const T=I.textures;for(let H=0,ie=T.length;H<ie;H++){const Q=T[H];if(A(Q)&&Q.mipmapsAutoUpdate===!0){const ae=R(I),de=i.get(Q).__webglTexture;t.bindTexture(ae,de),M(ae),t.unbindTexture()}}}const Xt=[];function bt(I){if(I.samples>0){if(ne(I)===!1){const T=I.textures,H=I.width,ie=I.height;let Q=n.COLOR_BUFFER_BIT;const ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(I),K=T.length>1;if(K)for(let le=0;le<T.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let le=0;le<T.length;le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const D=i.get(T[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,H,ie,0,0,H,ie,Q,n.NEAREST),l===!0&&(Xt.length=0,Xt.push(n.COLOR_ATTACHMENT0+le),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Xt.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<T.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const D=i.get(T[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Rt(I){return Math.min(s.maxSamples,I.samples)}function ne(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(I){const T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Te(I,T){const H=I.colorSpace,ie=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Bn&&H!==ls&&(je.getTransfer(H)===ft?(ie!==ei||Q!==Nn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",H)),T}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=V,this.getTextureUnits=j,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ye,this.setTexture3D=Le,this.setTextureCube=me,this.rebindTextures=gn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ne,this.dispose=k}function x1(n,e){function t(i,s=ls){let r;const a=je.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===y0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===S0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===v0)return n.BYTE;if(i===M0)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===Ah)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===b0)return n.ALPHA;if(i===E0)return n.RGB;if(i===ei)return n.RGBA;if(i===gs)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===Rh)return n.RED;if(i===Ch)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===Ih)return n.RG_INTEGER;if(i===Lh)return n.RGBA_INTEGER;if(i===Yo||i===Zo||i===Jo||i===jo)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uu||i===hu||i===du||i===fu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===du)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===gu||i===_u||i===xu||i===fl||i===vu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pu||i===mu)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_u)return r.COMPRESSED_R11_EAC;if(i===xu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fl)return r.COMPRESSED_RG11_EAC;if(i===vu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mu||i===yu||i===Su||i===bu||i===Eu||i===Au||i===Tu||i===wu||i===Ru||i===Cu||i===Iu||i===Lu||i===Pu||i===Du)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Su)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Au)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nu||i===Uu||i===Fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nu)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ou||i===Bu||i===pl||i===zu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ou)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`;class y1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new K0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ai({vertexShader:v1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new Ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S1 extends ys{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",f=new y1,m={},v=t.getContextAttributes();let A=null,M=null;const R=[],E=[],_=new Oe;let S=null,y=null;const b=new In;b.viewport=new gt;const C=new In;C.viewport=new gt;const N=[b,C],O=new yM;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=R[Y];return pe===void 0&&(pe=new dc,R[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=R[Y];return pe===void 0&&(pe=new dc,R[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=R[Y];return pe===void 0&&(pe=new dc,R[Y]=pe),pe.getHandSpace()};function X(Y){const pe=E.indexOf(Y.inputSource);if(pe===-1)return;const ye=R[pe];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||a),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",te);for(let Y=0;Y<R.length;Y++){const pe=E[Y];pe!==null&&(E[Y]=null,R[Y].disconnect(pe))}P=null,k=null,f.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(A),p=null,d=null,h=null,s=null,M=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),y!==null){const Y=y.camera;Y.fov=y.fov,Y.zoom=y.zoom,Y.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Le=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?cs:gs,Le=v.stencil?Pr:Ti);const ze={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ei(d.textureWidth,d.textureHeight,{format:ei,type:Nn,depthTexture:new Nr(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ei(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function te(Y){for(let pe=0;pe<Y.removed.length;pe++){const ye=Y.removed[pe],Le=E.indexOf(ye);Le>=0&&(E[Le]=null,R[Le].disconnect(ye))}for(let pe=0;pe<Y.added.length;pe++){const ye=Y.added[pe];let Le=E.indexOf(ye);if(Le===-1){for(let ze=0;ze<R.length;ze++)if(ze>=E.length){E.push(ye),Le=ze;break}else if(E[ze]===null){E[ze]=ye,Le=ze;break}if(Le===-1)break}const me=R[Le];me&&me.connect(ye)}}function $(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let pe=Y.near,ye=Y.far;f.texture!==null&&(f.depthNear>0&&(pe=f.depthNear),f.depthFar>0&&(ye=f.depthFar)),O.near=C.near=b.near=pe,O.far=C.far=b.far=ye,(P!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,k=O.far),O.layers.mask=Y.layers.mask|6,b.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;const Le=Y.parent,me=O.cameras;$(O,Le);for(let ze=0;ze<me.length;ze++)$(me[ze],Le);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),y===null&&Y.isPerspectiveCamera&&(y={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,O,Le)};function V(Y,pe,ye){ye===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Dr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(Y){return m[Y]};let j=null;function xe(Y,pe){if(u=pe.getViewerPose(c||a),g=pe,u!==null){const ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Le=!1;ye.length!==O.cameras.length&&(O.cameras.length=0,Le=!0);for(let Ne=0;Ne<ye.length;Ne++){const rt=ye[Ne];let We=null;if(p!==null)We=p.getViewport(rt);else{const nt=h.getViewSubImage(d,rt);We=nt.viewport,Ne===0&&(e.setRenderTargetTextures(M,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(M))}let Fe=N[Ne];Fe===void 0&&(Fe=new In,Fe.layers.enable(Ne),Fe.viewport=new gt,N[Ne]=Fe),Fe.matrix.fromArray(rt.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(rt.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(We.x,We.y,We.width,We.height),Ne===0&&(O.matrix.copy(Fe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Le===!0&&O.cameras.push(Fe)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Ne=h.getDepthInformation(ye[0]);Ne&&Ne.isValid&&Ne.texture&&f.init(Ne,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<ye.length;Ne++){const rt=ye[Ne].camera;if(rt){let We=m[rt];We||(We=new K0,m[rt]=We);const Fe=h.getCameraImage(rt);We.sourceTexture=Fe}}}}for(let ye=0;ye<R.length;ye++){const Le=E[ye],me=R[ye];Le!==null&&me!==void 0&&me.update(Le,pe,c||a)}j&&j(Y,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}const Ue=new tg;Ue.setAnimationLoop(xe),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}}const b1=new ke,hg=new He;hg.set(-1,0,0,0,1,0,0,0,1);function E1(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Y0(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,A):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===bn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===bn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=e.get(m),A=v.envMap,M=v.envMapRotation;A&&(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(b1.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(hg),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,A){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=A*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){const v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A1(n,e,t,i){let s={},r={};function a(v,A){const M=A.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));const R=A.program;i.updateUBOMapping(v,R);const E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const A=n.createBuffer(),M=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){const A=s[v.id],M=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,_=M.length;E<_;E++){const S=M[E];if(Array.isArray(S))for(let y=0,b=S.length;y<b;y++)u(S[y],E,y,R);else u(S,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,A,M,R){if(d(v,A,M,R)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let y=0;y<_.length;y++){const b=_[y],C=x(b,!0);h(b,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function h(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function d(v,A,M,R){const E=v.value,_=A+"_"+M;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);const S=R[_];let y=!1;for(let b=0;b<E.length;b++)p(E[b],S,b)===!0&&(y=!0);return y}return p(E,R,_)}function p(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{const R=A[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){const A=v.uniforms;let M=0;const R=16;for(let _=0,S=A.length;_<S;_++){const y=Array.isArray(A[_])?A[_]:[A[_]];for(let b=0,C=y.length;b<C;b++){const N=y[b],O=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(A[_])||Array.isArray(N.value);let k=M;for(let B=0,te=O.length;B<te;B++){const $=O[B],V=x($,P),j=M%R,xe=j%V.boundary,Ue=j+xe;M+=xe,Ue!==0&&R-Ue<V.storage&&(M+=R-Ue),B===0&&(k=M),M+=V.storage}const X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((M-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}const E=M%R;return E>0&&(M+=R-E),v.__size=M,v.__cache={},this}function x(v,A){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){const A=v.target;A.removeEventListener("dispose",f),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const T1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function w1(){return mi===null&&(mi=new zh(T1,16,16,Ws,wi),mi.name="DFG_LUT",mi.minFilter=kt,mi.magFilter=kt,mi.wrapS=Mi,mi.wrapT=Mi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class R1{constructor(e={}){const{canvas:t=nv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Nn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,f=new Set([Lh,Ih,Ch]),m=new Set([Nn,Ti,Pa,Pr,Th,wh]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,E=null;const _=[],S=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let C=!1,N=null,O=null,P=null,k=null;this._outputColorSpace=zt;let X=0,B=0,te=null,$=-1,V=null;const j=new gt,xe=new gt;let Ue=null;const Y=new Me(0);let pe=0,ye=t.width,Le=t.height,me=1,ze=null,Dt=null;const Ne=new gt(0,0,ye,Le),rt=new gt(0,0,ye,Le);let We=!1;const Fe=new Ba,nt=new Hh;let ht=!1,on=!1;const wt=new ke,Tn=new L,Bt=new gt,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gn=!1;function wn(){return te===null?me:1}let F=i;function Xt(w,U){return t.getContext(w,U)}let bt,Rt,ne,Ye,Te,De,I,T,H,ie,Q,ae,de,K,Z,le,D,J,q,ce,re,oe,Ce;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eh}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){const U="webgl2";if(F=Xt(U,w),F===null)throw Xt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(w){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be("WebGLRenderer: "+w.message),w}function Ze(){bt=new Lb(F),bt.init(),re=new x1(F,bt),Rt=new Mb(F,bt,e,re),ne=new g1(F,bt),Rt.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),O=F.createFramebuffer(),P=F.createFramebuffer(),k=F.createFramebuffer(),Ye=new Nb(F),Te=new n1,De=new _1(F,bt,ne,Te,Rt,re,Ye),I=new Ib(b),T=new FM(F),oe=new xb(F,T),H=new Pb(F,T,Ye,oe),ie=new Fb(F,H,T,oe,Ye),J=new Ub(F,Rt,De),Z=new yb(Te),Q=new t1(b,I,bt,Rt,oe,Z),ae=new E1(b,Te),de=new s1,K=new u1(bt),D=new _b(b,I,ne,ie,g,l),le=new m1(b,ie,Rt),Ce=new A1(F,Ye,Rt,ne),q=new vb(F,bt,Ye),ce=new Db(F,bt,Ye),Ye.programs=Q.programs,b.capabilities=Rt,b.extensions=bt,b.properties=Te,b.renderLists=de,b.shadowMap=le,b.state=ne,b.info=Ye}x!==Nn&&(y=new Bb(x,t.width,t.height,o,s,r));const se=new S1(b,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(w){w!==void 0&&(me=w,this.setSize(ye,Le,!1))},this.getSize=function(w){return w.set(ye,Le)},this.setSize=function(w,U,W=!0){if(se.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,Le=U,t.width=Math.floor(w*me),t.height=Math.floor(U*me),W===!0&&(t.style.width=w+"px",t.style.height=U+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(ye*me,Le*me).floor()},this.setDrawingBufferSize=function(w,U,W){ye=w,Le=U,me=W,t.width=Math.floor(w*W),t.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===Nn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,U,W,z){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,U,W,z),ne.viewport(j.copy(Ne).multiplyScalar(wn()).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,U,W,z){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,U,W,z),ne.scissor(xe.copy(rt).multiplyScalar(wn()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(w){ne.setScissorTest(We=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){Dt=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let z=0;if(w){let G=!1;if(te!==null){const fe=te.texture.format;G=f.has(fe)}if(G){const fe=te.texture.type,Se=m.has(fe),he=D.getClearColor(),ve=D.getClearAlpha(),we=he.r,Ge=he.g,et=he.b;Se?(v[0]=we,v[1]=Ge,v[2]=et,v[3]=ve,F.clearBufferuiv(F.COLOR,0,v)):(A[0]=we,A[1]=Ge,A[2]=et,A[3]=ve,F.clearBufferiv(F.COLOR,0,A))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),D.dispose(),de.dispose(),K.dispose(),De.dispose(),Te.dispose(),I.dispose(),ie.dispose(),H.dispose(),oe.dispose(),Ce.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Fd),se.removeEventListener("sessionend",Od),Ss.stop()};function Pe(w){w.preventDefault(),_l("WebGLRenderer: Context Lost."),C=!0}function qe(){_l("WebGLRenderer: Context Restored."),C=!1;const w=Ye.autoReset,U=le.enabled,W=le.autoUpdate,z=le.needsUpdate,G=le.type;Ze(),Ye.autoReset=w,le.enabled=U,le.autoUpdate=W,le.needsUpdate=z,le.type=G}function ge(w){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function dt(w){const U=w.target;U.removeEventListener("dispose",dt),Zt(U)}function Zt(w){Ji(w),Te.remove(w)}function Ji(w){const U=Te.get(w).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,z,G,fe){U===null&&(U=ln);const Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=px(w,U,W,z,G);ne.setMaterial(z,Se);let ve=W.index,we=1;if(z.wireframe===!0){if(ve=H.getWireframeAttribute(W),ve===void 0)return;we=2}const Ge=W.drawRange,et=W.attributes.position;let be=Ge.start*we,tt=(Ge.start+Ge.count)*we;fe!==null&&(be=Math.max(be,fe.start*we),tt=Math.min(tt,(fe.start+fe.count)*we)),ve!==null?(be=Math.max(be,0),tt=Math.min(tt,ve.count)):et!=null&&(be=Math.max(be,0),tt=Math.min(tt,et.count));const Gt=tt-be;if(Gt<0||Gt===1/0)return;oe.setup(G,z,he,W,ve);let Ct,Et=q;if(ve!==null&&(Ct=T.get(ve),Et=ce,Et.setIndex(Ct)),G.isMesh)z.wireframe===!0?(ne.setLineWidth(z.wireframeLinewidth*wn()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(G.isLine){let cn=z.linewidth;cn===void 0&&(cn=1),ne.setLineWidth(cn*wn()),G.isLineSegments?Et.setMode(F.LINES):G.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else G.isPoints?Et.setMode(F.POINTS):G.isSprite&&Et.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const cn=G._multiDrawStarts,Ee=G._multiDrawCounts,_n=G._multiDrawCount,at=ve?T.get(ve).bytesPerElement:1,bs=Te.get(z).currentProgram.getUniforms();for(let un=0;un<_n;un++)bs.setValue(F,"_gl_DrawID",un),Et.render(cn[un]/at,Ee[un])}else if(G.isInstancedMesh)Et.renderInstances(be,Gt,G.count);else if(W.isInstancedBufferGeometry){const cn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,cn);Et.renderInstances(be,Gt,Ee)}else Et.render(be,Gt)};function Ud(w,U,W,z){N!==null&&w.isNodeMaterial&&N.setObject(z,w),ht===!0&&Z.setState(w,W,!1),w.transparent===!0&&w.side===yn&&w.forceSinglePass===!1?(w.side=bn,w.needsUpdate=!0,qr(w,U,z),w.side=ms,w.needsUpdate=!0,qr(w,U,z),w.side=yn):qr(w,U,z)}this.compile=function(w,U,W=null){W===null&&(W=w),N!==null&&N.renderStart(w,U,W),E=K.get(W),E.init(U),S.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),on=this.localClippingEnabled,ht=Z.init(this.clippingPlanes,on),ht===!0&&Z.setGlobalState(this.clippingPlanes,U),N!==null&&le.render(E.state.shadowsArray,W,U);const z=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const fe=G.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){const he=fe[Se];Ud(he,W,U,G),z.add(he)}else Ud(fe,W,U,G),z.add(fe)}),E=S.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(w,U,W=null){const z=this.compile(w,U,W);return new Promise(G=>{function fe(){if(z.forEach(function(Se){const ve=Te.get(Se).currentProgram;(ve===void 0||ve.isReady())&&z.delete(Se)}),z.size===0){G(w);return}setTimeout(fe,10)}bt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let tc=null;function dx(w){tc&&tc(w)}function Fd(){Ss.stop()}function Od(){Ss.start()}const Ss=new tg;Ss.setAnimationLoop(dx),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(w){tc=w,se.setAnimationLoop(w),w===null?Ss.stop():Ss.start()},se.addEventListener("sessionstart",Fd),se.addEventListener("sessionend",Od),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(w,U);const W=se.enabled===!0&&se.isPresenting===!0,z=y!==null&&(te===null||W)&&y.begin(b,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,U,te),E=K.get(w,S.length),E.init(U),E.state.textureUnits=De.getTextureUnits(),S.push(E),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?nt.setFromArrayCamera(U):Fe.setFromProjectionMatrix(wt,ti,U.reversedDepth),on=this.localClippingEnabled,ht=Z.init(this.clippingPlanes,on),R=de.get(w,_.length),R.init(),_.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Se=b.xr.getDepthSensingMesh();Se!==null&&nc(Se,U,-1/0,b.sortObjects)}nc(w,U,0,b.sortObjects),R.finish(),N!==null&&N.updateLights(E.state.lightsArray),b.sortObjects===!0&&R.sort(ze,Dt),gn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,gn&&D.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Z.beginShadows();const G=E.state.shadowsArray;if(le.render(G,w,U),ht===!0&&Z.endShadows(),(z&&y.hasRenderPass())===!1){const Se=R.opaque,he=R.transmissive;if(E.setupLights(),U.isArrayCamera){const ve=U.cameras;if(he.length>0)for(let we=0,Ge=ve.length;we<Ge;we++){const et=ve[we];zd(Se,he,w,et)}gn&&D.render(w);for(let we=0,Ge=ve.length;we<Ge;we++){const et=ve[we];Bd(R,w,et,et.viewport)}}else he.length>0&&zd(Se,he,w,U),gn&&D.render(w),Bd(R,w,U)}te!==null&&B===0&&(De.updateMultisampleRenderTarget(te),De.updateRenderTargetMipmap(te)),z&&y.end(b),w.isScene===!0&&w.onAfterRender(b,w,U),oe.resetDefaultState(),$=-1,V=null,S.pop(),S.length>0?(E=S[S.length-1],De.setTextureUnits(E.state.textureUnits),ht===!0&&Z.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,N!==null&&N.renderEnd()};function nc(w,U,W,z){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const Se=U.isArrayCamera?nt:Fe;if(!w.frustumCulled||w.intersectsFrustum(Se)){z&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);const he=ie.update(w),ve=w.material;ve.visible&&R.push(w,he,ve,W,Bt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Se=U.isArrayCamera?nt:Fe;if(!w.frustumCulled||w.intersectsFrustum(Se)){const he=ie.update(w),ve=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Bt.copy(he.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(ve)){const we=he.groups;for(let Ge=0,et=we.length;Ge<et;Ge++){const be=we[Ge],tt=ve[be.materialIndex];tt&&tt.visible&&R.push(w,he,tt,W,Bt.z,be,U)}}else ve.visible&&R.push(w,he,ve,W,Bt.z,null,U)}}}const fe=w.children;for(let Se=0,he=fe.length;Se<he;Se++)nc(fe[Se],U,W,z)}function Bd(w,U,W,z){const{opaque:G,transmissive:fe,transparent:Se}=w;E.setupLightsView(W),ht===!0&&Z.setGlobalState(b.clippingPlanes,W),z&&ne.viewport(j.copy(z)),G.length>0&&so(G,U,W),fe.length>0&&so(fe,U,W),Se.length>0&&so(Se,U,W),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function zd(w,U,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){const be=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Ei(1,1,{generateMipmaps:!0,type:be?wi:Nn,minFilter:yi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const fe=E.state.transmissionRenderTarget[z.id],Se=z.viewport||j;fe.setSize(Se.z*b.transmissionResolutionScale,Se.w*b.transmissionResolutionScale);const he=b.getRenderTarget(),ve=b.getActiveCubeFace(),we=b.getActiveMipmapLevel();b.setRenderTarget(fe),b.getClearColor(Y),pe=b.getClearAlpha(),pe<1&&b.setClearColor(16777215,.5),b.clear(),gn&&D.render(W);const Ge=b.toneMapping;b.toneMapping=Xi;const et=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),ht===!0&&Z.setGlobalState(b.clippingPlanes,z),so(w,W,z),De.updateMultisampleRenderTarget(fe),De.updateRenderTargetMipmap(fe),bt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let tt=0,Gt=U.length;tt<Gt;tt++){const Ct=U[tt],{object:Et,geometry:cn,material:Ee,group:_n}=Ct;if(Ee.side===yn&&Et.layers.test(z.layers)){const at=Ee.side;Ee.side=bn,Ee.needsUpdate=!0,kd(Et,W,z,cn,Ee,_n),Ee.side=at,Ee.needsUpdate=!0,be=!0}}be===!0&&(De.updateMultisampleRenderTarget(fe),De.updateRenderTargetMipmap(fe))}b.setRenderTarget(he,ve,we),b.setClearColor(Y,pe),et!==void 0&&(z.viewport=et),b.toneMapping=Ge}function so(w,U,W){const z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,fe=w.length;G<fe;G++){const Se=w[G],{object:he,geometry:ve,group:we}=Se;let Ge=Se.material;Ge.allowOverride===!0&&z!==null&&(Ge=z),he.layers.test(W.layers)&&kd(he,U,W,ve,Ge,we)}}function kd(w,U,W,z,G,fe){N!==null&&G.isNodeMaterial&&N.setObject(w,G),w.onBeforeRender(b,U,W,z,G,fe),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(b,U,W,z,w,fe),G.transparent===!0&&G.side===yn&&G.forceSinglePass===!1?(G.side=bn,G.needsUpdate=!0,b.renderBufferDirect(W,U,z,G,w,fe),G.side=ms,G.needsUpdate=!0,b.renderBufferDirect(W,U,z,G,w,fe),G.side=yn):b.renderBufferDirect(W,U,z,G,w,fe),w.onAfterRender(b,U,W,z,G,fe)}function Hd(w){let U=0;for(const W of w)W.texture!==null&&U++;return U}function qr(w,U,W){U.isScene!==!0&&(U=ln);const z=Te.get(w),G=E.state.lights,fe=E.state.shadowsArray,Se=G.state.version,he=Q.getParameters(w,G.state,fe,U,W,E.state.lightProbeGridArray),ve=Q.getProgramCacheKey(he);let we=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const Ge=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=I.get(w.envMap||z.environment,Ge),z.envMapRotation=z.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,we===void 0&&(w.addEventListener("dispose",dt),we=new Map,z.programs=we,z.programVariants=new Map);let et=we.get(ve);if(et!==void 0){if(z.currentProgram===et&&z.lightsStateVersion===Se)return Vd(w,he),et}else he.uniforms=Q.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,W,he),w.onBeforeCompile(he,b),et=Q.acquireProgram(he,ve),we.set(ve,et),z.uniforms=he.uniforms;const be=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(be.clippingPlanes=Z.uniform),Vd(w,he),z.needsLights=gx(w),z.lightsStateVersion=Se,z.needsLights&&(be.ambientLightColor.value=G.state.ambient,be.lightProbe.value=G.state.probe,be.sunLights.value=G.state.sun,be.sunLightShadows.value=G.state.sunShadow,be.directionalLights.value=G.state.directional,be.directionalLightShadows.value=G.state.directionalShadow,be.spotLights.value=G.state.spot,be.spotLightShadows.value=G.state.spotShadow,be.rectAreaLights.value=G.state.rectArea,be.ltc_1.value=G.state.rectAreaLTC1,be.ltc_2.value=G.state.rectAreaLTC2,be.pointLights.value=G.state.point,be.pointLightShadows.value=G.state.pointShadow,be.hemisphereLights.value=G.state.hemi,be.sunShadowMatrix.value=G.state.sunShadowMatrix,be.sunShadowCascade.value=G.state.sunShadowCascade,be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,be.spotLightMatrix.value=G.state.spotLightMatrix,be.spotLightMap.value=G.state.spotLightMap,be.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Hd(E.state.lightProbeGridArray),z.currentProgram=et,z.uniformsList=null,et}function fx(w,U,W,z,G){const fe=Te.get(w),Se=fe.currentProgram.id+","+z+","+G;let he=fe.programVariants.get(Se);return he===void 0?(he=qr(w,U,W),fe.programVariants.set(Se,he)):(fe.currentProgram=he,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=G),he}function Gd(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=tl.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Vd(w,U){const W=Te.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function px(w,U,W,z,G){U.isScene!==!0&&(U=ln),De.resetTextureUnits();const fe=U.fog,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,he=te===null?b.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:je.workingColorSpace,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,we=I.get(z.envMap||Se,ve),Ge=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,et=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!W.morphAttributes.position,tt=!!W.morphAttributes.normal,Gt=!!W.morphAttributes.color;let Ct=Xi;z.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ct=b.toneMapping);const Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,cn=Et!==void 0?Et.length:0,Ee=Te.get(z),_n=E.state.lights;if(ht===!0&&(on===!0||w!==V)){const Nt=w===V&&z.id===$;Z.setState(z,w,Nt)}let at=!1,bs=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==_n.state.version||G.isBatchedMesh&&Ee.batching===!1||!G.isBatchedMesh&&Ee.batching===!0||G.isBatchedMesh&&Ee.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ee.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ee.instancing===!1||!G.isInstancedMesh&&Ee.instancing===!0||G.isSkinnedMesh&&Ee.skinning===!1||!G.isSkinnedMesh&&Ee.skinning===!0||G.isInstancedMesh&&Ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ee.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ee.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ee.instancingMorph===!1&&G.morphTexture!==null||Ee.envMap!==we||z.fog===!0&&Ee.fog!==fe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Z.numPlanes||Ee.numIntersection!==Z.numIntersection)||Ee.vertexAlphas!==Ge||Ee.vertexTangents!==et||Ee.morphTargets!==be||Ee.morphNormals!==tt||Ee.morphColors!==Gt||Ee.morphTargetsCount!==cn||Ee.numLightProbeGrids!==Hd(E.state.lightProbeGridArray)?at=!0:(Ee.outputColorSpace!==he||Ee.toneMapping!==Ct)&&(bs=!0):(at=!0,Ee.__version=z.version);let un=Ee.currentProgram;(at===!0||bs===!0)&&(un=bs===!0?fx(z,U,G,he,Ct):qr(z,U,G),N&&z.isNodeMaterial&&N.onUpdateProgram(z,un,Ee));let ro=!1,ji=!1,Es=!1;const st=un.getUniforms(),sn=Ee.uniforms;if(ne.useProgram(un.program)&&(ro=!0,ji=!0,Es=!0),z.id!==$&&($=z.id,ji=!0),ro||V!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),st.setValue(F,"projectionMatrix",w.projectionMatrix),st.setValue(F,"viewMatrix",w.matrixWorldInverse);const Jt=st.map.cameraPosition;Jt!==void 0&&Jt.setValue(F,Tn.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&st.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&st.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,ji=!0,Es=!0)}if(Ee.needsLights&&(_n.state.sunShadowMap.length>0&&st.setValue(F,"sunShadowMap",_n.state.sunShadowMap,De),_n.state.directionalShadowMap.length>0&&st.setValue(F,"directionalShadowMap",_n.state.directionalShadowMap,De),_n.state.spotShadowMap.length>0&&st.setValue(F,"spotShadowMap",_n.state.spotShadowMap,De),_n.state.pointShadowMap.length>0&&st.setValue(F,"pointShadowMap",_n.state.pointShadowMap,De)),G.isSkinnedMesh){st.setOptional(F,G,"bindMatrix"),st.setOptional(F,G,"bindMatrixInverse");const Nt=G.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),st.setValue(F,"boneTexture",Nt.boneTexture,De))}G.isBatchedMesh&&(st.setOptional(F,G,"batchingTexture"),st.setValue(F,"batchingTexture",G._matricesTexture,De),st.setOptional(F,G,"batchingIdTexture"),st.setValue(F,"batchingIdTexture",G._indirectTexture,De),st.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&st.setValue(F,"batchingColorTexture",G._colorsTexture,De));const Zn=W.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&J.update(G,W,un),(ji||Ee.receiveShadow!==G.receiveShadow)&&(Ee.receiveShadow=G.receiveShadow,st.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=w1()),ji){if(st.setValue(F,"toneMappingExposure",b.toneMappingExposure),Ee.needsLights&&mx(sn,Es),fe&&z.fog===!0&&ae.refreshFogUniforms(sn,fe),ae.refreshMaterialUniforms(sn,z,me,Le,E.state.transmissionRenderTarget[w.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const Nt=M;let Jt=0;for(const Ii of E.state.lightProbeGridArray)Ii.texture!==null&&(Nt.textures[Jt]=Ii.texture,Nt.min[Jt]=Ii.boundingBox.min,Nt.max[Jt]=Ii.boundingBox.max,Nt.resolution[Jt]=Ii.resolution,Jt++);for(const Ii in Nt)Nt[Ii].length=Jt;sn.probesSH.value=Nt.textures,sn.probesMin.value=Nt.min,sn.probesMax.value=Nt.max,sn.probesResolution.value=Nt.resolution}tl.upload(F,Gd(Ee),sn,De)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(tl.upload(F,Gd(Ee),sn,De),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&st.setValue(F,"center",G.center),st.setValue(F,"modelViewMatrix",G.modelViewMatrix),st.setValue(F,"normalMatrix",G.normalMatrix),st.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){const Nt=z.uniformsGroups;for(let Jt=0,Ii=Nt.length;Jt<Ii;Jt++){const Xd=Nt[Jt];Ce.update(Xd,un),Ce.bind(Xd,un)}}return un}function mx(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function gx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,U,W){const z=Te.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Te.get(w.texture).__webglTexture=U,Te.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const W=Te.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){te=w,X=U,B=W;let z=null,G=!1,fe=!1;if(w){const he=Te.get(w);if(he.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(F.FRAMEBUFFER,he.__webglFramebuffer),j.copy(w.viewport),xe.copy(w.scissor),Ue=w.scissorTest,ne.viewport(j),ne.scissor(xe),ne.setScissorTest(Ue),$=-1;return}else if(he.__webglFramebuffer===void 0)De.setupRenderTarget(w);else if(he.__hasExternalTextures)De.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ge=w.depthTexture;if(he.__boundDepthTexture!==Ge){if(Ge!==null&&Te.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(w)}}const ve=w.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(fe=!0);const we=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(we[U])?z=we[U][W]:z=we[U],G=!0):w.samples>0&&De.useMultisampledRTT(w)===!1?z=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(we)?z=we[W]:z=we,j.copy(w.viewport),xe.copy(w.scissor),Ue=w.scissorTest}else j.copy(Ne).multiplyScalar(me).floor(),xe.copy(rt).multiplyScalar(me).floor(),Ue=We;if(W!==0&&(z=O),ne.bindFramebuffer(F.FRAMEBUFFER,z)&&ne.drawBuffers(w,z),ne.viewport(j),ne.scissor(xe),ne.setScissorTest(Ue),G){const he=Te.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,W)}else if(fe){const he=U;for(let ve=0;ve<w.textures.length;ve++){const we=Te.get(w.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,we.__webglTexture,W,he)}}else if(w!==null&&W!==0){const he=Te.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,W)}$=-1};function Wd(w){const U=Te.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Rt.textureFormatReadable(w.format),U.__typeReadable=Rt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,z,G,fe,Se,he=0){if(!(w&&w.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve){ne.bindFramebuffer(F.FRAMEBUFFER,ve);try{const we=w.textures[he],Ge=we.format,et=we.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);const be=Wd(we);if(be.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-z&&W>=0&&W<=w.height-G&&F.readPixels(U,W,z,G,re.convert(Ge),re.convert(et),fe)}finally{const we=te!==null?Te.get(te).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,z,G,fe,Se,he=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve)if(U>=0&&U<=w.width-z&&W>=0&&W<=w.height-G){ne.bindFramebuffer(F.FRAMEBUFFER,ve);const we=w.textures[he],Ge=we.format,et=we.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);const be=Wd(we);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(U,W,z,G,re.convert(Ge),re.convert(et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Gt=te!==null?Te.get(te).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,Gt);const Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await iv(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(tt),F.deleteSync(Ct),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){const z=Math.pow(2,-W),G=Math.floor(w.image.width*z),fe=Math.floor(w.image.height*z),Se=U!==null?U.x:0,he=U!==null?U.y:0;De.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Se,he,G,fe),ne.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,z=null,G=0,fe=0){let Se,he,ve,we,Ge,et,be,tt,Gt;const Ct=w.isCompressedTexture?w.mipmaps[fe]:w.image;if(W!==null)Se=W.max.x-W.min.x,he=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,we=W.min.x,Ge=W.min.y,et=W.isBox3?W.min.z:0;else{const st=Math.pow(2,-G);Se=Math.floor(Ct.width*st),he=Math.floor(Ct.height*st),w.isDataArrayTexture?ve=Ct.depth:w.isData3DTexture?ve=Math.floor(Ct.depth*st):ve=1,we=0,Ge=0,et=0}z!==null?(be=z.x,tt=z.y,Gt=z.z):(be=0,tt=0,Gt=0);const Et=re.convert(U.format),cn=re.convert(U.type);let Ee;U.isData3DTexture?(De.setTexture3D(U,0),Ee=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(De.setTexture2DArray(U,0),Ee=F.TEXTURE_2D_ARRAY):(De.setTexture2D(U,0),Ee=F.TEXTURE_2D),ne.activeTexture(F.TEXTURE0),ne.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ne.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ne.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const _n=ne.getParameter(F.UNPACK_ROW_LENGTH),at=ne.getParameter(F.UNPACK_IMAGE_HEIGHT),bs=ne.getParameter(F.UNPACK_SKIP_PIXELS),un=ne.getParameter(F.UNPACK_SKIP_ROWS),ro=ne.getParameter(F.UNPACK_SKIP_IMAGES);ne.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),ne.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),ne.pixelStorei(F.UNPACK_SKIP_PIXELS,we),ne.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),ne.pixelStorei(F.UNPACK_SKIP_IMAGES,et);const ji=w.isDataArrayTexture||w.isData3DTexture,Es=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const st=Te.get(w),sn=Te.get(U),Zn=Te.get(st.__renderTarget),Nt=Te.get(sn.__renderTarget);ne.bindFramebuffer(F.READ_FRAMEBUFFER,Zn.__webglFramebuffer),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Jt=0;Jt<ve;Jt++)ji&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,G,et+Jt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(U).__webglTexture,fe,Gt+Jt)),F.blitFramebuffer(we,Ge,we+Se,Ge+he,be,tt,be+Se,tt+he,F.DEPTH_BUFFER_BIT,F.NEAREST);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Te.has(w)){const st=Te.get(w),sn=Te.get(U);ne.bindFramebuffer(F.READ_FRAMEBUFFER,P),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Zn=0;Zn<ve;Zn++)ji?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,st.__webglTexture,G,et+Zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,st.__webglTexture,G),Es?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,fe,Gt+Zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,fe),G!==0?F.blitFramebuffer(we,Ge,we+Se,Ge+he,be,tt,be+Se,tt+he,F.COLOR_BUFFER_BIT,F.NEAREST):Es?F.copyTexSubImage3D(Ee,fe,be,tt,Gt+Zn,we,Ge,Se,he):F.copyTexSubImage2D(Ee,fe,be,tt,we,Ge,Se,he);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Es?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ee,fe,be,tt,Gt,Se,he,ve,Et,cn,Ct.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,fe,be,tt,Gt,Se,he,ve,Et,Ct.data):F.texSubImage3D(Ee,fe,be,tt,Gt,Se,he,ve,Et,cn,Ct):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,fe,be,tt,Se,he,Et,cn,Ct.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,fe,be,tt,Ct.width,Ct.height,Et,Ct.data):F.texSubImage2D(F.TEXTURE_2D,fe,be,tt,Se,he,Et,cn,Ct);ne.pixelStorei(F.UNPACK_ROW_LENGTH,_n),ne.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at),ne.pixelStorei(F.UNPACK_SKIP_PIXELS,bs),ne.pixelStorei(F.UNPACK_SKIP_ROWS,un),ne.pixelStorei(F.UNPACK_SKIP_IMAGES,ro),fe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ee),ne.unbindTexture()},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&De.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?De.setTextureCube(w,0):w.isData3DTexture?De.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?De.setTexture2DArray(w,0):De.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){X=0,B=0,te=null,ne.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const Cs={name:"ルミ",hairColor:"#e5639a",hairStyle:"bob",eyeColor:"#4455cc",outfitColor:"#7a6ff0",outfitPattern:"plain",ear:"cat",weapon:"blaster",back:"wing",personality:"cheerful"},C1=["bob","twin","long","ponytail","braid","short"],I1=["none","cat","antenna","rabbit","headgear"],L1=["blade","blaster","wand","hammer","dagger","missile"],P1=["none","wing","pack","jet","ribbon"],D1=["plain","stripe","dot","check"];function Zh(n){const e={...Cs,...n??{}};return C1.includes(e.hairStyle)||(e.hairStyle=Cs.hairStyle),I1.includes(e.ear)||(e.ear=Cs.ear),L1.includes(e.weapon)||(e.weapon=Cs.weapon),P1.includes(e.back)||(e.back=Cs.back),D1.includes(e.outfitPattern)||(e.outfitPattern="plain"),Zu.includes(e.personality)||(e.personality=Cs.personality),e.name||(e.name=Cs.name),e}const $e={blade:{id:"blade",label:"ブレード",kind:"melee",range:70,aim:.03,speed:1,move:1,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"命中・連射・機動のバランス型"},blaster:{id:"blaster",label:"ブラスター",kind:"ranged",range:999,aim:-.03,speed:.95,move:1.02,volley:3,volleyIntervalMs:80,projectileSpeed:150,profile:"3連射のバースト。狙いは甘め"},wand:{id:"wand",label:"ステッキ",kind:"ranged",range:999,aim:.08,speed:1.25,move:.96,volley:4,volleyIntervalMs:70,projectileSpeed:170,profile:"精密な4連射。判断の間隔と機動は鈍い"},hammer:{id:"hammer",label:"ハンマー",kind:"melee",range:64,aim:.12,speed:1.35,move:.9,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最も避けにくい一撃。溜め・連射・機動すべて重い"},dagger:{id:"dagger",label:"デュアルダガー",kind:"melee",range:62,aim:-.08,speed:.6,move:1.08,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最速の連打と機動。一撃は見切られやすい"},missile:{id:"missile",label:"ミサイルランチャー",kind:"ranged",range:999,aim:.05,speed:1.4,move:.94,volley:4,volleyIntervalMs:0,projectileSpeed:38,profile:"ロックオンして誘導弾4発を一斉発射。横へ大きく振られると外れる"}},N1={dagger:180,blade:240,wand:240,blaster:280,hammer:380,missile:380},U1={dagger:144,blade:228,wand:238,blaster:248,hammer:418,missile:400},F1=440;function O1(n){return Math.round(F1*$e[n].speed)}const Jh=90;function Fr(n){return n==="ranged"?14:1.1}const Hl=.6,Gl=1.2,Sn=100,Sa={x:55,z:0},B1=32,z1=1700263,cp=12,up=6,k1=6,hp=10;function ja(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function H1(){const n=ja(z1),e=[],t=[{x:-55,z:Sa.z},{x:Sa.x,z:-0}],i=a=>{const o=Math.hypot(a.x,a.z);if(o-a.r<cp||o+a.r>Sn-up||Math.abs(a.z)<a.r+1.5&&Math.abs(a.x)<Sa.x+hp)return!1;for(const l of t)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r<hp)return!1;for(const l of e)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r-l.r<k1)return!1;return!0},s=cp+1.5,r=Sn-up-1.5;for(let a=0;a<2e4&&e.length<B1*2;a++){const o=n()*Math.PI*2,l=Math.sqrt(s*s+n()*(r*r-s*s)),c=Math.round((1.5+n()*2)*20)/20,u=Math.round((10+n()*20)*2)/2,h={x:Math.cos(o)*l,z:Math.sin(o)*l,r:c,h:u};if(!i(h))continue;e.push(h);const d={...h,x:-h.x,z:-h.z};if(!i(d)){e.pop();continue}e.push(d)}return e}const mn=H1();function dg(n,e,t,i=mn){for(const s of i){const r=s.r+t;let a=n-s.x,o=e-s.z;const l=Math.hypot(a,o);if(!(l>=r)){if(l<1e-6){const c=Math.hypot(s.x,s.z);a=c>1e-6?s.x/c:1,o=c>1e-6?s.z/c:0}else a/=l,o/=l;n=s.x+a*r,e=s.z+o*r}}return{x:n,z:e}}function jh(n,e,t,i,s,r=mn){const a=t-n,o=i-e,l=a*a+o*o;let c=null,u=1/0;for(const h of r){const d=l>0?Math.min(1,Math.max(0,((h.x-n)*a+(h.z-e)*o)/l)):0;Math.hypot(n+a*d-h.x,e+o*d-h.z)<h.r+s&&d<u&&(c=h,u=d)}return c}function oi(n,e,t,i,s,r,a,o=mn){const l=i-n,c=s-e,u=r-t,h=l*l+u*u;let d=null,p=1/0;for(const g of o){const x=g.r+a,f=n-g.x,m=t-g.z,v=f*f+m*m-x*x;let A,M;if(h<1e-12){if(v>=0)continue;A=0,M=1}else{const E=2*(f*l+m*u),_=E*E-4*h*v;if(_<=0)continue;const S=Math.sqrt(_);if(A=Math.max(0,(-E-S)/(2*h)),M=Math.min(1,(-E+S)/(2*h)),A>M)continue}Math.min(e+c*A,e+c*M)<g.h&&A<p&&(d=g,p=A)}return d}const Qh=30,G1=10,fg=6,ed=2,pg=5,V1=1.5,W1=3;function mg(n,e,t){const i=n>Qh?G1:Math.max(0,e);return t?Math.max(i,fg):i}const Qa=14,Ha=26,X1=1.4,$1=9,q1=-20,K1=3,gg=-3,Y1=11,_g=22,$u=1.3,dp=.5,Z1=.3,J1=24,j1=.5,Q1=4,eA=9,tA=250,nA=550,iA=.35,sA=.08;function xr(n){const e=-n;return e>=eA?2:e>=Q1?1:0}function rA(n){return n===2?nA:n===1?tA:0}function aA(n,e,t){const i=rA(n),s=e+i-t;return i<=0||s<=0||t<e?{tier:0,remainingMs:0,remaining:0}:{tier:n,remainingMs:s,remaining:s/i}}function oA(n){return n===2?sA:n===1?iA:1}function lA(n){return n.tier===2}const cA=0;function uA(n,e){const t=Math.min($1,Math.max(q1,(e-n)*X1));return e<=0&&n>cA?Math.min(t,-4.5):t}function xg(n,e,t){const i=uA(n,t);return n<=0&&i<=0&&e<=0?0:Math.min(Ha,Math.max(0,Qa+(i-e)*K1))}const hA=800;function dA(n,e){if(n<e)return 0;const t=(n-e)/hA;return t>=1?Ha:Ha*t*t}function fA(n,e,t,i,s=Ha){const r=Math.max(0,i),a=e+(Math.min(s,xg(n,e,t))-Qa)*r,o=n+a*r;return o<=0?[0,Math.max(0,a)]:[o,a]}const eo=100,pA=22,mA=8,gA=-35,_A=-6,td=35,ba=80,xA=-12;function vA(n,e){return e>0?n>ed?"boost":"flight":n<=0?"ground":"fall"}function MA(n){switch(n){case"boost":return pA;case"flight":return mA;case"ground":return gA;case"fall":return _A}}function yA(n,e,t){return Math.min(eo,Math.max(0,n+MA(e)*Math.max(0,t)))}function SA(n,e){return n?e>td:e>=eo}function bA(n,e){return e?n>td:n>=ba}function EA(n,e,t){const i=Math.max(0,t),s=Math.max(xA,e-Qa*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function AA(n,e,t){return n>0&&t<=0&&e<gg}function vg(n,e,t,i,s,r){const a=t-n,o=i-e,l=Math.hypot(a,o),c=Math.max(0,s)*Math.max(0,r);return l<=c?[t,i]:[n+a/l*c,e+o/l*c]}function TA(n){const e=Math.min(1,Math.max(0,n)/J1);return dp+(Z1-dp)*e}function wA(n,e,t,i,s,r){const a=Math.max(0,s),o=Math.max(0,r),l=Math.hypot(n,e);if(l<j1){const A=Math.hypot(t,i)<l?a*$u:a;return vg(n,e,t,i,A,o)}const c=n/l,u=e/l,h=t-n,d=i-e,p=h*c+d*u,g=-h*u+d*c,x=(p>=0?a:a*$u)*o,f=a*TA(l)*o,m=Math.max(-x,Math.min(x,p)),v=Math.max(-f,Math.min(f,g));return m===p&&v===g?[t,i]:[n+m*c-v*u,e+m*u+v*c]}function Mg(n){return n>ed?_g:Y1}function nl(n){return Mg(n)*$u}function RA(n,e){return n>0&&e>0?n*n/(2*e):0}function CA(n,e,t){return RA(Math.max(0,n)+Math.max(0,e),t)}const yg=32,IA=8;function qu(){return yg/pg}function Ga(n){return n>=V1}function us(n){return n>ed?pg:1}const nd=1.7,LA=10,PA=900,DA=30,NA=18,fp=.4,UA=36,FA=1100,OA=-30,BA=-13,zA=-20,kA=1.5,pn=(n,e)=>({x:n.x-e.x,y:n.y-e.y,z:n.z-e.z}),si=(n,e)=>n.x*e.x+n.y*e.y+n.z*e.z,Xs=n=>Math.hypot(n.x,n.y,n.z);function HA(n,e,t,i,s){return n<nd&&e>=LA&&t&&i-s>=PA}function GA(n){return n>=DA}function id(n,e,t,i){const s=pn(n,t),r=pn(pn(e,i),s),a=si(r,r),o=a<1e-12?1:Math.min(1,Math.max(0,-si(s,r)/a));return{dist:Xs({x:s.x+r.x*o,y:s.y+r.y*o,z:s.z+r.z*o}),t:o,closing:si(s,r)<0}}function sd(n,e,t,i,s){const r=pn(n,t),a=pn(pn(e,i),r),o=si(r,r)-s*s;if(o<=0)return 0;const l=si(a,a),c=si(r,a),u=c*c-l*o;if(l<1e-12||u<0)return null;const h=(-c-Math.sqrt(u))/l;return h>=0&&h<=1?h:null}function VA(n,e,t,i){let s=pn(n,t),r=Xs(s);r<1e-6&&(s=pn(i,e),r=Xs(s),r<1e-6&&(s={x:1,y:0,z:0},r=1)),s={x:s.x/r,y:s.y/r,z:s.z/r};const a=si(pn(e,i),s),o=a<0?-1.55*a/2:0,l={x:(n.x+t.x)/2,y:(n.y+t.y)/2,z:(n.z+t.z)/2},c=nd/2;return{pa:{x:l.x+s.x*c,y:l.y+s.y*c,z:l.z+s.z*c},va:{x:e.x+s.x*o,y:e.y+s.y*o,z:e.z+s.z*o},pb:{x:l.x-s.x*c,y:l.y-s.y*c,z:l.z-s.z*c},vb:{x:i.x-s.x*o,y:i.y-s.y*o,z:i.z-s.z*o}}}function WA(n,e,t,i){const s=Math.hypot(t,i);if(s<1e-9)return null;const r=t/s,a=i/s,o=n*r+e*a,l=-o;return l<=NA?null:{speed:l,destroys:l>=UA,vx:(n-2*o*r)*fp,vz:(e-2*o*a)*fp}}function XA(n){return n<=zA?"destroyed":n<=BA?"crash":null}function $A(n,e,t){const i=Math.max(0,t),s=Math.max(OA,e-Qa*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function qA(n,e){return n&&e?"draw":e?"win":n?"lose":null}function KA(n){return n>=kA}function YA(n,e,t,i){return n<=e&&Math.abs(t-i)<=W1}const Ku=14,ZA=.9;function Yu(n,e=mn){let t=Sn-Math.hypot(n.x,n.z);for(const i of e)t=Math.min(t,Math.hypot(n.x-i.x,n.z-i.z)-i.r);return t}function JA(n,e=mn){const t=Math.hypot(n.x,n.z);let i=Sn-t,s=t>1e-6?{x:n.x/t*Sn,z:n.z/t*Sn}:{x:Sn,z:0};for(const r of e){const a=Math.hypot(n.x-r.x,n.z-r.z)-r.r;a<i&&(i=a,s={x:r.x,z:r.z})}return s}function jA(n,e,t,i=mn){let s=jh(n.x,n.z,e.x,e.z,0,i);if(!s){let d=1/0;for(const p of i){const g=Math.hypot(n.x-p.x,n.z-p.z)-p.r;g<d&&(d=g,s=p)}d>Ku&&(s=null)}if(!s)return null;let r=s.x-e.x,a=s.z-e.z,o=Math.hypot(r,a);o<1e-6&&(r=n.x-s.x,a=n.z-s.z,o=Math.hypot(r,a),o<1e-6&&(r=1,a=0,o=1));let l=s.x+r/o*(s.r+t),c=s.z+a/o*(s.r+t);const u=Sn-1,h=Math.hypot(l,c);return h>u&&(l*=u/h,c*=u/h),dg(l,c,t,i)}function Sg(n,e,t=mn){const i=JA(n,t);let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r);if(a<1e-6){const o=Math.hypot(n.x,n.z);s=o>1e-6?-n.x:1,r=o>1e-6?-n.z:0,a=o>1e-6?o:1}return{x:n.x+s/a*e,z:n.z+r/a*e}}function QA(n){return N1[n]}function pp(n){return U1[n]}const eT=.7;function tT(n,e=1){const t=Math.min(1,Math.max(0,e));return{move:1,dodge:bg[n]*t*eT,aim:0}}const Va={aggressive:{id:"aggressive",label:"好戦的",description:"ぐいぐい前に出て攻める。反応はやや粗い。",weights:{approach:34,shoot:30,evade:8,guard:6,retreat:2,strafe:14,jump:22}},cautious:{id:"cautious",label:"慎重",description:"距離を見て、守りと引き際を大事にする。反応は鋭い。",weights:{approach:12,shoot:24,evade:16,guard:22,retreat:14,strafe:16,jump:6}},calm:{id:"calm",label:"冷静",description:"どの行動も均等に選び、状況補正がそのまま効く。反応はいちばん確か。",weights:{approach:20,shoot:22,evade:14,guard:16,retreat:8,strafe:16,jump:12}},cheerful:{id:"cheerful",label:"元気",description:"よく動き、よく撃つ。回避も多め。反応はふつう。",weights:{approach:24,shoot:26,evade:20,guard:6,retreat:4,strafe:20,jump:18}},free:{id:"free",label:"自由奔放",description:"ウェイトの偏りが小さく、その場の気分(乱数)で大きく揺れる。反応はムラが大きい。",weights:{approach:18,shoot:18,evade:16,guard:14,retreat:14,strafe:20,jump:16}},shy:{id:"shy",label:"臆病",description:"距離を取りたがり、詰められると露骨に下がる。反応は遅れがち。",weights:{approach:8,shoot:20,evade:18,guard:18,retreat:22,strafe:12,jump:5}}},Zu=Object.keys(Va),Uc=480*60*1e3;function nT(n){const e=Math.min(Math.max(0,n),Uc),t=Math.floor(e/6e4);return t<5?{coins:0,minutes:t,capped:n>Uc}:{coins:t*2,minutes:t,capped:n>Uc}}function iT(n){const e=n.foe;return e?e.windingUp&&e.windupKind==="melee"?"windup_melee":e.windingUp&&e.windupKind==="ranged"?"windup_ranged":e.airborne?"airborne":e.dashingToward?"dash_in":e.guarding?"foe_guard":e.tumbling?"foe_tumbling":null:null}const bg={calm:.85,cautious:.8,cheerful:.7,aggressive:.65,shy:.6,free:.5};function Eg(n){return Math.min(1,Math.max(0,.45+n*.11))}function sT(n){const e=Math.min(1,Math.max(0,n.skillScale??1));return bg[n.personality]*e}const rT={aggressive:.1,cautious:.2,calm:.26,cheerful:.14,free:.24,shy:.16};function mp(n,e){const t=rT[n];return e===void 0?t:t*Eg(e)}const gp=.6,aT=.9,_p=600,oT=300,Ag=2e3,xp=600,lT=.8,cT=1.2;function uT(n,e,t){const i=gp+(aT-gp)*Math.min(1,Math.max(0,t));return n+e*i}function hT(n){return n.losClear&&n.distW>n.holdDist*cT?"forward":"side"}function dT(n,e,t){return t>=n&&t<=e+oT}function fT(n,e){return e>=n&&e-n<=Ag}const pT=.5;function mT(n){return n.baited&&n.startMs>=n.cutAtMs&&n.startMs-n.cutAtMs<=Ag?pT:1}function gT(n,e){return Math.max(n,e??0)+lT}const _T={windup_melee:{aggressive:{shoot:1.6,jump:1.5},cautious:{guard:2,evade:1.6},calm:{strafe:1.7,evade:1.3},cheerful:{evade:1.9},free:{jump:1.5},shy:{guard:1.7,retreat:1.8}},windup_ranged:{aggressive:{approach:1.6},cautious:{guard:1.9},calm:{evade:1.7},cheerful:{evade:2,strafe:1.4},free:{evade:1.3,jump:1.3},shy:{guard:1.7}},airborne:{aggressive:{shoot:1.6},cautious:{evade:1.8},calm:{shoot:1.4,evade:1.4},cheerful:{evade:1.8},free:{jump:1.5},shy:{retreat:1.8}},dash_in:{aggressive:{jump:1.6},cautious:{guard:2,evade:1.6},calm:{strafe:1.7},cheerful:{evade:1.8,strafe:1.4},free:{jump:1.3},shy:{retreat:2,guard:1.6}},foe_guard:{aggressive:{shoot:1.3},cautious:{strafe:1.7},calm:{strafe:1.5},cheerful:{strafe:1.6},free:{jump:1.4},shy:{shoot:1.2}},foe_tumbling:{aggressive:{approach:1.5,jump:1.4},cautious:{shoot:1.4},calm:{shoot:1.3},cheerful:{approach:1.4},free:{jump:1.4},shy:{shoot:1.5}}},xT={windup_melee:{guard:"近接予備動作を検知。防御",strafe:"大振り予備動作を検知。側方へ移動",evade:"振りかぶり中に回避",shoot:"振りかぶり中に先制攻撃",jump:"斬撃を跳躍回避。上方から照準",retreat:"斬撃範囲外まで後退"},windup_ranged:{evade:"射撃チャージを検知。発射前に回避",guard:"射撃チャージを検知。正面防御",approach:"発射前に近距離へ進入",strafe:"射線外へ側方移動"},airborne:{shoot:"跳躍中の敵機を射撃",evade:"降下攻撃を回避",jump:"空中迎撃",retreat:"着地点から離脱"},dash_in:{jump:"急接近を検知。跳躍迎撃",guard:"突進を検知。迎撃防御",strafe:"急接近をいなし、側方から後方へ回り込み",evade:"突進を側方跳躍で回避",retreat:"後退して間合いを復元"},foe_guard:{strafe:"正面防御を避けて攻撃角を変更",shoot:"敵機の防御越しに攻撃",jump:"防御を跳び越え、上方から照準"},foe_tumbling:{shoot:"敵機の姿勢制御喪失。回避復帰前に射撃",approach:"敵機の姿勢制御喪失。急速接近",jump:"敵機の姿勢制御喪失。跳躍攻撃"}},vT={windup_melee:"近接攻撃予備動作に対応",windup_ranged:"射撃チャージに対応",airborne:"敵機の跳躍接近に対応",dash_in:"敵機の急接近に対応",foe_guard:"敵機の防御態勢に対応",foe_tumbling:"敵機の姿勢制御喪失に合わせて攻撃を変更"};function rd(n,e){var t;return((t=xT[n])==null?void 0:t[e])??vT[n]}function Tg(n,e){const i={...Va[n.personality].weights},s=[`性格「${Va[n.personality].label}」の基本傾向`],r=$e[n.weapon].kind,a=r==="melee",o=ud(n.weapon,n.rangeBand,n.engageRange);if(o){const u=n.distance/Jh,h=cd(n.engageRange)?`攻撃の間合い(${Vl(n.weapon,n.engageRange).toFixed(1)}m)`:`基本間合い(${o.min.toFixed(1)}〜${o.max.toFixed(1)}m)`;u>o.max?(i.approach*=1.8,i.jump*=1.4,a?(i.shoot*=.4,i.jump*=1.6,s.push(`${h}より遠いので近づきたい(近接武器は遠距離が苦手)`)):s.push(`${h}より遠いので接近を優先`)):u<o.min?(i.retreat*=2.6,i.strafe*=1.8,i.approach*=.3,i.jump*=.5,s.push(`${h}より近いので、下がって距離を取り直す`)):s.push(`${h}の内。動きは相棒の判断に任せる`)}else MT(i,s,n.distance,r);yT(i,s,n);const l=iT(n),c=l!==null&&e!==void 0&&e<sT(n);if(c&&l){const u=_T[l][n.personality];for(const h of Object.keys(u))i[h]*=u[h]??1}return{weights:i,reasons:s,trigger:l,reacted:c}}function MT(n,e,t,i){const s=i==="melee",r=Fr(i)*Jh,a=!s&&t<r*Hl,o=!s&&!a&&t<=r*Gl;t>110?(n.approach*=1.8,n.jump*=1.4,s?(n.shoot*=.4,n.jump*=1.6,e.push("遠いので近づきたい(近接武器は遠距離が苦手)")):!a&&!o&&e.push("距離が遠いので接近を優先")):t<=55?(n.approach*=.3,n.shoot*=1.5,n.jump*=.5,n.strafe*=.7,e.push("間合いに入ったので攻撃寄り")):(n.shoot*=1.25,n.strafe*=1.6,e.push("間合いを保ちながら攻撃寄り")),a?(n.retreat*=2.6,n.strafe*=1.8,n.approach*=.3,e.push("射撃の間合いより近いので、下がって距離を取り直す")):o&&(n.approach*=.3,n.shoot*=1.2,n.strafe*=1.3,e.push("射撃の間合いを保って撃ち合う"))}function yT(n,e,t){t.selfHpRatio>.3||(t.personality==="shy"||t.personality==="cautious"?(n.retreat*=2.2,n.guard*=1.8,n.approach*=.4,n.jump*=.3,e.push("HPが少なくて慎重になっている")):t.personality==="aggressive"?(n.shoot*=1.3,n.jump*=1.2,e.push("HPが少ないが攻めの姿勢は崩さない")):(n.evade*=1.5,n.guard*=1.3,n.jump*=.7,e.push("HPが少なくて守りを意識")))}function ST(n,e,t,i){if(i!=null&&i.gambit)return bT(n,i.gambit);const{weights:s,reasons:r,trigger:a,reacted:o}=Tg(n,t),l=Object.entries(s),c=l.reduce((g,[,x])=>g+x,0);let u=Math.min(.999999,Math.max(0,e))*c,h="shoot";for(const[g,x]of l)if(u-=x,u<0){h=g;break}const d={base:r[0]};r.length>1&&(d.situation=r.slice(1).join(" / ")),o&&a&&(d.reaction=rd(a,h));const p=d.reaction?[...r,d.reaction].join(" / "):r.join(" / ");return{action:h,trigger:a,reacted:o,reasonParts:d,reason:p}}function bT(n,e){const{reasons:t}=Tg(n),i=OT(e.rule),s=e.action,r=e.rule.cond,a=`ガンビット「${i}」`,o={base:t[0],gambit:a};t.length>1&&(o.situation=t.slice(1).join(" / "));let l=null;UT(r)&&(l=r,o.reaction=rd(r,s));const c=[...t,a,...o.reaction?[o.reaction]:[]].join(" / ");return{action:s,trigger:l,reacted:o.reaction!==void 0,reasonParts:o,reason:c,gambitLabel:i}}const vp={windup_melee:"近接攻撃予備動作",windup_ranged:"射撃チャージ中",airborne:"跳躍接近",dash_in:"急接近",foe_guard:"防御態勢",foe_tumbling:"姿勢制御喪失"},Mp={evade:"回避",guard:"ガード",lamp:"灯"},wg=["approach","shoot","evade","guard","retreat","strafe","jump","cover","corner"],Rg={approach:"接近",shoot:"攻撃",evade:"回避",guard:"ガード",retreat:"後退",strafe:"回り込み",jump:"ジャンプ",cover:"壁陰に隠れる",corner:"壁際に追い込む"},yp={approach:"前に出る",shoot:"先に打ち込む",evade:"身をかわす",guard:"ガードで受ける",retreat:"下がって間合いを取る",strafe:"横へ回り込む",jump:"跳んで仕掛ける",cover:"壁陰に隠れる",corner:"壁際に追い込む"};function ET(n){if(!n||typeof n!="object")return null;const e=n;return e.version!==1||typeof e.rivalName!="string"||!Array.isArray(e.decisions)||!Array.isArray(e.hits)||e.result!=="win"&&e.result!=="lose"&&e.result!=="draw"||!Zu.includes(e.rivalPersonality)||!Zu.includes(e.playerPersonality)?null:e}function Sp(n){let e=null;for(const t of wg)n[t]>0&&(e===null||n[t]>n[e])&&(e=t);return e}function bp(){return{approach:0,shoot:0,evade:0,guard:0,retreat:0,strafe:0,jump:0,cover:0,corner:0}}function AT(n){const e=n.decisions.filter(u=>u.actor==="player"),t=bp(),i=bp();let s=0,r=0;for(const u of e)t[u.action]+=1,u.trigger!==null&&(r+=1,u.reacted&&(s+=1,i[u.action]+=1));const a=Va[n.playerPersonality].label,o=Sp(t);if(!o)return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:`${a}な性格だが、今回は判断を下す前に決着した。`};const l=`${a}らしく、${yp[o]}判断が目立った（${e.length}回中${t[o]}回）。`;let c;if(r===0)c="相手の仕掛けを読む場面はなかった。";else if(s===0)c=`相手の仕掛けには${r}回とも反応できなかった。`;else{const u=Sp(i);c=`相手の仕掛けには${r}回中${s}回反応し、${yp[u]}場面が多かった。`}return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:l+c}}const TT=2500,wT=10,Cg=25,RT=1.8,ad={windup_melee:null,windup_ranged:null,airborne:null,dash_in:null,foe_guard:null,foe_tumbling:null,foe_far:{min:2,max:60,def:Cg,step:.5,unit:"m"},foe_near:{min:.5,max:20,def:RT,step:.1,unit:"m"},los_blocked:null,foe_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},self_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},foe_overheated:null},Ot=(n,e,t)=>Math.min(t,Math.max(e,n));function Ig(n){const e=ad[n.cond];return e?typeof n.param=="number"&&Number.isFinite(n.param)?n.param:e.def:null}function CT(n){const e=n.cooldownSec;return typeof e=="number"&&Number.isFinite(e)&&e>=0?e*1e3:TT}function IT(n,e){const t=ad[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Ot(e,t.min,t.max)}function LT(n){if(!(typeof n!="number"||!Number.isFinite(n)))return Ot(n,0,wT)}const Lg={approach:{label:"停止距離",min:.8,max:30,step:.1,unit:"m"},shoot:{label:"間合い",min:.8,max:60,step:.2,unit:"m"},evade:null,guard:null,retreat:{label:"距離",min:.5,max:40,step:.5,unit:"m"},strafe:{label:"半径",min:.8,max:30,step:.2,unit:"m"},jump:null,cover:{label:"壁からの距離",min:.5,max:3,step:.1,unit:"m"},corner:{label:"間合い",min:.8,max:30,step:.2,unit:"m"}},Fc=2500;function Pg(n,e){const t=Lg[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Ot(e,t.min,t.max)}function Dg(n){return Pg(n.action,n.aparam)??null}const Ng=["windup_melee","windup_ranged","airborne","dash_in","foe_guard","foe_tumbling"],PT=[...Ng,"foe_far","foe_near","los_blocked","foe_near_wall","self_near_wall","foe_overheated"],DT={windup_ranged:"相手が射撃チャージ",windup_melee:"相手が斬りかかり",airborne:"相手が滞空",dash_in:"相手が詰めてきた",foe_guard:"相手が防御中",foe_tumbling:"相手がタンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線が遮られている",foe_near_wall:"敵が壁際",self_near_wall:"自分が壁際",foe_overheated:"相手がオーバーヒート中"},NT={windup_ranged:"射撃チャージ中",windup_melee:"斬りかかり",airborne:"滞空中",dash_in:"詰めてきた",foe_guard:"防御中",foe_tumbling:"タンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線遮断",foe_near_wall:"敵壁際",self_near_wall:"自分壁際",foe_overheated:"オーバーヒート中"};function UT(n){return Ng.includes(n)}function Ug(n,e=!1){const t=(e?NT:DT)[n.cond],i=Ig(n),s=ad[n.cond];if(i===null||!s)return t;const r=`${+i.toFixed(2)}${s.unit}`,a=n.cond==="foe_far"?"超":n.cond==="foe_near"?"未満":"以下";return`${t}(${r}${a})`}function FT(n){const e=n.side==="right"?"（右）":n.side==="left"?"（左）":"",t=Dg(n),i=Lg[n.action],s=t!==null&&i?`（${i.label}${t.toFixed(1)}${i.unit}）`:"";return`${Rg[n.action]}${e}${s}`}function OT(n){return`${Ug(n)} → ${FT(n)}`}function BT(n,e){const t=e.snap,i=Ig(n)??0;switch(n.cond){case"windup_melee":return t.windingUp&&t.windupKind==="melee";case"windup_ranged":return t.windingUp&&t.windupKind==="ranged";case"airborne":return t.airborne;case"dash_in":return t.dashingToward;case"foe_guard":return t.guarding;case"foe_tumbling":return t.tumbling;case"foe_far":return e.distance>i;case"foe_near":return e.distance<i;case"los_blocked":return!!e.selfPos&&!!e.foePos&&oi(e.selfPos.x,e.selfAlt??0,e.selfPos.z,e.foePos.x,e.foeAlt??0,e.foePos.z,0)!==null;case"foe_near_wall":return!!e.foePos&&Yu(e.foePos)<=i;case"self_near_wall":return!!e.selfPos&&Yu(e.selfPos)<=i;case"foe_overheated":return!!t.overheated}}function zT(n,e,t,i){for(const s of n){const r=t[s.id];if(!(r!==void 0&&i-r<CT(s))&&BT(s,e))return{rule:s,action:s.action}}return null}function Ju(){return[{id:"g1",cond:"windup_ranged",action:"guard"},{id:"g2",cond:"dash_in",action:"strafe",side:"right"}]}const Ep=[[],[{cond:"windup_ranged",action:"guard"}],[{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"}],[{cond:"windup_ranged",action:"retreat"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_ranged",action:"retreat"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"foe_guard",action:"approach"},{cond:"windup_ranged",action:"cover"}]];function kT(n){const e=Math.min(Ep.length-1,Math.max(0,Math.floor(n)||0));return Ep[e].map((t,i)=>({...t,id:`r${i+1}`}))}function HT(n){if(!Array.isArray(n))return Ju();const e=[],t=new Set;for(const i of n){if(!i||typeof i!="object")continue;const s=i;if(typeof s.id!="string"||!s.id||t.has(s.id)||!PT.includes(s.cond)||!wg.includes(s.action))continue;const r={id:s.id,cond:s.cond,action:s.action};(s.side==="left"||s.side==="right")&&(r.side=s.side);const a=IT(r.cond,s.param);a!==void 0&&(r.param=a);const o=LT(s.cooldownSec);o!==void 0&&(r.cooldownSec=o);const l=Pg(r.action,s.aparam);l!==void 0&&(r.aparam=l),t.add(s.id),e.push(r)}return n.length>0&&e.length===0?Ju():e}const Oo={min:.8,max:60},od=1.8,GT=1;function Fg(n){return $e[n].kind==="ranged"?{min:10,max:18}:{min:.8,max:1.6}}function VT(n,e,t="min"){const i=n&&typeof n=="object"?n:null,s=o=>typeof o=="number"&&Number.isFinite(o);if(!i||!s(i.min)||!s(i.max))return Fg(e);let r=Ot(i.min,Oo.min,Oo.max),a=Ot(i.max,Oo.min,Oo.max);return r>a&&(t==="min"?a=r:r=a),{min:r,max:a}}function ld(n,e){if($e[e].kind==="ranged")return{min:n.min,max:n.max};const t=Math.min(n.max,od);return{min:Math.min(n.min,GT,t),max:t}}function cd(n){return typeof n=="number"&&Number.isFinite(n)&&n>0}function Vl(n,e){return $e[n].kind==="melee"?Math.min(e,od):e}function WT(n,e){const t=Vl(n,e);let i=t*Gl;return $e[n].kind==="melee"&&(i=Math.min(i,od)),{min:Math.min(t*Hl,i),max:i}}function ud(n,e,t){return cd(t)?WT(n,t):e?ld(e,n):null}const ju={min:.7,max:1.6},XT=900,$T=["evade","strafe","retreat","guard"];function Ap(n){return $T.includes(n)}function to(n,e,t){const i=$e[n].kind;if(i!=="ranged")return null;const s=Fr(i),r=ud(n,e,t)??{min:s*Hl,max:s*Gl};return{min:r.min*ju.min,max:r.max*ju.max}}function qT(n,e,t,i){const s=to(n,t,i);return s!==null&&e>=s.min&&e<=s.max}function KT(n,e){return $e[n].kind==="ranged"&&e.inEnvelope&&e.losClear&&e.cooldownReady}const YT={fire_first:"撃てる間合い。かわしながら撃ち返す",counter:"かわした直後、反撃に転じる"};function ZT(n,e){const t=$e[e.weapon].kind==="ranged",i=e.counterUntil>e.nowMs,s=h=>{let d=i?e.counterUntil:0;return t?h.action==="shoot"?d=0:h.reacted&&Ap(h.action)&&(d=e.nowMs+XT):d=0,{decision:h,override:null,moveAlong:null,counterUntil:d}};if(n.gambitLabel!==void 0||!t||!e.fireReady||n.action==="shoot")return s(n);let r=null;if(i?r="counter":n.reacted&&Ap(n.action)&&(r="fire_first"),!r)return s(n);const a=n.action,o=a==="evade"||a==="strafe"||a==="retreat"?a:null,l={...n.reasonParts};n.reacted&&n.trigger&&(l.reaction=rd(n.trigger,"shoot"));const c=YT[r],u=[l.base,l.situation,l.reaction,c].filter(h=>!!h);return{decision:{...n,action:"shoot",reasonParts:l,reason:u.join(" / ")},override:r,moveAlong:o,counterUntil:0}}function no(n,e,t){const i=to(n,e,t);return i?i.max:IA}const JT="遠いので全速で間合いへ詰める",Tp=["windup_melee","windup_ranged"];function jT(n,e){const t=n.reacted&&n.trigger!==null&&Tp.includes(n.trigger);if(n.gambitLabel!==void 0||t||e.distWorld<=no(e.weapon,e.band,e.engageRange))return{decision:n,rush:!1};const{base:i,situation:s}=n.reasonParts,r=[i,s,JT].filter(l=>!!l).join(" / "),a=n.trigger!==null&&Tp.includes(n.trigger)?n.trigger:null,o={base:i};return s&&(o.situation=s),{decision:{...n,action:"approach",trigger:a,reacted:!1,reasonParts:o,reason:r},rush:!0}}const wp=[2,2,3,3,4,4];function Rp(n,e){const t=$e[n].volley;if(n!=="missile"||e===void 0||e===null)return t;const i=Math.min(wp.length-1,Math.max(0,Math.floor(e)||0));return Math.min(t,wp[i])}function Cp(n,e=$e[n].volley){return Math.max(0,e-1)*$e[n].volleyIntervalMs}const QT=.06;function ew(n,e){return Math.max(0,Math.floor(n))*(1-Ot(e,0,1))*QT}const Og=2.4,tw=3500,nw=1.3,iw=.8,sw=300,Ip=.4,rw=.2,aw=.15,ow=Og,lw=120,hd=(n,e)=>({x:n.x*e,y:n.y*e,z:n.z*e}),Un=n=>{const e=Xs(n);return e>1e-9?hd(n,1/e):{x:0,y:0,z:1}},Bg=(n,e)=>Math.acos(Ot(si(Un(n),Un(e)),-1,1));function cw(n){const e=Math.max(1,Math.floor(n));return Array.from({length:e},(t,i)=>({yaw:e===1?0:-Ip+2*Ip*i/(e-1),pitch:rw}))}function uw(n,e,t,i,s=$e.missile.projectileSpeed){const r=e.x-n.x,a=e.z-n.z,o=(Math.hypot(r,a)>1e-6?Math.atan2(r,a):0)+t,l=Math.cos(i);return{pos:{...n},vel:{x:Math.sin(o)*l*s,y:Math.sin(i)*s,z:Math.cos(o)*l*s},ageMs:0,locked:!0,los:Un(pn(e,n)),losOverMs:0}}function hw(n,e,t){return t>0?Bg(n,e)/t:0}function dw(n,e,t){const i=Un(n),s=Un(e),r=Math.acos(Ot(si(i,s),-1,1)),a=Math.max(0,t);if(r<=a)return s;const o=Math.sin(r);if(o<1e-6){const u=Un({x:i.z,y:0,z:-i.x});return Un({x:i.x*Math.cos(a)+u.x*Math.sin(a),y:i.y*Math.cos(a),z:i.z*Math.cos(a)+u.z*Math.sin(a)})}const l=Math.sin(r-a)/o,c=Math.sin(a)/o;return Un({x:i.x*l+s.x*c,y:i.y*l+s.y*c,z:i.z*l+s.z*c})}function fw(n,e,t){const i=Math.max(0,t),s=Xs(n.vel);let r=Un(n.vel),a=n.locked,o=n.los,l=n.losOverMs??0;if(a){const u=pn(e,n.pos),h=Un(u),d=n.ageMs>=sw;d&&o&&(l=hw(o,h,i)>ow?l+i*1e3:0),o=h,d&&(Bg(r,u)>iw||l>=lw)?a=!1:r=dw(r,u,Og*i)}const c=hd(r,s);return{pos:{x:n.pos.x+c.x*i,y:n.pos.y+c.y*i,z:n.pos.z+c.z*i},vel:c,ageMs:n.ageMs+i*1e3,locked:a,los:o,losOverMs:l}}function pw(n,e,t){const i=pn(e,n),s=si(i,i),r=s<1e-12?0:Ot(si(pn(t,n),i)/s,0,1);return Xs(pn(t,{x:n.x+i.x*r,y:n.y+i.y*r,z:n.z+i.z*r}))}function Lp(n,e,t,i,s=mn){return oi(n.x,n.y,n.z,e.x,e.y,e.z,aw,s)?"tower":pw(n,e,t)<=nw?"hit":e.y<=0?"ground":i>=tw?"expired":null}const zg=1.2,mw=.5,gw=Math.PI/3,_w=5,xw=25,vw=1.5,Mw=8,Qu=.1,yw=120,dd=14,Sw=4.3*1.5*1.4*1.6,bw=5.2,Ew=2.2,Pp=(n,e)=>({x:n.y*e.z-n.z*e.y,y:n.z*e.x-n.x*e.z,z:n.x*e.y-n.y*e.x});function Aw(n){return Ot(_w-n*xw,vw,Mw)}function kg(n,e,t,i){const s=i>0?Xs(pn(e,n))/i:0;return{x:e.x+t.x*s,y:e.y+t.y*s,z:e.z+t.z*s}}function Tw(n,e){return Ot(Math.min(n,e),0,1)}function ww(n,e,t,i,s){const r=Un(n),a=Math.abs(r.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},o=Un(Pp(r,a)),l=Pp(r,o),c=Math.max(0,e)*Math.PI/180*Tw(i,s),u=t*Math.PI*2,h=Math.cos(c),d=Math.sin(c),p=o.x*Math.cos(u)+l.x*Math.sin(u),g=o.y*Math.cos(u)+l.y*Math.sin(u),x=o.z*Math.cos(u)+l.z*Math.sin(u);return Un({x:r.x*h+p*d,y:r.y*h+g*d,z:r.z*h+x*d})}function Rw(n,e,t,i,s){const r=s(),a=s(),o=s();return hd(ww(pn(e,n),i,r,a,o),t)}function Hg(n,e){const t=-e.x,i=-e.z,s=Math.hypot(t,i);return s<1e-9?!1:(Math.sin(n)*t+Math.cos(n)*i)/s>=Math.cos(gw)-1e-12}function Cw(n,e,t){return n&&Hg(e,t)?mw:zg}function Dp(n,e,t,i,s,r,a=mn){const o=id(n,e,t,i);if(o.dist<=s){const c=sd(n,e,t,i,s)??o.t,u={x:n.x+(e.x-n.x)*c,y:n.y+(e.y-n.y)*c,z:n.z+(e.z-n.z)*c},h=oi(n.x,n.y,n.z,u.x,u.y,u.z,Qu,a);return h?{kind:"tower",obstacle:h}:{kind:"hit",t:c}}const l=oi(n.x,n.y,n.z,e.x,e.y,e.z,Qu,a);return l?{kind:"tower",obstacle:l}:e.y<=0?{kind:"ground"}:r>=yw?{kind:"spent"}:null}function Gg(n,e,t,i,s=dd){const r=Math.hypot(t,i);if(r<1e-9)return[n,e];const a=t/r,o=i/r,l=n*a+e*o;return l>=s?[n,e]:[n+a*(s-l),e+o*(s-l)]}const Iw=1;function Vg(n,e,t=Iw){if(!n)return{x:e.x,y:e.y,z:e.z};const i=Ot(t,0,1);return{x:n.x*i+e.x*(1-i),y:n.y*i+e.y*(1-i),z:n.z*i+e.z*(1-i)}}const Np=450,Lw=900,eh=3.1*1.4*1.6,Wg=.8,Pw=1.6,Dw=.6,Nw=8,fd=.5,Xg=60,Uw=.45;function pd(n){return Np+Ot(n,0,1)*(Lw-Np)}function th(n,e,t){const i=Fr($e[n].kind),s=ud(n,e,t)??{min:i*Hl,max:i*Gl};return{hold:(s.min+s.max)/2,far:s.max}}function Fw(n){let e=eh*Wg*Math.max(0,n.moveMul);n.melee&&n.distW<=Nw&&(e=Math.min(e,eh/Math.max(1,n.boostMul)));const t=e*Dw,i=Ot((n.distW-n.holdDist)*Pw,-t,t);return{x:n.dirX*i-n.dirZ*n.side*e,z:n.dirZ*i+n.dirX*n.side*e}}const Ow=80,Up=100,Bw=250,Fp=350,zw=550;function $g(n,e,t){const i=t!==null?Ow:Xg,s=t!==null?t:e;if(n>=i)return 0;const r=Math.max(1e-6,i-s);return Uw*Ot((i-n)/r,0,1)}function kw(n){return Up+Ot(n,0,1)*(Bw-Up)}function Hw(n){return Fp+Ot(n,0,1)*(zw-Fp)}function Op(n,e,t,i,s,r,a,o=mn){if(s<=0)return!1;const l=r>0?o.filter(c=>c.h>r):o;return jh(n,e,n+t*s,e+i*s,a,l)!==null}function Gw(n,e,t,i,s=0){const r=Math.hypot(e.x,e.z);if(r<1e-9)return{vx:e.x,vz:e.z};const a=i??r*fd;if(!(a>0))return{vx:e.x,vz:e.z};const o=e.x/r,l=e.z/r,c=-l,u=o;let h=null;for(const A of t){const M=A.x-n.x,R=A.z-n.z,E=A.r+s,_=M*o+R*l,S=M*c+R*u;_<=0||_-E>a||Math.abs(S)>=E||(!h||_<h.along)&&(h={rx:M,rz:R,along:_,lat:S,c:E})}if(!h)return{vx:e.x,vz:e.z};const d=h.lat>0?-1:1,p=Math.hypot(h.rx,h.rz),g=h.rx/p,x=h.rz/p,f=p>h.c?Math.asin(h.c/p):Math.PI/2,m=Math.cos(f),v=Math.sin(f)*d;return{vx:(g*m-x*v)*r,vz:(x*m+g*v)*r}}const Bp=3.5,Vw=16,Ww=3,zp=1e3,Xw=2e3;function $w(n,e){return(Math.max(0,n)+Math.max(0,e))/2}function qw(n){return(Ot(n,0,1)*2-1)*Ww}function Kw(n){return zp+Ot(n,0,1)*(Xw-zp)}function Yw(n,e,t,i,s,r){if(i===null||r||n>Qh||i<Bp)return mg(n,e,t);const a=Ot(i+s,Bp,Vw);return t?Math.max(a,fg):a}const Zw=700,kp=250,Jw=500,jw=yg;function qg(n,e){return Math.min(Sw*Math.max(0,n),jw/Math.max(1,e))}function Qw(n,e,t,i){const s=i?i==="right"?1:-1:t<.5?1:-1;return{startMs:n,untilMs:n+Zw,flipAtMs:n+kp+Ot(e,0,1)*(Jw-kp),side:s}}function md(n,e){return!n||e<n.startMs||e>=n.untilMs?0:e<n.flipAtMs?n.side:n.side===1?-1:1}function vr(n,e,t,i){if(cd(t))return Vl(n,t);const s=Fr($e[n].kind);if(!e)return s;const r=ld(e,n),a=Ot(s,r.min,r.max);return i!==void 0&&i<=a?r.min:a}const eR={ranged:[{min:6.6,max:30},{min:8,max:26.6},{min:9.4,max:23.4},{min:10,max:20.6},{min:11.4,max:18.6},{min:12,max:16.6}],melee:[{min:.8,max:3},{min:.8,max:2.6},{min:.8,max:2.2},{min:.8,max:1.8},{min:.8,max:1.6},{min:.8,max:1.4}]};function tR(n,e){const t=eR[$e[e].kind],i=Math.min(t.length-1,Math.max(0,Math.floor(n)||0));return{...t[i]}}const Kg=30;function nR(n,e){return $e[e].kind!=="ranged"?{...n}:{min:n.min,max:Math.max(n.max,Kg)}}const iR=Kg;function sR(n){return Math.max(n,iR)*ju.max}function rR(n,e,t){return n+Math.max(0,e)*(t/1e3)}function aR(n){return $e[n.weapon].kind==="ranged"&&n.approaching&&n.intent&&!n.windingUp&&!n.tumbling&&n.cooldownReady&&n.distWorld<=n.lockRange&&n.losClear}const pr={normal:.25,rare:.15,super:.05},oR=[{id:"back:ribbon",label:"リボン",kind:"back",value:"ribbon",rarity:"normal",unlockable:!0},{id:"weapon:hammer",label:"ハンマー",kind:"weapon",value:"hammer",rarity:"normal",unlockable:!0},{id:"ear:rabbit",label:"うさ耳",kind:"ear",value:"rabbit",rarity:"rare",unlockable:!0},{id:"back:jet",label:"ジェットパック",kind:"back",value:"jet",rarity:"rare",unlockable:!0},{id:"ear:headgear",label:"ヘッドギア",kind:"ear",value:"headgear",rarity:"super",unlockable:!0},{id:"weapon:dagger",label:"デュアルダガー",kind:"weapon",value:"dagger",rarity:"super",unlockable:!0}];function lR(n,e){const t=Math.min(.999999,Math.max(0,e)),i=t<pr.super?["super","rare","normal"]:t<pr.super+pr.rare?["rare","normal"]:t<pr.super+pr.rare+pr.normal?["normal"]:[];if(i.length===0)return{droppedId:null,rarity:null,bonusCoins:0};for(const s of i){const r=oR.filter(a=>a.rarity===s&&!n.includes(a.id));if(r.length>0){const a=t*997%1;return{droppedId:r[Math.floor(a*r.length)%r.length].id,rarity:s,bonusCoins:0}}}return{droppedId:null,rarity:null,bonusCoins:50}}function cR(n,e){return n?{coins:35+Math.max(0,Math.floor(e)||0)*10}:{coins:8}}const Us=[{name:"ブロンズ",minWins:0},{name:"シルバー",minWins:5},{name:"ゴールド",minWins:12},{name:"プラチナ",minWins:22},{name:"ダイヤ",minWins:35},{name:"マスター",minWins:55}];function Fs(n){let e=0;for(let i=0;i<Us.length;i++)n>=Us[i].minWins&&(e=i);const t=e+1<Us.length?Us[e+1]:null;return{rank:Us[e],index:e,next:t,winsToNext:t?t.minWins-n:0}}const Oc=[{name:"ミント",personality:"cheerful",weapon:"blaster",hairStyle:"twin",hairColor:"#57b96a",outfitColor:"#3cb8a6",ear:"cat",back:"wing"},{name:"ソラ",personality:"free",weapon:"blaster",hairStyle:"short",hairColor:"#5aa7e5",outfitColor:"#5aa7e5",ear:"antenna",back:"none"},{name:"ピノ",personality:"shy",weapon:"wand",hairStyle:"braid",hairColor:"#b58a3c",outfitColor:"#e5a83c",ear:"none",back:"pack"},{name:"カエデ",personality:"calm",weapon:"blade",hairStyle:"long",hairColor:"#a03c2e",outfitColor:"#9a6ff0",ear:"none",back:"ribbon"},{name:"ユズ",personality:"aggressive",weapon:"hammer",hairStyle:"ponytail",hairColor:"#e5a83c",outfitColor:"#e56363",ear:"cat",back:"none"},{name:"リン",personality:"cautious",weapon:"wand",hairStyle:"bob",hairColor:"#666f7a",outfitColor:"#7a6ff0",ear:"headgear",back:"pack"},{name:"アカリ",personality:"aggressive",weapon:"dagger",hairStyle:"twin",hairColor:"#e56363",outfitColor:"#e5639a",ear:"rabbit",back:"jet"},{name:"ハヤテ",personality:"cheerful",weapon:"missile",hairStyle:"short",hairColor:"#d9d9e3",outfitColor:"#5a6b8c",ear:"antenna",back:"jet"},{name:"シズク",personality:"calm",weapon:"blade",hairStyle:"braid",hairColor:"#3cb8a6",outfitColor:"#4455cc",ear:"antenna",back:"wing"}];function uR(n){return{spec:Oc[Math.floor(Math.min(.999999,Math.max(0,n))*Oc.length)%Oc.length]}}const hR=6,dR=3.33,fR=10;function pR(n){return n==="foe_low_hp"?"foe_tumbling":n==="self_low_hp"?"windup_ranged":null}function mR(n,e){let t=n.rangeBand;const i=t&&typeof t=="object"?t:null;if($e[e].kind==="ranged"&&i&&typeof i.min=="number"&&typeof i.max=="number"&&Number.isFinite(i.min)&&Number.isFinite(i.max)&&i.max<=hR){const r=a=>Math.round(a*dR*100)/100;t={min:r(i.min),max:r(i.max)}}const s=Array.isArray(n.gambits)?n.gambits.map(r=>{if(!r||typeof r!="object")return r;const a=r,o=pR(a.cond);if(o){const l={...a,cond:o};return delete l.param,l}return a.cond==="foe_far"&&typeof a.param=="number"&&a.param<fR?{...a,param:Cg}:r}):n.gambits;return{rangeBand:t,gambits:s}}const nh=3,Wl=3,gR=4e3,_R=5,xR=dd;function vR(n=0){return{lamps:nh,used:0,lastAttackAt:n,lastThreatAt:n,lastRegenAt:n}}function MR(n,e,t){return n||t<e}function yR(n,e,t){return e||n.lamps<=0?!1:(n.lamps-=1,n.used+=1,n.lastThreatAt=t,!0)}function SR(n,e,t){if(e&&(n.lastAttackAt=t),n.lamps>=Wl)return!1;const i=Math.max(n.lastAttackAt,n.lastThreatAt,n.lastRegenAt);return t-i<gR?!1:(n.lamps+=1,n.lastRegenAt=t,!0)}function bR(n,e=mn){const t=Math.hypot(n.shotVel.x,n.shotVel.z),i=t<1e-9?1:-n.shotVel.z/t,s=t<1e-9?0:n.shotVel.x/t,r=(n.center.x-n.shotFrom.x)*i+(n.center.z-n.shotFrom.z)*s,a=n.vel.x*i+n.vel.z*s,o=1e-6,l=r>o?1:r<-o||a<-o?-1:1,c=p=>{const g=_R+(p===l?0:Math.abs(r));return{x:n.center.x+i*p*g,z:n.center.z+s*p*g,dirX:i*p,dirZ:s*p,side:p}},u=p=>Math.hypot(p.x,p.z)>Sn||oi(n.center.x,n.altitude,n.center.z,p.x,n.altitude,p.z,n.bodyR,e)!==null,h=c(l);if(!u(h))return h;const d=c(l===1?-1:1);return u(d)?h:d}const ER=n=>n==="strafe"||n==="evade";function AR(n){const e=ER(n.action)?n.side==="left"?"（左）":"（右）":"";return`${Rg[n.action]}${e}`}function TR(n){return`${Ug(n,!0)} → ${AR(n)}`}function wR(n,e){if(!Array.isArray(n))return[];const t=new Set(e.map(s=>s.id)),i=[];for(const s of n)typeof s=="string"&&t.has(s)&&!i.includes(s)&&i.push(s);return i}function RR(n,e){const t=[];return n.forEach((i,s)=>{e.includes(i.id)||t.push({rule:i,no:s+1})}),t}const di={minCutIntervalMs:2600,blendMs:450,hardCutDist:14,killcamBlendMs:700,foeCutMs:1100,missileCutMs:1300,dollyRiseMs:160,dollyHoldMs:220,dollyReleaseMs:380,dollyAmount:.045,approachFarDist:90,approachNearDist:25,fovBase:44,fovWide:46,fovDolly:43.5,killcamFollowBreakupMs:1500,killcamFollowGroundMs:600,killcamHoldMs:1400,aimRate:3.5},Bc={back:7.8,height:-.5,shoulder:1.35},zc={back:8.15,height:-.5,shoulder:1.85},Hp={back:8,height:-.5,shoulder:1.5},CR={back:4.7,height:-.35,shoulder:1.2},Yg=1.2,gd=.6,Gp=.95;function Zg(n){return{shot:"base",since:n,until:1/0,lastCutAt:n,cuts:0,dollyFrom:-1/0,dollyLast:-1/0}}const ih=n=>Math.min(1,Math.max(0,n)),_d=n=>{const e=ih(n);return e*e*(3-2*e)},Bs=(n,e,t)=>n+(e-n)*t,Vp=(n,e,t)=>({x:Bs(n.x,e.x,t),y:Bs(n.y,e.y,t),z:Bs(n.z,e.z,t)});function Jg(n,e,t){const i=ih((e-n.dollyFrom)/t.dollyRiseMs),s=1-ih((e-n.dollyLast-t.dollyHoldMs)/t.dollyReleaseMs);return Math.min(i,s)}function IR(n,e,t=di){return _d(Jg(n,e,t))}function LR(n,e,t,i=di){if(e==="ko")return n.shot==="killcam"?n:{...n,shot:"killcam",since:t,until:1/0,lastCutAt:t,cuts:n.cuts+1};if(n.shot==="killcam")return n;if(e==="playerFire"){const r=Jg(n,t,i);return{...n,dollyFrom:t-r*i.dollyRiseMs,dollyLast:t}}if(n.shot==="foeCut")return e==="foeSalvo"?{...n,shot:"missileCut",since:t,until:t+i.missileCutMs}:n;if(n.shot!=="base"||t-n.lastCutAt<i.minCutIntervalMs)return n;const s=e==="foeSalvo";return{...n,shot:s?"missileCut":"foeCut",since:t,until:t+(s?i.missileCutMs:i.foeCutMs),lastCutAt:t,cuts:n.cuts+1}}function PR(n,e,t){return!(n.shot==="foeCut"||n.shot==="missileCut")||!(e>=n.until||n.shot==="missileCut"&&!t&&e-n.since>250)?n:{...n,shot:"base",since:e,until:1/0,lastCutAt:e,cuts:n.cuts+1}}function DR(n,e,t,i=di){const s=t?i.killcamFollowBreakupMs:i.killcamFollowGroundMs;return e-n.since<s?"follow":"orbit"}function NR(n,e=di){return _d((n-e.approachNearDist)/(e.approachFarDist-e.approachNearDist))}function il(n,e){return{...n,shoulder:n.shoulder*Math.min(1,Math.max(.45,e))}}function UR(n,e,t,i=di){const s=il({back:Bs(Bc.back,zc.back,n)*(1-i.dollyAmount*e),height:Bs(Bc.height,zc.height,n),shoulder:Bs(Bc.shoulder,zc.shoulder,n)},t),r=Bs(i.fovBase,i.fovWide,n)+(i.fovDolly-i.fovBase)*e;return{params:s,fov:r}}function Ea(n,e){const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=Math.max(-Gp,Math.min(Gp,Math.atan2(e.y-n.y,s)));return{yaw:s>1e-6?Math.atan2(t,i):0,pitch:r}}function Wp(n,e,t){let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t}function FR(n,e,t=di){const i=t.aimRate*Math.min(1,Math.max(.25,n/4));return 1-Math.exp(-i*e)}const Si=n=>({x:n.x,y:n.y+Yg,z:n.z});function jg(n,e){let t=0,i=0,s=0,r=0;for(const l of e){const c=l.x-n.x,u=l.y-n.y,h=l.z-n.z,d=Math.hypot(c,u,h);d<1e-6||(t+=c/d,i+=u/d,s+=h/d,r+=d)}const a=Math.hypot(t,i,s);if(a<1e-6||r<=0)return e.length>0?{...e[0]}:{...n,z:n.z+1};const o=Math.max(1,r/e.length);return{x:n.x+t/a*o,y:n.y+i/a*o,z:n.z+s/a*o}}const OR=.3;function Bo(n,e,t,i,s,r){const a=Si(n),o=Math.min(i,OR),l=Math.cos(o),c={x:Math.sin(t)*l,y:Math.sin(o),z:Math.cos(t)*l},u={x:-Math.cos(t),z:Math.sin(t)},h={x:a.x-c.x*s.back+u.x*s.shoulder,y:Math.max(gd,a.y-c.y*s.back+s.height),z:a.z-c.z*s.back+u.z*s.shoulder};return{pos:h,look:jg(h,r??[a,Si(e)])}}function Xp(n,e,t,i){const s={x:n.x,y:n.y+Yg,z:n.z};return{pos:{x:s.x+Math.sin(e)*t,y:Math.max(gd,s.y+i),z:s.z+Math.cos(e)*t},look:{x:s.x,y:s.y-.1,z:s.z}}}function BR(n,e,t){return t<=0?1:_d((n-e)/t)}function zR(n,e,t=di){return Math.hypot(e.pos.x-n.pos.x,e.pos.y-n.pos.y,e.pos.z-n.pos.z)>t.hardCutDist}function kR(n,e,t){return{pos:Vp(n.pos,e.pos,t),look:Vp(n.look,e.look,t)}}function HR(n,e,t,i,s=.82){const r={x:n.look.x-n.pos.x,y:n.look.y-n.pos.y,z:n.look.z-n.pos.z},a=Math.hypot(r.x,r.y,r.z)||1;r.x/=a,r.y/=a,r.z/=a;let o={x:-r.z,y:0,z:r.x};const l=Math.hypot(o.x,o.z);l<1e-6?o={x:1,y:0,z:0}:(o.x/=l,o.z/=l);const c={x:o.y*r.z-o.z*r.y,y:o.z*r.x-o.x*r.z,z:o.x*r.y-o.y*r.x},u={x:e.x-n.pos.x,y:e.y-n.pos.y,z:e.z-n.pos.z},h=u.x*r.x+u.y*r.y+u.z*r.z;if(h<=.1)return!1;const d=Math.tan(t*Math.PI/360),p=(u.x*o.x+u.y*o.y+u.z*o.z)/h,g=(u.x*c.x+u.y*c.y+u.z*c.z)/h;return Math.abs(p)<=d*i*s&&Math.abs(g)<=d*s}function Qg(n,e,t){if(e<=0)return n;const i={x:n.pos.x-n.look.x,y:n.pos.y-n.look.y,z:n.pos.z-n.look.z},s=Math.hypot(i.x,i.y,i.z)||1,r={x:n.pos.x+i.x/s*e,y:Math.max(gd,n.pos.y+i.y/s*e),z:n.pos.z+i.z/s*e};return{pos:r,look:t?jg(r,t):n.look}}function GR(n,e,t,i,s,r=1.5,a=16,o=.82){for(let l=0;l<=a;l++){const c=Qg(n,l*r,s);if(e.every(u=>HR(c,u,t,i,o)))return l*r}return a*r}function VR(n,e,t){return n+((e?1:0)-n)*(1-Math.exp(-2.8*t))}const WR={aggressive:.18,cautious:.45,calm:.39,cheerful:.29,free:.25,shy:.49};function XR(n,e){return WR[n]+Math.min(5,Math.max(0,e))*.075}function $R(n,e,t,i,s=mn){const r=i+.25,a=(h,d)=>Math.hypot(h.x-d.x,h.z-d.z),o=h=>Math.hypot(h.x,h.z)<=Sn-r&&Yu(h,s)>=r,l=(h,d)=>!jh(h.x,h.z,d.x,d.z,r,s);let c=null,u=Ku;for(const h of s){if(a(n,h)-h.r>Ku)continue;const d=Math.atan2(h.z-e.z,h.x-e.x),p=h.r+r+.65;for(const g of[d,d+.37,d-.37]){const x={x:h.x+Math.cos(g)*p,z:h.z+Math.sin(g)*p};if(!o(x)||!oi(e.x,e.y,e.z,x.x,t,x.z,-.25,[h]))continue;const f=a(n,x);if(!(f>=u)){if(l(n,x)){c={point:x,via:null,tower:h},u=f;continue}for(const m of[-1,1]){const v=d+m*Math.PI/2,A={x:h.x+Math.cos(v)*p*2,z:h.z+Math.sin(v)*p*2},M=a(n,A)+a(A,x);M>=u||!o(A)||!l(n,A)||!l(A,x)||(c={point:x,via:A,tower:h},u=M)}}}}return c}function e_(n){const e=QA(n);return $e[n].kind==="ranged"?Math.round(e*1.4):e}function qR(n,e,t,i){const s=n.x-e.x,r=n.z-e.z;if(!Hg(t,{x:-s,z:-r}))return 0;const a=Math.cos(t)*s-Math.sin(t)*r;return Math.abs(a)<1e-6?i:a>0?1:-1}const At="#2a2f38",Oi="#3b424d",Hn="#15181f",It="#4fe3ff",zo="#ffb347",$p="#5fe8ff",qp="#ffd9c0";function Dn(n,e={}){const t=new Yi({color:n,metalness:e.metal??.7,roughness:e.rough??.42,flatShading:e.flat??!1,transparent:e.opacity!==void 0,opacity:e.opacity??1});return e.emissive!==void 0&&(t.emissive.set(e.emissive),t.emissiveIntensity=e.glow??1.3),t}function Bi(n,e=1.4,t){return Dn(n,{metal:.2,rough:.3,emissive:n,glow:e,opacity:t})}const fn={metal:.12,rough:.58},Kp={metal:.03,rough:.72};function Yp(n,e){return new Me(n).multiplyScalar(e).getStyle()}function KR(n,e){return new Me(n).lerp(new Me("#ffffff"),e).getStyle()}class YR{constructor(e){ee(this,"group",new Mt);ee(this,"inner",new Mt);ee(this,"head",new Mt);ee(this,"armR",new Mt);ee(this,"eyes",[]);ee(this,"mouth");ee(this,"coreMat",null);ee(this,"allMats",[]);ee(this,"flash",!1);ee(this,"swingAt",-1);ee(this,"fallen",!1);ee(this,"fallT",0);ee(this,"celebrate",!1);ee(this,"bank",0);ee(this,"lean",0);ee(this,"expression","normal");ee(this,"flames",[]);ee(this,"thrusterOn",!1);ee(this,"thrusterT",0);ee(this,"weaponTip",new xt);this.group.add(this.inner),this.build(e)}reg(e){const t=e.material;return t&&"emissive"in t&&this.allMats.push({m:t,em:t.emissive.clone(),ei:t.emissiveIntensity}),e.castShadow=!0,e}box(e,t,i,s,r,a,o,l){const c=new Ae(new zn(e,t,i),Dn(s,l));return c.position.set(r,a,o),this.reg(c)}glowBox(e,t,i,s,r,a,o,l=1.4){const c=new Ae(new zn(e,t,i),Bi(s,l));return c.position.set(r,a,o),this.reg(c)}cyl(e,t,i,s,r,a,o,l=12,c){const u=new Ae(new ds(e,t,i,l),Dn(s,c));return u.position.set(r,a,o),this.reg(u)}sphere(e,t,i,s,r,a=[1,1,1],o){const l=new Ae(new an(e,20,16),Dn(t,o));return l.position.set(i,s,r),l.scale.set(a[0],a[1],a[2]),this.reg(l)}glowSphere(e,t,i,s,r,a=1.6){const o=new Ae(new an(e,12,10),Bi(t,a));return o.position.set(i,s,r),this.reg(o)}addFlame(e,t,i,s=1){const r=new Mt;r.position.copy(t),i==="back"&&(r.rotation.x=Math.PI/2);const a=new Ae(new xi(.07*s,.42*s,10),new Yi({color:$p,emissive:$p,emissiveIntensity:1.6,transparent:!0,opacity:.5,depthWrite:!1}));a.rotation.x=Math.PI,a.position.y=-.21*s,r.add(a);const o=new Ae(new xi(.04*s,.3*s,8),new Yi({color:zo,emissive:zo,emissiveIntensity:2.2,transparent:!0,opacity:.9,depthWrite:!1}));o.rotation.x=Math.PI,o.position.y=-.15*s,r.add(o),r.visible=!1,r.scale.y=.01,e.add(r),this.flames.push(r)}build(e){const t=e.outfitColor,i=Yp(t,.55),s=e.hairColor,r=Yp(s,.72),a=e.eyeColor,o=KR(a,.25),l=e.outfitPattern,c=l==="check"?i:t,u=l==="check"?t:i,h="#eef3f8",d=this.inner;for(const y of[-1,1]){const b=.16*y;d.add(this.sphere(.085,Oi,b,.84,0)),d.add(this.cyl(.065,.06,.3,Oi,b,.66,0,10)),d.add(this.box(.17,.2,.17,c,b,.69,.01)),d.add(this.sphere(.08,At,b,.5,0)),d.add(this.box(.1,.08,.05,u,b,.52,.09)),d.add(this.cyl(.06,.05,.32,Oi,b,.32,0,10)),d.add(this.box(.16,.3,.12,c,b,.31,.06)),d.add(this.glowBox(.04,.2,.015,It,b,.31,.125)),l==="stripe"&&d.add(this.box(.165,.03,.125,h,b,.22,.06,{metal:.5})),d.add(this.box(.19,.13,.3,At,b,.065,.04)),d.add(this.box(.2,.08,.14,u,b,.11,.14));const C=this.cyl(.045,.055,.08,Hn,b,.09,-.14,10);C.rotation.x=Math.PI/2,d.add(C),this.addFlame(d,new L(b,.09,-.18),"back",.45)}d.add(this.box(.4,.2,.28,Oi,0,.92,0)),d.add(this.box(.46,.07,.34,At,0,1,0)),d.add(this.glowBox(.18,.02,.015,It,0,1,.175));for(const y of[-1,1]){const b=this.box(.19,.3,.035,c,.115*y,.8,.17);b.rotation.x=-.22,b.rotation.z=-.08*y,d.add(b);const C=this.box(.04,.32,.26,u,.26*y,.79,-.01);C.rotation.z=.25*y,d.add(C),l==="dot"&&d.add(this.glowSphere(.02,It,.115*y,.7,.2))}const p=this.box(.38,.28,.035,u,0,.8,-.17);p.rotation.x=.25,d.add(p),d.add(this.cyl(.17,.19,.2,Oi,0,1.12,0,12)),d.add(this.cyl(.2,.18,.05,Hn,0,1.12,0,12)),d.add(this.box(.5,.34,.34,c,0,1.38,0));const g=this.box(.44,.14,.12,u,0,1.5,.17);g.rotation.x=-.6,d.add(g);for(const y of[-1,1]){const b=this.box(.2,.22,.07,u,.15*y,1.36,.18);if(b.rotation.y=.35*y,d.add(b),l==="stripe"){const C=this.box(.03,.2,.075,h,.21*y,1.36,.18,{metal:.5});C.rotation.y=.35*y,d.add(C)}l==="dot"&&d.add(this.glowSphere(.02,It,.15*y,1.46,.23))}const x=this.cyl(.1,.1,.05,Hn,0,1.37,.21,6);x.rotation.x=Math.PI/2,d.add(x);const f=new Ae(new ds(.065,.065,.03,6),Bi(o,1.5));f.rotation.x=Math.PI/2,f.position.set(0,1.37,.245),d.add(this.reg(f)),this.coreMat=f.material,d.add(this.box(.3,.08,.24,At,0,1.58,0)),d.add(this.cyl(.07,.08,.14,qp,0,1.64,0,10,Kp));for(const y of[-1,1]){d.add(this.sphere(.09,At,.33*y,1.5,0));const b=new Mt;if(b.position.set(.43*y,1.58,0),b.rotation.z=-.3*y,d.add(b),b.add(this.box(.28,.2,.32,c,0,0,0)),b.add(this.box(.22,.07,.26,u,.02*y,.12,0)),b.add(this.glowBox(.02,.02,.26,It,.145*y,.03,0)),l==="stripe"&&b.add(this.box(.29,.035,.33,h,0,-.04,0,{metal:.5})),l==="dot")for(const C of[-.09,.09])b.add(this.glowSphere(.022,It,.146*y,-.04,C))}const m=new Mt;if(m.position.set(0,1.3,-.26),d.add(m),e.back!=="none"&&m.add(this.box(.3,.3,.12,At,0,.02,-.03)),e.back==="wing")for(const y of[-1,1]){m.add(this.box(.3,.06,.05,Oi,.22*y,.1,-.08));const b=this.box(.72,.16,.03,c,.62*y,.26,-.1);b.rotation.z=.5*y,b.rotation.y=-.25*y,m.add(b);const C=this.glowBox(.66,.025,.035,It,.62*y,.26,-.1);C.rotation.copy(b.rotation),C.position.add(new L(.03*y,.07,0).applyEuler(b.rotation)),m.add(C);const N=this.box(.5,.12,.03,u,.5*y,0,-.1);N.rotation.z=.18*y,N.rotation.y=-.25*y,m.add(N),m.add(this.cyl(.05,.065,.14,Hn,.34*y,0,-.1,10)),this.addFlame(m,new L(.34*y,-.07,-.1),"down",.8)}else if(e.back==="jet"){m.add(this.box(.42,.5,.2,At,0,.05,-.12)),m.add(this.box(.46,.1,.22,c,0,.26,-.12)),m.add(this.glowBox(.3,.02,.015,It,0,.1,-.225));for(const y of[-1,1]){m.add(this.cyl(.07,.095,.2,Hn,.12*y,-.28,-.12,12)),m.add(this.glowBox(.09,.02,.09,zo,.12*y,-.36,-.12,1)),this.addFlame(m,new L(.12*y,-.38,-.12),"down",1);const b=this.cyl(.04,.05,.1,Hn,.17*y,.14,-.26,10);b.rotation.x=Math.PI/2,m.add(b),this.addFlame(m,new L(.17*y,.14,-.31),"back",.55)}}else if(e.back==="pack"){m.add(this.box(.46,.5,.22,u,0,0,-.13)),m.add(this.box(.4,.08,.24,At,0,.2,-.13)),m.add(this.glowBox(.26,.02,.015,It,0,-.1,-.245)),m.add(this.cyl(.015,.015,.5,At,.18,.45,-.14,6)),m.add(this.glowSphere(.03,o,.18,.72,-.14));for(const y of[-1,1]){const b=this.cyl(.04,.045,.56,At,.2*y,.34,0,10);b.rotation.x=Math.PI/2-.35,m.add(b);const C=this.cyl(.05,.05,.06,c,.2*y,.43,.26,10);C.rotation.x=Math.PI/2-.35,m.add(C),m.add(this.cyl(.04,.05,.1,Hn,.14*y,-.29,-.13,10)),this.addFlame(m,new L(.14*y,-.34,-.13),"down",.6)}}else if(e.back==="ribbon"){for(const b of[-1,1]){const C=this.box(.34,.14,.025,c,.26*b,.1,-.1);C.rotation.z=.5*b,m.add(C);const N=this.glowBox(.3,.03,.03,It,.26*b,.1,-.1);N.rotation.z=.5*b,N.position.add(new L(0,.06,0).applyEuler(C.rotation)),m.add(N),m.add(this.box(.06,.34,.02,u,.1*b,-.3,-.1))}const y=this.cyl(.08,.08,.06,At,0,.1,-.11,8);y.rotation.x=Math.PI/2,m.add(y),m.add(this.glowSphere(.04,o,0,.1,-.15)),m.add(this.cyl(.04,.05,.1,Hn,0,-.18,-.1,10)),this.addFlame(m,new L(0,-.23,-.1),"down",.55)}const v=y=>{const b=new Mt;return b.position.set(.33*y,1.5,0),b.add(this.cyl(.05,.045,.26,Oi,0,-.15,0,10)),b.add(this.box(.12,.14,.12,u,.01*y,-.14,0)),b.add(this.sphere(.07,At,0,-.3,0)),b.add(this.cyl(.045,.04,.26,Oi,0,-.45,0,10)),b.add(this.box(.14,.24,.15,c,0,-.46,0)),b.add(this.glowBox(.015,.14,.02,It,.075*y,-.46,.02)),l==="stripe"&&b.add(this.box(.145,.03,.155,h,0,-.4,0,{metal:.5})),b.add(this.box(.09,.1,.09,At,0,-.63,0)),b.rotation.z=.35*y,b.rotation.x=-.15,d.add(b),b},A=v(-1);this.armR=v(1);const M=new Mt;if(M.position.set(0,-.62,.03),this.armR.add(M),e.weapon==="blade"){M.add(this.cyl(.03,.03,.22,At,0,-.06,0,8)),M.add(this.box(.18,.05,.09,c,0,-.16,0)),M.add(this.glowBox(.06,.74,.14,It,0,-.55,0,1.6)),M.add(this.glowBox(.025,.74,.06,"#ffffff",0,-.55,0,1.2));const y=new Ae(new xi(.07,.16,4),Bi(It,1.6));y.rotation.x=Math.PI,y.rotation.y=Math.PI/4,y.position.y=-.99,M.add(this.reg(y)),this.weaponTip.position.set(0,-1.02,0)}else if(e.weapon==="blaster"){M.add(this.box(.13,.18,.5,At,0,-.08,.16)),M.add(this.box(.1,.06,.4,c,0,.04,.14)),M.add(this.box(.15,.1,.16,u,0,-.1,.36));for(const C of[-1,1])M.add(this.glowBox(.01,.06,.2,It,.07*C,-.08,.14));const y=this.cyl(.045,.045,.3,Oi,0,-.05,.5,10);y.rotation.x=Math.PI/2,M.add(y);const b=new Ae(new ni(.055,.018,8,16),Bi(It,1.6));b.position.set(0,-.05,.64),M.add(this.reg(b)),this.weaponTip.position.set(0,-.05,.66)}else if(e.weapon==="wand"){M.add(this.cyl(.028,.028,.95,At,0,-.2,0,8)),M.add(this.cyl(.04,.04,.1,c,0,-.58,0,8)),M.add(this.glowSphere(.09,o,0,-.76,0,1.6));const y=new Ae(new ni(.13,.018,8,20),Dn(u));y.position.y=-.76,M.add(this.reg(y));for(let b=0;b<3;b++){const C=this.box(.03,.24,.08,c,0,-.66,0);C.rotation.y=b/3*Math.PI*2,C.position.add(new L(0,0,.1).applyEuler(C.rotation)),M.add(C)}this.weaponTip.position.set(0,-.76,0)}else if(e.weapon==="hammer"){M.add(this.cyl(.035,.035,.82,At,0,-.42,0,8)),M.add(this.box(.4,.22,.22,c,0,-.86,0)),M.add(this.box(.08,.26,.26,u,.22,-.86,0)),M.add(this.glowBox(.3,.02,.23,It,0,-.86,0));const y=this.cyl(.07,.09,.12,Hn,-.25,-.86,0,12);y.rotation.z=Math.PI/2,M.add(y),M.add(this.glowBox(.02,.1,.1,zo,-.3,-.86,0,1)),this.weaponTip.position.set(.1,-.86,0)}else if(e.weapon==="missile"){M.add(this.box(.26,.24,.46,At,0,-.08,.16)),M.add(this.box(.28,.05,.4,c,0,.07,.15));for(const y of[-1,1])for(const b of[-1,1]){const C=this.cyl(.045,.045,.06,Hn,.065*y,-.08+.06*b,.4,10);C.rotation.x=Math.PI/2,M.add(C),M.add(this.glowBox(.04,.04,.02,It,.065*y,-.08+.06*b,.43,1.4))}M.add(this.glowBox(.05,.05,.08,It,.15,.04,.3,1.6)),this.weaponTip.position.set(0,-.08,.45)}else{for(const[y,b]of[[M,1],[null,-1]]){const C=y??new Mt;y||(C.position.set(0,-.62,.03),A.add(C)),C.add(this.cyl(.025,.025,.14,At,0,-.04,0,8)),C.add(this.box(.12,.035,.07,c,0,-.1,0)),C.add(this.glowBox(.04,.36,.09,It,0,-.3,0,1.6));const N=new Ae(new xi(.045,.1,4),Bi(It,1.6));N.rotation.x=Math.PI,N.position.y=-.53,C.add(this.reg(N))}this.weaponTip.position.set(0,-.55,0)}M.add(this.weaponTip),this.head.position.y=1.98,d.add(this.head),this.head.add(this.sphere(.42,qp,0,0,0,[1,.94,.96],Kp));for(const y of[-1,1]){this.head.add(this.box(.17,.13,.02,Hn,.16*y,.02,.383));const b=new Ae(new an(.066,20,16),Bi(o,1.5));b.position.set(.16*y,.02,.395),b.scale.set(.85,1.25,.55),this.head.add(this.reg(b)),this.eyes.push(b),this.head.add(this.glowSphere(.02,"#ffffff",.16*y+.02,.07,.44,1));const C=this.box(.11,.022,.02,r,.16*y,.17,.415,fn);C.name=`brow${y}`,this.head.add(C)}const R=new Ae(new ni(.07,.016,6,12,Math.PI),Dn("#b3543f",fn));R.rotation.z=Math.PI,R.position.set(0,-.14,.415),this.head.add(this.reg(R)),this.mouth=R;const E=new Mt;this.head.add(E);const _=new Ae(new an(.45,20,14,0,Math.PI*2,0,Math.PI*.58),Dn(s,fn));if(_.position.y=.05,E.add(this.reg(_)),E.add(this.sphere(.43,s,0,.18,.04,[1,.55,.95],fn)),E.add(this.sphere(.2,"#ffffff",-.16,.3,.22,[1,.4,.5],{...fn,opacity:.14})),e.hairStyle==="bob"){for(const y of[-1,1])E.add(this.box(.13,.44,.34,s,.4*y,-.18,0,fn));E.add(this.box(.7,.4,.12,s,0,-.16,-.36,fn))}else if(e.hairStyle==="long"){E.add(this.box(.72,1.15,.14,s,0,-.55,-.34,fn));for(const y of[-1,1])E.add(this.box(.11,.5,.3,s,.4*y,-.2,0,fn))}else if(e.hairStyle==="twin")for(const y of[-1,1]){E.add(this.sphere(.13,s,.46*y,.08,0,[1,1,1],fn));const b=new Ae(new Ma(.1,.34,4,8),Dn(s,fn));b.position.set(.5*y,-.28,0),b.rotation.z=.15*y,E.add(this.reg(b));const C=this.cyl(.07,.07,.05,At,.5*y,-.05,0,8);E.add(C),E.add(this.glowSphere(.02,It,.5*y+.06*y,-.05,.03))}else if(e.hairStyle==="ponytail"){const y=new Ae(new Ma(.11,.4,4,8),Dn(s,fn));y.position.set(0,.18,-.5),y.rotation.x=.7,E.add(this.reg(y));const b=this.cyl(.08,.08,.06,At,0,.32,-.34,8);b.rotation.x=.7,E.add(b)}else if(e.hairStyle==="braid"){for(let y=0;y<4;y++)E.add(this.sphere(.11-y*.012,y%2?r:s,y%2?.05:-.05,-.25-y*.17,-.4,[1,1,1],fn));E.add(this.cyl(.05,.05,.05,At,0,-.95,-.4,8));for(const y of[-1,1])E.add(this.box(.1,.3,.26,s,.4*y,-.12,0,fn))}const S=new Mt;if(this.head.add(S),e.ear!=="antenna"){for(const y of[-1,1]){const b=this.box(.035,.24,.03,u,.09*y,.44,.3);b.rotation.z=-.55*y,b.rotation.x=-.15,S.add(b);const C=this.glowBox(.012,.2,.012,It,.09*y,.44,.3);C.rotation.copy(b.rotation),C.position.add(new L(0,0,.016).applyEuler(b.rotation)),S.add(C)}S.add(this.box(.14,.06,.06,At,0,.33,.36)),S.add(this.glowBox(.08,.025,.02,o,0,.33,.39))}if(e.ear!=="headgear")for(const y of[-1,1])S.add(this.box(.1,.2,.22,At,.46*y,-.08,.04)),S.add(this.box(.06,.12,.14,c,.5*y,-.08,.04)),S.add(this.glowSphere(.028,It,.53*y,-.06,.06));if(e.ear==="cat")for(const y of[-1,1]){const b=new Ae(new xi(.11,.26,4),Dn(s,fn));b.position.set(.27*y,.44,0),b.rotation.z=-.25*y,E.add(this.reg(b));const C=new Ae(new xi(.05,.13,4),Bi(It,1.2));C.position.set(.27*y,.43,.05),C.rotation.z=-.25*y,E.add(this.reg(C))}else if(e.ear==="rabbit")for(const y of[-1,1]){const b=new Ae(new Ma(.07,.3,4,8),Dn(s,fn));b.position.set(.2*y,.58,0),b.rotation.z=-.18*y,E.add(this.reg(b));const C=this.glowBox(.025,.22,.02,It,.2*y,.6,.065);C.rotation.z=-.18*y,E.add(C)}else if(e.ear==="antenna"){const y=this.cyl(.018,.018,.34,At,.12,.54,0,6);y.rotation.z=-.4,E.add(y),E.add(this.glowSphere(.05,o,.19,.7,0)),E.add(this.box(.12,.05,.08,At,.1,.38,0))}else if(e.ear==="headgear"){const y=new Ae(new ni(.44,.035,8,20,Math.PI),Dn(Hn));y.position.y=.06,E.add(this.reg(y));for(const b of[-1,1]){const C=this.cyl(.13,.13,.08,At,.45*b,0,0,12);C.rotation.z=Math.PI/2,E.add(C);const N=new Ae(new ds(.08,.08,.02,12),Bi(It,1.4));N.rotation.z=Math.PI/2,N.position.set(.5*b,0,0),E.add(this.reg(N))}}}setExpression(e){this.expression=e,e==="smile"?this.mouth.scale.set(1.35,1.3,1):e==="serious"?this.mouth.scale.set(.6,.4,1):this.mouth.scale.set(1,1,1);for(const t of[-1,1]){const i=this.head.getObjectByName(`brow${t}`);i&&(i.rotation.z=e==="serious"?-.45*t:e==="smile"?.25*t:0)}}setFlash(e){if(this.flash!==e){this.flash=e;for(const t of this.allMats)e?(t.m.emissive.setHex(16722474),t.m.emissiveIntensity=Math.max(.85,t.ei)):(t.m.emissive.copy(t.em),t.m.emissiveIntensity=t.ei)}}setBank(e){this.bank=e}setLean(e){this.lean=e}setThruster(e){this.thrusterOn=e}setLocomotion(e){}triggerSwing(e){this.swingAt=e}setFallen(e){this.fallen=e}setCelebrate(e){this.celebrate=e,e||(this.inner.rotation.y=0)}get isFallen(){return this.fallen}update(e){const t=e/1e3,i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12,this.inner.rotation.x=-this.fallT*Math.PI*.48+this.lean*(1-this.fallT),this.inner.rotation.z=this.bank*(1-this.fallT),this.inner.position.y=-this.fallT*.4,this.fallen||(this.celebrate?(this.inner.position.y=Math.abs(Math.sin(t*7))*.22,this.inner.rotation.y=Math.sin(t*3.5)*.7):(this.inner.position.y=Math.sin(t*2.1)*.035,this.head.rotation.z=Math.sin(t*.9)*.05,this.head.rotation.x=Math.sin(t*1.3)*.03));const s=e%3400<110?.12:1,r=this.expression==="smile"?.45:s;for(const o of this.eyes)o.scale.y=1.25*r;if(this.swingAt>0){const o=(e-this.swingAt)/260;o>=1?(this.swingAt=-1,this.armR.rotation.x=-.15):this.armR.rotation.x=-.15-Math.sin(o*Math.PI)*1.9}this.thrusterT+=((this.thrusterOn?1:0)-this.thrusterT)*.28;const a=this.thrusterT>.03;for(let o=0;o<this.flames.length;o++){const l=this.flames[o];if(l.visible=a,!a)continue;const c=.8+.3*Math.sin(e*.045+o*1.7)+.15*Math.sin(e*.11+o);l.scale.set(.85+.15*this.thrusterT,Math.max(.01,this.thrusterT*c),.85+.15*this.thrusterT)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=1.4+Math.sin(t*3)*.35)}}function ZR(n,e=6){const t=new F0;t.background=new Me(n);const i=e>6;t.add(new vM(i?10139883:10729164,i?.68:.85));const s=new el(i?16757879:16766637,i?2.15:2.3);s.position.set(3,i?2.2:6,4).multiplyScalar(i?32:1),i&&(s.shadow.camera.far=e*3.5),s.castShadow=!0;const r=e>6?2048:1024;s.shadow.mapSize.set(r,r),s.shadow.camera.left=-e,s.shadow.camera.right=e,s.shadow.camera.top=e,s.shadow.camera.bottom=-e,t.add(s);const a=new el(9743815,i?.72:1.35);a.position.set(-3,3.5,-5),t.add(a);const o=new el(9149100,.4);return o.position.set(-4,2,2),t.add(o),{scene:t,lights:void 0}}function JR(){const n=new Ae(new an(680,32,20),new ai({side:bn,depthWrite:!1,uniforms:{top:{value:new Me("#252b48")},horizon:{value:new Me("#b17b6c")},bottom:{value:new Me("#685052")}},vertexShader:"varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 top, horizon, bottom;
      varying vec3 vPos;
      void main() {
        vec3 ray = normalize(vPos);
        vec3 sky = mix(horizon, top, smoothstep(0.0, 0.64, ray.y));
        sky = mix(sky, bottom, smoothstep(0.0, 0.23, -ray.y));
        float sun = max(0.0, dot(ray, normalize(vec3(3.0, 2.2, 4.0))));
        sky += vec3(0.32, 0.12, 0.035) * pow(sun, 12.0);
        gl_FragColor = vec4(sky, 1.0);
        #include <colorspace_fragment>
      }`}));return n.renderOrder=-1,n}function jR(n){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#49403a",t.fillRect(0,0,512,512);for(let s=0;s<18e3;s++){const r=1+n()*5;t.fillStyle=n()<.55?"#231e1b44":"#9e826344",t.fillRect(n()*512,n()*512,r,r)}for(let s=0;s<30;s++){let r=30+n()*452,a=30+n()*452;const o=n()*Math.PI*2;t.beginPath(),t.moveTo(r,a);for(let l=0;l<6;l++){const c=o+(n()-.5)*1.8;r+=Math.cos(c)*(5+n()*14),a+=Math.sin(c)*(5+n()*14),t.lineTo(r,a)}t.strokeStyle="#25201dc9",t.lineWidth=1+n()*2,t.stroke()}const i=new $0(e);return i.colorSpace=zt,i.wrapS=i.wrapT=Vs,i}function QR(n){const e=new Mt,t=ja(4509783),i=jR(t),s=n*6;i.repeat.setScalar(s/19);const r=new Ae(new Ys(s,s),new Yi({map:i,roughness:1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r);const a=new Ae(new ni(n,.08,4,192),new ct({color:7102551}));a.rotation.x=-Math.PI/2,a.position.y=.01,e.add(a);const o=["#777572","#676966","#81807d"].map(E=>Dn(E,{rough:.98})),l=new zn(1,1,1),c=o.map(E=>new Qo(l,E,mn.length));for(const E of c)E.castShadow=E.receiveShadow=!0,e.add(E);const u=new xt,h=new xt,d=new ke;for(const[E,{x:_,z:S,r:y,h:b}]of mn.entries()){u.position.set(_,0,S),u.rotation.y=Math.atan2(_,S)+.24,u.updateMatrix();const C=y*Math.SQRT2,N=(E%2?1:-1)*Math.min(.05,y*.19/b);for(const[O,P,k,X,B]of[[b*.67,0,C,0,0],[b*.24,b*.66,C*.94,-C*.02,1],[b*.11,b*.89,C*.57,C*.16,2]]){const te=P+O/2;h.position.set(X-N*te,te,0),h.rotation.z=N,h.scale.set(k,O,C*.98),h.updateMatrix(),c[B].setMatrixAt(E,d.multiplyMatrices(u.matrix,h.matrix))}}const p=4,g=n*2/p,x=Array.from({length:p**2},()=>({matrices:[],shades:[]})),f=new Me;for(let E=0;E<950;E++){const _=t()*Math.PI*2,S=Math.sqrt(t())*n,y=.1+t()*.42;h.position.set(Math.cos(_)*S,y*.12,Math.sin(_)*S),h.rotation.set(t()*.4,_,t()*.4),h.scale.set(y,y*.36,y*(.6+t())),h.updateMatrix();const b=Math.min(p-1,Math.floor((h.position.x+n)/g)),C=Math.min(p-1,Math.floor((h.position.z+n)/g)),N=x[C*p+b];N.matrices.push(h.matrix.clone()),N.shades.push(.58+t()*.42)}for(const{matrices:E,shades:_}of x){if(E.length===0)continue;const S=new Qo(l,o[1],E.length);for(const[y,b]of E.entries())S.setMatrixAt(y,b),S.setColorAt(y,f.setScalar(_[y]));S.receiveShadow=!0,e.add(S)}const m=new ct({color:6114645,fog:!1}),v=9,A=4,M=new Qo(l,m,v*A);h.rotation.set(0,0,0);let R=0;for(let E=0;E<v;E++){const _=E/v*Math.PI*2,S=n*(2.2+t()*.65);u.position.set(Math.cos(_)*S,0,Math.sin(_)*S),u.rotation.y=-_+Math.PI/2,u.updateMatrix();const y=29+t()*42;for(const[b,C,N,O,P]of[[-15,y*.32,13,y*.64,12],[13,y*.5,17,y,17],[0,y*.53,33,6,10],[15,y+4,5,8,5]])h.position.set(b,C,0),h.scale.set(N,O,P),h.updateMatrix(),M.setMatrixAt(R++,d.multiplyMatrices(u.matrix,h.matrix))}return e.add(M),e.traverse(E=>{E.updateMatrix(),E.matrixAutoUpdate=!1}),e}function eC(){const n=new Ae(new Ys(3.6,3.6),new ai({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.76}},vertexShader:"varying vec2 point; void main(){ point = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float opacity; varying vec2 point; void main(){ gl_FragColor = vec4(0.045, 0.033, 0.04, opacity * (1.0 - smoothstep(0.12, 1.0, length(point)))); }"}));return n.rotation.x=-Math.PI/2,n}function Zp(n,e){if(e===Xx)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ku||e===T0){let t=n.getIndex();if(t===null){const r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===ku)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function t_(n){const e=new Map,t=new Map,i=n.clone();return n_(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function n_(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)n_(n.children[i],e.children[i],t)}class tC extends Wr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new aC(t)}),this.register(function(t){return new oC(t)}),this.register(function(t){return new lC(t)}),this.register(function(t){return new _C(t)}),this.register(function(t){return new xC(t)}),this.register(function(t){return new vC(t)}),this.register(function(t){return new uC(t)}),this.register(function(t){return new hC(t)}),this.register(function(t){return new dC(t)}),this.register(function(t){return new fC(t)}),this.register(function(t){return new rC(t)}),this.register(function(t){return new pC(t)}),this.register(function(t){return new cC(t)}),this.register(function(t){return new gC(t)}),this.register(function(t){return new mC(t)}),this.register(function(t){return new iC(t)}),this.register(function(t){return new Jp(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jp(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new MC(t)})}load(e,t,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ya.extractUrlBase(e);a=ya.resolveURL(c,this.path)}else a=ya.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Q0(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===i_){try{a[Je.KHR_BINARY_GLTF]=new yC(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new NC(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:a[h]=new sC;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[h]=new SC(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[h]=new bC;break;case Je.KHR_MESH_QUANTIZATION:a[h]=new EC;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function nC(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ut(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class iC{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Me(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Bn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new el(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _M(u),c.distance=h;break;case"spot":c=new mM(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class sC{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,i){const s=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}}class rC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class aC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(r,r)}return Promise.all(s)}}class oC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class lC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class cC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class uC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Bn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,zt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class hC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class dC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],Bn),Promise.all(s)}}class fC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class pC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],Bn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,zt)),Promise.all(s)}}class mC{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class gC{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class _C{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class xC{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class vC{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class Jp{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class MC{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const g of h){const x=new ke,f=new L,m=new nn,v=new L(1,1,1),A=new Qo(g.geometry,g.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),A.setMatrixAt(R,x.compose(f,m,v));let M=null;for(const R in l)if(R==="_COLOR_0"){const E=l[R];A.instanceColor=new xl(E.array,E.itemSize,E.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(M===null){const _=A.geometry;M=new Yt,M.name=_.name;for(const S in _.attributes)M.setAttribute(S,_.attributes[S]);for(const S in _.morphAttributes)M.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(const S of _.groups)M.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),A.geometry=M}const E=l[R];M.setAttribute(R,new xl(E.array,E.itemSize,E.normalized))}xt.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),p.push(A)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const i_="glTF",aa=12,jp={JSON:1313821514,BIN:5130562};class yC{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,aa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==i_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-aa,r=new DataView(e,aa);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===jp.JSON){const c=new Uint8Array(e,aa+a,o);this.content=i.decode(c)}else if(l===jp.BIN){const c=aa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class SC{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=sh[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=sh[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[e.attributes[u]],p=Tr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const g in p.attributes){const x=p.attributes[g],f=l[g];f!==void 0&&(x.normalized=f)}h(p)},o,c,Bn,d)})})}}class bC{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class EC{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class s_ extends Hr{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(i-t)/u,d=h*h,p=d*h,g=e*c,x=g-c,f=-2*p+3*d,m=p-d,v=1-f,A=m-d+h;for(let M=0;M!==o;M++){const R=a[x+M+o],E=a[x+M+l]*u,_=a[g+M+o],S=a[g+M]*u;r[M]=v*R+A*E+f*_+m*S}return r}}const AC=new nn;class TC extends s_{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return AC.fromArray(r).normalize().toArray(r),r}}const Vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qp={9728:$t,9729:kt,9984:x0,9985:Ko,9986:ha,9987:yi},em={33071:Mi,33648:dl,10497:Vs},kc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wC={CUBICSPLINE:void 0,LINEAR:Na,STEP:Da},Hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Yi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ms})),n.DefaultMaterial}function Is(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function _i(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CC(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function IC(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LC(n){let e;const t=n.extensions&&n.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gc(t.attributes):e=n.indices+":"+Gc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Gc(n.targets[i]);return e}function Gc(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function rh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function PC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const DC=new ke;class NC{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nC,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Ol(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new MM(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Q0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Is(r,o,s),_i(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(ya.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=kc[s.type],o=Tr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new On(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=kc[s.type],c=Tr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,f;if(p&&p!==h){const m=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let A=t.cache.get(v);A||(x=new c(o,m*p,s.count*p/u),A=new z0(x,p/u),t.cache.add(v,A)),f=new Oa(A,l,d%p/u,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),f=new On(x,l,g);if(s.sparse!==void 0){const m=kc.SCALAR,v=Tr[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new v(a[1],A,s.sparse.count*m),E=new c(a[2],M,s.sparse.count*l);o!==null&&(f=new On(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let _=0,S=R.length;_<S;_++){const y=R[_];if(f.setX(y,E[_*l]),l>=2&&f.setY(y,E[_*l+1]),l>=3&&f.setZ(y,E[_*l+2]),l>=4&&f.setW(y,E[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Qp[d.magFilter]||kt,u.minFilter=Qp[d.minFilter]||yi,u.wrapS=em[d.wrapS]||Vs,u.wrapT=em[d.wrapT]||Vs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==kt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){t.parse(d,p,g)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,g){let x=p;t.isImageBitmapLoader===!0&&(x=function(f){const m=new Wt(f);m.needsUpdate=!0,p(m)}),t.load(ya.resolveURL(d,r.path),x,void 0,g)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),_i(d,a),d.userData.mimeType=a.mimeType||PC(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new V0,ii.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new G0,ii.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Yi}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){const h=s[Je.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Bn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,zt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yn);const u=r.alphaMode||Hc.OPAQUE;if(u===Hc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Hc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ct){const h=r.emissiveFactor;o.emissive=new Me().setRGB(h[0],h[1],h[2],Bn)}return r.emissiveTexture!==void 0&&a!==ct&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),_i(h,r),t.associations.set(h,{materials:e}),r.extensions&&Is(s,h,r),h})}createUniqueName(e){const t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return tm(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=LC(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=tm(new Yt,c,t),c.mode===Vn.TRIANGLE_STRIP?d=d.then(p=>Zp(p,T0)):c.mode===Vn.TRIANGLE_FAN&&(d=d.then(p=>Zp(p,ku))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?RC(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){const x=u[p],f=a[p];let m;const v=c[p];if(f.mode===Vn.TRIANGLES||f.mode===Vn.TRIANGLE_STRIP||f.mode===Vn.TRIANGLE_FAN||f.mode===void 0){const A=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");A&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=A&&M?new Hv(x,v):new Ae(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===Vn.LINES)m=new Xv(x,v);else if(f.mode===Vn.LINE_STRIP)m=new Gh(x,v);else if(f.mode===Vn.LINE_LOOP)m=new $v(x,v);else if(f.mode===Vn.POINTS)m=new W0(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&IC(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),_i(m,r),f.extensions&&Is(s,m,f),t.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Is(s,h[0],r),h[0];const d=new Mt;r.extensions&&Is(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new In(Ht.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new $h(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),_i(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kh(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],g=s.samplers[p.sampler],x=p.target,f=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],g=h[2],x=h[3],f=h[4],m=[];for(let A=0,M=d.length;A<M;A++){const R=d[A],E=p[A],_=g[A],S=x[A],y=f[A];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const b=i._createAnimationTracks(R,E,_,S,y);if(b)for(let C=0;C<b.length;C++)m.push(b[C])}const v=new Vu(r,void 0,m);return _i(v,s),v})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,DC)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,g=h[0];u.pivot=new L().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new H0:c.length>1?u=new Mt:c.length===1?u=c[0]:u=new xt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),_i(u,r),r.extensions&&Is(i,u,r),r.matrix!==void 0){const h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new Mt;i.name&&(r.name=s.createUniqueName(i.name)),_i(r,i),i.extensions&&Is(t,r,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(t_(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof ii||d instanceof Wt)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}ss[r.path]===ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ss[r.path]){case ss.weights:u=za;break;case ss.rotation:u=ka;break;case ss.translation:case ss.scale:u=yl;break;default:switch(i.itemSize){case 1:u=za;break;case 2:case 3:default:u=yl;break}break}const h=s.interpolation!==void 0?wC[s.interpolation]:Na,d=this._getArrayFromAccessor(i);for(let p=0,g=l.length;p<g;p++){const x=new u(l[p]+"."+ss[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=rh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof ka?TC:s_;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function UC(n,e,t){const i=e.attributes,s=new ri;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){const u=rh(Tr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new L,l=new L;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const x=rh(Tr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const a=new ci;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function tm(n,e,t){const i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=sh[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return je.workingColorSpace!==Bn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),_i(n,e),UC(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?CC(n,e.targets,t):n})}const bi=(n,e)=>Math.max(-e,Math.min(e,n)),Xl=(n,e,t)=>Math.max(e,Math.min(t,n)),$l=n=>{const e=Xl(n,0,1);return e*e*(3-2*e)};function zi(n,e,t,i){return i<=0?n:e+(n-e)*Math.exp(-t*i)}function Vc(n,e,t,i){if(i<=0)return;const s=Math.max(1,Math.ceil(i*120)),r=i/s;for(let a=0;a<s;a++)n.v+=(-e*e*n.x-2*t*e*n.v)*r,n.x+=n.v*r;Math.abs(n.x)<1e-5&&Math.abs(n.v)<1e-4&&(n.x=0,n.v=0)}function ko(n,e){n.v+=e}function r_(n){const e=Math.hypot(n.x,n.z);return e<1e-9&&Math.abs(n.y)<1e-9?{yaw:0,elev:0}:{yaw:Math.atan2(n.x,n.z),elev:Math.atan2(n.y,e)}}function a_(n,e){const t=Math.cos(e);return{x:Math.sin(n)*t,y:Math.sin(e),z:Math.cos(n)*t}}const FC=.5,o_=.6,OC=.7,BC=.4,zC=.3,kC=.5;function HC(n,e){const t=bi(n*FC,o_),i=bi(n-t,OC),s=bi(-e*BC,zC),r=bi(-e-s,kC);return{torsoYaw:t,torsoPitch:s,headYaw:i,headPitch:r}}const GC=-1.5,VC=.6,WC=1.1;function XC(n){const e=r_(n);return a_(Xl(e.yaw,GC,VC),bi(e.elev,WC))}const nm=320;function im(n){const e=$l(n),t=-1.35+(.85+1.35)*e,i=.75+(-.4-.75)*e;return a_(t,i)}function l_(n){return n<=0||n>=1?0:n<.7?1:1-$l((n-.7)/.3)}function sm(n){if(n<=0||n>=1)return 0;const e=$l(Math.min(1,n/.7));return(ah+(.45-ah)*e)*l_(n)}const ah=-.35,$C=.38,qC=.22,KC=.6,YC=.6;function ZC(n,e,t){const i=Math.hypot(n,e);return i<1e-9?{pitch:0,roll:0}:{pitch:e/i*t,roll:-(n/i)*t}}function JC(n){return Xl((n-3)/10,0,1)}const jC=.012,QC=.012,rm=.3;function e2(n,e){return{pitch:bi(e*jC,rm),roll:bi(n*QC,rm)}}const t2=[0,.2,.42],n2=[0,.1,.28],i2=.35;function c_(n){return $l(n/i2)}function am(n){return!n||n.tier===0?0:t2[n.tier]*c_(n.remaining)}function s2(n){return!n||n.tier===0?0:n2[n.tier]*c_(n.remaining)}const r2=3.2,a2=-2.6,o2=[1,1.35,1.8],u_={pitch:0,roll:0,yaw:0,headYaw:0,headPitch:0,aimW:0,readyW:0,evadeW:0,flightW:0};function l2(n){if(n.fallen)return{...u_};const e=n.aiming&&n.look?r_(n.look):{yaw:0,elev:0},t=HC(e.yaw,e.elev),i=n.evade?ZC(n.evade.x,n.evade.z,$C):{pitch:0,roll:0},s=Xl(n.flight,0,1),r=n.aiming&&n.melee,a=n.accel?e2(n.accel.x,n.accel.z):{pitch:0,roll:0},o=s2(n.impact);return{pitch:bi(n.lean+i.pitch+s*qC+t.torsoPitch+a.pitch+o,KC),roll:bi(n.bank+i.roll+a.roll,YC),yaw:bi(t.torsoYaw+(r?ah:0),o_),headYaw:t.headYaw,headPitch:t.headPitch,aimW:n.aiming&&!n.melee?1:0,readyW:r?1:0,evadeW:n.evade?1:0,flightW:s}}const c2="./models/partner.glb",om=2.35;let oa=null;function u2(){return oa||(oa=new tC().loadAsync(c2).then(e=>{for(const t of e.animations)for(const i of t.tracks)if(i.name.endsWith(".position")&&i.name.includes("Hips")){const s=i.values,r=s[0],a=s[2];for(let o=0;o<s.length;o+=3)s[o]=r,s[o+2]=a}return e}),oa.catch(()=>{oa=null})),oa}function h2(n){const e=n.clone();return e.color.setHex(7830657),e.metalness=.5,e.roughness=.86,e.roughnessMap=null,e.emissive.setHex(0),e.emissiveMap=null,e.emissiveIntensity=0,e.onBeforeCompile=t=>{const i=Ke.map_fragment.replace("diffuseColor *= sampledDiffuseColor;",`
      float gray = dot(sampledDiffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      sampledDiffuseColor.rgb = mix(vec3(gray), sampledDiffuseColor.rgb, 0.12);
      sampledDiffuseColor.rgb = vec3(0.12) + sampledDiffuseColor.rgb * 0.45;
      diffuseColor *= sampledDiffuseColor;
    `);t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",i)},e}const d2=.2,Cn=2764600,lm=3883597,Ls=1382431,cm=16757575,Wc=new L(0,1,0),Gn=[Math.PI/2,0,0],um=[0,0,Math.PI/2],f2={headTop:.3,eyeY:.12,faceZ:.1,headBackZ:-.1,headHalfW:.1,chestFrontZ:.12,chestBackZ:-.1},hm=new WeakMap,os=Ht.clamp;function p2(n,e,t){const i={...f2};if(e){let s=-1/0;for(let c=0;c<n.length;c+=3){const u=n[c+1];u>e.y&&u>s&&Math.abs(n[c]-e.x)<.2&&Math.abs(n[c+2]-e.z)<.25&&(s=u)}Number.isFinite(s)&&(i.headTop=os(s-e.y,.15,.6)),i.eyeY=i.headTop*.4;const r=e.y+i.eyeY;let a=-1/0,o=1/0,l=0;for(let c=0;c<n.length;c+=3){if(Math.abs(n[c+1]-r)>.02)continue;const u=n[c]-e.x,h=n[c+2]-e.z;Math.abs(u)>.25||Math.abs(h)>.3||(l=Math.max(l,Math.abs(u)),Math.abs(u)<.03&&(a=Math.max(a,h),o=Math.min(o,h)))}Number.isFinite(a)&&(i.faceZ=os(a,.02,.25)),Number.isFinite(o)&&(i.headBackZ=os(o,-.25,-.02)),l>0&&(i.headHalfW=os(l,.05,.2))}if(t){let s=-1/0,r=1/0;for(let a=0;a<n.length;a+=3){if(Math.abs(n[a+1]-t.y)>.03||Math.abs(n[a]-t.x)>.06)continue;const o=n[a+2]-t.z;Math.abs(o)>.4||(s=Math.max(s,o),r=Math.min(r,o))}Number.isFinite(s)&&(i.chestFrontZ=os(s,.04,.3)),Number.isFinite(r)&&(i.chestBackZ=os(r,-.3,-.03))}return i}function m2(n,e){const t=[],i=new ke,s=new L;n.traverse(o=>{const l=o;if(!l.isMesh)return;const c=l.geometry.getAttribute("position");if(!c)return;i.multiplyMatrices(e,l.matrixWorld);const u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)s.fromBufferAttribute(c,h).applyMatrix4(i),u[h*3]=s.x,u[h*3+1]=s.y,u[h*3+2]=s.z;t.push(u)});const r=new Float32Array(t.reduce((o,l)=>o+l.length,0));let a=0;for(const o of t)r.set(o,a),a+=o.length;return r}const dm=(n,e)=>new Me(n).multiplyScalar(e),fm=n=>new Me(Cn).lerp(new Me(n),.18),Ho=(n,e)=>new Me(n).lerp(new Me(16777215),e),Xe=(n,e,t)=>new zn(n,e,t),Qt=(n,e,t,i=10)=>new ds(n,e,t,i),gi=n=>new an(n,12,10),la=(n,e,t=4)=>new xi(n,e,t);function g2(n,...e){for(const t of e){const i=n.find(s=>t.test(s.name));if(i)return i}return null}const Xc=.35,pm=9,$c=12,mm=14,gm=10,_2=22,x2=.35,v2=7,M2=12,y2=.55,S2=5.5,b2=10,E2=.24,A2=380,T2=new L(-.3,-.6,-.75).normalize(),w2=new L(.3,-.6,-.75).normalize(),_m=new L(-.06,-.86,-.5).normalize(),xm=new L(.06,-.86,-.5).normalize(),Go=new L(1,0,0),R2=new L(-1,0,0),vm=new nn,C2=.58;class Mm{constructor(){ee(this,"group",new Mt);ee(this,"inner",new Mt);ee(this,"weaponTip",new xt);ee(this,"onFail",null);ee(this,"mixer",null);ee(this,"actions",new Map);ee(this,"current",null);ee(this,"mats",[]);ee(this,"flash",!1);ee(this,"tint",null);ee(this,"fallen",!1);ee(this,"fallT",0);ee(this,"celebrate",!1);ee(this,"celebrateAt",0);ee(this,"swingAt",-1);ee(this,"locomotion","idle");ee(this,"lastNow",-1);ee(this,"failed",!1);ee(this,"config",null);ee(this,"bodyTint",null);ee(this,"mounts",null);ee(this,"partGroups",[]);ee(this,"attachMats",[]);ee(this,"coreMat",null);ee(this,"poseBones",null);ee(this,"poseList",[]);ee(this,"clipQ",[]);ee(this,"bank",0);ee(this,"lean",0);ee(this,"aiming",!1);ee(this,"aimMelee",!1);ee(this,"aimPoint",new L);ee(this,"hasAimPoint",!1);ee(this,"dashVel",new L);ee(this,"dashing",!1);ee(this,"lampDir",new L);ee(this,"lampUntil",-1);ee(this,"flight",0);ee(this,"pose",{...u_});ee(this,"recoil",{x:0,v:0});ee(this,"land",{x:0,v:0});ee(this,"accelW",new L);ee(this,"impact",{tier:0,remaining:0});ee(this,"wobble",{x:0,v:0});ee(this,"qInnerInv",new nn);ee(this,"qA",new nn);ee(this,"qB",new nn);ee(this,"qC",new nn);ee(this,"eA",new Ki);ee(this,"vA",new L);ee(this,"vB",new L);ee(this,"vC",new L);ee(this,"vD",new L);ee(this,"aimArm",new L);ee(this,"swingArmAt",-1);this.group.add(this.inner),this.init()}async init(){var e;try{const t=await u2(),i=t_(t.scene);i.updateMatrixWorld(!0);const s=new ri,r=new ri;i.traverse(c=>{const u=c;u.isMesh&&(u.geometry.computeBoundingBox(),u.geometry.boundingBox&&(r.copy(u.geometry.boundingBox).applyMatrix4(u.matrixWorld),s.union(r)))});const a=s.max.y-s.min.y,o=a>0?om/a:1;i.scale.setScalar(o),i.position.y=-s.min.y*o,i.traverse(c=>{const u=c;if(u.isMesh){u.castShadow=!0,u.frustumCulled=!1;const h=u.material;if(h&&"emissive"in h){const d=h2(h);u.material=d,this.mats.push({m:d,em:d.emissive.clone(),ei:d.emissiveIntensity,c:d.color.clone()})}}}),this.inner.add(i);let l=null;i.traverse(c=>{!l&&/RightHand$/.test(c.name)&&(l=c)}),(l??i).add(this.weaponTip);try{this.mounts=this.setupMounts(t,i,l??i)}catch(c){console.warn("ModelDoll: アタッチメントの取り付けに失敗",c),this.mounts=null}this.setupPoseBones(i),this.mixer=new NM(i);for(const c of t.animations){const u=this.mixer.clipAction(c);u.loop=A0,this.actions.set(c.name,u)}this.config&&this.rebuildAttachments(),this.applyFlash(),this.applyTint(),this.applyLocomotion(!0)}catch{this.failed=!0,(e=this.onFail)==null||e.call(this)}}get isFailed(){return this.failed}playIdle(){this.setLocomotion("idle")}playMove(){this.setLocomotion("move")}playDash(){this.setLocomotion("dash")}setLocomotion(e){this.locomotion!==e&&(this.locomotion=e,this.applyLocomotion())}applyLocomotion(e=!1){if(!this.mixer)return;let t="Casual_Walk",i=.6;this.celebrate?(t="Casual_Walk",i=1.25):this.locomotion==="move"?(t="Walking",i=1.2):this.locomotion==="dash"&&(t="Running",i=1.3);const s=this.fallen?void 0:this.actions.get(t);if(s===this.current){s&&(s.timeScale=i);return}const r=this.current;r&&(e?r.stop():r.fadeOut(.22)),s&&(s.reset(),s.enabled=!0,s.timeScale=i,e?s.setEffectiveWeight(1):s.fadeIn(.22),s.play()),this.current=s??null}setExpression(e){}setFlash(e){this.flash!==e&&(this.flash=e,this.applyFlash())}applyFlash(){for(const e of[...this.mats,...this.attachMats])this.flash?(e.m.emissive.setHex(16722474),e.m.emissiveIntensity=Math.max(.85,e.ei)):(e.m.emissive.copy(e.em),e.m.emissiveIntensity=e.ei)}setTeamTint(e){this.tint=new Me(e),this.applyTint()}applyTint(){for(const e of this.mats)e.m.color.copy(e.c),this.bodyTint&&e.m.color.multiply(this.bodyTint),this.tint&&e.m.color.multiply(this.tint)}applyConfig(e){this.config={...e},this.bodyTint=new Me(16777215).lerp(new Me(e.outfitColor),d2),this.applyTint(),this.mounts&&this.rebuildAttachments()}setupMounts(e,t,i){const s=[];t.traverse(x=>s.push(x));const r=(...x)=>{for(const f of x){const m=s.find(v=>f.test(v.name));if(m)return m}return null},a=r(/Head$/),o=r(/Spine2$/,/Spine1$/,/Spine$/),l=r(/RightHand$/),c=r(/LeftHand$/);this.inner.updateWorldMatrix(!0,!0);const u=new ke().copy(this.inner.matrixWorld).invert(),h=x=>new L().setFromMatrixPosition(x.matrixWorld).applyMatrix4(u);let d=hm.get(e);d||(d=p2(m2(t,u),a?h(a):null,o?h(o):null),hm.set(e,d));const p=x=>{if(!x)return null;const f=new L,m=new nn,v=new L;new ke().multiplyMatrices(u,x.matrixWorld).decompose(f,m,v);const A=new Mt;return A.quaternion.copy(m).invert(),A.scale.setScalar(1/Math.max(1e-6,(Math.abs(v.x)+Math.abs(v.y)+Math.abs(v.z))/3)),x.add(A),A},g=(x,f)=>{if(!x||!f)return new L;const m=h(f).sub(h(x)).multiplyScalar(.55);return m.length()>.12?m.setLength(.12):m};return{head:p(a),chest:p(o),hand:p(l),handL:p(c),grip:g(l,r(/RightHandMiddle1$/)),gripL:g(c,r(/LeftHandMiddle1$/)),tipHome:i,metrics:d}}clearAttachments(){this.mounts&&this.weaponTip.parent!==this.mounts.tipHome&&(this.weaponTip.position.set(0,0,0),this.mounts.tipHome.add(this.weaponTip));for(const e of this.partGroups)e.removeFromParent(),e.traverse(t=>{const i=t;i.isMesh&&(i.geometry.dispose(),i.material.dispose())});this.partGroups=[],this.attachMats=[],this.coreMat=null}rebuildAttachments(){if(this.clearAttachments(),!(!this.config||!this.mounts)){try{this.buildAttachments(this.config,this.mounts)}catch(e){console.warn("ModelDoll: アタッチメントの生成に失敗",e),this.clearAttachments()}this.applyFlash()}}parts(e,t){const i=new Mt;return t&&i.position.copy(t),e.add(i),this.partGroups.push(i),i}part(e,t,i,s,r=[0,0,0]){const a=new Ae(t,i);return a.position.set(s[0],s[1],s[2]),a.rotation.set(r[0],r[1],r[2]),a.castShadow=!0,e.add(a),this.attachMats.push({m:i,em:i.emissive.clone(),ei:i.emissiveIntensity,c:i.color.clone()}),a}rod(e,t,i,s,r,a){const o=i.clone().normalize(),l=this.part(e,Qt(r,r,s,8),a,[0,0,0]);return l.position.copy(t).addScaledVector(o,s/2),l.quaternion.setFromUnitVectors(Wc,o),t.clone().addScaledVector(o,s)}metal(e,t=.7,i=.72){return new Yi({color:e,metalness:t,roughness:i})}lit(e,t=1.4,i){const s=new Yi({color:e,emissive:e,emissiveIntensity:t*.45,metalness:.2,roughness:.3});return i!==void 0&&(s.transparent=!0,s.opacity=i,s.depthWrite=!1),s}accent(e,t,i,s,r,a=[0,0,0]){if(t.outfitPattern==="stripe")this.part(e,Xe(s,.012,.006),this.metal(i),r,a);else if(t.outfitPattern==="dot"){const o=new Mt;o.position.set(r[0],r[1],r[2]),o.rotation.set(a[0],a[1],a[2]),e.add(o);for(const l of[-1,0,1])this.part(o,gi(.011),this.metal(i),[l*s*.35,0,0])}}buildAttachments(e,t){const i=e.outfitPattern==="check",s=fm(e.hairColor),r=i?Ho(s,.08):dm(s,.55),a=fm(e.outfitColor),o=i?Ho(a,.08):dm(a,.55),l=Ho(e.eyeColor,.3),c=Ho(a,.18);if(t.head&&this.buildHead(e,t.head,t.metrics,s,r,l),t.chest&&this.buildChest(e,t.chest,t.metrics,a,o,l,c),t.hand){const u=this.parts(t.hand,t.grip);this.buildWeapon(e,u,a,o,l,!0)}e.weapon==="dagger"&&t.handL&&this.buildWeapon(e,this.parts(t.handL,t.gripL),a,o,l,!1)}buildHead(e,t,i,s,r,a){const o=this.parts(t),l=os(i.headTop/.3,.7,1.3),c=i.headTop,u=i.eyeY,h=i.headHalfW,d=(i.faceZ+i.headBackZ)/2,p=(x,f,m)=>new L(x,f,m),g=os(h*1.3,.07,.18);switch(this.part(o,Xe(g,.022*l,.01),this.lit(a,1.6),[0,u,i.faceZ+.004]),e.hairStyle){case"bob":{this.part(o,Xe(.05*l,.02*l,.14*l),this.metal(r),[0,c-.004,d]);const x=this.part(o,Xe(.018*l,.08*l,.16*l),this.metal(s),[0,c+.035*l,d-.01],[.12,0,0]);this.part(x,Xe(.02*l,.01,.13*l),this.metal(a.clone().multiplyScalar(.2)),[0,.042*l,0]),this.accent(x,e,a,.1*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"twin":{for(const x of[-1,1]){const f=p(x*h*.72,c-.03*l,d);this.part(o,Qt(.022*l,.026*l,.03*l),this.metal(r),[f.x,f.y,f.z],[0,0,-.5*x]);const m=this.rod(o,f,p(.45*x,1,-.15),.2*l,.008*l,this.metal(s));this.part(o,gi(.017*l),this.metal(a.clone().multiplyScalar(.2)),[m.x,m.y,m.z])}break}case"long":{const x=p(h*.45,c-.015,d-.02);this.part(o,Xe(.04*l,.03*l,.05*l),this.metal(r),[x.x,x.y,x.z]);const f=this.rod(o,x,p(.2,1,-.5),.34*l,.008*l,this.metal(s));this.part(o,gi(.02*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"ponytail":{const x=this.part(o,Xe(.018*l,.06*l,.26*l),this.metal(s),[0,c-.035*l,i.headBackZ-.05*l],[.4,0,0]);this.part(x,Xe(.02*l,.01,.22*l),this.metal(a.clone().multiplyScalar(.2)),[0,.032*l,0]),this.accent(x,e,a,.14*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"braid":{const x=u+.02,f=i.headBackZ-.005;this.part(o,Xe(.1*l,.03*l,.035*l),this.metal(r),[0,x,f]);for(const m of[-1,0,1]){const v=this.rod(o,p(m*.028*l,x,f-.01),p(m*.08,-1,-.3),.2*l,.011*l,this.metal(m===0?r:s));this.part(o,gi(.014*l),this.metal(a.clone().multiplyScalar(.2)),[v.x,v.y,v.z])}break}case"short":{for(const x of[-1,1])this.part(o,Xe(.014*l,.045*l,.1*l),this.metal(s),[x*(h+.004),u+.045*l,d-.015],[.25,0,-.3*x]),this.part(o,gi(.01*l),this.metal(a.clone().multiplyScalar(.2)),[x*(h+.012),u+.045*l,d+.03*l]);break}}switch(e.ear){case"cat":{for(const x of[-1,1]){const f=x*h*.5;this.part(o,la(.032*l,.075*l),this.metal(r),[f,c+.02*l,d],[0,0,-.3*x]),this.part(o,la(.016*l,.045*l),this.metal(a.clone().multiplyScalar(.2)),[f,c+.015*l,d+.016*l],[0,0,-.3*x])}break}case"antenna":{const x=-(h+.008);this.part(o,Xe(.025,.05*l,.05*l),this.metal(Cn),[x,u,d]);const f=this.rod(o,p(x-.004,u+.02*l,d),p(-.15,1,-.1),.22*l,.006*l,this.metal(Cn));this.part(o,gi(.018*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"rabbit":{for(const x of[-1,1]){const f=this.part(o,Xe(.03*l,.2*l,.045*l),this.metal(s),[x*h*.42,c+.085*l,d-.01],[0,0,-.15*x]);this.part(f,Xe(.012*l,.15*l,.006),this.metal(a.clone().multiplyScalar(.2)),[0,0,.0225*l+.003])}break}case"headgear":{const x=this.part(o,new ni(h+.012,.012*l,6,20,Math.PI),this.metal(Ls),[0,u+.01,d]);x.scale.y=Math.max(1,(c-u+.005)/(h+.012));for(const f of[-1,1])this.part(o,Qt(.04*l,.04*l,.03*l,12),this.metal(Cn),[f*(h+.012),u+.01,d],um),this.part(o,Qt(.025*l,.025*l,.006,12),this.metal(a.clone().multiplyScalar(.2)),[f*(h+.012+.018*l),u+.01,d],um);this.part(o,Xe(g+.02,.036*l,.008),this.metal(Ls),[0,u,i.faceZ]);break}}}buildChest(e,t,i,s,r,a,o){const l=this.parts(t),c=i.chestFrontZ,u=i.chestBackZ;this.part(l,Qt(.042,.042,.012,6),this.metal(Ls),[0,0,c+.002],Gn);const h=this.part(l,Qt(.028,.028,.012,6),this.lit(o,1.5),[0,0,c+.007],Gn);if(this.coreMat=h.material,e.back!=="none")switch(this.part(l,Xe(.16,.18,.05),this.metal(Cn),[0,.02,u-.02]),e.back){case"wing":{for(const d of[-1,1]){this.part(l,Xe(.14,.03,.03),this.metal(lm),[d*.1,.06,u-.05]);const p=this.part(l,Xe(.42,.09,.02),this.metal(s),[d*.32,.17,u-.07],[0,-.25*d,.5*d]);this.part(p,Xe(.38,.012,.024),this.metal(a.clone().multiplyScalar(.2)),[0,.045,0]),this.accent(p,e,a,.24,[0,-.01,-.012]),this.part(l,Xe(.3,.07,.02),this.metal(r),[d*.26,.02,u-.07],[0,-.25*d,.18*d])}break}case"pack":{this.part(l,Xe(.28,.3,.13),this.metal(s),[0,0,u-.09]),this.part(l,Xe(.24,.05,.14),this.metal(r),[0,.16,u-.09]),this.accent(l,e,a,.2,[0,-.04,u-.157]);const d=this.rod(l,new L(.1,.18,u-.09),Wc,.26,.007,this.metal(Cn));this.part(l,gi(.02),this.metal(a.clone().multiplyScalar(.2)),[d.x,d.y,d.z]);for(const p of[-1,1])this.part(l,Qt(.03,.038,.06),this.metal(Ls),[p*.08,-.18,u-.09]);break}case"jet":{this.part(l,Xe(.26,.3,.12),this.metal(Cn),[0,.02,u-.08]),this.part(l,Xe(.28,.06,.13),this.metal(s),[0,.17,u-.08]),this.part(l,Xe(.18,.012,.006),this.metal(a.clone().multiplyScalar(.2)),[0,.06,u-.143]),this.accent(l,e,a,.18,[0,-.04,u-.143]);for(const d of[-1,1])this.part(l,Qt(.045,.06,.12,12),this.metal(Ls),[d*.075,-.18,u-.08]),this.part(l,Qt(.04,.04,.012,12),this.lit(cm,1.2),[d*.075,-.245,u-.08]),this.part(l,la(.03,.1,10),this.lit(a,1.6,.55),[d*.075,-.3,u-.08],[Math.PI,0,0]);break}case"ribbon":{this.part(l,Qt(.05,.05,.04,8),this.metal(Cn),[0,.04,u-.06],Gn),this.part(l,gi(.022),this.metal(a.clone().multiplyScalar(.2)),[0,.04,u-.082]);for(const d of[-1,1]){const p=this.part(l,Xe(.22,.08,.02),this.metal(s),[d*.15,.07,u-.06],[0,0,.45*d]);this.accent(p,e,a,.16,[0,0,-.012]);for(const g of[0,1]){const x=this.rod(l,new L(d*(.03+g*.03),0,u-.06),new L(d*.15,-1,-.12),.26-g*.05,.008,this.metal(r));this.part(l,gi(.012),this.metal(a.clone().multiplyScalar(.2)),[x.x,x.y,x.z])}}break}}}buildWeapon(e,t,i,s,r,a){let o=[0,0,0];switch(e.weapon){case"blade":{this.part(t,Qt(.022,.022,.16,8),this.metal(Cn),[0,0,0],Gn),this.part(t,Xe(.04,.13,.035),this.metal(i),[0,0,.095]),this.accent(t,e,r,.08,[.021,0,.095],[0,0,Math.PI/2]),this.part(t,Xe(.016,.055,.58),this.lit(r,1.6),[0,0,.405]),this.part(t,Xe(.008,.025,.58),this.lit(16777215,1.2),[0,0,.405]);const l=this.part(t,la(.04,.12),this.lit(r,1.6),[0,0,.755],Gn);l.scale.x=.4,o=[0,0,.8];break}case"blaster":{this.part(t,Xe(.085,.12,.32),this.metal(Cn),[0,0,.08]),this.part(t,Xe(.06,.04,.26),this.metal(i),[0,.08,.07]),this.part(t,Xe(.1,.09,.12),this.metal(s),[0,0,.24]);for(const l of[-1,1])this.part(t,Xe(.006,.03,.16),this.lit(r,1.4),[l*.045,.02,.07]);this.accent(t,e,r,.14,[.0435,-.03,.07],[0,Math.PI/2,0]),this.part(t,Qt(.03,.03,.2),this.metal(lm),[0,0,.38],Gn),this.part(t,new ni(.04,.012,8,16),this.lit(r,1.6),[0,0,.48]),o=[0,0,.5];break}case"wand":{this.part(t,Qt(.018,.018,.8,8),this.metal(Cn),[0,0,.2],Gn),this.part(t,Qt(.032,.032,.08,8),this.metal(i),[0,0,.52],Gn),this.part(t,gi(.065),this.lit(r,1.6),[0,0,.66]),this.part(t,new ni(.1,.014,8,20),this.metal(s),[0,0,.66]);for(let l=0;l<3;l++){const c=l/3*Math.PI*2;this.part(t,Xe(.022,.07,.16),this.metal(i),[Math.cos(c)*.06,Math.sin(c)*.06,.58],[0,0,c-Math.PI/2])}this.accent(t,e,r,.12,[0,.02,.3],[0,Math.PI/2,0]),o=[0,0,.66];break}case"hammer":{this.part(t,Qt(.025,.025,.7,8),this.metal(Cn),[0,0,.25],Gn),this.part(t,Xe(.16,.3,.16),this.metal(i),[0,0,.66]),this.part(t,Xe(.18,.05,.18),this.metal(s),[0,.165,.66]),this.part(t,Xe(.165,.015,.165),this.lit(r,1.4),[0,.05,.66]),this.accent(t,e,r,.12,[.082,-.04,.66],[0,Math.PI/2,0]),this.part(t,Qt(.05,.065,.08,12),this.metal(Ls),[0,-.19,.66]),this.part(t,Xe(.06,.012,.06),this.lit(cm,1),[0,-.232,.66]),o=[0,.1,.66];break}case"missile":{this.part(t,Xe(.16,.14,.3),this.metal(Cn),[0,0,.1]),this.part(t,Xe(.17,.03,.26),this.metal(i),[0,.085,.09]);for(const l of[-1,1])for(const c of[-1,1])this.part(t,Qt(.028,.028,.04),this.metal(Ls),[l*.04,c*.035,.27],Gn),this.part(t,Xe(.025,.025,.012),this.lit(r,1.4),[l*.04,c*.035,.29]);this.part(t,Xe(.03,.03,.05),this.lit(r,1.6),[.095,.06,.2]),this.accent(t,e,r,.12,[.081,-.03,.1],[0,Math.PI/2,0]),o=[0,0,.3];break}case"dagger":{this.part(t,Qt(.018,.018,.11,8),this.metal(Cn),[0,0,0],Gn),this.part(t,Xe(.03,.09,.03),this.metal(i),[0,0,.065]),this.accent(t,e,r,.05,[.016,0,.065],[0,0,Math.PI/2]),this.part(t,Xe(.012,.045,.28),this.lit(r,1.6),[0,0,.22]);const l=this.part(t,la(.03,.08),this.lit(r,1.6),[0,0,.4],Gn);l.scale.x=.4,o=[0,0,.42];break}}a&&(this.weaponTip.position.set(o[0],o[1],o[2]),t.add(this.weaponTip))}setBank(e){this.bank=Number.isFinite(e)?e:0}setLean(e){this.lean=Number.isFinite(e)?e:0}setThruster(e){}setAim(e,t){this.aiming=e!==null,this.aimMelee=t,e&&(this.aimPoint.copy(e),this.hasAimPoint=!0)}notifyFire(e){this.fallen||ko(this.recoil,v2*Math.max(0,e))}setEvade(e,t,i){this.dashing=i&&Math.hypot(e,t)>.5,this.dashing&&this.dashVel.set(e,0,t)}triggerEvade(e,t,i){this.lampDir.set(e,0,t),this.lampUntil=i+A2}setFlight(e){this.flight=Number.isFinite(e)?e:0}notifyLanding(e,t=0){if(this.fallen)return;const i=JC(e);i>0&&ko(this.land,S2*i*o2[t]),t===2&&ko(this.wobble,r2)}setAccel(e,t){this.accelW.set(Number.isFinite(e)?e:0,0,Number.isFinite(t)?t:0)}setLandingImpact(e,t){this.impact.tier===2&&e!==2&&!this.fallen&&ko(this.wobble,a2),this.impact.tier=e,this.impact.remaining=Number.isFinite(t)?t:0}setupPoseBones(e){const t=[];e.traverse(r=>t.push(r));const i=r=>g2(t,r),s={spine:[i(/Spine$/),i(/Spine1$/),i(/Spine2$/)].filter(r=>r!==null),head:i(/Head$/),armR:i(/RightArm$/),foreR:i(/RightForeArm$/),handR:i(/RightHand$/),armL:i(/LeftArm$/),foreL:i(/LeftForeArm$/),handL:i(/LeftHand$/),upLegR:i(/RightUpLeg$/),legR:i(/RightLeg$/),footR:i(/RightFoot$/),upLegL:i(/LeftUpLeg$/),legL:i(/LeftLeg$/),footL:i(/LeftFoot$/)};this.poseBones=s,this.poseList=[...s.spine,s.head,s.armR,s.foreR,s.handR,s.armL,s.foreL,s.upLegR,s.legR,s.upLegL,s.legL].filter(r=>r!==null),this.clipQ=this.poseList.map(r=>r.quaternion.clone())}stepPose(e,t){let i=null;this.aiming&&this.hasAimPoint&&(i=this.inner.worldToLocal(this.vA.copy(this.aimPoint)),i.y-=om*C2);let s=null;const r=e<this.lampUntil?this.lampDir:this.dashing?this.dashVel:null;if(r){const c=this.vB.copy(r).applyQuaternion(this.qInnerInv);s={x:c.x,z:c.z}}const a=this.vC.copy(this.accelW).applyQuaternion(this.qInnerInv),o=l2({bank:this.bank,lean:this.lean,aiming:this.aiming,melee:this.aimMelee,look:i,evade:s,flight:this.flight,fallen:this.fallen,accel:{x:a.x,z:a.z},impact:this.impact}),l=this.pose;l.pitch=zi(l.pitch,o.pitch,pm,t),l.roll=zi(l.roll,o.roll,pm,t),l.yaw=zi(l.yaw,o.yaw,$c,t),l.headYaw=zi(l.headYaw,o.headYaw,$c,t),l.headPitch=zi(l.headPitch,o.headPitch,$c,t),l.aimW=zi(l.aimW,o.aimW,mm,t),l.readyW=zi(l.readyW,o.readyW,mm,t),l.evadeW=zi(l.evadeW,o.evadeW,gm,t),l.flightW=zi(l.flightW,o.flightW,gm*.6,t),Vc(this.recoil,_2,x2,t),Vc(this.land,M2,y2,t),Vc(this.wobble,b2,E2,t)}rotateInDoll(e,t){const i=e.parent;i&&(i.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),this.qC.copy(this.qB).invert().multiply(t).multiply(this.qB),e.quaternion.premultiply(this.qC).normalize())}posInDoll(e,t){return this.inner.worldToLocal(e.getWorldPosition(t))}pointBone(e,t,i,s){if(!e||!t||s<.001)return;const r=this.posInDoll(t,this.vC).sub(this.posInDoll(e,this.vD));r.lengthSq()<1e-10||(this.qA.setFromUnitVectors(r.normalize(),this.vB.copy(i).normalize()),this.rotateInDoll(e,this.qA.slerp(vm,1-Math.min(1,s))))}turnBone(e,t,i){!e||Math.abs(i)<1e-4||this.rotateInDoll(e,this.qA.setFromAxisAngle(t,i))}weaponForward(e){var i;const t=(i=this.mounts)==null?void 0:i.hand;return t?(t.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),e.set(0,0,1).applyQuaternion(this.qB)):null}applyPose(e){const t=this.poseBones;if(!t)return;const i=this.pose,s=this.swingArmAt>0?(e-this.swingArmAt)/nm:-1,r=l_(s),a=this.recoil.x,o=Ht.clamp(this.land.x+(this.fallen?0:am(this.impact)),-.05,.75),l=this.fallen?0:Ht.clamp(this.wobble.x,-.35,.45);if(Math.abs(i.pitch)+Math.abs(i.roll)+Math.abs(i.yaw)+Math.abs(i.headYaw)+Math.abs(i.headPitch)+i.aimW+i.readyW+i.evadeW+i.flightW+Math.abs(a)+Math.abs(o)+Math.abs(l)+r<1e-4)return;const u=1-Xc,h=Math.max(1,t.spine.length),d=i.pitch*u-a*.35+o*.3+l*.6,p=i.yaw+sm(s);for(const m of t.spine)this.eA.set(d/h,p/h,i.roll*u/h,"YXZ"),this.rotateInDoll(m,this.qA.setFromEuler(this.eA));t.head&&(this.eA.set(i.headPitch-d*.5,i.headYaw-sm(s)*.6,-i.roll*u*.5,"YXZ"),this.rotateInDoll(t.head,this.qA.setFromEuler(this.eA)));const g=i.evadeW*.8;if(this.pointBone(t.armR,t.foreR,T2,g),this.pointBone(t.armL,t.foreL,w2,g),i.readyW>.001){const m=im(0);this.vA.set(m.x,m.y,m.z),this.pointBone(t.armR,t.foreR,this.vA,i.readyW),this.pointBone(t.foreR,t.handR,this.vA,i.readyW*.6)}if(r>.001){const m=im(s);this.vA.set(m.x,m.y,m.z),this.pointBone(t.armR,t.foreR,this.vA,r),this.pointBone(t.foreR,t.handR,this.vA,r*.8)}let x=null;if(i.aimW>.001&&this.hasAimPoint&&t.armR){const m=this.inner.worldToLocal(this.vD.copy(this.aimPoint)).sub(this.posInDoll(t.armR,this.vC)),v=XC(m);x=this.aimArm.set(v.x,v.y,v.z),this.pointBone(t.armR,t.foreR,x,i.aimW),this.pointBone(t.foreR,t.handR,x,i.aimW);const A=this.weaponForward(this.vB);A&&t.handR&&A.lengthSq()>1e-10&&(this.qA.setFromUnitVectors(A.normalize(),x),this.rotateInDoll(t.handR,this.qA.slerp(vm,1-Math.min(1,i.aimW))))}if(a>1e-4&&t.armR&&t.foreR){const m=x??this.posInDoll(t.foreR,this.vC).sub(this.posInDoll(t.armR,this.vD)).normalize(),v=this.vB.crossVectors(m,Wc);v.lengthSq()<1e-6&&v.copy(R2),v.normalize(),this.turnBone(t.armR,v,a*.6),this.turnBone(t.foreR,v,a*.6)}const f=i.flightW*.8;f>.001&&(this.pointBone(t.upLegR,t.legR,_m,f),this.pointBone(t.legR,t.footR,_m,f*.85),this.pointBone(t.upLegL,t.legL,xm,f),this.pointBone(t.legL,t.footL,xm,f*.85)),Math.abs(o)>1e-4&&(this.turnBone(t.upLegR,Go,-o*.9),this.turnBone(t.upLegL,Go,-o*.9),this.turnBone(t.legR,Go,o*1.8),this.turnBone(t.legL,Go,o*1.8))}triggerSwing(e){this.swingAt=e,this.swingArmAt=e}setFallen(e){this.fallen!==e&&(this.fallen=e,this.applyLocomotion())}setCelebrate(e){this.celebrate!==e&&(this.celebrate=e,e&&(this.celebrateAt=this.lastNow>0?this.lastNow:0),this.applyLocomotion())}get isFallen(){return this.fallen}update(e){const t=this.lastNow<0?0:Math.min(.05,Math.max(0,(e-this.lastNow)/1e3));this.lastNow=e;for(let u=0;u<this.poseList.length;u++)this.poseList[u].quaternion.copy(this.clipQ[u]);this.mixer&&t>0&&this.mixer.update(t);for(let u=0;u<this.poseList.length;u++)this.clipQ[u].copy(this.poseList[u].quaternion);this.swingArmAt>0&&e-this.swingArmAt>=nm&&(this.swingArmAt=-1);const i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12;let s=0,r=0;if(this.swingAt>0){const u=(e-this.swingAt)/260;if(u>=1)this.swingAt=-1;else{const h=Math.sin(u*Math.PI);s=h*.38,r=h*.16}}let a=0;if(this.celebrate&&!this.fallen){const u=(e-this.celebrateAt)/1e3;a=Math.abs(Math.sin(u*7))*.22,this.inner.rotation.y=Math.sin(u*3.5)*.5}else this.inner.rotation.y=0;const o=1-this.fallT,l=Math.max(0,this.land.x+(this.fallen?0:am(this.impact)))*.2,c=this.fallen?0:Ht.clamp(this.wobble.x,-.35,.45)*.4;this.inner.rotation.x=-this.fallT*Math.PI*.48+(r+this.pose.pitch*Xc+c)*o,this.inner.rotation.z=this.pose.roll*Xc*o,this.inner.position.y=-this.fallT*.4+a-l*o,this.inner.position.z=s*o,this.poseBones&&(this.inner.updateWorldMatrix(!0,!1),this.inner.getWorldQuaternion(this.qInnerInv).invert(),this.stepPose(e,t),this.applyPose(e)),this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=.55+Math.sin(e/1e3*3)*.12)}}const h_="pocket-partner-muted";let rn=null,Vi=null,Aa=null,ql=I2();const ym=new Map;function I2(){try{return typeof localStorage<"u"&&localStorage.getItem(h_)==="1"}catch{return!1}}function L2(){if(typeof window>"u")return null;const n=window;return n.AudioContext??n.webkitAudioContext??null}function d_(){try{if(!rn){const n=L2();if(!n)return;rn=new n;const e=rn.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.12,Vi=rn.createGain(),Vi.gain.value=ql?0:.5,Vi.connect(e),e.connect(rn.destination),Aa=rn.createBuffer(1,rn.sampleRate,rn.sampleRate);const t=Aa.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}rn.state==="suspended"&&rn.resume().catch(()=>{})}catch{rn=null,Vi=null,Aa=null}}function P2(n){ql=n;try{typeof localStorage<"u"&&localStorage.setItem(h_,n?"1":"0")}catch{}try{rn&&Vi&&Vi.gain.setTargetAtTime(n?0:.5,rn.currentTime,.02)}catch{}}function f_(){return ql}function D2(n,e){if(ql||!rn||!Vi||!Aa||rn.state!=="running")return null;const t=rn.currentTime*1e3,i=ym.get(n);return i!==void 0&&t-i<e?null:(ym.set(n,t),rn)}function Ft(n,e,t,i,s,r=Vi){const a=n.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t,e+i),a.gain.exponentialRampToValueAtTime(1e-4,e+i+s),a.connect(r),a}function Yn(n,e,t,i){const s=n.createBufferSource();s.buffer=Aa,s.loop=!0,s.connect(i),s.start(e,Math.random()*.8),s.stop(e+t+.02)}function _s(n,e,t,i,s){const r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=i,r.connect(s),r}function li(n,e,t,i,s,r,a){const o=n.createOscillator();return o.type=e,o.frequency.setValueAtTime(s,t),r!==s&&o.frequency.exponentialRampToValueAtTime(Math.max(1,r),t+i),o.connect(a),o.start(t),o.stop(t+i+.02),o}function fi(n,e,t){try{const i=D2(n,e);i&&t(i,i.currentTime+.005)}catch{}}function N2(n=400){fi("charge",60,(e,t)=>{const i=Math.min(1.2,Math.max(.15,n/1e3)),s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.12,t+i*.85),s.gain.exponentialRampToValueAtTime(1e-4,t+i+.05),s.connect(Vi),li(e,"sine",t,i,220,880,s),li(e,"triangle",t,i,223,890,Ft(e,t,.03,i*.8,.1,s));const r=e.createBiquadFilter();r.type="bandpass",r.Q.value=6,r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3200,t+i),r.connect(Ft(e,t,.25,i*.9,.08,s)),Yn(e,t,i,r)})}function p_(){fi("shoot",40,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=8,t.frequency.setValueAtTime(6e3,e),t.frequency.exponentialRampToValueAtTime(300,e+.18),t.connect(Ft(n,e,.32,.004,.2)),li(n,"sawtooth",e,.2,1800,160,t);const i=_s(n,"highpass",2500,.7,Ft(n,e,.12,.002,.07));Yn(n,e,.08,i)})}function U2(){fi("swing",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(700,e),t.frequency.exponentialRampToValueAtTime(2600,e+.08),t.frequency.exponentialRampToValueAtTime(900,e+.2),t.connect(Ft(n,e,.4,.05,.17)),Yn(n,e,.24,t)})}function xd(n=!1){fi("hit",45,(e,t)=>{const i=_s(e,"lowpass",n?2600:3800,.8,Ft(e,t,n?.55:.4,.002,n?.16:.09));Yn(e,t,n?.2:.11,i);const s=_s(e,"bandpass",n?1300:1900,9,Ft(e,t,.18,.002,.12));Yn(e,t,.14,s);const r=Ft(e,t,n?.6:.35,.003,n?.32:.13);li(e,"sine",t,n?.34:.15,n?150:200,n?42:70,r),n&&li(e,"triangle",t,.25,90,35,Ft(e,t,.25,.004,.24))})}function F2(){fi("guard",45,(n,e)=>{for(const[i,s,r]of[[2210,.1,.22],[3370,.07,.16],[5130,.05,.1]])li(n,"sine",e,r,i,i*.985,Ft(n,e,s,.001,r));const t=_s(n,"highpass",3e3,.7,Ft(n,e,.2,.001,.035));Yn(n,e,.05,t)})}function m_(){fi("dash",120,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=1.4,t.frequency.setValueAtTime(500,e),t.frequency.exponentialRampToValueAtTime(1500,e+.14),t.connect(Ft(n,e,.08,.04,.12)),Yn(n,e,.17,t)})}function O2(n=1){if(n===0)return;const e=n===2;fi("land",90,(t,i)=>{const s=Ft(t,i,e?.6:.38,.003,e?.36:.18);li(t,"sine",i,e?.4:.2,e?110:150,e?34:55,s);const r=_s(t,"lowpass",e?700:1e3,.7,Ft(t,i,e?.45:.28,.002,e?.22:.12));if(Yn(t,i,e?.26:.14,r),e){const a=_s(t,"bandpass",820,7,Ft(t,i+.03,.1,.01,.22));Yn(t,i+.03,.24,a)}})}function g_(){fi("whiff",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=3,t.frequency.setValueAtTime(1200,e),t.frequency.exponentialRampToValueAtTime(3200,e+.1),t.connect(Ft(n,e,.2,.03,.09)),Yn(n,e,.13,t)})}function B2(){fi("ko",300,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=6,t.frequency.setValueAtTime(4e3,e),t.frequency.exponentialRampToValueAtTime(200,e+.7),t.connect(Ft(n,e,.22,.01,.7)),li(n,"sawtooth",e,.7,900,60,t),li(n,"sine",e,.6,120,30,Ft(n,e,.7,.003,.6));const i=_s(n,"lowpass",1800,.7,Ft(n,e,.6,.002,.35));Yn(n,e,.4,i)})}function z2(n){fi("result",500,(e,t)=>{const i=n?[523.25,659.25,783.99]:[392,329.63,261.63];i.forEach((s,r)=>{const a=t+r*.14,l=r===i.length-1?.5:.16,c=Ft(e,a,.16,.008,l);li(e,"triangle",a,l,s,s,c),li(e,"sine",a,l,s*2,s*2,Ft(e,a,.04,.008,l*.6))})})}function __(){fi("click",30,(n,e)=>{const t=_s(n,"bandpass",2400,4,Ft(n,e,.15,.001,.025));Yn(n,e,.03,t)})}const k2="modulepreload",H2=function(n,e){return new URL(n,e).href},Sm={},G2=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(t.map(u=>{if(u=H2(u,i),u in Sm)return;Sm[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const f=o[x];if(f.href===u&&(!h||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":k2,h||(g.as="script"),g.crossOrigin="",g.href=u,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((x,f)=>{g.addEventListener("load",x),g.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var Or;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Or||(Or={}));class qc extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}}const V2=n=>{var e,t;return n!=null&&n.androidBridge?"android":!((t=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},W2=n=>{const e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},i=t.Plugins=t.Plugins||{},s=()=>e!==null?e.name:V2(n),r=()=>s()!=="web",a=h=>{const d=c.get(h);return!!(d!=null&&d.platforms.has(s())||o(h))},o=h=>{var d;return(d=t.PluginHeaders)===null||d===void 0?void 0:d.find(p=>p.name===h)},l=h=>n.console.error(h),c=new Map,u=(h,d={})=>{const p=c.get(h);if(p)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),p.proxy;const g=s(),x=o(h);let f;const m=async()=>(!f&&g in d?f=typeof d[g]=="function"?f=await d[g]():f=d[g]:e!==null&&!f&&"web"in d&&(f=typeof d.web=="function"?f=await d.web():f=d.web),f),v=(S,y)=>{var b,C;if(x){const N=x==null?void 0:x.methods.find(O=>y===O.name);if(N)return N.rtype==="promise"?O=>t.nativePromise(h,y.toString(),O):(O,P)=>t.nativeCallback(h,y.toString(),O,P);if(S)return(b=S[y])===null||b===void 0?void 0:b.bind(S)}else{if(S)return(C=S[y])===null||C===void 0?void 0:C.bind(S);throw new qc(`"${h}" plugin is not implemented on ${g}`,Or.Unimplemented)}},A=S=>{let y;const b=(...C)=>{const N=m().then(O=>{const P=v(O,S);if(P){const k=P(...C);return y=k==null?void 0:k.remove,k}else throw new qc(`"${h}.${S}()" is not implemented on ${g}`,Or.Unimplemented)});return S==="addListener"&&(N.remove=async()=>y()),N};return b.toString=()=>`${S.toString()}() { [capacitor code] }`,Object.defineProperty(b,"name",{value:S,writable:!1,configurable:!1}),b},M=A("addListener"),R=A("removeListener"),E=(S,y)=>{const b=M({eventName:S},y),C=async()=>{const O=await b;R({eventName:S,callbackId:O},y)},N=new Promise(O=>b.then(()=>O({remove:C})));return N.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await C()},N},_=new Proxy({},{get(S,y){switch(y){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return x?E:M;case"removeListener":return R;default:return A(y)}}});return i[h]=_,c.set(h,{name:h,proxy:_,platforms:new Set([...Object.keys(d),...x?[g]:[]])}),_};return t.convertFileSrc||(t.convertFileSrc=h=>h),t.getPlatform=s,t.handleError=l,t.isNativePlatform=r,t.isPluginAvailable=a,t.registerPlugin=u,t.Exception=qc,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},X2=n=>n.Capacitor=W2(n),oh=X2(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Kl=oh.registerPlugin;class vd{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,t);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){const s=this.listeners[e];if(!s){if(i){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}s.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:i=>{this.notifyListeners(t,i)}}}unimplemented(e="not implemented"){return new oh.Exception(e,Or.Unimplemented)}unavailable(e="not available"){return new oh.Exception(e,Or.Unavailable)}async removeListener(e,t){const i=this.listeners[e];if(!i)return;const s=i.indexOf(t);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(i=>{this.notifyListeners(e,i)}))}}const bm=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Em=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class $2 extends vd{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Em(s).trim(),r=Em(r).trim(),t[s]=r}),t}async setCookie(e){try{const t=bm(e.key),i=bm(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${s}; path=${r}; ${a};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Kl("CapacitorCookies",{web:()=>new $2});const q2=async n=>new Promise((e,t)=>{const i=new FileReader;i.onload=()=>{const s=i.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>t(s),i.readAsDataURL(n)}),K2=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[e[a]],s),{})},Y2=(n,e=!0)=>n?Object.entries(n).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,Z2=(n,e={})=>{const t=Object.assign({method:n.method||"GET",headers:n.headers},e),s=K2(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(n.data||{}))r.set(a,o);t.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(n.data))r.append(o,n.data[o]);t.body=r;const a=new Headers(t.headers);a.delete("content-type"),t.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t};class J2 extends vd{async request(e){const t=Z2(e,e.webFetchExtra),i=Y2(e.params,e.shouldEncodeUrlParams),s=i?`${e.url}?${i}`:e.url,r=await fetch(s,t),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await q2(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const u={};return r.headers.forEach((h,d)=>{u[d]=h}),{data:l,headers:u,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Kl("CapacitorHttp",{web:()=>new J2});var Am;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Am||(Am={}));var Tm;(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Tm||(Tm={}));class j2 extends vd{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Kl("SystemBars",{web:()=>new j2});var bl;(function(n){n.Heavy="HEAVY",n.Medium="MEDIUM",n.Light="LIGHT"})(bl||(bl={}));var wm;(function(n){n.Success="SUCCESS",n.Warning="WARNING",n.Error="ERROR"})(wm||(wm={}));const Q2=Kl("Haptics",{web:()=>G2(()=>import("./web-CryKGQN9.js"),[],import.meta.url).then(n=>new n.HapticsWeb)}),eI=["projectile","missile","melee","tower-crash","ground-crash","mutual-crash","timeout"],Br=["stationary","preEvading","moving","guarding","rushing"],x_=1/60,v_=3e5,tI=3,nI=2,iI=200,sI=1e4,rI=.05,aI=28.8,oI=48,lI=["light","strong","heavy"];function cI(n,e){const t=new URLSearchParams(n);if(t.get("sim")!=="1")return null;const i=(l,c,u,h)=>{const d=t.get(l);if(d===null||d==="")return c;const p=Number(d);return!Number.isInteger(p)||p<u||p>h?`${l}=${d} は ${u}〜${h} の整数で指定してください`:p},s=i("rank",0,0,e),r=i("seed",1,0,4294967295),a=i("battles",10,1,sI),o=[s,r,a].find(l=>typeof l=="string");return o!==void 0?{ok:!1,error:o}:{ok:!0,params:{rank:s,seed:r,battles:a}}}const Kc=n=>n!==null&&n>=iI;function uI(n){return Kc(n.evadeElapsedMs)||Kc(n.jumpElapsedMs)||Kc(n.dashElapsedMs)?"preEvading":n.guarding?"guarding":n.rushing?"rushing":n.speed<nI?"stationary":"moving"}function hI(n,e){return!e&&n<=tI}function dI(n){if(n.result!=="win"&&n.result!=="lose")return!1;const e=n.result==="win"?"player":"rival";return n.finishCause==="projectile"?n.shotsFired[e]>0&&n.shotsFired[e]<=n.volley[e]:n.finishCause==="missile"?n.missilesFired[e]>0&&n.missilesFired[e]<=n.volley[e]:!1}function fI(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function pI(n,e){const t=Math.hypot(e.x,e.y,e.z);if(t===0)return Math.hypot(n.x,n.y,n.z);const i=e.x/t,s=e.y/t,r=e.z/t,a=n.x*i+n.y*s+n.z*r;return Math.hypot(n.x-a*i,n.y-a*s,n.z-a*r)}function mI(n,e,t){if(n==="timeout")return"timeout";const i=n==="win"?"rival":n==="lose"?"player":t;return(i&&e[i])??"timeout"}function gI(n,e,t){const i=Math.max(e/2,e+Math.max(0,t));return i>0?n/i:1/0}function _I(n,e){return n&&e>rI}function xI(n){return n>=aI&&n<=oI}function vI(n,e,t){xI(e)&&(n.opportunities+=1,t&&(n.choseShoot+=1))}function MI(n,e){if(n!=="draw")return!1;const t=i=>i==="projectile"||i==="missile";return t(e.player)&&t(e.rival)}const Rn=()=>({player:0,rival:0}),Rm=()=>Object.fromEntries(Br.map(n=>[n,{fired:0,hit:0}])),Cm=()=>Object.fromEntries(Br.map(n=>[n,{bursts:0,kills:0}])),Im=n=>Object.fromEntries(Br.map(e=>[e,{...n[e]}])),Lm=n=>Object.fromEntries(Br.map(e=>[e,{...n[e]}]));class yI{constructor(){ee(this,"shotsFired",Rn());ee(this,"projectileHits",Rn());ee(this,"nearMisses",Rn());ee(this,"missilesFired",Rn());ee(this,"missilesHit",Rn());ee(this,"missilesLost",Rn());ee(this,"meleeSwings",Rn());ee(this,"meleeHits",Rn());ee(this,"evadeActions",Rn());ee(this,"shotsByTargetState",{player:Rm(),rival:Rm()});ee(this,"burstsByTargetState",{player:Cm(),rival:Cm()});ee(this,"tumbles",Rn());ee(this,"bursts",[]);ee(this,"lastEvadeAt",{});ee(this,"causes",{});ee(this,"firstDestroyed",null);ee(this,"leadErr",{n:0,sum:0,rushingN:0,rushingSum:0});ee(this,"latSpeed",{melee:{n:0,sum:0},shooting:{n:0,sum:0}});ee(this,"firstShooter",null);ee(this,"firstShotRec",{by:null,distW:null,flightSec:null,targetWeaving:null});ee(this,"rivalBandShoot",{opportunities:0,choseShoot:0});ee(this,"fireControlEngagedFlag",!1);ee(this,"lampsUsed",Rn());ee(this,"landings",{light:0,strong:0,heavy:0});ee(this,"overheats",Rn());ee(this,"feints",Rn());ee(this,"baits",Rn());ee(this,"feintKillFlag",!1)}feint(e){this.feints[e]+=1}bait(e){this.baits[e]+=1}feintKill(){this.feintKillFlag=!0}overheat(e){this.overheats[e]+=1}lampUsed(e){this.lampsUsed[e]+=1}landing(e){this.landings[lI[e]]+=1}get hasFirstShot(){return this.firstShotRec.by!==null}firstShotKinematics(e){this.firstShotRec.by===null&&(this.firstShotRec={by:e.by,distW:e.distW,flightSec:gI(e.distW,e.projectileSpeed,e.targetClosingSpeed),targetWeaving:_I(e.targetRushing,e.targetTiltAngle)})}rivalDecision(e,t){vI(this.rivalBandShoot,e,t)}fireControlEngage(){this.fireControlEngagedFlag=!0}shot(e,t){this.shotsFired[e]+=1,this.shotsByTargetState[e][t].fired+=1,this.firstShooter===null&&(this.firstShooter=e)}shotKinematics(e){if(e.lockVel){const i=fI(e.lockVel,e.targetVel);this.leadErr.n+=1,this.leadErr.sum+=i,e.state==="rushing"&&(this.leadErr.rushingN+=1,this.leadErr.rushingSum+=i)}const t=this.latSpeed[e.targetWeapon];t.n+=1,t.sum+=pI(e.targetVel,e.shotVel)}projectileEnd(e,t,i,s){i?(this.projectileHits[e]+=1,t&&(this.shotsByTargetState[e][t].hit+=1)):hI(s,i)&&(this.nearMisses[e]+=1)}burstStart(e,t){return this.bursts.push({shooter:e,state:t,killed:!1}),this.burstsByTargetState[e][t].bursts+=1,this.bursts.length-1}burstKill(e,t){const i=this.bursts[t];!i||i.shooter!==e||i.killed||(i.killed=!0,this.burstsByTargetState[e][i.state].kills+=1)}tumble(e){this.tumbles[e]+=1}missileFired(e){this.missilesFired[e]+=1,this.firstShooter===null&&(this.firstShooter=e)}missileEnd(e,t){t?this.missilesHit[e]+=1:this.missilesLost[e]+=1}meleeSwing(e){this.meleeSwings[e]+=1}meleeHit(e){this.meleeHits[e]+=1}evade(e,t){this.evadeActions[e]+=1,this.lastEvadeAt[e]=t}msSinceEvade(e,t){const i=this.lastEvadeAt[e];return i===void 0?null:t-i}destroyed(e,t){this.causes[e]||(this.causes[e]=t,this.firstDestroyed===null&&(this.firstDestroyed=e))}finish(e){const t=s=>({...s}),i={rank:e.rank,seed:e.seed,result:e.result,durationSec:e.durationSec,finishCause:mI(e.result,this.causes,this.firstDestroyed),playerWeapon:e.playerWeapon,rivalWeapon:e.rivalWeapon,rivalName:e.rivalName,volley:t(e.volley),shotsFired:t(this.shotsFired),projectileHits:t(this.projectileHits),nearMisses:t(this.nearMisses),missilesFired:t(this.missilesFired),missilesHit:t(this.missilesHit),missilesLost:t(this.missilesLost),meleeSwings:t(this.meleeSwings),meleeHits:t(this.meleeHits),evadeActions:t(this.evadeActions),shotsByTargetState:{player:Im(this.shotsByTargetState.player),rival:Im(this.shotsByTargetState.rival)},burstsByTargetState:{player:Lm(this.burstsByTargetState.player),rival:Lm(this.burstsByTargetState.rival)},tumbles:t(this.tumbles),leadErr:{...this.leadErr},latSpeed:{melee:{...this.latSpeed.melee},shooting:{...this.latSpeed.shooting}},missedBursts:this.bursts.filter(s=>!s.killed).length,firstShooter:this.firstShooter,firstShot:{...this.firstShotRec},rivalWeaponKind:$e[e.rivalWeapon].kind,rivalBandShoot:{...this.rivalBandShoot},doubleKill:MI(e.result,this.causes),fireControlEngaged:this.fireControlEngagedFlag,lampsUsed:t(this.lampsUsed),lampsLeft:e.lampsLeft?t(e.lampsLeft):{player:Math.max(0,nh-this.lampsUsed.player),rival:Math.max(0,nh-this.lampsUsed.rival)},landings:{...this.landings},overheats:t(this.overheats),feints:t(this.feints),baits:t(this.baits),feintKill:this.feintKillFlag};return{...i,oneBurstKill:dI(i)}}}const SI=(n,e)=>({fired:n,hit:e,rate:n>0?e/n:null}),Vo=(n,e)=>({n,sum:e,mean:n>0?e/n:null}),bI=(n,e)=>({bursts:n,kills:e,rate:n>0?e/n:null});function EI(n){if(n.length===0)return null;const e=[...n].sort((i,s)=>i-s),t=Math.floor(e.length/2);return e.length%2===1?e[t]:(e[t-1]+e[t])/2}function AI(n,e){if(n.length===0)return null;const t=[...n].sort((s,r)=>s-r),i=Math.min(t.length,Math.max(1,Math.ceil(e/100*t.length)));return t[i-1]}function TI(n,e){const t=e.length;if(t===0)return null;const i=f=>e.filter(m=>m.result===f).length,s=f=>e.reduce((m,v)=>m+f(v),0),r=Object.fromEntries(eI.map(f=>[f,0]));for(const f of e)r[f.finishCause]+=1;const a=f=>Object.fromEntries(Br.map(m=>{const v=s(M=>f(M).reduce((R,E)=>R+E[m].fired,0)),A=s(M=>f(M).reduce((R,E)=>R+E[m].hit,0));return[m,SI(v,A)]})),o=f=>Object.fromEntries(Br.map(m=>{const v=s(M=>f(M).reduce((R,E)=>R+E[m].bursts,0)),A=s(M=>f(M).reduce((R,E)=>R+E[m].kills,0));return[m,bI(v,A)]})),l=e.filter(f=>f.result!=="timeout").map(f=>f.durationSec),c=i("win"),u=(f,m)=>e.filter(v=>v.firstShot.by===f).map(v=>m(v.firstShot)).filter(v=>v!==null),h=f=>{const m=e.filter(v=>v.rivalWeaponKind===f);return{player:m.filter(v=>v.firstShooter==="player").length,rival:m.filter(v=>v.firstShooter==="rival").length,none:m.filter(v=>v.firstShooter===null).length}},d=s(f=>f.rivalBandShoot.opportunities),p=s(f=>f.rivalBandShoot.choseShoot),g=(f,m)=>({player:s(v=>f(v).player)/m,rival:s(v=>f(v).rival)/m}),x=f=>({retreats:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].retreats)??0}),coolingRoutes:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coolingRoutes)??0}),coverArrivals:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].coverArrivals)??0}),flanks:s(m=>{var v;return((v=m.duelTactics)==null?void 0:v[f].flanks)??0})});return{rank:n,battles:t,wins:c,losses:i("lose"),draws:i("draw"),timeouts:i("timeout"),winRate:c/t,avgDurationSec:s(f=>f.durationSec)/t,finishCauses:r,avgShotsFired:{player:s(f=>f.shotsFired.player)/t,rival:s(f=>f.shotsFired.rival)/t},avgNearMisses:{player:s(f=>f.nearMisses.player)/t,rival:s(f=>f.nearMisses.rival)/t},hitRateByTargetState:{player:a(f=>[f.shotsByTargetState.player]),rival:a(f=>[f.shotsByTargetState.rival]),all:a(f=>[f.shotsByTargetState.player,f.shotsByTargetState.rival])},oneBurstKills:e.filter(f=>f.oneBurstKill).length,duelTactics:{player:x("player"),rival:x("rival")},medianDurationSecDecided:EI(l),p90DurationSecDecided:AI(l,90),burstKillRateByTargetState:{player:o(f=>[f.burstsByTargetState.player]),rival:o(f=>[f.burstsByTargetState.rival]),all:o(f=>[f.burstsByTargetState.player,f.burstsByTargetState.rival])},avgTumbles:{player:s(f=>f.tumbles.player)/t,rival:s(f=>f.tumbles.rival)/t},leadErr:{all:Vo(s(f=>f.leadErr.n),s(f=>f.leadErr.sum)),rushing:Vo(s(f=>f.leadErr.rushingN),s(f=>f.leadErr.rushingSum))},latSpeed:{melee:Vo(s(f=>f.latSpeed.melee.n),s(f=>f.latSpeed.melee.sum)),shooting:Vo(s(f=>f.latSpeed.shooting.n),s(f=>f.latSpeed.shooting.sum))},missedBursts:s(f=>f.missedBursts),avgMissedBursts:s(f=>f.missedBursts)/t,firstShooter:{player:e.filter(f=>f.firstShooter==="player").length,rival:e.filter(f=>f.firstShooter==="rival").length,none:e.filter(f=>f.firstShooter===null).length},firstShotDistW:{player:u("player",f=>f.distW),rival:u("rival",f=>f.distW)},firstShotFlightSec:{player:u("player",f=>f.flightSec),rival:u("rival",f=>f.flightSec)},firstShotTargetWeaving:{player:e.filter(f=>f.firstShot.by==="player"&&f.firstShot.targetWeaving===!0).length,rival:e.filter(f=>f.firstShot.by==="rival"&&f.firstShot.targetWeaving===!0).length},firstShooterByRivalKind:{ranged:h("ranged"),melee:h("melee")},rivalBandShoot:{opportunities:d,choseShoot:p,rate:d>0?p/d:null},doubleKills:e.filter(f=>f.doubleKill).length,fireControlEngagedBattles:e.filter(f=>f.fireControlEngaged).length,lampsUsed:g(f=>f.lampsUsed,1),avgLampsUsed:g(f=>f.lampsUsed,t),lampsLeft:g(f=>f.lampsLeft,1),avgLampsLeft:g(f=>f.lampsLeft,t),overheats:g(f=>f.overheats??{player:0,rival:0},1),avgOverheats:g(f=>f.overheats??{player:0,rival:0},t),battlesWithOverheat:e.filter(f=>{var m,v;return(((m=f.overheats)==null?void 0:m.player)??0)+(((v=f.overheats)==null?void 0:v.rival)??0)>0}).length,landings:{light:s(f=>{var m;return((m=f.landings)==null?void 0:m.light)??0}),strong:s(f=>{var m;return((m=f.landings)==null?void 0:m.strong)??0}),heavy:s(f=>{var m;return((m=f.landings)==null?void 0:m.heavy)??0})},battlesWithStrongLanding:e.filter(f=>{var m,v;return(((m=f.landings)==null?void 0:m.strong)??0)+(((v=f.landings)==null?void 0:v.heavy)??0)>0}).length,feints:g(f=>f.feints??{player:0,rival:0},1),avgFeints:g(f=>f.feints??{player:0,rival:0},t),baits:g(f=>f.baits??{player:0,rival:0},1),avgBaits:g(f=>f.baits??{player:0,rival:0},t),feintKills:e.filter(f=>f.feintKill===!0).length}}function wI(n){return[...new Set(n.map(t=>t.rank))].sort((t,i)=>t-i).map(t=>TI(t,n.filter(i=>i.rank===t)))}class RI{constructor(){ee(this,"group",new Mt);ee(this,"weaponTip",new xt);ee(this,"fallen",!1)}get isFallen(){return this.fallen}setExpression(){}setFlash(){}setBank(){}setLean(){}setThruster(){}triggerSwing(){}setFallen(e){this.fallen=e}setCelebrate(){}setLocomotion(){}update(){}}class CI extends F0{add(...e){return this}remove(...e){return this}}function II(){return{shadowMap:{enabled:!1,type:_a},setPixelRatio(){},setSize(){},render(){}}}const LI=.35,PI=2;function DI(n,e){return e||n<=0}function NI(n){return n.inFlight&&n.targetAlive&&DI(n.targetLamps,n.targetAttacking)}function M_(){return{active:!1,used:0}}function UI(n,e,t,i=PI){const s=e&&t.some(NI);return n.active?s?n:{active:!1,used:n.used}:s&&n.used<i?{active:!0,used:n.used+1}:n}function FI(n){return n.realNow<n.hitstopUntil||n.realNow<n.gambitStopUntil?0:n.realNow<n.koSlowUntil?n.koSlowRate:n.decisiveSlow?LI:1}const Yc=1800,OI=100,BI=600;function zI(n){return n.slowing||n.realNow<n.stoppedUntil||n.realNow-n.lastStopAt<BI?null:n.realNow+OI}function kI(n){return n>=1&&n<=20?String.fromCharCode(9312+n-1):`${n}.`}function HI(n,e){return`${kI(e)} ${TR(n)}`}function GI(n,e,t,i){const s=(o,l,c)=>c<l?(l+c)/2:Math.max(l,Math.min(c,o)),r=s((n.x+1)/2*e,i.x,e-i.x),a=s((1-n.y)/2*t,i.y,t-i.y);return{x:r,y:a,visible:n.z<1}}function VI(n,e,t){return Math.max(0,Math.min(1,(n-e)/Math.max(1,t-e)))}function WI(n){const e=Math.max(0,Math.min(1,n));return{width:.03+.12*e*e,opacity:.18+.72*e}}function XI(n,e,t,i,s){const r=$e[n];return r.kind!=="ranged"?null:n==="missile"?{x:t.x,y:t.y,z:t.z}:kg(e,t,Vg(i,s),r.projectileSpeed)}const lh=cI(location.search,Us.length-1),ut=lh!==null;let Pm=0;function y_(n){if(ut)return;const e=performance.now();if(!(e<Pm)){Pm=e+300;try{Q2.impact({style:n?bl.Heavy:bl.Medium}).catch(()=>{})}catch{}}}const S_="pocket-partner-save-v1",$I=["totalExp","level","training","trainingPool","energy","lastEnergyAt","bond"],b_=10;function sl(n){const e=Zh(null);return{config:e,coins:100,noLevelMigrated:!0,owned:[],wins:0,streak:0,bestStreak:0,lastVisit:n,lastReview:null,battleHistory:[],gambits:Ju(),gambitOff:[],rangeBand:Fg(e.weapon)}}function qI(){const n=Date.now(),e=localStorage.getItem(S_);if(!e)return sl(n);try{const t=JSON.parse(e),i={...sl(n),...t,config:Zh(t.config)};for(const r of $I)delete i[r];let s=t;return t.noLevelMigrated!==!0&&(s=mR(t,i.config.weapon),i.noLevelMigrated=!0),i.lastReview=ET(t.lastReview),i.battleHistory=Array.isArray(t.battleHistory)?t.battleHistory.slice(-b_):[],i.gambits=HT(s.gambits),i.gambitOff=wR(t.gambitOff,i.gambits),i.rangeBand=VT(s.rangeBand,i.config.weapon),i.coins+=nT(n-i.lastVisit).coins,i.lastVisit=n,i}catch{return sl(n)}}const Tt=ut?sl(Date.now()):qI();function E_(){ut||(Tt.lastVisit=Date.now(),localStorage.setItem(S_,JSON.stringify(Tt)))}function An(n){const e=document.getElementById(n);if(!e)throw new Error(`要素 #${n} がありません`);return e}const KI=()=>Fs(Tt.wins),wr=Jh;function rl(n,e){return aA(n.landTier,n.landAt,e)}const YI=600;let pt=null,ue=null,Md=null;const A_=n=>n.destroyed?0:1,St=n=>n.isPlayer?"player":"rival";function Os(n,e,t){n.dashUntil=e+t,n.dashStartAt=e,n.dashFromRush=!1}const Ta=1,ZI=2.4,ch=Math.round((Ta-.62)*wr),pa=n=>n.range+26+ch,fs=Ta/2,Yl=Qu,JI=3,yd=1.6,ki=1.5*1.4*yd,uh=1.6*1.5*yd,Wo=1.4*yd,Zc=2.6,jI=35,Pt=1.35,T_=850,QI=2,Xo=.35,eL=6,Dm=.6,tL=28,nL=new L,iL=.12,sL=.0025,Nm=600,Sd=3.4*ki,ks=n=>Ht.clamp(n*2.1,3.2,6.4)*uh,Ai=n=>$e[n.cfg.weapon].move*n.perf.move,rL=2.5,bd=3,aL=10;let Ve=null,_t=!1,it=0,Ed=!1,Rr=null,Cr=null,mt=0,Zl=0,Um=0,Jl=0;const Jc=900,oL=.3;let wa=M_(),hh=-1/0,El=0;const Ad=1200,dh=Ad+400;let Wi=!1,w_=0,Kn=0,io=0;const lL=150,Al=An("arena"),$r=ut?II():new R1({canvas:Al,antialias:!0});$r.setPixelRatio(Math.min(window.devicePixelRatio,2));$r.setSize(640,360,!1);$r.shadowMap.enabled=!0;$r.shadowMap.type=a0;const R_=8545895,Re=ut?new CI:ZR(R_,Sn+4).scene,Ra=ut?null:JR();Ra&&Re.add(Ra);const al=new Oh(R_,18,125);Re.fog=al;const cL=ut?new Mt:QR(Sn);Re.add(cL);const Lt=new In(44,640/360,.1,900),C_=new L(105,90,140);let Ca=0;const tn=C_.clone(),Fn=new L(0,1.1,0);Lt.position.copy(tn);Lt.lookAt(Fn);let Wa="immersive",Mn=Zg(0);const en={meYaw:0,mePitch:0,foeYaw:0,foePitch:0};let ol=0,$o=di.fovBase,ma=0,ga=0,Mr="",yr=null,Fm=0,Om=0,fh=0;const ca=new L;function jl(n){Mn=LR(Mn,n,mt)}function I_(){if(!Ve)return;const[n,e]=Ve,t=Ea(Si(n.pos),Si(e.pos)),i=Ea(Si(e.pos),Si(n.pos));en.meYaw=t.yaw,en.mePitch=t.pitch,en.foeYaw=i.yaw,en.foePitch=i.pitch,ol=Ri(n,e),ma=0,ga=0}const zr=An("fx-layer"),ph=An("ko-hud"),jc=1800;let xs=0,Ds=null;function uL(n,e){return n.isPlayer?`ルール${e}`:"相手のルール"}function mh(n,e,t){if(ut||mt<xs)return;const i=document.createElement("div");i.className=`react-callout ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=e;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${n.cfg.name}：${t}`;const a=document.createElement("span");a.className="rc-tag",a.textContent=Va[n.cfg.personality].label,r.appendChild(a),i.append(s,r),Td(i)}function Td(n){if(mt<xs)return;xs=mt+jc,n.style.animationDuration=`${jc}ms`,Ds==null||Ds.remove();const e=An("battle-hp").getBoundingClientRect().bottom-zr.getBoundingClientRect().top;n.style.top=`${Math.max(8,e+8)}px`,zr.appendChild(n),Ds=n,window.setTimeout(()=>{n.remove(),Ds===n&&(Ds=null)},jc)}let $s=[],qs=[],Tl=[],wl=[],Rl=[],Xa=[];const hL=new Wh(.075),L_=new an(.12,8,6),Wn=ja(3461207);function yt(n,e,t,i,s,r,a=!1,o=Math.random){for(let l=0;l<t;l++){const c=new Ae(a?L_:hL,new ct({color:e,transparent:!0,opacity:.95}));c.position.copy(n);const u=o()*Math.PI*2,h=o(),d=i*(.35+o()*.75),p=new L(Math.cos(u)*d*Math.sqrt(1-h*h),h*d*(a?.5:1),Math.sin(u)*d*Math.sqrt(1-h*h));Re.add(c),Xa.push({mesh:c,vel:p,born:it,life:s*(.7+o()*.6),gravity:r})}}function Bm(n,e,t,i,s,r){if(Math.hypot(e,t)<1e-6)return;const o=Math.atan2(t,e);for(let l=0;l<i;l++){const c=new Ae(L_,new ct({color:15261394,transparent:!0,opacity:.95}));c.position.set(n.x+(Wn()-.5)*.4,n.y,n.z+(Wn()-.5)*.4);const u=o+(Wn()-.5)*.9,h=s*(.5+Wn()*.7),d=new L(Math.cos(u)*h,.3+Wn()*.7,Math.sin(u)*h);Re.add(c),Xa.push({mesh:c,vel:d,born:it,life:r*(.7+Wn()*.6),gravity:-.5})}}let Cl=[],Il=[],Ll=[];const dL=10,fL=14,pL=2600,gh=new an(1,16,12),mL=new Za(.85,1,48),gL=new zn(.22,.12,.3),zm=new an(.24,12,10);let kr=[];const qn=8,_h=qn*qn;let P_=null;ut||new Ol().load("./fx/explosion-flipbook-8x8.png",n=>{n.colorSpace=zt,n.generateMipmaps=!1,n.minFilter=kt,n.repeat.set(1/qn,1/qn),P_=n});let ll=null;ut||new Ol().load("./fx/thruster-flame-flipbook-8x8.png",n=>{n.colorSpace=zt,n.generateMipmaps=!1,n.minFilter=kt,n.magFilter=kt,n.repeat.set(1/qn,1/qn),ll=n});let wd=null,Hs=null,xh=null;if(!ut){const n=new Ol,e=(t,i)=>{n.load(`./fx/${t}`,s=>{s.colorSpace=zt,s.generateMipmaps=!1,s.minFilter=kt,s.repeat.set(1/qn,1/qn),i(s)})};e("muzzle-flash-flipbook-8x8.png",t=>{wd=t}),e("impact-sparks-flipbook-8x8.png",t=>{Hs=t}),e("smoke-flipbook-8x8.png",t=>{xh=t})}function Ql(n,e){n.offset.x=e%qn/qn,n.offset.y=1-(Math.floor(e/qn)+1)/qn}function vh(n){Re.remove(n.sprite),n.sprite.material.dispose(),n.tex.dispose()}const _L=ja(65);function vs(n,e,t,i,s,r,a,o){if(!n)return!1;const{blending:l=En,opacity:c=1,riseSpeed:u=0}=o??{},h=n.clone();h.needsUpdate=!0,Ql(h,0);const d=new Bh(new Ul({map:h,color:r,rotation:a??_L()*Math.PI*2,transparent:!0,blending:l,opacity:c,depthWrite:!1}));return d.position.copy(e),d.scale.setScalar(i),Re.add(d),kr.push({sprite:d,tex:h,born:it,life:t,from:i,to:s,opacity:c,riseSpeed:u}),!0}function cl(n,e,t,i,s){n.scale.setScalar(t),Re.add(n),Cl.push({mesh:n,born:it,life:e,from:t,to:i,opacity:s})}function xL(n){n.brokenUp=!0,n.doll.group.visible=!1,n.flameRig.visible=!1,n.boostGlow.visible=!1,n.guardMesh&&(n.guardMesh.visible=!1),n.teamRing.visible=!1;for(const o of n.lampOrbs)o.visible=!1;Ms(n);const e=n.pos.clone();e.y+=1.2;const t={transparent:!0,blending:En,depthWrite:!1};if(!vs(P_,e,1400,5,8.5,16777215,0)){const o=new Ae(gh,new ct({color:16774358,opacity:1,...t}));o.position.copy(e),cl(o,380,.4,3.2,1);const l=new Ae(gh,new ct({color:16742954,opacity:.85,...t}));l.position.copy(e),cl(l,700,.8,4.6,.85)}const i=new Ae(mL,new ct({color:16769712,opacity:.9,side:yn,...t}));i.position.copy(e),i.lookAt(tn),cl(i,650,.5,9,.9);const s=new Me(n.cfg.outfitColor);for(let o=0;o<dL;o++){const l=o%4===3?new Me(10134445):s.clone().multiplyScalar(.55+Math.random()*.6),c=new Ae(gL,new ct({color:l,transparent:!0,opacity:1}));c.position.copy(e),c.scale.set(.6+Math.random()*1.2,.6+Math.random()*1,.6+Math.random()*1.2);const u=Math.random()*Math.PI*2,h=4+Math.random()*6,d=new L(Math.cos(u)*h+n.vx*.3,2+Math.random()*6+n.vy*.3,Math.sin(u)*h+n.vz*.3),p=new L((Math.random()-.5)*18,(Math.random()-.5)*18,(Math.random()-.5)*18);Re.add(c),Il.push({mesh:c,vel:d,spin:p,born:it,life:pL*(.8+Math.random()*.4)})}yt(e,16765562,22,7,650,6),yt(e,5918792,10,2.5,1100,-1.2,!0);const r=new Ae(zm,new ct({color:16747066})),a=new Ae(zm,new ct({color:16756832,opacity:.5,...t}));a.scale.setScalar(2.2),r.add(a),r.position.copy(e),Re.add(r),Ll.push({mesh:r,f:n,nextSparkAt:it,landed:!1}),Kn=Math.max(Kn,.32),io=mt,xd(!0)}function Hi(n,e){let t=0;for(const i of n)e(i)&&(n[t++]=i);n.length=t}function vL(n,e){Hi(kr,t=>{const i=n-t.born,s=i/t.life;if(s>=1)return t.reusable?Re.remove(t.sprite):vh(t),!1;Ql(t.tex,Math.min(_h-1,Math.floor(s*_h)));const r=1-(1-s)*(1-s);return t.sprite.scale.setScalar(t.from+(t.to-t.from)*r),t.sprite.material.opacity=t.opacity*(s<.8?1:(1-s)/.2),t.sprite.position.y+=t.riseSpeed*Math.min(e,i/1e3),!0}),Hi(Cl,t=>{const i=(n-t.born)/t.life;if(i>=1)return Re.remove(t.mesh),t.mesh.material.dispose(),!1;const s=1-(1-i)*(1-i);return t.mesh.scale.setScalar(t.from+(t.to-t.from)*s),t.mesh.material.opacity=t.opacity*(1-i),!0}),Hi(Il,t=>{const i=n-t.born;return i>=t.life?(Re.remove(t.mesh),t.mesh.material.dispose(),!1):(t.mesh.position.y<=.06||(t.vel.y-=fL*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<=.06&&(t.mesh.position.y=.06)),t.mesh.material.opacity=Math.min(1,(t.life-i)/500),!0)});for(const t of Ll){if(t.mesh.position.set(t.f.pos.x,t.f.pos.y+.3,t.f.pos.z),!t.landed&&t.f.altitude<=0){t.landed=!0;const s=t.mesh.position.clone();yt(s,16751164,14,3.2,520,6),yt(s,5918792,8,1.6,1200,-.8,!0)}n>=t.nextSparkAt&&(t.nextSparkAt=n+(t.landed?220:45),yt(t.mesh.position,16752704,t.landed?1:2,.8,420,-1.5),t.landed||yt(t.mesh.position,4867136,1,.4,700,-1,!0));const i=.85+Math.sin(n*.05)*.15;t.mesh.scale.setScalar((t.landed?.75:1)*i)}}const qi=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z),Ri=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.altitude-e.altitude,n.pos.z-e.pos.z),ML=(n,e)=>Ri(n,e)*wr,$a=(n,e,t)=>YA(qi(n,e)*wr,t,n.altitude,e.altitude);function ps(n,e,t=new L){return t.set(e.pos.x-n.pos.x,0,e.pos.z-n.pos.z),t.lengthSq()<1e-4?t.set(1,0,0):t.normalize()}function ot(n,e){var s;if(ut)return;const t=document.createElement("li");t.innerHTML=n,e&&(t.className=e);const i=An("battle-log");for(i.prepend(t);i.children.length>40;)(s=i.lastChild)==null||s.remove()}const D_=n=>n.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function ec(){if(!ut){if(!Ve){An("battle-hp").innerHTML="";return}An("battle-hp").innerHTML=Ve.map(n=>`<div>${n.isPlayer?"あなた":"ライバル"}: ${D_(n.cfg.name)} <b class="${n.destroyed?"down":"alive"}">${n.destroyed?"撃破":"健在"}</b> <span class="lamps" aria-label="灯 残り${n.lamp.lamps}">灯 ${"●".repeat(n.lamp.lamps)}${"○".repeat(Wl-n.lamp.lamps)}</span> <span class="heat" data-side="${St(n)}" role="img"><span class="heat-label">熱</span><span class="heat-bar"><i></i></span><span class="heat-val"></span></span></div>`).join("");for(const n of Ve){const e=document.querySelector(`#battle-hp .heat[data-side="${St(n)}"]`);e&&rx(e,n)}}}function hs(n,e,t){const i=Math.max(.7,t*.3),s=new Ae(new zn(.55,1.6,i),new ct({color:16777215,transparent:!0,opacity:.32}));s.position.copy(n.pos).addScaledVector(e,-i*.45),s.position.y+=1.15,s.rotation.y=Math.atan2(e.x,e.z),Re.add(s),wl.push({mesh:s,until:it+230,fadeMs:230})}function qa(n,e){n.destroyed||(n.destroyed=!0,ue==null||ue.destroyed(St(n),e),n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),xd(!0),y_(!0),mt>=Um&&(Zl=mt+90,Um=mt+450),Kn=Math.max(Kn,.32),io=mt,ec())}function Zi(n,e){return n.brokenUp||e<n.tumbleUntil||n.overheated}function Rd(n,e,t,i){if(!_t||e.destroyed)return!1;const s=e.pos.clone();s.y=e.altitude+Pt;const r=ps(n,e),a=2.8*QI;e.vx+=r.x*a,e.vz+=r.z*a,e.vy=Math.max(e.vy,2.4),yt(s,6285567,12,2.6,480,6),yt(s,16757575,8,1.7,380,5);const o=fT(n.lastFeintCutAt,it);if(o&&(ue==null||ue.feintKill()),pt){const l=e.lastDecision;pt.hits.push({tMs:Math.round(it),attacker:St(n),missedReaction:!!l&&l.trigger!==null&&!l.reacted&&it-l.atMs<=YI,...o?{feintKill:!0}:{}})}return t(`${e.cfg.name} に命中 → <span class="dmg">撃破</span>`),qa(e,i),!0}function N_(n,e){n.nextActAt=Math.max(n.nextActAt,e)+pp(n.cfg.weapon)+Cp(n.cfg.weapon,n.volley),n.attackReadyAt=n.nextActAt,n.lampBusyUntil=e+pp(n.cfg.weapon)+Cp(n.cfg.weapon,n.volley)}const yL=new an(.085,12,10),km=1.25,U_=1.75,SL=.0016;function Cd(n,e){return MR(n.pendingAttack!==null,n.lampBusyUntil,e)}function bL(n,e){n.destroyed||!SR(n.lamp,Cd(n,e),e)||(ec(),yt(new L(n.pos.x,n.altitude+U_,n.pos.z),16771496,5,1,380,-.4))}function F_(n,e,t,i,s){var u,h;const r=it;if(!yR(n.lamp,Cd(n,r),r))return!1;const a=bR({center:Ks(n),shotFrom:t,shotVel:i,vel:{x:n.vx,z:n.vz},altitude:n.altitude,bodyR:fs}),o=new L(n.pos.x,n.altitude+Pt,n.pos.z),l=Math.hypot(a.x-n.pos.x,a.z-n.pos.z);n.pos.x=a.x,n.pos.z=a.z,[n.vx,n.vz]=Gg(n.vx,n.vz,a.dirX,a.dirZ,xR);const c=Ks(n);for(const d of $s)d.target===n&&(d.tgtPrev=c);return ue==null||ue.lampUsed(St(n)),yt(o,16771496,10,2.2,420,2),hs(n,new L(a.dirX,0,a.dirZ),l/.3),(h=(u=n.doll).triggerEvade)==null||h.call(u,a.dirX,a.dirZ,r),m_(),ot(`🏮 ${n.cfg.name} は灯を払って ${e.cfg.name} の${s}をかわした（灯 残り${n.lamp.lamps}）`,"lamp"),ec(),yh(n,"lamp",r),!0}function O_(n,e,t){n.doll.triggerSwing(t);const i=ps(n,e),s=n.pos.clone().addScaledVector(i,.72);s.y+=1.35;const r=new Ae(new ni(.82,.05,6,16,Math.PI*.95),new ct({color:10482175,transparent:!0,opacity:.95}));r.position.copy(s),r.rotation.y=n.facing,r.rotation.z=-.7,Re.add(r),Tl.push({mesh:r,until:t+210,fadeMs:210})}function Mh(n,e,t,i,s,r=null){var d;const a=$e[n.cfg.weapon];N_(n,t),((d=n.engage)==null?void 0:d.kind)==="shoot"&&(n.engage=null);const o=s?"空中から":"",l=a.kind==="melee"?`${o}${a.label}の一撃`:`${o}${a.label}の射撃`,c=e.guarding&&!Zi(e,t),u=p=>ot(`${n.cfg.name} の${l} → ${p} ${i}`),h=ue&&a.kind==="ranged"?ue.burstStart(St(n),ux(e,t)):void 0;n.cfg.weapon==="missile"?CL(n,e,i,h):a.kind==="ranged"?(k_(n,e,0,c,i,s,r,h),n.burst=n.volley>1?{foe:e,next:1,nextAt:t+a.volleyIntervalMs,guard:c,reasonHtml:i,airborne:s,lockVel:r,simBurst:h}:null):(U2(),O_(n,e,t),ue==null||ue.meleeSwing(St(n)),Rd(n,e,u,"melee")&&(ue==null||ue.meleeHit(St(n)))),e.guarding=!1,e.evading=!1}function B_(n){const e=new zn(n,n,Zc).translate(0,0,-Zc/2),{position:t,uv:i}=e.attributes;for(let s=0;s<i.count;s++)i.setXY(s,Ht.clamp(1+t.getZ(s)/Zc,0,1),.5);return e}function z_(n){const e=document.createElement("canvas");e.width=64,e.height=n?64:1;const t=e.getContext("2d");if(!t)return null;const i=n?t.createRadialGradient(32,32,0,32,32,31):t.createLinearGradient(.5,0,63.5,0);return i.addColorStop(0,n?"#fff":"rgba(255,255,255,0)"),i.addColorStop(1,n?"rgba(255,255,255,0)":"#fff"),t.fillStyle=i,t.fillRect(0,0,e.width,e.height),new $0(e)}const EL=B_(.06),AL=B_(.18),Hm=ut?null:z_(!1),Gm=ut?null:z_(!0),TL=new an(.1,10,8),wL=new ds(.07,.1,.55,8).rotateX(Math.PI/2),Ks=n=>({x:n.pos.x,y:n.altitude+Pt,z:n.pos.z});function k_(n,e,t,i,s,r,a,o){var S,y;const l=$e[n.cfg.weapon];p_(),n.isPlayer&&jl("playerFire"),(y=(S=n.doll).notifyFire)==null||y.call(S,n.volley>1?.6:1);const c=new L;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(c):c.set(n.pos.x,n.altitude+Pt,n.pos.z);const u=Ks(e),h=Vg(a,{x:e.vx,y:e.vy,z:e.vz}),d=kg(c,u,h,l.projectileSpeed),p=l.aim+n.perf.aim-ew(t,n.skill),g=Rw(c,d,l.projectileSpeed,Aw(p),Math.random),x=n.isPlayer?10482175:16761466;vs(wd,c,150,.55,.95,x);const f=new Me(x).lerp(new Me(16777215),.6),m=new Ae(TL,new ct({color:f}));m.position.copy(c),Re.add(m);const v=new Ae(EL,new ct({color:f,map:Hm,transparent:!0,opacity:.95,blending:En,depthWrite:!1}));v.position.copy(c),v.lookAt(c.x+g.x,c.y+g.y,c.z+g.z),Re.add(v);let A,M;ut||(A=new Ae(AL,new ct({color:x,map:Hm,transparent:!0,opacity:.32,blending:En,depthWrite:!1})),A.position.copy(v.position),A.quaternion.copy(v.quaternion),Re.add(A),Gm&&(M=new Bh(new Ul({color:x,map:Gm,transparent:!0,blending:En,depthWrite:!1})),M.position.copy(c),M.scale.setScalar(.55),Re.add(M)));const R=n.volley>1?`（${t+1}/${n.volley}発目）`:"",E=`${r?"空中から":""}${l.label}の射撃${R}`,_=ue?ux(e,it):void 0;ue&&_&&(hx(n,e,it),ue.shot(St(n),_),ue.shotKinematics({lockVel:a,targetVel:{x:e.vx,y:e.vy,z:e.vz},shotVel:g,state:_,targetWeapon:$e[e.cfg.weapon].kind==="melee"?"melee":"shooting"})),$s.push({mesh:m,trail:v,glow:A,head:M,vel:g,traveled:0,owner:n,target:e,tgtPrev:u,guard:i,nearest:1/0,resolved:!1,label:E,reasonHtml:s,simState:_,simBurst:o})}function RL(n,e){const t=n.burst;if(!t)return;if(!_t||n.destroyed||Zi(n,e)){n.burst=null;return}const i=$e[n.cfg.weapon].volleyIntervalMs;for(;n.burst&&e>=t.nextAt;)k_(n,t.foe,t.next,t.guard,t.reasonHtml,t.airborne,t.lockVel,t.simBurst),t.next+=1,t.nextAt+=i,t.next>=n.volley&&(n.burst=null)}function CL(n,e,t,i){var a,o;p_(),(o=(a=n.doll).notifyFire)==null||o.call(a,1.3);const s=new L;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(s):s.set(n.pos.x,n.altitude+Pt,n.pos.z);const r={x:e.pos.x,y:e.altitude+Pt,z:e.pos.z};vs(wd,s,260,1.1,1.9,n.isPlayer?3531007:16751164),hx(n,e,it);for(const l of cw(n.volley)){const c=new Ae(wL,new ct({color:n.isPlayer?14678271:16769216}));c.position.copy(s),Re.add(c),ue==null||ue.missileFired(St(n)),qs.push({mesh:c,state:uw({x:s.x,y:s.y,z:s.z},r,l.yaw,l.pitch),owner:n,target:e,nextSmokeAt:it,lostLogged:!1,reasonHtml:t,simBurst:i})}ot(`🚀 ${n.cfg.name} はミサイル${n.volley}発を一斉発射！ ${t}`),jl(n.isPlayer?"playerFire":"foeSalvo")}function IL(n){vs(Hs,n,400,1.2,2.4,16757575)||cl(new Ae(gh,new ct({color:16757575,transparent:!0,opacity:.9,blending:En,depthWrite:!1})),260,.3,1.8,.9),yt(n,16757575,8,3.2,360,6),yt(n,10133158,4,1.2,600,-.8,!0)}function LL(n,e){Hi(qs,t=>{const i=t.target,s={x:i.pos.x,y:i.altitude+Pt,z:i.pos.z},r=t.state.pos;t.state=fw(t.state,s,e);const a=t.state.pos;!t.state.locked&&!t.lostLogged&&(t.lostLogged=!0,_t&&!i.destroyed&&ot(`${i.cfg.name} はミサイルを振り切った`));let o=Lp(r,a,s,t.state.ageMs);if(o==="hit"&&_t&&!i.destroyed&&F_(i,t.owner,r,t.state.vel,"ミサイル")&&(o=Lp(r,a,Ks(i),t.state.ageMs)),o){const l=new L(a.x,Math.max(.2,a.y),a.z);return Re.remove(t.mesh),t.mesh.material.dispose(),IL(l),o==="hit"?Rd(t.owner,i,u=>ot(`${t.owner.cfg.name} のミサイル → ${u} ${t.reasonHtml}`),"missile")&&(ue==null||ue.missileEnd(St(t.owner),!0),t.simBurst!==void 0&&(ue==null||ue.burstKill(St(t.owner),t.simBurst))):(ue==null||ue.missileEnd(St(t.owner),!1),o==="tower"&&_t&&ot(`${t.owner.cfg.name} のミサイルは塔に当たって爆発した`)),!1}return t.mesh.position.set(a.x,a.y,a.z),t.mesh.lookAt(a.x+t.state.vel.x,a.y+t.state.vel.y,a.z+t.state.vel.z),n>=t.nextSmokeAt&&(t.nextSmokeAt=n+jI,yt(new L(a.x,a.y,a.z),12106948,1,.25,650,-.6,!0)),!0})}function Sr(){!ut&&Wn()<.55&&m_()}function PL(n,e,t){const i=$e[e.cfg.weapon].kind,s=qs.some(a=>a.owner===e&&a.target===n&&a.state.locked),r=e.pendingAttack!==null&&e.windupUntil>t||s;return{hpRatio:A_(e),weaponKind:i,windingUp:r,windupKind:r?i:null,dashingToward:e.dashUntil>t&&e.rushUntil<=t&&e.vel.dot(ps(e,n))>1,airborne:Ga(e.altitude),guarding:e.guarding,tumbling:Zi(e,t),overheated:e.overheated}}const DL=750,NL=2400,Vm=.85;function H_(n,e,t){return oi(e.pos.x,e.altitude+Pt,e.pos.z,n.pos.x,t+Pt,n.pos.z,0)}function G_(n,e,t){const i=t===0?H_(n,e,t):null;return i&&Math.hypot(n.vx,n.vz)<=2?{point:{x:n.pos.x,z:n.pos.z},via:null,tower:i}:$R(n.pos,{x:e.pos.x,y:e.altitude+Pt,z:e.pos.z},t+Pt,fs)}function UL(n,e,t){const i=e.pendingAttack;if(!i||t>=e.windupUntil||$e[e.cfg.weapon].kind!=="ranged"||i.start===n.seenWindupAt||(n.seenWindupAt=i.start,n.duelCover||n.engage&&t<n.engage.until||t<n.explicitActionUntil))return null;const s=n.heatCooling?0:n.altitude,r=G_(n,e,s),a=Fs(Tt.wins).index;return r&&Math.random()<XR(n.cfg.personality,a)?r:null}function V_(n,e,t,i,s,r){n.lastDecision={trigger:s,reacted:s!==null,atMs:t},pt==null||pt.decisions.push({tMs:Math.round(t),actor:St(n),action:i,trigger:s,reacted:s!==null,reactionLine:r}),!n.isPlayer&&$e[n.cfg.weapon].kind==="ranged"&&(ue==null||ue.rivalDecision(Ri(n,e),!1))}function FL(n,e,t,i,s,r){n.duelCover={route:t,cooling:i,holdAltitude:n.altitude,arriveBy:r+NL,waitUntil:null},n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.jumpUntil=0,n.jumpAttackPending=!1,s&&n.duelTactics.retreats++,i&&n.duelTactics.coolingRoutes++;const a=s?"射撃の構え":"飛行熱が上昇",o=i?"遮蔽へ移動し冷却":"遮蔽へ退避";V_(n,e,r,"cover",s?"windup_ranged":null,o),ot(`${n.cfg.name}：${a} → ${o}`,"reaction"),mh(n,s?`${e.cfg.name}：${a}`:a,o)}function OL(n,e,t){const i=n.duelCover;if(!i)return;const{route:s}=i;s.via&&Math.hypot(s.via.x-n.pos.x,s.via.z-n.pos.z)<=Vm&&(i.route={...s,via:null});const r=i.route.via??s.point,a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=!i.route.via&&l<=Vm&&H_(n,e,n.altitude)!==null,u=Math.hypot(n.vx,n.vz)<=2;if(i.waitUntil===null&&c&&u&&(i.waitUntil=t+DL,n.duelTactics.coverArrivals++),i.waitUntil===null?t>=i.arriveBy:t>=i.waitUntil&&(!i.cooling||!n.heatCooling||!c)){n.duelCover=null;return}if(i.waitUntil!==null||l<1e-6){n.vel.set(0,0,0);return}const h=us(n.altitude),d=Math.sqrt(2*nl(n.altitude)*l)*.8,p=Math.min(ks(l)*Ai(n),d/h,l*bd/h);n.vel.set(a/l*p,0,o/l*p)}function Wm(n,e,t,i){var $;const s=$e[n.cfg.weapon],r=t>=n.nextActAt&&n.pendingAttack===null;n.nextActAt=Math.max(n.nextActAt,t+O1(n.cfg.weapon));const a=ML(n,e),o=PL(n,e,t),l=A_(n),c=r?zT(n.gambits,{snap:o,distance:Ri(n,e),selfPos:{x:n.pos.x,z:n.pos.z},foePos:{x:e.pos.x,z:e.pos.z},selfAlt:n.altitude+Pt,foeAlt:e.altitude+Pt},n.gambitLastFired,t):null,u=c?n.gambitNo[c.rule.id]??n.gambits.indexOf(c.rule)+1:0;n.fireIntent=!c||c.action==="shoot",c&&(n.explicitActionUntil=n.nextActAt,n.duelCover=null,n.duelFlanking=!1,n.gambitLastFired[c.rule.id]=t,FP(n,c.rule,u));const h=c?Dg(c.rule):null;if(n.engage&&t>=n.engage.until&&(n.engage=null),c&&n.engage&&n.engage.kind!=="shoot"&&(n.engage=null),c&&c.action==="shoot"&&h!==null&&(n.engage={kind:"shoot",range:h,until:t+Fc}),!c&&!n.engage){if(n.duelCover)return;const V=n.heatCooling?i??G_(n,e,0):null,j=i??V;if(j){FL(n,e,j,V!==null,i!==null,t);return}const xe=e.guarding&&Ri(n,e)<=no(n.cfg.weapon,n.fireBand,null)?qR(n.pos,e.pos,e.facing,n.strafeDir):0;if(xe){n.duelFlanking||(n.duelTactics.flanks++,V_(n,e,t,"strafe","foe_guard","側面へ回り込む"),ot(`${n.cfg.name} はガードの側面へ回り込む`,"reaction"),mh(n,`${e.cfg.name}：ガード`,"側面へ回り込む")),n.duelFlanking=!0,n.strafeDir=xe,n.guarding=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.manHold=th(n.cfg.weapon,n.rangeBand,null).hold;return}}const d=!c&&n.duelFlanking&&e.guarding;n.duelFlanking=!1;const p=(($=n.engage)==null?void 0:$.kind)==="shoot"?n.engage.range:null,g=ST({distance:a,selfHpRatio:l,weapon:n.cfg.weapon,personality:n.cfg.personality,foe:o,rangeBand:n.rangeBand,engageRange:p,skillScale:n.skill},Math.random(),Math.random(),c?{gambit:c}:void 0),x=a/wr,f=jT(g,{weapon:n.cfg.weapon,distWorld:x,band:n.fireBand,engageRange:p}),m=t<n.rushUntil;n.rushUntil=0;const v=KT(n.cfg.weapon,{inEnvelope:qT(n.cfg.weapon,x,n.fireBand,p),losClear:oi(n.pos.x,n.altitude+Pt,n.pos.z,e.pos.x,e.altitude+Pt,e.pos.z,Yl)===null,cooldownReady:r}),A=ZT(f.decision,{weapon:n.cfg.weapon,fireReady:v,nowMs:t,counterUntil:n.counterUntil});n.counterUntil=A.counterUntil;const M=d&&(v||s.kind==="melee"&&$a(n,e,pa(s))),R=M?void 0:A.moveAlong,E=M?{action:"shoot",reacted:!1,trigger:null,reason:"ガードの側面を取った",reasonParts:{}}:A.decision;ue&&!n.isPlayer&&s.kind==="ranged"&&ue.rivalDecision(x,E.action==="shoot"),(E.action==="evade"||R==="evade")&&(ue==null||ue.evade(St(n),t));const{action:_,reason:S}=E;_==="evade"||R==="evade"?yh(n,"evade",t):_==="guard"&&yh(n,"guard",t),_!=="guard"&&(n.guarding=!1),(_==="guard"||E.gambitLabel!==void 0&&_!=="evade"&&_!=="shoot")&&(n.evadeWin=null),n.lastDecision={trigger:E.trigger,reacted:E.reacted,atMs:t},pt==null||pt.decisions.push({tMs:Math.round(t),actor:St(n),trigger:E.trigger,reacted:E.reacted,action:_,...E.reasonParts.reaction?{reactionLine:E.reasonParts.reaction}:{},...E.gambitLabel?{gambitLabel:E.gambitLabel}:{}});const y=`<span class="reason">― ${S}</span>`,b=ps(n,e),C=c&&(_==="strafe"||_==="evade")?c.rule.side:void 0;C&&(n.strafeDir=C==="right"?1:-1,n.manFlipAt=t+pd(Math.random()));const N=()=>new L(-b.z,0,b.x).multiplyScalar(n.strafeDir),O=E.gambitLabel??null,P=!O&&E.reacted?E.trigger:null;P&&E.reasonParts.reaction&&mh(n,`⚔ ${e.cfg.name}：${vp[P]}`,E.reasonParts.reaction);const k=V=>O?ot(`<span class="trig">⚙ ${uL(n,u)}「${D_(O)}」発動 →</span> ${V}`,"gambit"):P?ot(`<span class="trig">${e.cfg.name}：${vp[P]} →</span> ${V}`,"reaction"):ot(V),X=qi(n,e);_!=="guard"&&_!=="shoot"&&(n.retreatUntil=0);const B=Ai(n),te=th(n.cfg.weapon,n.rangeBand,p);if(n.manHold=te.hold,_==="approach"&&f.rush)n.rushUntil=n.nextActAt+150,n.dashUntil=n.rushUntil,n.dashFromRush=!0,n.dashStop=vr(n.cfg.weapon,n.rangeBand,p,X),n.manHold=n.dashStop,n.vel.copy(b).multiplyScalar(qu()*B),m||(hs(n,b,qu()*B),Sr(),k(`${n.cfg.name} はブーストで一気に詰める ${y}`));else if(_==="approach"){const V=ks(X)*B;n.vel.copy(b).multiplyScalar(V),Os(n,t,260),n.dashStop=h??vr(n.cfg.weapon,n.rangeBand,p,X),n.manHold=n.dashStop,hs(n,b,V),Sr(),k(`${n.cfg.name} はダッシュで近づいた ${y}`)}else if(_==="strafe"){!C&&Math.random()<.3&&(n.strafeDir=n.strafeDir*-1);const V=h===null?.8:Ht.clamp((X-h)*1.6,-3.1,3.1);n.vel.copy(N().multiplyScalar(3.1*Wo*B).addScaledVector(b,V*Wo*B)),Os(n,t,200),n.dashStop=h??vr(n.cfg.weapon,n.rangeBand,p),h!==null&&(n.manHold=h),Sr(),k(`${n.cfg.name} は横に回り込んだ ${y}`)}else if(_==="jump"){if(n.jumpUntil=t+T_,n.vel.addScaledVector(b,(s.kind==="melee"?3.1:1.1)*uh*B),n.jumpAttackPending=!0,Os(n,t,200),n.dashStop=vr(n.cfg.weapon,n.rangeBand,p),n.altitude<.3){const V=n.pos.clone();V.y=.12,yt(V,15261394,6,1.2,380,-.6,!0)}k(`${n.cfg.name} は高く跳んだ！ ${y}`)}else if(_==="retreat")n.manHold=h??te.far,h!==null&&X>=h?n.vel.copy(N().multiplyScalar(.9*ki*B)):(n.vel.copy(b).multiplyScalar(-3.4*ki*B).addScaledVector(N(),.9*ki*B),h!==null&&(n.retreatTo=h,n.retreatUntil=t+Nm)),k(`${n.cfg.name} は後方へステップした ${y}`);else if(_==="cover"){const V=h??ZA,j=jA(n.pos,e.pos,V);j?(n.engage={kind:"cover",range:V,until:t+Fc,point:j},$m(n,j,t,0),k(`${n.cfg.name} は壁陰に隠れた ${y}`)):(n.vel.copy(b).multiplyScalar(-3.4*ki*B).addScaledVector(N(),.9*ki*B),k(`${n.cfg.name} は隠れる壁が無く、後方へステップした ${y}`))}else if(_==="corner"){const V=ld(n.rangeBand,n.cfg.weapon),j=h??(V.min+V.max)/2;n.engage={kind:"corner",range:j,until:t+Fc},$m(n,Sg(e.pos,j),t,j),k(`${n.cfg.name} は${e.cfg.name}を壁際に追い込む ${y}`)}else if(_==="evade")Xm(n,b,t,C),Math.random()<.5&&(n.vy=Math.max(n.vy,1.9)),n.evading=!0,k(`${n.cfg.name} は横っ跳びで射線を外す ${y}`);else if(_==="guard")n.facing=Math.atan2(b.x,b.z),n.guarding=!0,k(`${n.cfg.name} は防御態勢 ${y}`);else{const V=p!==null?Vl(n.cfg.weapon,p):null,j=V!==null?to(n.cfg.weapon,n.fireBand,p):null;if(V!==null&&(n.manHold=V),s.kind==="melee"&&!$a(n,e,pa(s))){n.retreatUntil=0;const xe=ks(X)*B;n.vel.copy(b).multiplyScalar(xe).addScaledVector(N(),.7*uh*B),Os(n,t,260),n.dashStop=V!==null?Math.min(V,Fr("melee")):Fr("melee");const Ue=gT(pa(s)/wr,$e[e.cfg.weapon].kind==="melee"?pa($e[e.cfg.weapon])/wr:null);X>Ue&&Math.random()<n.feintRate&&(n.dashStop=Ue,n.manHold=Ue,n.feint={kind:"melee",start:t,cutAt:t+xp,cut:!1,baited:null,recIdx:-1},n.nextActAt=Math.max(n.nextActAt,t+xp)),hs(n,b,xe),k(`${n.cfg.name} は間合いを詰めた ${y}`)}else if(s.kind==="ranged"&&V!==null&&j&&x>j.max){n.retreatUntil=0;const xe=ks(X)*B;n.vel.copy(b).multiplyScalar(xe),Os(n,t,260),n.dashStop=V,hs(n,b,xe),Sr(),k(`${n.cfg.name} は間合い${V.toFixed(1)}mまで詰める ${y}`)}else if(s.kind==="ranged"&&V!==null&&j&&x<j.min)n.vel.copy(b).multiplyScalar(-3.4*ki*B),n.retreatTo=V,n.retreatUntil=t+Nm,k(`${n.cfg.name} は間合い${V.toFixed(1)}mまで下がる ${y}`);else{if(R==="evade"?Xm(n,b,t,void 0):R==="strafe"?n.vel.copy(N().multiplyScalar(3.1*Wo*B).addScaledVector(b,.8*Wo*B)):R==="retreat"&&(n.vel.copy(b).multiplyScalar(-3.4*ki*B).addScaledVector(N(),.9*ki*B),n.manHold=te.far),P||O||A.override||M){const xe=R==="retreat"?"下がりながら狙いを定めた":R?"動きながら狙いを定めた":"狙いを定めた";k(`${n.cfg.name} は${s.kind==="melee"?"踏み込んで構えた":xe} ${y}`)}$_(n,e,t,y,Ga(n.altitude))}}}function BL(n,e,t){if($e[n.cfg.weapon].kind!=="ranged"||e.destroyed)return!1;const i=t<n.rushUntil&&!n.manEngaged;if(!i)return!1;const s=Ri(n,e),r=e.pos.x-n.pos.x,a=e.altitude-n.altitude,o=e.pos.z-n.pos.z,l=s>1e-6?((n.vx-e.vx)*r+(n.vy-e.vy)*a+(n.vz-e.vz)*o)/s:0,c=rR(sR(n.rangeBand.max),l,e_(n.cfg.weapon));if(s>c||!aR({weapon:n.cfg.weapon,approaching:i,intent:n.fireIntent,windingUp:n.pendingAttack!==null,tumbling:Zi(n,t),cooldownReady:t>=n.attackReadyAt,distWorld:s,lockRange:c,losClear:oi(n.pos.x,n.altitude+Pt,n.pos.z,e.pos.x,e.altitude+Pt,e.pos.z,Yl)===null}))return!1;const h='<span class="reason">― 射程に入る瞬間に合わせて溜める</span>';return ot(`${n.cfg.name} は詰めながら狙いを定めた ${h}`),$_(n,e,t,h,Ga(n.altitude)),ue==null||ue.fireControlEngage(),!0}function Xm(n,e,t,i){const s=Qw(t,Math.random(),Math.random(),i);n.evadeWin=s;const r=Ai(n),a=new L(-e.z,0,e.x).multiplyScalar(s.side);n.vel.copy(a).multiplyScalar(qg(r,us(n.altitude))),[n.vx,n.vz]=Gg(n.vx,n.vz,a.x,a.z,dd*r),n.strafeDir=s.side===1?-1:1,n.manFlipAt=s.untilMs+pd(Math.random())}function $m(n,e,t,i){const s=new L(e.x-n.pos.x,0,e.z-n.pos.z),r=s.length();if(r<1e-6)return;s.divideScalar(r);const a=Ai(n);if(r>rL){const o=ks(r)*a;n.vel.copy(s).multiplyScalar(o),Os(n,t,260),n.dashStop=i,hs(n,s,o),Sr()}else n.vel.copy(s).multiplyScalar(Math.min(Sd*a,r*bd))}function zL(n,e,t,i){const s=n.engage;if(!s||s.kind==="shoot")return;const r=s.kind==="cover"&&s.point?s.point:Sg(e.pos,s.range),a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=(t<n.dashUntil?ks(l):Sd)*Ai(n),u=Math.min(c,l*bd),h=l>1e-6?a/l*u:0,d=l>1e-6?o/l*u:0,p=Math.min(1,i*aL);n.vel.x+=(h-n.vel.x)*p,n.vel.z+=(d-n.vel.z)*p}const kL=new an(.1,12,10),HL=new an(.6,14,10),GL=new xi(.12,1,12,1,!0).rotateX(Math.PI).translate(0,-.5,0),VL=new Ys(1,1).translate(0,-.5,0),WL=new Za(.45,.7,40),W_=450;function XL(n,e=1,t=W_){const i=new Ae(WL,new ct({color:15261394,transparent:!0,opacity:.7,side:yn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n.pos.x,.05,n.pos.z),i.scale.setScalar(e),Re.add(i),Rl.push({mesh:i,until:it+t,fadeMs:t,size:e})}const $L={0:{count:7,speed:1.3,ring:1,ringMs:W_},1:{count:12,speed:1.9,ring:1.6,ringMs:520},2:{count:20,speed:2.8,ring:2.4,ringMs:650}},qL=.09,KL=.25,YL=5,ZL=80,JL=.82,jL=3,QL=50;function qm(n,e,t){const i=xr(e);i===0||n.destroyed||rl(n,t).tier>i||(n.landTier=i,n.landAt=t,!ue&&(O2(i),i===2&&(Kn=Math.max(Kn,qL),io=mt)))}function X_(n,e){const t=$L[xr(e)],i=n.pos.clone();i.y=.12,yt(i,15261394,t.count,t.speed,420,-.6,!0,Wn),XL(n,t.ring,t.ringMs)}function eP(n,e){if(ue||n.altitude>KL||e<n.groundDustAt)return;const t=Math.hypot(n.vx,n.vz);if(t<jL)return;const i=us(n.altitude),s=n.vel.x*i,r=n.vel.z*i,a=Math.hypot(s,r),o=n.pos.clone();if(o.y=.1,(a>.5?(n.vx*s+n.vz*r)/(t*a):-1)<JL){let c=n.vx,u=n.vz;if(a>.5){const h=s/a,d=r/a,p=n.vx*h+n.vz*d,g=n.vx-p*h,x=n.vz-p*d;Math.hypot(g,x)>=.3*t&&(c=g,u=x)}Bm(o,c,u,3,2.2+t*.08,520),n.groundDustAt=e+QL;return}t<YL||(Bm(o,-n.vx,-n.vz,1,.9,380),n.groundDustAt=e+ZL)}function $_(n,e,t,i,s){n.pendingAttack={target:e,reasonHtml:i,airborne:s,start:t,lockVel:{x:e.vx,y:e.vy,z:e.vz}};const r=n.feint,a=r&&r.cut?mT({baited:r.baited!==null,cutAtMs:r.cutAt,startMs:t}):1;a!==1&&(n.feint=null);const o=e_(n.cfg.weapon)*a;n.windupUntil=t+o,$e[n.cfg.weapon].kind==="ranged"&&Math.random()<n.feintRate&&(n.feint={kind:"ranged",start:t,cutAt:uT(t,o,Math.random()),cut:!1,baited:null,recIdx:-1}),N2(o),!n.isPlayer&&$e[n.cfg.weapon].kind==="ranged"&&jl("foeWindup"),!ut&&(n.chargeMesh||(n.chargeMesh=new Ae(kL,new ct({color:n.isPlayer?3531007:16751164,transparent:!0,opacity:0,blending:En,depthWrite:!1})),Re.add(n.chargeMesh)),q_(n,t))}function Ms(n){n.feint&&n.feint.kind==="ranged"&&!n.feint.cut&&(n.feint=null),n.pendingAttack=null,n.chargeMesh&&(Re.remove(n.chargeMesh),n.chargeMesh.material.dispose(),n.chargeMesh=null)}function q_(n,e){const t=n.pendingAttack;if(!t||!n.chargeMesh)return;const i=Ht.clamp((e-t.start)/Math.max(1,n.windupUntil-t.start),0,1);n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(n.chargeMesh.position):n.chargeMesh.position.set(n.pos.x,n.pos.y+1.3,n.pos.z),n.chargeMesh.scale.setScalar(.6+i*2.4),n.chargeMesh.material.opacity=.25+i*.7}function tP(n,e){const t=n.pendingAttack;if(Ms(n),!t||!_t||n.destroyed)return;const i=t.target,s=$e[n.cfg.weapon];if(s.kind==="melee"&&!$a(n,i,pa(s))){g_(),O_(n,i,e),ue==null||ue.meleeSwing(St(n)),N_(n,e),ot(`${n.cfg.name} の${s.label}は空を切った ${t.reasonHtml}`);return}Mh(n,i,e,t.reasonHtml,t.airborne,t.lockVel)}function nP(n,e,t){var a;const i=n.feint;if(!i||i.cut)return;i.cut=!0,n.lastFeintCutAt=t;let s="踏み込みを止めた";if(i.kind==="ranged"){Ms(n);const o=ps(n,e),l=qi(n,e),c=Ai(n),u=hT({distW:l,holdDist:n.manHold,losClear:oi(n.pos.x,n.altitude+Pt,n.pos.z,e.pos.x,e.altitude+Pt,e.pos.z,Yl)===null});n.rushUntil=0,n.evadeWin=null,n.retreatUntil=0;const h=ks(l)*c;if(u==="forward")n.vel.copy(o).multiplyScalar(h),n.dashStop=vr(n.cfg.weapon,n.rangeBand,((a=n.engage)==null?void 0:a.kind)==="shoot"?n.engage.range:null,l),hs(n,o,h),s="間合いを詰め直す";else{n.strafeDir=n.strafeDir*-1;const d=new L(-o.z,0,o.x).multiplyScalar(n.strafeDir);n.vel.copy(d).multiplyScalar(h),n.dashStop=0,hs(n,d,h),s="横へ切り返した"}Os(n,t,260),Sr(),n.nextActAt=Math.max(n.nextActAt,t+_p),n.attackReadyAt=Math.max(n.attackReadyAt,t+_p)}ue==null||ue.feint(St(n)),pt&&(pt.feints??(pt.feints=[]),i.recIdx=pt.feints.length,pt.feints.push({tMs:Math.round(t),actor:St(n),kind:i.kind,...i.baited?{baited:i.baited}:{}}));const r=i.kind==="ranged"?"溜め":"踏み込み";ot(`🎭 ${n.cfg.name} の${r}はフェイントだった → ${s}`,"feint"),i.baited&&K_(n,e,i.baited)}function yh(n,e,t){var a;if(!Ve)return;const i=Ve[0]===n?Ve[1]:Ve[0],s=i.feint;if(!s||s.baited||i.destroyed||!dT(s.start,s.cutAt,t)||(s.baited=e,ue==null||ue.bait(St(i)),!s.cut))return;const r=(a=pt==null?void 0:pt.feints)==null?void 0:a[s.recIdx];r&&(r.baited=e),K_(i,n,e)}function K_(n,e,t){if(ot(`<span class="trig">🎭 フェイント成立</span> ${e.cfg.name} の${Mp[t]}を誘発`,"feint"),ut||mt<xs)return;const i=document.createElement("div");i.className=`react-callout feint ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=`🎭 ${n.cfg.name}：フェイント成立`;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${e.cfg.name}の${Mp[t]}を誘発`,i.append(s,r),Td(i)}function iP(n){if(ut){_t=!1,Md=n;return}const e=n==="win",t=n==="draw";_t=!1;const i=An("btn-battle");if(!Ve){i.hidden=!1;return}const[s,r]=Ve,a=e?s:r,o=e?r:s;Ed=!0,Rr=a,Cr=o,fh=Math.atan2(a.pos.x-o.pos.x,a.pos.z-o.pos.z)+.9,jl("ko"),Ms(s),Ms(r),Jl=mt+Jc,ph.classList.add("show"),B2(),y_(!0),a.guarding=!1,a.evading=!1,o.guarding=!1,o.evading=!1,t||a.doll.setCelebrate(!0);for(const u of t?[s,r]:[o])if(KA(u.altitude))ot(`💥 ${u.cfg.name} は高度 ${u.altitude.toFixed(1)} で空中分解した！`,"impact"),xL(u);else{u.tumbleUntil=0,u.doll.setFallen(!0),u.doll.setExpression("serious");const h=u.pos.clone();h.y+=.9,yt(h,16757575,8,2.2,450,6)}const l=cR(e,KI().index);if(Tt.coins+=l.coins,e){Tt.wins+=1,Tt.streak+=1,Tt.bestStreak=Math.max(Tt.bestStreak,Tt.streak);const u=lR(Tt.owned,Math.random());u.droppedId?Tt.owned.push(u.droppedId):u.bonusCoins>0&&(Tt.coins+=u.bonusCoins)}else Tt.streak=0;const c=e?"勝利":t?"引き分け":"敗北";if(ot(e?"バトル終了：勝利":t?"バトル終了： 相打ちで引き分け":"バトル終了： 敗北"),pt){pt.result=n,pt.durationMs=Math.round(it);const u=AT(pt);Tt.lastReview=pt,Tt.battleHistory=[...Tt.battleHistory??[],{rivalName:pt.rivalName,result:pt.result,at:Date.now(),reactionsHit:u.reactionsHit,reactionsTotal:u.reactionsTotal}].slice(-b_),pt=null}E_(),window.setTimeout(()=>{ph.classList.remove("show"),An("battle-result").textContent=c,z2(e),i.textContent="再戦",i.hidden=!1},Wa==="immersive"?Jc+di.killcamHoldMs:Jc)}const Km=["#ff5a5a","#3fd0ff","#ffcf3a","#7cff6b","#c77dff","#ff8ad8"],Ym=["plain","stripe","dot","check"];function sP(n){let e=0;for(const t of n)e=e*31+t.charCodeAt(0)>>>0;return{eyeColor:Km[e%Km.length],outfitPattern:Ym[(e>>>3)%Ym.length]}}const Ir=1.3,Y_=1.35,qo=4;function rP(n){const e=Array.from({length:qo},()=>new gt(0,1,0,-1)),t={value:0},i={value:1},s={uTime:t,uCameraFade:i,uPhase:{value:n?0:Math.PI},uColor:{value:new Me(10474751)},uHits:{value:e}},r=`
    uniform float uTime;
    uniform float uPhase;
    uniform vec4 uHits[${qo}];
  `,a=new ai({uniforms:s,transparent:!0,blending:En,depthWrite:!1,side:yn,forceSinglePass:!0,vertexShader:`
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
        for (int i = 0; i < ${qo}; i++) {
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
    `}),o=new Ae(new an(Ir,32,24),a);o.visible=!1;const l=300,c=new Float32Array(l*3),u=Math.PI*(3-Math.sqrt(5));for(let g=0;g<l;g++){const x=1-2*(g+.5)/l,f=g*u,m=Ir+.06*Math.sin(g*13.7),v=Math.sqrt(1-x*x)*m;c.set([Math.cos(f)*v,x*m,Math.sin(f)*v],g*3)}const h=new Yt;h.setAttribute("position",new On(c,3)),h.boundingSphere=new ci(new L,Ir+.5);const d=new W0(h,new ai({uniforms:s,transparent:!0,blending:En,depthWrite:!1,vertexShader:`
      ${r}
      varying float vOpacity;

      void main() {
        float motion = uTime * 0.23 + uPhase;
        float wobble = sin(dot(position, vec3(16.0, 23.0, 11.0)) + motion * 3.0);
        vec3 dir = normalize(position);
        dir.xz = mat2(cos(motion), sin(motion), -sin(motion), cos(motion)) * dir.xz;
        dir = normalize(dir + vec3(0.012 * wobble, 0.016 * wobble, 0.0));
        float scatter = 0.0;
        for (int i = 0; i < ${qo}; i++) {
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
    `}));o.add(d);const p=Array.from({length:8},()=>{const g=new Wt;return{sprite:new Bh(new Ul({map:g,color:12576511,transparent:!0,blending:En,depthWrite:!1})),tex:g,born:0,life:250,from:.5,to:.9,opacity:1,riseSpeed:0,reusable:!0}});return{mesh:o,points:d,time:t,cameraFade:i,hits:e,nextHit:0,sparks:p,nextSpark:0}}function Zm(n,e,t,i){var E,_;const s=e?1:Eg(Fs(Tt.wins).index),r=tT(n.personality,s),a=ut?new RI:new Mm;(E=a.applyConfig)==null||E.call(a,n),a.group.position.copy(t),a.group.rotation.y=i,Re.add(a.group);const o=ut?null:rP(e),l=(o==null?void 0:o.mesh)??null;l&&Re.add(l);const c=new Ae(new Za(.62,.8,40),new ct({color:e?3531007:16751164,transparent:!0,opacity:.6,side:yn,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(t.x,.02,t.z),Re.add(c);const u=ut?null:eC();u&&(u.position.set(t.x,.012,t.z),Re.add(u));const h=new Ae(HL,new ct({color:e?3531007:16751164,transparent:!0,opacity:0,blending:En,depthWrite:!1}));h.position.set(t.x,t.y+1.2,t.z),Re.add(h);const d=new Mt,p=ll!==null,g=new ct({color:e?3531007:16751164,transparent:!0,opacity:p?.58:.8,blending:En,depthWrite:!1,side:yn}),x=[g];for(const S of[-.17,.17])if(ll){const y=S<0?g:g.clone(),b=ll.clone();b.needsUpdate=!0,y.map=b,S>0&&x.push(y);for(const C of[0,Math.PI/2]){const N=new Ae(VL,y);N.position.set(S,1.15,-.32),N.rotation.set(.3,C,0),d.add(N)}}else{const y=new Ae(GL,g);y.position.set(S,1.15,-.32),y.rotation.x=.3,d.add(y)}d.visible=!1,Re.add(d);const f=new ct({color:16170600,transparent:!0,opacity:.85,depthWrite:!1}),m=Array.from({length:Wl},()=>{const S=new Ae(yL,f);return S.visible=!1,Re.add(S),S});e||(_=a.setTeamTint)==null||_.call(a,16763304);const v=e?{...Tt.rangeBand}:tR(Fs(Tt.wins).index,n.weapon),A=e?{...v}:nR(v,n.weapon),M=e?RR(Tt.gambits,Tt.gambitOff).map(({rule:S,no:y})=>({rule:{...S},no:y})):kT(Fs(Tt.wins).index).map((S,y)=>({rule:S,no:y+1})),R={cfg:n,perf:r,skill:s,destroyed:!1,isPlayer:e,guarding:!1,evading:!1,nextActAt:it+(e?400:650),doll:a,guardMesh:l,guardField:o,pos:t.clone(),vel:new L,vx:0,vz:0,altitude:t.y,vy:0,thrust:0,tiltPitch:0,tiltRoll:0,flameRig:d,flameIsFlipbook:p,flameMaterials:x,flameLen:0,facing:i,strafeDir:e?1:-1,jumpAttackPending:!1,jumpUntil:0,dashUntil:0,boostGlow:h,teamRing:c,contactShadow:u,windupUntil:0,pendingAttack:null,chargeMesh:null,lastDecision:null,gambits:M.map(S=>S.rule),gambitNo:Object.fromEntries(M.map(S=>[S.rule.id,S.no])),gambitLastFired:{},rangeBand:v,fireBand:A,engage:null,dashStop:vr(n.weapon,v),retreatTo:0,retreatUntil:0,counterUntil:0,rushUntil:0,volley:e?Rp(n.weapon):Rp(n.weapon,Fs(Tt.wins).index),burst:null,tumbleUntil:0,tumbleSpin:0,brokenUp:!1,manEngaged:!1,manFlipAt:0,rushTiltIn:!1,manHold:th(n.weapon,v).hold,manBaseAlt:null,manAltOffset:0,manAltAt:0,evadeWin:null,dashStartAt:0,dashFromRush:!1,fireIntent:!0,attackReadyAt:0,lamp:vR(it),lampBusyUntil:0,lampOrbs:m,landTier:0,landAt:0,groundDustAt:0,heat:0,overheated:!1,heatCooling:!1,heatFxAt:0,duelCover:null,duelFlanking:!1,seenWindupAt:-1/0,explicitActionUntil:0,duelTactics:{retreats:0,coolingRoutes:0,coverArrivals:0,flanks:0},feintRate:e?mp(n.personality):mp(n.personality,Fs(Tt.wins).index),feint:null,lastFeintCutAt:-1/0};return a instanceof Mm&&(a.onFail=()=>{if(R.doll!==a)return;Re.remove(a.group);const S=new YR(n);S.group.visible=!R.brokenUp,S.group.position.copy(R.pos),S.group.rotation.y=R.facing,Re.add(S.group),R.doll=S}),R}function Z_(){var n;if(Ve)for(const e of Ve){if(Re.remove(e.doll.group),e.guardField){const{mesh:t,points:i,sparks:s}=e.guardField;Re.remove(t),t.material.dispose(),t.geometry.dispose(),i.material.dispose(),i.geometry.dispose();for(const r of s)vh(r)}Re.remove(e.teamRing),e.contactShadow&&(Re.remove(e.contactShadow),e.contactShadow.geometry.dispose(),e.contactShadow.material.dispose()),Re.remove(e.boostGlow),e.boostGlow.material.dispose(),Re.remove(e.flameRig);for(const t of e.flameMaterials)(n=t.map)==null||n.dispose(),t.dispose();for(const t of e.lampOrbs)Re.remove(t);e.lampOrbs[0].material.dispose(),Ms(e)}for(const e of $s)hl(e);for(const e of qs)Re.remove(e.mesh),e.mesh.material.dispose();qs=[];for(const e of Tl)Re.remove(e.mesh);for(const e of wl)Re.remove(e.mesh);for(const e of Rl)Re.remove(e.mesh),e.mesh.material.dispose();for(const e of Xa)Re.remove(e.mesh);for(const e of Cl)Re.remove(e.mesh),e.mesh.material.dispose();for(const e of kr)e.reusable||vh(e);kr=[];for(const e of Il)Re.remove(e.mesh),e.mesh.material.dispose();for(const e of Ll)Re.remove(e.mesh),e.mesh.material.dispose(),e.mesh.children[0].material.dispose();$s=[],Tl=[],wl=[],Rl=[],Xa=[],Cl=[],Il=[],Ll=[],Ve=null,Ed=!1,Rr=null,Cr=null,zr.innerHTML="",Ds=null,xs=0,ph.classList.remove("show"),Zl=0,Jl=0,Kn=0,GP(),Wi=!1}function J_(){const n=Al.clientWidth,e=Al.clientHeight;n<2||e<2||($r.setSize(n,e,!1),Lt.aspect=n/e,Lt.updateProjectionMatrix())}ut||new ResizeObserver(J_).observe(Al);const ul=An("btn-cam-mode");function j_(){const n=Wa==="immersive";ul.textContent=n?"臨場感":"俯瞰",ul.setAttribute("aria-pressed",String(n)),ul.setAttribute("aria-label",n?"カメラ: 臨場感（タップで俯瞰に切替）":"カメラ: 俯瞰（タップで臨場感に切替）")}ul.addEventListener("click",()=>{__(),Wa=Wa==="immersive"?"overview":"immersive",I_(),Mr="",yr=null,Ve&&(Ca=(Ve[0].pos.y+Ve[1].pos.y)/2),j_()});j_();const Sh=An("btn-mute");function Q_(){const n=f_();Sh.textContent=n?"🔇":"🔊",Sh.setAttribute("aria-pressed",String(n))}Q_();Sh.addEventListener("click",()=>{d_(),P2(!f_()),Q_(),__()});function ex(){Z_(),it=0,bh=-1/0;const{spec:n}=uR(Math.random()),e=Zh({name:n.name,personality:n.personality,weapon:n.weapon,hairStyle:n.hairStyle,hairColor:n.hairColor,outfitColor:n.outfitColor,ear:n.ear,back:n.back,...sP(n.name)});Ca=0;const t=new L(-55,0,Sa.z),i=new L(Sa.x,0,-0),s=Zm(Tt.config,!0,t,Math.atan2(i.x-t.x,i.z-t.z)),r=Zm(e,!1,i,Math.atan2(t.x-i.x,t.z-i.z));return Ve=[s,r],pt={version:1,playerName:s.cfg.name,rivalName:r.cfg.name,rivalPersonality:r.cfg.personality,playerPersonality:s.cfg.personality,result:"lose",durationMs:0,decisions:[],hits:[]},Wi=!0,s.nextActAt=dh,r.nextActAt=dh,_t=!0,{me:s,rival:r}}const Qc=An("btn-battle");Qc.addEventListener("click",()=>{ut||Qc.hidden||(d_(),Qc.hidden=!0,ex(),tn.copy(ax(0)),Fn.set(0,1.05,0),Mn=Zg(mt),I_(),Mr="",yr=null,An("battle-log").innerHTML="",An("battle-result").textContent="",ec(),ot("戦闘開始。自律戦闘モード。行動選択の根拠を記録。"))});function tx(n,e,t=pd){e<n.manFlipAt||(n.manFlipAt>0&&(n.strafeDir=n.strafeDir*-1),n.manFlipAt=e+t(Math.random()))}function aP(n,e,t){var r;const i=((r=n.engage)==null?void 0:r.kind)==="shoot"?n.engage.range:null,s=qi(n,e);Ri(n,e)<=no(n.cfg.weapon,n.rangeBand,i)?n.manEngaged=!0:s>Xg&&(n.manEngaged=!1),s>Qh?n.manBaseAlt=null:n.manBaseAlt===null&&(n.manBaseAlt=$w(n.altitude,e.altitude)),n.manBaseAlt!==null&&t>=n.manAltAt&&(n.manAltOffset=qw(Math.random()),n.manAltAt=t+Kw(Math.random())),n.evadeWin&&t>=n.evadeWin.untilMs&&(n.evadeWin=null)}function oP(n,e,t,i){n.duelFlanking||tx(n,i);const s=Ai(n),r=us(n.altitude),a=Math.max(Math.hypot(n.vx,n.vz),eh*Wg*s*r)*fd,o=-t.z*n.strafeDir,l=t.x*n.strafeDir;Op(n.pos.x,n.pos.z,o,l,a,n.altitude,fs)&&!Op(n.pos.x,n.pos.z,-o,-l,a,n.altitude,fs)&&(n.strafeDir=n.strafeDir*-1);const c=$e[n.cfg.weapon].kind==="melee",u=Fw({dirX:t.x,dirZ:t.z,side:n.strafeDir,distW:qi(n,e),holdDist:n.manHold,moveMul:s,boostMul:r,melee:c});if(c&&n.pendingAttack){const h=u.x*t.x+u.z*t.z;n.vel.set(t.x*h,0,t.z*h)}else n.vel.set(u.x,0,u.z)}function nx(n,e){const t=Ht.clamp(n.altitude/1.5,0,1);return n.pos.y+Math.sin(e*sL+(n.isPlayer?0:1.9))*iL*t}const eu=new L,tu=[];function ix(n){if(!(n>0))return mn;tu.length=0;for(const e of mn)e.h>n&&tu.push(e);return tu}function Jm(n,e,t,i){var X,B,te,$,V,j,xe,Ue,Y,pe,ye,Le,me,ze,Dt,Ne,rt;const s=Math.max(1,Math.ceil(i/.025)),r=i/s,a=n.vx,o=n.vz;_t&&!Zi(n,t)&&aP(n,e,t);for(let We=0;We<s;We++){if(Zi(n,t)){n.thrust=0;const ne=n.overheated&&!n.brokenUp&&t>=n.tumbleUntil,Ye=ne?EA(n.altitude,n.vy,r):$A(n.altitude,n.vy,r);n.altitude=Ye.alt,n.vy=Ye.vy,n.pos.y=n.altitude,Ye.landedVy!==null&&(ne&&!n.destroyed&&(ue==null||ue.landing(xr(Ye.landedVy)),(B=(X=n.doll).notifyLanding)==null||B.call(X,-Ye.landedVy,xr(Ye.landedVy))),qm(n,Ye.landedVy,t),e0(n,Ye.landedVy,!0)),jm(n,t,r),n.altitude<=0&&([n.vx,n.vz]=vg(n.vx,n.vz,0,0,nl(0),r)),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,Pl(n),Ka(n.pos),n.brokenUp||n0(n,e,r);continue}const Fe=lA(rl(n,t));Fe&&(n.dashUntil=Math.min(n.dashUntil,t),n.rushUntil=0);const nt=md(n.evadeWin,t),ht=ps(n,e,eu),on=!!n.engage&&n.engage.kind!=="shoot"&&t<n.engage.until,wt=_t&&!Wi&&!n.destroyed&&nt===0&&(n.manEngaged||n.duelFlanking)&&!on&&!n.duelCover&&t>=n.rushUntil&&t>=n.dashUntil&&!n.guarding;if(_t&&n.duelCover)OL(n,e,t);else if(nt!==0)n.vel.set(-ht.z*nt,0,ht.x*nt).multiplyScalar(qg(Ai(n),us(n.altitude)));else if(wt)oP(n,e,ht,t);else{const ne=Math.exp(-(t<n.dashUntil?Ew:bw)*r);n.vel.multiplyScalar(ne)}nt===0&&n.engage&&n.engage.kind!=="shoot"&&(t>=n.engage.until?n.engage=null:zL(n,e,t,r));const Tn=qi(n,e),Bt=t<n.jumpUntil,ln=!_t||n.destroyed||Fe||n.overheated||n.heatCooling?0:n.duelCover?n.duelCover.holdAltitude:n.manBaseAlt!==null?Yw(Tn,e.altitude,Bt,n.manBaseAlt,n.manAltOffset,$e[n.cfg.weapon].kind==="melee"):mg(Tn,e.altitude,Bt);if(nt===0&&t<n.rushUntil){const ne=((te=n.engage)==null?void 0:te.kind)==="shoot"?n.engage.range:null,Ye=(($=to(e.cfg.weapon,e.fireBand))==null?void 0:$.max)??null,Te=$g(Tn,no(n.cfg.weapon,n.rangeBand,ne),Ye);Te>0?(n.rushTiltIn||(n.rushTiltIn=!0,n.manFlipAt=t+kw(Math.random())),tx(n,t,Hw)):n.rushTiltIn=!1;const De=qu()*Ai(n),I=Math.cos(Te),T=Math.sin(Te)*n.strafeDir;n.vel.set((ht.x*I-ht.z*T)*De,0,(ht.z*I+ht.x*T)*De)}if(nt===0&&(t<n.rushUntil||wt)){const ne=us(n.altitude),Ye=Math.max(Math.hypot(n.vx,n.vz),Math.hypot(n.vel.x,n.vel.z)*ne)*fd,Te=ix(n.altitude),De=Gw(n.pos,{x:n.vel.x,z:n.vel.z},Te,Ye,fs);n.vel.x=De.vx,n.vel.z=De.vz}if(nt===0&&t<n.dashUntil){const ne=ps(n,e,eu),Ye=n.vel.dot(ne),Te=n.vx*ne.x+n.vz*ne.z,De=-(e.vx*ne.x+e.vz*ne.z),I=Math.min(nl(n.altitude),nl(ln));Ye>0&&qi(n,e)-CA(Te,De,I)<=n.dashStop&&(n.vel.addScaledVector(ne,-Ye),n.rushUntil=0)}if(nt===0&&t<n.retreatUntil){const ne=ps(e,n,eu),Ye=n.vel.dot(ne),Te=Sd*Ai(n);qi(n,e)>=n.retreatTo?(Ye>0&&n.vel.addScaledVector(ne,-Ye),n.retreatUntil=0):Ye<Te&&n.vel.addScaledVector(ne,Te-Ye)}const gn=n.altitude,wn=n.vy,F=dA(t,dh);n.thrust=Math.min(F,xg(n.altitude,n.vy,ln));const Xt=n.vy+(n.thrust-Qa)*r;[n.altitude,n.vy]=fA(n.altitude,n.vy,ln,r,F),n.pos.y=n.altitude,gn>0&&n.altitude<=0&&(n.destroyed||ue==null||ue.landing(xr(Xt)),qm(n,Xt,t),AA(gn,wn,n.altitude)&&X_(n,Xt),e0(n,Xt,!1),(j=(V=n.doll).notifyLanding)==null||j.call(V,-Xt,xr(Xt))),jm(n,t,r);const bt=us(n.altitude),Rt=Mg(n.altitude)*oA(rl(n,t).tier);if([n.vx,n.vz]=wA(n.vx,n.vz,n.vel.x*bt,n.vel.z*bt,Rt,r),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,Pl(n),n.jumpAttackPending&&_t){const ne=$e[n.cfg.weapon];Ga(n.altitude)&&(ne.kind==="ranged"||$a(n,e,ne.range+46+ch))?(n.jumpAttackPending=!1,Mh(n,e,t,'<span class="reason">― 空中からの攻撃</span>',!0)):t>=n.jumpUntil&&(n.jumpAttackPending=!1,ne.kind==="ranged"||$a(n,e,ne.range+70+ch)?Mh(n,e,t,'<span class="reason">― 上昇の終わり際のジャンプ攻撃</span>',Ga(n.altitude)):ot(`${n.cfg.name} のジャンプ攻撃は届かなかった`))}Ka(n.pos),n0(n,e,r)}if(n.brokenUp){n.flameRig.visible=!1,n.boostGlow.visible=!1,n.guardMesh&&(n.guardMesh.visible=!1);for(const We of n.lampOrbs)We.visible=!1;return}const l=t<n.tumbleUntil,c=nx(n,t);n.doll.group.position.set(n.pos.x,c,n.pos.z);let h=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-n.facing;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;n.guarding||(n.facing+=h*Math.min(1,i*10));const d=Math.sin(n.facing),p=Math.cos(n.facing),g=-d,x=i>0?(n.vx-a)/i:0,f=i>0?(n.vz-o)/i:0,m=Ht.clamp((x*d+f*p)*.006+(n.vx*d+n.vz*p)*.008-n.vy*.02,-Xo,Xo),v=Ht.clamp(-((x*p+f*g)*.006+(n.vx*p+n.vz*g)*.008),-Xo,Xo),A=n.doll.isFallen?1:Math.min(1,i*eL);n.tiltPitch+=((n.doll.isFallen?0:m)-n.tiltPitch)*A,n.tiltRoll+=((n.doll.isFallen?0:v)-n.tiltRoll)*A,l?n.tumbleSpin+=i*lP:n.tumbleSpin!==0&&(n.tumbleSpin=Math.atan2(Math.sin(n.tumbleSpin),Math.cos(n.tumbleSpin)),n.tumbleSpin*=1-Math.min(1,i*8),Math.abs(n.tumbleSpin)<.01&&(n.tumbleSpin=0)),n.doll.group.rotation.set(n.tiltPitch+n.tumbleSpin,n.facing,n.tiltRoll+n.tumbleSpin*.6,"YXZ"),n.doll.setBank(n.tiltRoll*Dm),n.doll.setLean(n.tiltPitch*Dm);const M=!n.doll.isFallen&&!l&&!n.overheated&&us(n.altitude)>1,R=(n.thrust/Ha)**2,E=M?Math.min(1,Math.hypot(n.vx,n.vz)*.02+Math.hypot(x,f)/_g):0,_=n.doll.isFallen||n.overheated?0:1.5*Math.max(R,E);for(const We of n.flameMaterials)MP(n.isPlayer,n.heat,We.color);if(mP(n,c,t),n.flameLen+=(_-n.flameLen)*Math.min(1,i*12),n.flameRig.visible=n.flameLen>.03,n.flameRig.visible){n.flameRig.position.copy(n.doll.group.position),n.flameRig.rotation.copy(n.doll.group.rotation);const We=n.flameLen*(.9+Math.sin(t*.06+(n.isPlayer?0:2))*.1);if(n.flameIsFlipbook){const Fe=Math.floor(t/22+(n.isPlayer?0:17));n.flameMaterials.forEach((nt,ht)=>{nt.map&&Ql(nt.map,(Fe+ht*32)%_h)});for(const nt of n.flameRig.children)nt.scale.set(.39+n.flameLen*.13,We*.82,1)}else for(const Fe of n.flameRig.children)Fe.scale.set(.8+n.flameLen*.3,We,.8+n.flameLen*.3)}n.doll.setThruster(!n.doll.isFallen&&!l&&!n.overheated&&(t<n.dashUntil||n.altitude>.05));const S=n.boostGlow.material,y=M?Ht.clamp(.1+Math.hypot(n.vel.x,n.vel.z)*.008,.1,.22):0;S.opacity+=(y-S.opacity)*Math.min(1,i*6),n.boostGlow.visible=S.opacity>.01,n.boostGlow.scale.setScalar(1+S.opacity*1.2),n.boostGlow.position.set(n.pos.x,c+1.2,n.pos.z);const b=Math.hypot(n.vel.x,n.vel.z);n.doll.setLocomotion(n.doll.isFallen?"idle":t<n.dashUntil?"dash":b>.7?"move":"idle");const C=!n.destroyed&&!n.doll.isFallen&&!l,N=$e[n.cfg.weapon].kind,O=C&&(n.pendingAttack!==null||N==="ranged"&&t<n.lampBusyUntil),P=((xe=n.pendingAttack)==null?void 0:xe.target)??e;(Y=(Ue=n.doll).setAim)==null||Y.call(Ue,O?nL.set(P.pos.x,P.altitude+Pt,P.pos.z):null,N==="melee"),(ye=(pe=n.doll).setEvade)==null||ye.call(pe,n.vx,n.vz,C&&t<n.dashUntil),(me=(Le=n.doll).setFlight)==null||me.call(Le,C&&M?Ht.clamp(Math.hypot(n.vx,n.vz)/tL,.3,1):0),(Dt=(ze=n.doll).setAccel)==null||Dt.call(ze,C?x:0,C?f:0);const k=rl(n,t);if((rt=(Ne=n.doll).setLandingImpact)==null||rt.call(Ne,C?k.tier:0,C?k.remaining:0),C&&eP(n,t),n.doll.update(t),n.guardField){const{mesh:We,time:Fe}=n.guardField;We.visible=n.guarding,n.guarding&&(We.position.set(n.pos.x,c+Y_,n.pos.z),Fe.value=t*.001)}n.teamRing.position.set(n.pos.x,.02,n.pos.z),n.contactShadow&&(n.contactShadow.position.set(n.pos.x,.012,n.pos.z),n.contactShadow.material.uniforms.opacity.value=.76/(1+n.altitude*.48),n.contactShadow.visible=!n.brokenUp);for(const[We,Fe]of n.lampOrbs.entries()){if(Fe.visible=!n.destroyed&&We<n.lamp.lamps,!Fe.visible)continue;const nt=t*SL*(n.isPlayer?1:-1)+We*Math.PI*2/Wl;Fe.position.set(n.pos.x+Math.cos(nt)*km,c+U_,n.pos.z+Math.sin(nt)*km)}}function Ka(n){const e=Math.hypot(n.x,n.z);e>Sn&&(n.x*=Sn/e,n.z*=Sn/e)}function Pl(n){const e=ix(n.altitude),{x:t,z:i}=dg(n.pos.x,n.pos.z,fs,e),s=t-n.pos.x,r=i-n.pos.z,a=Math.hypot(s,r);if(a<1e-9)return;n.pos.x=t,n.pos.z=i;const o=(n.vel.x*s+n.vel.z*r)/a;o<0&&(n.vel.x-=s/a*o,n.vel.z-=r/a*o);const l=WA(n.vx,n.vz,s,r);if(l){if(n.vx=l.vx,n.vz=l.vz,_t&&!n.brokenUp&&!n.destroyed){const u=new L(n.pos.x-s/a*fs,n.altitude+1.2,n.pos.z-r/a*fs);yt(u,16769696,12,4,450,8),l.destroys?(ot(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)} → <span class="dmg">撃破</span>`,"impact"),qa(n,"tower-crash")):(ot(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)}`,"impact"),Id(n),sx(n))}return}const c=(n.vx*s+n.vz*r)/a;c<0&&(n.vx-=s/a*c,n.vz-=r/a*c)}let bh=-1/0;const lP=11;function Id(n){n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),xd(!1),Kn=Math.max(Kn,.14),io=mt}function sx(n){n.tumbleUntil=it+FA,n.nextActAt=Math.max(n.nextActAt,n.tumbleUntil),Ms(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),ue==null||ue.tumble(St(n)),ot(`🌀 ${n.cfg.name} は制御を失った！`,"impact")}function jm(n,e,t){n.heat=yA(n.heat,vA(n.altitude,n.thrust),t);const i=n.overheated,s=SA(i,n.heat);s&&!i?_t&&!n.destroyed&&!n.brokenUp&&cP(n,e):!s&&i&&uP(n),n.heatCooling=bA(n.heat,n.heatCooling)}function cP(n,e){if(n.overheated=!0,Ms(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),n.heatFxAt=e,ue==null||ue.overheat(St(n)),ot(`🔥 ${n.cfg.name}：過熱。推力停止`,"impact"),hP(n),!ue){const t=new L(n.pos.x,n.altitude+1.2,n.pos.z);yt(t,16738874,8,2.2,380,4,!1,Wn),yt(t,7040629,6,1,900,-.8,!0,Wn)}}function uP(n){n.overheated=!1,_t&&!n.destroyed&&ot(`${n.cfg.name}：冷却完了。飛行可能`)}function hP(n){if(ut||mt<xs)return;const e=document.createElement("div");e.className=`react-callout heat ${n.isPlayer?"me":"foe"}`;const t=document.createElement("div");t.className="rc-trigger",t.textContent=`🔥 ${n.cfg.name}：過熱`;const i=document.createElement("div");i.className="rc-answer",i.textContent=n.isPlayer?"→ 飛行熱過多。冷却完了まで飛行不能":"→ 敵機推力停止。攻撃機会を検出",e.append(t,i),Td(e)}const dP=90,fP=170,pP=8;function mP(n,e,t){if(ue||n.destroyed||n.brokenUp||t<n.heatFxAt)return;const i=-Math.sin(n.facing)*.35,s=-Math.cos(n.facing)*.35;if(n.overheated){n.heatFxAt=t+dP;const r=new L(n.pos.x+i,e+1.25,n.pos.z+s);vs(xh,r,1100,.5,1.6,3816770,void 0,{blending:zs,opacity:.55,riseSpeed:.8})||yt(r,6119528,2,.6,950,-1.1,!0,Wn)}else if(n.altitude<=0&&n.thrust===0&&n.heat>pP){n.heatFxAt=t+fP;const r=new L(n.pos.x+i*.5,e+1.6,n.pos.z+s*.5);vs(xh,r,900,.35,.9,14674160,void 0,{blending:zs,opacity:.35,riseSpeed:.6})||yt(r,15002610,1,.3,650,-.9,!0,Wn)}}const gP=new Me(3531007),_P=new Me(16751164),xP=new Me(16747039),vP=new Me(16720916);function MP(n,e,t){const i=Ht.clamp((e-40)/(ba-40),0,1),s=Ht.clamp((e-ba)/(eo-ba),0,1);t.copy(n?gP:_P).lerp(xP,i).lerp(vP,s)}function yP(n){const e=Ht.clamp(n/eo,0,1);return`hsl(${Math.round(205*(1-e))}, 90%, ${Math.round(58-6*e)}%)`}const SP=80;let Qm=0;function bP(){if(!(ut||!Ve||mt<Qm)){Qm=mt+SP;for(const n of Ve){const e=document.querySelector(`#battle-hp .heat[data-side="${St(n)}"]`);e&&rx(e,n)}}}function rx(n,e){const t=n.querySelector("i"),i=n.querySelector(".heat-val");t&&(t.style.width=`${Math.round(e.heat/eo*100)}%`,t.style.background=yP(e.heat));const s=e.overheated?"OH":`${Math.round(e.heat)}`;i&&i.textContent!==s&&(i.textContent=s),n.classList.toggle("oh",e.overheated),n.classList.toggle("hot",!e.overheated&&e.heat>=ba),n.setAttribute("aria-label",e.overheated?`熱 オーバーヒート(${td}以下で回復)`:`熱 ${Math.round(e.heat)}`)}function e0(n,e,t){if(n.brokenUp)return;const i=n.pos.clone();i.y=.12,t&&e<gg&&X_(n,e);const s=XA(e);!s||!_t||n.destroyed||(yt(i,15261394,12,2.6,600,-.6,!0),yt(i,16757575,8,3,380,8),s==="destroyed"?(ot(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)} → <span class="dmg">撃破</span>`,"impact"),qa(n,"ground-crash")):(ot(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)}`,"impact"),Id(n)))}const EP=new L,AP=new L,TP=new L,wP=new L;function RP(n,e,t,i){if(!_t||Wi||n.brokenUp||e.brokenUp)return;const s=TP.set(n.pos.x,n.altitude,n.pos.z),r=wP.set(e.pos.x,e.altitude,e.pos.z),{dist:a,t:o,closing:l}=id(t,s,i,r),c={x:n.vx,y:n.vy,z:n.vz},u={x:e.vx,y:e.vy,z:e.vz},h=Math.hypot(c.x-u.x,c.y-u.y,c.z-u.z);if(!HA(a,h,l,it,bh))return;bh=it;const d=sd(t,s,i,r,nd)??o,p=(v,A)=>({x:v.x+(A.x-v.x)*d,y:v.y+(A.y-v.y)*d,z:v.z+(A.z-v.z)*d}),g=p(t,s),x=p(i,r),f=VA(g,c,x,u);for(const[v,A,M]of[[n,f.pa,f.va],[e,f.pb,f.vb]])v.pos.x=A.x,v.pos.z=A.z,v.altitude=Math.max(0,A.y),v.pos.y=v.altitude,v.vx=M.x,v.vy=M.y,v.vz=M.z,Ka(v.pos);const m=new L((g.x+x.x)/2,(g.y+x.y)/2+1.2,(g.z+x.z)/2);if(yt(m,16769696,18,5,520,8),yt(m,6285567,10,3.5,420,6),GA(h))ot(`💥 高速衝突！ 相対速度 ${Math.round(h)} → <span class="dmg">両機撃破</span>`,"impact"),qa(n,"mutual-crash"),qa(e,"mutual-crash");else{ot(`💥 衝突！ 相対速度 ${Math.round(h)} → 両機とも制御を失った`,"impact");for(const v of[n,e])Id(v),sx(v)}}function t0(n){if(!_t||!Ve)return;const e=qA(Ve[0].destroyed,Ve[1].destroyed);e&&(w_=n,iP(e))}function n0(n,e,t){let i=n.pos.x-e.pos.x,s=n.pos.z-e.pos.z,r=Math.hypot(i,s);if(r>=Ta)return;r<1e-4?(i=Math.cos(n.facing),s=-Math.sin(n.facing),r=0):(i/=r,s/=r);const a=Math.min((Ta-r)/2,ZI*t);if(n.pos.x+=i*a,n.pos.z+=s*a,e.pos.x-=i*a,e.pos.z-=s*a,n.pos.y<=.3&&e.pos.y<=.3){const o=n.vel.x*i+n.vel.z*s;o<0&&(n.vel.x-=i*o,n.vel.z-=s*o);const l=e.vel.x*i+e.vel.z*s;l>0&&(e.vel.x-=i*l,e.vel.z-=s*l);const c=n.vx*i+n.vz*s;c<0&&(n.vx-=i*c,n.vz-=s*c);const u=e.vx*i+e.vz*s;u>0&&(e.vx-=i*u,e.vz-=s*u);const h=Math.max(0,(Ta-(r+a*2))/2);n.pos.x+=i*h,n.pos.z+=s*h,e.pos.x-=i*h,e.pos.z-=s*h}Ka(n.pos),Ka(e.pos),Pl(n),Pl(e)}function ax(n){const e=n*n*(3-2*n),t=-.55+e*1.25,i=80-e*11,s=18+e*17;return new L(Math.sin(t)*i,s,Math.cos(t)*i)}function Ns(n){const e=[];for(const t of[.3,1.3,2.35]){const i=n.pos.clone();i.y+=t,e.push(i)}if(n.doll.isFallen){const t=new L(-Math.sin(n.facing),0,-Math.cos(n.facing));for(const i of[.8,1.5,2]){const s=n.pos.clone().addScaledVector(t,i);s.y+=.35,e.push(s)}}return e}function ox(n,e){$o+=(n-$o)*(1-Math.exp(-4*e)),Math.abs(Lt.fov-$o)>.01&&(Lt.fov=$o,Lt.updateProjectionMatrix())}function CP(n){if(!Ve)return;const[e,t]=Ve,i=mt,s=di,r=Lt.aspect;let a=null,o=1/0;for(const y of qs){if(y.owner!==t||y.target!==e||!y.state.locked)continue;const b=Math.hypot(y.state.pos.x-e.pos.x,y.state.pos.y-e.altitude-Pt,y.state.pos.z-e.pos.z);b<o&&(o=b,a=y)}Mn=PR(Mn,i,a!==null);const l=Mn.shot==="foeCut"?t:e;ga=VR(ga,l.pendingAttack!==null,n);const c=Ri(e,t);ol+=(c-ol)*(1-Math.exp(-1.5*n));const u=Si(e.pos),h=Si(t.pos),d=FR(c,n),p=Ea(u,h),g=Ea(h,u);en.meYaw=Wp(en.meYaw,p.yaw,d),en.mePitch+=(p.pitch-en.mePitch)*d,en.foeYaw=Wp(en.foeYaw,g.yaw,d),en.foePitch+=(g.pitch-en.foePitch)*d;let x=Mn.shot,f,m=s.fovBase,v=[...Ns(e),...Ns(t)],A=[u,h];const M=Rr,R=Cr;if(Mn.shot==="killcam"&&M&&R)if(M.destroyed&&R.destroyed){x="killcam-draw";const y={x:(e.pos.x+t.pos.x)/2,y:(e.pos.y+t.pos.y)/2,z:(e.pos.z+t.pos.z)/2},b=Ht.clamp(6+c*.9,7,120);f=Xp(y,fh+(i-Mn.since)/5200,b,2+c*.15),v=[u,h],A=void 0}else{const y=Si(M.pos),b=Si(R.pos),C=DR(Mn,i,R.brokenUp);if(x=`killcam-${C}`,C==="follow"){const N=Ea(y,b);A=[y,b],f=Bo(M.pos,R.pos,N.yaw,N.pitch,il(CR,r),A),v=[...Ns(M),...R.brokenUp?[b]:Ns(R)]}else f=Xp(M.pos,fh+(i-Mn.since)/5200,4.7,-.45),v=Ns(M),A=void 0}else if(Mn.shot==="missileCut"&&a)Mr!==x?ca.set(a.state.pos.x,a.state.pos.y,a.state.pos.z):ca.lerp(a.state.pos,1-Math.exp(-10*n)),A=[{x:ca.x,y:ca.y,z:ca.z},u],f=Bo(t.pos,e.pos,en.foeYaw,en.foePitch,il(Hp,r),A),v=[A[0],...Ns(e)];else if(Mn.shot==="foeCut"||Mn.shot==="missileCut"){x="foeCut",A=[h,u];const y=il(Hp,r);y.back*=1-s.dollyAmount*ga,f=Bo(t.pos,e.pos,en.foeYaw,en.foePitch,y,A)}else{x="base";const y=UR(NR(ol),Math.max(ga,IR(Mn,i)),r);m=y.fov,f=Bo(e.pos,t.pos,en.meYaw,en.mePitch,y.params,A)}const E=GR(f,v,m,r,A);ma+=(E-ma)*(1-Math.exp(-(E>ma?10:1.2)*n));const _=Qg(f,ma,A);if(x!==Mr){const y={pos:{x:tn.x,y:tn.y,z:tn.z},look:{x:Fn.x,y:Fn.y,z:Fn.z}};yr=Mr&&!zR(y,_)?y:null,Fm=i,Om=x.startsWith("killcam")?s.killcamBlendMs:s.blendMs,Mr=x}let S=_;if(yr){const y=BR(i,Fm,Om);y>=1?yr=null:S=kR(yr,_,y)}tn.set(S.pos.x,S.pos.y,S.pos.z),Fn.set(S.look.x,S.look.y,S.look.z),ox(m,n),Lt.position.copy(tn),Lt.lookAt(Fn),Lt.updateMatrixWorld()}function IP(n,e){const t=Wa==="immersive"&&Ve!==null;t?CP(e):LP(n,e);let i=tn.distanceTo(Fn);if(t&&Ve)for(const s of Ve)i=Math.max(i,tn.distanceTo(s.pos));if(al.near=12+i*.5,al.far=al.near+125,Ra==null||Ra.position.copy(tn),Kn>0){const s=1-(mt-io)/lL;if(s<=0)Kn=0;else{const r=Kn*s,a=new L().setFromMatrixColumn(Lt.matrixWorld,0),o=new L().setFromMatrixColumn(Lt.matrixWorld,1),l=a.multiplyScalar(Math.sin(mt*.09)*r).addScaledVector(o,Math.cos(mt*.13)*r*.7);Lt.position.copy(tn).add(l),Lt.lookAt(Fn.clone().add(l))}}if(Ve)for(const{guardField:s}of Ve){if(!(s!=null&&s.mesh.visible))continue;const r=Lt.position.distanceTo(s.mesh.position);s.cameraFade.value=Ht.smoothstep(r,2.5,6)}}function LP(n,e){ox(di.fovBase,e);let t,i,s=2.4;if(Ve){const[r,a]=Ve,o=r.pos.clone().add(a.pos).multiplyScalar(.5);Ca+=(o.y-Ca)*(1-Math.exp(-1.5*e)),o.y=Ca;const l=Ri(r,a);if(Ed&&Rr){const u=(Cr?Math.atan2(Rr.pos.x-Cr.pos.x,Rr.pos.z-Cr.pos.z):0)+.9+n/5200,h=Math.min(1,Math.max(0,(n-w_)/6e3)),d=Ht.clamp(8+l*.9-h*.8,7,120);t=o.clone().add(new L(Math.sin(u)*d,3+l*.15,Math.cos(u)*d)),i=o.clone(),i.y+=.95}else if(Wi)t=ax(Math.min(1,n/Ad)).add(o),i=o.clone(),i.y+=1.05,s=7;else{const c=Math.sin(n/11e3)*.75+Math.sin(n/4700)*.18+.65,u=Ht.clamp(18+l*.55,24,120),h=u*.88,d=u*.45;t=o.clone().add(new L(Math.sin(c)*h,d,Math.cos(c)*h)),t.y+=Math.sin(n/1900)*.06,i=o.clone(),i.y+=1.05}}else t=C_.clone(),i=new L(0,1.1,0);if(tn.lerp(t,1-Math.exp(-s*e)),Fn.lerp(i,1-Math.exp(-3.2*e)),Lt.position.copy(tn),Lt.lookAt(Fn),Ve){Lt.updateMatrixWorld();for(let r=0;r<6;r++){let a=!1;for(const l of Ve){for(const c of Ns(l)){const u=c.clone().project(Lt);if(Math.abs(u.x)>.82||u.y>.82||u.y<-.88||u.z>1){a=!0;break}}if(a)break}if(!a)break;const o=tn.clone().sub(Fn).normalize();tn.addScaledVector(o,1.6),tn.y+=.2,Lt.position.copy(tn),Lt.lookAt(Fn),Lt.updateMatrixWorld()}}}function hl(n){Re.remove(n.mesh),Re.remove(n.trail),n.mesh.material.dispose(),n.trail.material.dispose(),n.glow&&(Re.remove(n.glow),n.glow.material.dispose()),n.head&&(Re.remove(n.head),n.head.material.dispose())}function i0(n){if(n.resolved)return;n.resolved=!0;const e=n.target;if(!_t||e.destroyed)return;const t=s=>ot(`${n.owner.cfg.name} の${n.label} → ${s} ${n.reasonHtml}`),i=new L(e.pos.x,e.altitude+Pt,e.pos.z);if(n.guard&&n.nearest<=zg)yt(i,10482175,4,1.2,300,3),F2(),t(`${e.cfg.name} はガードで受け流した`);else if(n.nearest<=JI){g_();const s=Math.hypot(e.vx,e.vz)>3;t(s?`${e.cfg.name} は動いて射線を外した`:"わずかに逸れた")}else t("外れた")}function PP(n,e,t,i,s){const r=n.target,a=r.guardField;if(!a||n.guardImpactShown||!r.guarding||r.brokenUp)return;const o={x:r.pos.x,y:nx(r,it)+Y_,z:r.pos.z},l=e.x-o.x,c=e.y-o.y,u=e.z-o.z;if(l*l+c*c+u*u<Ir*Ir)return;const h=sd(e,t,o,o,Ir);if(h===null||h>i)return;const d=new L(e.x+(t.x-e.x)*h,e.y+(t.y-e.y)*h,e.z+(t.z-e.z)*h);if(s&&oi(e.x,e.y,e.z,d.x,d.y,d.z,Yl))return;const p=new L(d.x-o.x,d.y-o.y,d.z-o.z).normalize();if(p.x*n.vel.x+p.y*n.vel.y+p.z*n.vel.z>=0||(n.guardImpactShown=!0,a.hits[a.nextHit].set(p.x,p.y,p.z,it*.001),a.nextHit=(a.nextHit+1)%a.hits.length,!Hs))return;const g=a.sparks[a.nextSpark];a.nextSpark=(a.nextSpark+1)%a.sparks.length,g.tex.source!==Hs.source&&g.tex.copy(Hs),Ql(g.tex,0),g.born=it,g.sprite.position.copy(d),g.sprite.scale.setScalar(g.from),g.sprite.material.opacity=g.opacity,kr.includes(g)||(Re.add(g.sprite),kr.push(g))}function DP(n,e){var c,u,h;if(e<=0)return!0;const t=n.target,i={x:n.mesh.position.x,y:n.mesh.position.y,z:n.mesh.position.z},s={x:i.x+n.vel.x*e,y:i.y+n.vel.y*e,z:i.z+n.vel.z*e};n.traveled+=Math.hypot(n.vel.x,n.vel.y,n.vel.z)*e;let r=Ks(t);const a=_t&&!t.destroyed,o=Cw(n.guard&&!Zi(t,it),t.facing,n.vel);let l=Dp(i,s,n.tgtPrev,r,a?o:-1,n.traveled);if(n.nearest=Math.min(n.nearest,id(i,s,n.tgtPrev,r).dist),n.tgtPrev=r,(l==null?void 0:l.kind)==="hit"&&F_(t,n.owner,i,n.vel,n.label)&&(r=Ks(t),n.tgtPrev=r,n.resolved=!0,l=Dp(i,s,r,r,o,n.traveled)),a&&t.guardField){const d=(l==null?void 0:l.kind)==="hit"?l.t:s.y<=0&&i.y>0?i.y/(i.y-s.y):1;PP(n,i,s,d,(l==null?void 0:l.kind)==="tower")}if((l==null?void 0:l.kind)==="hit"){hl(n),n.resolved=!0;const d=Rd(n.owner,t,p=>ot(`${n.owner.cfg.name} の${n.label} → ${p} ${n.reasonHtml}`),"projectile");return ue==null||ue.projectileEnd(St(n.owner),n.simState,d,n.nearest),d&&n.simBurst!==void 0&&(ue==null||ue.burstKill(St(n.owner),n.simBurst)),!1}if(l&&(ue==null||ue.projectileEnd(St(n.owner),n.simState,!1,n.nearest)),(l==null?void 0:l.kind)==="tower"){const d=l.obstacle,p=Math.hypot(i.x-d.x,i.z-d.z)||1,g=new L(d.x+(i.x-d.x)/p*d.r,i.y,d.z+(i.z-d.z)/p*d.r);return vs(Hs,g,340,.8,1.5,16764826),yt(g,10482175,6,1.8,300,4),hl(n),!n.resolved&&_t&&ot(`${n.owner.cfg.name} の${n.label}は障害物に阻まれた`),n.resolved=!0,!1}if(l){if(l.kind==="ground"){const d=new L(s.x,.05,s.z);vs(Hs,d,300,.7,1.2,16764826),yt(d,10482175,4,1.2,260,4)}return hl(n),i0(n),!1}return!n.resolved&&(s.x-r.x)*n.vel.x+(s.y-r.y)*n.vel.y+(s.z-r.z)*n.vel.z>0&&i0(n),n.mesh.position.set(s.x,s.y,s.z),n.trail.position.copy(n.mesh.position),n.trail.lookAt(s.x+n.vel.x,s.y+n.vel.y,s.z+n.vel.z),(c=n.glow)==null||c.position.copy(n.trail.position),(u=n.glow)==null||u.quaternion.copy(n.trail.quaternion),(h=n.head)==null||h.position.copy(n.mesh.position),!0}function NP(n,e){LL(n,e),Hi($s,t=>DP(t,e)),Hi(Tl,t=>t.until<=n?(Re.remove(t.mesh),!1):(t.mesh.material.opacity=Math.max(0,(t.until-n)/t.fadeMs)*.95,t.mesh.rotation.z-=e*7,!0)),Hi(wl,t=>t.until<=n?(Re.remove(t.mesh),!1):(t.mesh.material.opacity=Math.max(0,(t.until-n)/t.fadeMs)*.32,!0)),Hi(Rl,t=>{if(t.until<=n)return Re.remove(t.mesh),t.mesh.material.dispose(),!1;const i=1-Math.max(0,(t.until-n)/t.fadeMs);return t.mesh.scale.setScalar(t.size*(1+i*2.6)),t.mesh.material.opacity=.7*(1-i),!0}),Hi(Xa,t=>{const i=n-t.born;return i>=t.life?(Re.remove(t.mesh),t.mesh.material.dispose(),!1):(t.vel.y-=t.gravity*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.position.y<.04&&(t.mesh.position.y=.04),t.mesh.material.opacity=.95*(1-i/t.life),t.mesh.scale.setScalar(.6+.8*(i/t.life)),!0)})}function UP(){const n=it,e=(t,i)=>({inFlight:i,targetAlive:!t.destroyed,targetLamps:t.lamp.lamps,targetAttacking:Cd(t,n)});return[...$s.map(t=>e(t.target,!t.resolved)),...qs.map(t=>e(t.target,t.state.locked))]}const Gs=new Map;function FP(n,e,t){if(ut||mt<xs)return;for(const o of Gs.values())o.el.remove();Gs.clear(),xs=mt+Yc;const i=document.createElement("div");i.className=`gambit-card ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="gc-who",s.textContent=`⚙ ${n.isPlayer?"":"相手 "}${n.cfg.name}`;const r=document.createElement("div");r.className="gc-text",r.textContent=HI(e,t),i.append(s,r),i.style.visibility="hidden",i.style.animationDuration=`${Yc}ms`,zr.appendChild(i),Gs.set(n,{el:i,until:mt+Yc});const a=zI({realNow:mt,slowing:wa.active||mt<Jl,stoppedUntil:Math.max(Zl,El),lastStopAt:hh});a!==null&&(hh=mt,El=a)}const s0=new L;function OP(){if(Gs.size===0)return;const n=zr.clientWidth,e=zr.clientHeight;for(const[t,i]of Gs){if(mt>=i.until||!i.el.isConnected){i.el.remove(),Gs.delete(t);continue}s0.set(t.pos.x,t.altitude+Pt+1.6,t.pos.z).project(Lt);const s=GI(s0,n,e,{x:i.el.offsetWidth/2+6,y:i.el.offsetHeight+6});i.el.style.visibility=s.visible?"visible":"hidden",i.el.style.left=`${Math.round(s.x)}px`,i.el.style.top=`${Math.round(s.y)}px`}}const BP=new zn(1,1,1).translate(0,0,.5),zP=new an(1,12,10),Ya=new Map,Ps=new L;function kP(n){let e=Ya.get(n);if(!e){const t=()=>new ct({color:n.isPlayer?3531007:16751164,transparent:!0,opacity:0,blending:En,depthWrite:!1});e={line:new Ae(BP,t()),tip:new Ae(zP,t())},Re.add(e.line,e.tip),Ya.set(n,e)}return e}function HP(n){if(!(ut||!Ve))for(const e of Ve){const t=e.pendingAttack;let i=null;if(t&&_t&&!e.destroyed){e.doll.weaponTip.parent?e.doll.weaponTip.getWorldPosition(Ps):Ps.set(e.pos.x,e.altitude+Pt,e.pos.z);const o=t.target;i=XI(e.cfg.weapon,Ps,Ks(o),t.lockVel,{x:o.vx,y:o.vy,z:o.vz})}if(!t||!i){const o=Ya.get(e);o&&(o.line.visible=!1,o.tip.visible=!1);continue}const s=kP(e),r=WI(VI(n,t.start,e.windupUntil)),a=Math.hypot(i.x-Ps.x,i.y-Ps.y,i.z-Ps.z);s.line.position.copy(Ps),s.line.lookAt(i.x,i.y,i.z),s.line.scale.set(r.width,r.width,Math.max(.01,a)),s.line.material.opacity=r.opacity,s.tip.position.set(i.x,i.y,i.z),s.tip.scale.setScalar(r.width*2.5),s.tip.material.opacity=r.opacity,s.line.visible=!0,s.tip.visible=!0}}function GP(){wa=M_(),hh=-1/0,El=0,Gs.clear();for(const n of Ya.values())Re.remove(n.line,n.tip),n.line.material.dispose(),n.tip.material.dispose();Ya.clear()}let nu=0;function lx(n){requestAnimationFrame(lx);const e=Math.min(.1,nu>0?(n-nu)/1e3:.016);nu=n,mt=n,wa=UI(wa,_t&&Ve!==null,UP());const t=FI({realNow:n,hitstopUntil:Zl,gambitStopUntil:El,koSlowUntil:Jl,koSlowRate:oL,decisiveSlow:wa.active}),i=e*t;cx(i),bP(),IP(it,e),HP(it),OP(),$r.render(Re,Lt)}function cx(n){it+=n*1e3;const e=it;if(Wi&&e>=Ad&&(Wi=!1),_t&&Ve&&!Wi){for(const[t,i]of Ve.entries()){if(bL(i,e),RL(i,e),i.feint&&!i.feint.cut&&e>=i.feint.cutAt&&!i.destroyed){nP(i,Ve[1-t],e);continue}if(i.pendingAttack){e>=i.windupUntil&&tP(i,e);continue}if(i.destroyed||Zi(i,e))continue;const s=Ve[1-t],r=UL(i,s,e);if(r){Wm(i,s,e,r);continue}!i.duelCover&&!i.duelFlanking&&!i.heatCooling&&BL(i,s,e)||e>=i.nextActAt&&Wm(i,s,e,null)}t0(e)}if(NP(e,n),Ve){const[t,i]=Ve,s=EP.set(t.pos.x,t.altitude,t.pos.z),r=AP.set(i.pos.x,i.altitude,i.pos.z);Jm(t,i,e,n),Jm(i,t,e,n),RP(t,i,s,r),Wi||t0(e);for(const a of Ve)q_(a,e)}vL(e,n)}ut||requestAnimationFrame(lx);function ux(n,e){const t=n.evadeWin,i=e<n.rushUntil||n.dashFromRush&&e<n.dashUntil;return uI({speed:Math.hypot(n.vx,n.vy,n.vz),evadeElapsedMs:md(t,e)!==0&&t?e-t.startMs:null,jumpElapsedMs:e<n.jumpUntil?e-(n.jumpUntil-T_):null,dashElapsedMs:!n.dashFromRush&&e<n.dashUntil?e-n.dashStartAt:null,guarding:n.guarding&&!Zi(n,e),rushing:i})}function hx(n,e,t){var u,h;if(!ue||ue.hasFirstShot)return;const i=Ri(n,e),s=n.pos.x-e.pos.x,r=n.altitude-e.altitude,a=n.pos.z-e.pos.z,o=i>1e-6?(e.vx*s+e.vy*r+e.vz*a)/i:0,l=t<e.rushUntil||e.dashFromRush&&t<e.dashUntil;let c=0;if(t<e.rushUntil&&md(e.evadeWin,t)===0){const d=((u=e.engage)==null?void 0:u.kind)==="shoot"?e.engage.range:null,p=((h=to(n.cfg.weapon,n.fireBand))==null?void 0:h.max)??null;c=$g(qi(e,n),no(e.cfg.weapon,e.rangeBand,d),p)}ue.firstShotKinematics({by:St(n),distW:i,projectileSpeed:$e[n.cfg.weapon].projectileSpeed,targetClosingSpeed:o,targetRushing:l,targetTiltAngle:c})}function VP(){return Md}function WP(n,e){const t=Math.random;Math.random=ja(e);const i=new yI;try{Tt.wins=Us[n].minWins,ue=i,Md=null;const{me:s,rival:r}=ex();for(;_t&&it<v_;)cx(x_);const a=_t?null:VP();_t=!1;for(const l of $s)i.projectileEnd(St(l.owner),l.simState,!1,l.nearest);const o=i.finish({rank:n,seed:e,result:a??"timeout",durationSec:Math.round(it)/1e3,playerWeapon:s.cfg.weapon,rivalWeapon:r.cfg.weapon,rivalName:r.cfg.name,volley:{player:s.volley,rival:r.volley},lampsLeft:{player:s.lamp.lamps,rival:r.lamp.lamps}});return o.duelTactics={player:s.duelTactics,rival:r.duelTactics},pt&&(o.timeline={decisions:pt.decisions,hits:pt.hits}),o}finally{ue=null,Z_(),Math.random=t}}function r0(n){const e=document.createElement("pre");e.id="sim-results",e.textContent=JSON.stringify(n,null,2),document.body.prepend(e),window.__simResults=n,window.__simDone=!0}function XP(n){if(!n.ok){r0({version:1,params:null,error:n.error,battles:[],summary:[]});return}const e=n.params,t=document.createElement("pre");t.id="sim-progress",document.body.prepend(t);const i=[],s=r=>{if(r>=e.battles){t.textContent=`計測完了 ${e.battles}/${e.battles}`,r0({version:1,params:{...e,dtSec:x_,timeLimitSec:v_/1e3},battles:i,summary:wI(i)});return}i.push(WP(e.rank,e.seed+r>>>0)),t.textContent=`計測中 ${r+1}/${e.battles}`,window.setTimeout(()=>s(r+1),0)};t.textContent=`計測中 0/${e.battles}`,window.setTimeout(()=>s(0),0)}lh?(An("app").hidden=!0,document.body.classList.add("sim-mode"),XP(lh)):(J_(),E_());export{bl as I,wm as N,vd as W};
