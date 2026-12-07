var bx=Object.defineProperty;var Ex=(n,e,t)=>e in n?bx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ne=(n,e,t)=>Ex(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bh="187",Tx=0,Qd=1,Ax=2,fa=1,Eh=2,ra=3,hs=0,Cn=1,vn=2,Mr=0,pa=1,bi=2,ef=3,tf=4,wx=5,dr=100,Rx=101,Cx=102,Lx=103,Ix=104,Px=200,Nx=201,Dx=202,Ux=203,l0=204,c0=205,Fx=206,Ox=207,Bx=208,zx=209,kx=210,Hx=211,Gx=212,Vx=213,Wx=214,su=0,ru=1,au=2,Ca=3,ou=4,lu=5,cu=6,uu=7,u0=0,Xx=1,$x=2,Vi=0,h0=1,d0=2,f0=3,p0=4,m0=5,g0=6,_0=7,nf="attached",qx="detached",x0=300,wr=301,La=302,lc=303,cc=304,Rr=1e3,vi=1001,cl=1002,Wt=1003,v0=1004,aa=1005,fn=1006,Ko=1007,Mi=1008,zn=1009,M0=1010,y0=1011,Ia=1012,Th=1013,Ai=1014,Yn=1015,wi=1016,Ah=1017,wh=1018,Cr=1020,S0=35902,b0=35899,E0=1021,T0=1022,ii=1023,ds=1026,rs=1027,Rh=1028,Ch=1029,Ws=1030,Lh=1031,Ih=1033,Zo=33776,Jo=33777,jo=33778,Qo=33779,hu=35840,du=35841,fu=35842,pu=35843,mu=36196,gu=37492,_u=37496,xu=37488,vu=37489,ul=37490,Mu=37491,yu=37808,Su=37809,bu=37810,Eu=37811,Tu=37812,Au=37813,wu=37814,Ru=37815,Cu=37816,Lu=37817,Iu=37818,Pu=37819,Nu=37820,Du=37821,Uu=36492,Fu=36494,Ou=36495,Bu=36283,zu=36284,hl=36285,ku=36286,Yx=2200,A0=2201,Kx=2202,Pa=2300,Na=2301,uc=2302,sf=2303,pr=2400,mr=2401,dl=2402,Ph=2500,Zx=2501,Jx=0,w0=1,Hu=2,jx=3200,Gu=0,Qx=1,ss="",hn="srgb",Vn="srgb-linear",fl="linear",mt="srgb",hc=7680,ev=519,tv=512,nv=513,iv=514,R0=515,sv=516,rv=517,C0=518,L0=519,I0=35044,rf="300 es",si=2e3,Da=2001;function av(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ov(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lv(){const n=Ua("canvas");return n.style.display="block",n}const af={};function pl(...n){const e="THREE."+n.shift();console.log(e,...n)}function P0(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=P0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=P0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yr(...n){const e=n.join(" ");e in af||(af[e]=!0,Ie(...n))}function cv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const uv={[su]:su,[au]:cu,[ou]:ou,[Ca]:lu,[ru]:ru,[cu]:au,[uu]:uu,[lu]:Ca};class Ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let of=1234567;const ma=Math.PI/180,Lr=180/Math.PI;function Ri(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function Nh(n,e){return(n%e+e)%e}function hv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dv(n,e,t){return n!==e?(t-n)/(e-n):0}function ga(n,e,t){return(1-t)*n+t*e}function fv(n,e,t,i){return ga(n,e,1-Math.exp(-t*i))}function pv(n,e=1){return e-Math.abs(Nh(n,e*2)-e)}function mv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _v(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xv(n,e){return n+Math.random()*(e-n)}function vv(n){return n*(.5-Math.random())}function Mv(n){n!==void 0&&(of=n);let e=of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yv(n){return n*ma}function Sv(n){return n*Lr}function bv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ev(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function N0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tv(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*f,o*u,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dh(n,e){if(e.constructor===Float32Array)return n;const t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Uh(n,e){if(e.constructor===Float32Array)return n;const t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Mn={DEG2RAD:ma,RAD2DEG:Lr,generateUUID:Ri,clamp:it,euclideanModulo:Nh,mapLinear:hv,inverseLerp:dv,lerp:ga,damp:fv,pingpong:pv,smoothstep:mv,smootherstep:gv,randInt:_v,randFloat:xv,randFloatSpread:vv,seededRandom:Mv,degToRad:yv,radToDeg:Sv,isPowerOfTwo:bv,ceilPowerOfTwo:Ev,floorPowerOfTwo:N0,setQuaternionFromProperEuler:Tv,normalize:Uh,denormalize:Dh},Bd=class Bd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bd.prototype.isVector2=!0;let $e=Bd;class rn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],_=r[a+2],g=r[a+3];if(h!==g||l!==d||c!==f||u!==_){let m=l*d+c*f+u*_+h*g;m<0&&(d=-d,f=-f,_=-_,g=-g,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,l=l*p+d*o,c=c*p+f*o,u=u*p+_*o,h=h*p+g*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+_*o,h=h*p+g*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-o*f,e[t+2]=c*_+u*f+o*d-l*h,e[t+3]=u*_-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zd=class zd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zd.prototype.isVector3=!0;let I=zd;const dc=new I,lf=new rn,kd=class kd{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],_=i[8],g=s[0],m=s[3],p=s[6],v=s[1],E=s[4],M=s[7],R=s[2],A=s[5],x=s[8];return r[0]=a*g+o*v+l*R,r[3]=a*m+o*E+l*A,r[6]=a*p+o*M+l*x,r[1]=c*g+u*v+h*R,r[4]=c*m+u*E+h*A,r[7]=c*p+u*M+h*x,r[2]=d*g+f*v+_*R,r[5]=d*m+f*E+_*A,r[8]=d*p+f*M+_*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,_=t*h+i*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(s*c-u*i)*g,e[2]=(o*i-s*a)*g,e[3]=d*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kd.prototype.isMatrix3=!0;let ke=kd;const fc=new ke,cf=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Av(){const n={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vn]:{primaries:e,whitePoint:i,transfer:fl,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}const nt=Av();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Js;class wv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Js===void 0&&(Js=Ua("canvas")),Js.width=e.width,Js.height=e.height;const s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ua("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rv=0;class Fh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pc(s[a].image)):r.push(pc(s[a]))}else r=pc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Cv=0;const mc=new I;class on extends Ms{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,i=vi,s=vi,r=fn,a=Mi,o=ii,l=zn,c=on.DEFAULT_ANISOTROPY,u=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Ri(),this.name="",this.source=new Fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==x0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=x0;on.DEFAULT_ANISOTROPY=1;const Hd=class Hd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(f+1)/2,R=(p+1)/2,A=(u+d)/4,x=(h+g)/4,b=(_+m)/4;return E>M&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(h-g)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hd.prototype.isVector4=!0;let xt=Hd;class Lv extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Lv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class D0 extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iv extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Il=class Il{constructor(e,t,i,s,r,a,o,l,c,u,h,d,f,_,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,f,_,g,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,f,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Il().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,_=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*o,t[4]=-a*h,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,_=o*u,g=o*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=a*l,f=a*c,_=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=a*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pv,e,Nv)}lookAt(e,t,i){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ki.crossVectors(i,Un),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ki.crossVectors(i,Un)),Ki.normalize(),ho.crossVectors(Un,Ki),s[0]=Ki.x,s[4]=ho.x,s[8]=Un.x,s[1]=Ki.y,s[5]=ho.y,s[9]=Un.y,s[2]=Ki.z,s[6]=ho.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],_=i[2],g=i[6],m=i[10],p=i[14],v=i[3],E=i[7],M=i[11],R=i[15],A=s[0],x=s[4],b=s[8],S=s[12],y=s[1],C=s[5],N=s[9],F=s[13],P=s[2],z=s[6],B=s[10],k=s[14],ee=s[3],X=s[7],j=s[11],te=s[15];return r[0]=a*A+o*y+l*P+c*ee,r[4]=a*x+o*C+l*z+c*X,r[8]=a*b+o*N+l*B+c*j,r[12]=a*S+o*F+l*k+c*te,r[1]=u*A+h*y+d*P+f*ee,r[5]=u*x+h*C+d*z+f*X,r[9]=u*b+h*N+d*B+f*j,r[13]=u*S+h*F+d*k+f*te,r[2]=_*A+g*y+m*P+p*ee,r[6]=_*x+g*C+m*z+p*X,r[10]=_*b+g*N+m*B+p*j,r[14]=_*S+g*F+m*k+p*te,r[3]=v*A+E*y+M*P+R*ee,r[7]=v*x+E*C+M*z+R*X,r[11]=v*b+E*N+M*B+R*j,r[15]=v*S+E*F+M*k+R*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15],v=l*f-c*d,E=o*f-c*h,M=o*d-l*h,R=a*f-c*u,A=a*d-l*u,x=a*h-o*u;return t*(g*v-m*E+p*M)-i*(_*v-m*R+p*A)+s*(_*E-g*R+p*x)-r*(_*M-g*A+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],v=t*o-i*a,E=t*l-s*a,M=t*c-r*a,R=i*l-s*o,A=i*c-r*o,x=s*c-r*l,b=u*g-h*_,S=u*m-d*_,y=u*p-f*_,C=h*m-d*g,N=h*p-f*g,F=d*p-f*m,P=v*F-E*N+M*C+R*y-A*S+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return e[0]=(o*F-l*N+c*C)*z,e[1]=(s*N-i*F-r*C)*z,e[2]=(g*x-m*A+p*R)*z,e[3]=(d*A-h*x-f*R)*z,e[4]=(l*y-a*F-c*S)*z,e[5]=(t*F-s*y+r*S)*z,e[6]=(m*M-_*x-p*E)*z,e[7]=(u*x-d*M+f*E)*z,e[8]=(a*N-o*y+c*b)*z,e[9]=(i*y-t*N-r*b)*z,e[10]=(_*A-g*M+p*v)*z,e[11]=(h*M-u*A-f*v)*z,e[12]=(o*S-a*C-l*b)*z,e[13]=(t*C-i*S+s*b)*z,e[14]=(g*E-_*R-m*v)*z,e[15]=(u*R-h*E+d*v)*z,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,_=r*h,g=a*u,m=a*h,p=o*h,v=l*c,E=l*u,M=l*h,R=i.x,A=i.y,x=i.z;return s[0]=(1-(g+p))*R,s[1]=(f+M)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(d+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(_+E)*x,s[9]=(m-v)*x,s[10]=(1-(d+g))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=js.set(s[0],s[1],s[2]).length();const o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);const c=1/a,u=1/o,h=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=si,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let _,g;if(l)_=r/(a-r),g=a*r/(a-r);else if(o===si)_=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Da)_=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=si,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let _,g;if(l)_=1/(a-r),g=a/(a-r);else if(o===si)_=-2/(a-r),g=-(a+r)/(a-r);else if(o===Da)_=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Il.prototype.isMatrix4=!0;let We=Il;const js=new I,jn=new We,Pv=new I(0,0,0),Nv=new I(1,1,1),Ki=new I,ho=new I,Un=new I,hf=new We,df=new rn;class $i{constructor(e=0,t=0,i=0,s=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class U0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dv=0;const ff=new I,Qs=new rn,Ii=new We,fo=new I,$r=new I,Uv=new I,Fv=new rn,pf=new I(1,0,0),mf=new I(0,1,0),gf=new I(0,0,1),_f={type:"added"},Ov={type:"removed"},er={type:"childadded",child:null},gc={type:"childremoved",child:null};class Tt extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new I,t=new $i,i=new rn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ke}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new U0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fo.copy(e):fo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt($r,fo,this.up):Ii.lookAt(fo,$r,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_f),er.child=e,this.dispatchEvent(er),er.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ov),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_f),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new I(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class dt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bv={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},po={h:0,s:0,l:0};function xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ae{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Nh(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xc(a,r,e+1/3),this.g=xc(a,r,e),this.b=xc(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const i=F0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return nt.workingToColorSpace(_n.copy(this),e),Math.round(it(_n.r*255,0,255))*65536+Math.round(it(_n.g*255,0,255))*256+Math.round(it(_n.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(_n.copy(this),t);const i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=hn){nt.workingToColorSpace(_n.copy(this),e);const t=_n.r,i=_n.g,s=_n.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(po);const i=ga(Zi.h,po.h,t),s=ga(Zi.s,po.s,t),r=ga(Zi.l,po.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Ae;Ae.NAMES=F0;class Oh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=i}clone(){return new Oh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class O0 extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Qn=new I,Pi=new I,vc=new I,Ni=new I,tr=new I,nr=new I,xf=new I,Mc=new I,yc=new I,Sc=new I,bc=new xt,Ec=new xt,Tc=new xt;class ni{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qn.subVectors(s,t),Pi.subVectors(i,t),vc.subVectors(e,t);const a=Qn.dot(Qn),o=Qn.dot(Pi),l=Qn.dot(vc),c=Pi.dot(Pi),u=Pi.dot(vc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,_=(a*u-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return bc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),bc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Tc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),Pi.subVectors(e,t),Qn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Qn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ni.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;tr.subVectors(s,i),nr.subVectors(r,i),Mc.subVectors(e,i);const l=tr.dot(Mc),c=nr.dot(Mc);if(l<=0&&c<=0)return t.copy(i);yc.subVectors(e,s);const u=tr.dot(yc),h=nr.dot(yc);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(tr,a);Sc.subVectors(e,r);const f=tr.dot(Sc),_=nr.dot(Sc);if(_>=0&&f<=_)return t.copy(r);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(nr,o);const m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return xf.subVectors(r,s),o=(h-u)/(h-u+(f-_)),t.copy(s).addScaledVector(xf,o);const p=1/(m+g+d);return a=g*p,o=d*p,t.copy(i).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ai{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mo.copy(i.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),go.subVectors(this.max,qr),ir.subVectors(e.a,qr),sr.subVectors(e.b,qr),rr.subVectors(e.c,qr),Ji.subVectors(sr,ir),ji.subVectors(rr,sr),Ts.subVectors(ir,rr);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-Ts.z,Ts.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,Ts.z,0,-Ts.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-Ts.y,Ts.x,0];return!Ac(t,ir,sr,rr,go)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,ir,sr,rr,go))?!1:(_o.crossVectors(Ji,ji),t=[_o.x,_o.y,_o.z],Ac(t,ir,sr,rr,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Di=[new I,new I,new I,new I,new I,new I,new I,new I],ei=new I,mo=new ai,ir=new I,sr=new I,rr=new I,Ji=new I,ji=new I,Ts=new I,qr=new I,go=new I,_o=new I,As=new I;function Ac(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){As.fromArray(n,r);const o=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),u=i.dot(As);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const kt=new I,xo=new $e;let zv=0;class Gn extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=I0,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?Pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.array)}}class B0 extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class z0 extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const kv=new ai,Yr=new I,wc=new I;class Ci{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):kv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);const t=Yr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(wc)),this.expandByPoint(Yr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Hv=0;const Wn=new We,Rc=new Tt,ar=new I,Fn=new ai,Kr=new ai,Qt=new I;class Yt extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(av(e)?z0:B0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Fn.min,Kr.min),Fn.expandByPoint(Qt),Qt.addVectors(Fn.max,Kr.max),Fn.expandByPoint(Qt)):(Fn.expandByPoint(Kr.min),Fn.expandByPoint(Kr.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Qt.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(e,c),Qt.add(ar)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let S=0;S<i.count;S++)o[S]=new I,l[S]=new I;const u=new I,h=new I,d=new I,f=new $e,_=new $e,g=new $e,m=new I,p=new I;function v(S,y,C){c[S]=c[y]=c[C]=1,u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,S),_.fromBufferAttribute(r,y),g.fromBufferAttribute(r,C),h.sub(u),d.sub(u),_.sub(f),g.sub(f);const N=1/(_.x*g.y-g.x*_.y);isFinite(N)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(N),p.copy(d).multiplyScalar(_.x).addScaledVector(h,-g.x).multiplyScalar(N),o[S].add(m),o[y].add(m),o[C].add(m),l[S].add(p),l[y].add(p),l[C].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let S=0,y=E.length;S<y;++S){const C=E[S],N=C.start,F=C.count;for(let P=N,z=N+F;P<z;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new I,R=new I,A=new I,x=new I;function b(S){A.fromBufferAttribute(s,S),x.copy(A);const y=o[S];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),R.crossVectors(x,y);const N=R.dot(l[S])<0?-1:1;a.setXYZW(S,M.x,M.y,M.z,N)}for(let S=0,y=i.count;S<y;++S)c[S]&&b(S);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Gn(d,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=I0,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function vf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ri()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const An=new I;class Bh{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Pl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Bh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.data.array)}}const Cc=new I,Vv=new I,Wv=new ke;class ts{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Cc.subVectors(i,t).cross(Vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wv.getNormalMatrix(e),s=this.coplanarPoint(Cc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xv=0;class Ti extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=pa,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=l0,this.blendDst=c0,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ev,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ts().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ui=new I,Lc=new I,vo=new I,Mo=new I;class Nl{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lc.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),Mo.copy(this.origin).sub(Lc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(vo),o=Mo.dot(this.direction),l=-Mo.dot(vo),c=Mo.lengthSq(),u=Math.abs(1-a*a);let h,d,f,_;if(u>0)if(h=a*l-o,d=a*o-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const g=1/u;h*=g,d*=g,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Lc).addScaledVector(vo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);const i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,_=t.x-a.x,g=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,E=i.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(u);let x,b,S,y,C,N,F,P,z,B,k,ee;if(M>=R&&M>=A?(S=l,N=h,z=_,ee=p,l>=0?(x=c,b=u,y=d,C=f,F=g,P=m,B=v,k=E):(x=u,b=c,y=f,C=d,F=m,P=g,B=E,k=v)):R>=A?(S=c,N=d,z=g,ee=v,c>=0?(x=u,b=l,y=f,C=h,F=m,P=_,B=E,k=p):(x=l,b=u,y=h,C=f,F=_,P=m,B=p,k=E)):(S=u,N=f,z=m,ee=E,u>=0?(x=l,b=c,y=h,C=d,F=_,P=g,B=p,k=v):(x=c,b=l,y=d,C=h,F=g,P=_,B=v,k=p)),S===0)return null;const X=x/S,j=b/S,te=1/S,be=y-X*N,Fe=C-j*N,Y=F-X*z,me=P-j*z,ye=B-X*ee,Pe=k-j*ee,ge=ye*me-Pe*Y,Oe=be*Pe-Fe*ye,It=Y*Fe-me*be;if(s){if(ge<0||Oe<0||It<0)return null}else if((ge<0||Oe<0||It<0)&&(ge>0||Oe>0||It>0))return null;const Ce=ge+Oe+It;if(Ce===0)return null;const tt=te*(ge*N+Oe*z+It*ee);return(Ce>0?tt<0:tt>0)?null:this.at(tt/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=u0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mf=new We,ws=new Nl,yo=new Ci,yf=new I,So=new I,bo=new I,Eo=new I,Ic=new I,To=new I,Sf=new I,Ao=new I;class re extends Tt{constructor(e=new Yt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Ic.fromBufferAttribute(h,e),a?To.addScaledVector(Ic,u):To.addScaledVector(Ic.sub(t),u))}t.add(To)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(yo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(yo,yf)===null||ws.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(Mf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Mf),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,R=E;M<R;M+=3){const A=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=wo(this,p,e,i,c,u,h,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=wo(this,a,e,i,c,u,h,v,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,R=E;M<R;M+=3){const A=M,x=M+1,b=M+2;s=wo(this,p,e,i,c,u,h,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=m,E=m+1,M=m+2;s=wo(this,a,e,i,c,u,h,v,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function $v(n,e,t,i,s,r,a,o){let l;if(e.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===hs,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:n}}function wo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,So),n.getVertexPosition(l,bo),n.getVertexPosition(c,Eo);const u=$v(n,e,t,i,So,bo,Eo,Sf);if(u){const h=new I;ni.getBarycoord(Sf,So,bo,Eo,h),s&&(u.uv=ni.getInterpolatedAttribute(s,o,l,c,h,new $e)),r&&(u.uv1=ni.getInterpolatedAttribute(r,o,l,c,h,new $e)),a&&(u.normal=ni.getInterpolatedAttribute(a,o,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};ni.getNormal(So,bo,Eo,d.normal),u.face=d,u.barycoord=h}return u}const Zr=new xt,bf=new xt,Ef=new xt,qv=new xt,Tf=new We,Ro=new I,Pc=new Ci,Af=new We,Nc=new Nl;class Yv extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nf,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ci),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(s),e.ray.intersectsSphere(Pc)!==!1&&(Af.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(Af),!(this.boundingBox!==null&&Nc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qx?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;bf.fromBufferAttribute(s.attributes.skinIndex,e),Ef.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Ef.getComponent(r);if(a!==0){const o=bf.getComponent(r);Tf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(qv.copy(Zr).applyMatrix4(Tf),a)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}}class k0 extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zh extends on{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Wt,u=Wt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wf=new We,Kv=new We;class kh{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new We;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Kv;wf.multiplyMatrices(o,t[r]),wf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new kh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new zh(t,e,e,ii,Yn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new k0),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class ml extends Gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const or=new We,Rf=new We,Co=[],Cf=new ai,Zv=new We,Jr=new re,jr=new Ci;class Jv extends re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ml(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Cf.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Cf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),jr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Rf.multiplyMatrices(i,or),Jr.matrixWorld=Rf,Jr.raycast(e,Co);for(let a=0,o=Co.length;a<o;a++){const l=Co[a];l.instanceId=r,l.object=this,t.push(l)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zh(new Float32Array(s*this.count),s,this.count,Rh,Yn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rs=new Ci,jv=new $e(.5,.5),Lo=new I;class Fa{constructor(e=new ts,t=new ts,i=new ts,s=new ts,r=new ts,a=new ts){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],g=r[9],m=r[10],p=r[11],v=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,p-_,R-v).normalize(),s[1].setComponents(c+a,f+u,p+_,R+v).normalize(),s[2].setComponents(c+o,f+h,p+g,R+E).normalize(),s[3].setComponents(c-o,f-h,p-g,R-E).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,R-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-M).normalize(),t===si)s[5].setComponents(c+l,f+d,p+m,R+M).normalize();else if(t===Da)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);const t=jv.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Lo.x=s.normal.x>0?e.max.x:e.min.x,Lo.y=s.normal.y>0?e.max.y:e.min.y,Lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Lf=new We;class Hh{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fa),i[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fa),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Hh().copy(this)}}class H0 extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gl=new I,_l=new I,If=new We,Qr=new Nl,Io=new Ci,Dc=new I,Pf=new I;class Gh extends Tt{constructor(e=new Yt,t=new H0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)gl.fromBufferAttribute(t,s-1),_l.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=gl.distanceTo(_l);e.setAttribute("lineDistance",new ct(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;If.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(If);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let g=f,m=_-1;g<m;g+=c){const p=u.getX(g),v=u.getX(g+1),E=Po(this,e,Qr,l,p,v,g);E&&t.push(E)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(f),p=Po(this,e,Qr,l,g,m,_-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let g=f,m=_-1;g<m;g+=c){const p=Po(this,e,Qr,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Po(this,e,Qr,l,_-1,f,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Po(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(gl.fromBufferAttribute(o,s),_l.fromBufferAttribute(o,r),t.distanceSqToSegment(gl,_l,Dc,Pf)>i)return;Dc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Dc);if(!(c<e.near||c>e.far))return{distance:c,point:Pf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Nf=new I,Df=new I;class Qv extends Gh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Nf.fromBufferAttribute(t,s),Df.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nf.distanceTo(Df);e.setAttribute("lineDistance",new ct(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eM extends Gh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vh extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Uf=new We,Vu=new Nl,No=new Ci,Do=new I;class G0 extends Tt{constructor(e=new Yt,t=new Vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Uf.copy(s).invert(),Vu.copy(e.ray).applyMatrix4(Uf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=d,g=f;_<g;_++){const m=c.getX(_);Do.fromBufferAttribute(h,m),Ff(Do,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let _=d,g=f;_<g;_++)Do.fromBufferAttribute(h,_),Ff(Do,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ff(n,e,t,i,s,r,a){const o=Vu.distanceSqToPoint(n);if(o<t){const l=new I;Vu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class V0 extends on{constructor(e=[],t=wr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ir extends on{constructor(e,t,i=Ai,s,r,a,o=Wt,l=Wt,c,u=ds,h=1){if(u!==ds&&u!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class W0 extends Ir{constructor(e,t=Ai,i=wr,s,r,a=Wt,o=Wt,l,c=ds){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class X0 extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bt extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function _(g,m,p,v,E,M,R,A,x,b,S){const y=M/x,C=R/b,N=M/2,F=R/2,P=A/2,z=x+1,B=b+1;let k=0,ee=0;const X=new I;for(let j=0;j<B;j++){const te=j*C-F;for(let be=0;be<z;be++){const Fe=be*y-N;X[g]=Fe*v,X[m]=te*E,X[p]=P,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[p]=A>0?1:-1,u.push(X.x,X.y,X.z),h.push(be/x),h.push(1-j/b),k+=1}}for(let j=0;j<b;j++)for(let te=0;te<x;te++){const be=d+te+z*j,Fe=d+te+z*(j+1),Y=d+(te+1)+z*(j+1),me=d+(te+1)+z*j;l.push(be,Fe,me),l.push(Fe,Y,me),ee+=6}o.addGroup(f,ee,S),f+=ee,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _a extends Yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,_=i*2+r,g=s+1,m=new I,p=new I;for(let v=0;v<=_;v++){let E=0,M=0,R=0,A=0;if(v<=i){const S=v/i,y=S*Math.PI/2;M=-u-e*Math.cos(y),R=e*Math.sin(y),A=-e*Math.cos(y),E=S*h}else if(v<=i+r){const S=(v-i)/r;M=-u+S*t,R=e,A=0,E=h+S*d}else{const S=(v-i-r)/i,y=S*Math.PI/2;M=u+e*Math.sin(y),R=e*Math.cos(y),A=e*Math.sin(y),E=h+d+S*h}const x=Math.max(0,Math.min(1,E/f));let b=0;v===0?b=.5/s:v===_&&(b=-.5/s);for(let S=0;S<=s;S++){const y=S/s,C=y*Math.PI*2,N=Math.sin(C),F=Math.cos(C);p.x=-R*F,p.y=M,p.z=R*N,o.push(p.x,p.y,p.z),m.set(-R*F,A,R*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+b,x)}if(v>0){const S=(v-1)*g;for(let y=0;y<s;y++){const C=S+y,N=S+y+1,F=v*g+y,P=v*g+y+1;a.push(C,N,F),a.push(N,P,F)}}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Wh extends Yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new I,u=new $e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nn extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let _=0;const g=[],m=i/2;let p=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function v(){const M=new I,R=new I;let A=0;const x=(t-e)/i;for(let b=0;b<=r;b++){const S=[],y=b/r,C=y*(t-e)+e;for(let N=0;N<=s;N++){const F=N/s,P=F*l+o,z=Math.sin(P),B=Math.cos(P);R.x=C*z,R.y=-y*i+m,R.z=C*B,h.push(R.x,R.y,R.z),M.set(z,x,B).normalize(),d.push(M.x,M.y,M.z),f.push(F,1-y),S.push(_++)}g.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){const y=g[S][b],C=g[S+1][b],N=g[S+1][b+1],F=g[S][b+1];(e>0||S!==0)&&(u.push(y,C,F),A+=3),(t>0||S!==r-1)&&(u.push(C,N,F),A+=3)}c.addGroup(p,A,0),p+=A}function E(M){const R=_,A=new $e,x=new I;let b=0;const S=M===!0?e:t,y=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),_++;const C=_;for(let N=0;N<=s;N++){const P=N/s*l+o,z=Math.cos(P),B=Math.sin(P);x.x=S*B,x.y=m*y,x.z=S*z,h.push(x.x,x.y,x.z),d.push(0,y,0),A.x=z*.5+.5,A.y=B*.5*y+.5,f.push(A.x,A.y),_++}for(let N=0;N<s;N++){const F=R+N,P=C+N;M===!0?u.push(P,P+1,F):u.push(P+1,P,F),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _i extends nn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new _i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dl extends Yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const E=new I,M=new I,R=new I;for(let A=0;A<t.length;A+=3)f(t[A+0],E),f(t[A+1],M),f(t[A+2],R),l(E,M,R,v)}function l(v,E,M,R){const A=R+1,x=[];for(let b=0;b<=A;b++){x[b]=[];const S=v.clone().lerp(M,b/A),y=E.clone().lerp(M,b/A),C=A-b;for(let N=0;N<=C;N++)N===0&&b===A?x[b][N]=S:x[b][N]=S.clone().lerp(y,N/C)}for(let b=0;b<A;b++)for(let S=0;S<2*(A-b)-1;S++){const y=Math.floor(S/2);S%2===0?(d(x[b][y+1]),d(x[b+1][y]),d(x[b][y])):(d(x[b][y+1]),d(x[b+1][y+1]),d(x[b+1][y]))}}function c(v){const E=new I;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function u(){const v=new I;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const M=m(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;a.push(M,1-R)}_(),h()}function h(){for(let v=0;v<a.length;v+=6){const E=a[v+0],M=a[v+2],R=a[v+4],A=Math.max(E,M,R),x=Math.min(E,M,R);A>.9&&x<.1&&(E<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){const M=v*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function _(){const v=new I,E=new I,M=new I,R=new I,A=new $e,x=new $e,b=new $e;for(let S=0,y=0;S<r.length;S+=9,y+=6){v.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),A.set(a[y+0],a[y+1]),x.set(a[y+2],a[y+3]),b.set(a[y+4],a[y+5]),R.copy(v).add(E).add(M).divideScalar(3);const C=m(R);g(A,y+0,v,C),g(x,y+2,E,C),g(b,y+4,M,C)}}function g(v,E,M,R){R<0&&v.x===1&&(a[E]=v.x-1),M.x===0&&M.z===0&&(a[E]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.vertices,e.indices,e.radius,e.detail)}}class Xh extends Dl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xh(e.radius,e.detail)}}class eo extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const v=p*d-a;for(let E=0;E<c;E++){const M=E*h-r;_.push(M,-v,0),g.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const E=v+c*p,M=v+c*(p+1),R=v+1+c*(p+1),A=v+1+c*p;f.push(E,M,A),f.push(M,R,A)}this.setIndex(f),this.setAttribute("position",new ct(_,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.width,e.height,e.widthSegments,e.heightSegments)}}class to extends Yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,f=new I,_=new $e;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let g=0;g<s;g++){const m=g*(i+1);for(let p=0;p<i;p++){const v=p+m,E=v,M=v+i+1,R=v+i+2,A=v+1;o.push(E,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xt extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new I,d=new I,f=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){const v=[],E=p/i,M=a+E*o,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R);let x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const S=b/t,y=s+S*r;h.x=-A*Math.cos(y),h.y=R,h.z=A*Math.sin(y),_.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(S+x,1-E),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const E=u[p][v+1],M=u[p][v],R=u[p+1][v],A=u[p+1][v+1];(p!==0||a>0)&&f.push(E,M,A),(p!==i-1||l<Math.PI)&&f.push(M,R,A)}this.setIndex(f),this.setAttribute("position",new ct(_,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $h extends Dl{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $h(e.radius,e.detail)}}class Vt extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new I,f=new I,_=new I;for(let g=0;g<=i;g++){const m=a+g/i*o;for(let p=0;p<=s;p++){const v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),_.subVectors(f,d).normalize(),u.push(_.x,_.y,_.z),h.push(p/s),h.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){const p=(s+1)*g+m-1,v=(s+1)*(g-1)+m-1,E=(s+1)*(g-1)+m,M=(s+1)*g+m;l.push(p,v,M),l.push(v,E,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Pr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Of(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Of(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function wn(n){const e={};for(let t=0;t<n.length;t++){const i=Pr(n[t]);for(const s in i)e[s]=i[s]}return e}function Of(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tM(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $0(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const nM={clone:Pr,merge:wn};var iM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fs extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iM,this.fragmentShader=sM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=tM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new We().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rM extends fs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ps extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gu,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ci extends ps{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class aM extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class oM extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ns(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function oa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function lM(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Bf(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function cM(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}class zr{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class uM extends zr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pr,endingEnd:pr}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mr:r=e,o=2*t-i;break;case dl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mr:a=e,l=2*i-t;break;case dl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(i-t)/(s-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,E=(-1-f)*m+(1.5+f)*g+.5*_,M=f*m-f*g;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+v*a[c+R]+E*a[l+R]+M*a[h+R];return r}}class q0 extends zr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class hM extends zr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class dM extends zr{interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const _=(i-t)/(s-t),g=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*_;return r}const d=o*2,f=e-1;for(let _=0;_!==o;++_){const g=a[c+_],m=a[l+_],p=f*d+_*2,v=h[p],E=h[p+1],M=e*d+_*2,R=u[M],A=u[M+1],x=pM(i,t,v,R,s);r[_]=Y0(x,g,E,A,m)}return r}}function Y0(n,e,t,i,s){const r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function fM(n,e,t,i,s){const r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function pM(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){const o=Y0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;const l=fM(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ui{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),oa(e.settings)&&(i.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new q0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new dM(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break;case sf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return uc;case this.InterpolantFactoryMethodBezier:return sf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;oa(this.settings)&&(zf(this.settings.inTangents,e),zf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;oa(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ov(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*i,d=h-i,f=h+i;for(let _=0;_!==i;++_){const g=t[h+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function zf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function kf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Na;class kr extends ui{constructor(e,t,i){super(e,t,i)}}kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Pa;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;class K0 extends ui{constructor(e,t,i,s){super(e,t,i,s)}}K0.prototype.ValueTypeName="color";class Oa extends ui{constructor(e,t,i,s){super(e,t,i,s)}}Oa.prototype.ValueTypeName="number";class mM extends zr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)rn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Ba extends ui{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new mM(this.times,this.values,this.getValueSize(),e)}}Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;class Hr extends ui{constructor(e,t,i){super(e,t,i)}}Hr.prototype.ValueTypeName="string";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=Pa;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;class xl extends ui{constructor(e,t,i,s){super(e,t,i,s)}}xl.prototype.ValueTypeName="vector";class Wu{constructor(e="",t=-1,i=[],s=Ph){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(_M(i[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(ui.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=lM(l);l=Bf(l,1,u),c=Bf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Oa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function gM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oa;case"vector":case"vector2":case"vector3":case"vector4":return xl;case"color":return K0;case"quaternion":return Ba;case"bool":case"boolean":return kr;case"string":return Hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function _M(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=gM(n.type);if(n.times===void 0){const i=[],s=[];cM(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),oa(n.settings)&&(t.settings={inTangents:ns(n.settings.inTangents,Float32Array),outTangents:ns(n.settings.outTangents,Float32Array)}),t}const ki={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Hf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Hf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Hf(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class xM{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const vM=new xM;class Gr{constructor(e){this.manager=e!==void 0?e:vM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class MM extends Error{constructor(e,t){super(e),this.response=t}}class Z0 extends Gr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ki.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:i,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Fi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0;let g=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:E,value:M})=>{if(E)p.close();else{g+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:f});for(let A=0,x=u.length;A<x;A++){const b=u[A];b.onProgress&&b.onProgress(R)}p.enqueue(M),v()}},E=>{p.error(E)})}}});return new Response(m)}else throw new MM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{ki.add(`file:${e}`,c);const u=Fi[e];delete Fi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Fi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Fi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const lr=new WeakMap;class yM extends Gr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ki.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=lr.get(a);h===void 0&&(h=[],lr.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Ua("img");function l(){u(),t&&t(this);const h=lr.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ki.remove(`image:${e}`);const d=lr.get(this)||[];for(let f=0;f<d.length;f++){const _=d[f];_.onError&&_.onError(h)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class SM extends Gr{constructor(e){super(e)}load(e,t,i,s){const r=new on,a=new yM(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Ul extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Uc=new We,Gf=new I,Vf=new I;class qh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gf),Vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Uc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Da||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uo=new I,Fo=new rn,fi=new I;class J0 extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Fo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Uo,Fo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new I,Wf=new $e,Xf=new $e;class Rn extends J0{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Wf,Xf),t.subVectors(Xf,Wf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ma*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class bM extends qh{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Lr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class EM extends Ul{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class TM extends qh{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}}class AM extends Ul{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new TM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Yh extends J0{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wM extends qh{constructor(){super(new Yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class el extends Ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new wM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class RM extends Ul{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class xa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Fc=new WeakMap;class CM extends Gr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ki.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Fc.has(a)===!0?(s&&s(Fc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Fc.set(l,c),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cr=-90,ur=1;class Xu extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(cr,ur,e,t);s.layers=this.layers,this.add(s);const r=new Rn(cr,ur,e,t);r.layers=this.layers,this.add(r);const a=new Rn(cr,ur,e,t);a.layers=this.layers,this.add(a);const o=new Rn(cr,ur,e,t);o.layers=this.layers,this.add(o);const l=new Rn(cr,ur,e,t);l.layers=this.layers,this.add(l);const c=new Rn(cr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class LM extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class IM{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){rn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){const a=this._workIndex*r;rn.multiplyQuaternionsFlat(e,a,e,t,e,i),rn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[i+a]*s}}}const Kh="\\[\\]\\.:\\/",PM=new RegExp("["+Kh+"]","g"),Zh="[^"+Kh+"]",NM="[^"+Kh.replace("\\.","")+"]",DM=/((?:WC+[\/:])*)/.source.replace("WC",Zh),UM=/(WCOD+)?/.source.replace("WCOD",NM),FM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),OM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),BM=new RegExp("^"+DM+UM+FM+OM+"$"),zM=["material","materials","bones","map"];class kM{constructor(e,t,i){const s=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ht{constructor(e,t,i){this.path=t,this.parsedPath=i||ht.parseTrackName(t),this.node=ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ht.Composite(e,t,i):new ht(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(PM,"")}static parseTrackName(e){const t=BM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);zM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ht.Composite=kM;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class HM{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:pr,endingEnd:pr};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=A0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Zx:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Ph:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let s=this.time+e,r=this._loopCount;const a=i===Kx;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Yx){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){const s=this._interpolantSettings;i?(s.endingStart=mr,s.endingEnd=mr):(e?s.endingStart=this.zeroSlopeAtStart?mr:pr:s.endingStart=dl,t?s.endingEnd=this.zeroSlopeAtEnd?mr:pr:s.endingEnd=dl)}_scheduleFading(e,t,i){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}}const GM=new Float32Array(1);class VM extends Ms{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],f=d.name;let _=u[f];if(_!==void 0)++_.referenceCount,a[h]=_;else{if(_=a[h],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,l,f));continue}const g=t&&t._propertyBindings[h].binding.parsedPath;_=new IM(ht.create(i,f,g),d.ValueTypeName,d.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,l,f),a[h]=_}o[h].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new q0(new Float32Array(2),new Float32Array(2),1,GM),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Wu.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Ph),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new HM(this,a,t,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){const i=t||this._root,s=i.uuid,r=typeof e=="string"?Wu.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const a in i){const o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function $f(n,e,t,i){const s=WM(i);switch(t){case E0:return n*e;case Rh:return n*e/s.components*s.byteLength;case Ch:return n*e/s.components*s.byteLength;case Ws:return n*e*2/s.components*s.byteLength;case Lh:return n*e*2/s.components*s.byteLength;case T0:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case Ih:return n*e*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:case pu:return Math.max(n,16)*Math.max(e,8)/4;case hu:case fu:return Math.max(n,8)*Math.max(e,8)/2;case mu:case gu:case xu:case vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _u:case ul:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uu:case Fu:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bu:case zu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hl:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function WM(n){switch(n){case zn:case M0:return{byteLength:1,components:1};case Ia:case y0:case wi:return{byteLength:2,components:1};case Ah:case wh:return{byteLength:2,components:4};case Ai:case Th:case Yn:return{byteLength:4,components:1};case S0:case b0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function XM(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var $M=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qM=`#ifdef USE_ALPHAHASH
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
#endif`,YM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jM=`#ifdef USE_AOMAP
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
#endif`,QM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ey=`#ifdef USE_BATCHING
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
#endif`,ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ny=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ry=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,my=`#define PI 3.141592653589793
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
} // validated`,gy=`vec3 transformedNormal = objectNormal;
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
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,My=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,by=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Py=`#ifdef USE_GRADIENTMAP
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
}`,Ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Oy=`#ifdef USE_ENVMAP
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
#endif`,By=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gy=`PhysicalMaterial material;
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
#endif`,Vy=`uniform sampler2D dfgLUT;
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
}`,Wy=`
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,$y=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tS=`#if defined( USE_POINTS_UV )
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
#endif`,nS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rS=`#if defined( USE_MORPHCOLORS )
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
#endif`,aS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oS=`#ifdef USE_MORPHTARGETS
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
#endif`,lS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pS=`#ifdef USE_NORMALMAP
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
#endif`,mS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_S=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ES=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LS=`float getShadowMask() {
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
}`,IS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PS=`#ifdef USE_SKINNING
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
#endif`,NS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DS=`#ifdef USE_SKINNING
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
#endif`,US=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zS=`#ifdef USE_TRANSMISSION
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
#endif`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$S=`uniform sampler2D t2D;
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
}`,qS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YS=`uniform float backgroundBlurriness;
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
}`,KS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JS=`#include <common>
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
}`,jS=`#if DEPTH_PACKING == 3200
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
}`,QS=`#define DISTANCE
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
}`,eb=`#define DISTANCE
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`uniform float scale;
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#define LAMBERT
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define MATCAP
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
}`,ub=`#define MATCAP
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
}`,hb=`#define NORMAL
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
}`,db=`#define NORMAL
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
}`,fb=`#define PHONG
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
}`,pb=`#define PHONG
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
}`,mb=`#define STANDARD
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
}`,gb=`#define STANDARD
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
}`,_b=`#define TOON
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
}`,xb=`#define TOON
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
}`,vb=`uniform float size;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,Sb=`uniform vec3 color;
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
}`,bb=`uniform float rotation;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:$M,alphahash_pars_fragment:qM,alphamap_fragment:YM,alphamap_pars_fragment:KM,alphatest_fragment:ZM,alphatest_pars_fragment:JM,aomap_fragment:jM,aomap_pars_fragment:QM,batching_pars_vertex:ey,batching_vertex:ty,begin_vertex:ny,beginnormal_vertex:iy,bsdfs:sy,iridescence_fragment:ry,bumpmap_pars_fragment:ay,clipping_planes_fragment:oy,clipping_planes_pars_fragment:ly,clipping_planes_pars_vertex:cy,clipping_planes_vertex:uy,color_fragment:hy,color_pars_fragment:dy,color_pars_vertex:fy,color_vertex:py,common:my,defaultnormal_vertex:gy,displacementmap_pars_vertex:_y,displacementmap_vertex:xy,emissivemap_fragment:vy,emissivemap_pars_fragment:My,colorspace_fragment:yy,colorspace_pars_fragment:Sy,envmap_fragment:by,envmap_common_pars_fragment:Ey,envmap_pars_fragment:Ty,envmap_pars_vertex:Ay,envmap_physical_pars_fragment:Oy,envmap_vertex:wy,fog_vertex:Ry,fog_pars_vertex:Cy,fog_fragment:Ly,fog_pars_fragment:Iy,gradientmap_pars_fragment:Py,lightmap_pars_fragment:Ny,lights_lambert_fragment:Dy,lights_lambert_pars_fragment:Uy,lights_pars_begin:Fy,lights_toon_fragment:By,lights_toon_pars_fragment:zy,lights_phong_fragment:ky,lights_phong_pars_fragment:Hy,lights_physical_fragment:Gy,lights_physical_pars_fragment:Vy,lights_fragment_begin:Wy,lights_fragment_maps:Xy,lights_fragment_end:$y,lightprobes_pars_fragment:qy,logdepthbuf_fragment:Yy,logdepthbuf_pars_fragment:Ky,logdepthbuf_pars_vertex:Zy,logdepthbuf_vertex:Jy,map_fragment:jy,map_pars_fragment:Qy,map_particle_fragment:eS,map_particle_pars_fragment:tS,metalnessmap_fragment:nS,metalnessmap_pars_fragment:iS,morphinstance_vertex:sS,morphcolor_vertex:rS,morphnormal_vertex:aS,morphtarget_pars_vertex:oS,morphtarget_vertex:lS,normal_fragment_begin:cS,normal_fragment_maps:uS,normal_pars_fragment:hS,normal_pars_vertex:dS,normal_vertex:fS,normalmap_pars_fragment:pS,clearcoat_normal_fragment_begin:mS,clearcoat_normal_fragment_maps:gS,clearcoat_pars_fragment:_S,iridescence_pars_fragment:xS,opaque_fragment:vS,packing:MS,premultiplied_alpha_fragment:yS,project_vertex:SS,dithering_fragment:bS,dithering_pars_fragment:ES,roughnessmap_fragment:TS,roughnessmap_pars_fragment:AS,shadowmap_pars_fragment:wS,shadowmap_pars_vertex:RS,shadowmap_vertex:CS,shadowmask_pars_fragment:LS,skinbase_vertex:IS,skinning_pars_vertex:PS,skinning_vertex:NS,skinnormal_vertex:DS,specularmap_fragment:US,specularmap_pars_fragment:FS,tonemapping_fragment:OS,tonemapping_pars_fragment:BS,transmission_fragment:zS,transmission_pars_fragment:kS,uv_pars_fragment:HS,uv_pars_vertex:GS,uv_vertex:VS,worldpos_vertex:WS,background_vert:XS,background_frag:$S,backgroundCube_vert:qS,backgroundCube_frag:YS,cube_vert:KS,cube_frag:ZS,depth_vert:JS,depth_frag:jS,distance_vert:QS,distance_frag:eb,equirect_vert:tb,equirect_frag:nb,linedashed_vert:ib,linedashed_frag:sb,meshbasic_vert:rb,meshbasic_frag:ab,meshlambert_vert:ob,meshlambert_frag:lb,meshmatcap_vert:cb,meshmatcap_frag:ub,meshnormal_vert:hb,meshnormal_frag:db,meshphong_vert:fb,meshphong_frag:pb,meshphysical_vert:mb,meshphysical_frag:gb,meshtoon_vert:_b,meshtoon_frag:xb,points_vert:vb,points_frag:Mb,shadow_vert:yb,shadow_frag:Sb,sprite_vert:bb,sprite_frag:Eb},xe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},xi={basic:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:wn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:wn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:wn([xe.points,xe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:wn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:wn([xe.common,xe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:wn([xe.sprite,xe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:wn([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:wn([xe.lights,xe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};xi.physical={uniforms:wn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Oo={r:0,b:0,g:0},Tb=new We,Q0=new ke;Q0.set(-1,0,0,0,1,0,0,0,1);function Ab(n,e,t,i,s,r){const a=new Ae(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){const M=v.backgroundBlurriness>0;E=e.get(E,M)}return E}function _(v){let E=!1;const M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),E=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,E){const M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new re(new Bt(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:Pr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tb.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Q0),c.material.toneMapped=nt.getTransfer(M.colorSpace)!==mt,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new re(new eo(2,2),new fs({name:"BackgroundMaterial",uniforms:Pr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=nt.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,E){v.getRGB(Oo,$0(n)),t.buffers.color.setClear(Oo.r,Oo.g,Oo.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:_,addToRenderList:g,dispose:p}}function wb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(C,N,F,P,z){let B=!1;const k=h(C,P,F,N);r!==k&&(r=k,c(r.object)),B=f(C,P,F,z),B&&_(C,P,F,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(C,N,F,P),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,N,F,P){const z=P.wireframe===!0;let B=i[N.id];B===void 0&&(B={},i[N.id]=B);const k=C.isInstancedMesh===!0?C.id:0;let ee=B[k];ee===void 0&&(ee={},B[k]=ee);let X=ee[F.id];X===void 0&&(X={},ee[F.id]=X);let j=X[z];return j===void 0&&(j=d(l()),X[z]=j),j}function d(C){const N=[],F=[],P=[];for(let z=0;z<t;z++)N[z]=0,F[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,N,F,P){const z=r.attributes,B=N.attributes;let k=0;const ee=F.getAttributes();for(const X in ee)if(ee[X].location>=0){const te=z[X];let be=B[X];if(be===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(be=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(be=C.instanceColor)),te===void 0||te.attribute!==be||be&&te.data!==be.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function _(C,N,F,P){const z={},B=N.attributes;let k=0;const ee=F.getAttributes();for(const X in ee)if(ee[X].location>=0){let te=B[X];te===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));const be={};be.attribute=te,te&&te.data&&(be.data=te.data),z[X]=be,k++}r.attributes=z,r.attributesNum=k,r.index=P}function g(){const C=r.newAttributes;for(let N=0,F=C.length;N<F;N++)C[N]=0}function m(C){p(C,0)}function p(C,N){const F=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;F[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),z[C]!==N&&(n.vertexAttribDivisor(C,N),z[C]=N)}function v(){const C=r.newAttributes,N=r.enabledAttributes;for(let F=0,P=N.length;F<P;F++)N[F]!==C[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function E(C,N,F,P,z,B,k){k===!0?n.vertexAttribIPointer(C,N,F,z,B):n.vertexAttribPointer(C,N,F,P,z,B)}function M(C,N,F,P){g();const z=P.attributes,B=F.getAttributes(),k=N.defaultAttributeValues;for(const ee in B){const X=B[ee];if(X.location>=0){let j=z[ee];if(j===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){const te=j.normalized,be=j.itemSize,Fe=e.get(j);if(Fe===void 0)continue;const Y=Fe.buffer,me=Fe.type,ye=Fe.bytesPerElement,Pe=me===n.INT||me===n.UNSIGNED_INT||j.gpuType===Th;if(j.isInterleavedBufferAttribute){const ge=j.data,Oe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,It=j.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ce=0;Ce<X.locationSize;Ce++)p(X.location+Ce,ge.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)m(X.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ce=0;Ce<X.locationSize;Ce++)E(X.location+Ce,be/X.locationSize,me,te,Oe*ye,(It+be/X.locationSize*Ce)*ye,Pe)}else{if(j.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)p(X.location+ge,j.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<X.locationSize;ge++)m(X.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ge=0;ge<X.locationSize;ge++)E(X.location+ge,be/X.locationSize,me,te,be*ye,be/X.locationSize*ge*ye,Pe)}}else if(k!==void 0){const te=k[ee];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(X.location,te);break;case 3:n.vertexAttrib3fv(X.location,te);break;case 4:n.vertexAttrib4fv(X.location,te);break;default:n.vertexAttrib1fv(X.location,te)}}}}v()}function R(){S();for(const C in i){const N=i[C];for(const F in N){const P=N[F];for(const z in P){const B=P[z];for(const k in B)u(B[k].object),delete B[k];delete P[z]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const F in N){const P=N[F];for(const z in P){const B=P[z];for(const k in B)u(B[k].object),delete B[k];delete P[z]}}delete i[C.id]}function x(C){for(const N in i){const F=i[N];for(const P in F){const z=F[P];if(z[C.id]===void 0)continue;const B=z[C.id];for(const k in B)u(B[k].object),delete B[k];delete z[C.id]}}}function b(C){for(const N in i){const F=i[N],P=C.isInstancedMesh===!0?C.id:0,z=F[P];if(z!==void 0){for(const B in z){const k=z[B];for(const ee in k)u(k[ee].object),delete k[ee];delete z[B]}delete F[P],Object.keys(F).length===0&&delete i[N]}}}function S(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Rb(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ii&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==zn&&x!==Yn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:A}}function Lb(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ts,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const v=r?0:i,E=v*4;let M=p.clippingState||null;l.value=M,M=u(_,d,E,f);for(let R=0;R!==E;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=f;E!==g;++E,M+=4)a.copy(h[E]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}class Jh extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new V0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bt(5,5,5),r=new fs({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Mr});r.uniforms.tEquirect.value=t;const a=new re(s,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=fn),new Xu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const qf=256,Ib=3,Pb=20,eg=256,tg=16,Nb=3,Db=new I,Ub=new Ae;class vl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xu(1,10,null),this._boxMesh=new re(new Bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Db}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Ub));const m=new Xu(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qf,N0(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===La?this._setSize(e.image.length===0?qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Yf(e,!1,!1),i=Math.log2(e)-Ib;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wr||e.mapping===La?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fb(),this._integrationMaterial=Ob());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tg);for(let a=0;a<=i;a++){const o=vl.lodToRoughness(a,i);if(a>i-Nb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(eg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bb());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Yf(n,e,t){return new Jh(n,{minFilter:Mi,generateMipmaps:e,type:wi,colorSpace:Vn,depthBuffer:t})}function no(n,e,t){return new fs({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Cn,blending:Mr,depthTest:!1,depthWrite:!1})}function Fb(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eg}u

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
	`)}function Ob(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tg}},`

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
	`)}function Bb(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pb}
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
	`)}function Kf(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===lc||f===cc)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const g=new Jh(_.height);return g.fromEquirectangularTexture(n,d),e.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,_=f===lc||f===cc,g=f===wr||f===La;if(_||g){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new vl(n)),m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return _&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new vl(n)),m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===lc?d.mapping=wr:f===cc&&(d.mapping=La),d}function l(d){let f=0;const _=6;for(let g=0;g<_;g++)d[g]!==void 0&&f++;return f===_}function c(d){const f=d.target;f.removeEventListener("dispose",c);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function kb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&yr("WebGLRenderer: "+i+" extension not supported."),s}}}function Hb(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const g=r.get(_);g&&(e.remove(g),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(_){const g=_.attributes;for(const m in g)e.update(g[m],n.ARRAY_BUFFER)}function h(_){const g=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const v=g!==null?g.array.length:m.array.length/3-1,E=m.count>=65535?z0:B0,M=new E(Math.ceil(v/3)*6,1),R=M.array;if(g!==null){const x=g.array;p=g.version;for(let b=0,S=0;b<v;b+=3){const y=x[b+0],C=x[b+1],N=x[b+2];R[S++]=y,R[S++]=C,R[S++]=C,R[S++]=N,R[S++]=N,R[S++]=y}}else{p=m.version;for(let x=0,b=0;x<v;x+=3){const S=x+0,y=x+1,C=x+2;R[b++]=S,R[b++]=y,R[b++]=y,R[b++]=C,R[b++]=C,R[b++]=S}}M.version=p;const A=r.get(_);A&&e.remove(A),r.set(_,M)}function d(_){const g=r.get(_);if(g){const m=_.index;m!==null&&g.version<m.version&&h(_)}else h(_);return r.get(_)}function f(){for(const _ in s){const g=s[_].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Gb(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Vb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wb(n,e,t){const i=new WeakMap,s=new xt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let S=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),_===!0&&(E=2),g===!0&&(E=3);let M=o.attributes.position.count*E,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*R*4*h),x=new D0(A,M,R,h);x.type=Yn,x.needsUpdate=!0;const b=E*4;for(let y=0;y<h;y++){const C=m[y],N=p[y],F=v[y],P=M*R*4*y;for(let z=0;z<C.count;z++){const B=z*b;f===!0&&(s.fromBufferAttribute(C,z),A[P+B+0]=s.x,A[P+B+1]=s.y,A[P+B+2]=s.z,A[P+B+3]=0),_===!0&&(s.fromBufferAttribute(N,z),A[P+B+4]=s.x,A[P+B+5]=s.y,A[P+B+6]=s.z,A[P+B+7]=0),g===!0&&(s.fromBufferAttribute(F,z),A[P+B+8]=s.x,A[P+B+9]=s.y,A[P+B+10]=s.z,A[P+B+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new $e(M,R)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xb(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const $b={[h0]:"LINEAR_TONE_MAPPING",[d0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[p0]:"ACES_FILMIC_TONE_MAPPING",[g0]:"AGX_TONE_MAPPING",[_0]:"NEUTRAL_TONE_MAPPING",[m0]:"CUSTOM_TONE_MAPPING"};function qb(n,e,t,i,s,r){const a=new Ei(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Yt;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));const h=new rM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new re(u,h),f=new Yh(-1,1,1,-1,0,1);let _=null,g=null,m=!1,p,v=null,E=[],M=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let x=0;x<E.length;x++){const b=E[x];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){E=R,M=E.length>0&&E[0].isRenderPass===!0;const A=a.width,x=a.height;E.length>0&&o===null&&(o=new Ei(A,x,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Ei(A,x,{type:wi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&E.some(S=>S.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ir(A,x),r===!0&&(c.format=rs,c.type=Cr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let S=0;S<E.length;S++){const y=E[S];y.setSize&&y.setSize(A,x),b&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(c)}},this.begin=function(R,A){if(m||R.toneMapping===Vi&&E.length===0)return!1;if(v=A,A!==null){const x=A.width,b=A.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Vi,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=p,m=!0;let x=a,b=o;for(let S=0;S<E.length;S++){const y=E[S];y.enabled!==!1&&(y.render(R,b,x,A),y.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(_!==R.outputColorSpace||g!==R.toneMapping){_=R.outputColorSpace,g=R.toneMapping,h.defines={},nt.getTransfer(_)===mt&&(h.defines.SRGB_TRANSFER="");const S=$b[g];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(v),R.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const ng=new on,ig=new Ir(1,1),sg=new W0(1),rg=new D0,ag=new Iv,og=new V0,Jf=[],jf=[],Qf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function Vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fl(n,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function Zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function Jb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function jb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),qt(t,i)}}function Qb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),qt(t,i)}}function eE(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;Qf.set(i),n.uniformMatrix4fv(this.addr,!1,Qf),qt(t,i)}}function tE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function iE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function sE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function rE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function aE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function oE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function lE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function Ol(n){return n.version===0&&(n.compareFunction=L0,n.needsUpdate=!0),n}function cE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ol(ig):r=ng,t.setTexture2D(e||r,s)}function uE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ag,s)}function hE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ol(sg):r=og,t.setTextureCube(e||r,s)}function dE(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rg,s)}function fE(n){switch(n){case 5126:return Yb;case 35664:return Kb;case 35665:return Zb;case 35666:return Jb;case 35674:return jb;case 35675:return Qb;case 35676:return eE;case 5124:case 35670:return tE;case 35667:case 35671:return nE;case 35668:case 35672:return iE;case 35669:case 35673:return sE;case 5125:return rE;case 36294:return aE;case 36295:return oE;case 36296:return lE;case 35678:case 36198:case 36298:case 36306:case 35682:return cE;case 35679:case 36299:case 36307:return uE;case 35680:case 36300:case 36308:case 36293:return hE;case 36289:case 36303:case 36311:case 36292:return dE}}function pE(n,e){n.uniform1fv(this.addr,e)}function mE(n,e){const t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function gE(n,e){const t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function _E(n,e){const t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function xE(n,e){const t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vE(n,e){const t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ME(n,e){const t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yE(n,e){n.uniform1iv(this.addr,e)}function SE(n,e){n.uniform2iv(this.addr,e)}function bE(n,e){n.uniform3iv(this.addr,e)}function EE(n,e){n.uniform4iv(this.addr,e)}function TE(n,e){n.uniform1uiv(this.addr,e)}function AE(n,e){n.uniform2uiv(this.addr,e)}function wE(n,e){n.uniform3uiv(this.addr,e)}function RE(n,e){n.uniform4uiv(this.addr,e)}function CE(n,e,t){const i=this.cache,s=e.length,r=Fl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ol(ig):a=ng;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function LE(n,e,t){const i=this.cache,s=e.length,r=Fl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ag,r[a])}function IE(n,e,t){const i=this.cache,s=e.length,r=Fl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ol(sg):a=og;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function PE(n,e,t){const i=this.cache,s=e.length,r=Fl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rg,r[a])}function NE(n){switch(n){case 5126:return pE;case 35664:return mE;case 35665:return gE;case 35666:return _E;case 35674:return xE;case 35675:return vE;case 35676:return ME;case 5124:case 35670:return yE;case 35667:case 35671:return SE;case 35668:case 35672:return bE;case 35669:case 35673:return EE;case 5125:return TE;case 36294:return AE;case 36295:return wE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return CE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return IE;case 36289:case 36303:case 36311:case 36292:return PE}}class DE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fE(t.type)}}class UE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NE(t.type)}}class FE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Oc=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function OE(n,e,t){const i=n.name,s=i.length;for(Oc.lastIndex=0;;){const r=Oc.exec(i),a=Oc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new DE(o,n,e):new UE(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new FE(o),np(t,h)),t=h}}}class tl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);OE(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function ip(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const BE=37297;let zE=0;function kE(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const sp=new ke;function HE(n){nt._getMatrix(sp,nt.workingColorSpace,n);const e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case fl:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rp(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+kE(n.getShaderSource(e),o)}else return r}function GE(n,e){const t=HE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const VE={[h0]:"Linear",[d0]:"Reinhard",[f0]:"Cineon",[p0]:"ACESFilmic",[g0]:"AgX",[_0]:"Neutral",[m0]:"Custom"};function WE(n,e){const t=VE[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bo=new I;function XE(){nt.getLuminanceCoefficients(Bo);const n=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $E(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function qE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function la(n){return n!==""}function ap(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KE=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(n){return n.replace(KE,ZE)}function ZE(n,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $u(t)}const JE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(JE,jE)}function jE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const QE={[fa]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function e1(n){return QE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const t1={[La]:"ENVMAP_MODE_REFRACTION"};function n1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":t1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const i1={[u0]:"ENVMAP_BLENDING_MULTIPLY",[Xx]:"ENVMAP_BLENDING_MIX",[$x]:"ENVMAP_BLENDING_ADD"};function s1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":i1[n.combine]||"ENVMAP_BLENDING_NONE"}function r1(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=e1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n1(t),h=s1(t),d=$E(t),f=qE(r),_=s.createProgram();let g,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(la).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(la).join(`
`),m.length>0&&(m+=`
`)):(g=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?je.tonemapping_pars_fragment:"",t.toneMapping!==Vi?WE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,GE("linearToOutputTexel",t.outputColorSpace),XE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=$u(a),a=ap(a,t),a=op(a,t),o=$u(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+g+a,E=p+m+o,M=ip(s,s.VERTEX_SHADER,v),R=ip(s,s.FRAGMENT_SHADER,E);s.attachShader(_,M),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(y){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(R)||"",P=C.trim(),z=N.trim(),B=F.trim();let k=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,M,R);else{const X=rp(s,M,"vertex"),j=rp(s,R,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+P+`
`+X+`
`+j)}else P!==""?Ie("WebGLProgram: Program Info Log:",P):(z===""||B==="")&&(ee=!1);ee&&(y.diagnostics={runnable:k,programLog:P,vertexShader:{log:z,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(M),s.deleteShader(R),x=new tl(s,_),b=YE(s,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,BE)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zE++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=R,this}let a1=0;class o1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new l1(e),t.set(e,i)),i}}class l1{constructor(e){this.id=a1++,this.code=e,this.usedTimes=0}}function c1(n){return n===Ws||n===ul||n===hl}function u1(n,e,t,i,s,r){const a=new U0,o=new o1,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,b,S,y,C,N){const F=y.fog,P=C.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?y.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||z,B),ee=d[x.type];let X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));const j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=j!==void 0?j.length:0;let be=0;P.morphAttributes.position!==void 0&&(be=1),P.morphAttributes.normal!==void 0&&(be=2),P.morphAttributes.color!==void 0&&(be=3);let Fe,Y,me,ye;if(ee){const _e=xi[ee];Fe=_e.vertexShader,Y=_e.fragmentShader}else{Fe=x.vertexShader,Y=x.fragmentShader;const _e=o.getVertexShaderStage(x),pt=o.getFragmentShaderStage(x);o.update(x,_e,pt),me=_e.id,ye=pt.id}const Pe=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Oe=C.isInstancedMesh===!0,It=C.isBatchedMesh===!0,Ce=!!x.map,tt=!!x.matcap,Ke=!!k,He=Ke&&k.isPMREMTexture===!0,Gt=!!x.aoMap,Dt=!!x.lightMap,Kt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Ln=!!x.displacementMap,Ot=!!x.emissiveMap,In=!!x.metalnessMap,Zt=!!x.roughnessMap,En=x.anisotropy>0,O=x.clearcoat>0,Ze=x.diffuseRoughness>0,st=x.dispersion>0,ot=x.retroreflectivity>0,oe=x.iridescence>0,St=x.sheen>0,Ne=x.transmission>0,ze=En&&!!x.anisotropyMap,L=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,ie=Ze&&!!x.diffuseRoughnessMap,J=oe&&!!x.iridescenceMap,le=oe&&!!x.iridescenceThicknessMap,fe=St&&!!x.sheenColorMap,q=St&&!!x.sheenRoughnessMap,K=!!x.specularMap,ue=!!x.specularColorMap,D=!!x.specularIntensityMap,Z=Ne&&!!x.transmissionMap,$=Ne&&!!x.thicknessMap,he=!!x.gradientMap,ae=!!x.alphaMap,ce=x.alphaTest>0,Le=!!x.alphaHash,Je=!!x.extensions;let se=Vi;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(se=n.toneMapping);const De=He?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qe={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:Y,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:It,batchingColor:It&&C._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&C.instanceColor!==null,instancingMorph:Oe&&C.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:tt,envMap:Ke,envMapMode:Ke&&k.mapping,envMapPMREM:He,envMapMaxLod:He?De.length-1:null,envMapSize:He?De[0].width:null,aoMap:Gt,lightMap:Dt,bumpMap:Kt,normalMap:yt,displacementMap:Ln,emissiveMap:Ot,normalMapObjectSpace:yt&&x.normalMapType===Qx,normalMapTangentSpace:yt&&x.normalMapType===Gu,packedNormalMap:yt&&x.normalMapType===Gu&&c1(x.normalMap.format),metalnessMap:In,roughnessMap:Zt,anisotropy:En,anisotropyMap:ze,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Ze,diffuseRoughnessMap:ie,dispersion:st,retroreflection:ot,iridescence:oe,iridescenceMap:J,iridescenceThicknessMap:le,sheen:St,sheenColorMap:fe,sheenRoughnessMap:q,specularMap:K,specularColorMap:ue,specularIntensityMap:D,transmission:Ne,transmissionMap:Z,thicknessMap:$,gradientMap:he,opaque:x.transparent===!1&&x.blending===pa&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Le,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:Gt&&f(x.aoMap.channel),lightMapUv:Dt&&f(x.lightMap.channel),bumpMapUv:Kt&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:Ln&&f(x.displacementMap.channel),emissiveMapUv:Ot&&f(x.emissiveMap.channel),metalnessMapUv:In&&f(x.metalnessMap.channel),roughnessMapUv:Zt&&f(x.roughnessMap.channel),anisotropyMapUv:ze&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ue&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:Z&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(yt||En),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ce||ae),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function g(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const S in x.defines)b.push(S),b.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const b=d[x.type];let S;if(b){const y=xi[b];S=nM.clone(y.uniforms)}else S=x.uniforms;return S}function E(x,b){let S=u.get(b);return S!==void 0?++S.usedTimes:(S=new r1(n,b,x,s),c.push(S),u.set(b,S)),S}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function h1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function d1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function up(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hp(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,g,m,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=_,v.materialVariant=a(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,f,_,g,m,p,v){v.reversedDepth===!0&&(m=-m);const E=o(d,f,_,g,m,p);_.transmission>0?i.push(E):_.transparent===!0?s.push(E):t.push(E)}function c(d,f,_,g,m,p){const v=o(d,f,_,g,m,p);_.transmission>0?i.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||d1),i.length>1&&i.sort(f||up),s.length>1&&s.sort(f||up)}function h(){for(let d=e,f=n.length;d<f;d++){const _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function f1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new hp,n.set(i,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function p1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ae};break;case"SpotLight":t={position:new I,direction:new I,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function m1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let g1=0;function _1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function x1(n){const e=new p1,t=m1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,r=new We,a=new We;function o(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,v=0,E=0,M=0,R=0,A=0,x=0,b=0,S=0,y=0;c.sort(_1);for(let N=0,F=c.length;N<F;N++){const P=c[N],z=P.color,B=P.intensity,k=P.distance;let ee=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ws?ee=P.shadow.map.texture:ee=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=z.r*B,h+=z.g*B,d+=z.b*B;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],B);y++}else if(P.isSunLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[_]=te,i.sunShadowMap[_]=ee;const be=j.getViewportCount();for(let Fe=0;Fe<be;Fe++)i.sunShadowMatrix[g+Fe]=j.getMatrix(Fe),i.sunShadowCascade[g+Fe]=j._cascadeData[Fe];g+=be,_++}i.sun[f]=X,f++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=ee,i.directionalShadowMatrix[m]=P.shadow.matrix,R++}i.directional[m]=X,m++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(z).multiplyScalar(B),X.distance=k,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[v]=X;const j=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,j.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[v]=j.matrix,P.castShadow){const te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=ee,x++}v++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(z).multiplyScalar(B),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=X,E++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const j=P.shadow,te=t.get(P);te.shadowIntensity=j.intensity,te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,te.shadowCameraNear=j.camera.near,te.shadowCameraFar=j.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=ee,i.pointShadowMatrix[p]=P.shadow.matrix,A++}i.point[p]=X,p++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(B),X.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[M]=X,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==E||C.hemiLength!==M||C.numSunShadows!==_||C.numDirectionalShadows!==R||C.numPointShadows!==A||C.numSpotShadows!==x||C.numSpotMaps!==b||C.numLightProbes!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=p,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=y,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=E,C.hemiLength=M,C.numSunShadows=_,C.numDirectionalShadows=R,C.numPointShadows=A,C.numSpotShadows=x,C.numSpotMaps=b,C.numLightProbes=y,i.version=g1++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0,m=0;const p=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){const M=c[v];if(M.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),h++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(M.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),_++}else if(M.isRectAreaLight){const R=i.rectArea[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function dp(n){const e=new x1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function v1(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new dp(n),e.set(s,[o])):r>=a.length?(o=new dp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`,S1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],b1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],fp=new We,ea=new I,Bc=new I;function E1(n,e,t){let i=new Fa;const s=new $e,r=new $e,a=new xt,o=new aM,l=new oM,c={},u=t.maxTextureSize,h={[hs]:Cn,[Cn]:hs,[vn]:vn},d=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:M1,fragmentShader:y1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Yt;_.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new re(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let p=this.type;this.render=function(A,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Eh&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);const S=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Mr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==this.type;F&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=A.length;P<z;P++){const B=A[P],k=B.shadow;if(k===void 0){Ie("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const ee=k.getFrameExtents();s.multiply(ee),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,k.mapSize.y=r.y));const X=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ra){if(B.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ei(s.x,s.y,{format:Ws,type:wi,minFilter:fn,magFilter:fn,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Ir(s.x,s.y,Yn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=ds,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Wt,k.map.depthTexture.magFilter=Wt}else B.isPointLight?(k.map=new Jh(s.x),k.map.depthTexture=new W0(s.x,Ai)):(k.map=new Ei(s.x,s.y),k.map.depthTexture=new Ir(s.x,s.y,Ai)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=ds,this.type===fa?(k.map.depthTexture.compareFunction=X?C0:R0,k.map.depthTexture.minFilter=fn,k.map.depthTexture.magFilter=fn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Wt,k.map.depthTexture.magFilter=Wt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,b);const te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let be=0;be<j;be++){const Fe=k.getCamera(be);if(B.isPointLight){const Y=k.camera,me=k.matrix,ye=B.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),ea.setFromMatrixPosition(B.matrixWorld),Y.position.copy(ea),Bc.copy(Y.position),Bc.add(S1[be]),Y.up.copy(b1[be]),Y.lookAt(Bc),Y.updateMatrixWorld(),me.makeTranslation(-ea.x,-ea.y,-ea.z),fp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(fp,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,be),n.clear();else{be===0&&(n.setRenderTarget(k.map),n.clear());const Y=k.getViewport(be);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}i=k.getFrustum(be),M(x,b,Fe,B,te,this.type)}k.isPointLightShadow!==!0&&this.type===ra&&v(k,b),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,C)};function v(A,x){const b=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ei(s.x,s.y,{format:Ws,type:wi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,b,f,g,null)}function E(A,x,b,S){let y=null;const C=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const N=y.uuid,F=x.uuid;let P=c[N];P===void 0&&(P={},c[N]=P);let z=P[F];z===void 0&&(z=y.clone(),P[F]=z,x.addEventListener("dispose",R)),y=z}if(y.visible=x.visible,y.wireframe=x.wireframe,S===ra?y.side=x.shadowSide!==null?x.shadowSide:x.side:y.side=x.shadowSide!==null?x.shadowSide:h[x.side],y.alphaMap=x.alphaMap,y.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,y.map=x.map,y.clipShadows=x.clipShadows,y.clippingPlanes=x.clippingPlanes,y.clipIntersection=x.clipIntersection,y.displacementMap=x.displacementMap,y.displacementScale=x.displacementScale,y.displacementBias=x.displacementBias,y.wireframeLinewidth=x.wireframeLinewidth,y.linewidth=x.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=b}return y}function M(A,x,b,S,y,C){if(A.visible===!1)return;if(A.layers.test(y)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===ra)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const P=e.update(A),z=A.material;if(Array.isArray(z)){const B=P.groups;for(let k=0,ee=B.length;k<ee;k++){const X=B[k],j=z[X.materialIndex];if(j&&j.visible){const te=E(A,j,S,C);A.onBeforeShadow(n,A,x,b,P,te,X),n.renderBufferDirect(b,null,P,te,A,X),A.onAfterShadow(n,A,x,b,P,te,X)}}}else if(z.visible){const B=E(A,z,S,C);A.onBeforeShadow(n,A,x,b,P,B,null),n.renderBufferDirect(b,null,P,B,A,null),A.onAfterShadow(n,A,x,b,P,B,null)}}const F=A.children;for(let P=0,z=F.length;P<z;P++)M(F[P],x,b,S,y,C)}function R(A){A.target.removeEventListener("dispose",R);for(const b in c){const S=c[b],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function T1(n,e){function t(){let D=!1;const Z=new xt;let $=null;const he=new xt(0,0,0,0);return{setMask:function(ae){$!==ae&&!D&&(n.colorMask(ae,ae,ae,ae),$=ae)},setLocked:function(ae){D=ae},setClear:function(ae,ce,Le,Je,se){se===!0&&(ae*=Je,ce*=Je,Le*=Je),Z.set(ae,ce,Le,Je),he.equals(Z)===!1&&(n.clearColor(ae,ce,Le,Je),he.copy(Z))},reset:function(){D=!1,$=null,he.set(-1,0,0,0)}}}function i(){let D=!1,Z=!1,$=null,he=null,ae=null;return{setReversed:function(ce){if(Z!==ce){const Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Z=ce;const Je=ae;ae=null,this.setClear(Je)}},getReversed:function(){return Z},setTest:function(ce){ce?ge(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(ce){$!==ce&&!D&&(n.depthMask(ce),$=ce)},setFunc:function(ce){if(Z&&(ce=uv[ce]),he!==ce){switch(ce){case su:n.depthFunc(n.NEVER);break;case ru:n.depthFunc(n.ALWAYS);break;case au:n.depthFunc(n.LESS);break;case Ca:n.depthFunc(n.LEQUAL);break;case ou:n.depthFunc(n.EQUAL);break;case lu:n.depthFunc(n.GEQUAL);break;case cu:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ce}},setLocked:function(ce){D=ce},setClear:function(ce){ae!==ce&&(ae=ce,Z&&(ce=1-ce),n.clearDepth(ce))},reset:function(){D=!1,$=null,he=null,ae=null,Z=!1}}}function s(){let D=!1,Z=null,$=null,he=null,ae=null,ce=null,Le=null,Je=null,se=null;return{setTest:function(De){D||(De?ge(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(De){Z!==De&&!D&&(n.stencilMask(De),Z=De)},setFunc:function(De,qe,_e){($!==De||he!==qe||ae!==_e)&&(n.stencilFunc(De,qe,_e),$=De,he=qe,ae=_e)},setOp:function(De,qe,_e){(ce!==De||Le!==qe||Je!==_e)&&(n.stencilOp(De,qe,_e),ce=De,Le=qe,Je=_e)},setLocked:function(De){D=De},setClear:function(De){se!==De&&(n.clearStencil(De),se=De)},reset:function(){D=!1,Z=null,$=null,he=null,ae=null,ce=null,Le=null,Je=null,se=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,_=[],g=null,m=!1,p=null,v=null,E=null,M=null,R=null,A=null,x=null,b=new Ae(0,0,0),S=0,y=!1,C=null,N=null,F=null,P=null,z=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ee=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=ee>=2);let j=null,te={};const be=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Y=new xt().fromArray(be),me=new xt().fromArray(Fe);function ye(D,Z,$,he){const ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(D,ce),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<$;Le++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Z+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}const Pe={};Pe[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(Ca),Kt(!1),yt(Qd),ge(n.CULL_FACE),Gt(Mr);function ge(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Oe(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function It(D,Z){return d[D]!==Z?(n.bindFramebuffer(D,Z),d[D]=Z,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Z),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ce(D,Z){let $=_,he=!1;if(D){$=f.get(Z),$===void 0&&($=[],f.set(Z,$));const ae=D.textures;if($.length!==ae.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Le=ae.length;ce<Le;ce++)$[ce]=n.COLOR_ATTACHMENT0+ce;$.length=ae.length,he=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,he=!0);he&&n.drawBuffers($)}function tt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const Ke={[dr]:n.FUNC_ADD,[Rx]:n.FUNC_SUBTRACT,[Cx]:n.FUNC_REVERSE_SUBTRACT};Ke[Lx]=n.MIN,Ke[Ix]=n.MAX;const He={[Px]:n.ZERO,[Nx]:n.ONE,[Dx]:n.SRC_COLOR,[l0]:n.SRC_ALPHA,[kx]:n.SRC_ALPHA_SATURATE,[Bx]:n.DST_COLOR,[Fx]:n.DST_ALPHA,[Ux]:n.ONE_MINUS_SRC_COLOR,[c0]:n.ONE_MINUS_SRC_ALPHA,[zx]:n.ONE_MINUS_DST_COLOR,[Ox]:n.ONE_MINUS_DST_ALPHA,[Hx]:n.CONSTANT_COLOR,[Gx]:n.ONE_MINUS_CONSTANT_COLOR,[Vx]:n.CONSTANT_ALPHA,[Wx]:n.ONE_MINUS_CONSTANT_ALPHA};function Gt(D,Z,$,he,ae,ce,Le,Je,se,De){if(D===Mr){m===!0&&(Oe(n.BLEND),m=!1);return}if(m===!1&&(ge(n.BLEND),m=!0),D!==wx){if(D!==p||De!==y){if((v!==dr||R!==dr)&&(n.blendEquation(n.FUNC_ADD),v=dr,R=dr),De)switch(D){case pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bi:n.blendFunc(n.ONE,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ef:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}E=null,M=null,A=null,x=null,b.set(0,0,0),S=0,p=D,y=De}return}ae=ae||Z,ce=ce||$,Le=Le||he,(Z!==v||ae!==R)&&(n.blendEquationSeparate(Ke[Z],Ke[ae]),v=Z,R=ae),($!==E||he!==M||ce!==A||Le!==x)&&(n.blendFuncSeparate(He[$],He[he],He[ce],He[Le]),E=$,M=he,A=ce,x=Le),(Je.equals(b)===!1||se!==S)&&(n.blendColor(Je.r,Je.g,Je.b,se),b.copy(Je),S=se),p=D,y=!1}function Dt(D,Z){D.side===vn?Oe(n.CULL_FACE):ge(n.CULL_FACE);let $=D.side===Cn;Z&&($=!$),Kt($),D.blending===pa&&D.transparent===!1?Gt(Mr):Gt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(D){C!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),C=D)}function yt(D){D!==Tx?(ge(n.CULL_FACE),D!==N&&(D===Qd?n.cullFace(n.BACK):D===Ax?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),N=D}function Ln(D){D!==F&&(k&&n.lineWidth(D),F=D)}function Ot(D,Z,$){D?(ge(n.POLYGON_OFFSET_FILL),(P!==Z||z!==$)&&(P=Z,z=$,a.getReversed()&&(Z=-Z,$=-$),n.polygonOffset(Z,$))):Oe(n.POLYGON_OFFSET_FILL)}function In(D){D?ge(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function Zt(D){D===void 0&&(D=n.TEXTURE0+B-1),j!==D&&(n.activeTexture(D),j=D)}function En(D,Z,$){$===void 0&&(j===null?$=n.TEXTURE0+B-1:$=j);let he=te[$];he===void 0&&(he={type:void 0,texture:void 0},te[$]=he),(he.type!==D||he.texture!==Z)&&(j!==$&&(n.activeTexture($),j=$),n.bindTexture(D,Z||Pe[D]),he.type=D,he.texture=Z)}function O(){const D=te[j];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ze(){try{n.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ot(){try{n.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function oe(){try{n.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ze(){try{n.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function L(){try{n.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function T(){try{n.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ie(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function J(D,Z){h[D]!==Z&&(n.pixelStorei(D,Z),h[D]=Z)}function le(D){Y.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function fe(D){me.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),me.copy(D))}function q(D,Z){let $=c.get(Z);$===void 0&&($=new WeakMap,c.set(Z,$));let he=$.get(D);he===void 0&&(he=n.getUniformBlockIndex(Z,D.name),n.uniformBlockBinding(Z,he,he),$.set(D,he))}function K(D,Z,$){const ae=c.get(Z).get(D);l[ae]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,$),l[ae]=$)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,te={},d={},l={},f=new WeakMap,_=[],g=null,m=!1,p=null,v=null,E=null,M=null,R=null,A=null,x=null,b=new Ae(0,0,0),S=0,y=!1,C=null,N=null,F=null,P=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Oe,bindFramebuffer:It,drawBuffers:Ce,useProgram:tt,setBlending:Gt,setMaterial:Dt,setFlipSided:Kt,setCullFace:yt,setLineWidth:Ln,setPolygonOffset:Ot,setScissorTest:In,activeTexture:Zt,bindTexture:En,unbindTexture:O,compressedTexImage2D:Ze,compressedTexImage3D:st,texImage2D:T,texImage3D:G,pixelStorei:J,getParameter:ie,updateUBOMapping:q,uniformBlockBinding:K,texStorage2D:ze,texStorage3D:L,texSubImage2D:ot,texSubImage3D:oe,compressedTexSubImage2D:St,compressedTexSubImage3D:Ne,scissor:le,viewport:fe,reset:ue}}function A1(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,h=new Set;let d;const f=new WeakMap,_=new Set,g=new FinalizationRegistry(L=>_.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return m?new OffscreenCanvas(L,T):Ua("canvas")}function v(L,T,G){let ie=1;const J=ze(L);if((J.width>G||J.height>G)&&(ie=G/Math.max(J.width,J.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const le=Math.floor(ie*J.width),fe=Math.floor(ie*J.height);d===void 0&&(d=p(le,fe));const q=T?p(le,fe):d;return q.width=le,q.height=fe,q.getContext("2d").drawImage(L,0,0,le,fe),Ie("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+fe+")."),q}else return"data"in L&&Ie("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function E(L){return L.generateMipmaps}function M(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(L,T,G,ie,J,le=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===n.RED&&(G===n.FLOAT&&(q=n.R32F),G===n.HALF_FLOAT&&(q=n.R16F),G===n.UNSIGNED_BYTE&&(q=n.R8),G===n.UNSIGNED_SHORT&&fe&&(q=fe.R16_EXT),G===n.SHORT&&fe&&(q=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.R8UI),G===n.UNSIGNED_SHORT&&(q=n.R16UI),G===n.UNSIGNED_INT&&(q=n.R32UI),G===n.BYTE&&(q=n.R8I),G===n.SHORT&&(q=n.R16I),G===n.INT&&(q=n.R32I)),T===n.RG&&(G===n.FLOAT&&(q=n.RG32F),G===n.HALF_FLOAT&&(q=n.RG16F),G===n.UNSIGNED_BYTE&&(q=n.RG8),G===n.UNSIGNED_SHORT&&fe&&(q=fe.RG16_EXT),G===n.SHORT&&fe&&(q=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RG8UI),G===n.UNSIGNED_SHORT&&(q=n.RG16UI),G===n.UNSIGNED_INT&&(q=n.RG32UI),G===n.BYTE&&(q=n.RG8I),G===n.SHORT&&(q=n.RG16I),G===n.INT&&(q=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(q=n.RGB16UI),G===n.UNSIGNED_INT&&(q=n.RGB32UI),G===n.BYTE&&(q=n.RGB8I),G===n.SHORT&&(q=n.RGB16I),G===n.INT&&(q=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),G===n.UNSIGNED_INT&&(q=n.RGBA32UI),G===n.BYTE&&(q=n.RGBA8I),G===n.SHORT&&(q=n.RGBA16I),G===n.INT&&(q=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_SHORT&&fe&&(q=fe.RGB16_EXT),G===n.SHORT&&fe&&(q=fe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),T===n.RGBA){const K=le?fl:nt.getTransfer(J);G===n.FLOAT&&(q=n.RGBA32F),G===n.HALF_FLOAT&&(q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(q=K===mt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&fe&&(q=fe.RGBA16_EXT),G===n.SHORT&&fe&&(q=fe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(L,T){let G;return L?T===null||T===Ai||T===Cr?G=n.DEPTH24_STENCIL8:T===Yn?G=n.DEPTH32F_STENCIL8:T===Ia&&(G=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ai||T===Cr?G=n.DEPTH_COMPONENT24:T===Yn?G=n.DEPTH_COMPONENT32F:T===Ia&&(G=n.DEPTH_COMPONENT16),G}function b(L,T){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wt&&L.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){const T=new WeakRef(L);i.get(L).__ref=T,_.add(T),g.register(L,T,T)}function y(L){const T=i.get(L).__ref;T!==void 0&&(_.delete(T),g.unregister(T))}function C(L){F(L.target)}function N(L){P(L.target)}function F(L){L.removeEventListener("dispose",C),y(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function P(L){L.removeEventListener("dispose",N),y(L),ee(L)}function z(){for(const L of _){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):F(T))}_.clear(),h.clear()}function B(L){const T=i.get(L);if(T.__webglInit===void 0)return;const G=L.source,ie=f.get(G);if(ie){const J=ie[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(L),Object.keys(ie).length===0&&f.delete(G)}i.remove(L)}function k(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const G=L.source,ie=f.get(G);delete ie[T.__cacheKey],a.memory.textures--}function ee(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const G=L.depthTexture;if(G&&G.renderTarget===L&&F(G),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let le=0;le<T.__webglFramebuffer[J].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[J][le]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=L.textures;for(let J=0,le=ie.length;J<le;J++){const fe=i.get(ie[J]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ie[J])}i.remove(L)}let X=0;function j(){X=0}function te(){return X}function be(L){X=L}function Fe(){const L=X;return L>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function Y(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function me(L,T){const G=i.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const ie=L.image;if(ie===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(G,L,T);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function ye(L,T){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Dt(G,L,T);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function Pe(L,T){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){Dt(G,L,T);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function ge(L,T){const G=i.get(L);if(L.version>0&&G.__version!==L.version){Kt(G,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}const Oe={[Rr]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},It={[Wt]:n.NEAREST,[v0]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Ko]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},Ce={[tv]:n.NEVER,[L0]:n.ALWAYS,[nv]:n.LESS,[R0]:n.LEQUAL,[iv]:n.EQUAL,[C0]:n.GEQUAL,[sv]:n.GREATER,[rv]:n.NOTEQUAL};function tt(L,T){if(T.type===Yn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===Ko||T.magFilter===aa||T.magFilter===Mi||T.minFilter===fn||T.minFilter===Ko||T.minFilter===aa||T.minFilter===Mi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Oe[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Oe[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Oe[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,It[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,It[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Wt||T.minFilter!==aa&&T.minFilter!==Mi||T.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(L,T){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C),S(T));const ie=T.source;let J=f.get(ie);J===void 0&&(J={},f.set(ie,J));const le=Y(T);if(le!==L.__cacheKey){J[le]===void 0&&(J[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),J[le].usedTimes++;const fe=J[L.__cacheKey];fe!==void 0&&(J[L.__cacheKey].usedTimes--,fe.usedTimes===0&&k(T)),L.__cacheKey=le,L.__webglTexture=J[le].texture}return G}function He(L,T,G){return Math.floor(Math.floor(L/G)/T)}function Gt(L,T,G,ie){const le=L.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,ie,T.data);else{le.sort((D,Z)=>D.start-Z.start);let fe=0;for(let D=1;D<le.length;D++){const Z=le[fe],$=le[D],he=Z.start+Z.count,ae=He($.start,T.width,4),ce=He(Z.start,T.width,4);$.start<=he+1&&ae===ce&&He($.start+$.count-1,T.width,4)===ae?Z.count=Math.max(Z.count,$.start+$.count-Z.start):(++fe,le[fe]=$)}le.length=fe+1;const q=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let D=0,Z=le.length;D<Z;D++){const $=le[D],he=Math.floor($.start/4),ae=Math.ceil($.count/4),ce=he%T.width,Le=Math.floor(he/T.width),Je=ae,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ce,Le,Je,se,G,ie,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Dt(L,T,G){let ie=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=n.TEXTURE_3D);const J=Ke(L,T),le=T.source;t.bindTexture(ie,L.__webglTexture,n.TEXTURE0+G);const fe=i.get(le);if(le.version!==fe.__version||J===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const se=nt.getPrimaries(nt.workingColorSpace),De=T.colorSpace===ss?null:nt.getPrimaries(T.colorSpace),qe=T.colorSpace===ss||se===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let K=v(T.image,!1,s.maxTextureSize);K=Ne(T,K);const ue=r.convert(T.format,T.colorSpace),D=r.convert(T.type);let Z=A(T.internalFormat,ue,D,T.normalized,T.colorSpace,T.isVideoTexture);tt(ie,T);let $;const he=T.mipmaps,ae=T.isVideoTexture!==!0,ce=fe.__version===void 0||J===!0,Le=le.dataReady,Je=b(T,K);if(T.isDepthTexture)Z=x(T.format===rs,T.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,Z,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,Z,K.width,K.height,0,ue,D,null));else if(T.isDataTexture)if(he.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Je,Z,he[0].width,he[0].height);for(let se=0,De=he.length;se<De;se++)$=he[se],ae?Le&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,ue,D,$.data):t.texImage2D(n.TEXTURE_2D,se,Z,$.width,$.height,0,ue,D,$.data);T.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Je,Z,K.width,K.height),Le&&Gt(T,K,ue,D)):t.texImage2D(n.TEXTURE_2D,0,Z,K.width,K.height,0,ue,D,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,Z,he[0].width,he[0].height,K.depth);for(let se=0,De=he.length;se<De;se++)if($=he[se],T.format!==ii)if(ue!==null)if(ae){if(Le)if(T.layerUpdates.size>0){const qe=$f($.width,$.height,T.format,T.type);for(const _e of T.layerUpdates){const pt=$.data.subarray(_e*qe/$.data.BYTES_PER_ELEMENT,(_e+1)*qe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,_e,$.width,$.height,1,ue,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,K.depth,ue,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Z,$.width,$.height,K.depth,0,$.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,K.depth,ue,D,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Z,$.width,$.height,K.depth,0,ue,D,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Je,Z,he[0].width,he[0].height);for(let se=0,De=he.length;se<De;se++)$=he[se],T.format!==ii?ue!==null?ae?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,ue,$.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Z,$.width,$.height,0,$.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Le&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,ue,D,$.data):t.texImage2D(n.TEXTURE_2D,se,Z,$.width,$.height,0,ue,D,$.data)}else if(T.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,Z,K.width,K.height,K.depth),Le)if(T.layerUpdates.size>0){const se=$f(K.width,K.height,T.format,T.type);for(const De of T.layerUpdates){const qe=K.data.subarray(De*se/K.data.BYTES_PER_ELEMENT,(De+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,K.width,K.height,1,ue,D,qe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,D,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,ue,D,K.data);else if(T.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Je,Z,K.width,K.height,K.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,D,K.data)):t.texImage3D(n.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,ue,D,K.data);else if(T.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Je,Z,K.width,K.height);else{let se=K.width,De=K.height;for(let qe=0;qe<Je;qe++)t.texImage2D(n.TEXTURE_2D,qe,Z,se,De,0,ue,D,null),se>>=1,De>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),K.parentNode!==se){se.appendChild(K),h.add(T),se.onpaint=De=>{const qe=De.changedElements;for(const _e of h)qe.includes(_e.image)&&(_e.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{const qe=n.RGBA,_e=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,_e,pt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&ce){const se=ze(he[0]);t.texStorage2D(n.TEXTURE_2D,Je,Z,se.width,se.height)}for(let se=0,De=he.length;se<De;se++)$=he[se],ae?Le&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ue,D,$):t.texImage2D(n.TEXTURE_2D,se,Z,ue,D,$);T.generateMipmaps=!1}else if(ae){if(ce){const se=ze(K);t.texStorage2D(n.TEXTURE_2D,Je,Z,se.width,se.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,D,K)}else t.texImage2D(n.TEXTURE_2D,0,Z,ue,D,K);E(T)&&T.mipmapsAutoUpdate===!0&&M(ie),fe.__version=le.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Kt(L,T,G){if(T.image.length!==6)return;const ie=Ke(L,T),J=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);const le=i.get(J);if(J.version!==le.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);const fe=nt.getPrimaries(nt.workingColorSpace),q=T.colorSpace===ss?null:nt.getPrimaries(T.colorSpace),K=T.colorSpace===ss||fe===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ue=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,Z=[];for(let _e=0;_e<6;_e++)!ue&&!D?Z[_e]=v(T.image[_e],!0,s.maxCubemapSize):Z[_e]=D?T.image[_e].image:T.image[_e],Z[_e]=Ne(T,Z[_e]);const $=Z[0],he=r.convert(T.format,T.colorSpace),ae=r.convert(T.type);let ce=A(T.internalFormat,he,ae,T.normalized,T.colorSpace);const Le=T.isVideoTexture!==!0,Je=le.__version===void 0||ie===!0,se=J.dataReady;let De=b(T,$);tt(n.TEXTURE_CUBE_MAP,T);let qe;if(T.isDepthTexture){if(ce=x(T.format===rs,T.type),Je)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,$.width,$.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,$.width,$.height,0,he,ae,null)}else if(ue){Le&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,$.width,$.height);for(let _e=0;_e<6;_e++){qe=Z[_e].mipmaps;for(let pt=0;pt<qe.length;pt++){const Jt=qe[pt];T.format!==ii?he!==null?Le?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,0,0,Jt.width,Jt.height,he,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,ce,Jt.width,Jt.height,0,Jt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,0,0,Jt.width,Jt.height,he,ae,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt,ce,Jt.width,Jt.height,0,he,ae,Jt.data)}}}else{if(qe=T.mipmaps,Le&&Je){qe.length>0&&De++;const _e=ze(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){Le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Z[_e].width,Z[_e].height,he,ae,Z[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Z[_e].width,Z[_e].height,0,he,ae,Z[_e].data);for(let pt=0;pt<qe.length;pt++){const qi=qe[pt].image[_e].image;Le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,0,0,qi.width,qi.height,he,ae,qi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,ce,qi.width,qi.height,0,he,ae,qi.data)}}else{Le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,he,ae,Z[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,he,ae,Z[_e]);for(let pt=0;pt<qe.length;pt++){const Jt=qe[pt];Le?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,0,0,he,ae,Jt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,pt+1,ce,he,ae,Jt.image[_e])}}}E(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=J.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function yt(L,T,G,ie,J,le){const fe=r.convert(G.format,G.colorSpace),q=r.convert(G.type),K=A(G.internalFormat,fe,q,G.normalized,G.colorSpace),ue=i.get(T),D=i.get(G);if(D.__renderTarget=T,!ue.__hasExternalTextures){const Z=Math.max(1,T.width>>le),$=Math.max(1,T.height>>le);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,le,K,Z,$,T.depth,0,fe,q,null):t.texImage2D(J,le,K,Z,$,0,fe,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),oe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,J,D.__webglTexture,0,ot(T)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,J,D.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(L,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const ie=T.depthTexture,J=ie&&ie.isDepthTexture?ie.type:null,le=x(T.stencilBuffer,J),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(T),le,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(T),le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,L)}else{const ie=T.textures;for(let J=0;J<ie.length;J++){const le=ie[J],fe=r.convert(le.format,le.colorSpace),q=r.convert(le.type),K=A(le.internalFormat,fe,q,le.normalized,le.colorSpace);oe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(T),K,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(L,T,G){const ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(T.depthTexture);J.__renderTarget=T;const le=ie?T.depthTexture.image[0]:T.depthTexture.image;(!J.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),ie?ge(T.depthTexture,0):me(T.depthTexture,0);const fe=J.__webglTexture,q=ot(T),K=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ue=T.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ds)oe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,fe,0);else if(T.depthTexture.format===rs)oe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(L){const T=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ie=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){const J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",J)};ie.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=ie}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)Ot(T.__webglFramebuffer[ie],L,ie);else L.texture.mipmaps.length>0?Ot(T.__webglFramebuffer[0],L,0):Ot(T.__webglFramebuffer,L,0);else if(G){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=n.createRenderbuffer(),Ln(T.__webglDepthbuffer[ie],L,!1);else{const J=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ln(T.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(L,T,G){const ie=i.get(L);T!==void 0&&yt(ie.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&In(L)}function En(L){const T=L.texture,G=i.get(L),ie=i.get(T);L.addEventListener("dispose",N),S(L);const J=L.textures,le=L.isWebGLCubeRenderTarget===!0,fe=J.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=T.version,a.memory.textures++),le){G.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){G.__webglFramebuffer[q]=[];for(let K=0;K<T.mipmaps.length;K++)G.__webglFramebuffer[q][K]=n.createFramebuffer()}else G.__webglFramebuffer[q]=n.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)G.__webglFramebuffer[q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(fe)for(let q=0,K=J.length;q<K;q++){const ue=i.get(J[q]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&oe(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){const K=J[q];G.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[q]);const ue=r.convert(K.format,K.colorSpace),D=r.convert(K.type),Z=A(K.internalFormat,ue,D,K.normalized,K.colorSpace,L.isXRRenderTarget===!0),$=ot(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,Z,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,G.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ln(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),tt(n.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)yt(G.__webglFramebuffer[q][K],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else yt(G.__webglFramebuffer[q],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);E(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let q=0,K=J.length;q<K;q++){const ue=J[q],D=i.get(ue);let Z=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,D.__webglTexture),tt(Z,ue),yt(G.__webglFramebuffer,L,ue,n.COLOR_ATTACHMENT0+q,Z,0),E(ue)&&M(Z)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(q=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,ie.__webglTexture),tt(q,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)yt(G.__webglFramebuffer[K],L,T,n.COLOR_ATTACHMENT0,q,K);else yt(G.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,q,0);E(T)?M(q):T.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&In(L)}function O(L){const T=L.textures;for(let G=0,ie=T.length;G<ie;G++){const J=T[G];if(E(J)&&J.mipmapsAutoUpdate===!0){const le=R(L),fe=i.get(J).__webglTexture;t.bindTexture(le,fe),M(le),t.unbindTexture()}}}const Ze=[];function st(L){if(L.samples>0){if(oe(L)===!1){const T=L.textures,G=L.width,ie=L.height;let J=n.COLOR_BUFFER_BIT;const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(L),q=T.length>1;if(q)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);const D=i.get(T[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,ie,0,0,G,ie,J,n.NEAREST),l===!0&&(Ze.length=0,Ze.push(n.COLOR_ATTACHMENT0+ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ze.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);const D=i.get(T[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ot(L){return Math.min(s.maxSamples,L.samples)}function oe(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(L){const T=a.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function Ne(L,T){const G=L.colorSpace,ie=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Vn&&G!==ss&&(nt.getTransfer(G)===mt?(ie!==ii||J!==zn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",G)),T}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=j,this.getTextureUnits=te,this.setTextureUnits=be,this.setTexture2D=me,this.setTexture2DArray=ye,this.setTexture3D=Pe,this.setTextureCube=ge,this.rebindTextures=Zt,this.setupRenderTarget=En,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=oe,this.dispose=z}function w1(n,e){function t(i,s=ss){let r;const a=nt.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Ah)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===S0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===b0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===M0)return n.BYTE;if(i===y0)return n.SHORT;if(i===Ia)return n.UNSIGNED_SHORT;if(i===Th)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===E0)return n.ALPHA;if(i===T0)return n.RGB;if(i===ii)return n.RGBA;if(i===ds)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===Rh)return n.RED;if(i===Ch)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===Lh)return n.RG_INTEGER;if(i===Ih)return n.RGBA_INTEGER;if(i===Zo||i===Jo||i===jo||i===Qo)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hu||i===du||i===fu||i===pu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mu||i===gu||i===_u||i===xu||i===vu||i===ul||i===Mu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mu||i===gu)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_u)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xu)return r.COMPRESSED_R11_EAC;if(i===vu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ul)return r.COMPRESSED_RG11_EAC;if(i===Mu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yu||i===Su||i===bu||i===Eu||i===Tu||i===Au||i===wu||i===Ru||i===Cu||i===Lu||i===Iu||i===Pu||i===Nu||i===Du)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Su)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Au)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ru)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nu)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uu||i===Fu||i===Ou)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uu)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bu||i===zu||i===hl||i===ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`;class L1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new X0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new fs({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new eo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I1 extends Ms{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const g=typeof XRWebGLBinding<"u",m=new L1,p={},v=t.getContextAttributes();let E=null,M=null;const R=[],A=[],x=new $e;let b=null,S=null;const y=new Rn;y.viewport=new xt;const C=new Rn;C.viewport=new xt;const N=[y,C],F=new LM;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let me=R[Y];return me===void 0&&(me=new _c,R[Y]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Y){let me=R[Y];return me===void 0&&(me=new _c,R[Y]=me),me.getGripSpace()},this.getHand=function(Y){let me=R[Y];return me===void 0&&(me=new _c,R[Y]=me),me.getHandSpace()};function B(Y){const me=A.indexOf(Y.inputSource);if(me===-1)return;const ye=R[me];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||a),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<R.length;Y++){const me=A[Y];me!==null&&(A[Y]=null,R[Y].disconnect(me))}P=null,z=null,m.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(E),f=null,d=null,h=null,s=null,M=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),S!==null){const Y=S.camera;Y.fov=S.fov,Y.zoom=S.zoom,Y.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Pe=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?rs:ds,Pe=v.stencil?Cr:Ai);const Oe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ei(d.textureWidth,d.textureHeight,{format:ii,type:zn,depthTexture:new Ir(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ei(f.framebufferWidth,f.framebufferHeight,{format:ii,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(Y){for(let me=0;me<Y.removed.length;me++){const ye=Y.removed[me],Pe=A.indexOf(ye);Pe>=0&&(A[Pe]=null,R[Pe].disconnect(ye))}for(let me=0;me<Y.added.length;me++){const ye=Y.added[me];let Pe=A.indexOf(ye);if(Pe===-1){for(let Oe=0;Oe<R.length;Oe++)if(Oe>=A.length){A.push(ye),Pe=Oe;break}else if(A[Oe]===null){A[Oe]=ye,Pe=Oe;break}if(Pe===-1)break}const ge=R[Pe];ge&&ge.connect(ye)}}function X(Y,me){me===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(me.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let me=Y.near,ye=Y.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),F.near=C.near=y.near=me,F.far=C.far=y.far=ye,(P!==F.near||z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,z=F.far),F.layers.mask=Y.layers.mask|6,y.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;const Pe=Y.parent,ge=F.cameras;X(F,Pe);for(let Oe=0;Oe<ge.length;Oe++)X(ge[Oe],Pe);F.projectionMatrix.copy(y.projectionMatrix),F.projectionMatrixInverse.copy(y.projectionMatrixInverse),S===null&&Y.isPerspectiveCamera&&(S={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,F,Pe)};function j(Y,me,ye){ye===null?Y.matrix.copy(me.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(me.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(me.projectionMatrix),Y.projectionMatrixInverse.copy(me.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Lr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let te=null;function be(Y,me){if(u=me.getViewerPose(c||a),_=me,u!==null){const ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Pe=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Pe=!0);for(let Ce=0;Ce<ye.length;Ce++){const tt=ye[Ce];let Ke=null;if(f!==null)Ke=f.getViewport(tt);else{const Gt=h.getViewSubImage(d,tt);Ke=Gt.viewport,Ce===0&&(e.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(M))}let He=N[Ce];He===void 0&&(He=new Rn,He.layers.enable(Ce),He.viewport=new xt,N[Ce]=He),He.matrix.fromArray(tt.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(tt.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ce===0&&(F.matrix.copy(He.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pe===!0&&F.cameras.push(He)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();const Ce=h.getDepthInformation(ye[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(ge&&ge.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let Ce=0;Ce<ye.length;Ce++){const tt=ye[Ce].camera;if(tt){let Ke=p[tt];Ke||(Ke=new X0,p[tt]=Ke);const He=h.getCameraImage(tt);Ke.sourceTexture=He}}}}for(let ye=0;ye<R.length;ye++){const Pe=A[ye],ge=R[ye];Pe!==null&&ge!==void 0&&ge.update(Pe,me,c||a)}te&&te(Y,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),_=null}const Fe=new j0;Fe.setAnimationLoop(be),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}}const P1=new We,lg=new ke;lg.set(-1,0,0,0,1,0,0,0,1);function N1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),E=v.envMap,M=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D1(n,e,t,i){let s={},r={};function a(v,E){const M=E.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,E){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const R=E.program;i.updateUBOMapping(v,R);const A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){const E=n.createBuffer(),M=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){const E=s[v.id],M=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,x=M.length;A<x;A++){const b=M[A];if(Array.isArray(b))for(let S=0,y=b.length;S<y;S++)u(b[S],A,S,R);else u(b,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,E,M,R){if(d(v,E,M,R)===!0){const A=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let S=0;S<x.length;S++){const y=x[S],C=g(y,!0);h(y,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function h(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function d(v,E,M,R){const A=v.value,x=E+"_"+M;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);const b=R[x];let S=!1;for(let y=0;y<A.length;y++)f(A[y],b,y)===!0&&(S=!0);return S}return f(A,R,x)}function f(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{const R=E[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function _(v){const E=v.uniforms;let M=0;const R=16;for(let x=0,b=E.length;x<b;x++){const S=Array.isArray(E[x])?E[x]:[E[x]];for(let y=0,C=S.length;y<C;y++){const N=S[y],F=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(E[x])||Array.isArray(N.value);let z=M;for(let k=0,ee=F.length;k<ee;k++){const X=F[k],j=g(X,P),te=M%R,be=te%j.boundary,Fe=te+be;M+=be,Fe!==0&&R-Fe<j.storage&&(M+=R-Fe),k===0&&(z=M),M+=j.storage}const B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}const A=M%R;return A>0&&(M+=R-A),v.__size=M,v.__cache={},this}function g(v,E){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const E=v.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}const U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pi=null;function F1(){return pi===null&&(pi=new zh(U1,16,16,Ws,wi),pi.name="DFG_LUT",pi.minFilter=fn,pi.magFilter=fn,pi.wrapS=vi,pi.wrapT=vi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class cg{constructor(e={}){const{canvas:t=lv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=zn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const g=f,m=new Set([Ih,Lh,Ch]),p=new Set([zn,Ai,Ia,Cr,Ah,wh]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const x=[],b=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let C=!1,N=null,F=null,P=null,z=null;this._outputColorSpace=hn;let B=0,k=0,ee=null,X=-1,j=null;const te=new xt,be=new xt;let Fe=null;const Y=new Ae(0);let me=0,ye=t.width,Pe=t.height,ge=1,Oe=null,It=null;const Ce=new xt(0,0,ye,Pe),tt=new xt(0,0,ye,Pe);let Ke=!1;const He=new Fa,Gt=new Hh;let Dt=!1,Kt=!1;const yt=new We,Ln=new I,Ot=new xt,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function En(){return ee===null?ge:1}let O=i;function Ze(w,U){return t.getContext(w,U)}let st,ot,oe,St,Ne,ze,L,T,G,ie,J,le,fe,q,K,ue,D,Z,$,he,ae,ce,Le;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bh}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){const U="webgl2";if(O=Ze(U,w),O===null)throw Ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Be("WebGLRenderer: "+w.message),w}function Je(){st=new kb(O),st.init(),ae=new w1(O,st),ot=new Cb(O,st,e,ae),oe=new T1(O,st),ot.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),F=O.createFramebuffer(),P=O.createFramebuffer(),z=O.createFramebuffer(),St=new Vb(O),Ne=new h1,ze=new A1(O,st,oe,Ne,ot,ae,St),L=new zb(y),T=new XM(O),ce=new wb(O,T),G=new Hb(O,T,St,ce),ie=new Xb(O,G,T,ce,St),Z=new Wb(O,ot,ze),K=new Lb(Ne),J=new u1(y,L,st,ot,ce,K),le=new N1(y,Ne),fe=new f1,q=new v1(st),D=new Ab(y,L,oe,ie,_,l),ue=new E1(y,ie,ot),Le=new D1(O,St,ot,oe),$=new Rb(O,st,St),he=new Gb(O,st,St),St.programs=J.programs,y.capabilities=ot,y.extensions=st,y.properties=Ne,y.renderLists=fe,y.shadowMap=ue,y.state=oe,y.info=St}g!==zn&&(S=new qb(g,t.width,t.height,o,s,r));const se=new I1(y,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(ye,Pe,!1))},this.getSize=function(w){return w.set(ye,Pe)},this.setSize=function(w,U,W=!0){if(se.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,Pe=U,t.width=Math.floor(w*ge),t.height=Math.floor(U*ge),W===!0&&(t.style.width=w+"px",t.style.height=U+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(ye*ge,Pe*ge).floor()},this.setDrawingBufferSize=function(w,U,W){ye=w,Pe=U,ge=W,t.width=Math.floor(w*W),t.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(g===zn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,U,W,H){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,U,W,H),oe.viewport(te.copy(Ce).multiplyScalar(En()).round())},this.getScissor=function(w){return w.copy(tt)},this.setScissor=function(w,U,W,H){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,U,W,H),oe.scissor(be.copy(tt).multiplyScalar(En()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(w){oe.setScissorTest(Ke=w)},this.setOpaqueSort=function(w){Oe=w},this.setTransparentSort=function(w){It=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let H=0;if(w){let V=!1;if(ee!==null){const pe=ee.texture.format;V=m.has(pe)}if(V){const pe=ee.texture.type,Se=p.has(pe),de=D.getClearColor(),ve=D.getClearAlpha(),we=de.r,Ge=de.g,rt=de.b;Se?(v[0]=we,v[1]=Ge,v[2]=rt,v[3]=ve,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=we,E[1]=Ge,E[2]=rt,E[3]=ve,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),fe.dispose(),q.dispose(),ze.dispose(),Ne.dispose(),L.dispose(),ie.dispose(),G.dispose(),ce.dispose(),Le.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",Vd),se.removeEventListener("sessionend",Wd),Ss.stop()};function De(w){w.preventDefault(),pl("WebGLRenderer: Context Lost."),C=!0}function qe(){pl("WebGLRenderer: Context Restored."),C=!1;const w=St.autoReset,U=ue.enabled,W=ue.autoUpdate,H=ue.needsUpdate,V=ue.type;Je(),St.autoReset=w,ue.enabled=U,ue.autoUpdate=W,ue.needsUpdate=H,ue.type=V}function _e(w){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function pt(w){const U=w.target;U.removeEventListener("dispose",pt),Jt(U)}function Jt(w){qi(w),Ne.remove(w)}function qi(w){const U=Ne.get(w).programs;U!==void 0&&(U.forEach(function(W){J.releaseProgram(W)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,H,V,pe){U===null&&(U=In);const Se=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=Mx(w,U,W,H,V);oe.setMaterial(H,Se);let ve=W.index,we=1;if(H.wireframe===!0){if(ve=G.getWireframeAttribute(W),ve===void 0)return;we=2}const Ge=W.drawRange,rt=W.attributes.position;let Ee=Ge.start*we,at=(Ge.start+Ge.count)*we;pe!==null&&(Ee=Math.max(Ee,pe.start*we),at=Math.min(at,(pe.start+pe.count)*we)),ve!==null?(Ee=Math.max(Ee,0),at=Math.min(at,ve.count)):rt!=null&&(Ee=Math.max(Ee,0),at=Math.min(at,rt.count));const zt=at-Ee;if(zt<0||zt===1/0)return;ce.setup(V,H,de,W,ve);let bt,vt=$;if(ve!==null&&(bt=T.get(ve),vt=he,vt.setIndex(bt)),V.isMesh)H.wireframe===!0?(oe.setLineWidth(H.wireframeLinewidth*En()),vt.setMode(O.LINES)):vt.setMode(O.TRIANGLES);else if(V.isLine){let pn=H.linewidth;pn===void 0&&(pn=1),oe.setLineWidth(pn*En()),V.isLineSegments?vt.setMode(O.LINES):V.isLineLoop?vt.setMode(O.LINE_LOOP):vt.setMode(O.LINE_STRIP)}else V.isPoints?vt.setMode(O.POINTS):V.isSprite&&vt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(st.get("WEBGL_multi_draw"))vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const pn=V._multiDrawStarts,Te=V._multiDrawCounts,Tn=V._multiDrawCount,ut=ve?T.get(ve).bytesPerElement:1,bs=Ne.get(H).currentProgram.getUniforms();for(let mn=0;mn<Tn;mn++)bs.setValue(O,"_gl_DrawID",mn),vt.render(pn[mn]/ut,Te[mn])}else if(V.isInstancedMesh)vt.renderInstances(Ee,zt,V.count);else if(W.isInstancedBufferGeometry){const pn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,pn);vt.renderInstances(Ee,zt,Te)}else vt.render(Ee,zt)};function Gd(w,U,W,H){N!==null&&w.isNodeMaterial&&N.setObject(H,w),Dt===!0&&K.setState(w,W,!1),w.transparent===!0&&w.side===vn&&w.forceSinglePass===!1?(w.side=Cn,w.needsUpdate=!0,Xr(w,U,H),w.side=hs,w.needsUpdate=!0,Xr(w,U,H),w.side=vn):Xr(w,U,H)}this.compile=function(w,U,W=null){W===null&&(W=w),N!==null&&N.renderStart(w,U,W),A=q.get(W),A.init(U),b.push(A),W.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),w!==W&&w.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),Kt=this.localClippingEnabled,Dt=K.init(this.clippingPlanes,Kt),Dt===!0&&K.setGlobalState(this.clippingPlanes,U),N!==null&&ue.render(A.state.shadowsArray,W,U);const H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pe=V.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){const de=pe[Se];Gd(de,W,U,V),H.add(de)}else Gd(pe,W,U,V),H.add(pe)}),A=b.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(w,U,W=null){const H=this.compile(w,U,W);return new Promise(V=>{function pe(){if(H.forEach(function(Se){const ve=Ne.get(Se).currentProgram;(ve===void 0||ve.isReady())&&H.delete(Se)}),H.size===0){V(w);return}setTimeout(pe,10)}st.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ac=null;function xx(w){ac&&ac(w)}function Vd(){Ss.stop()}function Wd(){Ss.start()}const Ss=new j0;Ss.setAnimationLoop(xx),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(w){ac=w,se.setAnimationLoop(w),w===null?Ss.stop():Ss.start()},se.addEventListener("sessionstart",Vd),se.addEventListener("sessionend",Wd),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(w,U);const W=se.enabled===!0&&se.isPresenting===!0,H=S!==null&&(ee===null||W)&&S.begin(y,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,ee),A=q.get(w,b.length),A.init(U),A.state.textureUnits=ze.getTextureUnits(),b.push(A),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Gt.setFromArrayCamera(U):He.setFromProjectionMatrix(yt,si,U.reversedDepth),Kt=this.localClippingEnabled,Dt=K.init(this.clippingPlanes,Kt),R=fe.get(w,x.length),R.init(),x.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Se=y.xr.getDepthSensingMesh();Se!==null&&oc(Se,U,-1/0,y.sortObjects)}oc(w,U,0,y.sortObjects),R.finish(),N!==null&&N.updateLights(A.state.lightsArray),y.sortObjects===!0&&R.sort(Oe,It),Zt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Zt&&D.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&K.beginShadows();const V=A.state.shadowsArray;if(ue.render(V,w,U),Dt===!0&&K.endShadows(),(H&&S.hasRenderPass())===!1){const Se=R.opaque,de=R.transmissive;if(A.setupLights(),U.isArrayCamera){const ve=U.cameras;if(de.length>0)for(let we=0,Ge=ve.length;we<Ge;we++){const rt=ve[we];$d(Se,de,w,rt)}Zt&&D.render(w);for(let we=0,Ge=ve.length;we<Ge;we++){const rt=ve[we];Xd(R,w,rt,rt.viewport)}}else de.length>0&&$d(Se,de,w,U),Zt&&D.render(w),Xd(R,w,U)}ee!==null&&k===0&&(ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee)),H&&S.end(y),w.isScene===!0&&w.onAfterRender(y,w,U),ce.resetDefaultState(),X=-1,j=null,b.pop(),b.length>0?(A=b[b.length-1],ze.setTextureUnits(A.state.textureUnits),Dt===!0&&K.setGlobalState(y.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function oc(w,U,W,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){const Se=U.isArrayCamera?Gt:He;if(!w.frustumCulled||w.intersectsFrustum(Se)){H&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);const de=ie.update(w),ve=w.material;ve.visible&&R.push(w,de,ve,W,Ot.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Se=U.isArrayCamera?Gt:He;if(!w.frustumCulled||w.intersectsFrustum(Se)){const de=ie.update(w),ve=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ot.copy(de.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(ve)){const we=de.groups;for(let Ge=0,rt=we.length;Ge<rt;Ge++){const Ee=we[Ge],at=ve[Ee.materialIndex];at&&at.visible&&R.push(w,de,at,W,Ot.z,Ee,U)}}else ve.visible&&R.push(w,de,ve,W,Ot.z,null,U)}}}const pe=w.children;for(let Se=0,de=pe.length;Se<de;Se++)oc(pe[Se],U,W,H)}function Xd(w,U,W,H){const{opaque:V,transmissive:pe,transparent:Se}=w;A.setupLightsView(W),Dt===!0&&K.setGlobalState(y.clippingPlanes,W),H&&oe.viewport(te.copy(H)),V.length>0&&co(V,U,W),pe.length>0&&co(pe,U,W),Se.length>0&&co(Se,U,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function $d(w,U,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){const Ee=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new Ei(1,1,{generateMipmaps:!0,type:Ee?wi:zn,minFilter:Mi,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const pe=A.state.transmissionRenderTarget[H.id],Se=H.viewport||te;pe.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);const de=y.getRenderTarget(),ve=y.getActiveCubeFace(),we=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(Y),me=y.getClearAlpha(),me<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&D.render(W);const Ge=y.toneMapping;y.toneMapping=Vi;const rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Dt===!0&&K.setGlobalState(y.clippingPlanes,H),co(w,W,H),ze.updateMultisampleRenderTarget(pe),ze.updateRenderTargetMipmap(pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let at=0,zt=U.length;at<zt;at++){const bt=U[at],{object:vt,geometry:pn,material:Te,group:Tn}=bt;if(Te.side===vn&&vt.layers.test(H.layers)){const ut=Te.side;Te.side=Cn,Te.needsUpdate=!0,qd(vt,W,H,pn,Te,Tn),Te.side=ut,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(ze.updateMultisampleRenderTarget(pe),ze.updateRenderTargetMipmap(pe))}y.setRenderTarget(de,ve,we),y.setClearColor(Y,me),rt!==void 0&&(H.viewport=rt),y.toneMapping=Ge}function co(w,U,W){const H=U.isScene===!0?U.overrideMaterial:null;for(let V=0,pe=w.length;V<pe;V++){const Se=w[V],{object:de,geometry:ve,group:we}=Se;let Ge=Se.material;Ge.allowOverride===!0&&H!==null&&(Ge=H),de.layers.test(W.layers)&&qd(de,U,W,ve,Ge,we)}}function qd(w,U,W,H,V,pe){N!==null&&V.isNodeMaterial&&N.setObject(w,V),w.onBeforeRender(y,U,W,H,V,pe),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(y,U,W,H,w,pe),V.transparent===!0&&V.side===vn&&V.forceSinglePass===!1?(V.side=Cn,V.needsUpdate=!0,y.renderBufferDirect(W,U,H,V,w,pe),V.side=hs,V.needsUpdate=!0,y.renderBufferDirect(W,U,H,V,w,pe),V.side=vn):y.renderBufferDirect(W,U,H,V,w,pe),w.onAfterRender(y,U,W,H,V,pe)}function Yd(w){let U=0;for(const W of w)W.texture!==null&&U++;return U}function Xr(w,U,W){U.isScene!==!0&&(U=In);const H=Ne.get(w),V=A.state.lights,pe=A.state.shadowsArray,Se=V.state.version,de=J.getParameters(w,V.state,pe,U,W,A.state.lightProbeGridArray),ve=J.getProgramCacheKey(de);let we=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Ge=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=L.get(w.envMap||H.environment,Ge),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,we===void 0&&(w.addEventListener("dispose",pt),we=new Map,H.programs=we,H.programVariants=new Map);let rt=we.get(ve);if(rt!==void 0){if(H.currentProgram===rt&&H.lightsStateVersion===Se)return Zd(w,de),rt}else de.uniforms=J.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,W,de),w.onBeforeCompile(de,y),rt=J.acquireProgram(de,ve),we.set(ve,rt),H.uniforms=de.uniforms;const Ee=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=K.uniform),Zd(w,de),H.needsLights=Sx(w),H.lightsStateVersion=Se,H.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.sunLights.value=V.state.sun,Ee.sunLightShadows.value=V.state.sunShadow,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.sunShadowMatrix.value=V.state.sunShadowMatrix,Ee.sunShadowCascade.value=V.state.sunShadowCascade,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Yd(A.state.lightProbeGridArray),H.currentProgram=rt,H.uniformsList=null,rt}function vx(w,U,W,H,V){const pe=Ne.get(w),Se=pe.currentProgram.id+","+H+","+V;let de=pe.programVariants.get(Se);return de===void 0?(de=Xr(w,U,W),pe.programVariants.set(Se,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=H,pe.toneMapping=V),de}function Kd(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=tl.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Zd(w,U){const W=Ne.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Mx(w,U,W,H,V){U.isScene!==!0&&(U=In),ze.resetTextureUnits();const pe=U.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,de=ee===null?y.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:nt.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,we=L.get(H.envMap||Se,ve),Ge=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,rt=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,zt=!!W.morphAttributes.color;let bt=Vi;H.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(bt=y.toneMapping);const vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pn=vt!==void 0?vt.length:0,Te=Ne.get(H),Tn=A.state.lights;if(Dt===!0&&(Kt===!0||w!==j)){const Pt=w===j&&H.id===X;K.setState(H,w,Pt)}let ut=!1,bs=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Tn.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==we||H.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==Ge||Te.vertexTangents!==rt||Te.morphTargets!==Ee||Te.morphNormals!==at||Te.morphColors!==zt||Te.morphTargetsCount!==pn||Te.numLightProbeGrids!==Yd(A.state.lightProbeGridArray)?ut=!0:(Te.outputColorSpace!==de||Te.toneMapping!==bt)&&(bs=!0):(ut=!0,Te.__version=H.version);let mn=Te.currentProgram;(ut===!0||bs===!0)&&(mn=bs===!0?vx(H,U,V,de,bt):Xr(H,U,V),N&&H.isNodeMaterial&&N.onUpdateProgram(H,mn,Te));let uo=!1,Yi=!1,Es=!1;const lt=mn.getUniforms(),ln=Te.uniforms;if(oe.useProgram(mn.program)&&(uo=!0,Yi=!0,Es=!0),H.id!==X&&(X=H.id,Yi=!0),uo||j!==w){oe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(O,"projectionMatrix",w.projectionMatrix),lt.setValue(O,"viewMatrix",w.matrixWorldInverse);const jt=lt.map.cameraPosition;jt!==void 0&&jt.setValue(O,Ln.setFromMatrixPosition(w.matrixWorld)),ot.logarithmicDepthBuffer&&lt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&lt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Yi=!0,Es=!0)}if(Te.needsLights&&(Tn.state.sunShadowMap.length>0&&lt.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,ze),Tn.state.directionalShadowMap.length>0&&lt.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,ze),Tn.state.spotShadowMap.length>0&&lt.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,ze),Tn.state.pointShadowMap.length>0&&lt.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,ze)),V.isSkinnedMesh){lt.setOptional(O,V,"bindMatrix"),lt.setOptional(O,V,"bindMatrixInverse");const Pt=V.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(O,"boneTexture",Pt.boneTexture,ze))}V.isBatchedMesh&&(lt.setOptional(O,V,"batchingTexture"),lt.setValue(O,"batchingTexture",V._matricesTexture,ze),lt.setOptional(O,V,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",V._indirectTexture,ze),lt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&lt.setValue(O,"batchingColorTexture",V._colorsTexture,ze));const Jn=W.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&Z.update(V,W,mn),(Yi||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,lt.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=F1()),Yi){if(lt.setValue(O,"toneMappingExposure",y.toneMappingExposure),Te.needsLights&&yx(ln,Es),pe&&H.fog===!0&&le.refreshFogUniforms(ln,pe),le.refreshMaterialUniforms(ln,H,ge,Pe,A.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){const Pt=M;let jt=0;for(const Li of A.state.lightProbeGridArray)Li.texture!==null&&(Pt.textures[jt]=Li.texture,Pt.min[jt]=Li.boundingBox.min,Pt.max[jt]=Li.boundingBox.max,Pt.resolution[jt]=Li.resolution,jt++);for(const Li in Pt)Pt[Li].length=jt;ln.probesSH.value=Pt.textures,ln.probesMin.value=Pt.min,ln.probesMax.value=Pt.max,ln.probesResolution.value=Pt.resolution}tl.upload(O,Kd(Te),ln,ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(tl.upload(O,Kd(Te),ln,ze),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&lt.setValue(O,"center",V.center),lt.setValue(O,"modelViewMatrix",V.modelViewMatrix),lt.setValue(O,"normalMatrix",V.normalMatrix),lt.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const Pt=H.uniformsGroups;for(let jt=0,Li=Pt.length;jt<Li;jt++){const jd=Pt[jt];Le.update(jd,mn),Le.bind(jd,mn)}}return mn}function yx(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Sx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,U,W){const H=Ne.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ne.get(w.texture).__webglTexture=U,Ne.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const W=Ne.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){ee=w,B=U,k=W;let H=null,V=!1,pe=!1;if(w){const de=Ne.get(w);if(de.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,de.__webglFramebuffer),te.copy(w.viewport),be.copy(w.scissor),Fe=w.scissorTest,oe.viewport(te),oe.scissor(be),oe.setScissorTest(Fe),X=-1;return}else if(de.__webglFramebuffer===void 0)ze.setupRenderTarget(w);else if(de.__hasExternalTextures)ze.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ge=w.depthTexture;if(de.__boundDepthTexture!==Ge){if(Ge!==null&&Ne.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(w)}}const ve=w.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(pe=!0);const we=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(we[U])?H=we[U][W]:H=we[U],V=!0):w.samples>0&&ze.useMultisampledRTT(w)===!1?H=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray(we)?H=we[W]:H=we,te.copy(w.viewport),be.copy(w.scissor),Fe=w.scissorTest}else te.copy(Ce).multiplyScalar(ge).floor(),be.copy(tt).multiplyScalar(ge).floor(),Fe=Ke;if(W!==0&&(H=F),oe.bindFramebuffer(O.FRAMEBUFFER,H)&&oe.drawBuffers(w,H),oe.viewport(te),oe.scissor(be),oe.setScissorTest(Fe),V){const de=Ne.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,W)}else if(pe){const de=U;for(let ve=0;ve<w.textures.length;ve++){const we=Ne.get(w.textures[ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ve,we.__webglTexture,W,de)}}else if(w!==null&&W!==0){const de=Ne.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,W)}X=-1};function Jd(w){const U=Ne.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ot.textureFormatReadable(w.format),U.__typeReadable=ot.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,H,V,pe,Se,de=0){if(!(w&&w.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve){oe.bindFramebuffer(O.FRAMEBUFFER,ve);try{const we=w.textures[de],Ge=we.format,rt=we.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);const Ee=Jd(we);if(Ee.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&W>=0&&W<=w.height-V&&O.readPixels(U,W,H,V,ae.convert(Ge),ae.convert(rt),pe)}finally{const we=ee!==null?Ne.get(ee).__webglFramebuffer:null;oe.bindFramebuffer(O.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,H,V,pe,Se,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve)if(U>=0&&U<=w.width-H&&W>=0&&W<=w.height-V){oe.bindFramebuffer(O.FRAMEBUFFER,ve);const we=w.textures[de],Ge=we.format,rt=we.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);const Ee=Jd(we);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(U,W,H,V,ae.convert(Ge),ae.convert(rt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const zt=ee!==null?Ne.get(ee).__webglFramebuffer:null;oe.bindFramebuffer(O.FRAMEBUFFER,zt);const bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await cv(O,bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(at),O.deleteSync(bt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){const H=Math.pow(2,-W),V=Math.floor(w.image.width*H),pe=Math.floor(w.image.height*H),Se=U!==null?U.x:0,de=U!==null?U.y:0;ze.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Se,de,V,pe),oe.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,H=null,V=0,pe=0){let Se,de,ve,we,Ge,rt,Ee,at,zt;const bt=w.isCompressedTexture?w.mipmaps[pe]:w.image;if(W!==null)Se=W.max.x-W.min.x,de=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,we=W.min.x,Ge=W.min.y,rt=W.isBox3?W.min.z:0;else{const lt=Math.pow(2,-V);Se=Math.floor(bt.width*lt),de=Math.floor(bt.height*lt),w.isDataArrayTexture?ve=bt.depth:w.isData3DTexture?ve=Math.floor(bt.depth*lt):ve=1,we=0,Ge=0,rt=0}H!==null?(Ee=H.x,at=H.y,zt=H.z):(Ee=0,at=0,zt=0);const vt=ae.convert(U.format),pn=ae.convert(U.type);let Te;U.isData3DTexture?(ze.setTexture3D(U,0),Te=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ze.setTexture2DArray(U,0),Te=O.TEXTURE_2D_ARRAY):(ze.setTexture2D(U,0),Te=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Tn=oe.getParameter(O.UNPACK_ROW_LENGTH),ut=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),bs=oe.getParameter(O.UNPACK_SKIP_PIXELS),mn=oe.getParameter(O.UNPACK_SKIP_ROWS),uo=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,we),oe.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,rt);const Yi=w.isDataArrayTexture||w.isData3DTexture,Es=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const lt=Ne.get(w),ln=Ne.get(U),Jn=Ne.get(lt.__renderTarget),Pt=Ne.get(ln.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Jn.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let jt=0;jt<ve;jt++)Yi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,V,rt+jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,pe,zt+jt)),O.blitFramebuffer(we,Ge,we+Se,Ge+de,Ee,at,Ee+Se,at+de,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ne.has(w)){const lt=Ne.get(w),ln=Ne.get(U);oe.bindFramebuffer(O.READ_FRAMEBUFFER,P),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Jn=0;Jn<ve;Jn++)Yi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,V,rt+Jn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,V),Es?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,pe,zt+Jn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,pe),V!==0?O.blitFramebuffer(we,Ge,we+Se,Ge+de,Ee,at,Ee+Se,at+de,O.COLOR_BUFFER_BIT,O.NEAREST):Es?O.copyTexSubImage3D(Te,pe,Ee,at,zt+Jn,we,Ge,Se,de):O.copyTexSubImage2D(Te,pe,Ee,at,we,Ge,Se,de);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Es?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Te,pe,Ee,at,zt,Se,de,ve,vt,pn,bt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,pe,Ee,at,zt,Se,de,ve,vt,bt.data):O.texSubImage3D(Te,pe,Ee,at,zt,Se,de,ve,vt,pn,bt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Ee,at,Se,de,vt,pn,bt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Ee,at,bt.width,bt.height,vt,bt.data):O.texSubImage2D(O.TEXTURE_2D,pe,Ee,at,Se,de,vt,pn,bt);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,bs),oe.pixelStorei(O.UNPACK_SKIP_ROWS,mn),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,uo),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),oe.unbindTexture()},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ze.setTextureCube(w,0):w.isData3DTexture?ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ze.setTexture2DArray(w,0):ze.setTexture2D(w,0),oe.unbindTexture()},this.resetState=function(){B=0,k=0,ee=null,oe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Cs={name:"ルミ",hairColor:"#e5639a",hairStyle:"bob",eyeColor:"#4455cc",outfitColor:"#7a6ff0",outfitPattern:"plain",ear:"cat",weapon:"blaster",back:"wing",personality:"cheerful"},O1=["bob","twin","long","ponytail","braid","short"],B1=["none","cat","antenna","rabbit","headgear"],z1=["blade","blaster","wand","hammer","dagger","missile"],k1=["none","wing","pack","jet","ribbon"],H1=["plain","stripe","dot","check"];function jh(n){const e={...Cs,...n??{}};return O1.includes(e.hairStyle)||(e.hairStyle=Cs.hairStyle),B1.includes(e.ear)||(e.ear=Cs.ear),z1.includes(e.weapon)||(e.weapon=Cs.weapon),k1.includes(e.back)||(e.back=Cs.back),H1.includes(e.outfitPattern)||(e.outfitPattern="plain"),Ml.includes(e.personality)||(e.personality=Cs.personality),e.name||(e.name=Cs.name),e}const Ye={blade:{id:"blade",label:"ブレード",kind:"melee",range:70,aim:.03,speed:1,move:1,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"命中・連射・機動のバランス型"},blaster:{id:"blaster",label:"ブラスター",kind:"ranged",range:999,aim:-.03,speed:.95,move:1.02,volley:3,volleyIntervalMs:80,projectileSpeed:150,profile:"3連射のバースト。狙いは甘め"},wand:{id:"wand",label:"ステッキ",kind:"ranged",range:999,aim:.08,speed:1.25,move:.96,volley:4,volleyIntervalMs:70,projectileSpeed:170,profile:"精密な4連射。判断の間隔と機動は鈍い"},hammer:{id:"hammer",label:"ハンマー",kind:"melee",range:64,aim:.12,speed:1.35,move:.9,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最も避けにくい一撃。溜め・連射・機動すべて重い"},dagger:{id:"dagger",label:"デュアルダガー",kind:"melee",range:62,aim:-.08,speed:.6,move:1.08,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最速の連打と機動。一撃は見切られやすい"},missile:{id:"missile",label:"ミサイルランチャー",kind:"ranged",range:999,aim:.05,speed:1.4,move:.94,volley:4,volleyIntervalMs:0,projectileSpeed:38,profile:"ロックオンして誘導弾4発を一斉発射。横へ大きく振られると外れる"}},G1={dagger:180,blade:240,wand:240,blaster:280,hammer:380,missile:380},V1={dagger:144,blade:228,wand:238,blaster:248,hammer:418,missile:400},W1=440;function X1(n){return Math.round(W1*Ye[n].speed)}const Qh=90;function Nr(n){return n==="ranged"?14:1.1}const Bl=.6,zl=1.2,Dn=100,va={x:55,z:0},$1=32,q1=1700263,pp=12,mp=6,Y1=6,gp=10;function ed(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function K1(){const n=ed(q1),e=[],t=[{x:-55,z:va.z},{x:va.x,z:-0}],i=a=>{const o=Math.hypot(a.x,a.z);if(o-a.r<pp||o+a.r>Dn-mp||Math.abs(a.z)<a.r+1.5&&Math.abs(a.x)<va.x+gp)return!1;for(const l of t)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r<gp)return!1;for(const l of e)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r-l.r<Y1)return!1;return!0},s=pp+1.5,r=Dn-mp-1.5;for(let a=0;a<2e4&&e.length<$1*2;a++){const o=n()*Math.PI*2,l=Math.sqrt(s*s+n()*(r*r-s*s)),c=Math.round((1.5+n()*2)*20)/20,u=Math.round((10+n()*20)*2)/2,h={x:Math.cos(o)*l,z:Math.sin(o)*l,r:c,h:u};if(!i(h))continue;e.push(h);const d={...h,x:-h.x,z:-h.z};if(!i(d)){e.pop();continue}e.push(d)}return e}const Sn=K1();function ug(n,e,t,i=Sn){for(const s of i){const r=s.r+t;let a=n-s.x,o=e-s.z;const l=Math.hypot(a,o);if(!(l>=r)){if(l<1e-6){const c=Math.hypot(s.x,s.z);a=c>1e-6?s.x/c:1,o=c>1e-6?s.z/c:0}else a/=l,o/=l;n=s.x+a*r,e=s.z+o*r}}return{x:n,z:e}}function hg(n,e,t,i,s,r=Sn){const a=t-n,o=i-e,l=a*a+o*o;let c=null,u=1/0;for(const h of r){const d=l>0?Math.min(1,Math.max(0,((h.x-n)*a+(h.z-e)*o)/l)):0;Math.hypot(n+a*d-h.x,e+o*d-h.z)<h.r+s&&d<u&&(c=h,u=d)}return c}function Xs(n,e,t,i,s,r,a,o=Sn){const l=i-n,c=s-e,u=r-t,h=l*l+u*u;let d=null,f=1/0;for(const _ of o){const g=_.r+a,m=n-_.x,p=t-_.z,v=m*m+p*p-g*g;let E,M;if(h<1e-12){if(v>=0)continue;E=0,M=1}else{const A=2*(m*l+p*u),x=A*A-4*h*v;if(x<=0)continue;const b=Math.sqrt(x);if(E=Math.max(0,(-A-b)/(2*h)),M=Math.min(1,(-A+b)/(2*h)),E>M)continue}Math.min(e+c*E,e+c*M)<_.h&&E<f&&(d=_,f=E)}return d}const td=30,Z1=10,dg=6,fg=2,pg=5,J1=1.5,j1=3;function mg(n,e,t){const i=n>td?Z1:Math.max(0,e);return t?Math.max(i,dg):i}const kl=14,gg=26,Q1=1.4,eT=9,tT=-20,nT=3,_g=-3,iT=11,xg=22,qu=1.3,_p=.5,sT=.3,rT=24,aT=.5,oT=6,lT=13,cT=250,uT=550,hT=.35,dT=.08;function nd(n){const e=-n;return e>=lT?2:e>=oT?1:0}function fT(n){return n===2?uT:n===1?cT:0}function pT(n,e,t){const i=fT(n),s=e+i-t;return i<=0||s<=0||t<e?{tier:0,remainingMs:0,remaining:0}:{tier:n,remainingMs:s,remaining:s/i}}function mT(n){return n===2?dT:n===1?hT:1}function gT(n){return n.tier===2}function _T(n,e){return Math.min(eT,Math.max(tT,(e-n)*Q1))}function vg(n,e,t){const i=_T(n,t);return n<=0&&i<=0&&e<=0?0:Math.min(gg,Math.max(0,kl+(i-e)*nT))}function xT(n,e,t,i){const s=Math.max(0,i),r=e+(vg(n,e,t)-kl)*s,a=n+r*s;return a<=0?[0,Math.max(0,r)]:[a,r]}function vT(n,e,t){return n>0&&t<=0&&e<_g}function Mg(n,e,t,i,s,r){const a=t-n,o=i-e,l=Math.hypot(a,o),c=Math.max(0,s)*Math.max(0,r);return l<=c?[t,i]:[n+a/l*c,e+o/l*c]}function MT(n){const e=Math.min(1,Math.max(0,n)/rT);return _p+(sT-_p)*e}function yT(n,e,t,i,s,r){const a=Math.max(0,s),o=Math.max(0,r),l=Math.hypot(n,e);if(l<aT){const E=Math.hypot(t,i)<l?a*qu:a;return Mg(n,e,t,i,E,o)}const c=n/l,u=e/l,h=t-n,d=i-e,f=h*c+d*u,_=-h*u+d*c,g=(f>=0?a:a*qu)*o,m=a*MT(l)*o,p=Math.max(-g,Math.min(g,f)),v=Math.max(-m,Math.min(m,_));return p===f&&v===_?[t,i]:[n+p*c-v*u,e+p*u+v*c]}function yg(n){return n>fg?xg:iT}function zc(n){return yg(n)*qu}function ST(n,e){return n>0&&e>0?n*n/(2*e):0}function bT(n,e,t){return ST(Math.max(0,n)+Math.max(0,e),t)}const Sg=32,ET=8;function Yu(){return Sg/pg}function za(n){return n>=J1}function Os(n){return n>fg?pg:1}const id=1.7,TT=10,AT=900,wT=30,RT=18,xp=.4,CT=36,LT=1100,IT=-30,PT=-13,NT=-20,DT=1.5,yn=(n,e)=>({x:n.x-e.x,y:n.y-e.y,z:n.z-e.z}),ri=(n,e)=>n.x*e.x+n.y*e.y+n.z*e.z,$s=n=>Math.hypot(n.x,n.y,n.z);function UT(n,e,t,i,s){return n<id&&e>=TT&&t&&i-s>=AT}function FT(n){return n>=wT}function sd(n,e,t,i){const s=yn(n,t),r=yn(yn(e,i),s),a=ri(r,r),o=a<1e-12?1:Math.min(1,Math.max(0,-ri(s,r)/a));return{dist:$s({x:s.x+r.x*o,y:s.y+r.y*o,z:s.z+r.z*o}),t:o,closing:ri(s,r)<0}}function bg(n,e,t,i,s){const r=yn(n,t),a=yn(yn(e,i),r),o=ri(r,r)-s*s;if(o<=0)return 0;const l=ri(a,a),c=ri(r,a),u=c*c-l*o;if(l<1e-12||u<0)return null;const h=(-c-Math.sqrt(u))/l;return h>=0&&h<=1?h:null}function OT(n,e,t,i){let s=yn(n,t),r=$s(s);r<1e-6&&(s=yn(i,e),r=$s(s),r<1e-6&&(s={x:1,y:0,z:0},r=1)),s={x:s.x/r,y:s.y/r,z:s.z/r};const a=ri(yn(e,i),s),o=a<0?-1.55*a/2:0,l={x:(n.x+t.x)/2,y:(n.y+t.y)/2,z:(n.z+t.z)/2},c=id/2;return{pa:{x:l.x+s.x*c,y:l.y+s.y*c,z:l.z+s.z*c},va:{x:e.x+s.x*o,y:e.y+s.y*o,z:e.z+s.z*o},pb:{x:l.x-s.x*c,y:l.y-s.y*c,z:l.z-s.z*c},vb:{x:i.x-s.x*o,y:i.y-s.y*o,z:i.z-s.z*o}}}function BT(n,e,t,i){const s=Math.hypot(t,i);if(s<1e-9)return null;const r=t/s,a=i/s,o=n*r+e*a,l=-o;return l<=RT?null:{speed:l,destroys:l>=CT,vx:(n-2*o*r)*xp,vz:(e-2*o*a)*xp}}function zT(n){return n<=NT?"destroyed":n<=PT?"crash":null}function kT(n,e,t){const i=Math.max(0,t),s=Math.max(IT,e-kl*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function HT(n,e){return n&&e?"draw":e?"win":n?"lose":null}function GT(n){return n>=DT}function VT(n,e,t,i){return n<=e&&Math.abs(t-i)<=j1}const WT=14,XT=.9;function vp(n,e=Sn){let t=Dn-Math.hypot(n.x,n.z);for(const i of e)t=Math.min(t,Math.hypot(n.x-i.x,n.z-i.z)-i.r);return t}function $T(n,e=Sn){const t=Math.hypot(n.x,n.z);let i=Dn-t,s=t>1e-6?{x:n.x/t*Dn,z:n.z/t*Dn}:{x:Dn,z:0};for(const r of e){const a=Math.hypot(n.x-r.x,n.z-r.z)-r.r;a<i&&(i=a,s={x:r.x,z:r.z})}return s}function qT(n,e,t,i=Sn){let s=hg(n.x,n.z,e.x,e.z,0,i);if(!s){let d=1/0;for(const f of i){const _=Math.hypot(n.x-f.x,n.z-f.z)-f.r;_<d&&(d=_,s=f)}d>WT&&(s=null)}if(!s)return null;let r=s.x-e.x,a=s.z-e.z,o=Math.hypot(r,a);o<1e-6&&(r=n.x-s.x,a=n.z-s.z,o=Math.hypot(r,a),o<1e-6&&(r=1,a=0,o=1));let l=s.x+r/o*(s.r+t),c=s.z+a/o*(s.r+t);const u=Dn-1,h=Math.hypot(l,c);return h>u&&(l*=u/h,c*=u/h),ug(l,c,t,i)}function Eg(n,e,t=Sn){const i=$T(n,t);let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r);if(a<1e-6){const o=Math.hypot(n.x,n.z);s=o>1e-6?-n.x:1,r=o>1e-6?-n.z:0,a=o>1e-6?o:1}return{x:n.x+s/a*e,z:n.z+r/a*e}}function Ku(n){return G1[n]}function Mp(n){return V1[n]}const YT=.7;function Tg(n,e=1){const t=Math.min(1,Math.max(0,e));return{move:1,dodge:Ag[n]*t*YT,aim:0}}const oi={aggressive:{id:"aggressive",label:"好戦的",description:"ぐいぐい前に出て攻める。反応はやや粗い。",weights:{approach:34,shoot:30,evade:8,guard:6,retreat:2,strafe:14,jump:22}},cautious:{id:"cautious",label:"慎重",description:"距離を見て、守りと引き際を大事にする。反応は鋭い。",weights:{approach:12,shoot:24,evade:16,guard:22,retreat:14,strafe:16,jump:6}},calm:{id:"calm",label:"冷静",description:"どの行動も均等に選び、状況補正がそのまま効く。反応はいちばん確か。",weights:{approach:20,shoot:22,evade:14,guard:16,retreat:8,strafe:16,jump:12}},cheerful:{id:"cheerful",label:"元気",description:"よく動き、よく撃つ。回避も多め。反応はふつう。",weights:{approach:24,shoot:26,evade:20,guard:6,retreat:4,strafe:20,jump:18}},free:{id:"free",label:"自由奔放",description:"ウェイトの偏りが小さく、その場の気分(乱数)で大きく揺れる。反応はムラが大きい。",weights:{approach:18,shoot:18,evade:16,guard:14,retreat:14,strafe:20,jump:16}},shy:{id:"shy",label:"臆病",description:"距離を取りたがり、詰められると露骨に下がる。反応は遅れがち。",weights:{approach:8,shoot:20,evade:18,guard:18,retreat:22,strafe:12,jump:5}}},Ml=Object.keys(oi);function KT(n){return Math.floor(Math.max(0,n)/50)+1}const kc=480*60*1e3;function ZT(n){const e=Math.min(Math.max(0,n),kc),t=Math.floor(e/6e4);return t<5?{coins:0,minutes:t,capped:n>kc}:{coins:t*2,minutes:t,capped:n>kc}}function JT(n){const e=n.foe;return e?e.windingUp&&e.windupKind==="melee"?"windup_melee":e.windingUp&&e.windupKind==="ranged"?"windup_ranged":e.airborne?"airborne":e.dashingToward?"dash_in":e.guarding?"foe_guard":e.tumbling?"foe_tumbling":null:null}const Ag={calm:.85,cautious:.8,cheerful:.7,aggressive:.65,shy:.6,free:.5};function jT(n){return Math.min(1,Math.max(0,.45+n*.11))}function QT(n){const e=Math.min(1,Math.max(0,n.skillScale??1));return Ag[n.personality]*e}const eA={windup_melee:{aggressive:{shoot:1.6,jump:1.5},cautious:{guard:2,evade:1.6},calm:{strafe:1.7,evade:1.3},cheerful:{evade:1.9},free:{jump:1.5},shy:{guard:1.7,retreat:1.8}},windup_ranged:{aggressive:{approach:1.6},cautious:{guard:1.9},calm:{evade:1.7},cheerful:{evade:2,strafe:1.4},free:{evade:1.3,jump:1.3},shy:{guard:1.7}},airborne:{aggressive:{shoot:1.6},cautious:{evade:1.8},calm:{shoot:1.4,evade:1.4},cheerful:{evade:1.8},free:{jump:1.5},shy:{retreat:1.8}},dash_in:{aggressive:{jump:1.6},cautious:{guard:2,evade:1.6},calm:{strafe:1.7},cheerful:{evade:1.8,strafe:1.4},free:{jump:1.3},shy:{retreat:2,guard:1.6}},foe_guard:{aggressive:{shoot:1.3},cautious:{strafe:1.7},calm:{strafe:1.5},cheerful:{strafe:1.6},free:{jump:1.4},shy:{shoot:1.2}},foe_tumbling:{aggressive:{approach:1.5,jump:1.4},cautious:{shoot:1.4},calm:{shoot:1.3},cheerful:{approach:1.4},free:{jump:1.4},shy:{shoot:1.5}}},tA={windup_melee:{guard:"斬りかかる気配。まず受け止める",strafe:"大振りの予備動作をいなして横へ",evade:"振りかぶった隙に身をかわす",shoot:"振りかぶった隙に先に打ち込む",jump:"斬撃を跳んでかわし、上から狙う",retreat:"斬撃の届かない所まで下がる"},windup_ranged:{evade:"チャージが見えた。撃たれる前に動く",guard:"チャージが見えた。正面で受け止める",approach:"撃たれる前に懐へ飛び込む",strafe:"射線から横へ外れる"},airborne:{shoot:"跳んだところを撃ち落とす",evade:"落ちてくる一撃をかわす",jump:"空中戦で迎え撃つ",retreat:"着地点から離れる"},dash_in:{jump:"詰めてきたところへ跳んで迎え撃つ",guard:"突っ込んできたら、まず受け止める",strafe:"詰めてきた相手をいなして、横から背後を狙う",evade:"突進を横っ跳びでかわす",retreat:"詰められた分だけ下がって間合いを戻す"},foe_guard:{strafe:"守りの正面を避けて角度を変える",shoot:"守りの上から削る",jump:"守りを跳び越えて上から狙う"},foe_tumbling:{shoot:"体勢を崩した。かわせないうちに撃ち込む",approach:"体勢を崩した。一気に決めにいく",jump:"体勢を崩した。跳び込んで決める"}},nA={windup_melee:"斬りかかる気配を読んで動く",windup_ranged:"射撃のチャージを読んで動く",airborne:"跳んできた相手を見て動く",dash_in:"詰めてきた相手を見て動く",foe_guard:"守りを固めた相手を見て動く",foe_tumbling:"体勢を崩した相手を見て攻め方を変える"};function rd(n,e){var t;return((t=tA[n])==null?void 0:t[e])??nA[n]}function wg(n,e){const i={...oi[n.personality].weights},s=[`性格「${oi[n.personality].label}」の基本傾向`],r=Ye[n.weapon].kind,a=r==="melee",o=fd(n.weapon,n.rangeBand,n.engageRange);if(o){const u=n.distance/Qh,h=dd(n.engageRange)?`攻撃の間合い(${Xl(n.weapon,n.engageRange).toFixed(1)}m)`:`基本間合い(${o.min.toFixed(1)}〜${o.max.toFixed(1)}m)`;u>o.max?(i.approach*=1.8,i.jump*=1.4,a?(i.shoot*=.4,i.jump*=1.6,s.push(`${h}より遠いので近づきたい(近接武器は遠距離が苦手)`)):s.push(`${h}より遠いので接近を優先`)):u<o.min?(i.retreat*=2.6,i.strafe*=1.8,i.approach*=.3,i.jump*=.5,s.push(`${h}より近いので、下がって距離を取り直す`)):s.push(`${h}の内。動きは相棒の判断に任せる`)}else iA(i,s,n.distance,r);sA(i,s,n);const l=JT(n),c=l!==null&&e!==void 0&&e<QT(n);if(c&&l){const u=eA[l][n.personality];for(const h of Object.keys(u))i[h]*=u[h]??1}return{weights:i,reasons:s,trigger:l,reacted:c}}function iA(n,e,t,i){const s=i==="melee",r=Nr(i)*Qh,a=!s&&t<r*Bl,o=!s&&!a&&t<=r*zl;t>110?(n.approach*=1.8,n.jump*=1.4,s?(n.shoot*=.4,n.jump*=1.6,e.push("遠いので近づきたい(近接武器は遠距離が苦手)")):!a&&!o&&e.push("距離が遠いので接近を優先")):t<=55?(n.approach*=.3,n.shoot*=1.5,n.jump*=.5,n.strafe*=.7,e.push("間合いに入ったので攻撃寄り")):(n.shoot*=1.25,n.strafe*=1.6,e.push("間合いを保ちながら攻撃寄り")),a?(n.retreat*=2.6,n.strafe*=1.8,n.approach*=.3,e.push("射撃の間合いより近いので、下がって距離を取り直す")):o&&(n.approach*=.3,n.shoot*=1.2,n.strafe*=1.3,e.push("射撃の間合いを保って撃ち合う"))}function sA(n,e,t){t.selfHpRatio>.3||(t.personality==="shy"||t.personality==="cautious"?(n.retreat*=2.2,n.guard*=1.8,n.approach*=.4,n.jump*=.3,e.push("HPが少なくて慎重になっている")):t.personality==="aggressive"?(n.shoot*=1.3,n.jump*=1.2,e.push("HPが少ないが攻めの姿勢は崩さない")):(n.evade*=1.5,n.guard*=1.3,n.jump*=.7,e.push("HPが少なくて守りを意識")))}function rA(n,e,t,i){if(i!=null&&i.gambit)return aA(n,i.gambit);const{weights:s,reasons:r,trigger:a,reacted:o}=wg(n,t),l=Object.entries(s),c=l.reduce((_,[,g])=>_+g,0);let u=Math.min(.999999,Math.max(0,e))*c,h="shoot";for(const[_,g]of l)if(u-=g,u<0){h=_;break}const d={base:r[0]};r.length>1&&(d.situation=r.slice(1).join(" / ")),o&&a&&(d.reaction=rd(a,h));const f=d.reaction?[...r,d.reaction].join(" / "):r.join(" / ");return{action:h,trigger:a,reacted:o,reasonParts:d,reason:f}}function aA(n,e){const{reasons:t}=wg(n),i=cd(e.rule),s=e.action,r=e.rule.cond,a=`ガンビット「${i}」`,o={base:t[0],gambit:a};t.length>1&&(o.situation=t.slice(1).join(" / "));let l=null;pA(r)&&(l=r,o.reaction=rd(r,s));const c=[...t,a,...o.reaction?[o.reaction]:[]].join(" / ");return{action:s,trigger:l,reacted:o.reaction!==void 0,reasonParts:o,reason:c,gambitLabel:i}}const Hl={windup_melee:"斬りかかろうとしている！",windup_ranged:"射撃をチャージしている！",airborne:"跳んできた！",dash_in:"詰めてきた！",foe_guard:"守りを固めた",foe_tumbling:"体勢を崩している！"},Rg=["approach","shoot","evade","guard","retreat","strafe","jump","cover","corner"],ms={approach:"接近",shoot:"攻撃",evade:"回避",guard:"ガード",retreat:"後退",strafe:"回り込み",jump:"ジャンプ",cover:"壁陰に隠れる",corner:"壁際に追い込む"},yp={approach:"前に出る",shoot:"先に打ち込む",evade:"身をかわす",guard:"ガードで受ける",retreat:"下がって間合いを取る",strafe:"横へ回り込む",jump:"跳んで仕掛ける",cover:"壁陰に隠れる",corner:"壁際に追い込む"},oA={windup_melee:"斬りかかる気配",windup_ranged:"射撃のチャージ",airborne:"跳び込み",dash_in:"詰め寄り",foe_guard:"相手の守り",foe_tumbling:"崩れた隙"};function lA(n){if(!n||typeof n!="object")return null;const e=n;return e.version!==1||typeof e.rivalName!="string"||!Array.isArray(e.decisions)||!Array.isArray(e.hits)||e.result!=="win"&&e.result!=="lose"&&e.result!=="draw"||!Ml.includes(e.rivalPersonality)||!Ml.includes(e.playerPersonality)?null:e}function Sp(n){let e=null;for(const t of Rg)n[t]>0&&(e===null||n[t]>n[e])&&(e=t);return e}function bp(){return{approach:0,shoot:0,evade:0,guard:0,retreat:0,strafe:0,jump:0,cover:0,corner:0}}function Cg(n){const e=n.decisions.filter(u=>u.actor==="player"),t=bp(),i=bp();let s=0,r=0;for(const u of e)t[u.action]+=1,u.trigger!==null&&(r+=1,u.reacted&&(s+=1,i[u.action]+=1));const a=oi[n.playerPersonality].label,o=Sp(t);if(!o)return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:`${a}な性格だが、今回は判断を下す前に決着した。`};const l=`${a}らしく、${yp[o]}判断が目立った（${e.length}回中${t[o]}回）。`;let c;if(r===0)c="相手の仕掛けを読む場面はなかった。";else if(s===0)c=`相手の仕掛けには${r}回とも反応できなかった。`;else{const u=Sp(i);c=`相手の仕掛けには${r}回中${s}回反応し、${yp[u]}場面が多かった。`}return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:l+c}}const Ep=["ko_dealt","ko_taken","first_reaction","missed","final"];function cA(n){const e=f=>f==="player"?n.playerName||"この子":n.rivalName,t=f=>f==="player"?"rival":"player",i=(f,_)=>{let g;for(const m of n.decisions)m.actor===f&&m.tMs<=_&&(g=m);return g},s=f=>f.reacted&&f.reactionLine?`${ms[f.action]}「${f.reactionLine}」`:ms[f.action],r=f=>f?`（直前の判断：${s(f)}）`:"",a=[],o=n.hits.find(f=>f.attacker==="player");o&&a.push({kind:"ko_dealt",tMs:o.tMs,text:`${e("player")}の一撃が${e("rival")}を撃破した${r(i("player",o.tMs))}`});const l=n.hits.find(f=>f.attacker==="rival");l&&a.push({kind:"ko_taken",tMs:l.tMs,text:`${e("rival")}の一撃で${e("player")}が撃破された${r(i("rival",l.tMs))}`});const c=n.decisions.find(f=>f.actor==="player"&&f.reacted&&f.trigger!==null);c&&c.trigger&&a.push({kind:"first_reaction",tMs:c.tMs,text:`初めての読み勝ち：${e("rival")}が${Hl[c.trigger]} → ${e("player")}は${s(c)}`});const u=n.hits.find(f=>f.missedReaction);if(u){const f=t(u.attacker),_=i(f,u.tMs),g=_!=null&&_.trigger&&!_.reacted?`${oA[_.trigger]}を見ていたのに`:"";a.push({kind:"missed",tMs:u.tMs,text:`読み負け：${e(f)}は${g}反応が間に合わず、撃破された`})}const h=i("player",1/0),d=i("rival",1/0);if(h||d){const f=[];h&&f.push(`${e("player")}は${s(h)}`),d&&f.push(`${e("rival")}は${s(d)}`),a.push({kind:"final",tMs:Math.max((h==null?void 0:h.tMs)??0,(d==null?void 0:d.tMs)??0),text:`最後の読み合い：${f.join("、")}`})}return a.sort((f,_)=>f.tMs-_.tMs||Ep.indexOf(f.kind)-Ep.indexOf(_.kind))}const uA=2500,Lg=10,Ig=25,hA=1.8,Gl={windup_melee:null,windup_ranged:null,airborne:null,dash_in:null,foe_guard:null,foe_tumbling:null,foe_far:{min:2,max:60,def:Ig,step:.5,unit:"m"},foe_near:{min:.5,max:20,def:hA,step:.1,unit:"m"},los_blocked:null,foe_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},self_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"}},Ft=(n,e,t)=>Math.min(t,Math.max(e,n));function yl(n){const e=Gl[n.cond];return e?typeof n.param=="number"&&Number.isFinite(n.param)?n.param:e.def:null}function ka(n){const e=n.cooldownSec;return typeof e=="number"&&Number.isFinite(e)&&e>=0?e*1e3:uA}function Pg(n,e){const t=Gl[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Ft(e,t.min,t.max)}function Ng(n){if(!(typeof n!="number"||!Number.isFinite(n)))return Ft(n,0,Lg)}const io={approach:{label:"停止距離",min:.8,max:30,step:.1,unit:"m"},shoot:{label:"間合い",min:.8,max:60,step:.2,unit:"m"},evade:null,guard:null,retreat:{label:"距離",min:.5,max:40,step:.5,unit:"m"},strafe:{label:"半径",min:.8,max:30,step:.2,unit:"m"},jump:null,cover:{label:"壁からの距離",min:.5,max:3,step:.1,unit:"m"},corner:{label:"間合い",min:.8,max:30,step:.2,unit:"m"}},Hc=2500;function ad(n,e){const t=io[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Ft(e,t.min,t.max)}function Ha(n){return ad(n.action,n.aparam)??null}const Dg=["windup_melee","windup_ranged","airborne","dash_in","foe_guard","foe_tumbling"],dA=[...Dg,"foe_far","foe_near","los_blocked","foe_near_wall","self_near_wall"],fA={windup_ranged:"相手が射撃チャージ",windup_melee:"相手が斬りかかり",airborne:"相手が滞空",dash_in:"相手が詰めてきた",foe_guard:"相手が防御中",foe_tumbling:"相手がタンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線が遮られている",foe_near_wall:"敵が壁際",self_near_wall:"自分が壁際"},od={windup_ranged:"射撃チャージ中",windup_melee:"斬りかかり",airborne:"滞空中",dash_in:"詰めてきた",foe_guard:"防御中",foe_tumbling:"タンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線遮断",foe_near_wall:"敵壁際",self_near_wall:"自分壁際"};function pA(n){return Dg.includes(n)}function Vl(n,e=!1){const t=(e?od:fA)[n.cond],i=yl(n),s=Gl[n.cond];if(i===null||!s)return t;const r=`${+i.toFixed(2)}${s.unit}`,a=n.cond==="foe_far"?"超":n.cond==="foe_near"?"未満":"以下";return`${t}(${r}${a})`}function ld(n){const e=n.side==="right"?"（右）":n.side==="left"?"（左）":"",t=Ha(n),i=io[n.action],s=t!==null&&i?`（${i.label}${t.toFixed(1)}${i.unit}）`:"";return`${ms[n.action]}${e}${s}`}function cd(n){return`${Vl(n)} → ${ld(n)}`}function mA(n,e){const t=e.snap,i=yl(n)??0;switch(n.cond){case"windup_melee":return t.windingUp&&t.windupKind==="melee";case"windup_ranged":return t.windingUp&&t.windupKind==="ranged";case"airborne":return t.airborne;case"dash_in":return t.dashingToward;case"foe_guard":return t.guarding;case"foe_tumbling":return t.tumbling;case"foe_far":return e.distance>i;case"foe_near":return e.distance<i;case"los_blocked":return!!e.selfPos&&!!e.foePos&&Xs(e.selfPos.x,e.selfAlt??0,e.selfPos.z,e.foePos.x,e.foeAlt??0,e.foePos.z,0)!==null;case"foe_near_wall":return!!e.foePos&&vp(e.foePos)<=i;case"self_near_wall":return!!e.selfPos&&vp(e.selfPos)<=i}}function gA(n,e,t,i){for(const s of n){const r=t[s.id];if(!(r!==void 0&&i-r<ka(s))&&mA(s,e))return{rule:s,action:s.action}}return null}function ud(n){return 3+Math.min(5,Math.floor(Math.max(0,n)/5))}function Zu(){return[{id:"g1",cond:"windup_ranged",action:"guard"},{id:"g2",cond:"dash_in",action:"strafe",side:"right"}]}const Tp=[[],[{cond:"windup_ranged",action:"guard"}],[{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"}],[{cond:"windup_ranged",action:"retreat"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_ranged",action:"retreat"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"foe_guard",action:"approach"},{cond:"windup_ranged",action:"cover"}]];function _A(n){const e=Math.min(Tp.length-1,Math.max(0,Math.floor(n)||0));return Tp[e].map((t,i)=>({...t,id:`r${i+1}`}))}function xA(n){if(!Array.isArray(n))return Zu();const e=[],t=new Set;for(const i of n){if(!i||typeof i!="object")continue;const s=i;if(typeof s.id!="string"||!s.id||t.has(s.id)||!dA.includes(s.cond)||!Rg.includes(s.action))continue;const r={id:s.id,cond:s.cond,action:s.action};(s.side==="left"||s.side==="right")&&(r.side=s.side);const a=Pg(r.cond,s.param);a!==void 0&&(r.param=a);const o=Ng(s.cooldownSec);o!==void 0&&(r.cooldownSec=o);const l=ad(r.action,s.aparam);l!==void 0&&(r.aparam=l),t.add(s.id),e.push(r)}return n.length>0&&e.length===0?Zu():e}const Bs={min:.8,max:60,step:.2},hd=1.8,vA=1;function Ug(n){return Ye[n].kind==="ranged"?{min:10,max:18}:{min:.8,max:1.6}}function Fg(n,e,t="min"){const i=n&&typeof n=="object"?n:null,s=o=>typeof o=="number"&&Number.isFinite(o);if(!i||!s(i.min)||!s(i.max))return Ug(e);let r=Ft(i.min,Bs.min,Bs.max),a=Ft(i.max,Bs.min,Bs.max);return r>a&&(t==="min"?a=r:r=a),{min:r,max:a}}function Wl(n,e){if(Ye[e].kind==="ranged")return{min:n.min,max:n.max};const t=Math.min(n.max,hd);return{min:Math.min(n.min,vA,t),max:t}}function dd(n){return typeof n=="number"&&Number.isFinite(n)&&n>0}function Xl(n,e){return Ye[n].kind==="melee"?Math.min(e,hd):e}function MA(n,e){const t=Xl(n,e);let i=t*zl;return Ye[n].kind==="melee"&&(i=Math.min(i,hd)),{min:Math.min(t*Bl,i),max:i}}function fd(n,e,t){return dd(t)?MA(n,t):e?Wl(e,n):null}const Ju={min:.7,max:1.6},yA=900,SA=["evade","strafe","retreat","guard"];function Ap(n){return SA.includes(n)}function so(n,e,t){const i=Ye[n].kind;if(i!=="ranged")return null;const s=Nr(i),r=fd(n,e,t)??{min:s*Bl,max:s*zl};return{min:r.min*Ju.min,max:r.max*Ju.max}}function bA(n,e,t,i){const s=so(n,t,i);return s!==null&&e>=s.min&&e<=s.max}function EA(n,e){return Ye[n].kind==="ranged"&&e.inEnvelope&&e.losClear&&e.cooldownReady}const TA={fire_first:"撃てる間合い。かわしながら撃ち返す",counter:"かわした直後、反撃に転じる"};function AA(n,e){const t=Ye[e.weapon].kind==="ranged",i=e.counterUntil>e.nowMs,s=h=>{let d=i?e.counterUntil:0;return t?h.action==="shoot"?d=0:h.reacted&&Ap(h.action)&&(d=e.nowMs+yA):d=0,{decision:h,override:null,moveAlong:null,counterUntil:d}};if(n.gambitLabel!==void 0||!t||!e.fireReady||n.action==="shoot")return s(n);let r=null;if(i?r="counter":n.reacted&&Ap(n.action)&&(r="fire_first"),!r)return s(n);const a=n.action,o=a==="evade"||a==="strafe"||a==="retreat"?a:null,l={...n.reasonParts};n.reacted&&n.trigger&&(l.reaction=rd(n.trigger,"shoot"));const c=TA[r],u=[l.base,l.situation,l.reaction,c].filter(h=>!!h);return{decision:{...n,action:"shoot",reasonParts:l,reason:u.join(" / ")},override:r,moveAlong:o,counterUntil:0}}function $l(n,e,t){const i=so(n,e,t);return i?i.max:ET}const wA="遠いので全速で間合いへ詰める",wp=["windup_melee","windup_ranged"];function RA(n,e){const t=n.reacted&&n.trigger!==null&&wp.includes(n.trigger);if(n.gambitLabel!==void 0||t||e.distWorld<=$l(e.weapon,e.band,e.engageRange))return{decision:n,rush:!1};const{base:i,situation:s}=n.reasonParts,r=[i,s,wA].filter(l=>!!l).join(" / "),a=n.trigger!==null&&wp.includes(n.trigger)?n.trigger:null,o={base:i};return s&&(o.situation=s),{decision:{...n,action:"approach",trigger:a,reacted:!1,reasonParts:o,reason:r},rush:!0}}const Rp=[2,2,3,3,4,4];function Cp(n,e){const t=Ye[n].volley;if(n!=="missile"||e===void 0||e===null)return t;const i=Math.min(Rp.length-1,Math.max(0,Math.floor(e)||0));return Math.min(t,Rp[i])}function Lp(n,e=Ye[n].volley){return Math.max(0,e-1)*Ye[n].volleyIntervalMs}const CA=.06;function LA(n,e){return Math.max(0,Math.floor(n))*(1-Ft(e,0,1))*CA}const Og=2.4,IA=3500,PA=1.3,NA=.8,DA=300,Ip=.4,UA=.2,FA=.15,OA=Og,BA=120,pd=(n,e)=>({x:n.x*e,y:n.y*e,z:n.z*e}),kn=n=>{const e=$s(n);return e>1e-9?pd(n,1/e):{x:0,y:0,z:1}},Bg=(n,e)=>Math.acos(Ft(ri(kn(n),kn(e)),-1,1));function zA(n){const e=Math.max(1,Math.floor(n));return Array.from({length:e},(t,i)=>({yaw:e===1?0:-Ip+2*Ip*i/(e-1),pitch:UA}))}function kA(n,e,t,i,s=Ye.missile.projectileSpeed){const r=e.x-n.x,a=e.z-n.z,o=(Math.hypot(r,a)>1e-6?Math.atan2(r,a):0)+t,l=Math.cos(i);return{pos:{...n},vel:{x:Math.sin(o)*l*s,y:Math.sin(i)*s,z:Math.cos(o)*l*s},ageMs:0,locked:!0,los:kn(yn(e,n)),losOverMs:0}}function HA(n,e,t){return t>0?Bg(n,e)/t:0}function GA(n,e,t){const i=kn(n),s=kn(e),r=Math.acos(Ft(ri(i,s),-1,1)),a=Math.max(0,t);if(r<=a)return s;const o=Math.sin(r);if(o<1e-6){const u=kn({x:i.z,y:0,z:-i.x});return kn({x:i.x*Math.cos(a)+u.x*Math.sin(a),y:i.y*Math.cos(a),z:i.z*Math.cos(a)+u.z*Math.sin(a)})}const l=Math.sin(r-a)/o,c=Math.sin(a)/o;return kn({x:i.x*l+s.x*c,y:i.y*l+s.y*c,z:i.z*l+s.z*c})}function VA(n,e,t){const i=Math.max(0,t),s=$s(n.vel);let r=kn(n.vel),a=n.locked,o=n.los,l=n.losOverMs??0;if(a){const u=yn(e,n.pos),h=kn(u),d=n.ageMs>=DA;d&&o&&(l=HA(o,h,i)>OA?l+i*1e3:0),o=h,d&&(Bg(r,u)>NA||l>=BA)?a=!1:r=GA(r,u,Og*i)}const c=pd(r,s);return{pos:{x:n.pos.x+c.x*i,y:n.pos.y+c.y*i,z:n.pos.z+c.z*i},vel:c,ageMs:n.ageMs+i*1e3,locked:a,los:o,losOverMs:l}}function WA(n,e,t){const i=yn(e,n),s=ri(i,i),r=s<1e-12?0:Ft(ri(yn(t,n),i)/s,0,1);return $s(yn(t,{x:n.x+i.x*r,y:n.y+i.y*r,z:n.z+i.z*r}))}function Pp(n,e,t,i,s=Sn){return Xs(n.x,n.y,n.z,e.x,e.y,e.z,FA,s)?"tower":WA(n,e,t)<=PA?"hit":e.y<=0?"ground":i>=IA?"expired":null}const zg=1.2,XA=.5,$A=Math.PI/3,qA=5,YA=25,KA=1.5,ZA=8,ju=.1,JA=120,md=14,jA=4.3*1.5*1.4*1.6,QA=5.2,ew=2.2,Np=(n,e)=>({x:n.y*e.z-n.z*e.y,y:n.z*e.x-n.x*e.z,z:n.x*e.y-n.y*e.x});function tw(n){return Ft(qA-n*YA,KA,ZA)}function kg(n,e,t,i){const s=i>0?$s(yn(e,n))/i:0;return{x:e.x+t.x*s,y:e.y+t.y*s,z:e.z+t.z*s}}function nw(n,e){return Ft(Math.min(n,e),0,1)}function iw(n,e,t,i,s){const r=kn(n),a=Math.abs(r.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},o=kn(Np(r,a)),l=Np(r,o),c=Math.max(0,e)*Math.PI/180*nw(i,s),u=t*Math.PI*2,h=Math.cos(c),d=Math.sin(c),f=o.x*Math.cos(u)+l.x*Math.sin(u),_=o.y*Math.cos(u)+l.y*Math.sin(u),g=o.z*Math.cos(u)+l.z*Math.sin(u);return kn({x:r.x*h+f*d,y:r.y*h+_*d,z:r.z*h+g*d})}function sw(n,e,t,i,s){const r=s(),a=s(),o=s();return pd(iw(yn(e,n),i,r,a,o),t)}function rw(n,e){const t=-e.x,i=-e.z,s=Math.hypot(t,i);return s<1e-9?!1:(Math.sin(n)*t+Math.cos(n)*i)/s>=Math.cos($A)-1e-12}function aw(n,e,t){return n&&rw(e,t)?XA:zg}function Dp(n,e,t,i,s,r,a=Sn){const o=sd(n,e,t,i);if(o.dist<=s){const c=bg(n,e,t,i,s)??o.t,u={x:n.x+(e.x-n.x)*c,y:n.y+(e.y-n.y)*c,z:n.z+(e.z-n.z)*c},h=Xs(n.x,n.y,n.z,u.x,u.y,u.z,ju,a);return h?{kind:"tower",obstacle:h}:{kind:"hit",t:c}}const l=Xs(n.x,n.y,n.z,e.x,e.y,e.z,ju,a);return l?{kind:"tower",obstacle:l}:e.y<=0?{kind:"ground"}:r>=JA?{kind:"spent"}:null}function Hg(n,e,t,i,s=md){const r=Math.hypot(t,i);if(r<1e-9)return[n,e];const a=t/r,o=i/r,l=n*a+e*o;return l>=s?[n,e]:[n+a*(s-l),e+o*(s-l)]}const ow=1;function Gg(n,e,t=ow){if(!n)return{x:e.x,y:e.y,z:e.z};const i=Ft(t,0,1);return{x:n.x*i+e.x*(1-i),y:n.y*i+e.y*(1-i),z:n.z*i+e.z*(1-i)}}const Up=450,lw=900,Qu=3.1*1.4*1.6,Vg=.8,cw=1.6,uw=.6,hw=8,gd=.5,Wg=60,dw=.45;function _d(n){return Up+Ft(n,0,1)*(lw-Up)}function Xg(n,e,t){const i=Nr(Ye[n].kind),s=fd(n,e,t)??{min:i*Bl,max:i*zl};return{hold:(s.min+s.max)/2,far:s.max}}function fw(n){let e=Qu*Vg*Math.max(0,n.moveMul);n.melee&&n.distW<=hw&&(e=Math.min(e,Qu/Math.max(1,n.boostMul)));const t=e*uw,i=Ft((n.distW-n.holdDist)*cw,-t,t);return{x:n.dirX*i-n.dirZ*n.side*e,z:n.dirZ*i+n.dirX*n.side*e}}const pw=80,Fp=100,mw=250,Op=350,gw=550;function $g(n,e,t){const i=t!==null?pw:Wg,s=t!==null?t:e;if(n>=i)return 0;const r=Math.max(1e-6,i-s);return dw*Ft((i-n)/r,0,1)}function _w(n){return Fp+Ft(n,0,1)*(mw-Fp)}function xw(n){return Op+Ft(n,0,1)*(gw-Op)}function Bp(n,e,t,i,s,r,a,o=Sn){if(s<=0)return!1;const l=r>0?o.filter(c=>c.h>r):o;return hg(n,e,n+t*s,e+i*s,a,l)!==null}function vw(n,e,t,i,s=0){const r=Math.hypot(e.x,e.z);if(r<1e-9)return{vx:e.x,vz:e.z};const a=i??r*gd;if(!(a>0))return{vx:e.x,vz:e.z};const o=e.x/r,l=e.z/r,c=-l,u=o;let h=null;for(const E of t){const M=E.x-n.x,R=E.z-n.z,A=E.r+s,x=M*o+R*l,b=M*c+R*u;x<=0||x-A>a||Math.abs(b)>=A||(!h||x<h.along)&&(h={rx:M,rz:R,along:x,lat:b,c:A})}if(!h)return{vx:e.x,vz:e.z};const d=h.lat>0?-1:1,f=Math.hypot(h.rx,h.rz),_=h.rx/f,g=h.rz/f,m=f>h.c?Math.asin(h.c/f):Math.PI/2,p=Math.cos(m),v=Math.sin(m)*d;return{vx:(_*p-g*v)*r,vz:(g*p+_*v)*r}}const zp=3.5,Mw=16,yw=3,kp=1e3,Sw=2e3;function bw(n,e){return(Math.max(0,n)+Math.max(0,e))/2}function Ew(n){return(Ft(n,0,1)*2-1)*yw}function Tw(n){return kp+Ft(n,0,1)*(Sw-kp)}function Aw(n,e,t,i,s,r){if(i===null||r||n>td||i<zp)return mg(n,e,t);const a=Ft(i+s,zp,Mw);return t?Math.max(a,dg):a}const ww=700,Hp=250,Rw=500,Cw=Sg;function qg(n,e){return Math.min(jA*Math.max(0,n),Cw/Math.max(1,e))}function Lw(n,e,t,i){const s=i?i==="right"?1:-1:t<.5?1:-1;return{startMs:n,untilMs:n+ww,flipAtMs:n+Hp+Ft(e,0,1)*(Rw-Hp),side:s}}function xd(n,e){return!n||e<n.startMs||e>=n.untilMs?0:e<n.flipAtMs?n.side:n.side===1?-1:1}function ca(n,e,t,i){if(dd(t))return Xl(n,t);const s=Nr(Ye[n].kind);if(!e)return s;const r=Wl(e,n),a=Ft(s,r.min,r.max);return i!==void 0&&i<=a?r.min:a}const Iw={ranged:[{min:6.6,max:30},{min:8,max:26.6},{min:9.4,max:23.4},{min:10,max:20.6},{min:11.4,max:18.6},{min:12,max:16.6}],melee:[{min:.8,max:3},{min:.8,max:2.6},{min:.8,max:2.2},{min:.8,max:1.8},{min:.8,max:1.6},{min:.8,max:1.4}]};function Pw(n,e){const t=Iw[Ye[e].kind],i=Math.min(t.length-1,Math.max(0,Math.floor(n)||0));return{...t[i]}}const Yg=30;function Nw(n,e){return Ye[e].kind!=="ranged"?{...n}:{min:n.min,max:Math.max(n.max,Yg)}}const Dw=Yg;function Uw(n){return Math.max(n,Dw)*Ju.max}function Fw(n,e,t){return n+Math.max(0,e)*(t/1e3)}function Ow(n){return Ye[n.weapon].kind==="ranged"&&n.approaching&&n.intent&&!n.windingUp&&!n.tumbling&&n.cooldownReady&&n.distWorld<=n.lockRange&&n.losClear}const hr={normal:.25,rare:.15,super:.05},Kg=[{id:"back:ribbon",label:"リボン",kind:"back",value:"ribbon",rarity:"normal",unlockable:!0},{id:"weapon:hammer",label:"ハンマー",kind:"weapon",value:"hammer",rarity:"normal",unlockable:!0},{id:"ear:rabbit",label:"うさ耳",kind:"ear",value:"rabbit",rarity:"rare",unlockable:!0},{id:"back:jet",label:"ジェットパック",kind:"back",value:"jet",rarity:"rare",unlockable:!0},{id:"ear:headgear",label:"ヘッドギア",kind:"ear",value:"headgear",rarity:"super",unlockable:!0},{id:"weapon:dagger",label:"デュアルダガー",kind:"weapon",value:"dagger",rarity:"super",unlockable:!0}];function Bw(n,e){const t=Math.min(.999999,Math.max(0,e)),i=t<hr.super?["super","rare","normal"]:t<hr.super+hr.rare?["rare","normal"]:t<hr.super+hr.rare+hr.normal?["normal"]:[];if(i.length===0)return{droppedId:null,rarity:null,bonusCoins:0};for(const s of i){const r=Kg.filter(a=>a.rarity===s&&!n.includes(a.id));if(r.length>0){const a=t*997%1;return{droppedId:r[Math.floor(a*r.length)%r.length].id,rarity:s,bonusCoins:0}}}return{droppedId:null,rarity:null,bonusCoins:50}}function zw(n,e){return n?{coins:35+Math.max(0,Math.floor(e)||0)*10}:{coins:8}}const Fs=[{name:"ブロンズ",minWins:0},{name:"シルバー",minWins:5},{name:"ゴールド",minWins:12},{name:"プラチナ",minWins:22},{name:"ダイヤ",minWins:35},{name:"マスター",minWins:55}];function ua(n){let e=0;for(let i=0;i<Fs.length;i++)n>=Fs[i].minWins&&(e=i);const t=e+1<Fs.length?Fs[e+1]:null;return{rank:Fs[e],index:e,next:t,winsToNext:t?t.minWins-n:0}}const Gc=[{name:"ミント",personality:"cheerful",weapon:"blaster",hairStyle:"twin",hairColor:"#57b96a",outfitColor:"#3cb8a6",ear:"cat",back:"wing"},{name:"ソラ",personality:"free",weapon:"blaster",hairStyle:"short",hairColor:"#5aa7e5",outfitColor:"#5aa7e5",ear:"antenna",back:"none"},{name:"ピノ",personality:"shy",weapon:"wand",hairStyle:"braid",hairColor:"#b58a3c",outfitColor:"#e5a83c",ear:"none",back:"pack"},{name:"カエデ",personality:"calm",weapon:"blade",hairStyle:"long",hairColor:"#a03c2e",outfitColor:"#9a6ff0",ear:"none",back:"ribbon"},{name:"ユズ",personality:"aggressive",weapon:"hammer",hairStyle:"ponytail",hairColor:"#e5a83c",outfitColor:"#e56363",ear:"cat",back:"none"},{name:"リン",personality:"cautious",weapon:"wand",hairStyle:"bob",hairColor:"#666f7a",outfitColor:"#7a6ff0",ear:"headgear",back:"pack"},{name:"アカリ",personality:"aggressive",weapon:"dagger",hairStyle:"twin",hairColor:"#e56363",outfitColor:"#e5639a",ear:"rabbit",back:"jet"},{name:"ハヤテ",personality:"cheerful",weapon:"missile",hairStyle:"short",hairColor:"#d9d9e3",outfitColor:"#5a6b8c",ear:"antenna",back:"jet"},{name:"シズク",personality:"calm",weapon:"blade",hairStyle:"braid",hairColor:"#3cb8a6",outfitColor:"#4455cc",ear:"antenna",back:"wing"}];function kw(n){return{spec:Gc[Math.floor(Math.min(.999999,Math.max(0,n))*Gc.length)%Gc.length]}}const Hw=6,Gw=3.33,Vw=10;function Ww(n){return n==="foe_low_hp"?"foe_tumbling":n==="self_low_hp"?"windup_ranged":null}function Xw(n,e){let t=n.rangeBand;const i=t&&typeof t=="object"?t:null;if(Ye[e].kind==="ranged"&&i&&typeof i.min=="number"&&typeof i.max=="number"&&Number.isFinite(i.min)&&Number.isFinite(i.max)&&i.max<=Hw){const r=a=>Math.round(a*Gw*100)/100;t={min:r(i.min),max:r(i.max)}}const s=Array.isArray(n.gambits)?n.gambits.map(r=>{if(!r||typeof r!="object")return r;const a=r,o=Ww(a.cond);if(o){const l={...a,cond:o};return delete l.param,l}return a.cond==="foe_far"&&typeof a.param=="number"&&a.param<Vw?{...a,param:Ig}:r}):n.gambits;return{rangeBand:t,gambits:s}}const Gp={aggressive:{home:[{text:"「次の相手はどこだ？ 腕が鳴るぜ」",minBondLevel:1},{text:"「あんたの作戦、悪くない。…悪くないだけだ」",minBondLevel:2},{text:"「負ける気がしねえ。あんたが見てるからな」",minBondLevel:3}],pet:[{text:"「な、なでるな…！ …もうちょっとだけなら」",minBondLevel:1},{text:"「へへ、悪くない気分だ」",minBondLevel:2}],pre:[{text:"「行くぞ！ 全力で潰す！」",minBondLevel:1}],win:[{text:"「当然の結果だ！ 次も頼むぜ」",minBondLevel:1}],lose:[{text:"「くそっ…！ 次は絶対勝つ」",minBondLevel:1}]},cautious:{home:[{text:"「無理は禁物です。準備を整えてから、ね」",minBondLevel:1},{text:"「あなたの判断、信頼しています」",minBondLevel:2},{text:"「一緒にいると、落ち着いて考えられるんです」",minBondLevel:3}],pet:[{text:"「わっ…！ びっくりしました。…嫌じゃないです」",minBondLevel:1},{text:"「ありがとうございます。ほっとします」",minBondLevel:2}],pre:[{text:"「相手の出方を見てから動きます」",minBondLevel:1}],win:[{text:"「勝てました。慎重にいって正解でしたね」",minBondLevel:1}],lose:[{text:"「負けは負け。敗因を整理しましょう」",minBondLevel:1}]},calm:{home:[{text:"「今日もよろしく。状況は良好だよ」",minBondLevel:1},{text:"「君の選ぶパーツ、センスがいいと思う」",minBondLevel:2},{text:"「君といると判断が冴える。理由は…まだ秘密」",minBondLevel:3}],pet:[{text:"「うん、ありがとう。落ち着く」",minBondLevel:1},{text:"「…悪くない感触だ」",minBondLevel:2}],pre:[{text:"「観察して、的確に対処する」",minBondLevel:1}],win:[{text:"「想定通りの勝利。お疲れさま」",minBondLevel:1}],lose:[{text:"「データは取れた。次に活かそう」",minBondLevel:1}]},cheerful:{home:[{text:"「今日も一緒にがんばろう！」",minBondLevel:1},{text:"「新しいパーツ、似合うかな…？」",minBondLevel:2},{text:"「あのね、勝ったらまず報告しに来るって決めてるの！」",minBondLevel:3}],pet:[{text:"「えへへ、なでなで充電できた！」",minBondLevel:1},{text:"「あったかーい。そのままもうちょっと…」",minBondLevel:2}],pre:[{text:"「いっくよー！ 見ててね！」",minBondLevel:1}],win:[{text:"「やったー！ わたし強いでしょう？」",minBondLevel:1}],lose:[{text:"「うぅ…次は勝つもん！」",minBondLevel:1}]},free:{home:[{text:"「今日はどんな気分かな～、わたしにも分からない」",minBondLevel:1},{text:"「パーツ？ 気分で選んでいいよ」",minBondLevel:2},{text:"「退屈だけはごめんだね。あんたといると退屈しないけど」",minBondLevel:3}],pet:[{text:"「お、なでたね。じゃあお返しに回るね」",minBondLevel:1},{text:"「ふふ、くすぐったい」",minBondLevel:2}],pre:[{text:"「さーて、どうなるかな？」",minBondLevel:1}],win:[{text:"「勝っちゃった。ま、そんな日もある」",minBondLevel:1}],lose:[{text:"「負けた～。お腹すいた」",minBondLevel:1}]},shy:{home:[{text:"「あ、あの…今日もよろしくお願いします…」",minBondLevel:1},{text:"「バトル、怖いけど…あなたのために頑張ります」",minBondLevel:2},{text:"「あなたのそばが、いちばん落ち着く場所です」",minBondLevel:3}],pet:[{text:"「ひゃっ…！ …あ、ありがとうございます…」",minBondLevel:1},{text:"「えへへ…なでられるの、好きです」",minBondLevel:2}],pre:[{text:"「こ、怖くない…大丈夫…行きます…！」",minBondLevel:1}],win:[{text:"「か、勝てました…！ ほんとに…？」",minBondLevel:1}],lose:[{text:"「ごめんなさい…もっと強くなります…」",minBondLevel:1}]}};function ro(n,e,t,i){const s=Gp[n][e].filter(a=>a.minBondLevel<=t),r=s.length>0?s:Gp[n][e];return r[Math.floor(Math.min(.999999,Math.max(0,i))*r.length)%r.length].text}const eh=3,ql=3,$w=4e3,qw=5,Yw=md;function Kw(n=0){return{lamps:eh,used:0,lastAttackAt:n,lastThreatAt:n,lastRegenAt:n}}function Zw(n,e,t){return n||t<e}function Jw(n,e,t){return e||n.lamps<=0?!1:(n.lamps-=1,n.used+=1,n.lastThreatAt=t,!0)}function jw(n,e,t){if(e&&(n.lastAttackAt=t),n.lamps>=ql)return!1;const i=Math.max(n.lastAttackAt,n.lastThreatAt,n.lastRegenAt);return t-i<$w?!1:(n.lamps+=1,n.lastRegenAt=t,!0)}function Qw(n,e=Sn){const t=Math.hypot(n.shotVel.x,n.shotVel.z),i=t<1e-9?1:-n.shotVel.z/t,s=t<1e-9?0:n.shotVel.x/t,r=(n.center.x-n.shotFrom.x)*i+(n.center.z-n.shotFrom.z)*s,a=n.vel.x*i+n.vel.z*s,o=1e-6,l=r>o?1:r<-o||a<-o?-1:1,c=f=>{const _=qw+(f===l?0:Math.abs(r));return{x:n.center.x+i*f*_,z:n.center.z+s*f*_,dirX:i*f,dirZ:s*f,side:f}},u=f=>Math.hypot(f.x,f.z)>Dn||Xs(n.center.x,n.altitude,n.center.z,f.x,n.altitude,f.z,n.bodyR,e)!==null,h=c(l);if(!u(h))return h;const d=c(l===1?-1:1);return u(d)?h:d}const vd=n=>n==="strafe"||n==="evade";function eR(n,e){n.cond=e,delete n.param}function tR(n,e){n.action=e,vd(e)?n.side=n.side??"right":delete n.side,delete n.aparam}function nR(n,e){const t=Pg(n.cond,e);t===void 0?delete n.param:n.param=t}function iR(n,e){const t=Ng(e);t===void 0?delete n.cooldownSec:n.cooldownSec=t}function sR(n,e){const t=e===null?void 0:ad(n.action,e);t===void 0?delete n.aparam:n.aparam=t}function Vp(n,e,t){return e<0||t<0||e>=n.length||t>=n.length||e===t?!1:([n[e],n[t]]=[n[t],n[e]],!0)}function Wp(n,e,t){const i=Math.round(n/t.step)*t.step,s=Math.abs(i-n)<1e-9?n+e*t.step:e>0?Math.ceil(n/t.step)*t.step:Math.floor(n/t.step)*t.step;return Math.min(t.max,Math.max(t.min,+s.toFixed(4)))}function Zg(n,e){return Math.min(e.max,Math.max(e.min,+(Math.round(n/e.step)*e.step).toFixed(4)))}const rR={min:0,max:Lg,step:.5};function aR(n){const e=io[n];return e?Zg((e.min+e.max)/2,e):null}function oR(n){const e=vd(n.action)?n.side==="left"?"（左）":"（右）":"";return`${ms[n.action]}${e}`}function Yl(n){return`${Vl(n,!0)} → ${oR(n)}`}function Jg(n){const e=[],t=io[n.action],i=Ha(n);return t&&i!==null&&e.push(`${t.label}${i.toFixed(1)}${t.unit}`),e.push(`再発動 ${+(ka(n)/1e3).toFixed(2)}秒`),e.join(" ・ ")}function lR(n){return n==="foe_far"?"超":n==="foe_near"?"未満":"以下"}const cR=[{title:"相手の仕掛け",items:["windup_ranged","windup_melee","dash_in","airborne"]},{title:"相手の状態",items:["foe_guard","foe_tumbling"]},{title:"距離",items:["foe_far","foe_near"]},{title:"地形",items:["los_blocked","foe_near_wall","self_near_wall"]}],uR=[{title:"守る・かわす",items:["guard","evade","retreat","cover"]},{title:"動く",items:["strafe","jump"]},{title:"攻める",items:["shoot","approach","corner"]}],hR={windup_ranged:"射撃の溜め・ロックしたミサイルが飛来中",windup_melee:"近接攻撃の溜めに入った",dash_in:"ダッシュでこちらへ詰めてきた",airborne:"相手が空中にいる",foe_guard:"相手がガードを構えている",foe_tumbling:"衝突で姿勢を崩している",foe_far:"相手との距離がしきい値より遠い",foe_near:"相手との距離がしきい値より近い",los_blocked:"障害物で射線が通らない",foe_near_wall:"相手が外壁のそばにいる",self_near_wall:"自分が外壁のそばにいる"},dR=n=>od[n],fR=[{key:"dodge_shot",title:"射撃チャージを避ける",hint:"撃たれる直前に横へ回避",rule:{cond:"windup_ranged",action:"evade",side:"right"}},{key:"dodge_missile",title:"ミサイルを避ける",hint:"飛来中は横へ回り込んで振り切る",rule:{cond:"windup_ranged",action:"strafe",side:"right"}},{key:"flank_rush",title:"詰めてきたら回り込む",hint:"突っ込んできた相手の横へ",rule:{cond:"dash_in",action:"strafe",side:"right"}},{key:"punish_tumble",title:"タンブル中を狙う",hint:"姿勢を崩した隙に攻撃",rule:{cond:"foe_tumbling",action:"shoot"}},{key:"take_cover",title:"壁陰に隠れる",hint:"撃たれそうなら障害物の陰へ",rule:{cond:"windup_ranged",action:"cover"}},{key:"corner",title:"壁際に追い込む",hint:"相手が外壁のそばなら押し込む",rule:{cond:"foe_near_wall",param:2,action:"corner"}},{key:"keep_away",title:"近づかれたら距離を取る",hint:"間合いの内側に入られたら後退",rule:{cond:"foe_near",action:"retreat"}},{key:"custom",title:"カスタム",hint:"条件と行動を自分で選ぶ",rule:{cond:"windup_ranged",action:"evade",side:"right"}}];function Xp(n,e){return{id:e,...n.rule}}function pR(n,e){if(!Array.isArray(n))return[];const t=new Set(e.map(s=>s.id)),i=[];for(const s of n)typeof s=="string"&&t.has(s)&&!i.includes(s)&&i.push(s);return i}function mR(n,e){const t=[];return n.forEach((i,s)=>{e.includes(i.id)||t.push({rule:i,no:s+1})}),t}function gR(n,e,t){const i=n.filter(s=>s!==e);return t?i:[...i,e]}const hi={minCutIntervalMs:2600,blendMs:450,hardCutDist:14,killcamBlendMs:700,foeCutMs:1100,missileCutMs:1300,dollyRiseMs:160,dollyHoldMs:220,dollyReleaseMs:380,dollyAmount:.2,approachFarDist:90,approachNearDist:25,fovBase:44,fovWide:48,fovDolly:42,killcamFollowBreakupMs:1500,killcamFollowGroundMs:600,killcamHoldMs:1400,aimRate:3.5},Vc={back:6.5,height:1.7,shoulder:1.3},Wc={back:22,height:9,shoulder:6},$p={back:7.5,height:2,shoulder:1.5},_R={back:5.5,height:1.6,shoulder:1.2},jg=1.2,Md=.6,qp=.95;function Qg(n){return{shot:"base",since:n,until:1/0,lastCutAt:n,cuts:0,dollyFrom:-1/0,dollyLast:-1/0}}const th=n=>Math.min(1,Math.max(0,n)),yd=n=>{const e=th(n);return e*e*(3-2*e)},zs=(n,e,t)=>n+(e-n)*t,Yp=(n,e,t)=>({x:zs(n.x,e.x,t),y:zs(n.y,e.y,t),z:zs(n.z,e.z,t)});function e_(n,e,t){const i=th((e-n.dollyFrom)/t.dollyRiseMs),s=1-th((e-n.dollyLast-t.dollyHoldMs)/t.dollyReleaseMs);return Math.min(i,s)}function xR(n,e,t=hi){return yd(e_(n,e,t))}function vR(n,e,t,i=hi){if(e==="ko")return n.shot==="killcam"?n:{...n,shot:"killcam",since:t,until:1/0,lastCutAt:t,cuts:n.cuts+1};if(n.shot==="killcam")return n;if(e==="playerFire"){const r=e_(n,t,i);return{...n,dollyFrom:t-r*i.dollyRiseMs,dollyLast:t}}if(n.shot==="foeCut")return e==="foeSalvo"?{...n,shot:"missileCut",since:t,until:t+i.missileCutMs}:n;if(n.shot!=="base"||t-n.lastCutAt<i.minCutIntervalMs)return n;const s=e==="foeSalvo";return{...n,shot:s?"missileCut":"foeCut",since:t,until:t+(s?i.missileCutMs:i.foeCutMs),lastCutAt:t,cuts:n.cuts+1}}function MR(n,e,t){return!(n.shot==="foeCut"||n.shot==="missileCut")||!(e>=n.until||n.shot==="missileCut"&&!t&&e-n.since>250)?n:{...n,shot:"base",since:e,until:1/0,lastCutAt:e,cuts:n.cuts+1}}function yR(n,e,t,i=hi){const s=t?i.killcamFollowBreakupMs:i.killcamFollowGroundMs;return e-n.since<s?"follow":"orbit"}function SR(n,e=hi){return yd((n-e.approachNearDist)/(e.approachFarDist-e.approachNearDist))}function nl(n,e){return{...n,shoulder:n.shoulder*Math.min(1,Math.max(.45,e))}}function bR(n,e,t,i=hi){const s=nl({back:zs(Vc.back,Wc.back,n)*(1-i.dollyAmount*e),height:zs(Vc.height,Wc.height,n),shoulder:zs(Vc.shoulder,Wc.shoulder,n)},t),r=zs(i.fovBase,i.fovWide,n)+(i.fovDolly-i.fovBase)*e;return{params:s,fov:r}}function Ma(n,e){const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=Math.max(-qp,Math.min(qp,Math.atan2(e.y-n.y,s)));return{yaw:s>1e-6?Math.atan2(t,i):0,pitch:r}}function Kp(n,e,t){let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t}function ER(n,e,t=hi){const i=t.aimRate*Math.min(1,Math.max(.25,n/4));return 1-Math.exp(-i*e)}const yi=n=>({x:n.x,y:n.y+jg,z:n.z});function t_(n,e){let t=0,i=0,s=0,r=0;for(const l of e){const c=l.x-n.x,u=l.y-n.y,h=l.z-n.z,d=Math.hypot(c,u,h);d<1e-6||(t+=c/d,i+=u/d,s+=h/d,r+=d)}const a=Math.hypot(t,i,s);if(a<1e-6||r<=0)return e.length>0?{...e[0]}:{...n,z:n.z+1};const o=Math.max(1,r/e.length);return{x:n.x+t/a*o,y:n.y+i/a*o,z:n.z+s/a*o}}const TR=.3;function zo(n,e,t,i,s,r){const a=yi(n),o=Math.min(i,TR),l=Math.cos(o),c={x:Math.sin(t)*l,y:Math.sin(o),z:Math.cos(t)*l},u={x:-Math.cos(t),z:Math.sin(t)},h={x:a.x-c.x*s.back+u.x*s.shoulder,y:Math.max(Md,a.y-c.y*s.back+s.height),z:a.z-c.z*s.back+u.z*s.shoulder};return{pos:h,look:t_(h,r??[a,yi(e)])}}function Zp(n,e,t,i){const s={x:n.x,y:n.y+jg,z:n.z};return{pos:{x:s.x+Math.sin(e)*t,y:Math.max(Md,s.y+i),z:s.z+Math.cos(e)*t},look:{x:s.x,y:s.y-.1,z:s.z}}}function AR(n,e,t){return t<=0?1:yd((n-e)/t)}function wR(n,e,t=hi){return Math.hypot(e.pos.x-n.pos.x,e.pos.y-n.pos.y,e.pos.z-n.pos.z)>t.hardCutDist}function RR(n,e,t){return{pos:Yp(n.pos,e.pos,t),look:Yp(n.look,e.look,t)}}function CR(n,e,t,i,s=.82){const r={x:n.look.x-n.pos.x,y:n.look.y-n.pos.y,z:n.look.z-n.pos.z},a=Math.hypot(r.x,r.y,r.z)||1;r.x/=a,r.y/=a,r.z/=a;let o={x:-r.z,y:0,z:r.x};const l=Math.hypot(o.x,o.z);l<1e-6?o={x:1,y:0,z:0}:(o.x/=l,o.z/=l);const c={x:o.y*r.z-o.z*r.y,y:o.z*r.x-o.x*r.z,z:o.x*r.y-o.y*r.x},u={x:e.x-n.pos.x,y:e.y-n.pos.y,z:e.z-n.pos.z},h=u.x*r.x+u.y*r.y+u.z*r.z;if(h<=.1)return!1;const d=Math.tan(t*Math.PI/360),f=(u.x*o.x+u.y*o.y+u.z*o.z)/h,_=(u.x*c.x+u.y*c.y+u.z*c.z)/h;return Math.abs(f)<=d*i*s&&Math.abs(_)<=d*s}function n_(n,e,t){if(e<=0)return n;const i={x:n.pos.x-n.look.x,y:n.pos.y-n.look.y,z:n.pos.z-n.look.z},s=Math.hypot(i.x,i.y,i.z)||1,r={x:n.pos.x+i.x/s*e,y:Math.max(Md,n.pos.y+i.y/s*e),z:n.pos.z+i.z/s*e};return{pos:r,look:t?t_(r,t):n.look}}function LR(n,e,t,i,s,r=1.5,a=16,o=.82){for(let l=0;l<=a;l++){const c=n_(n,l*r,s);if(e.every(u=>CR(c,u,t,i,o)))return l*r}return a*r}const Mt="#2a2f38",Oi="#3b424d",Bn="#15181f",Qe="#4fe3ff",ko="#ffb347",Jp="#5fe8ff",jp="#ffd9c0";function wt(n,e={}){const t=new ps({color:n,metalness:e.metal??.7,roughness:e.rough??.42,flatShading:e.flat??!1,transparent:e.opacity!==void 0,opacity:e.opacity??1});return e.emissive!==void 0&&(t.emissive.set(e.emissive),t.emissiveIntensity=e.glow??1.3),t}function At(n,e=1.4,t){return wt(n,{metal:.2,rough:.3,emissive:n,glow:e,opacity:t})}const xn={metal:.12,rough:.58},Qp={metal:.03,rough:.72};function em(n,e){return new Ae(n).multiplyScalar(e).getStyle()}function IR(n,e){return new Ae(n).lerp(new Ae("#ffffff"),e).getStyle()}class i_{constructor(e){ne(this,"group",new dt);ne(this,"inner",new dt);ne(this,"head",new dt);ne(this,"armR",new dt);ne(this,"eyes",[]);ne(this,"mouth");ne(this,"coreMat",null);ne(this,"allMats",[]);ne(this,"flash",!1);ne(this,"swingAt",-1);ne(this,"fallen",!1);ne(this,"fallT",0);ne(this,"celebrate",!1);ne(this,"bank",0);ne(this,"lean",0);ne(this,"expression","normal");ne(this,"flames",[]);ne(this,"thrusterOn",!1);ne(this,"thrusterT",0);ne(this,"weaponTip",new Tt);this.group.add(this.inner),this.build(e)}reg(e){const t=e.material;return t&&"emissive"in t&&this.allMats.push({m:t,em:t.emissive.clone(),ei:t.emissiveIntensity}),e.castShadow=!0,e}box(e,t,i,s,r,a,o,l){const c=new re(new Bt(e,t,i),wt(s,l));return c.position.set(r,a,o),this.reg(c)}glowBox(e,t,i,s,r,a,o,l=1.4){const c=new re(new Bt(e,t,i),At(s,l));return c.position.set(r,a,o),this.reg(c)}cyl(e,t,i,s,r,a,o,l=12,c){const u=new re(new nn(e,t,i,l),wt(s,c));return u.position.set(r,a,o),this.reg(u)}sphere(e,t,i,s,r,a=[1,1,1],o){const l=new re(new Xt(e,20,16),wt(t,o));return l.position.set(i,s,r),l.scale.set(a[0],a[1],a[2]),this.reg(l)}glowSphere(e,t,i,s,r,a=1.6){const o=new re(new Xt(e,12,10),At(t,a));return o.position.set(i,s,r),this.reg(o)}addFlame(e,t,i,s=1){const r=new dt;r.position.copy(t),i==="back"&&(r.rotation.x=Math.PI/2);const a=new re(new _i(.07*s,.42*s,10),new ps({color:Jp,emissive:Jp,emissiveIntensity:1.6,transparent:!0,opacity:.5,depthWrite:!1}));a.rotation.x=Math.PI,a.position.y=-.21*s,r.add(a);const o=new re(new _i(.04*s,.3*s,8),new ps({color:ko,emissive:ko,emissiveIntensity:2.2,transparent:!0,opacity:.9,depthWrite:!1}));o.rotation.x=Math.PI,o.position.y=-.15*s,r.add(o),r.visible=!1,r.scale.y=.01,e.add(r),this.flames.push(r)}build(e){const t=e.outfitColor,i=em(t,.55),s=e.hairColor,r=em(s,.72),a=e.eyeColor,o=IR(a,.25),l=e.outfitPattern,c=l==="check"?i:t,u=l==="check"?t:i,h="#eef3f8",d=this.inner;for(const S of[-1,1]){const y=.16*S;d.add(this.sphere(.085,Oi,y,.84,0)),d.add(this.cyl(.065,.06,.3,Oi,y,.66,0,10)),d.add(this.box(.17,.2,.17,c,y,.69,.01)),d.add(this.sphere(.08,Mt,y,.5,0)),d.add(this.box(.1,.08,.05,u,y,.52,.09)),d.add(this.cyl(.06,.05,.32,Oi,y,.32,0,10)),d.add(this.box(.16,.3,.12,c,y,.31,.06)),d.add(this.glowBox(.04,.2,.015,Qe,y,.31,.125)),l==="stripe"&&d.add(this.box(.165,.03,.125,h,y,.22,.06,{metal:.5})),d.add(this.box(.19,.13,.3,Mt,y,.065,.04)),d.add(this.box(.2,.08,.14,u,y,.11,.14));const C=this.cyl(.045,.055,.08,Bn,y,.09,-.14,10);C.rotation.x=Math.PI/2,d.add(C),this.addFlame(d,new I(y,.09,-.18),"back",.45)}d.add(this.box(.4,.2,.28,Oi,0,.92,0)),d.add(this.box(.46,.07,.34,Mt,0,1,0)),d.add(this.glowBox(.18,.02,.015,Qe,0,1,.175));for(const S of[-1,1]){const y=this.box(.19,.3,.035,c,.115*S,.8,.17);y.rotation.x=-.22,y.rotation.z=-.08*S,d.add(y);const C=this.box(.04,.32,.26,u,.26*S,.79,-.01);C.rotation.z=.25*S,d.add(C),l==="dot"&&d.add(this.glowSphere(.02,Qe,.115*S,.7,.2))}const f=this.box(.38,.28,.035,u,0,.8,-.17);f.rotation.x=.25,d.add(f),d.add(this.cyl(.17,.19,.2,Oi,0,1.12,0,12)),d.add(this.cyl(.2,.18,.05,Bn,0,1.12,0,12)),d.add(this.box(.5,.34,.34,c,0,1.38,0));const _=this.box(.44,.14,.12,u,0,1.5,.17);_.rotation.x=-.6,d.add(_);for(const S of[-1,1]){const y=this.box(.2,.22,.07,u,.15*S,1.36,.18);if(y.rotation.y=.35*S,d.add(y),l==="stripe"){const C=this.box(.03,.2,.075,h,.21*S,1.36,.18,{metal:.5});C.rotation.y=.35*S,d.add(C)}l==="dot"&&d.add(this.glowSphere(.02,Qe,.15*S,1.46,.23))}const g=this.cyl(.1,.1,.05,Bn,0,1.37,.21,6);g.rotation.x=Math.PI/2,d.add(g);const m=new re(new nn(.065,.065,.03,6),At(o,1.5));m.rotation.x=Math.PI/2,m.position.set(0,1.37,.245),d.add(this.reg(m)),this.coreMat=m.material,d.add(this.box(.3,.08,.24,Mt,0,1.58,0)),d.add(this.cyl(.07,.08,.14,jp,0,1.64,0,10,Qp));for(const S of[-1,1]){d.add(this.sphere(.09,Mt,.33*S,1.5,0));const y=new dt;if(y.position.set(.43*S,1.58,0),y.rotation.z=-.3*S,d.add(y),y.add(this.box(.28,.2,.32,c,0,0,0)),y.add(this.box(.22,.07,.26,u,.02*S,.12,0)),y.add(this.glowBox(.02,.02,.26,Qe,.145*S,.03,0)),l==="stripe"&&y.add(this.box(.29,.035,.33,h,0,-.04,0,{metal:.5})),l==="dot")for(const C of[-.09,.09])y.add(this.glowSphere(.022,Qe,.146*S,-.04,C))}const p=new dt;if(p.position.set(0,1.3,-.26),d.add(p),e.back!=="none"&&p.add(this.box(.3,.3,.12,Mt,0,.02,-.03)),e.back==="wing")for(const S of[-1,1]){p.add(this.box(.3,.06,.05,Oi,.22*S,.1,-.08));const y=this.box(.72,.16,.03,c,.62*S,.26,-.1);y.rotation.z=.5*S,y.rotation.y=-.25*S,p.add(y);const C=this.glowBox(.66,.025,.035,Qe,.62*S,.26,-.1);C.rotation.copy(y.rotation),C.position.add(new I(.03*S,.07,0).applyEuler(y.rotation)),p.add(C);const N=this.box(.5,.12,.03,u,.5*S,0,-.1);N.rotation.z=.18*S,N.rotation.y=-.25*S,p.add(N),p.add(this.cyl(.05,.065,.14,Bn,.34*S,0,-.1,10)),this.addFlame(p,new I(.34*S,-.07,-.1),"down",.8)}else if(e.back==="jet"){p.add(this.box(.42,.5,.2,Mt,0,.05,-.12)),p.add(this.box(.46,.1,.22,c,0,.26,-.12)),p.add(this.glowBox(.3,.02,.015,Qe,0,.1,-.225));for(const S of[-1,1]){p.add(this.cyl(.07,.095,.2,Bn,.12*S,-.28,-.12,12)),p.add(this.glowBox(.09,.02,.09,ko,.12*S,-.36,-.12,1)),this.addFlame(p,new I(.12*S,-.38,-.12),"down",1);const y=this.cyl(.04,.05,.1,Bn,.17*S,.14,-.26,10);y.rotation.x=Math.PI/2,p.add(y),this.addFlame(p,new I(.17*S,.14,-.31),"back",.55)}}else if(e.back==="pack"){p.add(this.box(.46,.5,.22,u,0,0,-.13)),p.add(this.box(.4,.08,.24,Mt,0,.2,-.13)),p.add(this.glowBox(.26,.02,.015,Qe,0,-.1,-.245)),p.add(this.cyl(.015,.015,.5,Mt,.18,.45,-.14,6)),p.add(this.glowSphere(.03,o,.18,.72,-.14));for(const S of[-1,1]){const y=this.cyl(.04,.045,.56,Mt,.2*S,.34,0,10);y.rotation.x=Math.PI/2-.35,p.add(y);const C=this.cyl(.05,.05,.06,c,.2*S,.43,.26,10);C.rotation.x=Math.PI/2-.35,p.add(C),p.add(this.cyl(.04,.05,.1,Bn,.14*S,-.29,-.13,10)),this.addFlame(p,new I(.14*S,-.34,-.13),"down",.6)}}else if(e.back==="ribbon"){for(const y of[-1,1]){const C=this.box(.34,.14,.025,c,.26*y,.1,-.1);C.rotation.z=.5*y,p.add(C);const N=this.glowBox(.3,.03,.03,Qe,.26*y,.1,-.1);N.rotation.z=.5*y,N.position.add(new I(0,.06,0).applyEuler(C.rotation)),p.add(N),p.add(this.box(.06,.34,.02,u,.1*y,-.3,-.1))}const S=this.cyl(.08,.08,.06,Mt,0,.1,-.11,8);S.rotation.x=Math.PI/2,p.add(S),p.add(this.glowSphere(.04,o,0,.1,-.15)),p.add(this.cyl(.04,.05,.1,Bn,0,-.18,-.1,10)),this.addFlame(p,new I(0,-.23,-.1),"down",.55)}const v=S=>{const y=new dt;return y.position.set(.33*S,1.5,0),y.add(this.cyl(.05,.045,.26,Oi,0,-.15,0,10)),y.add(this.box(.12,.14,.12,u,.01*S,-.14,0)),y.add(this.sphere(.07,Mt,0,-.3,0)),y.add(this.cyl(.045,.04,.26,Oi,0,-.45,0,10)),y.add(this.box(.14,.24,.15,c,0,-.46,0)),y.add(this.glowBox(.015,.14,.02,Qe,.075*S,-.46,.02)),l==="stripe"&&y.add(this.box(.145,.03,.155,h,0,-.4,0,{metal:.5})),y.add(this.box(.09,.1,.09,Mt,0,-.63,0)),y.rotation.z=.35*S,y.rotation.x=-.15,d.add(y),y},E=v(-1);this.armR=v(1);const M=new dt;if(M.position.set(0,-.62,.03),this.armR.add(M),e.weapon==="blade"){M.add(this.cyl(.03,.03,.22,Mt,0,-.06,0,8)),M.add(this.box(.18,.05,.09,c,0,-.16,0)),M.add(this.glowBox(.06,.74,.14,Qe,0,-.55,0,1.6)),M.add(this.glowBox(.025,.74,.06,"#ffffff",0,-.55,0,1.2));const S=new re(new _i(.07,.16,4),At(Qe,1.6));S.rotation.x=Math.PI,S.rotation.y=Math.PI/4,S.position.y=-.99,M.add(this.reg(S)),this.weaponTip.position.set(0,-1.02,0)}else if(e.weapon==="blaster"){M.add(this.box(.13,.18,.5,Mt,0,-.08,.16)),M.add(this.box(.1,.06,.4,c,0,.04,.14)),M.add(this.box(.15,.1,.16,u,0,-.1,.36));for(const C of[-1,1])M.add(this.glowBox(.01,.06,.2,Qe,.07*C,-.08,.14));const S=this.cyl(.045,.045,.3,Oi,0,-.05,.5,10);S.rotation.x=Math.PI/2,M.add(S);const y=new re(new Vt(.055,.018,8,16),At(Qe,1.6));y.position.set(0,-.05,.64),M.add(this.reg(y)),this.weaponTip.position.set(0,-.05,.66)}else if(e.weapon==="wand"){M.add(this.cyl(.028,.028,.95,Mt,0,-.2,0,8)),M.add(this.cyl(.04,.04,.1,c,0,-.58,0,8)),M.add(this.glowSphere(.09,o,0,-.76,0,1.6));const S=new re(new Vt(.13,.018,8,20),wt(u));S.position.y=-.76,M.add(this.reg(S));for(let y=0;y<3;y++){const C=this.box(.03,.24,.08,c,0,-.66,0);C.rotation.y=y/3*Math.PI*2,C.position.add(new I(0,0,.1).applyEuler(C.rotation)),M.add(C)}this.weaponTip.position.set(0,-.76,0)}else if(e.weapon==="hammer"){M.add(this.cyl(.035,.035,.82,Mt,0,-.42,0,8)),M.add(this.box(.4,.22,.22,c,0,-.86,0)),M.add(this.box(.08,.26,.26,u,.22,-.86,0)),M.add(this.glowBox(.3,.02,.23,Qe,0,-.86,0));const S=this.cyl(.07,.09,.12,Bn,-.25,-.86,0,12);S.rotation.z=Math.PI/2,M.add(S),M.add(this.glowBox(.02,.1,.1,ko,-.3,-.86,0,1)),this.weaponTip.position.set(.1,-.86,0)}else if(e.weapon==="missile"){M.add(this.box(.26,.24,.46,Mt,0,-.08,.16)),M.add(this.box(.28,.05,.4,c,0,.07,.15));for(const S of[-1,1])for(const y of[-1,1]){const C=this.cyl(.045,.045,.06,Bn,.065*S,-.08+.06*y,.4,10);C.rotation.x=Math.PI/2,M.add(C),M.add(this.glowBox(.04,.04,.02,Qe,.065*S,-.08+.06*y,.43,1.4))}M.add(this.glowBox(.05,.05,.08,Qe,.15,.04,.3,1.6)),this.weaponTip.position.set(0,-.08,.45)}else{for(const[S,y]of[[M,1],[null,-1]]){const C=S??new dt;S||(C.position.set(0,-.62,.03),E.add(C)),C.add(this.cyl(.025,.025,.14,Mt,0,-.04,0,8)),C.add(this.box(.12,.035,.07,c,0,-.1,0)),C.add(this.glowBox(.04,.36,.09,Qe,0,-.3,0,1.6));const N=new re(new _i(.045,.1,4),At(Qe,1.6));N.rotation.x=Math.PI,N.position.y=-.53,C.add(this.reg(N))}this.weaponTip.position.set(0,-.55,0)}M.add(this.weaponTip),this.head.position.y=1.98,d.add(this.head),this.head.add(this.sphere(.42,jp,0,0,0,[1,.94,.96],Qp));for(const S of[-1,1]){this.head.add(this.box(.17,.13,.02,Bn,.16*S,.02,.383));const y=new re(new Xt(.066,20,16),At(o,1.5));y.position.set(.16*S,.02,.395),y.scale.set(.85,1.25,.55),this.head.add(this.reg(y)),this.eyes.push(y),this.head.add(this.glowSphere(.02,"#ffffff",.16*S+.02,.07,.44,1));const C=this.box(.11,.022,.02,r,.16*S,.17,.415,xn);C.name=`brow${S}`,this.head.add(C)}const R=new re(new Vt(.07,.016,6,12,Math.PI),wt("#b3543f",xn));R.rotation.z=Math.PI,R.position.set(0,-.14,.415),this.head.add(this.reg(R)),this.mouth=R;const A=new dt;this.head.add(A);const x=new re(new Xt(.45,20,14,0,Math.PI*2,0,Math.PI*.58),wt(s,xn));if(x.position.y=.05,A.add(this.reg(x)),A.add(this.sphere(.43,s,0,.18,.04,[1,.55,.95],xn)),A.add(this.sphere(.2,"#ffffff",-.16,.3,.22,[1,.4,.5],{...xn,opacity:.14})),e.hairStyle==="bob"){for(const S of[-1,1])A.add(this.box(.13,.44,.34,s,.4*S,-.18,0,xn));A.add(this.box(.7,.4,.12,s,0,-.16,-.36,xn))}else if(e.hairStyle==="long"){A.add(this.box(.72,1.15,.14,s,0,-.55,-.34,xn));for(const S of[-1,1])A.add(this.box(.11,.5,.3,s,.4*S,-.2,0,xn))}else if(e.hairStyle==="twin")for(const S of[-1,1]){A.add(this.sphere(.13,s,.46*S,.08,0,[1,1,1],xn));const y=new re(new _a(.1,.34,4,8),wt(s,xn));y.position.set(.5*S,-.28,0),y.rotation.z=.15*S,A.add(this.reg(y));const C=this.cyl(.07,.07,.05,Mt,.5*S,-.05,0,8);A.add(C),A.add(this.glowSphere(.02,Qe,.5*S+.06*S,-.05,.03))}else if(e.hairStyle==="ponytail"){const S=new re(new _a(.11,.4,4,8),wt(s,xn));S.position.set(0,.18,-.5),S.rotation.x=.7,A.add(this.reg(S));const y=this.cyl(.08,.08,.06,Mt,0,.32,-.34,8);y.rotation.x=.7,A.add(y)}else if(e.hairStyle==="braid"){for(let S=0;S<4;S++)A.add(this.sphere(.11-S*.012,S%2?r:s,S%2?.05:-.05,-.25-S*.17,-.4,[1,1,1],xn));A.add(this.cyl(.05,.05,.05,Mt,0,-.95,-.4,8));for(const S of[-1,1])A.add(this.box(.1,.3,.26,s,.4*S,-.12,0,xn))}const b=new dt;if(this.head.add(b),e.ear!=="antenna"){for(const S of[-1,1]){const y=this.box(.035,.24,.03,u,.09*S,.44,.3);y.rotation.z=-.55*S,y.rotation.x=-.15,b.add(y);const C=this.glowBox(.012,.2,.012,Qe,.09*S,.44,.3);C.rotation.copy(y.rotation),C.position.add(new I(0,0,.016).applyEuler(y.rotation)),b.add(C)}b.add(this.box(.14,.06,.06,Mt,0,.33,.36)),b.add(this.glowBox(.08,.025,.02,o,0,.33,.39))}if(e.ear!=="headgear")for(const S of[-1,1])b.add(this.box(.1,.2,.22,Mt,.46*S,-.08,.04)),b.add(this.box(.06,.12,.14,c,.5*S,-.08,.04)),b.add(this.glowSphere(.028,Qe,.53*S,-.06,.06));if(e.ear==="cat")for(const S of[-1,1]){const y=new re(new _i(.11,.26,4),wt(s,xn));y.position.set(.27*S,.44,0),y.rotation.z=-.25*S,A.add(this.reg(y));const C=new re(new _i(.05,.13,4),At(Qe,1.2));C.position.set(.27*S,.43,.05),C.rotation.z=-.25*S,A.add(this.reg(C))}else if(e.ear==="rabbit")for(const S of[-1,1]){const y=new re(new _a(.07,.3,4,8),wt(s,xn));y.position.set(.2*S,.58,0),y.rotation.z=-.18*S,A.add(this.reg(y));const C=this.glowBox(.025,.22,.02,Qe,.2*S,.6,.065);C.rotation.z=-.18*S,A.add(C)}else if(e.ear==="antenna"){const S=this.cyl(.018,.018,.34,Mt,.12,.54,0,6);S.rotation.z=-.4,A.add(S),A.add(this.glowSphere(.05,o,.19,.7,0)),A.add(this.box(.12,.05,.08,Mt,.1,.38,0))}else if(e.ear==="headgear"){const S=new re(new Vt(.44,.035,8,20,Math.PI),wt(Bn));S.position.y=.06,A.add(this.reg(S));for(const y of[-1,1]){const C=this.cyl(.13,.13,.08,Mt,.45*y,0,0,12);C.rotation.z=Math.PI/2,A.add(C);const N=new re(new nn(.08,.08,.02,12),At(Qe,1.4));N.rotation.z=Math.PI/2,N.position.set(.5*y,0,0),A.add(this.reg(N))}}}setExpression(e){this.expression=e,e==="smile"?this.mouth.scale.set(1.35,1.3,1):e==="serious"?this.mouth.scale.set(.6,.4,1):this.mouth.scale.set(1,1,1);for(const t of[-1,1]){const i=this.head.getObjectByName(`brow${t}`);i&&(i.rotation.z=e==="serious"?-.45*t:e==="smile"?.25*t:0)}}setFlash(e){if(this.flash!==e){this.flash=e;for(const t of this.allMats)e?(t.m.emissive.setHex(16722474),t.m.emissiveIntensity=Math.max(.85,t.ei)):(t.m.emissive.copy(t.em),t.m.emissiveIntensity=t.ei)}}setBank(e){this.bank=e}setLean(e){this.lean=e}setThruster(e){this.thrusterOn=e}setLocomotion(e){}triggerSwing(e){this.swingAt=e}setFallen(e){this.fallen=e}setCelebrate(e){this.celebrate=e,e||(this.inner.rotation.y=0)}get isFallen(){return this.fallen}update(e){const t=e/1e3,i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12,this.inner.rotation.x=-this.fallT*Math.PI*.48+this.lean*(1-this.fallT),this.inner.rotation.z=this.bank*(1-this.fallT),this.inner.position.y=-this.fallT*.4,this.fallen||(this.celebrate?(this.inner.position.y=Math.abs(Math.sin(t*7))*.22,this.inner.rotation.y=Math.sin(t*3.5)*.7):(this.inner.position.y=Math.sin(t*2.1)*.035,this.head.rotation.z=Math.sin(t*.9)*.05,this.head.rotation.x=Math.sin(t*1.3)*.03));const s=e%3400<110?.12:1,r=this.expression==="smile"?.45:s;for(const o of this.eyes)o.scale.y=1.25*r;if(this.swingAt>0){const o=(e-this.swingAt)/260;o>=1?(this.swingAt=-1,this.armR.rotation.x=-.15):this.armR.rotation.x=-.15-Math.sin(o*Math.PI)*1.9}this.thrusterT+=((this.thrusterOn?1:0)-this.thrusterT)*.28;const a=this.thrusterT>.03;for(let o=0;o<this.flames.length;o++){const l=this.flames[o];if(l.visible=a,!a)continue;const c=.8+.3*Math.sin(e*.045+o*1.7)+.15*Math.sin(e*.11+o);l.scale.set(.85+.15*this.thrusterT,Math.max(.01,this.thrusterT*c),.85+.15*this.thrusterT)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=1.4+Math.sin(t*3)*.35)}}function s_(n,e=6){const t=new O0;t.background=new Ae(n),t.add(new RM(9412808,.5));const i=new el(15266047,1.5);i.position.set(3,6,4).multiplyScalar(e>6?(e+4)/7.8:1),i.castShadow=!0;const s=e>6?2048:1024;i.shadow.mapSize.set(s,s),i.shadow.camera.left=-e,i.shadow.camera.right=e,i.shadow.camera.top=e,i.shadow.camera.bottom=-e,t.add(i);const r=new el(4172031,1.3);r.position.set(-3,3.5,-5),t.add(r);const a=new el(6978224,.3);return a.position.set(-4,2,2),t.add(a),{scene:t,lights:void 0}}function PR(n="#262c36"){const e=new dt,t=new re(new nn(.95,1.05,.16,28),wt(n,{metal:.75,rough:.4}));t.position.y=-.08,t.receiveShadow=!0,e.add(t);const i=new re(new nn(.8,.8,.03,28),wt("#343b47",{metal:.8,rough:.35}));i.position.y=.01,i.receiveShadow=!0,e.add(i);const s=new re(new Vt(.88,.022,8,48),At(Qe,1.5));s.rotation.x=Math.PI/2,s.position.y=.012,e.add(s);const r=new re(new Vt(.45,.012,6,36),At(Qe,.9));r.rotation.x=Math.PI/2,r.position.y=.03,e.add(r);for(let a=0;a<8;a++){const o=a/8*Math.PI*2,l=new re(new Bt(.12,.04,.05),wt(Bn));l.position.set(Math.cos(o)*1,-.02,Math.sin(o)*1),l.rotation.y=-o,e.add(l)}return e}function NR(){const n=new Xt(60,24,14),e=new fs({side:Cn,depthWrite:!1,uniforms:{top:{value:new Ae("#05070f")},mid:{value:new Ae("#0c1428")},bottom:{value:new Ae("#0a0f1c")}},vertexShader:"varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vPos;void main(){ vec3 n = normalize(vPos); float h = n.y; vec3 c = h > 0.1 ? mix(mid, top, smoothstep(0.1, 0.7, h)) : mix(bottom, mid, smoothstep(-0.1, 0.1, h)); float gx = step(0.965, fract(vPos.x * 0.12)); float gz = step(0.965, fract(vPos.z * 0.12)); float band = (1.0 - smoothstep(-0.02, 0.28, h)) * step(-0.06, h); c += vec3(0.08, 0.3, 0.42) * max(gx, gz) * band * 0.35; c += vec3(0.06, 0.26, 0.4) * exp(-abs(h - 0.015) * 30.0) * 0.7; gl_FragColor = vec4(c, 1.0); }"}),t=new re(n,e);t.renderOrder=-1;const i=420,s=new Float32Array(i*3);for(let o=0;o<i;o++){const l=Math.random()*Math.PI*2,c=.08+Math.random()*.9,u=56;s[o*3]=Math.cos(l)*Math.sqrt(1-c*c)*u,s[o*3+1]=c*u,s[o*3+2]=Math.sin(l)*Math.sqrt(1-c*c)*u}const r=new Yt;r.setAttribute("position",new Gn(s,3));const a=new G0(r,new Vh({color:13624319,size:.42,sizeAttenuation:!0,transparent:!0,opacity:.8,depthWrite:!1}));return a.renderOrder=-1,t.add(a),t}function DR(n=3.8){const e=new dt,t=n/3.8,i=Math.min(t,2.2),s=4.6*t,r=S=>s+(S-4.6)*i,a=t>2?1.45:1,o=S=>wt(S,{metal:.62,rough:.48}),l=new re(new Wh(r(34),64),wt("#0b0e15",{metal:.4,rough:.85}));l.rotation.x=-Math.PI/2,l.position.y=-.92,l.receiveShadow=!0,e.add(l);const c=new re(new nn(r(6.6),r(6.9),.5,96),o("#161a22"));c.position.y=-.67,c.receiveShadow=!0,e.add(c);const u=new re(new nn(r(5.5),r(5.8),.34,96),o("#1d222c"));u.position.y=-.33,u.receiveShadow=!0,e.add(u);const h=new re(new nn(4.4*t,s,.16,96),o("#262d38"));h.position.y=-.08,h.receiveShadow=!0,e.add(h);for(const[S,y,C]of[[4.4,.04,1.6],[3.3,.018,.8],[2.1,.02,1],[1,.016,.8]]){const N=new re(new Vt(S*t,y*a,6,128),At(Qe,C));N.rotation.x=Math.PI/2,N.position.y=.006,e.add(N)}for(let S=0;S<12;S++){const y=S/12*Math.PI*2,C=new re(new Bt(.025*a,.008,3.3*t),At(Qe,.7));C.position.set(Math.cos(y)*2.65*t,.005,Math.sin(y)*2.65*t),C.rotation.y=-y+Math.PI/2,e.add(C)}const d=new re(new nn(.34*t,.34*t,.01,6),At(Qe,.9));if(d.position.y=.004,e.add(d),t>6){const S=new re(new Vt(n,.22,6,256),At(Qe,1.4));S.rotation.x=Math.PI/2,S.position.y=.02,e.add(S)}const f=new re(new Vt(r(5.5),.02*a,6,128),At("#2a8fb0",.8));f.rotation.x=Math.PI/2,f.position.y=-.155,e.add(f);const _=r(7.4),g=new ft({color:4182271,transparent:!0,opacity:.07,side:vn,depthWrite:!1}),m=new re(new nn(_,_,2.4,96,1,!0),g);m.position.y=.55,e.add(m);for(const S of[-.6,1.75]){const y=new re(new Vt(_,.025*a,6,160),At(Qe,1));y.rotation.x=Math.PI/2,y.position.y=S,e.add(y)}const p=new ft({color:6283519,transparent:!0,opacity:.16,side:vn,depthWrite:!1}),v=Math.round(18*(_/7.4)),E=r(7.35);for(let S=0;S<v;S++){const y=S/v*Math.PI*2+.1,C=.6+S*7%5*.18,N=new re(new eo(1.15,C),p);N.position.set(Math.cos(y)*E,.5+S*3%4*.12,Math.sin(y)*E),N.rotation.y=-y+Math.PI/2,e.add(N)}const M=r(9.6),R=Math.min(12,Math.max(6,Math.round(6*(M/9.6))));for(let S=0;S<R;S++){const y=S/R*Math.PI*2+Math.PI/R,C=Math.cos(y)*M,N=Math.sin(y)*M,F=(3.2+S%2*.9)*a,P=new re(new Bt(1.1*a,.3,1.1*a),wt("#1a1f28",{metal:.7,rough:.5}));P.position.set(C,-.77,N),P.castShadow=!0,P.receiveShadow=!0,e.add(P);const z=new re(new Bt(.7*a,F,.7*a),wt("#2a313c",{metal:.75,rough:.4}));z.position.set(C,-.62+F/2,N),z.rotation.y=-y,z.castShadow=!0,e.add(z);const B=new re(new Bt(.06,F*.7,.7*a+.02),At(Qe,1));B.position.set(C,-.62+F/2,N),B.rotation.y=-y,e.add(B);const k=new re(new Bt(.9*a,.2,.9*a),wt("#1a1f28",{metal:.7,rough:.5}));k.position.set(C,-.62+F+.1,N),k.rotation.y=-y,e.add(k);const ee=new re(new Xt(.12*a,12,10),At(S%2?"#ff9b3d":Qe,1.8));ee.position.set(C,-.62+F+.3,N),e.add(ee)}if(n>3.8)for(const[S,y]of Sn.entries()){const C=Math.atan2(y.x,y.z),N=new re(new nn(y.r+.16,y.r+.2,.22,8),wt("#1a1f28",{metal:.7,rough:.5}));N.position.set(y.x,.11,y.z),N.rotation.y=C,N.castShadow=!0,N.receiveShadow=!0,e.add(N);const F=new re(new nn(y.r*.94,y.r,y.h,8),wt("#2a313c",{metal:.75,rough:.4}));F.position.set(y.x,y.h/2,y.z),F.rotation.y=C,F.castShadow=!0,F.receiveShadow=!0,e.add(F);const P=new re(new Bt(.07,y.h*.7,y.r*2*.93+.04),At(Qe,1));P.position.set(y.x,y.h*.5,y.z),P.rotation.y=C+Math.PI/8,e.add(P);const z=new re(new nn(y.r*1.1,y.r*1.1,.2,8),wt("#1a1f28",{metal:.7,rough:.5}));z.position.set(y.x,y.h+.1,y.z),z.rotation.y=C,z.castShadow=!0,e.add(z);const B=new re(new Xt(.12,12,10),At(S%2?"#ff9b3d":Qe,1.8));B.position.set(y.x,y.h+.3,y.z),e.add(B);const k=new re(new Vt(y.r+.32,.02,6,40),At(Qe,.8));k.rotation.x=Math.PI/2,k.position.set(y.x,.01,y.z),e.add(k)}const A=[[4.9,1.35,-1.4],[-4.9,1.35,1.4],[1.6,2.6,5.6],[-1.2,2.3,-5.9]];for(const[S,y,C]of A){const N=new dt,F=new re(new Xh(.28),At(Qe,1.2));F.castShadow=!0,N.add(F);const P=new re(new Vt(.42,.03,6,24),wt("#3b424d",{metal:.8,rough:.35}));P.rotation.x=Math.PI/2,N.add(P);const z=new re(new Xt(.06,8,8),At("#ff9b3d",2));z.position.set(0,0,.3),N.add(z);const B=r(Math.hypot(S,C))/Math.hypot(S,C);N.position.set(S*B,y,C*B),N.name="crystal",N.userData.baseY=y,e.add(N)}const x=Math.min(20,Math.round(12*i)),b=t>2?2:1;for(let S=0;S<x;S++){const y=S/x*Math.PI*2+.25+S*53%10/40,C=r(15+S*29%6),N=(3+S*37%14/2.2)*b,F=1.8*a,P=new re(new Bt(F,N,F),wt(S%2?"#121620":"#181d28",{metal:.6,rough:.6}));P.position.set(Math.cos(y)*C,N/2-.92,Math.sin(y)*C),P.rotation.y=y,e.add(P);for(let z=0;z<3;z++){const B=new re(new Bt(F+.04,.05*a,F+.04),At(z%2?Qe:"#2a7fa0",.9));B.position.set(Math.cos(y)*C,-.92+N*(.25+z*.25),Math.sin(y)*C),B.rotation.y=y,e.add(B)}}return e}function tm(n,e){if(e===Jx)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Hu||e===w0){let t=n.getIndex();if(t===null){const r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Hu)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function r_(n){const e=new Map,t=new Map,i=n.clone();return a_(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function a_(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)a_(n.children[i],e.children[i],t)}class UR extends Gr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kR(t)}),this.register(function(t){return new HR(t)}),this.register(function(t){return new GR(t)}),this.register(function(t){return new JR(t)}),this.register(function(t){return new jR(t)}),this.register(function(t){return new QR(t)}),this.register(function(t){return new WR(t)}),this.register(function(t){return new XR(t)}),this.register(function(t){return new $R(t)}),this.register(function(t){return new qR(t)}),this.register(function(t){return new zR(t)}),this.register(function(t){return new YR(t)}),this.register(function(t){return new VR(t)}),this.register(function(t){return new ZR(t)}),this.register(function(t){return new KR(t)}),this.register(function(t){return new OR(t)}),this.register(function(t){return new nm(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new nm(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new eC(t)})}load(e,t,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=xa.extractUrlBase(e);a=xa.resolveURL(c,this.path)}else a=xa.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Z0(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===o_){try{a[et.KHR_BINARY_GLTF]=new tC(e)}catch(h){s&&s(h);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new pC(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:a[h]=new BR;break;case et.KHR_DRACO_MESH_COMPRESSION:a[h]=new nC(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[h]=new iC;break;case et.KHR_MESH_QUANTIZATION:a[h]=new sC;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function FR(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Nt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class OR{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Vn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new el(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new AM(u),c.distance=h;break;case"spot":c=new EM(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class BR{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return ft}extendParams(e,t,i){const s=[];e.color=new Ae(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,hn))}return Promise.all(s)}}class zR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class kR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $e(r,r)}return Promise.all(s)}}class HR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class GR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class VR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class WR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,hn)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class XR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class $R{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}}class qR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class YR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],Vn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,hn)),Promise.all(s)}}class KR{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class ZR{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class JR{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class jR{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class QR{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class nm{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class eC{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const _ of h){const g=new We,m=new I,p=new rn,v=new I(1,1,1),E=new Jv(_.geometry,_.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),E.setMatrixAt(R,g.compose(m,p,v));let M=null;for(const R in l)if(R==="_COLOR_0"){const A=l[R];E.instanceColor=new ml(A.array,A.itemSize,A.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(M===null){const x=E.geometry;M=new Yt,M.name=x.name;for(const b in x.attributes)M.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)M.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)M.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),E.geometry=M}const A=l[R];M.setAttribute(R,new ml(A.array,A.itemSize,A.normalized))}Tt.prototype.copy.call(E,_),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const o_="glTF",ta=12,im={JSON:1313821514,BIN:5130562};class tC{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ta),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==o_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ta,r=new DataView(e,ta);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===im.JSON){const c=new Uint8Array(e,ta+a,o);this.content=i.decode(c)}else if(l===im.BIN){const c=ta+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class nC{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=nh[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=nh[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[e.attributes[u]],f=br[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const _ in f.attributes){const g=f.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}h(f)},o,c,Vn,d)})})}}class iC{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class sC{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class l_ extends zr{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,_=e*c,g=_-c,m=-2*f+3*d,p=f-d,v=1-m,E=p-d+h;for(let M=0;M!==o;M++){const R=a[g+M+o],A=a[g+M+l]*u,x=a[_+M+o],b=a[_+M]*u;r[M]=v*R+E*A+m*x+p*b}return r}}const rC=new rn;class aC extends l_{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return rC.fromArray(r).normalize().toArray(r),r}}const $n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sm={9728:Wt,9729:fn,9984:v0,9985:Ko,9986:aa,9987:Mi},rm={33071:vi,33648:cl,10497:Rr},Xc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oC={CUBICSPLINE:void 0,LINEAR:Na,STEP:Pa},$c={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ps({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hs})),n.DefaultMaterial}function Ls(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function gi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cC(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function uC(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hC(n){let e;const t=n.extensions&&n.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qc(t.attributes):e=n.indices+":"+qc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+qc(n.targets[i]);return e}function qc(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ih(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const fC=new We;class pC{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FR,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new SM(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new CM(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Z0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ls(r,o,s),gi(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(xa.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Xc[s.type],o=br[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Gn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Xc[s.type],c=br[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let g,m;if(f&&f!==h){const p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let E=t.cache.get(v);E||(g=new c(o,p*f,s.count*f/u),E=new Gv(g,f/u),t.cache.add(v,E)),m=new Bh(E,l,d%f/u,_)}else o===null?g=new c(s.count*l):g=new c(o,d,s.count*l),m=new Gn(g,l,_);if(s.sparse!==void 0){const p=Xc.SCALAR,v=br[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new v(a[1],E,s.sparse.count*p),A=new c(a[2],M,s.sparse.count*l);o!==null&&(m=new Gn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=R.length;x<b;x++){const S=R[x];if(m.setX(S,A[x*l]),l>=2&&m.setY(S,A[x*l+1]),l>=3&&m.setZ(S,A[x*l+2]),l>=4&&m.setW(S,A[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=sm[d.magFilter]||fn,u.minFilter=sm[d.minFilter]||Mi,u.wrapS=rm[d.wrapS]||Rr,u.wrapT=rm[d.wrapT]||Rr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Wt&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,_){t.parse(d,f,_)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,_){let g=f;t.isImageBitmapLoader===!0&&(g=function(m){const p=new on(m);p.needsUpdate=!0,f(p)}),t.load(xa.resolveURL(d,r.path),g,void 0,_)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),gi(d,a),d.userData.mimeType=a.mimeType||dC(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Vh,Ti.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new H0,Ti.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ps}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const h=s[et.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Vn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,hn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=vn);const u=r.alphaMode||$c.OPAQUE;if(u===$c.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===$c.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ft&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new $e(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ft&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ft){const h=r.emissiveFactor;o.emissive=new Ae().setRGB(h[0],h[1],h[2],Vn)}return r.emissiveTexture!==void 0&&a!==ft&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,hn)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ls(s,h,r),h})}createUniqueName(e){const t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return am(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=hC(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=am(new Yt,c,t),c.mode===$n.TRIANGLE_STRIP?d=d.then(f=>tm(f,w0)):c.mode===$n.TRIANGLE_FAN&&(d=d.then(f=>tm(f,Hu))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?lC(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,_=u.length;f<_;f++){const g=u[f],m=a[f];let p;const v=c[f];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0){const E=r.isSkinnedMesh===!0,M=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");E&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&M?new Yv(g,v):new re(g,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===$n.LINES)p=new Qv(g,v);else if(m.mode===$n.LINE_STRIP)p=new Gh(g,v);else if(m.mode===$n.LINE_LOOP)p=new eM(g,v);else if(m.mode===$n.POINTS)p=new G0(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&uC(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gi(p,r),m.extensions&&Ls(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ls(s,h[0],r),h[0];const d=new dt;r.extensions&&Ls(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Rn(Mn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Yh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),gi(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new We;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kh(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],_=s.samplers[f.sampler],g=f.target,m=g.node,p=s.parameters!==void 0?s.parameters[_.input]:_.input,v=s.parameters!==void 0?s.parameters[_.output]:_.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(_),u.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],_=h[2],g=h[3],m=h[4],p=[];for(let E=0,M=d.length;E<M;E++){const R=d[E],A=f[E],x=_[E],b=g[E],S=m[E];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const y=i._createAnimationTracks(R,A,x,b,S);if(y)for(let C=0;C<y.length;C++)p.push(y[C])}const v=new Wu(r,void 0,p);return gi(v,s),v})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,fC)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,_=h[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new k0:c.length>1?u=new dt:c.length===1?u=c[0]:u=new Tt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),gi(u,r),r.extensions&&Ls(i,u,r),r.matrix!==void 0){const h=new We;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new dt;i.name&&(r.name=s.createUniqueName(i.name)),gi(r,i),i.extensions&&Ls(t,r,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(r_(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof Ti||d instanceof on)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}es[r.path]===es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(es[r.path]){case es.weights:u=Oa;break;case es.rotation:u=Ba;break;case es.translation:case es.scale:u=xl;break;default:switch(i.itemSize){case 1:u=Oa;break;case 2:case 3:default:u=xl;break}break}const h=s.interpolation!==void 0?oC[s.interpolation]:Na,d=this._getArrayFromAccessor(i);for(let f=0,_=l.length;f<_;f++){const g=new u(l[f]+"."+es[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=ih(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Ba?aC:l_;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function mC(n,e,t){const i=e.attributes,s=new ai;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const u=ih(br[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){const g=ih(br[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const a=new Ci;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function am(n,e,t){const i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=nh[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return nt.workingColorSpace!==Vn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),gi(n,e),mC(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cC(n,e.targets,t):n})}const Si=(n,e)=>Math.max(-e,Math.min(e,n)),Kl=(n,e,t)=>Math.max(e,Math.min(t,n)),Zl=n=>{const e=Kl(n,0,1);return e*e*(3-2*e)};function Bi(n,e,t,i){return i<=0?n:e+(n-e)*Math.exp(-t*i)}function Yc(n,e,t,i){if(i<=0)return;const s=Math.max(1,Math.ceil(i*120)),r=i/s;for(let a=0;a<s;a++)n.v+=(-e*e*n.x-2*t*e*n.v)*r,n.x+=n.v*r;Math.abs(n.x)<1e-5&&Math.abs(n.v)<1e-4&&(n.x=0,n.v=0)}function Ho(n,e){n.v+=e}function c_(n){const e=Math.hypot(n.x,n.z);return e<1e-9&&Math.abs(n.y)<1e-9?{yaw:0,elev:0}:{yaw:Math.atan2(n.x,n.z),elev:Math.atan2(n.y,e)}}function u_(n,e){const t=Math.cos(e);return{x:Math.sin(n)*t,y:Math.sin(e),z:Math.cos(n)*t}}const gC=.5,h_=.6,_C=.7,xC=.4,vC=.3,MC=.5;function yC(n,e){const t=Si(n*gC,h_),i=Si(n-t,_C),s=Si(-e*xC,vC),r=Si(-e-s,MC);return{torsoYaw:t,torsoPitch:s,headYaw:i,headPitch:r}}const SC=-1.5,bC=.6,EC=1.1;function TC(n){const e=c_(n);return u_(Kl(e.yaw,SC,bC),Si(e.elev,EC))}const om=320;function lm(n){const e=Zl(n),t=-1.35+(.85+1.35)*e,i=.75+(-.4-.75)*e;return u_(t,i)}function d_(n){return n<=0||n>=1?0:n<.7?1:1-Zl((n-.7)/.3)}function cm(n){if(n<=0||n>=1)return 0;const e=Zl(Math.min(1,n/.7));return(sh+(.45-sh)*e)*d_(n)}const sh=-.35,AC=.38,wC=.22,RC=.6,CC=.6;function LC(n,e,t){const i=Math.hypot(n,e);return i<1e-9?{pitch:0,roll:0}:{pitch:e/i*t,roll:-(n/i)*t}}function IC(n){return Kl((n-3)/10,0,1)}const PC=.012,NC=.012,um=.3;function DC(n,e){return{pitch:Si(e*PC,um),roll:Si(n*NC,um)}}const UC=[0,.2,.42],FC=[0,.1,.28],OC=.35;function f_(n){return Zl(n/OC)}function hm(n){return!n||n.tier===0?0:UC[n.tier]*f_(n.remaining)}function BC(n){return!n||n.tier===0?0:FC[n.tier]*f_(n.remaining)}const zC=3.2,kC=-2.6,HC=[1,1.35,1.8],p_={pitch:0,roll:0,yaw:0,headYaw:0,headPitch:0,aimW:0,readyW:0,evadeW:0,flightW:0};function GC(n){if(n.fallen)return{...p_};const e=n.aiming&&n.look?c_(n.look):{yaw:0,elev:0},t=yC(e.yaw,e.elev),i=n.evade?LC(n.evade.x,n.evade.z,AC):{pitch:0,roll:0},s=Kl(n.flight,0,1),r=n.aiming&&n.melee,a=n.accel?DC(n.accel.x,n.accel.z):{pitch:0,roll:0},o=BC(n.impact);return{pitch:Si(n.lean+i.pitch+s*wC+t.torsoPitch+a.pitch+o,RC),roll:Si(n.bank+i.roll+a.roll,CC),yaw:Si(t.torsoYaw+(r?sh:0),h_),headYaw:t.headYaw,headPitch:t.headPitch,aimW:n.aiming&&!n.melee?1:0,readyW:r?1:0,evadeW:n.evade?1:0,flightW:s}}const VC="./models/partner.glb",dm=2.35;let na=null;function WC(){return na||(na=new UR().loadAsync(VC).then(e=>{for(const t of e.animations)for(const i of t.tracks)if(i.name.endsWith(".position")&&i.name.includes("Hips")){const s=i.values,r=s[0],a=s[2];for(let o=0;o<s.length;o+=3)s[o]=r,s[o+2]=a}return e}),na.catch(()=>{na=null})),na}const XC=.2,On=2764600,fm=3883597,Is=1382431,pm=16757575,Kc=new I(0,1,0),Xn=[Math.PI/2,0,0],mm=[0,0,Math.PI/2],$C={headTop:.3,eyeY:.12,faceZ:.1,headBackZ:-.1,headHalfW:.1,chestFrontZ:.12,chestBackZ:-.1},gm=new WeakMap,is=Mn.clamp;function qC(n,e,t){const i={...$C};if(e){let s=-1/0;for(let c=0;c<n.length;c+=3){const u=n[c+1];u>e.y&&u>s&&Math.abs(n[c]-e.x)<.2&&Math.abs(n[c+2]-e.z)<.25&&(s=u)}Number.isFinite(s)&&(i.headTop=is(s-e.y,.15,.6)),i.eyeY=i.headTop*.4;const r=e.y+i.eyeY;let a=-1/0,o=1/0,l=0;for(let c=0;c<n.length;c+=3){if(Math.abs(n[c+1]-r)>.02)continue;const u=n[c]-e.x,h=n[c+2]-e.z;Math.abs(u)>.25||Math.abs(h)>.3||(l=Math.max(l,Math.abs(u)),Math.abs(u)<.03&&(a=Math.max(a,h),o=Math.min(o,h)))}Number.isFinite(a)&&(i.faceZ=is(a,.02,.25)),Number.isFinite(o)&&(i.headBackZ=is(o,-.25,-.02)),l>0&&(i.headHalfW=is(l,.05,.2))}if(t){let s=-1/0,r=1/0;for(let a=0;a<n.length;a+=3){if(Math.abs(n[a+1]-t.y)>.03||Math.abs(n[a]-t.x)>.06)continue;const o=n[a+2]-t.z;Math.abs(o)>.4||(s=Math.max(s,o),r=Math.min(r,o))}Number.isFinite(s)&&(i.chestFrontZ=is(s,.04,.3)),Number.isFinite(r)&&(i.chestBackZ=is(r,-.3,-.03))}return i}function YC(n,e){const t=[],i=new We,s=new I;n.traverse(o=>{const l=o;if(!l.isMesh)return;const c=l.geometry.getAttribute("position");if(!c)return;i.multiplyMatrices(e,l.matrixWorld);const u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)s.fromBufferAttribute(c,h).applyMatrix4(i),u[h*3]=s.x,u[h*3+1]=s.y,u[h*3+2]=s.z;t.push(u)});const r=new Float32Array(t.reduce((o,l)=>o+l.length,0));let a=0;for(const o of t)r.set(o,a),a+=o.length;return r}const _m=(n,e)=>new Ae(n).multiplyScalar(e),Go=(n,e)=>new Ae(n).lerp(new Ae(16777215),e),Xe=(n,e,t)=>new Bt(n,e,t),en=(n,e,t,i=10)=>new nn(n,e,t,i),mi=n=>new Xt(n,12,10),ia=(n,e,t=4)=>new _i(n,e,t);function KC(n,...e){for(const t of e){const i=n.find(s=>t.test(s.name));if(i)return i}return null}const Zc=.35,xm=9,Jc=12,vm=14,Mm=10,ZC=22,JC=.35,jC=7,QC=12,eL=.55,tL=5.5,nL=10,iL=.24,sL=380,rL=new I(-.3,-.6,-.75).normalize(),aL=new I(.3,-.6,-.75).normalize(),ym=new I(-.06,-.86,-.5).normalize(),Sm=new I(.06,-.86,-.5).normalize(),Vo=new I(1,0,0),oL=new I(-1,0,0),bm=new rn,lL=.58;class rh{constructor(){ne(this,"group",new dt);ne(this,"inner",new dt);ne(this,"weaponTip",new Tt);ne(this,"onFail",null);ne(this,"mixer",null);ne(this,"actions",new Map);ne(this,"current",null);ne(this,"mats",[]);ne(this,"flash",!1);ne(this,"tint",null);ne(this,"fallen",!1);ne(this,"fallT",0);ne(this,"celebrate",!1);ne(this,"celebrateAt",0);ne(this,"swingAt",-1);ne(this,"locomotion","idle");ne(this,"lastNow",-1);ne(this,"failed",!1);ne(this,"config",null);ne(this,"bodyTint",null);ne(this,"mounts",null);ne(this,"partGroups",[]);ne(this,"attachMats",[]);ne(this,"coreMat",null);ne(this,"poseBones",null);ne(this,"poseList",[]);ne(this,"clipQ",[]);ne(this,"bank",0);ne(this,"lean",0);ne(this,"aiming",!1);ne(this,"aimMelee",!1);ne(this,"aimPoint",new I);ne(this,"hasAimPoint",!1);ne(this,"dashVel",new I);ne(this,"dashing",!1);ne(this,"lampDir",new I);ne(this,"lampUntil",-1);ne(this,"flight",0);ne(this,"pose",{...p_});ne(this,"recoil",{x:0,v:0});ne(this,"land",{x:0,v:0});ne(this,"accelW",new I);ne(this,"impact",{tier:0,remaining:0});ne(this,"wobble",{x:0,v:0});ne(this,"qInnerInv",new rn);ne(this,"qA",new rn);ne(this,"qB",new rn);ne(this,"qC",new rn);ne(this,"eA",new $i);ne(this,"vA",new I);ne(this,"vB",new I);ne(this,"vC",new I);ne(this,"vD",new I);ne(this,"aimArm",new I);ne(this,"swingArmAt",-1);this.group.add(this.inner),this.init()}async init(){var e;try{const t=await WC(),i=r_(t.scene);i.updateMatrixWorld(!0);const s=new ai,r=new ai;i.traverse(c=>{const u=c;u.isMesh&&(u.geometry.computeBoundingBox(),u.geometry.boundingBox&&(r.copy(u.geometry.boundingBox).applyMatrix4(u.matrixWorld),s.union(r)))});const a=s.max.y-s.min.y,o=a>0?dm/a:1;i.scale.setScalar(o),i.position.y=-s.min.y*o,i.traverse(c=>{const u=c;if(u.isMesh){u.castShadow=!0,u.frustumCulled=!1;const h=u.material;if(h&&"emissive"in h){const d=h.clone();d.metalness=Math.min(d.metalness*.45,.4),d.roughness=Math.max(d.roughness,.38),d.color.multiplyScalar(1.35),u.material=d,this.mats.push({m:d,em:d.emissive.clone(),ei:d.emissiveIntensity,c:d.color.clone()})}}}),this.inner.add(i);let l=null;i.traverse(c=>{!l&&/RightHand$/.test(c.name)&&(l=c)}),(l??i).add(this.weaponTip);try{this.mounts=this.setupMounts(t,i,l??i)}catch(c){console.warn("ModelDoll: アタッチメントの取り付けに失敗",c),this.mounts=null}this.setupPoseBones(i),this.mixer=new VM(i);for(const c of t.animations){const u=this.mixer.clipAction(c);u.loop=A0,this.actions.set(c.name,u)}this.config&&this.rebuildAttachments(),this.applyFlash(),this.applyTint(),this.applyLocomotion(!0)}catch{this.failed=!0,(e=this.onFail)==null||e.call(this)}}get isFailed(){return this.failed}playIdle(){this.setLocomotion("idle")}playMove(){this.setLocomotion("move")}playDash(){this.setLocomotion("dash")}setLocomotion(e){this.locomotion!==e&&(this.locomotion=e,this.applyLocomotion())}applyLocomotion(e=!1){if(!this.mixer)return;let t="Casual_Walk",i=.6;this.celebrate?(t="Casual_Walk",i=1.25):this.locomotion==="move"?(t="Walking",i=1.2):this.locomotion==="dash"&&(t="Running",i=1.3);const s=this.fallen?void 0:this.actions.get(t);if(s===this.current){s&&(s.timeScale=i);return}const r=this.current;r&&(e?r.stop():r.fadeOut(.22)),s&&(s.reset(),s.enabled=!0,s.timeScale=i,e?s.setEffectiveWeight(1):s.fadeIn(.22),s.play()),this.current=s??null}setExpression(e){}setFlash(e){this.flash!==e&&(this.flash=e,this.applyFlash())}applyFlash(){for(const e of[...this.mats,...this.attachMats])this.flash?(e.m.emissive.setHex(16722474),e.m.emissiveIntensity=Math.max(.85,e.ei)):(e.m.emissive.copy(e.em),e.m.emissiveIntensity=e.ei)}setTeamTint(e){this.tint=new Ae(e),this.applyTint()}applyTint(){for(const e of this.mats)e.m.color.copy(e.c),this.bodyTint&&e.m.color.multiply(this.bodyTint),this.tint&&e.m.color.multiply(this.tint)}applyConfig(e){this.config={...e},this.bodyTint=new Ae(16777215).lerp(new Ae(e.outfitColor),XC),this.applyTint(),this.mounts&&this.rebuildAttachments()}setupMounts(e,t,i){const s=[];t.traverse(g=>s.push(g));const r=(...g)=>{for(const m of g){const p=s.find(v=>m.test(v.name));if(p)return p}return null},a=r(/Head$/),o=r(/Spine2$/,/Spine1$/,/Spine$/),l=r(/RightHand$/),c=r(/LeftHand$/);this.inner.updateWorldMatrix(!0,!0);const u=new We().copy(this.inner.matrixWorld).invert(),h=g=>new I().setFromMatrixPosition(g.matrixWorld).applyMatrix4(u);let d=gm.get(e);d||(d=qC(YC(t,u),a?h(a):null,o?h(o):null),gm.set(e,d));const f=g=>{if(!g)return null;const m=new I,p=new rn,v=new I;new We().multiplyMatrices(u,g.matrixWorld).decompose(m,p,v);const E=new dt;return E.quaternion.copy(p).invert(),E.scale.setScalar(1/Math.max(1e-6,(Math.abs(v.x)+Math.abs(v.y)+Math.abs(v.z))/3)),g.add(E),E},_=(g,m)=>{if(!g||!m)return new I;const p=h(m).sub(h(g)).multiplyScalar(.55);return p.length()>.12?p.setLength(.12):p};return{head:f(a),chest:f(o),hand:f(l),handL:f(c),grip:_(l,r(/RightHandMiddle1$/)),gripL:_(c,r(/LeftHandMiddle1$/)),tipHome:i,metrics:d}}clearAttachments(){this.mounts&&this.weaponTip.parent!==this.mounts.tipHome&&(this.weaponTip.position.set(0,0,0),this.mounts.tipHome.add(this.weaponTip));for(const e of this.partGroups)e.removeFromParent(),e.traverse(t=>{const i=t;i.isMesh&&(i.geometry.dispose(),i.material.dispose())});this.partGroups=[],this.attachMats=[],this.coreMat=null}rebuildAttachments(){if(this.clearAttachments(),!(!this.config||!this.mounts)){try{this.buildAttachments(this.config,this.mounts)}catch(e){console.warn("ModelDoll: アタッチメントの生成に失敗",e),this.clearAttachments()}this.applyFlash()}}parts(e,t){const i=new dt;return t&&i.position.copy(t),e.add(i),this.partGroups.push(i),i}part(e,t,i,s,r=[0,0,0]){const a=new re(t,i);return a.position.set(s[0],s[1],s[2]),a.rotation.set(r[0],r[1],r[2]),a.castShadow=!0,e.add(a),this.attachMats.push({m:i,em:i.emissive.clone(),ei:i.emissiveIntensity,c:i.color.clone()}),a}rod(e,t,i,s,r,a){const o=i.clone().normalize(),l=this.part(e,en(r,r,s,8),a,[0,0,0]);return l.position.copy(t).addScaledVector(o,s/2),l.quaternion.setFromUnitVectors(Kc,o),t.clone().addScaledVector(o,s)}metal(e,t=.7,i=.42){return new ps({color:e,metalness:t,roughness:i})}lit(e,t=1.4,i){const s=new ps({color:e,emissive:e,emissiveIntensity:t,metalness:.2,roughness:.3});return i!==void 0&&(s.transparent=!0,s.opacity=i,s.depthWrite=!1),s}accent(e,t,i,s,r,a=[0,0,0]){if(t.outfitPattern==="stripe")this.part(e,Xe(s,.012,.006),this.lit(i,1.3),r,a);else if(t.outfitPattern==="dot"){const o=new dt;o.position.set(r[0],r[1],r[2]),o.rotation.set(a[0],a[1],a[2]),e.add(o);for(const l of[-1,0,1])this.part(o,mi(.011),this.lit(i,1.6),[l*s*.35,0,0])}}buildAttachments(e,t){const i=e.outfitPattern==="check",s=new Ae(e.hairColor),r=i?Go(s,.55):_m(s,.55),a=new Ae(e.outfitColor),o=i?Go(a,.55):_m(a,.55),l=Go(e.eyeColor,.3),c=Go(a,.35);if(t.head&&this.buildHead(e,t.head,t.metrics,s,r,l),t.chest&&this.buildChest(e,t.chest,t.metrics,a,o,l,c),t.hand){const u=this.parts(t.hand,t.grip);this.buildWeapon(e,u,a,o,l,!0)}e.weapon==="dagger"&&t.handL&&this.buildWeapon(e,this.parts(t.handL,t.gripL),a,o,l,!1)}buildHead(e,t,i,s,r,a){const o=this.parts(t),l=is(i.headTop/.3,.7,1.3),c=i.headTop,u=i.eyeY,h=i.headHalfW,d=(i.faceZ+i.headBackZ)/2,f=(g,m,p)=>new I(g,m,p),_=is(h*1.3,.07,.18);switch(this.part(o,Xe(_,.022*l,.01),this.lit(a,1.6),[0,u,i.faceZ+.004]),e.hairStyle){case"bob":{this.part(o,Xe(.05*l,.02*l,.14*l),this.metal(r),[0,c-.004,d]);const g=this.part(o,Xe(.018*l,.08*l,.16*l),this.metal(s),[0,c+.035*l,d-.01],[.12,0,0]);this.part(g,Xe(.02*l,.01,.13*l),this.lit(a,1.4),[0,.042*l,0]),this.accent(g,e,a,.1*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"twin":{for(const g of[-1,1]){const m=f(g*h*.72,c-.03*l,d);this.part(o,en(.022*l,.026*l,.03*l),this.metal(r),[m.x,m.y,m.z],[0,0,-.5*g]);const p=this.rod(o,m,f(.45*g,1,-.15),.2*l,.008*l,this.metal(s));this.part(o,mi(.017*l),this.lit(a,1.6),[p.x,p.y,p.z])}break}case"long":{const g=f(h*.45,c-.015,d-.02);this.part(o,Xe(.04*l,.03*l,.05*l),this.metal(r),[g.x,g.y,g.z]);const m=this.rod(o,g,f(.2,1,-.5),.34*l,.008*l,this.metal(s));this.part(o,mi(.02*l),this.lit(a,1.6),[m.x,m.y,m.z]);break}case"ponytail":{const g=this.part(o,Xe(.018*l,.06*l,.26*l),this.metal(s),[0,c-.035*l,i.headBackZ-.05*l],[.4,0,0]);this.part(g,Xe(.02*l,.01,.22*l),this.lit(a,1.4),[0,.032*l,0]),this.accent(g,e,a,.14*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"braid":{const g=u+.02,m=i.headBackZ-.005;this.part(o,Xe(.1*l,.03*l,.035*l),this.metal(r),[0,g,m]);for(const p of[-1,0,1]){const v=this.rod(o,f(p*.028*l,g,m-.01),f(p*.08,-1,-.3),.2*l,.011*l,this.metal(p===0?r:s));this.part(o,mi(.014*l),this.lit(a,1.5),[v.x,v.y,v.z])}break}case"short":{for(const g of[-1,1])this.part(o,Xe(.014*l,.045*l,.1*l),this.metal(s),[g*(h+.004),u+.045*l,d-.015],[.25,0,-.3*g]),this.part(o,mi(.01*l),this.lit(a,1.6),[g*(h+.012),u+.045*l,d+.03*l]);break}}switch(e.ear){case"cat":{for(const g of[-1,1]){const m=g*h*.5;this.part(o,ia(.032*l,.075*l),this.metal(r),[m,c+.02*l,d],[0,0,-.3*g]),this.part(o,ia(.016*l,.045*l),this.lit(a,1.3),[m,c+.015*l,d+.016*l],[0,0,-.3*g])}break}case"antenna":{const g=-(h+.008);this.part(o,Xe(.025,.05*l,.05*l),this.metal(On),[g,u,d]);const m=this.rod(o,f(g-.004,u+.02*l,d),f(-.15,1,-.1),.22*l,.006*l,this.metal(On));this.part(o,mi(.018*l),this.lit(a,1.6),[m.x,m.y,m.z]);break}case"rabbit":{for(const g of[-1,1]){const m=this.part(o,Xe(.03*l,.2*l,.045*l),this.metal(s),[g*h*.42,c+.085*l,d-.01],[0,0,-.15*g]);this.part(m,Xe(.012*l,.15*l,.006),this.lit(a,1.4),[0,0,.0225*l+.003])}break}case"headgear":{const g=this.part(o,new Vt(h+.012,.012*l,6,20,Math.PI),this.metal(Is),[0,u+.01,d]);g.scale.y=Math.max(1,(c-u+.005)/(h+.012));for(const m of[-1,1])this.part(o,en(.04*l,.04*l,.03*l,12),this.metal(On),[m*(h+.012),u+.01,d],mm),this.part(o,en(.025*l,.025*l,.006,12),this.lit(a,1.4),[m*(h+.012+.018*l),u+.01,d],mm);this.part(o,Xe(_+.02,.036*l,.008),this.metal(Is),[0,u,i.faceZ]);break}}}buildChest(e,t,i,s,r,a,o){const l=this.parts(t),c=i.chestFrontZ,u=i.chestBackZ;this.part(l,en(.042,.042,.012,6),this.metal(Is),[0,0,c+.002],Xn);const h=this.part(l,en(.028,.028,.012,6),this.lit(o,1.5),[0,0,c+.007],Xn);if(this.coreMat=h.material,e.back!=="none")switch(this.part(l,Xe(.16,.18,.05),this.metal(On),[0,.02,u-.02]),e.back){case"wing":{for(const d of[-1,1]){this.part(l,Xe(.14,.03,.03),this.metal(fm),[d*.1,.06,u-.05]);const f=this.part(l,Xe(.42,.09,.02),this.metal(s),[d*.32,.17,u-.07],[0,-.25*d,.5*d]);this.part(f,Xe(.38,.012,.024),this.lit(a,1.4),[0,.045,0]),this.accent(f,e,a,.24,[0,-.01,-.012]),this.part(l,Xe(.3,.07,.02),this.metal(r),[d*.26,.02,u-.07],[0,-.25*d,.18*d])}break}case"pack":{this.part(l,Xe(.28,.3,.13),this.metal(s),[0,0,u-.09]),this.part(l,Xe(.24,.05,.14),this.metal(r),[0,.16,u-.09]),this.accent(l,e,a,.2,[0,-.04,u-.157]);const d=this.rod(l,new I(.1,.18,u-.09),Kc,.26,.007,this.metal(On));this.part(l,mi(.02),this.lit(a,1.6),[d.x,d.y,d.z]);for(const f of[-1,1])this.part(l,en(.03,.038,.06),this.metal(Is),[f*.08,-.18,u-.09]);break}case"jet":{this.part(l,Xe(.26,.3,.12),this.metal(On),[0,.02,u-.08]),this.part(l,Xe(.28,.06,.13),this.metal(s),[0,.17,u-.08]),this.part(l,Xe(.18,.012,.006),this.lit(a,1.3),[0,.06,u-.143]),this.accent(l,e,a,.18,[0,-.04,u-.143]);for(const d of[-1,1])this.part(l,en(.045,.06,.12,12),this.metal(Is),[d*.075,-.18,u-.08]),this.part(l,en(.04,.04,.012,12),this.lit(pm,1.2),[d*.075,-.245,u-.08]),this.part(l,ia(.03,.1,10),this.lit(a,1.6,.55),[d*.075,-.3,u-.08],[Math.PI,0,0]);break}case"ribbon":{this.part(l,en(.05,.05,.04,8),this.metal(On),[0,.04,u-.06],Xn),this.part(l,mi(.022),this.lit(a,1.6),[0,.04,u-.082]);for(const d of[-1,1]){const f=this.part(l,Xe(.22,.08,.02),this.metal(s),[d*.15,.07,u-.06],[0,0,.45*d]);this.accent(f,e,a,.16,[0,0,-.012]);for(const _ of[0,1]){const g=this.rod(l,new I(d*(.03+_*.03),0,u-.06),new I(d*.15,-1,-.12),.26-_*.05,.008,this.metal(r));this.part(l,mi(.012),this.lit(a,1.5),[g.x,g.y,g.z])}}break}}}buildWeapon(e,t,i,s,r,a){let o=[0,0,0];switch(e.weapon){case"blade":{this.part(t,en(.022,.022,.16,8),this.metal(On),[0,0,0],Xn),this.part(t,Xe(.04,.13,.035),this.metal(i),[0,0,.095]),this.accent(t,e,r,.08,[.021,0,.095],[0,0,Math.PI/2]),this.part(t,Xe(.016,.055,.58),this.lit(r,1.6),[0,0,.405]),this.part(t,Xe(.008,.025,.58),this.lit(16777215,1.2),[0,0,.405]);const l=this.part(t,ia(.04,.12),this.lit(r,1.6),[0,0,.755],Xn);l.scale.x=.4,o=[0,0,.8];break}case"blaster":{this.part(t,Xe(.085,.12,.32),this.metal(On),[0,0,.08]),this.part(t,Xe(.06,.04,.26),this.metal(i),[0,.08,.07]),this.part(t,Xe(.1,.09,.12),this.metal(s),[0,0,.24]);for(const l of[-1,1])this.part(t,Xe(.006,.03,.16),this.lit(r,1.4),[l*.045,.02,.07]);this.accent(t,e,r,.14,[.0435,-.03,.07],[0,Math.PI/2,0]),this.part(t,en(.03,.03,.2),this.metal(fm),[0,0,.38],Xn),this.part(t,new Vt(.04,.012,8,16),this.lit(r,1.6),[0,0,.48]),o=[0,0,.5];break}case"wand":{this.part(t,en(.018,.018,.8,8),this.metal(On),[0,0,.2],Xn),this.part(t,en(.032,.032,.08,8),this.metal(i),[0,0,.52],Xn),this.part(t,mi(.065),this.lit(r,1.6),[0,0,.66]),this.part(t,new Vt(.1,.014,8,20),this.metal(s),[0,0,.66]);for(let l=0;l<3;l++){const c=l/3*Math.PI*2;this.part(t,Xe(.022,.07,.16),this.metal(i),[Math.cos(c)*.06,Math.sin(c)*.06,.58],[0,0,c-Math.PI/2])}this.accent(t,e,r,.12,[0,.02,.3],[0,Math.PI/2,0]),o=[0,0,.66];break}case"hammer":{this.part(t,en(.025,.025,.7,8),this.metal(On),[0,0,.25],Xn),this.part(t,Xe(.16,.3,.16),this.metal(i),[0,0,.66]),this.part(t,Xe(.18,.05,.18),this.metal(s),[0,.165,.66]),this.part(t,Xe(.165,.015,.165),this.lit(r,1.4),[0,.05,.66]),this.accent(t,e,r,.12,[.082,-.04,.66],[0,Math.PI/2,0]),this.part(t,en(.05,.065,.08,12),this.metal(Is),[0,-.19,.66]),this.part(t,Xe(.06,.012,.06),this.lit(pm,1),[0,-.232,.66]),o=[0,.1,.66];break}case"missile":{this.part(t,Xe(.16,.14,.3),this.metal(On),[0,0,.1]),this.part(t,Xe(.17,.03,.26),this.metal(i),[0,.085,.09]);for(const l of[-1,1])for(const c of[-1,1])this.part(t,en(.028,.028,.04),this.metal(Is),[l*.04,c*.035,.27],Xn),this.part(t,Xe(.025,.025,.012),this.lit(r,1.4),[l*.04,c*.035,.29]);this.part(t,Xe(.03,.03,.05),this.lit(r,1.6),[.095,.06,.2]),this.accent(t,e,r,.12,[.081,-.03,.1],[0,Math.PI/2,0]),o=[0,0,.3];break}case"dagger":{this.part(t,en(.018,.018,.11,8),this.metal(On),[0,0,0],Xn),this.part(t,Xe(.03,.09,.03),this.metal(i),[0,0,.065]),this.accent(t,e,r,.05,[.016,0,.065],[0,0,Math.PI/2]),this.part(t,Xe(.012,.045,.28),this.lit(r,1.6),[0,0,.22]);const l=this.part(t,ia(.03,.08),this.lit(r,1.6),[0,0,.4],Xn);l.scale.x=.4,o=[0,0,.42];break}}a&&(this.weaponTip.position.set(o[0],o[1],o[2]),t.add(this.weaponTip))}setBank(e){this.bank=Number.isFinite(e)?e:0}setLean(e){this.lean=Number.isFinite(e)?e:0}setThruster(e){}setAim(e,t){this.aiming=e!==null,this.aimMelee=t,e&&(this.aimPoint.copy(e),this.hasAimPoint=!0)}notifyFire(e){this.fallen||Ho(this.recoil,jC*Math.max(0,e))}setEvade(e,t,i){this.dashing=i&&Math.hypot(e,t)>.5,this.dashing&&this.dashVel.set(e,0,t)}triggerEvade(e,t,i){this.lampDir.set(e,0,t),this.lampUntil=i+sL}setFlight(e){this.flight=Number.isFinite(e)?e:0}notifyLanding(e,t=0){if(this.fallen)return;const i=IC(e);i>0&&Ho(this.land,tL*i*HC[t]),t===2&&Ho(this.wobble,zC)}setAccel(e,t){this.accelW.set(Number.isFinite(e)?e:0,0,Number.isFinite(t)?t:0)}setLandingImpact(e,t){this.impact.tier===2&&e!==2&&!this.fallen&&Ho(this.wobble,kC),this.impact.tier=e,this.impact.remaining=Number.isFinite(t)?t:0}setupPoseBones(e){const t=[];e.traverse(r=>t.push(r));const i=r=>KC(t,r),s={spine:[i(/Spine$/),i(/Spine1$/),i(/Spine2$/)].filter(r=>r!==null),head:i(/Head$/),armR:i(/RightArm$/),foreR:i(/RightForeArm$/),handR:i(/RightHand$/),armL:i(/LeftArm$/),foreL:i(/LeftForeArm$/),handL:i(/LeftHand$/),upLegR:i(/RightUpLeg$/),legR:i(/RightLeg$/),footR:i(/RightFoot$/),upLegL:i(/LeftUpLeg$/),legL:i(/LeftLeg$/),footL:i(/LeftFoot$/)};this.poseBones=s,this.poseList=[...s.spine,s.head,s.armR,s.foreR,s.handR,s.armL,s.foreL,s.upLegR,s.legR,s.upLegL,s.legL].filter(r=>r!==null),this.clipQ=this.poseList.map(r=>r.quaternion.clone())}stepPose(e,t){let i=null;this.aiming&&this.hasAimPoint&&(i=this.inner.worldToLocal(this.vA.copy(this.aimPoint)),i.y-=dm*lL);let s=null;const r=e<this.lampUntil?this.lampDir:this.dashing?this.dashVel:null;if(r){const c=this.vB.copy(r).applyQuaternion(this.qInnerInv);s={x:c.x,z:c.z}}const a=this.vC.copy(this.accelW).applyQuaternion(this.qInnerInv),o=GC({bank:this.bank,lean:this.lean,aiming:this.aiming,melee:this.aimMelee,look:i,evade:s,flight:this.flight,fallen:this.fallen,accel:{x:a.x,z:a.z},impact:this.impact}),l=this.pose;l.pitch=Bi(l.pitch,o.pitch,xm,t),l.roll=Bi(l.roll,o.roll,xm,t),l.yaw=Bi(l.yaw,o.yaw,Jc,t),l.headYaw=Bi(l.headYaw,o.headYaw,Jc,t),l.headPitch=Bi(l.headPitch,o.headPitch,Jc,t),l.aimW=Bi(l.aimW,o.aimW,vm,t),l.readyW=Bi(l.readyW,o.readyW,vm,t),l.evadeW=Bi(l.evadeW,o.evadeW,Mm,t),l.flightW=Bi(l.flightW,o.flightW,Mm*.6,t),Yc(this.recoil,ZC,JC,t),Yc(this.land,QC,eL,t),Yc(this.wobble,nL,iL,t)}rotateInDoll(e,t){const i=e.parent;i&&(i.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),this.qC.copy(this.qB).invert().multiply(t).multiply(this.qB),e.quaternion.premultiply(this.qC).normalize())}posInDoll(e,t){return this.inner.worldToLocal(e.getWorldPosition(t))}pointBone(e,t,i,s){if(!e||!t||s<.001)return;const r=this.posInDoll(t,this.vC).sub(this.posInDoll(e,this.vD));r.lengthSq()<1e-10||(this.qA.setFromUnitVectors(r.normalize(),this.vB.copy(i).normalize()),this.rotateInDoll(e,this.qA.slerp(bm,1-Math.min(1,s))))}turnBone(e,t,i){!e||Math.abs(i)<1e-4||this.rotateInDoll(e,this.qA.setFromAxisAngle(t,i))}weaponForward(e){var i;const t=(i=this.mounts)==null?void 0:i.hand;return t?(t.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),e.set(0,0,1).applyQuaternion(this.qB)):null}applyPose(e){const t=this.poseBones;if(!t)return;const i=this.pose,s=this.swingArmAt>0?(e-this.swingArmAt)/om:-1,r=d_(s),a=this.recoil.x,o=Mn.clamp(this.land.x+(this.fallen?0:hm(this.impact)),-.05,.75),l=this.fallen?0:Mn.clamp(this.wobble.x,-.35,.45);if(Math.abs(i.pitch)+Math.abs(i.roll)+Math.abs(i.yaw)+Math.abs(i.headYaw)+Math.abs(i.headPitch)+i.aimW+i.readyW+i.evadeW+i.flightW+Math.abs(a)+Math.abs(o)+Math.abs(l)+r<1e-4)return;const u=1-Zc,h=Math.max(1,t.spine.length),d=i.pitch*u-a*.35+o*.3+l*.6,f=i.yaw+cm(s);for(const p of t.spine)this.eA.set(d/h,f/h,i.roll*u/h,"YXZ"),this.rotateInDoll(p,this.qA.setFromEuler(this.eA));t.head&&(this.eA.set(i.headPitch-d*.5,i.headYaw-cm(s)*.6,-i.roll*u*.5,"YXZ"),this.rotateInDoll(t.head,this.qA.setFromEuler(this.eA)));const _=i.evadeW*.8;if(this.pointBone(t.armR,t.foreR,rL,_),this.pointBone(t.armL,t.foreL,aL,_),i.readyW>.001){const p=lm(0);this.vA.set(p.x,p.y,p.z),this.pointBone(t.armR,t.foreR,this.vA,i.readyW),this.pointBone(t.foreR,t.handR,this.vA,i.readyW*.6)}if(r>.001){const p=lm(s);this.vA.set(p.x,p.y,p.z),this.pointBone(t.armR,t.foreR,this.vA,r),this.pointBone(t.foreR,t.handR,this.vA,r*.8)}let g=null;if(i.aimW>.001&&this.hasAimPoint&&t.armR){const p=this.inner.worldToLocal(this.vD.copy(this.aimPoint)).sub(this.posInDoll(t.armR,this.vC)),v=TC(p);g=this.aimArm.set(v.x,v.y,v.z),this.pointBone(t.armR,t.foreR,g,i.aimW),this.pointBone(t.foreR,t.handR,g,i.aimW);const E=this.weaponForward(this.vB);E&&t.handR&&E.lengthSq()>1e-10&&(this.qA.setFromUnitVectors(E.normalize(),g),this.rotateInDoll(t.handR,this.qA.slerp(bm,1-Math.min(1,i.aimW))))}if(a>1e-4&&t.armR&&t.foreR){const p=g??this.posInDoll(t.foreR,this.vC).sub(this.posInDoll(t.armR,this.vD)).normalize(),v=this.vB.crossVectors(p,Kc);v.lengthSq()<1e-6&&v.copy(oL),v.normalize(),this.turnBone(t.armR,v,a*.6),this.turnBone(t.foreR,v,a*.6)}const m=i.flightW*.8;m>.001&&(this.pointBone(t.upLegR,t.legR,ym,m),this.pointBone(t.legR,t.footR,ym,m*.85),this.pointBone(t.upLegL,t.legL,Sm,m),this.pointBone(t.legL,t.footL,Sm,m*.85)),Math.abs(o)>1e-4&&(this.turnBone(t.upLegR,Vo,-o*.9),this.turnBone(t.upLegL,Vo,-o*.9),this.turnBone(t.legR,Vo,o*1.8),this.turnBone(t.legL,Vo,o*1.8))}triggerSwing(e){this.swingAt=e,this.swingArmAt=e}setFallen(e){this.fallen!==e&&(this.fallen=e,this.applyLocomotion())}setCelebrate(e){this.celebrate!==e&&(this.celebrate=e,e&&(this.celebrateAt=this.lastNow>0?this.lastNow:0),this.applyLocomotion())}get isFallen(){return this.fallen}update(e){const t=this.lastNow<0?0:Math.min(.05,Math.max(0,(e-this.lastNow)/1e3));this.lastNow=e;for(let u=0;u<this.poseList.length;u++)this.poseList[u].quaternion.copy(this.clipQ[u]);this.mixer&&t>0&&this.mixer.update(t);for(let u=0;u<this.poseList.length;u++)this.clipQ[u].copy(this.poseList[u].quaternion);this.swingArmAt>0&&e-this.swingArmAt>=om&&(this.swingArmAt=-1);const i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12;let s=0,r=0;if(this.swingAt>0){const u=(e-this.swingAt)/260;if(u>=1)this.swingAt=-1;else{const h=Math.sin(u*Math.PI);s=h*.38,r=h*.16}}let a=0;if(this.celebrate&&!this.fallen){const u=(e-this.celebrateAt)/1e3;a=Math.abs(Math.sin(u*7))*.22,this.inner.rotation.y=Math.sin(u*3.5)*.5}else this.inner.rotation.y=0;const o=1-this.fallT,l=Math.max(0,this.land.x+(this.fallen?0:hm(this.impact)))*.2,c=this.fallen?0:Mn.clamp(this.wobble.x,-.35,.45)*.4;this.inner.rotation.x=-this.fallT*Math.PI*.48+(r+this.pose.pitch*Zc+c)*o,this.inner.rotation.z=this.pose.roll*Zc*o,this.inner.position.y=-this.fallT*.4+a-l*o,this.inner.position.z=s*o,this.poseBones&&(this.inner.updateWorldMatrix(!0,!1),this.inner.getWorldQuaternion(this.qInnerInv).invert(),this.stepPose(e,t),this.applyPose(e)),this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=1.35+Math.sin(e/1e3*3)*.3)}}const m_="pocket-partner-muted";let cn=null,Hi=null,ya=null,Jl=cL();const Em=new Map;function cL(){try{return typeof localStorage<"u"&&localStorage.getItem(m_)==="1"}catch{return!1}}function uL(){if(typeof window>"u")return null;const n=window;return n.AudioContext??n.webkitAudioContext??null}function g_(){try{if(!cn){const n=uL();if(!n)return;cn=new n;const e=cn.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.12,Hi=cn.createGain(),Hi.gain.value=Jl?0:.5,Hi.connect(e),e.connect(cn.destination),ya=cn.createBuffer(1,cn.sampleRate,cn.sampleRate);const t=ya.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}cn.state==="suspended"&&cn.resume().catch(()=>{})}catch{cn=null,Hi=null,ya=null}}function hL(n){Jl=n;try{typeof localStorage<"u"&&localStorage.setItem(m_,n?"1":"0")}catch{}try{cn&&Hi&&Hi.gain.setTargetAtTime(n?0:.5,cn.currentTime,.02)}catch{}}function __(){return Jl}function dL(n,e){if(Jl||!cn||!Hi||!ya||cn.state!=="running")return null;const t=cn.currentTime*1e3,i=Em.get(n);return i!==void 0&&t-i<e?null:(Em.set(n,t),cn)}function Ut(n,e,t,i,s,r=Hi){const a=n.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t,e+i),a.gain.exponentialRampToValueAtTime(1e-4,e+i+s),a.connect(r),a}function Zn(n,e,t,i){const s=n.createBufferSource();s.buffer=ya,s.loop=!0,s.connect(i),s.start(e,Math.random()*.8),s.stop(e+t+.02)}function gs(n,e,t,i,s){const r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=i,r.connect(s),r}function li(n,e,t,i,s,r,a){const o=n.createOscillator();return o.type=e,o.frequency.setValueAtTime(s,t),r!==s&&o.frequency.exponentialRampToValueAtTime(Math.max(1,r),t+i),o.connect(a),o.start(t),o.stop(t+i+.02),o}function di(n,e,t){try{const i=dL(n,e);i&&t(i,i.currentTime+.005)}catch{}}function fL(n=400){di("charge",60,(e,t)=>{const i=Math.min(1.2,Math.max(.15,n/1e3)),s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.12,t+i*.85),s.gain.exponentialRampToValueAtTime(1e-4,t+i+.05),s.connect(Hi),li(e,"sine",t,i,220,880,s),li(e,"triangle",t,i,223,890,Ut(e,t,.03,i*.8,.1,s));const r=e.createBiquadFilter();r.type="bandpass",r.Q.value=6,r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3200,t+i),r.connect(Ut(e,t,.25,i*.9,.08,s)),Zn(e,t,i,r)})}function x_(){di("shoot",40,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=8,t.frequency.setValueAtTime(6e3,e),t.frequency.exponentialRampToValueAtTime(300,e+.18),t.connect(Ut(n,e,.32,.004,.2)),li(n,"sawtooth",e,.2,1800,160,t);const i=gs(n,"highpass",2500,.7,Ut(n,e,.12,.002,.07));Zn(n,e,.08,i)})}function pL(){di("swing",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(700,e),t.frequency.exponentialRampToValueAtTime(2600,e+.08),t.frequency.exponentialRampToValueAtTime(900,e+.2),t.connect(Ut(n,e,.4,.05,.17)),Zn(n,e,.24,t)})}function Sd(n=!1){di("hit",45,(e,t)=>{const i=gs(e,"lowpass",n?2600:3800,.8,Ut(e,t,n?.55:.4,.002,n?.16:.09));Zn(e,t,n?.2:.11,i);const s=gs(e,"bandpass",n?1300:1900,9,Ut(e,t,.18,.002,.12));Zn(e,t,.14,s);const r=Ut(e,t,n?.6:.35,.003,n?.32:.13);li(e,"sine",t,n?.34:.15,n?150:200,n?42:70,r),n&&li(e,"triangle",t,.25,90,35,Ut(e,t,.25,.004,.24))})}function mL(){di("guard",45,(n,e)=>{for(const[i,s,r]of[[2210,.1,.22],[3370,.07,.16],[5130,.05,.1]])li(n,"sine",e,r,i,i*.985,Ut(n,e,s,.001,r));const t=gs(n,"highpass",3e3,.7,Ut(n,e,.2,.001,.035));Zn(n,e,.05,t)})}function v_(){di("dash",120,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=1.4,t.frequency.setValueAtTime(500,e),t.frequency.exponentialRampToValueAtTime(1500,e+.14),t.connect(Ut(n,e,.08,.04,.12)),Zn(n,e,.17,t)})}function gL(n=1){if(n===0)return;const e=n===2;di("land",90,(t,i)=>{const s=Ut(t,i,e?.6:.38,.003,e?.36:.18);li(t,"sine",i,e?.4:.2,e?110:150,e?34:55,s);const r=gs(t,"lowpass",e?700:1e3,.7,Ut(t,i,e?.45:.28,.002,e?.22:.12));if(Zn(t,i,e?.26:.14,r),e){const a=gs(t,"bandpass",820,7,Ut(t,i+.03,.1,.01,.22));Zn(t,i+.03,.24,a)}})}function M_(){di("whiff",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=3,t.frequency.setValueAtTime(1200,e),t.frequency.exponentialRampToValueAtTime(3200,e+.1),t.connect(Ut(n,e,.2,.03,.09)),Zn(n,e,.13,t)})}function _L(){di("ko",300,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=6,t.frequency.setValueAtTime(4e3,e),t.frequency.exponentialRampToValueAtTime(200,e+.7),t.connect(Ut(n,e,.22,.01,.7)),li(n,"sawtooth",e,.7,900,60,t),li(n,"sine",e,.6,120,30,Ut(n,e,.7,.003,.6));const i=gs(n,"lowpass",1800,.7,Ut(n,e,.6,.002,.35));Zn(n,e,.4,i)})}function xL(n){di("result",500,(e,t)=>{const i=n?[523.25,659.25,783.99]:[392,329.63,261.63];i.forEach((s,r)=>{const a=t+r*.14,l=r===i.length-1?.5:.16,c=Ut(e,a,.16,.008,l);li(e,"triangle",a,l,s,s,c),li(e,"sine",a,l,s*2,s*2,Ut(e,a,.04,.008,l*.6))})})}function y_(){di("click",30,(n,e)=>{const t=gs(n,"bandpass",2400,4,Ut(n,e,.15,.001,.025));Zn(n,e,.03,t)})}const vL="modulepreload",ML=function(n,e){return new URL(n,e).href},Tm={},yL=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(t.map(u=>{if(u=ML(u,i),u in Tm)return;Tm[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let g=o.length-1;g>=0;g--){const m=o[g];if(m.href===u&&(!h||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const _=document.createElement("link");if(_.rel=h?"stylesheet":vL,h||(_.as="script"),_.crossOrigin="",_.href=u,c&&_.setAttribute("nonce",c),document.head.appendChild(_),h)return new Promise((g,m)=>{_.addEventListener("load",g),_.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var Dr;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Dr||(Dr={}));class jc extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}}const SL=n=>{var e,t;return n!=null&&n.androidBridge?"android":!((t=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},bL=n=>{const e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},i=t.Plugins=t.Plugins||{},s=()=>e!==null?e.name:SL(n),r=()=>s()!=="web",a=h=>{const d=c.get(h);return!!(d!=null&&d.platforms.has(s())||o(h))},o=h=>{var d;return(d=t.PluginHeaders)===null||d===void 0?void 0:d.find(f=>f.name===h)},l=h=>n.console.error(h),c=new Map,u=(h,d={})=>{const f=c.get(h);if(f)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),f.proxy;const _=s(),g=o(h);let m;const p=async()=>(!m&&_ in d?m=typeof d[_]=="function"?m=await d[_]():m=d[_]:e!==null&&!m&&"web"in d&&(m=typeof d.web=="function"?m=await d.web():m=d.web),m),v=(b,S)=>{var y,C;if(g){const N=g==null?void 0:g.methods.find(F=>S===F.name);if(N)return N.rtype==="promise"?F=>t.nativePromise(h,S.toString(),F):(F,P)=>t.nativeCallback(h,S.toString(),F,P);if(b)return(y=b[S])===null||y===void 0?void 0:y.bind(b)}else{if(b)return(C=b[S])===null||C===void 0?void 0:C.bind(b);throw new jc(`"${h}" plugin is not implemented on ${_}`,Dr.Unimplemented)}},E=b=>{let S;const y=(...C)=>{const N=p().then(F=>{const P=v(F,b);if(P){const z=P(...C);return S=z==null?void 0:z.remove,z}else throw new jc(`"${h}.${b}()" is not implemented on ${_}`,Dr.Unimplemented)});return b==="addListener"&&(N.remove=async()=>S()),N};return y.toString=()=>`${b.toString()}() { [capacitor code] }`,Object.defineProperty(y,"name",{value:b,writable:!1,configurable:!1}),y},M=E("addListener"),R=E("removeListener"),A=(b,S)=>{const y=M({eventName:b},S),C=async()=>{const F=await y;R({eventName:b,callbackId:F},S)},N=new Promise(F=>y.then(()=>F({remove:C})));return N.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await C()},N},x=new Proxy({},{get(b,S){switch(S){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return g?A:M;case"removeListener":return R;default:return E(S)}}});return i[h]=x,c.set(h,{name:h,proxy:x,platforms:new Set([...Object.keys(d),...g?[_]:[]])}),x};return t.convertFileSrc||(t.convertFileSrc=h=>h),t.getPlatform=s,t.handleError=l,t.isNativePlatform=r,t.isPluginAvailable=a,t.registerPlugin=u,t.Exception=jc,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},EL=n=>n.Capacitor=bL(n),ah=EL(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),jl=ah.registerPlugin;class bd{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,t);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){const s=this.listeners[e];if(!s){if(i){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}s.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:i=>{this.notifyListeners(t,i)}}}unimplemented(e="not implemented"){return new ah.Exception(e,Dr.Unimplemented)}unavailable(e="not available"){return new ah.Exception(e,Dr.Unavailable)}async removeListener(e,t){const i=this.listeners[e];if(!i)return;const s=i.indexOf(t);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(i=>{this.notifyListeners(e,i)}))}}const Am=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),wm=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class TL extends bd{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=wm(s).trim(),r=wm(r).trim(),t[s]=r}),t}async setCookie(e){try{const t=Am(e.key),i=Am(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${s}; path=${r}; ${a};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}jl("CapacitorCookies",{web:()=>new TL});const AL=async n=>new Promise((e,t)=>{const i=new FileReader;i.onload=()=>{const s=i.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>t(s),i.readAsDataURL(n)}),wL=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[e[a]],s),{})},RL=(n,e=!0)=>n?Object.entries(n).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,CL=(n,e={})=>{const t=Object.assign({method:n.method||"GET",headers:n.headers},e),s=wL(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(n.data||{}))r.set(a,o);t.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(n.data))r.append(o,n.data[o]);t.body=r;const a=new Headers(t.headers);a.delete("content-type"),t.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t};class LL extends bd{async request(e){const t=CL(e,e.webFetchExtra),i=RL(e.params,e.shouldEncodeUrlParams),s=i?`${e.url}?${i}`:e.url,r=await fetch(s,t),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await AL(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const u={};return r.headers.forEach((h,d)=>{u[d]=h}),{data:l,headers:u,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}jl("CapacitorHttp",{web:()=>new LL});var Rm;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Rm||(Rm={}));var Cm;(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Cm||(Cm={}));class IL extends bd{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}jl("SystemBars",{web:()=>new IL});var Sl;(function(n){n.Heavy="HEAVY",n.Medium="MEDIUM",n.Light="LIGHT"})(Sl||(Sl={}));var Lm;(function(n){n.Success="SUCCESS",n.Warning="WARNING",n.Error="ERROR"})(Lm||(Lm={}));const PL=jl("Haptics",{web:()=>yL(()=>import("./web-3uNkegW-.js"),[],import.meta.url).then(n=>new n.HapticsWeb)}),NL=["projectile","missile","melee","tower-crash","ground-crash","mutual-crash","timeout"],Ur=["stationary","preEvading","moving","guarding","rushing"],S_=1/60,b_=3e5,DL=3,UL=2,FL=200,OL=1e4,BL=.05,zL=28.8,kL=48;function HL(n,e){const t=new URLSearchParams(n);if(t.get("sim")!=="1")return null;const i=(l,c,u,h)=>{const d=t.get(l);if(d===null||d==="")return c;const f=Number(d);return!Number.isInteger(f)||f<u||f>h?`${l}=${d} は ${u}〜${h} の整数で指定してください`:f},s=i("rank",0,0,e),r=i("seed",1,0,4294967295),a=i("battles",10,1,OL),o=[s,r,a].find(l=>typeof l=="string");return o!==void 0?{ok:!1,error:o}:{ok:!0,params:{rank:s,seed:r,battles:a}}}const Qc=n=>n!==null&&n>=FL;function GL(n){return Qc(n.evadeElapsedMs)||Qc(n.jumpElapsedMs)||Qc(n.dashElapsedMs)?"preEvading":n.guarding?"guarding":n.rushing?"rushing":n.speed<UL?"stationary":"moving"}function VL(n,e){return!e&&n<=DL}function WL(n){if(n.result!=="win"&&n.result!=="lose")return!1;const e=n.result==="win"?"player":"rival";return n.finishCause==="projectile"?n.shotsFired[e]>0&&n.shotsFired[e]<=n.volley[e]:n.finishCause==="missile"?n.missilesFired[e]>0&&n.missilesFired[e]<=n.volley[e]:!1}function XL(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function $L(n,e){const t=Math.hypot(e.x,e.y,e.z);if(t===0)return Math.hypot(n.x,n.y,n.z);const i=e.x/t,s=e.y/t,r=e.z/t,a=n.x*i+n.y*s+n.z*r;return Math.hypot(n.x-a*i,n.y-a*s,n.z-a*r)}function qL(n,e,t){if(n==="timeout")return"timeout";const i=n==="win"?"rival":n==="lose"?"player":t;return(i&&e[i])??"timeout"}function YL(n,e,t){const i=Math.max(e/2,e+Math.max(0,t));return i>0?n/i:1/0}function KL(n,e){return n&&e>BL}function ZL(n){return n>=zL&&n<=kL}function JL(n,e,t){ZL(e)&&(n.opportunities+=1,t&&(n.choseShoot+=1))}function jL(n,e){if(n!=="draw")return!1;const t=i=>i==="projectile"||i==="missile";return t(e.player)&&t(e.rival)}const ti=()=>({player:0,rival:0}),Im=()=>Object.fromEntries(Ur.map(n=>[n,{fired:0,hit:0}])),Pm=()=>Object.fromEntries(Ur.map(n=>[n,{bursts:0,kills:0}])),Nm=n=>Object.fromEntries(Ur.map(e=>[e,{...n[e]}])),Dm=n=>Object.fromEntries(Ur.map(e=>[e,{...n[e]}]));class QL{constructor(){ne(this,"shotsFired",ti());ne(this,"projectileHits",ti());ne(this,"nearMisses",ti());ne(this,"missilesFired",ti());ne(this,"missilesHit",ti());ne(this,"missilesLost",ti());ne(this,"meleeSwings",ti());ne(this,"meleeHits",ti());ne(this,"evadeActions",ti());ne(this,"shotsByTargetState",{player:Im(),rival:Im()});ne(this,"burstsByTargetState",{player:Pm(),rival:Pm()});ne(this,"tumbles",ti());ne(this,"bursts",[]);ne(this,"lastEvadeAt",{});ne(this,"causes",{});ne(this,"firstDestroyed",null);ne(this,"leadErr",{n:0,sum:0,rushingN:0,rushingSum:0});ne(this,"latSpeed",{melee:{n:0,sum:0},shooting:{n:0,sum:0}});ne(this,"firstShooter",null);ne(this,"firstShotRec",{by:null,distW:null,flightSec:null,targetWeaving:null});ne(this,"rivalBandShoot",{opportunities:0,choseShoot:0});ne(this,"fireControlEngagedFlag",!1);ne(this,"lampsUsed",ti())}lampUsed(e){this.lampsUsed[e]+=1}get hasFirstShot(){return this.firstShotRec.by!==null}firstShotKinematics(e){this.firstShotRec.by===null&&(this.firstShotRec={by:e.by,distW:e.distW,flightSec:YL(e.distW,e.projectileSpeed,e.targetClosingSpeed),targetWeaving:KL(e.targetRushing,e.targetTiltAngle)})}rivalDecision(e,t){JL(this.rivalBandShoot,e,t)}fireControlEngage(){this.fireControlEngagedFlag=!0}shot(e,t){this.shotsFired[e]+=1,this.shotsByTargetState[e][t].fired+=1,this.firstShooter===null&&(this.firstShooter=e)}shotKinematics(e){if(e.lockVel){const i=XL(e.lockVel,e.targetVel);this.leadErr.n+=1,this.leadErr.sum+=i,e.state==="rushing"&&(this.leadErr.rushingN+=1,this.leadErr.rushingSum+=i)}const t=this.latSpeed[e.targetWeapon];t.n+=1,t.sum+=$L(e.targetVel,e.shotVel)}projectileEnd(e,t,i,s){i?(this.projectileHits[e]+=1,t&&(this.shotsByTargetState[e][t].hit+=1)):VL(s,i)&&(this.nearMisses[e]+=1)}burstStart(e,t){return this.bursts.push({shooter:e,state:t,killed:!1}),this.burstsByTargetState[e][t].bursts+=1,this.bursts.length-1}burstKill(e,t){const i=this.bursts[t];!i||i.shooter!==e||i.killed||(i.killed=!0,this.burstsByTargetState[e][i.state].kills+=1)}tumble(e){this.tumbles[e]+=1}missileFired(e){this.missilesFired[e]+=1,this.firstShooter===null&&(this.firstShooter=e)}missileEnd(e,t){t?this.missilesHit[e]+=1:this.missilesLost[e]+=1}meleeSwing(e){this.meleeSwings[e]+=1}meleeHit(e){this.meleeHits[e]+=1}evade(e,t){this.evadeActions[e]+=1,this.lastEvadeAt[e]=t}msSinceEvade(e,t){const i=this.lastEvadeAt[e];return i===void 0?null:t-i}destroyed(e,t){this.causes[e]||(this.causes[e]=t,this.firstDestroyed===null&&(this.firstDestroyed=e))}finish(e){const t=s=>({...s}),i={rank:e.rank,seed:e.seed,result:e.result,durationSec:e.durationSec,finishCause:qL(e.result,this.causes,this.firstDestroyed),playerWeapon:e.playerWeapon,rivalWeapon:e.rivalWeapon,rivalName:e.rivalName,volley:t(e.volley),shotsFired:t(this.shotsFired),projectileHits:t(this.projectileHits),nearMisses:t(this.nearMisses),missilesFired:t(this.missilesFired),missilesHit:t(this.missilesHit),missilesLost:t(this.missilesLost),meleeSwings:t(this.meleeSwings),meleeHits:t(this.meleeHits),evadeActions:t(this.evadeActions),shotsByTargetState:{player:Nm(this.shotsByTargetState.player),rival:Nm(this.shotsByTargetState.rival)},burstsByTargetState:{player:Dm(this.burstsByTargetState.player),rival:Dm(this.burstsByTargetState.rival)},tumbles:t(this.tumbles),leadErr:{...this.leadErr},latSpeed:{melee:{...this.latSpeed.melee},shooting:{...this.latSpeed.shooting}},missedBursts:this.bursts.filter(s=>!s.killed).length,firstShooter:this.firstShooter,firstShot:{...this.firstShotRec},rivalWeaponKind:Ye[e.rivalWeapon].kind,rivalBandShoot:{...this.rivalBandShoot},doubleKill:jL(e.result,this.causes),fireControlEngaged:this.fireControlEngagedFlag,lampsUsed:t(this.lampsUsed),lampsLeft:e.lampsLeft?t(e.lampsLeft):{player:Math.max(0,eh-this.lampsUsed.player),rival:Math.max(0,eh-this.lampsUsed.rival)}};return{...i,oneBurstKill:WL(i)}}}const e2=(n,e)=>({fired:n,hit:e,rate:n>0?e/n:null}),Wo=(n,e)=>({n,sum:e,mean:n>0?e/n:null}),t2=(n,e)=>({bursts:n,kills:e,rate:n>0?e/n:null});function n2(n){if(n.length===0)return null;const e=[...n].sort((i,s)=>i-s),t=Math.floor(e.length/2);return e.length%2===1?e[t]:(e[t-1]+e[t])/2}function i2(n,e){if(n.length===0)return null;const t=[...n].sort((s,r)=>s-r),i=Math.min(t.length,Math.max(1,Math.ceil(e/100*t.length)));return t[i-1]}function s2(n,e){const t=e.length;if(t===0)return null;const i=g=>e.filter(m=>m.result===g).length,s=g=>e.reduce((m,p)=>m+g(p),0),r=Object.fromEntries(NL.map(g=>[g,0]));for(const g of e)r[g.finishCause]+=1;const a=g=>Object.fromEntries(Ur.map(m=>{const p=s(E=>g(E).reduce((M,R)=>M+R[m].fired,0)),v=s(E=>g(E).reduce((M,R)=>M+R[m].hit,0));return[m,e2(p,v)]})),o=g=>Object.fromEntries(Ur.map(m=>{const p=s(E=>g(E).reduce((M,R)=>M+R[m].bursts,0)),v=s(E=>g(E).reduce((M,R)=>M+R[m].kills,0));return[m,t2(p,v)]})),l=e.filter(g=>g.result!=="timeout").map(g=>g.durationSec),c=i("win"),u=(g,m)=>e.filter(p=>p.firstShot.by===g).map(p=>m(p.firstShot)).filter(p=>p!==null),h=g=>{const m=e.filter(p=>p.rivalWeaponKind===g);return{player:m.filter(p=>p.firstShooter==="player").length,rival:m.filter(p=>p.firstShooter==="rival").length,none:m.filter(p=>p.firstShooter===null).length}},d=s(g=>g.rivalBandShoot.opportunities),f=s(g=>g.rivalBandShoot.choseShoot),_=(g,m)=>({player:s(p=>g(p).player)/m,rival:s(p=>g(p).rival)/m});return{rank:n,battles:t,wins:c,losses:i("lose"),draws:i("draw"),timeouts:i("timeout"),winRate:c/t,avgDurationSec:s(g=>g.durationSec)/t,finishCauses:r,avgShotsFired:{player:s(g=>g.shotsFired.player)/t,rival:s(g=>g.shotsFired.rival)/t},avgNearMisses:{player:s(g=>g.nearMisses.player)/t,rival:s(g=>g.nearMisses.rival)/t},hitRateByTargetState:{player:a(g=>[g.shotsByTargetState.player]),rival:a(g=>[g.shotsByTargetState.rival]),all:a(g=>[g.shotsByTargetState.player,g.shotsByTargetState.rival])},oneBurstKills:e.filter(g=>g.oneBurstKill).length,medianDurationSecDecided:n2(l),p90DurationSecDecided:i2(l,90),burstKillRateByTargetState:{player:o(g=>[g.burstsByTargetState.player]),rival:o(g=>[g.burstsByTargetState.rival]),all:o(g=>[g.burstsByTargetState.player,g.burstsByTargetState.rival])},avgTumbles:{player:s(g=>g.tumbles.player)/t,rival:s(g=>g.tumbles.rival)/t},leadErr:{all:Wo(s(g=>g.leadErr.n),s(g=>g.leadErr.sum)),rushing:Wo(s(g=>g.leadErr.rushingN),s(g=>g.leadErr.rushingSum))},latSpeed:{melee:Wo(s(g=>g.latSpeed.melee.n),s(g=>g.latSpeed.melee.sum)),shooting:Wo(s(g=>g.latSpeed.shooting.n),s(g=>g.latSpeed.shooting.sum))},missedBursts:s(g=>g.missedBursts),avgMissedBursts:s(g=>g.missedBursts)/t,firstShooter:{player:e.filter(g=>g.firstShooter==="player").length,rival:e.filter(g=>g.firstShooter==="rival").length,none:e.filter(g=>g.firstShooter===null).length},firstShotDistW:{player:u("player",g=>g.distW),rival:u("rival",g=>g.distW)},firstShotFlightSec:{player:u("player",g=>g.flightSec),rival:u("rival",g=>g.flightSec)},firstShotTargetWeaving:{player:e.filter(g=>g.firstShot.by==="player"&&g.firstShot.targetWeaving===!0).length,rival:e.filter(g=>g.firstShot.by==="rival"&&g.firstShot.targetWeaving===!0).length},firstShooterByRivalKind:{ranged:h("ranged"),melee:h("melee")},rivalBandShoot:{opportunities:d,choseShoot:f,rate:d>0?f/d:null},doubleKills:e.filter(g=>g.doubleKill).length,fireControlEngagedBattles:e.filter(g=>g.fireControlEngaged).length,lampsUsed:_(g=>g.lampsUsed,1),avgLampsUsed:_(g=>g.lampsUsed,t),lampsLeft:_(g=>g.lampsLeft,1),avgLampsLeft:_(g=>g.lampsLeft,t)}}function r2(n){return[...new Set(n.map(t=>t.rank))].sort((t,i)=>t-i).map(t=>s2(t,n.filter(i=>i.rank===t)))}class a2{constructor(){ne(this,"group",new dt);ne(this,"weaponTip",new Tt);ne(this,"fallen",!1)}get isFallen(){return this.fallen}setExpression(){}setFlash(){}setBank(){}setLean(){}setThruster(){}triggerSwing(){}setFallen(e){this.fallen=e}setCelebrate(){}setLocomotion(){}update(){}}class o2 extends O0{add(...e){return this}remove(...e){return this}}function E_(){return{shadowMap:{enabled:!1,type:fa},setPixelRatio(){},setSize(){},render(){}}}const l2=.35,c2=2;function u2(n,e){return e||n<=0}function h2(n){return n.inFlight&&n.targetAlive&&u2(n.targetLamps,n.targetAttacking)}function T_(){return{active:!1,used:0}}function d2(n,e,t,i=c2){const s=e&&t.some(h2);return n.active?s?n:{active:!1,used:n.used}:s&&n.used<i?{active:!0,used:n.used+1}:n}function f2(n){return n.realNow<n.hitstopUntil||n.realNow<n.gambitStopUntil?0:n.realNow<n.koSlowUntil?n.koSlowRate:n.decisiveSlow?l2:1}const p2=900,m2=100,g2=600;function _2(n){return n.slowing||n.realNow<n.stoppedUntil||n.realNow-n.lastStopAt<g2?null:n.realNow+m2}function x2(n){return n>=1&&n<=20?String.fromCharCode(9312+n-1):`${n}.`}function v2(n,e){return`${x2(e)} ${Yl(n)}`}function M2(n,e,t,i){const s=(o,l,c)=>c<l?(l+c)/2:Math.max(l,Math.min(c,o)),r=s((n.x+1)/2*e,i.x,e-i.x),a=s((1-n.y)/2*t,i.y,t-i.y);return{x:r,y:a,visible:n.z<1}}function y2(n,e,t){return Math.max(0,Math.min(1,(n-e)/Math.max(1,t-e)))}function S2(n){const e=Math.max(0,Math.min(1,n));return{width:.03+.12*e*e,opacity:.18+.72*e}}function b2(n,e,t,i,s){const r=Ye[n];return r.kind!=="ranged"?null:n==="missile"?{x:t.x,y:t.y,z:t.z}:kg(e,t,Gg(i,s),r.projectileSpeed)}const oh=HL(location.search,Fs.length-1),bn=oh!==null;let Um=0;function A_(n){if(bn)return;const e=performance.now();if(!(e<Um)){Um=e+300;try{PL.impact({style:n?Sl.Heavy:Sl.Medium}).catch(()=>{})}catch{}}}const Ed="pocket-partner-save-v1",E2=["totalExp","level","training","trainingPool","energy","lastEnergyAt"],w_=10;function il(n){const e=jh(null);return{config:e,coins:100,bond:0,noLevelMigrated:!0,owned:[],wins:0,streak:0,bestStreak:0,lastVisit:n,lastReview:null,battleHistory:[],gambits:Zu(),gambitOff:[],rangeBand:Ug(e.weapon)}}function T2(){const n=Date.now(),e=localStorage.getItem(Ed);if(!e)return{save:il(n),welcomeText:null};try{const t=JSON.parse(e),i={...il(n),...t,config:jh(t.config)};for(const o of E2)delete i[o];let s=t;t.noLevelMigrated!==!0&&(s=Xw(t,i.config.weapon),i.noLevelMigrated=!0),i.lastReview=lA(t.lastReview),i.battleHistory=Array.isArray(t.battleHistory)?t.battleHistory.slice(-w_):[],i.gambits=xA(s.gambits),i.gambitOff=pR(t.gambitOff,i.gambits),i.rangeBand=Fg(s.rangeBand,i.config.weapon);const r=ZT(n-i.lastVisit);let a=null;return r.coins>0&&(i.coins+=r.coins,a=`おかえり！ 留守の ${r.minutes} 分のあいだ、${i.config.name} は待機していた。
コイン +${r.coins}${r.capped?"（上限8時間分まで）":""}`),i.lastVisit=n,{save:i,welcomeText:a}}catch{return{save:il(n),welcomeText:null}}}const{save:Q,welcomeText:Fm}=bn?{save:il(Date.now()),welcomeText:null}:T2();function Zs(){bn||(Q.lastVisit=Date.now(),localStorage.setItem(Ed,JSON.stringify(Q)))}function Me(n){const e=document.getElementById(n);if(!e)throw new Error(`要素 #${n} がありません`);return e}const A2=()=>Tg(Q.config.personality),Sa=()=>ua(Q.wins),qs=()=>KT(Q.bond);function R_(n){Me("speech").textContent=ro(Q.config.personality,n,qs(),Math.random())}const C_=Me("preview"),ao=bn?E_():new cg({canvas:C_,antialias:!0});ao.setPixelRatio(Math.min(window.devicePixelRatio,2));ao.setSize(340,360,!1);ao.shadowMap.enabled=!0;ao.shadowMap.type=Eh;const{scene:gr}=s_(856608);gr.add(PR());const Td=new Rn(38,340/360,.1,60);Td.position.set(0,2,4.9);Td.lookAt(0,1.2,0);let qn=null;function Ql(){qn&&gr.remove(qn.group);const n=new rh;n.applyConfig(Q.config),n.group.position.y=.02,gr.add(n.group),qn=n,n.onFail=()=>{if(qn!==n)return;gr.remove(n.group);const e=new i_(Q.config);e.group.position.y=.02,gr.add(e.group),e.setExpression(qs()>=2?"smile":"normal"),qn=e},n.setExpression(qs()>=2?"smile":"normal")}bn||Ql();function w2(){qn!=null&&qn.applyConfig?qn.applyConfig(Q.config):Ql()}let Ga=!1,Ad=0,lh=0,ch=.5;C_.addEventListener("pointerdown",n=>{Ga=!0,Ad=0,lh=n.clientX});window.addEventListener("pointermove",n=>{if(!Ga)return;const e=n.clientX-lh;lh=n.clientX,Ad+=Math.abs(e),ch+=e*.012});window.addEventListener("pointerup",()=>{Ga&&Ad<6&&R_("home"),Ga=!1});let bl="home";function R2(n,e){const t=Ye[e],i=(r,a)=>`<span><small>${r}</small><b>${a}</b></span>`,s=Math.round((n.aim+t.aim)*100);return i("機動",`×${(n.move*t.move).toFixed(2)}`)+i("反応",`${Math.round(n.dodge*100)}%`)+i("命中",`${s>=0?"+":""}${s}%`)}function oo(){const n=A2(),e=Sa();Me("st-level").innerHTML=`<span>${Vs(Q.config.name)}</span>`,Me("st-coins").innerHTML=`🪙 <b>${Q.coins}</b>`,Me("st-bond").textContent=`💗 絆 ${Q.bond}`,Me("st-rank").innerHTML=`🏅 <b>${e.rank.name}</b> <small>${e.next?`次まで${e.winsToNext}勝`:"MAX"}</small>`;const t=R2(n,Q.config.weapon)+`<span>武器 <em>${Ye[Q.config.weapon].label}</em></span><span>通算 <em>${Q.wins}</em>勝 / 連勝 <em>${Q.streak}</em>（最高 ${Q.bestStreak}）</span>`;Me("stats-view").innerHTML=t,Me("grow-stats").innerHTML=t,Me("personality-desc").innerHTML=`性格 <b>${oi[Q.config.personality].label}</b> ― ${oi[Q.config.personality].description}`,Me("weapon-profile").textContent=Ye[Q.config.weapon].profile,yh()}const C2=[{selectId:"in-ear",value:"rabbit",partId:"ear:rabbit"},{selectId:"in-ear",value:"headgear",partId:"ear:headgear"},{selectId:"in-back",value:"jet",partId:"back:jet"},{selectId:"in-back",value:"ribbon",partId:"back:ribbon"},{selectId:"in-weapon",value:"hammer",partId:"weapon:hammer"},{selectId:"in-weapon",value:"dagger",partId:"weapon:dagger"}];function uh(){for(const n of C2){const e=Me(n.selectId);for(const t of Array.from(e.options))t.value===n.value&&(t.disabled=!Q.owned.includes(n.partId))}}function L2(){const n=Me("in-personality");for(const s of Ml){const r=document.createElement("option");r.value=s,r.textContent=oi[s].label,n.appendChild(r)}const e=(s,r)=>{Me(s).value=r};e("in-name",Q.config.name),e("in-personality",Q.config.personality),e("in-hair-style",Q.config.hairStyle),e("in-hair-color",Q.config.hairColor),e("in-eye-color",Q.config.eyeColor),e("in-outfit-color",Q.config.outfitColor),e("in-outfit-pattern",Q.config.outfitPattern),e("in-ear",Q.config.ear),e("in-weapon",Q.config.weapon),e("in-back",Q.config.back),uh();const t=(s,r)=>{const a=o=>{r(o.target.value),Zs(),oo(),uh(),w2()};Me(s).addEventListener("input",a),Me(s).addEventListener("change",a)};t("in-name",s=>{Q.config.name=s||"ルミ"}),t("in-personality",s=>{Q.config.personality=s}),t("in-hair-style",s=>{Q.config.hairStyle=s}),t("in-hair-color",s=>{Q.config.hairColor=s}),t("in-eye-color",s=>{Q.config.eyeColor=s}),t("in-outfit-color",s=>{Q.config.outfitColor=s}),t("in-outfit-pattern",s=>{Q.config.outfitPattern=s}),t("in-ear",s=>{Q.config.ear=s}),t("in-weapon",s=>{Q.config.weapon=s}),t("in-back",s=>{Q.config.back=s});const i={"in-hair-color":["#e5639a","#5aa7e5","#57b96a","#e5a83c","#9a6ff0","#e56363","#3cb8a6","#666f7a"],"in-eye-color":["#4455cc","#2e8b57","#b3543f","#7a3ea8","#c9930a","#3c2b33"],"in-outfit-color":["#7a6ff0","#e5639a","#3cb8a6","#e5a83c","#5aa7e5","#e56363","#57b96a"]};for(const s of Array.from(document.querySelectorAll(".swatches"))){const r=s.dataset.for??"";for(const a of i[r]??[]){const o=document.createElement("button");o.style.background=a,o.title=a,o.addEventListener("click",()=>{const l=Me(r);l.value=a,l.dispatchEvent(new Event("input"))}),s.appendChild(o)}}Me("btn-reset").addEventListener("click",()=>{confirm("セーブを消して、はじめからやり直しますか？")&&(localStorage.removeItem(Ed),location.reload())})}const I2={"ear:rabbit":"ロングセンサー","ear:headgear":"バイザーバンド","back:ribbon":"ケーブルユニット","back:jet":"スラスター"},P2=n=>I2[n.id]??n.label;for(const n of Array.from(document.querySelectorAll(".tab")))n.addEventListener("click",()=>{for(const e of Array.from(document.querySelectorAll(".tab")))e.classList.remove("active");n.classList.add("active"),bl=n.dataset.tab??"home",rc(!1),Ks();for(const e of["home","battle"])Me(`tab-${e}`).classList.toggle("hidden",e!==bl)});Me("btn-pet").addEventListener("click",()=>{Q.bond+=3,Me("talk-line").textContent=`${ro(Q.config.personality,"pet",qs(),Math.random())}（絆 +3）`,Zs(),oo(),Ql()});Me("btn-talk").addEventListener("click",()=>{Q.bond+=2,Me("talk-line").textContent=`${ro(Q.config.personality,"home",qs(),Math.random())}（絆 +2）`,Zs(),oo(),Ql()});const ec=Qh;function sl(n,e){return pT(n.landTier,n.landAt,e)}const N2=600;let un=null,Re=null,wd=null;const L_=n=>n.destroyed?0:1,Ht=n=>n.isPlayer?"player":"rival";function fr(n,e,t){n.dashUntil=e+t,n.dashStartAt=e,n.dashFromRush=!1}const ba=1,D2=2.4,hh=Math.round((ba-.62)*ec),I_=n=>n.range+26+hh,ks=ba/2,P_=ju,U2=3,Rd=1.6,zi=1.5*1.4*Rd,dh=1.6*1.5*Rd,Xo=1.4*Rd,Om=2.6,F2=35,an=1.35,N_=850,O2=2,$o=.35,B2=6,Bm=.6,z2=28,k2=new I,H2=.12,G2=.0025,zm=600,Cd=3.4*zi,Ea=n=>Mn.clamp(n*2.1,3.2,6.4)*dh,as=n=>Ye[n.cfg.weapon].move*n.perf.move,V2=2.5,D_=3,W2=10;let Ve=null,gt=!1,_t=0,Ld=!1,Er=null,Tr=null,Et=0,tc=0,km=0,nc=0;const eu=900,X2=.3;let Ta=T_(),fh=-1/0,El=0;const Tl=1200;let Gi=!1,U_=0,Kn=0,lo=0;const $2=150,ph=Me("arena"),Wr=bn?E_():new cg({canvas:ph,antialias:!0});Wr.setPixelRatio(Math.min(window.devicePixelRatio,2));Wr.setSize(640,360,!1);Wr.shadowMap.enabled=!0;Wr.shadowMap.type=Eh;const Ue=bn?new o2:s_(659228,Dn+4).scene,F_=NR();Ue.add(F_);const mh=new Oh(659228,60,300);Ue.fog=mh;const O_=bn?new dt:DR(Dn);Ue.add(O_);const q2=O_.children.filter(n=>n.name==="crystal"),Ct=new Rn(44,640/360,.1,900),B_=new I(105,90,140);let Aa=0;const sn=B_.clone(),Hn=new I(0,1.1,0);Ct.position.copy(sn);Ct.lookAt(Hn);let Va="immersive",Pn=Qg(0);const tn={meYaw:0,mePitch:0,foeYaw:0,foePitch:0};let rl=0,qo=hi.fovBase,ha=0,_r="",xr=null,Hm=0,Gm=0,gh=0;const sa=new I;function ic(n){Pn=vR(Pn,n,Et)}function z_(){if(!Ve)return;const[n,e]=Ve,t=Ma(yi(n.pos),yi(e.pos)),i=Ma(yi(e.pos),yi(n.pos));tn.meYaw=t.yaw,tn.mePitch=t.pitch,tn.foeYaw=i.yaw,tn.foePitch=i.pitch,rl=ys(n,e),ha=0}const Fr=Me("fx-layer"),wa=Me("vs-hud"),_h=Me("ko-hud"),Y2=1400,K2=900;let xh=0,Ns=null;function k_(n,e){return n.isPlayer?`ルール${e}`:"相手のルール"}function Vm(n,e,t,i,s){if(bn||Et<xh)return!1;xh=Et+K2,Ns==null||Ns.remove();const r=document.createElement("div");r.className=`react-callout ${n.isPlayer?"me":"foe"}${s?" gambit":""}`;const a=document.createElement("div");a.className="rc-trigger",a.textContent=s?`⚙ ${k_(n,s.ruleNo)}：${Vl(s.rule)}`:`⚔ ${e.cfg.name}：${t?Hl[t]:""}`;const o=document.createElement("div");o.className="rc-answer",o.textContent=s?`→ ${n.cfg.name}：${ld(s.rule)}`:`→ ${n.cfg.name}：${i}`;const l=document.createElement("span");if(l.className="rc-tag",l.textContent=s?"戦術":oi[n.cfg.personality].label,o.appendChild(l),r.append(a,o),document.body.classList.contains("battle-full")){const c=Me("battle-hp").getBoundingClientRect().bottom-Fr.getBoundingClientRect().top;r.style.top=`${Math.max(8,c+8)}px`}return Fr.appendChild(r),Ns=r,window.setTimeout(()=>{r.remove(),Ns===r&&(Ns=null)},Y2),!0}const Hs=Me("gambit-live"),Z2=1200,J2=100,j2=64,Q2=880;let Wa=[],Id={},Al=0;function eI(n,e){Hs.innerHTML="",Wa=[],Id={},Al=0,n.forEach((t,i)=>{const s=document.createElement("div");s.className="gl-row";const r=Object.assign(document.createElement("span"),{className:"gl-no",textContent:String(e[t.id]??i+1)}),a=Object.assign(document.createElement("span"),{className:"gl-text",textContent:`${Vl(t,!0)} → ${ld(t)}`}),o=Object.assign(document.createElement("span"),{className:"gl-cd"});s.title=cd(t),s.append(r,a,o),Hs.appendChild(s),Wa.push({rule:t,row:s,cd:o,state:"",cdText:"",flashAt:-1})}),Hs.classList.toggle("hidden",n.length===0)}function H_(){Hs.classList.add("hidden"),Hs.innerHTML="",Wa=[]}function tI(n){Id[n]=Et,Al=0}function nI(n,e){if(Wa.length===0||Et<Al)return;Al=Et+J2;const t=Me("battle-hp").getBoundingClientRect().bottom,i=`${Math.round(t+8+(window.innerWidth>=Q2?0:j2))}px`;Hs.style.top!==i&&(Hs.style.top=i);for(const s of Wa){const r=Id[s.rule.id],a=r!==void 0&&Et-r<Z2?r:-1,o=n.gambitLastFired[s.rule.id],l=o===void 0?0:ka(s.rule)-(e-o),c=a>=0?"fired":l>0?"cd":"",u=l>0?`${(Math.ceil(l/100)/10).toFixed(1)}s`:"",h=c==="fired"&&s.state==="fired"&&a!==s.flashAt;(c!==s.state||h)&&(s.row.className="gl-row",h&&s.row.offsetWidth,c&&s.row.classList.add(c),s.state=c),s.flashAt=a,u!==s.cdText&&(s.cd.textContent=u,s.cdText=u)}}let _s=[],xs=[],Xa=[],$a=[],qa=[],Or=[];const iI=new $h(.075),G_=new Xt(.12,8,6),Ds=ed(3461207);function Lt(n,e,t,i,s,r,a=!1,o=Math.random){for(let l=0;l<t;l++){const c=new re(a?G_:iI,new ft({color:e,transparent:!0,opacity:.95}));c.position.copy(n);const u=o()*Math.PI*2,h=o(),d=i*(.35+o()*.75),f=new I(Math.cos(u)*d*Math.sqrt(1-h*h),h*d*(a?.5:1),Math.sin(u)*d*Math.sqrt(1-h*h));Ue.add(c),Or.push({mesh:c,vel:f,born:_t,life:s*(.7+o()*.6),gravity:r})}}function Wm(n,e,t,i,s,r){if(Math.hypot(e,t)<1e-6)return;const o=Math.atan2(t,e);for(let l=0;l<i;l++){const c=new re(G_,new ft({color:15261394,transparent:!0,opacity:.95}));c.position.set(n.x+(Ds()-.5)*.4,n.y,n.z+(Ds()-.5)*.4);const u=o+(Ds()-.5)*.9,h=s*(.5+Ds()*.7),d=new I(Math.cos(u)*h,.3+Ds()*.7,Math.sin(u)*h);Ue.add(c),Or.push({mesh:c,vel:d,born:_t,life:r*(.7+Ds()*.6),gravity:-.5})}}let Ya=[],Ka=[],wl=[];const sI=10,rI=14,aI=2600,vh=new Xt(1,16,12),oI=new to(.85,1,48),lI=new Bt(.22,.12,.3),Xm=new Xt(.24,12,10);function al(n,e,t,i,s){n.scale.setScalar(t),Ue.add(n),Ya.push({mesh:n,born:_t,life:e,from:t,to:i,opacity:s})}function cI(n){n.brokenUp=!0,n.doll.group.visible=!1,n.flameRig.visible=!1,n.boostGlow.visible=!1,n.guardMesh.visible=!1,n.teamRing.visible=!1;for(const c of n.lampOrbs)c.visible=!1;Br(n);const e=n.pos.clone();e.y+=1.2;const t={transparent:!0,blending:bi,depthWrite:!1},i=new re(vh,new ft({color:16774358,opacity:1,...t}));i.position.copy(e),al(i,380,.4,3.2,1);const s=new re(vh,new ft({color:16742954,opacity:.85,...t}));s.position.copy(e),al(s,700,.8,4.6,.85);const r=new re(oI,new ft({color:16769712,opacity:.9,side:vn,...t}));r.position.copy(e),r.lookAt(sn),al(r,650,.5,9,.9);const a=new Ae(n.cfg.outfitColor);for(let c=0;c<sI;c++){const u=c%4===3?new Ae(10134445):a.clone().multiplyScalar(.55+Math.random()*.6),h=new re(lI,new ft({color:u,transparent:!0,opacity:1}));h.position.copy(e),h.scale.set(.6+Math.random()*1.2,.6+Math.random()*1,.6+Math.random()*1.2);const d=Math.random()*Math.PI*2,f=4+Math.random()*6,_=new I(Math.cos(d)*f+n.vx*.3,2+Math.random()*6+n.vy*.3,Math.sin(d)*f+n.vz*.3),g=new I((Math.random()-.5)*18,(Math.random()-.5)*18,(Math.random()-.5)*18);Ue.add(h),Ka.push({mesh:h,vel:_,spin:g,born:_t,life:aI*(.8+Math.random()*.4)})}Lt(e,16765562,22,7,650,6),Lt(e,5918792,10,2.5,1100,-1.2,!0);const o=new re(Xm,new ft({color:16747066})),l=new re(Xm,new ft({color:16756832,opacity:.5,...t}));l.scale.setScalar(2.2),o.add(l),o.position.copy(e),Ue.add(o),wl.push({mesh:o,f:n,nextSparkAt:_t,landed:!1}),Kn=Math.max(Kn,.32),lo=Et,Sd(!0)}function uI(n,e){Ya=Ya.filter(t=>{const i=(n-t.born)/t.life;if(i>=1)return Ue.remove(t.mesh),t.mesh.material.dispose(),!1;const s=1-(1-i)*(1-i);return t.mesh.scale.setScalar(t.from+(t.to-t.from)*s),t.mesh.material.opacity=t.opacity*(1-i),!0}),Ka=Ka.filter(t=>{const i=n-t.born;return i>=t.life?(Ue.remove(t.mesh),t.mesh.material.dispose(),!1):(t.mesh.position.y<=.06||(t.vel.y-=rI*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<=.06&&(t.mesh.position.y=.06)),t.mesh.material.opacity=Math.min(1,(t.life-i)/500),!0)});for(const t of wl){if(t.mesh.position.set(t.f.pos.x,t.f.pos.y+.3,t.f.pos.z),!t.landed&&t.f.altitude<=0){t.landed=!0;const s=t.mesh.position.clone();Lt(s,16751164,14,3.2,520,6),Lt(s,5918792,8,1.6,1200,-.8,!0)}n>=t.nextSparkAt&&(t.nextSparkAt=n+(t.landed?220:45),Lt(t.mesh.position,16752704,t.landed?1:2,.8,420,-1.5),t.landed||Lt(t.mesh.position,4867136,1,.4,700,-1,!0));const i=.85+Math.sin(n*.05)*.15;t.mesh.scale.setScalar((t.landed?.75:1)*i)}}const os=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z),ys=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.altitude-e.altitude,n.pos.z-e.pos.z),hI=(n,e)=>ys(n,e)*ec,Rl=(n,e,t)=>VT(os(n,e)*ec,t,n.altitude,e.altitude);function Gs(n,e){const t=new I(e.pos.x-n.pos.x,0,e.pos.z-n.pos.z);return t.lengthSq()<1e-4?new I(1,0,0):t.normalize()}function Rt(n,e){var s;if(bn)return;const t=document.createElement("li");t.innerHTML=n,e&&(t.className=e);const i=Me("battle-log");for(i.prepend(t);i.children.length>40;)(s=i.lastChild)==null||s.remove()}function sc(){if(!bn){if(!Ve){Me("battle-hp").innerHTML="";return}Me("battle-hp").innerHTML=Ve.map(n=>`<div>${n.isPlayer?"あなた":"ライバル"}: ${Vs(n.cfg.name)}（${oi[n.cfg.personality].label}） <b class="${n.destroyed?"down":"alive"}">${n.destroyed?"撃破":"健在"}</b> <span class="lamps" aria-label="灯 残り${n.lamp.lamps}">灯 ${"●".repeat(n.lamp.lamps)}${"○".repeat(ql-n.lamp.lamps)}</span></div>`).join("")}}function vr(n,e,t){const i=Math.max(.7,t*.3),s=new re(new Bt(.55,1.6,i),new ft({color:16777215,transparent:!0,opacity:.32}));s.position.copy(n.pos).addScaledVector(e,-i*.45),s.position.y+=1.15,s.rotation.y=Math.atan2(e.x,e.z),Ue.add(s),$a.push({mesh:s,until:_t+230,fadeMs:230})}function Za(n,e){n.destroyed||(n.destroyed=!0,Re==null||Re.destroyed(Ht(n),e),n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),Sd(!0),A_(!0),Et>=km&&(tc=Et+90,km=Et+450),Kn=Math.max(Kn,.32),lo=Et,sc())}function vs(n,e){return n.brokenUp||e<n.tumbleUntil}function Pd(n,e,t,i){if(!gt||e.destroyed)return!1;const s=e.pos.clone();s.y=e.altitude+an;const r=Gs(n,e),a=2.8*O2;if(e.vx+=r.x*a,e.vz+=r.z*a,e.vy=Math.max(e.vy,2.4),Lt(s,6285567,12,2.6,480,6),Lt(s,16757575,8,1.7,380,5),un){const o=e.lastDecision;un.hits.push({tMs:Math.round(_t),attacker:Ht(n),missedReaction:!!o&&o.trigger!==null&&!o.reacted&&_t-o.atMs<=N2})}return t(`${e.cfg.name} に命中 → <span class="dmg">撃破</span>`),Za(e,i),!0}function V_(n,e){n.nextActAt=Math.max(n.nextActAt,e)+Mp(n.cfg.weapon)+Lp(n.cfg.weapon,n.volley),n.attackReadyAt=n.nextActAt,n.lampBusyUntil=e+Mp(n.cfg.weapon)+Lp(n.cfg.weapon,n.volley)}const dI=new Xt(.2,12,10),$m=1.25,W_=1.75,fI=.0016;function Nd(n,e){return Zw(n.pendingAttack!==null,n.lampBusyUntil,e)}function pI(n,e){n.destroyed||!jw(n.lamp,Nd(n,e),e)||(sc(),Lt(new I(n.pos.x,n.altitude+W_,n.pos.z),16771496,5,1,380,-.4))}function X_(n,e,t,i,s){var u,h;const r=_t;if(!Jw(n.lamp,Nd(n,r),r))return!1;const a=Qw({center:Ys(n),shotFrom:t,shotVel:i,vel:{x:n.vx,z:n.vz},altitude:n.altitude,bodyR:ks}),o=new I(n.pos.x,n.altitude+an,n.pos.z),l=Math.hypot(a.x-n.pos.x,a.z-n.pos.z);n.pos.x=a.x,n.pos.z=a.z,[n.vx,n.vz]=Hg(n.vx,n.vz,a.dirX,a.dirZ,Yw);const c=Ys(n);for(const d of _s)d.target===n&&(d.tgtPrev=c);return Re==null||Re.lampUsed(Ht(n)),Lt(o,16771496,10,2.2,420,2),vr(n,new I(a.dirX,0,a.dirZ),l/.3),(h=(u=n.doll).triggerEvade)==null||h.call(u,a.dirX,a.dirZ,r),v_(),Rt(`🏮 ${n.cfg.name} は灯を払って ${e.cfg.name} の${s}をかわした（灯 残り${n.lamp.lamps}）`,"lamp"),sc(),!0}function $_(n,e,t){n.doll.triggerSwing(t);const i=Gs(n,e),s=n.pos.clone().addScaledVector(i,.72);s.y+=1.35;const r=new re(new Vt(.82,.05,6,16,Math.PI*.95),new ft({color:10482175,transparent:!0,opacity:.95}));r.position.copy(s),r.rotation.y=n.facing,r.rotation.z=-.7,Ue.add(r),Xa.push({mesh:r,until:t+210,fadeMs:210})}function Mh(n,e,t,i,s,r=null){var d;const a=Ye[n.cfg.weapon];V_(n,t),((d=n.engage)==null?void 0:d.kind)==="shoot"&&(n.engage=null);const o=s?"空中から":"",l=a.kind==="melee"?`${o}${a.label}の一撃`:`${o}${a.label}の射撃`,c=e.guarding&&!vs(e,t),u=f=>Rt(`${n.cfg.name} の${l} → ${f} ${i}`),h=Re&&a.kind==="ranged"?Re.burstStart(Ht(n),gx(e,t)):void 0;n.cfg.weapon==="missile"?vI(n,e,i,h):a.kind==="ranged"?(q_(n,e,0,c,i,s,r,h),n.burst=n.volley>1?{foe:e,next:1,nextAt:t+a.volleyIntervalMs,guard:c,reasonHtml:i,airborne:s,lockVel:r,simBurst:h}:null):(pL(),$_(n,e,t),Re==null||Re.meleeSwing(Ht(n)),Pd(n,e,u,"melee")&&(Re==null||Re.meleeHit(Ht(n)))),e.guarding=!1,e.evading=!1}const mI=new Bt(.06,.06,Om).translate(0,0,-Om/2),gI=new Xt(.1,10,8),_I=new nn(.07,.1,.55,8).rotateX(Math.PI/2),Ys=n=>({x:n.pos.x,y:n.altitude+an,z:n.pos.z});function q_(n,e,t,i,s,r,a,o){var R,A;const l=Ye[n.cfg.weapon];x_(),n.isPlayer&&ic("playerFire"),(A=(R=n.doll).notifyFire)==null||A.call(R,n.volley>1?.6:1);const c=new I;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(c):c.set(n.pos.x,n.altitude+an,n.pos.z);const u=Ys(e),h=Gg(a,{x:e.vx,y:e.vy,z:e.vz}),d=kg(c,u,h,l.projectileSpeed),f=l.aim+n.perf.aim-LA(t,n.skill),_=sw(c,d,l.projectileSpeed,tw(f),Math.random),g=n.isPlayer?10482175:16761466,m=new re(gI,new ft({color:g}));m.position.copy(c),Ue.add(m);const p=new re(mI,new ft({color:g,transparent:!0,opacity:.85,blending:bi,depthWrite:!1}));p.position.copy(c),p.lookAt(c.x+_.x,c.y+_.y,c.z+_.z),Ue.add(p);const v=n.volley>1?`（${t+1}/${n.volley}発目）`:"",E=`${r?"空中から":""}${l.label}の射撃${v}`,M=Re?gx(e,_t):void 0;Re&&M&&(_x(n,e,_t),Re.shot(Ht(n),M),Re.shotKinematics({lockVel:a,targetVel:{x:e.vx,y:e.vy,z:e.vz},shotVel:_,state:M,targetWeapon:Ye[e.cfg.weapon].kind==="melee"?"melee":"shooting"})),_s.push({mesh:m,trail:p,vel:_,traveled:0,owner:n,target:e,tgtPrev:u,guard:i,nearest:1/0,resolved:!1,label:E,reasonHtml:s,simState:M,simBurst:o})}function xI(n,e){const t=n.burst;if(!t)return;if(!gt||n.destroyed||vs(n,e)){n.burst=null;return}const i=Ye[n.cfg.weapon].volleyIntervalMs;for(;n.burst&&e>=t.nextAt;)q_(n,t.foe,t.next,t.guard,t.reasonHtml,t.airborne,t.lockVel,t.simBurst),t.next+=1,t.nextAt+=i,t.next>=n.volley&&(n.burst=null)}function vI(n,e,t,i){var a,o;x_(),(o=(a=n.doll).notifyFire)==null||o.call(a,1.3);const s=new I;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(s):s.set(n.pos.x,n.altitude+an,n.pos.z);const r={x:e.pos.x,y:e.altitude+an,z:e.pos.z};_x(n,e,_t);for(const l of zA(n.volley)){const c=new re(_I,new ft({color:n.isPlayer?14678271:16769216}));c.position.copy(s),Ue.add(c),Re==null||Re.missileFired(Ht(n)),xs.push({mesh:c,state:kA({x:s.x,y:s.y,z:s.z},r,l.yaw,l.pitch),owner:n,target:e,nextSmokeAt:_t,lostLogged:!1,reasonHtml:t,simBurst:i})}Rt(`🚀 ${n.cfg.name} はミサイル${n.volley}発を一斉発射！ ${t}`),ic(n.isPlayer?"playerFire":"foeSalvo")}function MI(n){al(new re(vh,new ft({color:16757575,transparent:!0,opacity:.9,blending:bi,depthWrite:!1})),260,.3,1.8,.9),Lt(n,16757575,8,3.2,360,6),Lt(n,10133158,4,1.2,600,-.8,!0)}function yI(n,e){xs=xs.filter(t=>{const i=t.target,s={x:i.pos.x,y:i.altitude+an,z:i.pos.z},r=t.state.pos;t.state=VA(t.state,s,e);const a=t.state.pos;!t.state.locked&&!t.lostLogged&&(t.lostLogged=!0,gt&&!i.destroyed&&Rt(`${i.cfg.name} はミサイルを振り切った`));let o=Pp(r,a,s,t.state.ageMs);if(o==="hit"&&gt&&!i.destroyed&&X_(i,t.owner,r,t.state.vel,"ミサイル")&&(o=Pp(r,a,Ys(i),t.state.ageMs)),o){const l=new I(a.x,Math.max(.2,a.y),a.z);return Ue.remove(t.mesh),t.mesh.material.dispose(),MI(l),o==="hit"?Pd(t.owner,i,u=>Rt(`${t.owner.cfg.name} のミサイル → ${u} ${t.reasonHtml}`),"missile")&&(Re==null||Re.missileEnd(Ht(t.owner),!0),t.simBurst!==void 0&&(Re==null||Re.burstKill(Ht(t.owner),t.simBurst))):(Re==null||Re.missileEnd(Ht(t.owner),!1),o==="tower"&&gt&&Rt(`${t.owner.cfg.name} のミサイルは塔に当たって爆発した`)),!1}return t.mesh.position.set(a.x,a.y,a.z),t.mesh.lookAt(a.x+t.state.vel.x,a.y+t.state.vel.y,a.z+t.state.vel.z),n>=t.nextSmokeAt&&(t.nextSmokeAt=n+F2,Lt(new I(a.x,a.y,a.z),12106948,1,.25,650,-.6,!0)),!0})}function da(){Math.random()<.55&&v_()}function SI(n,e,t){const i=Ye[e.cfg.weapon].kind,s=xs.some(a=>a.owner===e&&a.target===n&&a.state.locked),r=e.pendingAttack!==null&&e.windupUntil>t||s;return{hpRatio:L_(e),weaponKind:i,windingUp:r,windupKind:r?i:null,dashingToward:e.dashUntil>t&&e.rushUntil<=t&&e.vel.dot(Gs(e,n))>1,airborne:za(e.altitude),guarding:e.guarding,tumbling:vs(e,t)}}function bI(n,e,t){var z;const i=Ye[n.cfg.weapon],s=t>=n.nextActAt&&n.pendingAttack===null;n.nextActAt=t+X1(n.cfg.weapon);const r=hI(n,e),a=SI(n,e,t),o=L_(n),l=gA(n.gambits,{snap:a,distance:ys(n,e),selfPos:{x:n.pos.x,z:n.pos.z},foePos:{x:e.pos.x,z:e.pos.z},selfAlt:n.altitude+an,foeAlt:e.altitude+an},n.gambitLastFired,t),c=l?n.gambitNo[l.rule.id]??n.gambits.indexOf(l.rule)+1:0;n.fireIntent=!l||l.action==="shoot",l&&(n.gambitLastFired[l.rule.id]=t,n.isPlayer&&tI(l.rule.id),rP(n,l.rule,c));const u=l?Ha(l.rule):null;n.engage&&t>=n.engage.until&&(n.engage=null),l&&n.engage&&n.engage.kind!=="shoot"&&(n.engage=null),l&&l.action==="shoot"&&u!==null&&(n.engage={kind:"shoot",range:u,until:t+Hc});const h=((z=n.engage)==null?void 0:z.kind)==="shoot"?n.engage.range:null,d=rA({distance:r,selfHpRatio:o,weapon:n.cfg.weapon,personality:n.cfg.personality,foe:a,rangeBand:n.rangeBand,engageRange:h,skillScale:n.skill},Math.random(),Math.random(),l?{gambit:l}:void 0),f=r/ec,_=RA(d,{weapon:n.cfg.weapon,distWorld:f,band:n.fireBand,engageRange:h}),g=t<n.rushUntil;n.rushUntil=0;const m=EA(n.cfg.weapon,{inEnvelope:bA(n.cfg.weapon,f,n.fireBand,h),losClear:Xs(n.pos.x,n.altitude+an,n.pos.z,e.pos.x,e.altitude+an,e.pos.z,P_)===null,cooldownReady:s}),p=AA(_.decision,{weapon:n.cfg.weapon,fireReady:m,nowMs:t,counterUntil:n.counterUntil});n.counterUntil=p.counterUntil;const v=p.decision;Re&&!n.isPlayer&&i.kind==="ranged"&&Re.rivalDecision(f,v.action==="shoot"),(v.action==="evade"||p.moveAlong==="evade")&&(Re==null||Re.evade(Ht(n),t));const{action:E,reason:M}=v;E!=="guard"&&(n.guarding=!1),(E==="guard"||v.gambitLabel!==void 0&&E!=="evade"&&E!=="shoot")&&(n.evadeWin=null),n.lastDecision={trigger:v.trigger,reacted:v.reacted,atMs:t},un==null||un.decisions.push({tMs:Math.round(t),actor:Ht(n),trigger:v.trigger,reacted:v.reacted,action:E,...v.reasonParts.reaction?{reactionLine:v.reasonParts.reaction}:{},...v.gambitLabel?{gambitLabel:v.gambitLabel}:{}});const R=`<span class="reason">― ${M}</span>`,A=Gs(n,e),x=l&&(E==="strafe"||E==="evade")?l.rule.side:void 0;x&&(n.strafeDir=x==="right"?1:-1,n.manFlipAt=t+_d(Math.random()));const b=()=>new I(-A.z,0,A.x).multiplyScalar(n.strafeDir),S=v.gambitLabel??null,y=!S&&v.reacted?v.trigger:null;S&&l?Vm(n,e,null,S,{rule:l.rule,ruleNo:c}):y&&Vm(n,e,y,v.reasonParts.reaction??"");const C=B=>S?Rt(`<span class="trig">⚙ ${k_(n,c)}「${Vs(S)}」発動 →</span> ${B}`,"gambit"):y?Rt(`<span class="trig">${e.cfg.name}：${Hl[y]} →</span> ${B}`,"reaction"):Rt(B),N=os(n,e);E!=="guard"&&E!=="shoot"&&(n.retreatUntil=0);const F=as(n),P=Xg(n.cfg.weapon,n.rangeBand,h);if(n.manHold=P.hold,E==="approach"&&_.rush)n.rushUntil=n.nextActAt+150,n.dashUntil=n.rushUntil,n.dashFromRush=!0,n.dashStop=ca(n.cfg.weapon,n.rangeBand,h,N),n.manHold=n.dashStop,n.vel.copy(A).multiplyScalar(Yu()*F),g||(vr(n,A,Yu()*F),da(),C(`${n.cfg.name} はブーストで一気に詰める ${R}`));else if(E==="approach"){const B=Ea(N)*F;n.vel.copy(A).multiplyScalar(B),fr(n,t,260),n.dashStop=u??ca(n.cfg.weapon,n.rangeBand,h,N),n.manHold=n.dashStop,vr(n,A,B),da(),C(`${n.cfg.name} はダッシュで近づいた ${R}`)}else if(E==="strafe"){!x&&Math.random()<.3&&(n.strafeDir=n.strafeDir*-1);const B=u===null?.8:Mn.clamp((N-u)*1.6,-3.1,3.1);n.vel.copy(b().multiplyScalar(3.1*Xo*F).addScaledVector(A,B*Xo*F)),fr(n,t,200),n.dashStop=u??ca(n.cfg.weapon,n.rangeBand,h),u!==null&&(n.manHold=u),da(),C(`${n.cfg.name} は横に回り込んだ ${R}`)}else if(E==="jump"){if(n.jumpUntil=t+N_,n.vel.addScaledVector(A,(i.kind==="melee"?3.1:1.1)*dh*F),n.jumpAttackPending=!0,fr(n,t,200),n.dashStop=ca(n.cfg.weapon,n.rangeBand,h),n.altitude<.3){const B=n.pos.clone();B.y=.12,Lt(B,15261394,6,1.2,380,-.6,!0)}C(`${n.cfg.name} は高く跳んだ！ ${R}`)}else if(E==="retreat")n.manHold=u??P.far,u!==null&&N>=u?n.vel.copy(b().multiplyScalar(.9*zi*F)):(n.vel.copy(A).multiplyScalar(-3.4*zi*F).addScaledVector(b(),.9*zi*F),u!==null&&(n.retreatTo=u,n.retreatUntil=t+zm)),C(`${n.cfg.name} は後方へステップした ${R}`);else if(E==="cover"){const B=u??XT,k=qT(n.pos,e.pos,B);k?(n.engage={kind:"cover",range:B,until:t+Hc,point:k},Ym(n,k,t,0),C(`${n.cfg.name} は壁陰に隠れた ${R}`)):(n.vel.copy(A).multiplyScalar(-3.4*zi*F).addScaledVector(b(),.9*zi*F),C(`${n.cfg.name} は隠れる壁が無く、後方へステップした ${R}`))}else if(E==="corner"){const B=Wl(n.rangeBand,n.cfg.weapon),k=u??(B.min+B.max)/2;n.engage={kind:"corner",range:k,until:t+Hc},Ym(n,Eg(e.pos,k),t,k),C(`${n.cfg.name} は${e.cfg.name}を壁際に追い込む ${R}`)}else if(E==="evade")qm(n,A,t,x),Math.random()<.5&&(n.vy=Math.max(n.vy,1.9)),n.evading=!0,C(`${n.cfg.name} は横っ跳びで射線を外す ${R}`);else if(E==="guard")n.guarding=!0,C(`${n.cfg.name} は防御態勢 ${R}`);else{const B=h!==null?Xl(n.cfg.weapon,h):null,k=B!==null?so(n.cfg.weapon,n.fireBand,h):null;if(B!==null&&(n.manHold=B),i.kind==="melee"&&!Rl(n,e,I_(i))){n.retreatUntil=0;const ee=Ea(N)*F;n.vel.copy(A).multiplyScalar(ee).addScaledVector(b(),.7*dh*F),fr(n,t,260),n.dashStop=B!==null?Math.min(B,Nr("melee")):Nr("melee"),vr(n,A,ee),C(`${n.cfg.name} は間合いを詰めた ${R}`)}else if(i.kind==="ranged"&&B!==null&&k&&f>k.max){n.retreatUntil=0;const ee=Ea(N)*F;n.vel.copy(A).multiplyScalar(ee),fr(n,t,260),n.dashStop=B,vr(n,A,ee),da(),C(`${n.cfg.name} は間合い${B.toFixed(1)}mまで詰める ${R}`)}else if(i.kind==="ranged"&&B!==null&&k&&f<k.min)n.vel.copy(A).multiplyScalar(-3.4*zi*F),n.retreatTo=B,n.retreatUntil=t+zm,C(`${n.cfg.name} は間合い${B.toFixed(1)}mまで下がる ${R}`);else{if(p.moveAlong==="evade"?qm(n,A,t,void 0):p.moveAlong==="strafe"?n.vel.copy(b().multiplyScalar(3.1*Xo*F).addScaledVector(A,.8*Xo*F)):p.moveAlong==="retreat"&&(n.vel.copy(A).multiplyScalar(-3.4*zi*F).addScaledVector(b(),.9*zi*F),n.manHold=P.far),y||S||p.override){const ee=p.moveAlong==="retreat"?"下がりながら狙いを定めた":p.moveAlong?"動きながら狙いを定めた":"狙いを定めた";C(`${n.cfg.name} は${i.kind==="melee"?"踏み込んで構えた":ee} ${R}`)}Z_(n,e,t,R,za(n.altitude))}}}function EI(n,e,t){if(Ye[n.cfg.weapon].kind!=="ranged"||e.destroyed)return!1;const i=t<n.rushUntil&&!n.manEngaged;if(!i)return!1;const s=ys(n,e),r=e.pos.x-n.pos.x,a=e.altitude-n.altitude,o=e.pos.z-n.pos.z,l=s>1e-6?((n.vx-e.vx)*r+(n.vy-e.vy)*a+(n.vz-e.vz)*o)/s:0,c=Fw(Uw(n.rangeBand.max),l,Ku(n.cfg.weapon));if(s>c||!Ow({weapon:n.cfg.weapon,approaching:i,intent:n.fireIntent,windingUp:n.pendingAttack!==null,tumbling:vs(n,t),cooldownReady:t>=n.attackReadyAt,distWorld:s,lockRange:c,losClear:Xs(n.pos.x,n.altitude+an,n.pos.z,e.pos.x,e.altitude+an,e.pos.z,P_)===null}))return!1;const h='<span class="reason">― 射程に入る瞬間に合わせて溜める</span>';return Rt(`${n.cfg.name} は詰めながら狙いを定めた ${h}`),Z_(n,e,t,h,za(n.altitude)),Re==null||Re.fireControlEngage(),!0}function qm(n,e,t,i){const s=Lw(t,Math.random(),Math.random(),i);n.evadeWin=s;const r=as(n),a=new I(-e.z,0,e.x).multiplyScalar(s.side);n.vel.copy(a).multiplyScalar(qg(r,Os(n.altitude))),[n.vx,n.vz]=Hg(n.vx,n.vz,a.x,a.z,md*r),n.strafeDir=s.side===1?-1:1,n.manFlipAt=s.untilMs+_d(Math.random())}function Ym(n,e,t,i){const s=new I(e.x-n.pos.x,0,e.z-n.pos.z),r=s.length();if(r<1e-6)return;s.divideScalar(r);const a=as(n);if(r>V2){const o=Ea(r)*a;n.vel.copy(s).multiplyScalar(o),fr(n,t,260),n.dashStop=i,vr(n,s,o),da()}else n.vel.copy(s).multiplyScalar(Math.min(Cd*a,r*D_))}function TI(n,e,t,i){const s=n.engage;if(!s||s.kind==="shoot")return;const r=s.kind==="cover"&&s.point?s.point:Eg(e.pos,s.range),a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=(t<n.dashUntil?Ea(l):Cd)*as(n),u=Math.min(c,l*D_),h=l>1e-6?a/l*u:0,d=l>1e-6?o/l*u:0,f=Math.min(1,i*W2);n.vel.x+=(h-n.vel.x)*f,n.vel.z+=(d-n.vel.z)*f}const AI=new Xt(.1,12,10),wI=new Xt(.6,14,10),RI=new _i(.12,1,12,1,!0).rotateX(Math.PI).translate(0,-.5,0),CI=new to(.45,.7,40),Y_=450;function LI(n,e=1,t=Y_){const i=new re(CI,new ft({color:15261394,transparent:!0,opacity:.7,side:vn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n.pos.x,.05,n.pos.z),i.scale.setScalar(e),Ue.add(i),qa.push({mesh:i,until:_t+t,fadeMs:t,size:e})}const II={0:{count:7,speed:1.3,ring:1,ringMs:Y_},1:{count:12,speed:1.9,ring:1.6,ringMs:520},2:{count:20,speed:2.8,ring:2.4,ringMs:650}},PI=.09,NI=.25,DI=5,UI=80,FI=.82,OI=3,BI=50;function Km(n,e,t){const i=nd(e);i===0||n.destroyed||sl(n,t).tier>i||(n.landTier=i,n.landAt=t,!Re&&(gL(i),i===2&&(Kn=Math.max(Kn,PI),lo=Et)))}function K_(n,e){const t=II[nd(e)],i=n.pos.clone();i.y=.12,Lt(i,15261394,t.count,t.speed,420,-.6,!0,Ds),LI(n,t.ring,t.ringMs)}function zI(n,e){if(Re||n.altitude>NI||e<n.groundDustAt)return;const t=Math.hypot(n.vx,n.vz);if(t<OI)return;const i=Os(n.altitude),s=n.vel.x*i,r=n.vel.z*i,a=Math.hypot(s,r),o=n.pos.clone();if(o.y=.1,(a>.5?(n.vx*s+n.vz*r)/(t*a):-1)<FI){let c=n.vx,u=n.vz;if(a>.5){const h=s/a,d=r/a,f=n.vx*h+n.vz*d,_=n.vx-f*h,g=n.vz-f*d;Math.hypot(_,g)>=.3*t&&(c=_,u=g)}Wm(o,c,u,3,2.2+t*.08,520),n.groundDustAt=e+BI;return}t<DI||(Wm(o,-n.vx,-n.vz,1,.9,380),n.groundDustAt=e+UI)}function Z_(n,e,t,i,s){n.pendingAttack={target:e,reasonHtml:i,airborne:s,start:t,lockVel:{x:e.vx,y:e.vy,z:e.vz}},n.windupUntil=t+Ku(n.cfg.weapon),fL(Ku(n.cfg.weapon)),!n.isPlayer&&Ye[n.cfg.weapon].kind==="ranged"&&ic("foeWindup"),n.chargeMesh||(n.chargeMesh=new re(AI,new ft({color:n.isPlayer?3531007:16751164,transparent:!0,opacity:0,blending:bi,depthWrite:!1})),Ue.add(n.chargeMesh)),J_(n,t)}function Br(n){n.pendingAttack=null,n.chargeMesh&&(Ue.remove(n.chargeMesh),n.chargeMesh.material.dispose(),n.chargeMesh=null)}function J_(n,e){const t=n.pendingAttack;if(!t||!n.chargeMesh)return;const i=Mn.clamp((e-t.start)/Math.max(1,n.windupUntil-t.start),0,1);n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(n.chargeMesh.position):n.chargeMesh.position.set(n.pos.x,n.pos.y+1.3,n.pos.z),n.chargeMesh.scale.setScalar(.6+i*2.4),n.chargeMesh.material.opacity=.25+i*.7}function kI(n,e){const t=n.pendingAttack;if(Br(n),!t||!gt||n.destroyed)return;const i=t.target,s=Ye[n.cfg.weapon];if(s.kind==="melee"&&!Rl(n,i,I_(s))){M_(),$_(n,i,e),Re==null||Re.meleeSwing(Ht(n)),V_(n,e),Rt(`${n.cfg.name} の${s.label}は空を切った ${t.reasonHtml}`);return}Mh(n,i,e,t.reasonHtml,t.airborne,t.lockVel)}function HI(n){if(bn){gt=!1,wd=n;return}const e=n==="win",t=n==="draw";gt=!1;const i=Me("btn-battle");if(!Ve){i.disabled=!1,i.textContent="もう一度バトル";return}const[s,r]=Ve,a=e?s:r,o=e?r:s;Ld=!0,Er=a,Tr=o,gh=Math.atan2(a.pos.x-o.pos.x,a.pos.z-o.pos.z)+.9,ic("ko"),Br(s),Br(r),H_(),nc=Et+eu,_h.classList.add("show"),_L(),A_(!0),a.guarding=!1,a.evading=!1,o.guarding=!1,o.evading=!1,t||(a.doll.setCelebrate(!0),a.doll.setExpression("smile"));for(const d of t?[s,r]:[o])if(GT(d.altitude))Rt(`💥 ${d.cfg.name} は高度 ${d.altitude.toFixed(1)} で空中分解した！`,"impact"),cI(d);else{d.tumbleUntil=0,d.doll.setFallen(!0),d.doll.setExpression("serious");const f=d.pos.clone();f.y+=.9,Lt(f,16757575,8,2.2,450,6)}const l=zw(e,Sa().index);Q.coins+=l.coins;let c="";if(e){const d=Sa();Q.wins+=1,Q.streak+=1,Q.bestStreak=Math.max(Q.bestStreak,Q.streak);const f=Sa();f.index>d.index&&(c+=` 🏅 ランクアップ！ ${f.rank.name} に昇格！`),Q.streak>=3&&(c+=` 🔥 ${Q.streak}連勝中！`);const _=Bw(Q.owned,Math.random());if(_.droppedId){Q.owned.push(_.droppedId);const g=Kg.find(m=>m.id===_.droppedId);c+=` パーツ「${g?P2(g):_.droppedId}」を入手！ エディットで付け替えられる。`}else _.bonusCoins>0&&(Q.coins+=_.bonusCoins,c+=` パーツは全種所持済みだったので、代わりにコイン +${_.bonusCoins}。`)}else Q.streak=0;const u=ro(Q.config.personality,e?"win":"lose",qs(),Math.random()),h=e?`勝利！ ${u} コイン +${l.coins}。${c}`:t?`引き分け… 相打ちで両機とも撃破。コイン +${l.coins}。`:`敗北… ${u} コイン +${l.coins}。装備や戦術を見直して再挑戦しよう。`;if(Rt(e?"🏆 バトル終了: 勝利！":t?"バトル終了: 相打ちで引き分け":"バトル終了: 敗北"),un){un.result=n,un.durationMs=Math.round(_t);const d=Cg(un);Q.lastReview=un,Q.battleHistory=[...Q.battleHistory??[],{rivalName:un.rivalName,result:un.result,at:Date.now(),reactionsHit:d.reactionsHit,reactionsTotal:d.reactionsTotal}].slice(-w_),un=null}Zs(),oo(),uh(),Ud(),window.setTimeout(()=>{_h.classList.remove("show"),Me("battle-result").textContent=h,xL(e),i.disabled=!1,i.textContent="もう一度バトル",Dd()},Va==="immersive"?eu+hi.killcamHoldMs:eu)}const Zm=["#ff5a5a","#3fd0ff","#ffcf3a","#7cff6b","#c77dff","#ff8ad8"],Jm=["plain","stripe","dot","check"];function GI(n){let e=0;for(const t of n)e=e*31+t.charCodeAt(0)>>>0;return{eyeColor:Zm[e%Zm.length],outfitPattern:Jm[(e>>>3)%Jm.length]}}function jm(n,e,t,i){var v,E;const s=e?1:jT(ua(Q.wins).index),r=Tg(n.personality,s),a=bn?new a2:new rh;(v=a.applyConfig)==null||v.call(a,n),a.group.position.copy(t),a.group.rotation.y=i,Ue.add(a.group);const o=new re(new Vt(.95,.035,8,28),new ft({color:5934335,transparent:!0,opacity:.75}));o.visible=!1,Ue.add(o);const l=new re(new to(.62,.8,40),new ft({color:e?3531007:16751164,transparent:!0,opacity:.6,side:vn,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(t.x,.02,t.z),Ue.add(l);const c=new re(wI,new ft({color:e?3531007:16751164,transparent:!0,opacity:0,blending:bi,depthWrite:!1}));c.position.set(t.x,t.y+1.2,t.z),Ue.add(c);const u=new dt,h=new ft({color:e?3531007:16751164,transparent:!0,opacity:.8,blending:bi,depthWrite:!1,side:vn});for(const M of[-.17,.17]){const R=new re(RI,h);R.position.set(M,1.15,-.32),R.rotation.x=.3,u.add(R)}u.visible=!1,Ue.add(u);const d=new ft({color:16771496,transparent:!0,opacity:.95,blending:bi,depthWrite:!1}),f=Array.from({length:ql},()=>{const M=new re(dI,d);return M.visible=!1,Ue.add(M),M});e||(E=a.setTeamTint)==null||E.call(a,16763304);const _=e?{...Q.rangeBand}:Pw(ua(Q.wins).index,n.weapon),g=e?{..._}:Nw(_,n.weapon),m=e?mR(Q.gambits,Q.gambitOff).map(({rule:M,no:R})=>({rule:{...M},no:R})):_A(ua(Q.wins).index).map((M,R)=>({rule:M,no:R+1})),p={cfg:n,perf:r,skill:s,destroyed:!1,isPlayer:e,guarding:!1,evading:!1,nextActAt:_t+(e?400:650),doll:a,guardMesh:o,pos:t.clone(),vel:new I,vx:0,vz:0,altitude:t.y,vy:0,thrust:0,tiltPitch:0,tiltRoll:0,flameRig:u,flameLen:0,facing:i,strafeDir:e?1:-1,jumpAttackPending:!1,jumpUntil:0,dashUntil:0,boostGlow:c,teamRing:l,windupUntil:0,pendingAttack:null,chargeMesh:null,lastDecision:null,gambits:m.map(M=>M.rule),gambitNo:Object.fromEntries(m.map(M=>[M.rule.id,M.no])),gambitLastFired:{},rangeBand:_,fireBand:g,engage:null,dashStop:ca(n.weapon,_),retreatTo:0,retreatUntil:0,counterUntil:0,rushUntil:0,volley:e?Cp(n.weapon):Cp(n.weapon,ua(Q.wins).index),burst:null,tumbleUntil:0,tumbleSpin:0,brokenUp:!1,manEngaged:!1,manFlipAt:0,rushTiltIn:!1,manHold:Xg(n.weapon,_).hold,manBaseAlt:null,manAltOffset:0,manAltAt:0,evadeWin:null,dashStartAt:0,dashFromRush:!1,fireIntent:!0,attackReadyAt:0,lamp:Kw(_t),lampBusyUntil:0,lampOrbs:f,landTier:0,landAt:0,groundDustAt:0};return a instanceof rh&&(a.onFail=()=>{if(p.doll!==a)return;Ue.remove(a.group);const M=new i_(n);M.group.visible=!p.brokenUp,M.group.position.copy(p.pos),M.group.rotation.y=p.facing,Ue.add(M.group),p.doll=M}),p}function j_(){if(Ve)for(const n of Ve){Ue.remove(n.doll.group),Ue.remove(n.guardMesh),Ue.remove(n.teamRing),Ue.remove(n.boostGlow),n.boostGlow.material.dispose(),Ue.remove(n.flameRig),n.flameRig.children[0].material.dispose();for(const e of n.lampOrbs)Ue.remove(e);n.lampOrbs[0].material.dispose(),Br(n)}for(const n of _s)Ue.remove(n.mesh),Ue.remove(n.trail);for(const n of xs)Ue.remove(n.mesh),n.mesh.material.dispose();xs=[];for(const n of Xa)Ue.remove(n.mesh);for(const n of $a)Ue.remove(n.mesh);for(const n of qa)Ue.remove(n.mesh),n.mesh.material.dispose();for(const n of Or)Ue.remove(n.mesh);for(const n of Ya)Ue.remove(n.mesh),n.mesh.material.dispose();for(const n of Ka)Ue.remove(n.mesh),n.mesh.material.dispose();for(const n of wl)Ue.remove(n.mesh),n.mesh.material.dispose(),n.mesh.children[0].material.dispose();_s=[],Xa=[],$a=[],qa=[],Or=[],Ya=[],Ka=[],wl=[],Ve=null,Ld=!1,Er=null,Tr=null,Fr.innerHTML="",Ns=null,xh=0,H_(),_h.classList.remove("show"),wa.classList.remove("show"),tc=0,nc=0,Kn=0,hP(),Gi=!1}function Q_(){let n=640,e=360;document.body.classList.contains("battle-full")&&(n=ph.clientWidth,e=ph.clientHeight,n<2||e<2)||(Wr.setSize(n,e,!1),Ct.aspect=n/e,Ct.updateProjectionMatrix())}new ResizeObserver(Q_).observe(Me("tab-battle").querySelector(".arena-wrap"));function rc(n){document.body.classList.toggle("battle-full",n),Q_()}Me("btn-battle-exit").addEventListener("click",()=>rc(!1));const ol=Me("btn-cam-mode");function ex(){const n=Va==="immersive";ol.textContent=n?"臨場感":"俯瞰",ol.setAttribute("aria-pressed",String(n)),ol.setAttribute("aria-label",n?"カメラ: 臨場感（タップで俯瞰に切替）":"カメラ: 俯瞰（タップで臨場感に切替）")}ol.addEventListener("click",()=>{y_(),Va=Va==="immersive"?"overview":"immersive",z_(),_r="",xr=null,Ve&&(Aa=(Ve[0].pos.y+Ve[1].pos.y)/2),ex()});ex();let Ja=!1;const Vs=n=>n.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),tx=n=>`${(n/1e3).toFixed(1)}s`;function Dd(){Me("btn-review").classList.toggle("hidden",!Q.lastReview||gt)}function nx(){Me("review-panel").classList.add("hidden")}function ix(n){const e=n.playerName||Q.config.name,t=Ja?n.decisions:n.decisions.filter(s=>s.reacted||s.gambitLabel),i=Me("review-timeline");i.innerHTML=t.length===0?'<li class="empty">反応判断はなかった。「全部見る」で全判断を表示できる。</li>':t.map(s=>{const r=s.actor==="player",a=Vs(r?e:n.rivalName),o=s.trigger?`${Hl[s.trigger]} → `:"",l=s.trigger&&!s.reacted?'<span class="miss">（反応できず）</span>':"",c=s.gambitLabel?`<span class="gambit-tag">⚙ ${Vs(s.gambitLabel)}</span>`:"",u=`<span class="t">${tx(s.tMs)}</span> <span class="who">${a}：</span>${o}<b>${ms[s.action]}</b>${l}${c}`,h=`${r?"me":"foe"}${s.reacted?" reacted":""}${s.gambitLabel?" gambit":""}`;return s.reactionLine?`<li class="${h}"><details><summary>${u}</summary><p class="why">${Vs(s.reactionLine)}</p></details></li>`:`<li class="${h}">${u}</li>`}).join(""),Me("review-filter").textContent=Ja?"反応だけ見る":`全部見る（${n.decisions.length}件）`}function VI(n){const e=Cg(n),t=n.result==="win"?["rv-win","勝利"]:n.result==="draw"?["rv-draw","引き分け（相打ち）"]:["rv-lose","敗北"];Me("review-head").innerHTML=`<b class="${t[0]}">${t[1]}</b> <span>vs ${Vs(n.rivalName)}（${oi[n.rivalPersonality].label}）・${(n.durationMs/1e3).toFixed(0)}秒</span>`,Me("review-summary").textContent=e.summaryText;const i=Me("review-counts");i.innerHTML="";for(const[o,l]of Object.entries(ms)){const c=document.createElement("span");c.textContent=`${l} ${e.actionCounts[o]}`,i.appendChild(c)}const s=document.createElement("span");s.className="react",s.textContent=`反応成功 ${e.reactionsHit}/${e.reactionsTotal}`,i.appendChild(s);const r=Me("review-highlights");r.innerHTML="";const a=cA(n);for(const o of a){const l=document.createElement("li");l.className=`hl-${o.kind}`;const c=document.createElement("span");c.className="t",c.textContent=tx(o.tMs),l.append(c,` ${o.text}`),r.appendChild(l)}a.length===0&&(r.innerHTML='<li class="empty">見どころになる場面はなかった。</li>'),ix(n)}Me("btn-review").addEventListener("click",()=>{const n=Q.lastReview;if(!n||gt)return;rc(!1),Ja=!1,VI(n);const e=Me("review-panel");e.classList.remove("hidden"),e.scrollIntoView({behavior:"smooth",block:"start"})});Me("review-filter").addEventListener("click",()=>{Q.lastReview&&(Ja=!Ja,ix(Q.lastReview))});Me("review-close").addEventListener("click",nx);Dd();function WI(){let n=`g${Date.now().toString(36)}`;for(let e=1;Q.gambits.some(t=>t.id===n);e++)n=`g${Date.now().toString(36)}${e}`;return n}function Ra(){Zs(),Ud()}function XI(n,e){const t=document.createElement("div");t.className=`gambit-num ${n.className}`;const i=document.createElement("input");i.type="number",i.inputMode="decimal",i.min=String(n.min),i.max=String(n.max),i.step=String(n.step);const s=o=>{i.value=o===null?"":String(+o.toFixed(2))};s(n.value),n.placeholder&&(i.placeholder=n.placeholder),i.title=`${n.label}（${n.min}〜${n.max}${n.unit}${n.optional?"、空欄は既定":""}）`,i.setAttribute("aria-label",i.title);const r=()=>{if(n.optional&&i.value==="")return!1;const o=i.valueAsNumber;return Number.isNaN(o)||o<n.min||o>n.max};i.addEventListener("input",()=>i.classList.toggle("out",r())),i.addEventListener("change",()=>{s(e(i.valueAsNumber)),i.classList.remove("out")});const a=document.createElement("span");if(a.className="gambit-unit",a.textContent=n.unit,n.prefix){const o=document.createElement("span");o.className="gambit-prefix",o.textContent=n.prefix,t.append(o)}return t.append(i,a),t}function Xi(n,e,t,i){const s=document.createElement("button");return s.type="button",s.className=t,s.textContent=n,s.setAttribute("aria-label",e),s.addEventListener("click",i),s}const dn=(n,e)=>Object.assign(document.createElement("span"),{className:n,textContent:e});function Ud(){const n=Q.gambits,e=ud(Q.wins);Me("gambit-slots").innerHTML=`<b>${n.length}</b><span>/ 最大 ${e} 枠</span>`,Me("btn-gambit-add").disabled=n.length>=e;const t=Me("gambit-list");if(t.innerHTML="",n.length===0){t.innerHTML='<p class="desc gambit-empty">ルールなし（性格どおりに動く）</p>';return}n.forEach((i,s)=>{const r=!Q.gambitOff.includes(i.id),a=document.createElement("div");a.className=`gcard${r?"":" off"}`;const o=s===0?" rank-1":s<3?" rank-high":"",l=dn(`gambit-no${o}`,String(s+1));l.setAttribute("aria-label",`優先${s+1}`);const c=document.createElement("button");c.type="button",c.className="gcard-body",c.setAttribute("aria-label",`ルール${s+1}を編集：${cd(i)}${r?"":"（OFF）"}`),c.append(dn("gcard-title",Yl(i)),dn("gcard-sub",Jg(i))),c.addEventListener("click",()=>$I(i.id));const u=document.createElement("div");u.className="gcard-ops";const h=Xi("▲","優先度を上げる","gcard-move",()=>{Vp(n,s,s-1)&&Ra()}),d=Xi("▼","優先度を下げる","gcard-move",()=>{Vp(n,s,s+1)&&Ra()});h.disabled=s===0,d.disabled=s===n.length-1,u.append(h,d);const f=Xi("",`ルール${s+1}を${r?"OFF":"ON"}にする`,"gswitch",()=>{Q.gambitOff=gR(Q.gambitOff,i.id,!r),Ra()});f.setAttribute("role","switch"),f.setAttribute("aria-checked",String(r)),f.append(dn("gswitch-knob",""),dn("gswitch-text",r?"ON":"OFF")),a.append(l,c,u,f),t.appendChild(a)})}const ls=Me("gambit-sheet"),sx=Me("gambit-sheet-title"),Nn=Me("gambit-sheet-body"),ll=Me("gambit-sheet-foot");let cs=null,us=null;function rx(){ls.classList.add("open"),ls.inert=!1,ls.setAttribute("aria-hidden","false"),document.body.classList.add("gsheet-lock"),Me("gambit-sheet-close").focus({preventScroll:!0})}function Ks(){ls.classList.remove("open"),ls.inert=!0,ls.setAttribute("aria-hidden","true"),document.body.classList.remove("gsheet-lock"),cs=null,us=null}function $I(n){const e=Q.gambits.find(t=>t.id===n);e&&(cs={id:n,draft:{...e}},Fd(),Nn.scrollTop=0,rx())}function qI(){if(Q.gambits.length>=ud(Q.wins))return;cs=null,us=null,sx.textContent="ルールを追加",Nn.innerHTML="",ll.innerHTML="",Nn.append(Object.assign(document.createElement("p"),{className:"gs-lead",textContent:"どの型から始める？ あとで条件・行動・数値を変えられます。"}));const n=document.createElement("div");n.className="gs-templates";for(const e of fR){const t=document.createElement("button");t.type="button",t.className=`gs-template${e.key==="custom"?" custom":""}`,t.dataset.template=e.key,t.append(dn("gs-template-name",e.title),dn("gs-template-hint",e.hint)),e.key!=="custom"&&t.append(dn("gs-template-rule",Yl(Xp(e,"")))),t.addEventListener("click",()=>{cs={id:null,draft:Xp(e,WI())},Fd(),Nn.scrollTop=0}),n.appendChild(t)}Nn.appendChild(n),Nn.scrollTop=0,rx()}function ax(){!cs||!us||(us.title.textContent=Yl(cs.draft),us.sub.textContent=Jg(cs.draft))}function Yo(n,e,...t){const i=document.createElement("section");i.className="gs-section";const s=document.createElement("h4");return s.append(dn("gs-step",n),e),i.append(s,...t),i}function Qm(n,e,t,i,s,r){const a=document.createElement("div");a.className="gs-choices",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label",n);for(const o of e){a.append(dn("gs-group",o.title));const l=document.createElement("div");l.className="gs-grid";for(const c of o.items){const u=document.createElement("button");u.type="button",u.className=`gs-choice${c===t?" on":""}`,u.dataset.value=c,u.setAttribute("role","radio"),u.setAttribute("aria-checked",String(c===t)),u.append(dn("gs-choice-name",i(c))),s&&u.append(dn("gs-choice-hint",s(c))),u.addEventListener("click",()=>{c!==t&&r(c)}),l.appendChild(u)}a.appendChild(l)}return a}function tu(n,e){var _;const t=document.createElement("div");t.className="gs-stepper";const i=document.createElement("div");i.className="gs-stepper-head",i.append(dn("gs-stepper-label",n.label));const s=document.createElement("div");s.className="gs-stepper-row";const r=document.createElement("output");r.className="gs-stepper-val";const a=document.createElement("input");a.type="range",a.className="gs-slider",a.min=String(n.min),a.max=String(n.max),a.step=String(n.step),a.setAttribute("aria-label",`${n.label}（${n.min}〜${n.max}${n.unit}）`);let o=n.value;const l=g=>{o=e(g),f(),ax()},c=n.optional?Xi("既定に戻す",`${n.label}を既定に戻す`,"gs-reset",()=>l(null)):null;c&&i.append(c);const u=((_=n.optional)==null?void 0:_.seed)??n.min,h=Xi("−",`${n.label}を減らす`,"gs-step-btn",()=>l(o===null?u:Wp(o,-1,n))),d=Xi("＋",`${n.label}を増やす`,"gs-step-btn",()=>l(o===null?u:Wp(o,1,n)));function f(){var g;r.innerHTML="",o===null?r.append(Object.assign(document.createElement("b"),{textContent:((g=n.optional)==null?void 0:g.text)??""})):r.append(Object.assign(document.createElement("b"),{textContent:String(+o.toFixed(2))}),dn("gs-stepper-unit",`${n.unit}${n.suffix??""}`)),a.value=String(o??u),t.classList.toggle("is-default",o===null),h.disabled=o!==null&&o<=n.min,d.disabled=o!==null&&o>=n.max,c&&(c.disabled=o===null)}return a.addEventListener("input",()=>l(Zg(a.valueAsNumber,n))),s.append(h,r,d),t.append(i,s,a),f(),t}function Fd(){const n=cs;if(!n)return;const e=n.draft,t=n.id===null?-1:Q.gambits.findIndex(c=>c.id===n.id),i=Nn.scrollTop;sx.textContent=t<0?"ルールを追加":`ルール${t+1}を編集`,Nn.innerHTML="";const s=()=>Fd(),r=document.createElement("div");r.className="gs-preview",us={title:dn("gcard-title",""),sub:dn("gcard-sub","")},r.append(us.title,us.sub),Nn.append(r),ax(),Nn.append(Yo("1","こんなとき（条件）",Qm("条件",cR,e.cond,dR,c=>hR[c],c=>{eR(e,c),s()})));const a=Gl[e.cond];a&&Nn.append(Yo("2","しきい値",tu({...a,label:od[e.cond],value:yl(e),suffix:lR(e.cond)},c=>(c!==null&&nR(e,c),yl(e))))),Nn.append(Yo(a?"3":"2","こうする（行動）",Qm("行動",uR,e.action,c=>ms[c],null,c=>{tR(e,c),s()})));const o=[];if(vd(e.action)){const c=document.createElement("div");c.className="gs-stepper";const u=document.createElement("div");u.className="gs-stepper-head",u.append(dn("gs-stepper-label","向き"));const h=document.createElement("div");h.className="gs-seg",h.setAttribute("role","radiogroup"),h.setAttribute("aria-label","向き");for(const[d,f]of[["left","← 左へ"],["right","右へ →"]]){const _=(e.side??"right")===d,g=Xi(f,`向き：${d==="left"?"左":"右"}`,`gs-seg-btn${_?" on":""}`,()=>{e.side=d,s()});g.setAttribute("role","radio"),g.setAttribute("aria-checked",String(_)),h.appendChild(g)}c.append(u,h),o.push(c)}const l=io[e.action];l&&o.push(tu({...l,label:`${ms[e.action]}の${l.label}`,value:Ha(e),optional:{text:"既定の動き",seed:aR(e.action)??l.min}},c=>(sR(e,c),Ha(e)))),o.push(tu({label:"再発動まで（クールダウン）",...rR,unit:"秒",value:ka(e)/1e3},c=>(c!==null&&iR(e,c),ka(e)/1e3))),Nn.append(Yo(a?"4":"3","細かい調整",...o)),Nn.scrollTop=i,ll.innerHTML="",t>=0&&ll.append(Xi("削除","このルールを削除","gs-delete",()=>{const c=Q.gambits.findIndex(u=>u.id===n.id);c>=0&&Q.gambits.splice(c,1),Q.gambitOff=Q.gambitOff.filter(u=>u!==n.id),Ks(),Ra()})),ll.append(Xi(t<0?"この内容で追加":"決定",t<0?"ルールを追加":"変更を決定","gs-commit",()=>{if(t<0)Q.gambits.length<ud(Q.wins)&&Q.gambits.push(e);else{const c=Q.gambits.findIndex(u=>u.id===n.id);c>=0&&(Q.gambits[c]=e)}Ks(),Ra()}))}Me("gambit-sheet-close").addEventListener("click",Ks);var o0;(o0=ls.querySelector(".gsheet-backdrop"))==null||o0.addEventListener("click",Ks);document.addEventListener("keydown",n=>{n.key==="Escape"&&ls.classList.contains("open")&&Ks()});Me("btn-gambit-add").addEventListener("click",qI);Ks();Ud();function yh(){const n=Wl(Q.rangeBand,Q.config.weapon),e=n.min!==Q.rangeBand.min||n.max!==Q.rangeBand.max;Me("range-band-note").textContent=e?`${Ye[Q.config.weapon].label}では ${n.min.toFixed(1)}〜${n.max.toFixed(1)}m`:""}function YI(){const n={},e=(r,a)=>XI({min:Bs.min,max:Bs.max,step:Bs.step,value:Q.rangeBand[r],unit:"m",label:`基本間合いの${a}`,className:"range-band-num",prefix:a},o=>{Number.isNaN(o)||(Q.rangeBand=Fg({...Q.rangeBand,[r]:o},Q.config.weapon,r)),Zs();const l=r==="min"?"max":"min",c=n[l];return c&&(c.value=String(+Q.rangeBand[l].toFixed(2)),c.classList.remove("out")),yh(),Q.rangeBand[r]}),t=e("min","下限"),i=e("max","上限");n.min=t.querySelector("input")??void 0,n.max=i.querySelector("input")??void 0;const s=Object.assign(document.createElement("span"),{className:"range-band-sep",textContent:"〜"});Me("range-band-inputs").append(t,s,i),yh()}YI();const ox=Me("btn-mute"),lx=()=>{ox.textContent=__()?"🔇":"🔊"};lx();ox.addEventListener("click",()=>{g_(),hL(!__()),lx(),y_()});function cx(){j_(),_t=0,Sh=-1/0;const{spec:n}=kw(Math.random()),e=jh({name:n.name,personality:n.personality,weapon:n.weapon,hairStyle:n.hairStyle,hairColor:n.hairColor,outfitColor:n.outfitColor,ear:n.ear,back:n.back,...GI(n.name)});Aa=0;const t=new I(-55,0,va.z),i=new I(va.x,0,-0),s=jm(Q.config,!0,t,Math.atan2(i.x-t.x,i.z-t.z)),r=jm(e,!1,i,Math.atan2(t.x-i.x,t.z-i.z));return Ve=[s,r],un={version:1,playerName:s.cfg.name,rivalName:r.cfg.name,rivalPersonality:r.cfg.personality,playerPersonality:s.cfg.personality,result:"lose",durationMs:0,decisions:[],hits:[]},Gi=!0,s.nextActAt=Tl+400,r.nextActAt=Tl+400,gt=!0,{me:s,rival:r}}Me("btn-battle").addEventListener("click",()=>{g_(),rc(!0);const{me:n,rival:e}=cx(),t=Sa();nx(),wa.innerHTML="";for(const[i,s]of[["vs-name me",n.cfg.name],["vs-sep","― 対峙 ―"],["vs-name foe",e.cfg.name]]){const r=document.createElement(i==="vs-sep"?"em":"span");i!=="vs-sep"&&(r.className=i),r.textContent=s,wa.appendChild(r)}wa.classList.add("show"),sn.copy(dx(0)),Hn.set(0,1.05,0),Pn=Qg(Et),z_(),_r="",xr=null,Me("battle-log").innerHTML="",Me("battle-result").textContent="",Me("battle-meta").textContent=`あなたのランク: ${t.rank.name}（通算 ${Q.wins} 勝 / 現在 ${Q.streak} 連勝）`,Me("rival-info").textContent=`ライバル: ${e.cfg.name}（性格: ${oi[e.cfg.personality].label} / 武器: ${Ye[e.cfg.weapon].label}） ― ${Q.config.name}: ${ro(Q.config.personality,"pre",qs(),Math.random())}`,Me("btn-battle").disabled=!0,Me("btn-battle").textContent="バトル中…",Dd(),sc(),eI(n.gambits,n.gambitNo),Rt("バトル開始！ フルオートで戦います。判断ログで相棒の考えが分かります。")});function ux(n,e,t=_d){e<n.manFlipAt||(n.manFlipAt>0&&(n.strafeDir=n.strafeDir*-1),n.manFlipAt=e+t(Math.random()))}function KI(n,e,t){var r;const i=((r=n.engage)==null?void 0:r.kind)==="shoot"?n.engage.range:null,s=os(n,e);ys(n,e)<=$l(n.cfg.weapon,n.rangeBand,i)?n.manEngaged=!0:s>Wg&&(n.manEngaged=!1),s>td?n.manBaseAlt=null:n.manBaseAlt===null&&(n.manBaseAlt=bw(n.altitude,e.altitude)),n.manBaseAlt!==null&&t>=n.manAltAt&&(n.manAltOffset=Ew(Math.random()),n.manAltAt=t+Tw(Math.random())),n.evadeWin&&t>=n.evadeWin.untilMs&&(n.evadeWin=null)}function ZI(n,e,t,i){ux(n,i);const s=as(n),r=Os(n.altitude),a=Math.max(Math.hypot(n.vx,n.vz),Qu*Vg*s*r)*gd,o=-t.z*n.strafeDir,l=t.x*n.strafeDir;Bp(n.pos.x,n.pos.z,o,l,a,n.altitude,ks)&&!Bp(n.pos.x,n.pos.z,-o,-l,a,n.altitude,ks)&&(n.strafeDir=n.strafeDir*-1);const c=Ye[n.cfg.weapon].kind==="melee",u=fw({dirX:t.x,dirZ:t.z,side:n.strafeDir,distW:os(n,e),holdDist:n.manHold,moveMul:s,boostMul:r,melee:c});if(c&&n.pendingAttack){const h=u.x*t.x+u.z*t.z;n.vel.set(t.x*h,0,t.z*h)}else n.vel.set(u.x,0,u.z)}function e0(n,e,t,i){var B,k,ee,X,j,te,be,Fe,Y,me,ye,Pe,ge,Oe,It;const s=Math.max(1,Math.ceil(i/.025)),r=i/s,a=n.vx,o=n.vz;gt&&!vs(n,t)&&KI(n,e,t);for(let Ce=0;Ce<s;Ce++){if(vs(n,t)){n.thrust=0;const Ze=kT(n.altitude,n.vy,r);n.altitude=Ze.alt,n.vy=Ze.vy,n.pos.y=n.altitude,Ze.landedVy!==null&&(Km(n,Ze.landedVy,t),t0(n,Ze.landedVy,!0)),n.altitude<=0&&([n.vx,n.vz]=Mg(n.vx,n.vz,0,0,zc(0),r)),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,Cl(n),ja(n.pos),n.brokenUp||i0(n,e,r);continue}const tt=gT(sl(n,t));tt&&(n.dashUntil=Math.min(n.dashUntil,t),n.rushUntil=0);const Ke=xd(n.evadeWin,t),He=Gs(n,e),Gt=!!n.engage&&n.engage.kind!=="shoot"&&t<n.engage.until,Dt=gt&&!Gi&&!n.destroyed&&Ke===0&&n.manEngaged&&!Gt&&t>=n.rushUntil&&t>=n.dashUntil&&!n.guarding;if(Ke!==0)n.vel.set(-He.z*Ke,0,He.x*Ke).multiplyScalar(qg(as(n),Os(n.altitude)));else if(Dt)ZI(n,e,He,t);else{const Ze=Math.exp(-(t<n.dashUntil?ew:QA)*r);n.vel.multiplyScalar(Ze)}Ke===0&&n.engage&&n.engage.kind!=="shoot"&&(t>=n.engage.until?n.engage=null:TI(n,e,t,r));const Kt=os(n,e),yt=t<n.jumpUntil,Ln=!gt||n.destroyed||tt?0:n.manBaseAlt!==null?Aw(Kt,e.altitude,yt,n.manBaseAlt,n.manAltOffset,Ye[n.cfg.weapon].kind==="melee"):mg(Kt,e.altitude,yt);if(Ke===0&&t<n.rushUntil){const Ze=((B=n.engage)==null?void 0:B.kind)==="shoot"?n.engage.range:null,st=((k=so(e.cfg.weapon,e.fireBand))==null?void 0:k.max)??null,ot=$g(Kt,$l(n.cfg.weapon,n.rangeBand,Ze),st);ot>0?(n.rushTiltIn||(n.rushTiltIn=!0,n.manFlipAt=t+_w(Math.random())),ux(n,t,xw)):n.rushTiltIn=!1;const oe=Yu()*as(n),St=Math.cos(ot),Ne=Math.sin(ot)*n.strafeDir;n.vel.set((He.x*St-He.z*Ne)*oe,0,(He.z*St+He.x*Ne)*oe)}if(Ke===0&&(t<n.rushUntil||Dt)){const Ze=Os(n.altitude),st=Math.max(Math.hypot(n.vx,n.vz),Math.hypot(n.vel.x,n.vel.z)*Ze)*gd,ot=n.altitude>0?Sn.filter(St=>St.h>n.altitude):Sn,oe=vw(n.pos,{x:n.vel.x,z:n.vel.z},ot,st,ks);n.vel.x=oe.vx,n.vel.z=oe.vz}if(Ke===0&&t<n.dashUntil){const Ze=Gs(n,e),st=n.vel.dot(Ze),ot=n.vx*Ze.x+n.vz*Ze.z,oe=-(e.vx*Ze.x+e.vz*Ze.z),St=Math.min(zc(n.altitude),zc(Ln));st>0&&os(n,e)-bT(ot,oe,St)<=n.dashStop&&(n.vel.addScaledVector(Ze,-st),n.rushUntil=0)}if(Ke===0&&t<n.retreatUntil){const Ze=Gs(e,n),st=n.vel.dot(Ze),ot=Cd*as(n);os(n,e)>=n.retreatTo?(st>0&&n.vel.addScaledVector(Ze,-st),n.retreatUntil=0):st<ot&&n.vel.addScaledVector(Ze,ot-st)}const Ot=n.altitude,In=n.vy;n.thrust=vg(n.altitude,n.vy,Ln);const Zt=n.vy+(n.thrust-kl)*r;[n.altitude,n.vy]=xT(n.altitude,n.vy,Ln,r),n.pos.y=n.altitude,Ot>0&&n.altitude<=0&&(Km(n,Zt,t),vT(Ot,In,n.altitude)&&K_(n,Zt),t0(n,Zt,!1),(X=(ee=n.doll).notifyLanding)==null||X.call(ee,-Zt,nd(Zt)));const En=Os(n.altitude),O=yg(n.altitude)*mT(sl(n,t).tier);if([n.vx,n.vz]=yT(n.vx,n.vz,n.vel.x*En,n.vel.z*En,O,r),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,Cl(n),n.jumpAttackPending&&gt){const Ze=Ye[n.cfg.weapon];za(n.altitude)&&(Ze.kind==="ranged"||Rl(n,e,Ze.range+46+hh))?(n.jumpAttackPending=!1,Mh(n,e,t,'<span class="reason">― 空中からの攻撃</span>',!0)):t>=n.jumpUntil&&(n.jumpAttackPending=!1,Ze.kind==="ranged"||Rl(n,e,Ze.range+70+hh)?Mh(n,e,t,'<span class="reason">― 上昇の終わり際のジャンプ攻撃</span>',za(n.altitude)):Rt(`${n.cfg.name} のジャンプ攻撃は届かなかった`))}ja(n.pos),i0(n,e,r)}if(n.brokenUp){n.flameRig.visible=!1,n.boostGlow.visible=!1,n.guardMesh.visible=!1;for(const Ce of n.lampOrbs)Ce.visible=!1;return}const l=t<n.tumbleUntil,c=Mn.clamp(n.altitude/1.5,0,1),u=n.pos.y+Math.sin(t*G2+(n.isPlayer?0:1.9))*H2*c;n.doll.group.position.set(n.pos.x,u,n.pos.z);let d=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-n.facing;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;n.facing+=d*Math.min(1,i*10);const f=new I(Math.cos(n.facing),0,-Math.sin(n.facing)),_=new I(Math.sin(n.facing),0,Math.cos(n.facing)),g=i>0?(n.vx-a)/i:0,m=i>0?(n.vz-o)/i:0,p=Mn.clamp((g*_.x+m*_.z)*.006+(n.vx*_.x+n.vz*_.z)*.008-n.vy*.02,-$o,$o),v=Mn.clamp(-((g*f.x+m*f.z)*.006+(n.vx*f.x+n.vz*f.z)*.008),-$o,$o),E=n.doll.isFallen?1:Math.min(1,i*B2);n.tiltPitch+=((n.doll.isFallen?0:p)-n.tiltPitch)*E,n.tiltRoll+=((n.doll.isFallen?0:v)-n.tiltRoll)*E,l?n.tumbleSpin+=i*JI:n.tumbleSpin!==0&&(n.tumbleSpin=Math.atan2(Math.sin(n.tumbleSpin),Math.cos(n.tumbleSpin)),n.tumbleSpin*=1-Math.min(1,i*8),Math.abs(n.tumbleSpin)<.01&&(n.tumbleSpin=0)),n.doll.group.rotation.set(n.tiltPitch+n.tumbleSpin,n.facing,n.tiltRoll+n.tumbleSpin*.6,"YXZ"),n.doll.setBank(n.tiltRoll*Bm),n.doll.setLean(n.tiltPitch*Bm);const M=!n.doll.isFallen&&!l&&Os(n.altitude)>1,R=(n.thrust/gg)**2,A=M?Math.min(1,Math.hypot(n.vx,n.vz)*.02+Math.hypot(g,m)/xg):0,x=n.doll.isFallen?0:1.5*Math.max(R,A);if(n.flameLen+=(x-n.flameLen)*Math.min(1,i*12),n.flameRig.visible=n.flameLen>.03,n.flameRig.visible){n.flameRig.position.copy(n.doll.group.position),n.flameRig.rotation.copy(n.doll.group.rotation);const Ce=n.flameLen*(.9+Math.sin(t*.06+(n.isPlayer?0:2))*.1);for(const tt of n.flameRig.children)tt.scale.set(.8+n.flameLen*.3,Ce,.8+n.flameLen*.3)}n.doll.setThruster(!n.doll.isFallen&&!l&&(t<n.dashUntil||n.altitude>.05));const b=n.boostGlow.material,S=M?Mn.clamp(.35+Math.hypot(n.vel.x,n.vel.z)*.03,.35,.75):0;b.opacity+=(S-b.opacity)*Math.min(1,i*6),n.boostGlow.visible=b.opacity>.01,n.boostGlow.scale.setScalar(1+b.opacity*2.2),n.boostGlow.position.set(n.pos.x,u+1.2,n.pos.z);const y=Math.hypot(n.vel.x,n.vel.z);n.doll.setLocomotion(n.doll.isFallen?"idle":t<n.dashUntil?"dash":y>.7?"move":"idle");const C=!n.destroyed&&!n.doll.isFallen&&!l,N=Ye[n.cfg.weapon].kind,F=C&&(n.pendingAttack!==null||N==="ranged"&&t<n.lampBusyUntil),P=((j=n.pendingAttack)==null?void 0:j.target)??e;(be=(te=n.doll).setAim)==null||be.call(te,F?k2.set(P.pos.x,P.altitude+an,P.pos.z):null,N==="melee"),(Y=(Fe=n.doll).setEvade)==null||Y.call(Fe,n.vx,n.vz,C&&t<n.dashUntil),(ye=(me=n.doll).setFlight)==null||ye.call(me,C&&M?Mn.clamp(Math.hypot(n.vx,n.vz)/z2,.3,1):0),(ge=(Pe=n.doll).setAccel)==null||ge.call(Pe,C?g:0,C?m:0);const z=sl(n,t);(It=(Oe=n.doll).setLandingImpact)==null||It.call(Oe,C?z.tier:0,C?z.remaining:0),C&&zI(n,t),n.doll.update(t),n.guardMesh.visible=n.guarding,n.guardMesh.position.set(n.pos.x,u+1.35,n.pos.z),n.guardMesh.rotation.y=n.facing,n.teamRing.position.set(n.pos.x,.02,n.pos.z);for(const[Ce,tt]of n.lampOrbs.entries()){if(tt.visible=!n.destroyed&&Ce<n.lamp.lamps,!tt.visible)continue;const Ke=t*fI*(n.isPlayer?1:-1)+Ce*Math.PI*2/ql;tt.position.set(n.pos.x+Math.cos(Ke)*$m,u+W_,n.pos.z+Math.sin(Ke)*$m)}}function ja(n){const e=Math.hypot(n.x,n.z);e>Dn&&(n.x*=Dn/e,n.z*=Dn/e)}function Cl(n){const e=n.altitude>0?Sn.filter(u=>u.h>n.altitude):Sn,{x:t,z:i}=ug(n.pos.x,n.pos.z,ks,e),s=t-n.pos.x,r=i-n.pos.z,a=Math.hypot(s,r);if(a<1e-9)return;n.pos.x=t,n.pos.z=i;const o=(n.vel.x*s+n.vel.z*r)/a;o<0&&(n.vel.x-=s/a*o,n.vel.z-=r/a*o);const l=BT(n.vx,n.vz,s,r);if(l){if(n.vx=l.vx,n.vz=l.vz,gt&&!n.brokenUp&&!n.destroyed){const u=new I(n.pos.x-s/a*ks,n.altitude+1.2,n.pos.z-r/a*ks);Lt(u,16769696,12,4,450,8),l.destroys?(Rt(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)} → <span class="dmg">撃破</span>`,"impact"),Za(n,"tower-crash")):(Rt(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)}`,"impact"),Od(n),hx(n))}return}const c=(n.vx*s+n.vz*r)/a;c<0&&(n.vx-=s/a*c,n.vz-=r/a*c)}let Sh=-1/0;const JI=11;function Od(n){n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),Sd(!1),Kn=Math.max(Kn,.14),lo=Et}function hx(n){n.tumbleUntil=_t+LT,n.nextActAt=Math.max(n.nextActAt,n.tumbleUntil),Br(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),Re==null||Re.tumble(Ht(n)),Rt(`🌀 ${n.cfg.name} は制御を失った！`,"impact")}function t0(n,e,t){if(n.brokenUp)return;const i=n.pos.clone();i.y=.12,t&&e<_g&&K_(n,e);const s=zT(e);!s||!gt||n.destroyed||(Lt(i,15261394,12,2.6,600,-.6,!0),Lt(i,16757575,8,3,380,8),s==="destroyed"?(Rt(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)} → <span class="dmg">撃破</span>`,"impact"),Za(n,"ground-crash")):(Rt(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)}`,"impact"),Od(n)))}const Ll=n=>({x:n.pos.x,y:n.altitude,z:n.pos.z});function jI(n,e,t,i){if(!gt||Gi||n.brokenUp||e.brokenUp)return;const s=Ll(n),r=Ll(e),{dist:a,t:o,closing:l}=sd(t,s,i,r),c={x:n.vx,y:n.vy,z:n.vz},u={x:e.vx,y:e.vy,z:e.vz},h=Math.hypot(c.x-u.x,c.y-u.y,c.z-u.z);if(!UT(a,h,l,_t,Sh))return;Sh=_t;const d=bg(t,s,i,r,id)??o,f=(v,E)=>({x:v.x+(E.x-v.x)*d,y:v.y+(E.y-v.y)*d,z:v.z+(E.z-v.z)*d}),_=f(t,s),g=f(i,r),m=OT(_,c,g,u);for(const[v,E,M]of[[n,m.pa,m.va],[e,m.pb,m.vb]])v.pos.x=E.x,v.pos.z=E.z,v.altitude=Math.max(0,E.y),v.pos.y=v.altitude,v.vx=M.x,v.vy=M.y,v.vz=M.z,ja(v.pos);const p=new I((_.x+g.x)/2,(_.y+g.y)/2+1.2,(_.z+g.z)/2);if(Lt(p,16769696,18,5,520,8),Lt(p,6285567,10,3.5,420,6),FT(h))Rt(`💥 高速衝突！ 相対速度 ${Math.round(h)} → <span class="dmg">両機撃破</span>`,"impact"),Za(n,"mutual-crash"),Za(e,"mutual-crash");else{Rt(`💥 衝突！ 相対速度 ${Math.round(h)} → 両機とも制御を失った`,"impact");for(const v of[n,e])Od(v),hx(v)}}function n0(n){if(!gt||!Ve)return;const e=HT(Ve[0].destroyed,Ve[1].destroyed);e&&(U_=n,HI(e))}function i0(n,e,t){let i=n.pos.x-e.pos.x,s=n.pos.z-e.pos.z,r=Math.hypot(i,s);if(r>=ba)return;r<1e-4?(i=Math.cos(n.facing),s=-Math.sin(n.facing),r=0):(i/=r,s/=r);const a=Math.min((ba-r)/2,D2*t);if(n.pos.x+=i*a,n.pos.z+=s*a,e.pos.x-=i*a,e.pos.z-=s*a,n.pos.y<=.3&&e.pos.y<=.3){const o=n.vel.x*i+n.vel.z*s;o<0&&(n.vel.x-=i*o,n.vel.z-=s*o);const l=e.vel.x*i+e.vel.z*s;l>0&&(e.vel.x-=i*l,e.vel.z-=s*l);const c=n.vx*i+n.vz*s;c<0&&(n.vx-=i*c,n.vz-=s*c);const u=e.vx*i+e.vz*s;u>0&&(e.vx-=i*u,e.vz-=s*u);const h=Math.max(0,(ba-(r+a*2))/2);n.pos.x+=i*h,n.pos.z+=s*h,e.pos.x-=i*h,e.pos.z-=s*h}ja(n.pos),ja(e.pos),Cl(n),Cl(e)}function dx(n){const e=n*n*(3-2*n),t=-.55+e*1.25,i=80-e*11,s=18+e*17;return new I(Math.sin(t)*i,s,Math.cos(t)*i)}function Us(n){const e=[];for(const t of[.3,1.3,2.35]){const i=n.pos.clone();i.y+=t,e.push(i)}if(n.doll.isFallen){const t=new I(-Math.sin(n.facing),0,-Math.cos(n.facing));for(const i of[.8,1.5,2]){const s=n.pos.clone().addScaledVector(t,i);s.y+=.35,e.push(s)}}return e}function fx(n,e){qo+=(n-qo)*(1-Math.exp(-4*e)),Math.abs(Ct.fov-qo)>.01&&(Ct.fov=qo,Ct.updateProjectionMatrix())}function QI(n){if(!Ve)return;const[e,t]=Ve,i=Et,s=hi,r=Ct.aspect;let a=null,o=1/0;for(const b of xs){if(b.owner!==t||b.target!==e||!b.state.locked)continue;const S=Math.hypot(b.state.pos.x-e.pos.x,b.state.pos.y-e.altitude-an,b.state.pos.z-e.pos.z);S<o&&(o=S,a=b)}Pn=MR(Pn,i,a!==null);const l=ys(e,t);rl+=(l-rl)*(1-Math.exp(-1.5*n));const c=yi(e.pos),u=yi(t.pos),h=ER(l,n),d=Ma(c,u),f=Ma(u,c);tn.meYaw=Kp(tn.meYaw,d.yaw,h),tn.mePitch+=(d.pitch-tn.mePitch)*h,tn.foeYaw=Kp(tn.foeYaw,f.yaw,h),tn.foePitch+=(f.pitch-tn.foePitch)*h;let _=Pn.shot,g,m=s.fovBase,p=[...Us(e),...Us(t)],v=[c,u];const E=Er,M=Tr;if(Pn.shot==="killcam"&&E&&M)if(E.destroyed&&M.destroyed){_="killcam-draw";const b={x:(e.pos.x+t.pos.x)/2,y:(e.pos.y+t.pos.y)/2,z:(e.pos.z+t.pos.z)/2},S=Mn.clamp(6+l*.9,7,120);g=Zp(b,gh+(i-Pn.since)/5200,S,2+l*.15),p=[c,u],v=void 0}else{const b=yi(E.pos),S=yi(M.pos),y=yR(Pn,i,M.brokenUp);if(_=`killcam-${y}`,y==="follow"){const C=Ma(b,S);v=[b,S],g=zo(E.pos,M.pos,C.yaw,C.pitch,nl(_R,r),v),p=[...Us(E),...M.brokenUp?[S]:Us(M)]}else g=Zp(E.pos,gh+(i-Pn.since)/5200,5.2,1.5),p=Us(E),v=void 0}else if(Pn.shot==="missileCut"&&a)_r!==_?sa.set(a.state.pos.x,a.state.pos.y,a.state.pos.z):sa.lerp(new I(a.state.pos.x,a.state.pos.y,a.state.pos.z),1-Math.exp(-10*n)),v=[{x:sa.x,y:sa.y,z:sa.z},c],g=zo(t.pos,e.pos,tn.foeYaw,tn.foePitch,nl($p,r),v),p=[v[0],...Us(e)];else if(Pn.shot==="foeCut"||Pn.shot==="missileCut")_="foeCut",v=[u,c],g=zo(t.pos,e.pos,tn.foeYaw,tn.foePitch,nl($p,r),v);else{_="base";const b=bR(SR(rl),xR(Pn,i),r);m=b.fov,g=zo(e.pos,t.pos,tn.meYaw,tn.mePitch,b.params,v)}const R=LR(g,p,m,r,v);ha+=(R-ha)*(1-Math.exp(-(R>ha?10:1.2)*n));const A=n_(g,ha,v);if(_!==_r){const b={pos:{x:sn.x,y:sn.y,z:sn.z},look:{x:Hn.x,y:Hn.y,z:Hn.z}};xr=_r&&!wR(b,A)?b:null,Hm=i,Gm=_.startsWith("killcam")?s.killcamBlendMs:s.blendMs,_r=_}let x=A;if(xr){const b=AR(i,Hm,Gm);b>=1?xr=null:x=RR(xr,A,b)}sn.set(x.pos.x,x.pos.y,x.pos.z),Hn.set(x.look.x,x.look.y,x.look.z),fx(m,n),Ct.position.copy(sn),Ct.lookAt(Hn),Ct.updateMatrixWorld()}function eP(n,e){const t=Va==="immersive"&&Ve!==null;t?QI(e):tP(n,e);let i=sn.distanceTo(Hn);if(t&&Ve)for(const s of Ve)i=Math.max(i,sn.distanceTo(s.pos));if(mh.near=i+25,mh.far=i+260,F_.position.copy(sn),Kn>0){const s=1-(Et-lo)/$2;if(s<=0)Kn=0;else{const r=Kn*s,a=new I().setFromMatrixColumn(Ct.matrixWorld,0),o=new I().setFromMatrixColumn(Ct.matrixWorld,1),l=a.multiplyScalar(Math.sin(Et*.09)*r).addScaledVector(o,Math.cos(Et*.13)*r*.7);Ct.position.copy(sn).add(l),Ct.lookAt(Hn.clone().add(l))}}}function tP(n,e){fx(hi.fovBase,e);let t,i,s=2.4;if(Ve){const[r,a]=Ve,o=r.pos.clone().add(a.pos).multiplyScalar(.5);Aa+=(o.y-Aa)*(1-Math.exp(-1.5*e)),o.y=Aa;const l=ys(r,a);if(Ld&&Er){const u=(Tr?Math.atan2(Er.pos.x-Tr.pos.x,Er.pos.z-Tr.pos.z):0)+.9+n/5200,h=Math.min(1,Math.max(0,(n-U_)/6e3)),d=Mn.clamp(8+l*.9-h*.8,7,120);t=o.clone().add(new I(Math.sin(u)*d,3+l*.15,Math.cos(u)*d)),i=o.clone(),i.y+=.95}else if(Gi)t=dx(Math.min(1,n/Tl)).add(o),i=o.clone(),i.y+=1.05,s=7;else{const c=Math.sin(n/11e3)*.75+Math.sin(n/4700)*.18+.65,u=Mn.clamp(18+l*.55,24,120),h=u*.88,d=u*.45;t=o.clone().add(new I(Math.sin(c)*h,d,Math.cos(c)*h)),t.y+=Math.sin(n/1900)*.06,i=o.clone(),i.y+=1.05}}else t=B_.clone(),i=new I(0,1.1,0);if(sn.lerp(t,1-Math.exp(-s*e)),Hn.lerp(i,1-Math.exp(-3.2*e)),Ct.position.copy(sn),Ct.lookAt(Hn),Ve){Ct.updateMatrixWorld();for(let r=0;r<6;r++){let a=!1;for(const l of Ve){for(const c of Us(l)){const u=c.clone().project(Ct);if(Math.abs(u.x)>.82||u.y>.82||u.y<-.88||u.z>1){a=!0;break}}if(a)break}if(!a)break;const o=sn.clone().sub(Hn).normalize();sn.addScaledVector(o,1.6),sn.y+=.2,Ct.position.copy(sn),Ct.lookAt(Hn),Ct.updateMatrixWorld()}}}function nu(n){Ue.remove(n.mesh),Ue.remove(n.trail),n.mesh.material.dispose(),n.trail.material.dispose()}function s0(n){if(n.resolved)return;n.resolved=!0;const e=n.target;if(!gt||e.destroyed)return;const t=s=>Rt(`${n.owner.cfg.name} の${n.label} → ${s} ${n.reasonHtml}`),i=new I(e.pos.x,e.altitude+an,e.pos.z);if(n.guard&&n.nearest<=zg)Lt(i,10482175,4,1.2,300,3),mL(),t(`${e.cfg.name} はガードで受け流した`);else if(n.nearest<=U2){M_();const s=Math.hypot(e.vx,e.vz)>3;t(s?`${e.cfg.name} は動いて射線を外した`:"わずかに逸れた")}else t("外れた")}function nP(n,e){if(e<=0)return!0;const t=n.target,i={x:n.mesh.position.x,y:n.mesh.position.y,z:n.mesh.position.z},s={x:i.x+n.vel.x*e,y:i.y+n.vel.y*e,z:i.z+n.vel.z*e};n.traveled+=Math.hypot(n.vel.x,n.vel.y,n.vel.z)*e;let r=Ys(t);const a=gt&&!t.destroyed,o=aw(n.guard&&!vs(t,_t),t.facing,n.vel);let l=Dp(i,s,n.tgtPrev,r,a?o:-1,n.traveled);if(n.nearest=Math.min(n.nearest,sd(i,s,n.tgtPrev,r).dist),n.tgtPrev=r,(l==null?void 0:l.kind)==="hit"&&X_(t,n.owner,i,n.vel,n.label)&&(r=Ys(t),n.tgtPrev=r,n.resolved=!0,l=Dp(i,s,r,r,o,n.traveled)),(l==null?void 0:l.kind)==="hit"){nu(n),n.resolved=!0;const c=Pd(n.owner,t,u=>Rt(`${n.owner.cfg.name} の${n.label} → ${u} ${n.reasonHtml}`),"projectile");return Re==null||Re.projectileEnd(Ht(n.owner),n.simState,c,n.nearest),c&&n.simBurst!==void 0&&(Re==null||Re.burstKill(Ht(n.owner),n.simBurst)),!1}if(l&&(Re==null||Re.projectileEnd(Ht(n.owner),n.simState,!1,n.nearest)),(l==null?void 0:l.kind)==="tower"){const c=l.obstacle,u=Math.hypot(i.x-c.x,i.z-c.z)||1,h=new I(c.x+(i.x-c.x)/u*c.r,i.y,c.z+(i.z-c.z)/u*c.r);return Lt(h,10482175,6,1.8,300,4),nu(n),!n.resolved&&gt&&Rt(`${n.owner.cfg.name} の${n.label}は障害物に阻まれた`),n.resolved=!0,!1}return l?(l.kind==="ground"&&Lt(new I(s.x,.05,s.z),10482175,4,1.2,260,4),nu(n),s0(n),!1):(!n.resolved&&(s.x-r.x)*n.vel.x+(s.y-r.y)*n.vel.y+(s.z-r.z)*n.vel.z>0&&s0(n),n.mesh.position.set(s.x,s.y,s.z),n.trail.position.copy(n.mesh.position),n.trail.lookAt(s.x+n.vel.x,s.y+n.vel.y,s.z+n.vel.z),!0)}function iP(n,e){yI(n,e),_s=_s.filter(t=>nP(t,e)),Xa=Xa.filter(t=>t.until<=n?(Ue.remove(t.mesh),!1):(t.mesh.material.opacity=Math.max(0,(t.until-n)/t.fadeMs)*.95,t.mesh.rotation.z-=e*7,!0)),$a=$a.filter(t=>t.until<=n?(Ue.remove(t.mesh),!1):(t.mesh.material.opacity=Math.max(0,(t.until-n)/t.fadeMs)*.32,!0)),qa=qa.filter(t=>{if(t.until<=n)return Ue.remove(t.mesh),t.mesh.material.dispose(),!1;const i=1-Math.max(0,(t.until-n)/t.fadeMs);return t.mesh.scale.setScalar(t.size*(1+i*2.6)),t.mesh.material.opacity=.7*(1-i),!0}),Or=Or.filter(t=>{const i=n-t.born;return i>=t.life?(Ue.remove(t.mesh),t.mesh.material.dispose(),!1):(t.vel.y-=t.gravity*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.position.y<.04&&(t.mesh.position.y=.04),t.mesh.material.opacity=.95*(1-i/t.life),t.mesh.scale.setScalar(.6+.8*(i/t.life)),!0)});for(const t of q2){t.rotation.y+=e*.9;const i=typeof t.userData.baseY=="number"?t.userData.baseY:1.35;t.position.y=i+Math.sin(n/700+t.position.x)*.12}}function sP(){const n=_t,e=(t,i)=>({inFlight:i,targetAlive:!t.destroyed,targetLamps:t.lamp.lamps,targetAttacking:Nd(t,n)});return[..._s.map(t=>e(t.target,!t.resolved)),...xs.map(t=>e(t.target,t.state.locked))]}const Ar=new Map;function rP(n,e,t){var o;if(bn)return;(o=Ar.get(n))==null||o.el.remove();const i=document.createElement("div");i.className=`gambit-card ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="gc-who",s.textContent=`⚙ ${n.isPlayer?"":"相手 "}${n.cfg.name}`;const r=document.createElement("div");r.className="gc-text",r.textContent=v2(e,t),i.append(s,r),i.style.visibility="hidden",Fr.appendChild(i),Ar.set(n,{el:i,until:Et+p2});const a=_2({realNow:Et,slowing:Ta.active||Et<nc,stoppedUntil:Math.max(tc,El),lastStopAt:fh});a!==null&&(fh=Et,El=a)}const r0=new I;function aP(){if(Ar.size===0)return;const n=Fr.clientWidth,e=Fr.clientHeight;for(const[t,i]of Ar){if(Et>=i.until||!i.el.isConnected){i.el.remove(),Ar.delete(t);continue}r0.set(t.pos.x,t.altitude+an+1.6,t.pos.z).project(Ct);const s=M2(r0,n,e,{x:i.el.offsetWidth/2+6,y:i.el.offsetHeight+6});i.el.style.visibility=s.visible?"visible":"hidden",i.el.style.left=`${Math.round(s.x)}px`,i.el.style.top=`${Math.round(s.y)}px`}}const oP=new Bt(1,1,1).translate(0,0,.5),lP=new Xt(1,12,10),Qa=new Map,Ps=new I;function cP(n){let e=Qa.get(n);if(!e){const t=()=>new ft({color:n.isPlayer?3531007:16751164,transparent:!0,opacity:0,blending:bi,depthWrite:!1});e={line:new re(oP,t()),tip:new re(lP,t())},Ue.add(e.line,e.tip),Qa.set(n,e)}return e}function uP(n){if(!(bn||!Ve))for(const e of Ve){const t=e.pendingAttack;let i=null;if(t&&gt&&!e.destroyed){e.doll.weaponTip.parent?e.doll.weaponTip.getWorldPosition(Ps):Ps.set(e.pos.x,e.altitude+an,e.pos.z);const o=t.target;i=b2(e.cfg.weapon,Ps,Ys(o),t.lockVel,{x:o.vx,y:o.vy,z:o.vz})}if(!t||!i){const o=Qa.get(e);o&&(o.line.visible=!1,o.tip.visible=!1);continue}const s=cP(e),r=S2(y2(n,t.start,e.windupUntil)),a=Math.hypot(i.x-Ps.x,i.y-Ps.y,i.z-Ps.z);s.line.position.copy(Ps),s.line.lookAt(i.x,i.y,i.z),s.line.scale.set(r.width,r.width,Math.max(.01,a)),s.line.material.opacity=r.opacity,s.tip.position.set(i.x,i.y,i.z),s.tip.scale.setScalar(r.width*2.5),s.tip.material.opacity=r.opacity,s.line.visible=!0,s.tip.visible=!0}}function hP(){Ta=T_(),fh=-1/0,El=0,Ar.clear();for(const n of Qa.values())Ue.remove(n.line,n.tip),n.line.material.dispose(),n.tip.material.dispose();Qa.clear()}let iu=0;function px(n){requestAnimationFrame(px);const e=Math.min(.1,iu>0?(n-iu)/1e3:.016);if(iu=n,bl==="home"&&qn&&(Ga||(ch+=.0035),qn.group.rotation.y=ch,qn.update(n),ao.render(gr,Td)),bl==="battle"){Et=n,Ta=d2(Ta,gt&&Ve!==null,sP());const t=f2({realNow:n,hitstopUntil:tc,gambitStopUntil:El,koSlowUntil:nc,koSlowRate:X2,decisiveSlow:Ta.active}),i=e*t;mx(i),eP(_t,e),uP(_t),aP(),Wr.render(Ue,Ct)}}function mx(n){_t+=n*1e3;const e=_t;if(Gi&&e>=Tl&&(Gi=!1,wa.classList.remove("show")),gt&&Ve&&!Gi){for(const[t,i]of Ve.entries()){if(pI(i,e),xI(i,e),i.pendingAttack){e>=i.windupUntil&&kI(i,e);continue}!i.destroyed&&EI(i,Ve[1-t],e)||e>=i.nextActAt&&!i.destroyed&&bI(i,Ve[1-t],e)}n0(e)}if(gt&&Ve&&nI(Ve[0],e),iP(e,n),Ve){const t=Ll(Ve[0]),i=Ll(Ve[1]);e0(Ve[0],Ve[1],e,n),e0(Ve[1],Ve[0],e,n),jI(Ve[0],Ve[1],t,i),Gi||n0(e);for(const s of Ve)J_(s,e)}uI(e,n)}bn||requestAnimationFrame(px);function gx(n,e){const t=n.evadeWin,i=e<n.rushUntil||n.dashFromRush&&e<n.dashUntil;return GL({speed:Math.hypot(n.vx,n.vy,n.vz),evadeElapsedMs:xd(t,e)!==0&&t?e-t.startMs:null,jumpElapsedMs:e<n.jumpUntil?e-(n.jumpUntil-N_):null,dashElapsedMs:!n.dashFromRush&&e<n.dashUntil?e-n.dashStartAt:null,guarding:n.guarding&&!vs(n,e),rushing:i})}function _x(n,e,t){var u,h;if(!Re||Re.hasFirstShot)return;const i=ys(n,e),s=n.pos.x-e.pos.x,r=n.altitude-e.altitude,a=n.pos.z-e.pos.z,o=i>1e-6?(e.vx*s+e.vy*r+e.vz*a)/i:0,l=t<e.rushUntil||e.dashFromRush&&t<e.dashUntil;let c=0;if(t<e.rushUntil&&xd(e.evadeWin,t)===0){const d=((u=e.engage)==null?void 0:u.kind)==="shoot"?e.engage.range:null,f=((h=so(n.cfg.weapon,n.fireBand))==null?void 0:h.max)??null;c=$g(os(e,n),$l(e.cfg.weapon,e.rangeBand,d),f)}Re.firstShotKinematics({by:Ht(n),distW:i,projectileSpeed:Ye[n.cfg.weapon].projectileSpeed,targetClosingSpeed:o,targetRushing:l,targetTiltAngle:c})}function dP(){return wd}function fP(n,e){const t=Math.random;Math.random=ed(e);const i=new QL;try{Q.wins=Fs[n].minWins,Re=i,wd=null;const{me:s,rival:r}=cx();for(;gt&&_t<b_;)mx(S_);const a=gt?null:dP();gt=!1;for(const l of _s)i.projectileEnd(Ht(l.owner),l.simState,!1,l.nearest);const o=i.finish({rank:n,seed:e,result:a??"timeout",durationSec:Math.round(_t)/1e3,playerWeapon:s.cfg.weapon,rivalWeapon:r.cfg.weapon,rivalName:r.cfg.name,volley:{player:s.volley,rival:r.volley},lampsLeft:{player:s.lamp.lamps,rival:r.lamp.lamps}});return un&&(o.timeline={decisions:un.decisions,hits:un.hits}),o}finally{Re=null,j_(),Math.random=t}}function a0(n){const e=document.createElement("pre");e.id="sim-results",e.textContent=JSON.stringify(n,null,2),document.body.prepend(e),window.__simResults=n,window.__simDone=!0}function pP(n){if(!n.ok){a0({version:1,params:null,error:n.error,battles:[],summary:[]});return}const e=n.params,t=document.createElement("pre");t.id="sim-progress",document.body.prepend(t);const i=[],s=r=>{if(r>=e.battles){t.textContent=`計測完了 ${e.battles}/${e.battles}`,a0({version:1,params:{...e,dtSec:S_,timeLimitSec:b_/1e3},battles:i,summary:r2(i)});return}i.push(fP(e.rank,e.seed+r>>>0)),t.textContent=`計測中 ${r+1}/${e.battles}`,window.setTimeout(()=>s(r+1),0)};t.textContent=`計測中 0/${e.battles}`,window.setTimeout(()=>s(0),0)}if(Fm){const n=Me("welcome");n.textContent=Fm,n.classList.remove("hidden")}L2();oo();R_("home");Zs();oh&&pP(oh);export{Sl as I,Lm as N,bd as W};
