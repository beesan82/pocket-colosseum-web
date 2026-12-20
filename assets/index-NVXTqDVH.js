var Cv=Object.defineProperty;var Lv=(n,e,t)=>e in n?Cv(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ee=(n,e,t)=>Lv(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad="187",Iv=0,Gf=1,Pv=2,Ia=1,od=2,Ea=3,Ss=0,Rn=1,Tn=2,Or=0,Zs=1,gn=2,Vf=3,Wf=4,Nv=5,Rr=100,Dv=101,Uv=102,Fv=103,Ov=104,Bv=200,zv=201,kv=202,Hv=203,sg=204,rg=205,Gv=206,Vv=207,Wv=208,Xv=209,$v=210,qv=211,Kv=212,Yv=213,Zv=214,Du=0,Uu=1,Fu=2,qa=3,Ou=4,Bu=5,zu=6,ku=7,ag=0,Jv=1,jv=2,Yi=0,og=1,lg=2,cg=3,ug=4,hg=5,dg=6,fg=7,Xf="attached",Qv="detached",pg=300,Xr=301,Ka=302,Uc=303,Fc=304,nr=1e3,Ai=1001,zl=1002,$t=1003,mg=1004,Aa=1005,Ht=1006,yl=1007,Ti=1008,Bn=1009,gg=1010,_g=1011,Ya=1012,ld=1013,Pi=1014,Zn=1015,Ni=1016,cd=1017,ud=1018,$r=1020,xg=35902,vg=35899,Mg=1021,yg=1022,ri=1023,bs=1026,ps=1027,hd=1028,dd=1029,ir=1030,fd=1031,pd=1033,Sl=33776,bl=33777,El=33778,Al=33779,Hu=35840,Gu=35841,Vu=35842,Wu=35843,Xu=36196,$u=37492,qu=37496,Ku=37488,Yu=37489,kl=37490,Zu=37491,Ju=37808,ju=37809,Qu=37810,eh=37811,th=37812,nh=37813,ih=37814,sh=37815,rh=37816,ah=37817,oh=37818,lh=37819,ch=37820,uh=37821,hh=36492,dh=36494,fh=36495,ph=36283,mh=36284,Hl=36285,gh=36286,eM=2200,Sg=2201,tM=2202,Za=2300,Ja=2301,Oc=2302,$f=2303,Cr=2400,Lr=2401,Gl=2402,md=2500,nM=2501,iM=0,bg=1,_h=2,sM=3200,xh=0,rM=1,fs="",kt="srgb",Vn="srgb-linear",Vl="linear",_t="srgb",Bc=7680,aM=519,oM=512,lM=513,cM=514,Eg=515,uM=516,hM=517,Ag=518,Tg=519,wg=35044,qf="300 es",ai=2e3,ja=2001;function dM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pM(){const n=Qa("canvas");return n.style.display="block",n}const Kf={};function Wl(...n){const e="THREE."+n.shift();console.log(e,...n)}function Rg(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=Rg(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ve(...n){n=Rg(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Br(...n){const e=n.join(" ");e in Kf||(Kf[e]=!0,Pe(...n))}function mM(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const gM={[Du]:Du,[Fu]:zu,[Ou]:Ou,[qa]:Bu,[Uu]:Uu,[zu]:Fu,[ku]:ku,[Bu]:qa};class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yf=1234567;const Pa=Math.PI/180,qr=180/Math.PI;function Ui(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function gd(n,e){return(n%e+e)%e}function _M(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xM(n,e,t){return n!==e?(t-n)/(e-n):0}function Na(n,e,t){return(1-t)*n+t*e}function vM(n,e,t,i){return Na(n,e,1-Math.exp(-t*i))}function MM(n,e=1){return e-Math.abs(gd(n,e*2)-e)}function yM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function SM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function EM(n,e){return n+Math.random()*(e-n)}function AM(n){return n*(.5-Math.random())}function TM(n){n!==void 0&&(Yf=n);let e=Yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wM(n){return n*Pa}function RM(n){return n*qr}function CM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function LM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function IM(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(n,e){if(e.constructor===Float32Array)return n;const t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xd(n,e){if(e.constructor===Float32Array)return n;const t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Gt={DEG2RAD:Pa,RAD2DEG:qr,generateUUID:Ui,clamp:nt,euclideanModulo:gd,mapLinear:_M,inverseLerp:xM,lerp:Na,damp:vM,pingpong:MM,smoothstep:yM,smootherstep:SM,randInt:bM,randFloat:EM,randFloatSpread:AM,seededRandom:TM,degToRad:wM,radToDeg:RM,isPowerOfTwo:CM,ceilPowerOfTwo:LM,floorPowerOfTwo:Cg,setQuaternionFromProperEuler:IM,normalize:xd,denormalize:_d},wf=class wf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;let He=wf;class nn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*x;f<0&&(d=-d,p=-p,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){const _=Math.acos(f),E=Math.sin(_);m=Math.sin(m*_)/E,o=Math.sin(o*_)/E,l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+x*o;const _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rf=class Rf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rf.prototype.isVector3=!0;let I=Rf;const zc=new I,Zf=new nn,Cf=class Cf{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],x=s[0],f=s[3],m=s[6],_=s[1],E=s[4],M=s[7],R=s[2],A=s[5],v=s[8];return r[0]=a*x+o*_+l*R,r[3]=a*f+o*E+l*A,r[6]=a*m+o*M+l*v,r[1]=c*x+u*_+h*R,r[4]=c*f+u*E+h*A,r[7]=c*m+u*M+h*v,r[2]=d*x+p*_+g*R,r[5]=d*f+p*E+g*A,r[8]=d*m+p*M+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cf.prototype.isMatrix3=!0;let $e=Cf;const kc=new $e,Jf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PM(){const n={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?Vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vn]:{primaries:e,whitePoint:i,transfer:Vl,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}const tt=PM();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let cr;class NM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=Qa("canvas")),cr.width=e.width,cr.height=e.height;const s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let DM=0;class vd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?NM.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let UM=0;const Gc=new I;class Xt extends Is{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,i=Ai,s=Ai,r=Ht,a=Ti,o=ri,l=Bn,c=Xt.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=Ui(),this.name="",this.source=new vd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=pg;Xt.DEFAULT_ANISOTROPY=1;const Lf=class Lf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(p+1)/2,R=(m+1)/2,A=(u+d)/4,v=(h+x)/4,S=(g+f)/4;return E>M&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=v/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-g)*(f-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lf.prototype.isVector4=!0;let vt=Lf;class FM extends Is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new vd(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends FM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Lg extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class OM extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ac=class ac{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,x,f)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,x,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(BM,e,zM)}lookAt(e,t,i){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ss.crossVectors(i,Un),ss.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ss.crossVectors(i,Un)),ss.normalize(),Do.crossVectors(Un,ss),s[0]=ss.x,s[4]=Do.x,s[8]=Un.x,s[1]=ss.y,s[5]=Do.y,s[9]=Un.y,s[2]=ss.z,s[6]=Do.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],x=i[6],f=i[10],m=i[14],_=i[3],E=i[7],M=i[11],R=i[15],A=s[0],v=s[4],S=s[8],y=s[12],b=s[1],L=s[5],D=s[9],B=s[13],P=s[2],H=s[6],X=s[10],z=s[14],ne=s[3],$=s[7],V=s[11],j=s[15];return r[0]=a*A+o*b+l*P+c*ne,r[4]=a*v+o*L+l*H+c*$,r[8]=a*S+o*D+l*X+c*V,r[12]=a*y+o*B+l*z+c*j,r[1]=u*A+h*b+d*P+p*ne,r[5]=u*v+h*L+d*H+p*$,r[9]=u*S+h*D+d*X+p*V,r[13]=u*y+h*B+d*z+p*j,r[2]=g*A+x*b+f*P+m*ne,r[6]=g*v+x*L+f*H+m*$,r[10]=g*S+x*D+f*X+m*V,r[14]=g*y+x*B+f*z+m*j,r[3]=_*A+E*b+M*P+R*ne,r[7]=_*v+E*L+M*H+R*$,r[11]=_*S+E*D+M*X+R*V,r[15]=_*y+E*B+M*z+R*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],x=e[7],f=e[11],m=e[15],_=l*p-c*d,E=o*p-c*h,M=o*d-l*h,R=a*p-c*u,A=a*d-l*u,v=a*h-o*u;return t*(x*_-f*E+m*M)-i*(g*_-f*R+m*A)+s*(g*E-x*R+m*v)-r*(g*M-x*A+f*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],x=e[13],f=e[14],m=e[15],_=t*o-i*a,E=t*l-s*a,M=t*c-r*a,R=i*l-s*o,A=i*c-r*o,v=s*c-r*l,S=u*x-h*g,y=u*f-d*g,b=u*m-p*g,L=h*f-d*x,D=h*m-p*x,B=d*m-p*f,P=_*B-E*D+M*L+R*b-A*y+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/P;return e[0]=(o*B-l*D+c*L)*H,e[1]=(s*D-i*B-r*L)*H,e[2]=(x*v-f*A+m*R)*H,e[3]=(d*A-h*v-p*R)*H,e[4]=(l*b-a*B-c*y)*H,e[5]=(t*B-s*b+r*y)*H,e[6]=(f*M-g*v-m*E)*H,e[7]=(u*v-d*M+p*E)*H,e[8]=(a*D-o*b+c*S)*H,e[9]=(i*b-t*D-r*S)*H,e[10]=(g*A-x*M+m*_)*H,e[11]=(h*M-u*A-p*_)*H,e[12]=(o*y-a*L-l*S)*H,e[13]=(t*L-i*y+s*S)*H,e[14]=(x*E-g*R-f*_)*H,e[15]=(u*R-h*E+d*_)*H,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,x=a*u,f=a*h,m=o*h,_=l*c,E=l*u,M=l*h,R=i.x,A=i.y,v=i.z;return s[0]=(1-(x+m))*R,s[1]=(p+M)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+m))*A,s[6]=(f+_)*A,s[7]=0,s[8]=(g+E)*v,s[9]=(f-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ur.set(s[0],s[1],s[2]).length();const o=ur.set(s[4],s[5],s[6]).length(),l=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);const c=1/a,u=1/o,h=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ai,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ai)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ja)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ai,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ai)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ja)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ac.prototype.isMatrix4=!0;let qe=ac;const ur=new I,ti=new qe,BM=new I(0,0,0),zM=new I(1,1,1),ss=new I,Do=new I,Un=new I,Qf=new qe,ep=new nn;class Qi{constructor(e=0,t=0,i=0,s=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ep.setFromEuler(this),this.setFromQuaternion(ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class Ig{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kM=0;const tp=new I,hr=new nn,Oi=new qe,Uo=new I,la=new I,HM=new I,GM=new nn,np=new I(1,0,0),ip=new I(0,1,0),sp=new I(0,0,1),rp={type:"added"},VM={type:"removed"},dr={type:"childadded",child:null},Vc={type:"childremoved",child:null};class bt extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kM++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new I,t=new Qi,i=new nn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new $e}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ig,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(sp,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uo.copy(e):Uo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(la,Uo,this.up):Oi.lookAt(Uo,la,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Oi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rp),dr.child=e,this.dispatchEvent(dr),dr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(VM),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rp),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,HM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,GM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new I(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ut extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WM={type:"move"};class Wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const f=t.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(WM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=gd(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xc(a,r,e+1/3),this.g=Xc(a,r,e),this.b=Xc(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const i=Pg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return tt.workingToColorSpace(fn.copy(this),e),Math.round(nt(fn.r*255,0,255))*65536+Math.round(nt(fn.g*255,0,255))*256+Math.round(nt(fn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(fn.copy(this),t);const i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=kt){tt.workingToColorSpace(fn.copy(this),e);const t=fn.r,i=fn.g,s=fn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Fo);const i=Na(rs.h,Fo.h,t),s=Na(rs.s,Fo.s,t),r=Na(rs.l,Fo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new ye;ye.NAMES=Pg;class Md{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=i}clone(){return new Md(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ng extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ni=new I,Bi=new I,$c=new I,zi=new I,fr=new I,pr=new I,ap=new I,qc=new I,Kc=new I,Yc=new I,Zc=new vt,Jc=new vt,jc=new vt;class Kn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Bi.subVectors(i,t),$c.subVectors(e,t);const a=ni.dot(ni),o=ni.dot(Bi),l=ni.dot($c),c=Bi.dot(Bi),u=Bi.dot($c),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Zc.setScalar(0),Jc.setScalar(0),jc.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,i),jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Bi.subVectors(e,t),ni.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ni.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Kn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;fr.subVectors(s,i),pr.subVectors(r,i),qc.subVectors(e,i);const l=fr.dot(qc),c=pr.dot(qc);if(l<=0&&c<=0)return t.copy(i);Kc.subVectors(e,s);const u=fr.dot(Kc),h=pr.dot(Kc);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(fr,a);Yc.subVectors(e,r);const p=fr.dot(Yc),g=pr.dot(Yc);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(pr,o);const f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return ap.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(ap,o);const m=1/(f+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(fr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ci{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Bo.subVectors(this.max,ca),mr.subVectors(e.a,ca),gr.subVectors(e.b,ca),_r.subVectors(e.c,ca),as.subVectors(gr,mr),os.subVectors(_r,gr),Us.subVectors(mr,_r);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Us.z,Us.y,as.z,0,-as.x,os.z,0,-os.x,Us.z,0,-Us.x,-as.y,as.x,0,-os.y,os.x,0,-Us.y,Us.x,0];return!Qc(t,mr,gr,_r,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,mr,gr,_r,Bo))?!1:(zo.crossVectors(as,os),t=[zo.x,zo.y,zo.z],Qc(t,mr,gr,_r,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new I,new I,new I,new I,new I,new I,new I,new I],ii=new I,Oo=new ci,mr=new I,gr=new I,_r=new I,as=new I,os=new I,Us=new I,ca=new I,Bo=new I,zo=new I,Fs=new I;function Qc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fs.fromArray(n,r);const o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wt=new I,ko=new He;let XM=0;class Gn extends Is{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wg,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_d(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.array)}}class Dg extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ug extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Mt extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const $M=new ci,ua=new I,eu=new I;class pi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$M.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);const t=ua.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(eu)),this.expandByPoint(ua.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let qM=0;const Wn=new qe,tu=new bt,xr=new I,Fn=new ci,ha=new ci,jt=new I;class Yt extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dM(e)?Ug:Dg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Fn.min,ha.min),Fn.expandByPoint(jt),jt.addVectors(Fn.max,ha.max),Fn.expandByPoint(jt)):(Fn.expandByPoint(ha.min),Fn.expandByPoint(ha.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jt.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),jt.add(xr)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let y=0;y<i.count;y++)o[y]=new I,l[y]=new I;const u=new I,h=new I,d=new I,p=new He,g=new He,x=new He,f=new I,m=new I;function _(y,b,L){c[y]=c[b]=c[L]=1,u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),x.fromBufferAttribute(r,L),h.sub(u),d.sub(u),g.sub(p),x.sub(p);const D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(f.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(D),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(D),o[y].add(f),o[b].add(f),o[L].add(f),l[y].add(m),l[b].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let y=0,b=E.length;y<b;++y){const L=E[y],D=L.start,B=L.count;for(let P=D,H=D+B;P<H;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new I,R=new I,A=new I,v=new I;function S(y){A.fromBufferAttribute(s,y),v.copy(A);const b=o[y];M.copy(b),M.sub(A.multiplyScalar(A.dot(b))).normalize(),R.crossVectors(v,b);const D=R.dot(l[y])<0?-1:1;a.setXYZW(y,M.x,M.y,M.z,D)}for(let y=0,b=i.count;y<b;++y)c[y]&&S(y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[p++]}return new Gn(d,u,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wg,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=op(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=op(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function op(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ui()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Sn=new I;class eo{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new eo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_d(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.data.array)}}const nu=new I,KM=new I,YM=new $e;class us{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=nu.subVectors(i,t).cross(KM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||YM.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ZM=0;class oi extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=Zs,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sg,this.blendDst=rg,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new us().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class lc extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vr;const da=new I,Mr=new I,yr=new I,Sr=new He,fa=new He,Og=new qe,Ho=new I,pa=new I,Go=new I,lp=new He,iu=new He,cp=new He;class yd extends bt{constructor(e=new lc){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fg(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new eo(i,3,0,!1)),vr.setAttribute("uv",new eo(i,2,3,!1))}this.geometry=vr,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),Og.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-yr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Vo(Ho.set(-.5,-.5,0),yr,a,Mr,s,r),Vo(pa.set(.5,-.5,0),yr,a,Mr,s,r),Vo(Go.set(.5,.5,0),yr,a,Mr,s,r),lp.set(0,0),iu.set(1,0),cp.set(1,1);let o=e.ray.intersectTriangle(Ho,pa,Go,!1,da);if(o===null&&(Vo(pa.set(-.5,.5,0),yr,a,Mr,s,r),iu.set(0,1),o=e.ray.intersectTriangle(Ho,Go,pa,!1,da),o===null))return;const l=e.ray.origin.distanceTo(da);l<e.near||l>e.far||t.push({distance:l,point:da.clone(),uv:Kn.getInterpolation(da,Ho,pa,Go,lp,iu,cp,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Vo(n,e,t,i,s,r){Sr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(fa.x=r*Sr.x-s*Sr.y,fa.y=s*Sr.x+r*Sr.y):fa.copy(Sr),n.copy(e),n.x+=fa.x,n.y+=fa.y,n.applyMatrix4(Og)}const Hi=new I,su=new I,Wo=new I,Xo=new I;class cc{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){su.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(su);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=Xo.dot(this.direction),l=-Xo.dot(Wo),c=Xo.lengthSq(),u=Math.abs(1-a*a);let h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(su).addScaledVector(Wo,d),p}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);const i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,f=t.z-a.z,m=i.x-a.x,_=i.y-a.y,E=i.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(u);let v,S,y,b,L,D,B,P,H,X,z,ne;if(M>=R&&M>=A?(y=l,D=h,H=g,ne=m,l>=0?(v=c,S=u,b=d,L=p,B=x,P=f,X=_,z=E):(v=u,S=c,b=p,L=d,B=f,P=x,X=E,z=_)):R>=A?(y=c,D=d,H=x,ne=_,c>=0?(v=u,S=l,b=p,L=h,B=f,P=g,X=E,z=m):(v=l,S=u,b=h,L=p,B=g,P=f,X=m,z=E)):(y=u,D=p,H=f,ne=E,u>=0?(v=l,S=c,b=h,L=d,B=g,P=x,X=m,z=_):(v=c,S=l,b=d,L=h,B=x,P=g,X=_,z=m)),y===0)return null;const $=v/y,V=S/y,j=1/y,ve=b-$*D,ze=L-V*D,Y=B-$*H,me=P-V*H,be=X-$*ne,Ne=z-V*ne,ge=be*me-Ne*Y,We=ve*Ne-ze*be,Nt=Y*ze-me*ve;if(s){if(ge<0||We<0||Nt<0)return null}else if((ge<0||We<0||Nt<0)&&(ge>0||We>0||Nt>0))return null;const Oe=ge+We+Nt;if(Oe===0)return null;const Xe=j*(ge*D+We*H+Nt*ne);return(Oe>0?Xe<0:Xe>0)?null:this.at(Xe/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=ag,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const up=new qe,Os=new cc,$o=new pi,hp=new I,qo=new I,Ko=new I,Yo=new I,ru=new I,Zo=new I,dp=new I,Jo=new I;class Se extends bt{constructor(e=new Yt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(ru.fromBufferAttribute(h,e),a?Zo.addScaledVector(ru,u):Zo.addScaledVector(ru.sub(t),u))}t.add(Zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!($o.containsPoint(Os.origin)===!1&&(Os.intersectSphere($o,hp)===null||Os.origin.distanceToSquared(hp)>(e.far-e.near)**2))&&(up.copy(r).invert(),Os.copy(e.ray).applyMatrix4(up),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=_,R=E;M<R;M+=3){const A=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=jo(this,m,e,i,c,u,h,A,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const _=o.getX(f),E=o.getX(f+1),M=o.getX(f+2);s=jo(this,a,e,i,c,u,h,_,E,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const f=d[g],m=a[f.materialIndex],_=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=_,R=E;M<R;M+=3){const A=M,v=M+1,S=M+2;s=jo(this,m,e,i,c,u,h,A,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const _=f,E=f+1,M=f+2;s=jo(this,a,e,i,c,u,h,_,E,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function JM(n,e,t,i,s,r,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ss,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:n}}function jo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,qo),n.getVertexPosition(l,Ko),n.getVertexPosition(c,Yo);const u=JM(n,e,t,i,qo,Ko,Yo,dp);if(u){const h=new I;Kn.getBarycoord(dp,qo,Ko,Yo,h),s&&(u.uv=Kn.getInterpolatedAttribute(s,o,l,c,h,new He)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,o,l,c,h,new He)),a&&(u.normal=Kn.getInterpolatedAttribute(a,o,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};Kn.getNormal(qo,Ko,Yo,d.normal),u.face=d,u.barycoord=h}return u}const ma=new vt,fp=new vt,pp=new vt,jM=new vt,mp=new qe,Qo=new I,au=new pi,gp=new qe,ou=new cc;class QM extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xf,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Qo),this.boundingSphere.expandByPoint(Qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),au.copy(this.boundingSphere),au.applyMatrix4(s),e.ray.intersectsSphere(au)!==!1&&(gp.copy(s).invert(),ou.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ou)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qv?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,e),pp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ma.copy(t),t.set(0,0,0,0)):(ma.set(t.x,t.y,t.z,1),t.set(0,0,0)),ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=pp.getComponent(r);if(a!==0){const o=fp.getComponent(r);mp.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(jM.copy(ma).applyMatrix4(mp),a)}}return t.isVector4&&(t.w=ma.w),t.applyMatrix4(this.bindMatrixInverse)}}class Bg extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sd extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=$t,u=$t,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _p=new qe,ey=new qe;class bd{constructor(e=[],t=[]){this.uuid=Ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:ey;_p.multiplyMatrices(o,t[r]),_p.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new bd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Sd(t,e,e,ri,Zn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Bg),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class Xl extends Gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const br=new qe,xp=new qe,el=[],vp=new ci,ty=new qe,ga=new Se,_a=new pi;class zg extends Se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ty)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),vp.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(vp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),_a.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),xp.multiplyMatrices(i,br),ga.matrixWorld=xp,ga.raycast(e,el);for(let a=0,o=el.length;a<o;a++){const l=el[a];l.instanceId=r,l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sd(new Float32Array(s*this.count),s,this.count,hd,Zn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bs=new pi,ny=new He(.5,.5),tl=new I;class to{constructor(e=new us,t=new us,i=new us,s=new us,r=new us,a=new us){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],x=r[9],f=r[10],m=r[11],_=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,m-g,R-_).normalize(),s[1].setComponents(c+a,p+u,m+g,R+_).normalize(),s[2].setComponents(c+o,p+h,m+x,R+E).normalize(),s[3].setComponents(c-o,p-h,m-x,R-E).normalize(),i)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,p-d,m-f,R-M).normalize();else if(s[4].setComponents(c-l,p-d,m-f,R-M).normalize(),t===ai)s[5].setComponents(c+l,p+d,m+f,R+M).normalize();else if(t===ja)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);const t=ny.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mp=new qe;class Ed{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new to),i[s].setFromProjectionMatrix(Mp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new to),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Ed().copy(this)}}class kg extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $l=new I,ql=new I,yp=new qe,xa=new cc,nl=new pi,lu=new I,Sp=new I;class Ad extends bt{constructor(e=new Yt,t=new kg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)$l.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=$l.distanceTo(ql);e.setAttribute("lineDistance",new Mt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;yp.copy(s).invert(),xa.copy(e.ray).applyMatrix4(yp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,f=g-1;x<f;x+=c){const m=u.getX(x),_=u.getX(x+1),E=il(this,e,xa,l,m,_,x);E&&t.push(E)}if(this.isLineLoop){const x=u.getX(g-1),f=u.getX(p),m=il(this,e,xa,l,x,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,f=g-1;x<f;x+=c){const m=il(this,e,xa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=il(this,e,xa,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function il(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if($l.fromBufferAttribute(o,s),ql.fromBufferAttribute(o,r),t.distanceSqToSegment($l,ql,lu,Sp)>i)return;lu.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(lu);if(!(c<e.near||c>e.far))return{distance:c,point:Sp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const bp=new I,Ep=new I;class iy extends Ad{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)bp.fromBufferAttribute(t,s),Ep.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bp.distanceTo(Ep);e.setAttribute("lineDistance",new Mt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sy extends Ad{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hg extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ap=new qe,vh=new cc,sl=new pi,rl=new I;class Gg extends bt{constructor(e=new Yt,t=new Hg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;Ap.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Ap);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){const f=c.getX(g);rl.fromBufferAttribute(h,f),Tp(rl,f,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,x=p;g<x;g++)rl.fromBufferAttribute(h,g),Tp(rl,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tp(n,e,t,i,s,r,a){const o=vh.distanceSqToPoint(n);if(o<t){const l=new I;vh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Vg extends Xt{constructor(e=[],t=Xr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wg extends Xt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kr extends Xt{constructor(e,t,i=Pi,s,r,a,o=$t,l=$t,c,u=bs,h=1){if(u!==bs&&u!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Xg extends Kr{constructor(e,t=Pi,i=Xr,s,r,a=$t,o=$t,l,c=bs){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $g extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Cn extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function g(x,f,m,_,E,M,R,A,v,S,y){const b=M/v,L=R/S,D=M/2,B=R/2,P=A/2,H=v+1,X=S+1;let z=0,ne=0;const $=new I;for(let V=0;V<X;V++){const j=V*L-B;for(let ve=0;ve<H;ve++){const ze=ve*b-D;$[x]=ze*_,$[f]=j*E,$[m]=P,c.push($.x,$.y,$.z),$[x]=0,$[f]=0,$[m]=A>0?1:-1,u.push($.x,$.y,$.z),h.push(ve/v),h.push(1-V/S),z+=1}}for(let V=0;V<S;V++)for(let j=0;j<v;j++){const ve=d+j+H*V,ze=d+j+H*(V+1),Y=d+(j+1)+H*(V+1),me=d+(j+1)+H*V;l.push(ve,ze,me),l.push(ze,Y,me),ne+=6}o.addGroup(p,ne,y),p+=ne,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Da extends Yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+r,x=s+1,f=new I,m=new I;for(let _=0;_<=g;_++){let E=0,M=0,R=0,A=0;if(_<=i){const y=_/i,b=y*Math.PI/2;M=-u-e*Math.cos(b),R=e*Math.sin(b),A=-e*Math.cos(b),E=y*h}else if(_<=i+r){const y=(_-i)/r;M=-u+y*t,R=e,A=0,E=h+y*d}else{const y=(_-i-r)/i,b=y*Math.PI/2;M=u+e*Math.sin(b),R=e*Math.cos(b),A=e*Math.sin(b),E=h+d+y*h}const v=Math.max(0,Math.min(1,E/p));let S=0;_===0?S=.5/s:_===g&&(S=-.5/s);for(let y=0;y<=s;y++){const b=y/s,L=b*Math.PI*2,D=Math.sin(L),B=Math.cos(L);m.x=-R*B,m.y=M,m.z=R*D,o.push(m.x,m.y,m.z),f.set(-R*B,A,R*D),f.normalize(),l.push(f.x,f.y,f.z),c.push(b+S,v)}if(_>0){const y=(_-1)*x;for(let b=0;b<s;b++){const L=y+b,D=y+b+1,B=_*x+b,P=_*x+b+1;a.push(L,D,B),a.push(D,P,B)}}}this.setIndex(a),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Li extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let g=0;const x=[],f=i/2;let m=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(p,2));function _(){const M=new I,R=new I;let A=0;const v=(t-e)/i;for(let S=0;S<=r;S++){const y=[],b=S/r,L=b*(t-e)+e;for(let D=0;D<=s;D++){const B=D/s,P=B*l+o,H=Math.sin(P),X=Math.cos(P);R.x=L*H,R.y=-b*i+f,R.z=L*X,h.push(R.x,R.y,R.z),M.set(H,v,X).normalize(),d.push(M.x,M.y,M.z),p.push(B,1-b),y.push(g++)}x.push(y)}for(let S=0;S<s;S++)for(let y=0;y<r;y++){const b=x[y][S],L=x[y+1][S],D=x[y+1][S+1],B=x[y][S+1];(e>0||y!==0)&&(u.push(b,L,B),A+=3),(t>0||y!==r-1)&&(u.push(L,D,B),A+=3)}c.addGroup(m,A,0),m+=A}function E(M){const R=g,A=new He,v=new I;let S=0;const y=M===!0?e:t,b=M===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,f*b,0),d.push(0,b,0),p.push(.5,.5),g++;const L=g;for(let D=0;D<=s;D++){const P=D/s*l+o,H=Math.cos(P),X=Math.sin(P);v.x=y*X,v.y=f*b,v.z=y*H,h.push(v.x,v.y,v.z),d.push(0,b,0),A.x=H*.5+.5,A.y=X*.5*b+.5,p.push(A.x,A.y),g++}for(let D=0;D<s;D++){const B=R+D,P=L+D;M===!0?u.push(P,P+1,B):u.push(P+1,P,B),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bi extends Li{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Td extends Yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new I,M=new I,R=new I;for(let A=0;A<t.length;A+=3)p(t[A+0],E),p(t[A+1],M),p(t[A+2],R),l(E,M,R,_)}function l(_,E,M,R){const A=R+1,v=[];for(let S=0;S<=A;S++){v[S]=[];const y=_.clone().lerp(M,S/A),b=E.clone().lerp(M,S/A),L=A-S;for(let D=0;D<=L;D++)D===0&&S===A?v[S][D]=y:v[S][D]=y.clone().lerp(b,D/L)}for(let S=0;S<A;S++)for(let y=0;y<2*(A-S)-1;y++){const b=Math.floor(y/2);y%2===0?(d(v[S][b+1]),d(v[S+1][b]),d(v[S][b])):(d(v[S][b+1]),d(v[S+1][b+1]),d(v[S+1][b]))}}function c(_){const E=new I;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function u(){const _=new I;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];const M=f(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;a.push(M,1-R)}g(),h()}function h(){for(let _=0;_<a.length;_+=6){const E=a[_+0],M=a[_+2],R=a[_+4],A=Math.max(E,M,R),v=Math.min(E,M,R);A>.9&&v<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,E){const M=_*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){const _=new I,E=new I,M=new I,R=new I,A=new He,v=new He,S=new He;for(let y=0,b=0;y<r.length;y+=9,b+=6){_.set(r[y+0],r[y+1],r[y+2]),E.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),A.set(a[b+0],a[b+1]),v.set(a[b+2],a[b+3]),S.set(a[b+4],a[b+5]),R.copy(_).add(E).add(M).divideScalar(3);const L=f(R);x(A,b+0,_,L),x(v,b+2,E,L),x(S,b+4,M,L)}}function x(_,E,M,R){R<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=R/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Td(e.vertices,e.indices,e.radius,e.detail)}}class lr extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],x=[],f=[];for(let m=0;m<u;m++){const _=m*d-a;for(let E=0;E<c;E++){const M=E*h-r;g.push(M,-_,0),x.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const E=_+c*m,M=_+c*(m+1),R=_+1+c*(m+1),A=_+1+c*m;p.push(E,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.width,e.height,e.widthSegments,e.heightSegments)}}class yo extends Yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,p=new I,g=new He;for(let x=0;x<=s;x++){for(let f=0;f<=i;f++){const m=r+f/i*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){const f=x*(i+1);for(let m=0;m<i;m++){const _=m+f,E=_,M=_+i+1,R=_+i+2,A=_+1;o.push(E,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ln extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new I,d=new I,p=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){const _=[],E=m/i,M=a+E*o,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R);let v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const y=S/t,b=s+y*r;h.x=-A*Math.cos(b),h.y=R,h.z=A*Math.sin(b),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),f.push(y+v,1-E),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){const E=u[m][_+1],M=u[m][_],R=u[m+1][_],A=u[m+1][_+1];(m!==0||a>0)&&p.push(E,M,A),(m!==i-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wd extends Td{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wd(e.radius,e.detail)}}class Hn extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new I,p=new I,g=new I;for(let x=0;x<=i;x++){const f=a+x/i*o;for(let m=0;m<=s;m++){const _=m/s*r;p.x=(e+t*Math.cos(f))*Math.cos(_),p.y=(e+t*Math.cos(f))*Math.sin(_),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){const m=(s+1)*x+f-1,_=(s+1)*(x-1)+f-1,E=(s+1)*(x-1)+f,M=(s+1)*x+f;l.push(m,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Yr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(wp(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wp(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bn(n){const e={};for(let t=0;t<n.length;t++){const i=Yr(n[t]);for(const s in i)e[s]=i[s]}return e}function wp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ry(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qg(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const ay={clone:Yr,merge:bn};var oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oy,this.fragmentShader=ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=ry(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new He().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class cy extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class es extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mi extends es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Br('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Br('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class uy extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hy extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function hs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ta(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function dy(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Rp(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function fy(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}class ta{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class py extends ta{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cr,endingEnd:Cr}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lr:r=e,o=2*t-i;break;case Gl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lr:a=e,l=2*i-t;break;case Gl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,f=x*g,m=-d*f+2*d*x-d*g,_=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-p)*f+(1.5+p)*x+.5*g,M=p*f-p*x;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+_*a[c+R]+E*a[l+R]+M*a[h+R];return r}}class Kg extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class my extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class gy extends ta{interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(i-t)/(s-t),x=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*g;return r}const d=o*2,p=e-1;for(let g=0;g!==o;++g){const x=a[c+g],f=a[l+g],m=p*d+g*2,_=h[m],E=h[m+1],M=e*d+g*2,R=u[M],A=u[M+1],v=xy(i,t,_,R,s);r[g]=Yg(v,x,E,A,f)}return r}}function Yg(n,e,t,i,s){const r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _y(n,e,t,i,s){const r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function xy(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){const o=Yg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;const l=_y(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class gi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ta(e.settings)&&(i.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new my(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new py(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new gy(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth;break;case $f:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Oc;case this.InterpolantFactoryMethodBezier:return $f}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ta(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ta(this.settings)&&(Lp(this.settings.inTangents,e),Lp(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fM(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){const x=t[h+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Cp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ja;class na extends gi{constructor(e,t,i){super(e,t,i)}}na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=Za;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;class Zg extends gi{constructor(e,t,i,s){super(e,t,i,s)}}Zg.prototype.ValueTypeName="color";class no extends gi{constructor(e,t,i,s){super(e,t,i,s)}}no.prototype.ValueTypeName="number";class vy extends ta{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class io extends gi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new vy(this.times,this.values,this.getValueSize(),e)}}io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;class ia extends gi{constructor(e,t,i){super(e,t,i)}}ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=Za;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;class Kl extends gi{constructor(e,t,i,s){super(e,t,i,s)}}Kl.prototype.ValueTypeName="vector";class Mh{constructor(e="",t=-1,i=[],s=md){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(yy(i[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(gi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=dy(l);l=Rp(l,1,u),c=Rp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new no(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function My(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return no;case"vector":case"vector2":case"vector3":case"vector4":return Kl;case"color":return Zg;case"quaternion":return io;case"bool":case"boolean":return na;case"string":return ia}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function yy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=My(n.type);if(n.times===void 0){const i=[],s=[];fy(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ta(n.settings)&&(t.settings={inTangents:hs(n.settings.inTangents,Float32Array),outTangents:hs(n.settings.outTangents,Float32Array)}),t}const $i={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ip(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ip(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ip(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Sy{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const by=new Sy;class sa{constructor(e){this.manager=e!==void 0?e:by,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}sa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi={};class Ey extends Error{constructor(e,t){super(e),this.response=t}}class Jg extends sa{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=$i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:i,onError:s});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Gi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let x=0;const f=new ReadableStream({start(m){_();function _(){h.read().then(({done:E,value:M})=>{if(E)m.close();else{x+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,v=u.length;A<v;A++){const S=u[A];S.onProgress&&S.onProgress(R)}m.enqueue(M),_()}},E=>{m.error(E)})}}});return new Response(f)}else throw new Ey(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{$i.add(`file:${e}`,c);const u=Gi[e];delete Gi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Gi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Er=new WeakMap;class Ay extends sa{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=$i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Er.get(a);h===void 0&&(h=[],Er.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Qa("img");function l(){u(),t&&t(this);const h=Er.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),$i.remove(`image:${e}`);const d=Er.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(h)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class uc extends sa{constructor(e){super(e)}load(e,t,i,s){const r=new Xt,a=new Ay(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class hc extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const cu=new qe,Pp=new I,Np=new I;class Rd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pp),Np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ja||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const al=new I,ol=new nn,vi=new I;class jg extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(al,ol,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(al,ol,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new I,Dp=new He,Up=new He;class An extends jg{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Up),t.subVectors(Up,Dp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ty extends Rd{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=qr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class wy extends hc{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ty}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ry extends Rd{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}}class Cy extends hc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ry}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Cd extends jg{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ly extends Rd{constructor(){super(new Cd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tl extends hc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Ly}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Iy extends hc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ua{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const uu=new WeakMap;class Py extends sa{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=$i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{uu.has(a)===!0?(s&&s(uu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),uu.set(l,c),$i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ar=-90,Tr=1;class yh extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Ar,Tr,e,t);s.layers=this.layers,this.add(s);const r=new An(Ar,Tr,e,t);r.layers=this.layers,this.add(r);const a=new An(Ar,Tr,e,t);a.layers=this.layers,this.add(a);const o=new An(Ar,Tr,e,t);o.layers=this.layers,this.add(o);const l=new An(Ar,Tr,e,t);l.layers=this.layers,this.add(l);const c=new An(Ar,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ny extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Dy{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){nn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){const a=this._workIndex*r;nn.multiplyQuaternionsFlat(e,a,e,t,e,i),nn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[i+a]*s}}}const Ld="\\[\\]\\.:\\/",Uy=new RegExp("["+Ld+"]","g"),Id="[^"+Ld+"]",Fy="[^"+Ld.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Id),By=/(WCOD+)?/.source.replace("WCOD",Fy),zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),Hy=new RegExp("^"+Oy+By+zy+ky+"$"),Gy=["material","materials","bones","map"];class Vy{constructor(e,t,i){const s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ft{constructor(e,t,i){this.path=t,this.parsedPath=i||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,i):new ft(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){const t=Hy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);Gy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=Vy;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Wy{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Cr,endingEnd:Cr};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Sg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case nM:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case md:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let s=this.time+e,r=this._loopCount;const a=i===tM;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===eM){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){const s=this._interpolantSettings;i?(s.endingStart=Lr,s.endingEnd=Lr):(e?s.endingStart=this.zeroSlopeAtStart?Lr:Cr:s.endingStart=Gl,t?s.endingEnd=this.zeroSlopeAtEnd?Lr:Cr:s.endingEnd=Gl)}_scheduleFading(e,t,i){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}}const Xy=new Float32Array(1);class $y extends Is{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],p=d.name;let g=u[p];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}const x=t&&t._propertyBindings[h].binding.parsedPath;g=new Dy(ft.create(i,p,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new Kg(new Float32Array(2),new Float32Array(2),1,Xy),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Mh.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=md),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new Wy(this,a,t,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){const i=t||this._root,s=i.uuid,r=typeof e=="string"?Mh.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const a in i){const o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function Fp(n,e,t,i){const s=qy(i);switch(t){case Mg:return n*e;case hd:return n*e/s.components*s.byteLength;case dd:return n*e/s.components*s.byteLength;case ir:return n*e*2/s.components*s.byteLength;case fd:return n*e*2/s.components*s.byteLength;case yg:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case pd:return n*e*4/s.components*s.byteLength;case Sl:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gu:case Wu:return Math.max(n,16)*Math.max(e,8)/4;case Hu:case Vu:return Math.max(n,8)*Math.max(e,8)/2;case Xu:case $u:case Ku:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qu:case kl:case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hh:case dh:case fh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ph:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hl:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qy(n){switch(n){case Bn:case gg:return{byteLength:1,components:1};case Ya:case _g:case Ni:return{byteLength:2,components:1};case cd:case ud:return{byteLength:2,components:4};case Pi:case ld:case Zn:return{byteLength:4,components:1};case xg:case vg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ad}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ad);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ky(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zy=`#ifdef USE_ALPHAHASH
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
#endif`,Jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tS=`#ifdef USE_AOMAP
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
#endif`,nS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iS=`#ifdef USE_BATCHING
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
#endif`,sS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lS=`#ifdef USE_IRIDESCENCE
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
#endif`,cS=`#ifdef USE_BUMPMAP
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
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xS=`#define PI 3.141592653589793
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
} // validated`,vS=`vec3 transformedNormal = objectNormal;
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
#endif`,MS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ES="gl_FragColor = linearToOutputTexel( gl_FragColor );",AS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TS=`#ifdef USE_ENVMAP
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
#endif`,wS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LS=`#ifdef USE_ENVMAP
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
#endif`,IS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,US=`#ifdef USE_GRADIENTMAP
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
}`,FS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kS=`#ifdef USE_ENVMAP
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
#endif`,HS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XS=`PhysicalMaterial material;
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
#endif`,$S=`uniform sampler2D dfgLUT;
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
}`,qS=`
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
#endif`,KS=`#if defined( RE_IndirectDiffuse )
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
#endif`,YS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,JS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ib=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sb=`#if defined( USE_POINTS_UV )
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
#endif`,rb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ab=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ob=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lb=`#if defined( USE_MORPHCOLORS )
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
#endif`,cb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ub=`#ifdef USE_MORPHTARGETS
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
#endif`,hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_b=`#ifdef USE_NORMALMAP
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
#endif`,xb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ib=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nb=`float getShadowMask() {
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
}`,Db=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ub=`#ifdef USE_SKINNING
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
#endif`,Fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gb=`#ifdef USE_TRANSMISSION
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
#endif`,Vb=`#ifdef USE_TRANSMISSION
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
#endif`,Wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yb=`uniform sampler2D t2D;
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`uniform float backgroundBlurriness;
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`#include <common>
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
}`,tE=`#if DEPTH_PACKING == 3200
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
}`,nE=`#define DISTANCE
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
}`,iE=`#define DISTANCE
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
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aE=`uniform float scale;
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
}`,oE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,cE=`uniform vec3 diffuse;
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
}`,uE=`#define LAMBERT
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
}`,hE=`#define LAMBERT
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
}`,dE=`#define MATCAP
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
}`,fE=`#define MATCAP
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
}`,pE=`#define NORMAL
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
}`,mE=`#define NORMAL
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
}`,gE=`#define PHONG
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
}`,_E=`#define PHONG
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
}`,xE=`#define STANDARD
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
}`,vE=`#define STANDARD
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
}`,ME=`#define TOON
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
}`,yE=`#define TOON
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
}`,SE=`uniform float size;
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
}`,bE=`uniform vec3 diffuse;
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
}`,EE=`#include <common>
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
}`,AE=`uniform vec3 color;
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
}`,TE=`uniform float rotation;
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
}`,wE=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Yy,alphahash_pars_fragment:Zy,alphamap_fragment:Jy,alphamap_pars_fragment:jy,alphatest_fragment:Qy,alphatest_pars_fragment:eS,aomap_fragment:tS,aomap_pars_fragment:nS,batching_pars_vertex:iS,batching_vertex:sS,begin_vertex:rS,beginnormal_vertex:aS,bsdfs:oS,iridescence_fragment:lS,bumpmap_pars_fragment:cS,clipping_planes_fragment:uS,clipping_planes_pars_fragment:hS,clipping_planes_pars_vertex:dS,clipping_planes_vertex:fS,color_fragment:pS,color_pars_fragment:mS,color_pars_vertex:gS,color_vertex:_S,common:xS,defaultnormal_vertex:vS,displacementmap_pars_vertex:MS,displacementmap_vertex:yS,emissivemap_fragment:SS,emissivemap_pars_fragment:bS,colorspace_fragment:ES,colorspace_pars_fragment:AS,envmap_fragment:TS,envmap_common_pars_fragment:wS,envmap_pars_fragment:RS,envmap_pars_vertex:CS,envmap_physical_pars_fragment:kS,envmap_vertex:LS,fog_vertex:IS,fog_pars_vertex:PS,fog_fragment:NS,fog_pars_fragment:DS,gradientmap_pars_fragment:US,lightmap_pars_fragment:FS,lights_lambert_fragment:OS,lights_lambert_pars_fragment:BS,lights_pars_begin:zS,lights_toon_fragment:HS,lights_toon_pars_fragment:GS,lights_phong_fragment:VS,lights_phong_pars_fragment:WS,lights_physical_fragment:XS,lights_physical_pars_fragment:$S,lights_fragment_begin:qS,lights_fragment_maps:KS,lights_fragment_end:YS,lightprobes_pars_fragment:ZS,logdepthbuf_fragment:JS,logdepthbuf_pars_fragment:jS,logdepthbuf_pars_vertex:QS,logdepthbuf_vertex:eb,map_fragment:tb,map_pars_fragment:nb,map_particle_fragment:ib,map_particle_pars_fragment:sb,metalnessmap_fragment:rb,metalnessmap_pars_fragment:ab,morphinstance_vertex:ob,morphcolor_vertex:lb,morphnormal_vertex:cb,morphtarget_pars_vertex:ub,morphtarget_vertex:hb,normal_fragment_begin:db,normal_fragment_maps:fb,normal_pars_fragment:pb,normal_pars_vertex:mb,normal_vertex:gb,normalmap_pars_fragment:_b,clearcoat_normal_fragment_begin:xb,clearcoat_normal_fragment_maps:vb,clearcoat_pars_fragment:Mb,iridescence_pars_fragment:yb,opaque_fragment:Sb,packing:bb,premultiplied_alpha_fragment:Eb,project_vertex:Ab,dithering_fragment:Tb,dithering_pars_fragment:wb,roughnessmap_fragment:Rb,roughnessmap_pars_fragment:Cb,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Ib,shadowmap_vertex:Pb,shadowmask_pars_fragment:Nb,skinbase_vertex:Db,skinning_pars_vertex:Ub,skinning_vertex:Fb,skinnormal_vertex:Ob,specularmap_fragment:Bb,specularmap_pars_fragment:zb,tonemapping_fragment:kb,tonemapping_pars_fragment:Hb,transmission_fragment:Gb,transmission_pars_fragment:Vb,uv_pars_fragment:Wb,uv_pars_vertex:Xb,uv_vertex:$b,worldpos_vertex:qb,background_vert:Kb,background_frag:Yb,backgroundCube_vert:Zb,backgroundCube_frag:Jb,cube_vert:jb,cube_frag:Qb,depth_vert:eE,depth_frag:tE,distance_vert:nE,distance_frag:iE,equirect_vert:sE,equirect_frag:rE,linedashed_vert:aE,linedashed_frag:oE,meshbasic_vert:lE,meshbasic_frag:cE,meshlambert_vert:uE,meshlambert_frag:hE,meshmatcap_vert:dE,meshmatcap_frag:fE,meshnormal_vert:pE,meshnormal_frag:mE,meshphong_vert:gE,meshphong_frag:_E,meshphysical_vert:xE,meshphysical_frag:vE,meshtoon_vert:ME,meshtoon_frag:yE,points_vert:SE,points_frag:bE,shadow_vert:EE,shadow_frag:AE,sprite_vert:TE,sprite_frag:wE},xe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ei={basic:{uniforms:bn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:bn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:bn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:bn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:bn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:bn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:bn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:bn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:bn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:bn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:bn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:bn([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:bn([xe.lights,xe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ei.physical={uniforms:bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const ll={r:0,b:0,g:0},RE=new qe,e_=new $e;e_.set(-1,0,0,0,1,0,0,0,1);function CE(n,e,t,i,s,r){const a=new ye(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){const M=_.backgroundBlurriness>0;E=e.get(E,M)}return E}function g(_){let E=!1;const M=p(_);M===null?f(a,o):M&&M.isColor&&(f(M,1),E=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,E){const M=p(E);M&&M.isCubeTexture?(c===void 0&&(c=new Se(new Cn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Yr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RE.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(e_),c.material.toneMapped=tt.getTransfer(M.colorSpace)!==_t,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Se(new lr(2,2),new ui({name:"BackgroundMaterial",uniforms:Yr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=tt.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,E){_.getRGB(ll,qg(n)),t.buffers.color.setClear(ll.r,ll.g,ll.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,f(a,o)},render:g,addToRenderList:x,dispose:m}}function LE(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(L,D,B,P,H){let X=!1;const z=h(L,P,B,D);r!==z&&(r=z,c(r.object)),X=p(L,P,B,H),X&&g(L,P,B,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(L,D,B,P),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function h(L,D,B,P){const H=P.wireframe===!0;let X=i[D.id];X===void 0&&(X={},i[D.id]=X);const z=L.isInstancedMesh===!0?L.id:0;let ne=X[z];ne===void 0&&(ne={},X[z]=ne);let $=ne[B.id];$===void 0&&($={},ne[B.id]=$);let V=$[H];return V===void 0&&(V=d(l()),$[H]=V),V}function d(L){const D=[],B=[],P=[];for(let H=0;H<t;H++)D[H]=0,B[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,D,B,P){const H=r.attributes,X=D.attributes;let z=0;const ne=B.getAttributes();for(const $ in ne)if(ne[$].location>=0){const j=H[$];let ve=X[$];if(ve===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ve=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ve=L.instanceColor)),j===void 0||j.attribute!==ve||ve&&j.data!==ve.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(L,D,B,P){const H={},X=D.attributes;let z=0;const ne=B.getAttributes();for(const $ in ne)if(ne[$].location>=0){let j=X[$];j===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));const ve={};ve.attribute=j,j&&j.data&&(ve.data=j.data),H[$]=ve,z++}r.attributes=H,r.attributesNum=z,r.index=P}function x(){const L=r.newAttributes;for(let D=0,B=L.length;D<B;D++)L[D]=0}function f(L){m(L,0)}function m(L,D){const B=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;B[L]=1,P[L]===0&&(n.enableVertexAttribArray(L),P[L]=1),H[L]!==D&&(n.vertexAttribDivisor(L,D),H[L]=D)}function _(){const L=r.newAttributes,D=r.enabledAttributes;for(let B=0,P=D.length;B<P;B++)D[B]!==L[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function E(L,D,B,P,H,X,z){z===!0?n.vertexAttribIPointer(L,D,B,H,X):n.vertexAttribPointer(L,D,B,P,H,X)}function M(L,D,B,P){x();const H=P.attributes,X=B.getAttributes(),z=D.defaultAttributeValues;for(const ne in X){const $=X[ne];if($.location>=0){let V=H[ne];if(V===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){const j=V.normalized,ve=V.itemSize,ze=e.get(V);if(ze===void 0)continue;const Y=ze.buffer,me=ze.type,be=ze.bytesPerElement,Ne=me===n.INT||me===n.UNSIGNED_INT||V.gpuType===ld;if(V.isInterleavedBufferAttribute){const ge=V.data,We=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Nt=V.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Oe=0;Oe<$.locationSize;Oe++)m($.location+Oe,ge.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Oe=0;Oe<$.locationSize;Oe++)f($.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Oe=0;Oe<$.locationSize;Oe++)E($.location+Oe,ve/$.locationSize,me,j,We*be,(Nt+ve/$.locationSize*Oe)*be,Ne)}else{if(V.isInstancedBufferAttribute){for(let ge=0;ge<$.locationSize;ge++)m($.location+ge,V.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ge=0;ge<$.locationSize;ge++)f($.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ge=0;ge<$.locationSize;ge++)E($.location+ge,ve/$.locationSize,me,j,ve*be,ve/$.locationSize*ge*be,Ne)}}else if(z!==void 0){const j=z[ne];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv($.location,j);break;case 3:n.vertexAttrib3fv($.location,j);break;case 4:n.vertexAttrib4fv($.location,j);break;default:n.vertexAttrib1fv($.location,j)}}}}_()}function R(){y();for(const L in i){const D=i[L];for(const B in D){const P=D[B];for(const H in P){const X=P[H];for(const z in X)u(X[z].object),delete X[z];delete P[H]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;const D=i[L.id];for(const B in D){const P=D[B];for(const H in P){const X=P[H];for(const z in X)u(X[z].object),delete X[z];delete P[H]}}delete i[L.id]}function v(L){for(const D in i){const B=i[D];for(const P in B){const H=B[P];if(H[L.id]===void 0)continue;const X=H[L.id];for(const z in X)u(X[z].object),delete X[z];delete H[L.id]}}}function S(L){for(const D in i){const B=i[D],P=L.isInstancedMesh===!0?L.id:0,H=B[P];if(H!==void 0){for(const X in H){const z=H[X];for(const ne in z)u(z[ne].object),delete z[ne];delete H[X]}delete B[P],Object.keys(B).length===0&&delete i[D]}}}function y(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function IE(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function PE(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ri&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Bn&&v!==Zn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Pe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:A}}function NE(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new us,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const _=r?0:i,E=_*4;let M=m.clippingState||null;l.value=M,M=u(g,d,E,p);for(let R=0;R!==E;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const x=h!==null?h.length:0;let f=null;if(x!==0){if(f=l.value,g!==!0||f===null){const m=p+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,M=p;E!==x;++E,M+=4)a.copy(h[E]).applyMatrix4(_,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}class Pd extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vg(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Or});r.uniforms.tEquirect.value=t;const a=new Se(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Ht),new yh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Op=256,DE=3,UE=20,t_=256,n_=16,FE=3,OE=new I,BE=new ye;class Yl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yh(1,10,null),this._boxMesh=new Se(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=OE}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(BE));const f=new yh(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Op,Cg(e))}_fromTexture(e,t){e.mapping===Xr||e.mapping===Ka?this._setSize(e.image.length===0?Op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Bp(e,!1,!1),i=Math.log2(e)-DE;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xr||e.mapping===Ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zE(),this._integrationMaterial=kE());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/n_);for(let a=0;a<=i;a++){const o=Yl.lodToRoughness(a,i);if(a>i-FE)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(t_*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=HE());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Bp(n,e,t){return new Pd(n,{minFilter:Ti,generateMipmaps:e,type:Ni,colorSpace:Vn,depthBuffer:t})}function So(n,e,t){return new ui({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Rn,blending:Or,depthTest:!1,depthWrite:!1})}function zE(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t_}u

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
	`)}function kE(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n_}},`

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
	`)}function HE(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UE}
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
	`)}function zp(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kp(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function GE(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Uc||p===Fc)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new Pd(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===Uc||p===Fc,x=p===Xr||p===Ka;if(g||x){let f=t.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Yl(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const _=d.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Yl(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===Uc?d.mapping=Xr:p===Fc&&(d.mapping=Ka),d}function l(d){let p=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function VE(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Br("WebGLRenderer: "+i+" extension not supported."),s}}}function WE(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const f in x)e.update(x[f],n.ARRAY_BUFFER)}function h(g){const x=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const _=x!==null?x.array.length:f.array.length/3-1,E=f.count>=65535?Ug:Dg,M=new E(Math.ceil(_/3)*6,1),R=M.array;if(x!==null){const v=x.array;m=x.version;for(let S=0,y=0;S<_;S+=3){const b=v[S+0],L=v[S+1],D=v[S+2];R[y++]=b,R[y++]=L,R[y++]=L,R[y++]=D,R[y++]=D,R[y++]=b}}else{m=f.version;for(let v=0,S=0;v<_;v+=3){const y=v+0,b=v+1,L=v+2;R[S++]=y,R[S++]=b,R[S++]=b,R[S++]=L,R[S++]=L,R[S++]=y}}M.version=m;const A=r.get(g);A&&e.remove(A),r.set(g,M)}function d(g){const x=r.get(g);if(x){const f=g.index;f!==null&&x.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function XE(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let x=0;for(let f=0;f<p;f++)x+=d[f];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $E(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qE(n,e,t){const i=new WeakMap,s=new vt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let y=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*R*4*h),v=new Lg(A,M,R,h);v.type=Zn,v.needsUpdate=!0;const S=E*4;for(let b=0;b<h;b++){const L=f[b],D=m[b],B=_[b],P=M*R*4*b;for(let H=0;H<L.count;H++){const X=H*S;p===!0&&(s.fromBufferAttribute(L,H),A[P+X+0]=s.x,A[P+X+1]=s.y,A[P+X+2]=s.z,A[P+X+3]=0),g===!0&&(s.fromBufferAttribute(D,H),A[P+X+4]=s.x,A[P+X+5]=s.y,A[P+X+6]=s.z,A[P+X+7]=0),x===!0&&(s.fromBufferAttribute(B,H),A[P+X+8]=s.x,A[P+X+9]=s.y,A[P+X+10]=s.z,A[P+X+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new He(M,R)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function KE(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const YE={[og]:"LINEAR_TONE_MAPPING",[lg]:"REINHARD_TONE_MAPPING",[cg]:"CINEON_TONE_MAPPING",[ug]:"ACES_FILMIC_TONE_MAPPING",[dg]:"AGX_TONE_MAPPING",[fg]:"NEUTRAL_TONE_MAPPING",[hg]:"CUSTOM_TONE_MAPPING"};function ZE(n,e,t,i,s,r){const a=new Ci(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Yt;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));const h=new cy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Se(u,h),p=new Cd(-1,1,1,-1,0,1);let g=null,x=null,f=!1,m,_=null,E=[],M=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let v=0;v<E.length;v++){const S=E[v];S.setSize&&S.setSize(R,A)}},this.setEffects=function(R){E=R,M=E.length>0&&E[0].isRenderPass===!0;const A=a.width,v=a.height;E.length>0&&o===null&&(o=new Ci(A,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(A,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&E.some(y=>y.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Kr(A,v),r===!0&&(c.format=ps,c.type=$r)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let y=0;y<E.length;y++){const b=E[y];b.setSize&&b.setSize(A,v),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(R,A){if(f||R.toneMapping===Yi&&E.length===0)return!1;if(_=A,A!==null){const v=A.width,S=A.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return M===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=Yi,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=m,f=!0;let v=a,S=o;for(let y=0;y<E.length;y++){const b=E[y];b.enabled!==!1&&(b.render(R,S,v,A),b.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(g!==R.outputColorSpace||x!==R.toneMapping){g=R.outputColorSpace,x=R.toneMapping,h.defines={},tt.getTransfer(g)===_t&&(h.defines.SRGB_TRANSFER="");const y=YE[x];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(_),R.render(d,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const i_=new Xt,s_=new Kr(1,1),r_=new Xg(1),a_=new Lg,o_=new OM,l_=new Vg,Hp=[],Gp=[],Vp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function ra(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dc(n,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function JE(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function QE(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function e1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function t1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),Kt(t,i)}}function n1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),Kt(t,i)}}function i1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,i))return;Vp.set(i),n.uniformMatrix4fv(this.addr,!1,Vp),Kt(t,i)}}function s1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function a1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function l1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function c1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function u1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function h1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function fc(n){return n.version===0&&(n.compareFunction=Tg,n.needsUpdate=!0),n}function d1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fc(s_):r=i_,t.setTexture2D(e||r,s)}function f1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||o_,s)}function p1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fc(r_):r=l_,t.setTextureCube(e||r,s)}function m1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||a_,s)}function g1(n){switch(n){case 5126:return JE;case 35664:return jE;case 35665:return QE;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return l1;case 36294:return c1;case 36295:return u1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function _1(n,e){n.uniform1fv(this.addr,e)}function x1(n,e){const t=ra(e,this.size,2);n.uniform2fv(this.addr,t)}function v1(n,e){const t=ra(e,this.size,3);n.uniform3fv(this.addr,t)}function M1(n,e){const t=ra(e,this.size,4);n.uniform4fv(this.addr,t)}function y1(n,e){const t=ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function S1(n,e){const t=ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b1(n,e){const t=ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function E1(n,e){n.uniform1iv(this.addr,e)}function A1(n,e){n.uniform2iv(this.addr,e)}function T1(n,e){n.uniform3iv(this.addr,e)}function w1(n,e){n.uniform4iv(this.addr,e)}function R1(n,e){n.uniform1uiv(this.addr,e)}function C1(n,e){n.uniform2uiv(this.addr,e)}function L1(n,e){n.uniform3uiv(this.addr,e)}function I1(n,e){n.uniform4uiv(this.addr,e)}function P1(n,e,t){const i=this.cache,s=e.length,r=dc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fc(s_):a=i_;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function N1(n,e,t){const i=this.cache,s=e.length,r=dc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||o_,r[a])}function D1(n,e,t){const i=this.cache,s=e.length,r=dc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fc(r_):a=l_;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function U1(n,e,t){const i=this.cache,s=e.length,r=dc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||a_,r[a])}function F1(n){switch(n){case 5126:return _1;case 35664:return x1;case 35665:return v1;case 35666:return M1;case 35674:return y1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return E1;case 35667:case 35671:return A1;case 35668:case 35672:return T1;case 35669:case 35673:return w1;case 5125:return R1;case 36294:return C1;case 36295:return L1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}class O1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=g1(t.type)}}class B1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F1(t.type)}}class z1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const hu=/(\w+)(\])?(\[|\.)?/g;function $p(n,e){n.seq.push(e),n.map[e.id]=e}function k1(n,e,t){const i=n.name,s=i.length;for(hu.lastIndex=0;;){const r=hu.exec(i),a=hu.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$p(t,c===void 0?new O1(o,n,e):new B1(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new z1(o),$p(t,h)),t=h}}}class wl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);k1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function qp(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const H1=37297;let G1=0;function V1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Kp=new $e;function W1(n){tt._getMatrix(Kp,tt.workingColorSpace,n);const e=`mat3( ${Kp.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Vl:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yp(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+V1(n.getShaderSource(e),o)}else return r}function X1(n,e){const t=W1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $1={[og]:"Linear",[lg]:"Reinhard",[cg]:"Cineon",[ug]:"ACESFilmic",[dg]:"AgX",[fg]:"Neutral",[hg]:"Custom"};function q1(n,e){const t=$1[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cl=new I;function K1(){tt.getLuminanceCoefficients(cl);const n=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function Z1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wa(n){return n!==""}function Zp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(n){return n.replace(j1,Q1)}function Q1(n,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sh(t)}const eA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(n){return n.replace(eA,tA)}function tA(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const nA={[Ia]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function iA(n){return nA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sA={[Ka]:"ENVMAP_MODE_REFRACTION"};function rA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const aA={[ag]:"ENVMAP_BLENDING_MULTIPLY",[Jv]:"ENVMAP_BLENDING_MIX",[jv]:"ENVMAP_BLENDING_ADD"};function oA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aA[n.combine]||"ENVMAP_BLENDING_NONE"}function lA(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=iA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rA(t),h=oA(t),d=Y1(t),p=Z1(r),g=s.createProgram();let x,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),f.length>0&&(f+=`
`)):(x=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),f=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Yi?q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,X1("linearToOutputTexel",t.outputColorSpace),K1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),a=Sh(a),a=Zp(a,t),a=Jp(a,t),o=Sh(o),o=Zp(o,t),o=Jp(o,t),a=jp(a),o=jp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=m+x+a,E=m+f+o,M=qp(s,s.VERTEX_SHADER,_),R=qp(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(b){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(R)||"",P=L.trim(),H=D.trim(),X=B.trim();let z=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,R);else{const $=Yp(s,M,"vertex"),V=Yp(s,R,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+$+`
`+V)}else P!==""?Pe("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(ne=!1);ne&&(b.diagnostics={runnable:z,programLog:P,vertexShader:{log:H,prefix:x},fragmentShader:{log:X,prefix:f}})}s.deleteShader(M),s.deleteShader(R),v=new wl(s,g),S=J1(s,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,H1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}let cA=0;class uA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new hA(e),t.set(e,i)),i}}class hA{constructor(e){this.id=cA++,this.code=e,this.usedTimes=0}}function dA(n){return n===ir||n===kl||n===Hl}function fA(n,e,t,i,s,r){const a=new Ig,o=new uA,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,y,b,L,D){const B=b.fog,P=L.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||H,X),ne=d[v.type];let $=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&Pe("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));const V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=V!==void 0?V.length:0;let ve=0;P.morphAttributes.position!==void 0&&(ve=1),P.morphAttributes.normal!==void 0&&(ve=2),P.morphAttributes.color!==void 0&&(ve=3);let ze,Y,me,be;if(ne){const _e=Ei[ne];ze=_e.vertexShader,Y=_e.fragmentShader}else{ze=v.vertexShader,Y=v.fragmentShader;const _e=o.getVertexShaderStage(v),gt=o.getFragmentShaderStage(v);o.update(v,_e,gt),me=_e.id,be=gt.id}const Ne=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,Oe=!!v.map,Xe=!!v.matcap,je=!!z,De=je&&z.isPMREMTexture===!0,At=!!v.aoMap,zt=!!v.lightMap,sn=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,Dn=!!v.displacementMap,Ft=!!v.emissiveMap,xn=!!v.metalnessMap,Ln=!!v.roughnessMap,vn=v.anisotropy>0,F=v.clearcoat>0,Mn=v.diffuseRoughness>0,Ct=v.dispersion>0,ke=v.retroreflectivity>0,ie=v.iridescence>0,dt=v.sheen>0,Le=v.transmission>0,Be=vn&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,se=Mn&&!!v.diffuseRoughnessMap,Q=ie&&!!v.iridescenceMap,oe=ie&&!!v.iridescenceThicknessMap,fe=dt&&!!v.sheenColorMap,K=dt&&!!v.sheenRoughnessMap,Z=!!v.specularMap,ce=!!v.specularColorMap,N=!!v.specularIntensityMap,J=Le&&!!v.transmissionMap,q=Le&&!!v.thicknessMap,ue=!!v.gradientMap,ae=!!v.alphaMap,le=v.alphaTest>0,Ie=!!v.alphaHash,Qe=!!v.extensions;let re=Yi;v.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(re=n.toneMapping);const Ue=De?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ze={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:Y,defines:v.defines,customVertexShaderID:me,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:Xe,envMap:je,envMapMode:je&&z.mapping,envMapPMREM:De,envMapMaxLod:De?Ue.length-1:null,envMapSize:De?Ue[0].width:null,aoMap:At,lightMap:zt,bumpMap:sn,normalMap:Tt,displacementMap:Dn,emissiveMap:Ft,normalMapObjectSpace:Tt&&v.normalMapType===rM,normalMapTangentSpace:Tt&&v.normalMapType===xh,packedNormalMap:Tt&&v.normalMapType===xh&&dA(v.normalMap.format),metalnessMap:xn,roughnessMap:Ln,anisotropy:vn,anisotropyMap:Be,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Mn,diffuseRoughnessMap:se,dispersion:Ct,retroreflection:ke,iridescence:ie,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:dt,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ce,specularIntensityMap:N,transmission:Le,transmissionMap:J,thicknessMap:q,gradientMap:ue,opaque:v.transparent===!1&&v.blending===Zs&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:Ie,combine:v.combine,mapUv:Oe&&p(v.map.channel),aoMapUv:At&&p(v.aoMap.channel),lightMapUv:zt&&p(v.lightMap.channel),bumpMapUv:sn&&p(v.bumpMap.channel),normalMapUv:Tt&&p(v.normalMap.channel),displacementMapUv:Dn&&p(v.displacementMap.channel),emissiveMapUv:Ft&&p(v.emissiveMap.channel),metalnessMapUv:xn&&p(v.metalnessMap.channel),roughnessMapUv:Ln&&p(v.roughnessMap.channel),anisotropyMapUv:Be&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(v.sheenRoughnessMap.channel),specularMapUv:Z&&p(v.specularMap.channel),specularColorMapUv:ce&&p(v.specularColorMap.channel),specularIntensityMapUv:N&&p(v.specularIntensityMap.channel),transmissionMapUv:J&&p(v.transmissionMap.channel),thicknessMapUv:q&&p(v.thicknessMap.channel),alphaMapUv:ae&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Tt||vn),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Oe||ae),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&v.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const y in v.defines)S.push(y),S.push(v.defines[y]);return v.isRawShaderMaterial===!1&&(f(S,v),m(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function f(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const S=d[v.type];let y;if(S){const b=Ei[S];y=ay.clone(b.uniforms)}else y=v.uniforms;return y}function E(v,S){let y=u.get(S);return y!==void 0?++y.usedTimes:(y=new lA(n,S,v,s),c.push(y),u.set(S,y)),y}function M(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function pA(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function mA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function em(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tm(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,x,f,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=g,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=f,_.group=m),e++,_}function l(d,p,g,x,f,m,_){_.reversedDepth===!0&&(f=-f);const E=o(d,p,g,x,f,m);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,p,g,x,f,m){const _=o(d,p,g,x,f,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,p){t.length>1&&t.sort(d||mA),i.length>1&&i.sort(p||em),s.length>1&&s.sort(p||em)}function h(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function gA(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new tm,n.set(i,[a])):s>=r.length?(a=new tm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _A(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ye};break;case"SpotLight":t={position:new I,direction:new I,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function xA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let vA=0;function MA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yA(n){const e=new _A,t=xA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,r=new qe,a=new qe;function o(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,_=0,E=0,M=0,R=0,A=0,v=0,S=0,y=0,b=0;c.sort(MA);for(let D=0,B=c.length;D<B;D++){const P=c[D],H=P.color,X=P.intensity,z=P.distance;let ne=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ir?ne=P.shadow.map.texture:ne=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=H.r*X,h+=H.g*X,d+=H.b*X;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],X);b++}else if(P.isSunLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=ne;const ve=V.getViewportCount();for(let ze=0;ze<ve;ze++)i.sunShadowMatrix[x+ze]=V.getMatrix(ze),i.sunShadowCascade[x+ze]=V._cascadeData[ze];x+=ve,g++}i.sun[p]=$,p++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=ne,i.directionalShadowMatrix[f]=P.shadow.matrix,R++}i.directional[f]=$,f++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(H).multiplyScalar(X),$.distance=z,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[_]=$;const V=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,V.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[_]=V.matrix,P.castShadow){const j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=ne,v++}_++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(H).multiplyScalar(X),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=$,E++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const V=P.shadow,j=t.get(P);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=ne,i.pointShadowMatrix[m]=P.shadow.matrix,A++}i.point[m]=$,m++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(X),$.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[M]=$,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const L=i.hash;(L.sunLength!==p||L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==E||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==R||L.numPointShadows!==A||L.numSpotShadows!==v||L.numSpotMaps!==S||L.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=f,i.spot.length=_,i.rectArea.length=E,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-y,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,L.sunLength=p,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=E,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=R,L.numPointShadows=A,L.numSpotShadows=v,L.numSpotMaps=S,L.numLightProbes=b,i.version=vA++)}function l(c,u){let h=0,d=0,p=0,g=0,x=0,f=0;const m=u.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){const M=c[_];if(M.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const R=i.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const R=i.hemi[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function nm(n){const e=new yA(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function SA(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new nm(n),e.set(s,[o])):r>=a.length?(o=new nm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const bA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EA=`uniform sampler2D shadow_pass;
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
}`,AA=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],TA=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],im=new qe,va=new I,du=new I;function wA(n,e,t){let i=new to;const s=new He,r=new He,a=new vt,o=new uy,l=new hy,c={},u=t.maxTextureSize,h={[Ss]:Rn,[Rn]:Ss,[Tn]:Tn},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:bA,fragmentShader:EA}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Se(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let m=this.type;this.render=function(A,v,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===od&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);const y=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Or),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=m!==this.type;B&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=A.length;P<H;P++){const X=A[P],z=X.shadow;if(z===void 0){Pe("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const ne=z.getFrameExtents();s.multiply(ne),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,z.mapSize.y=r.y));const $=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ea){if(X.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ci(s.x,s.y,{format:ir,type:Ni,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new Kr(s.x,s.y,Zn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=bs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$t,z.map.depthTexture.magFilter=$t}else X.isPointLight?(z.map=new Pd(s.x),z.map.depthTexture=new Xg(s.x,Pi)):(z.map=new Ci(s.x,s.y),z.map.depthTexture=new Kr(s.x,s.y,Pi)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=bs,this.type===Ia?(z.map.depthTexture.compareFunction=$?Ag:Eg,z.map.depthTexture.minFilter=Ht,z.map.depthTexture.magFilter=Ht):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$t,z.map.depthTexture.magFilter=$t);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,S);const j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let ve=0;ve<V;ve++){const ze=z.getCamera(ve);if(X.isPointLight){const Y=z.camera,me=z.matrix,be=X.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),va.setFromMatrixPosition(X.matrixWorld),Y.position.copy(va),du.copy(Y.position),du.add(AA[ve]),Y.up.copy(TA[ve]),Y.lookAt(du),Y.updateMatrixWorld(),me.makeTranslation(-va.x,-va.y,-va.z),im.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(im,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(z.map),n.clear());const Y=z.getViewport(ve);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=z.getFrustum(ve),M(v,S,ze,X,j,this.type)}z.isPointLightShadow!==!0&&this.type===Ea&&_(z,S),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(y,b,L)};function _(A,v){const S=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ci(s.x,s.y,{format:ir,type:Ni}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,S,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,S,p,x,null)}function E(A,v,S,y){let b=null;const L=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)b=L;else if(b=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=b.uuid,B=v.uuid;let P=c[D];P===void 0&&(P={},c[D]=P);let H=P[B];H===void 0&&(H=b.clone(),P[B]=H,v.addEventListener("dispose",R)),b=H}if(b.visible=v.visible,b.wireframe=v.wireframe,y===Ea?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:h[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=n.properties.get(b);D.light=S}return b}function M(A,v,S,y,b,L){if(A.visible===!1)return;if(A.layers.test(b)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===Ea)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const P=e.update(A),H=A.material;if(Array.isArray(H)){const X=P.groups;for(let z=0,ne=X.length;z<ne;z++){const $=X[z],V=H[$.materialIndex];if(V&&V.visible){const j=E(A,V,y,L);A.onBeforeShadow(n,A,v,S,P,j,$),n.renderBufferDirect(S,null,P,j,A,$),A.onAfterShadow(n,A,v,S,P,j,$)}}}else if(H.visible){const X=E(A,H,y,L);A.onBeforeShadow(n,A,v,S,P,X,null),n.renderBufferDirect(S,null,P,X,A,null),A.onAfterShadow(n,A,v,S,P,X,null)}}const B=A.children;for(let P=0,H=B.length;P<H;P++)M(B[P],v,S,y,b,L)}function R(A){A.target.removeEventListener("dispose",R);for(const S in c){const y=c[S],b=A.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function RA(n,e){function t(){let N=!1;const J=new vt;let q=null;const ue=new vt(0,0,0,0);return{setMask:function(ae){q!==ae&&!N&&(n.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){N=ae},setClear:function(ae,le,Ie,Qe,re){re===!0&&(ae*=Qe,le*=Qe,Ie*=Qe),J.set(ae,le,Ie,Qe),ue.equals(J)===!1&&(n.clearColor(ae,le,Ie,Qe),ue.copy(J))},reset:function(){N=!1,q=null,ue.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,q=null,ue=null,ae=null;return{setReversed:function(le){if(J!==le){const Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),J=le;const Qe=ae;ae=null,this.setClear(Qe)}},getReversed:function(){return J},setTest:function(le){le?ge(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(le){q!==le&&!N&&(n.depthMask(le),q=le)},setFunc:function(le){if(J&&(le=gM[le]),ue!==le){switch(le){case Du:n.depthFunc(n.NEVER);break;case Uu:n.depthFunc(n.ALWAYS);break;case Fu:n.depthFunc(n.LESS);break;case qa:n.depthFunc(n.LEQUAL);break;case Ou:n.depthFunc(n.EQUAL);break;case Bu:n.depthFunc(n.GEQUAL);break;case zu:n.depthFunc(n.GREATER);break;case ku:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=le}},setLocked:function(le){N=le},setClear:function(le){ae!==le&&(ae=le,J&&(le=1-le),n.clearDepth(le))},reset:function(){N=!1,q=null,ue=null,ae=null,J=!1}}}function s(){let N=!1,J=null,q=null,ue=null,ae=null,le=null,Ie=null,Qe=null,re=null;return{setTest:function(Ue){N||(Ue?ge(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ue){J!==Ue&&!N&&(n.stencilMask(Ue),J=Ue)},setFunc:function(Ue,Ze,_e){(q!==Ue||ue!==Ze||ae!==_e)&&(n.stencilFunc(Ue,Ze,_e),q=Ue,ue=Ze,ae=_e)},setOp:function(Ue,Ze,_e){(le!==Ue||Ie!==Ze||Qe!==_e)&&(n.stencilOp(Ue,Ze,_e),le=Ue,Ie=Ze,Qe=_e)},setLocked:function(Ue){N=Ue},setClear:function(Ue){re!==Ue&&(n.clearStencil(Ue),re=Ue)},reset:function(){N=!1,J=null,q=null,ue=null,ae=null,le=null,Ie=null,Qe=null,re=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,g=[],x=null,f=!1,m=null,_=null,E=null,M=null,R=null,A=null,v=null,S=new ye(0,0,0),y=0,b=!1,L=null,D=null,B=null,P=null,H=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ne=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec($)[1]),z=ne>=1):$.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=ne>=2);let V=null,j={};const ve=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),Y=new vt().fromArray(ve),me=new vt().fromArray(ze);function be(N,J,q,ue){const ae=new Uint8Array(4),le=n.createTexture();n.bindTexture(N,le),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<q;Ie++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(J+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return le}const Ne={};Ne[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(qa),sn(!1),Tt(Gf),ge(n.CULL_FACE),At(Or);function ge(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function We(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Nt(N,J){return d[N]!==J?(n.bindFramebuffer(N,J),d[N]=J,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=J),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Oe(N,J){let q=g,ue=!1;if(N){q=p.get(J),q===void 0&&(q=[],p.set(J,q));const ae=N.textures;if(q.length!==ae.length||q[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Ie=ae.length;le<Ie;le++)q[le]=n.COLOR_ATTACHMENT0+le;q.length=ae.length,ue=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ue=!0);ue&&n.drawBuffers(q)}function Xe(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const je={[Rr]:n.FUNC_ADD,[Dv]:n.FUNC_SUBTRACT,[Uv]:n.FUNC_REVERSE_SUBTRACT};je[Fv]=n.MIN,je[Ov]=n.MAX;const De={[Bv]:n.ZERO,[zv]:n.ONE,[kv]:n.SRC_COLOR,[sg]:n.SRC_ALPHA,[$v]:n.SRC_ALPHA_SATURATE,[Wv]:n.DST_COLOR,[Gv]:n.DST_ALPHA,[Hv]:n.ONE_MINUS_SRC_COLOR,[rg]:n.ONE_MINUS_SRC_ALPHA,[Xv]:n.ONE_MINUS_DST_COLOR,[Vv]:n.ONE_MINUS_DST_ALPHA,[qv]:n.CONSTANT_COLOR,[Kv]:n.ONE_MINUS_CONSTANT_COLOR,[Yv]:n.CONSTANT_ALPHA,[Zv]:n.ONE_MINUS_CONSTANT_ALPHA};function At(N,J,q,ue,ae,le,Ie,Qe,re,Ue){if(N===Or){f===!0&&(We(n.BLEND),f=!1);return}if(f===!1&&(ge(n.BLEND),f=!0),N!==Nv){if(N!==m||Ue!==b){if((_!==Rr||R!==Rr)&&(n.blendEquation(n.FUNC_ADD),_=Rr,R=Rr),Ue)switch(N){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case Vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ve("WebGLState: Invalid blending: ",N);break}else switch(N){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vf:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",N);break}E=null,M=null,A=null,v=null,S.set(0,0,0),y=0,m=N,b=Ue}return}ae=ae||J,le=le||q,Ie=Ie||ue,(J!==_||ae!==R)&&(n.blendEquationSeparate(je[J],je[ae]),_=J,R=ae),(q!==E||ue!==M||le!==A||Ie!==v)&&(n.blendFuncSeparate(De[q],De[ue],De[le],De[Ie]),E=q,M=ue,A=le,v=Ie),(Qe.equals(S)===!1||re!==y)&&(n.blendColor(Qe.r,Qe.g,Qe.b,re),S.copy(Qe),y=re),m=N,b=!1}function zt(N,J){N.side===Tn?We(n.CULL_FACE):ge(n.CULL_FACE);let q=N.side===Rn;J&&(q=!q),sn(q),N.blending===Zs&&N.transparent===!1?At(Or):At(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ue=N.stencilWrite;o.setTest(ue),ue&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function sn(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function Tt(N){N!==Iv?(ge(n.CULL_FACE),N!==D&&(N===Gf?n.cullFace(n.BACK):N===Pv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),D=N}function Dn(N){N!==B&&(z&&n.lineWidth(N),B=N)}function Ft(N,J,q){N?(ge(n.POLYGON_OFFSET_FILL),(P!==J||H!==q)&&(P=J,H=q,a.getReversed()&&(J=-J,q=-q),n.polygonOffset(J,q))):We(n.POLYGON_OFFSET_FILL)}function xn(N){N?ge(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Ln(N){N===void 0&&(N=n.TEXTURE0+X-1),V!==N&&(n.activeTexture(N),V=N)}function vn(N,J,q){q===void 0&&(V===null?q=n.TEXTURE0+X-1:q=V);let ue=j[q];ue===void 0&&(ue={type:void 0,texture:void 0},j[q]=ue),(ue.type!==N||ue.texture!==J)&&(V!==q&&(n.activeTexture(q),V=q),n.bindTexture(N,J||Ne[N]),ue.type=N,ue.texture=J)}function F(){const N=j[V];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Mn(){try{n.compressedTexImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function ke(){try{n.texSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function ie(){try{n.texSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Be(){try{n.texStorage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function C(){try{n.texStorage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function T(){try{n.texImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function k(){try{n.texImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function se(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function Q(N,J){h[N]!==J&&(n.pixelStorei(N,J),h[N]=J)}function oe(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function fe(N){me.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function K(N,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ue=q.get(N);ue===void 0&&(ue=n.getUniformBlockIndex(J,N.name),n.uniformBlockBinding(J,ue,ue),q.set(N,ue))}function Z(N,J,q){const ae=c.get(J).get(N);l[ae]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,q),l[ae]=q)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,j={},d={},l={},p=new WeakMap,g=[],x=null,f=!1,m=null,_=null,E=null,M=null,R=null,A=null,v=null,S=new ye(0,0,0),y=0,b=!1,L=null,D=null,B=null,P=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:We,bindFramebuffer:Nt,drawBuffers:Oe,useProgram:Xe,setBlending:At,setMaterial:zt,setFlipSided:sn,setCullFace:Tt,setLineWidth:Dn,setPolygonOffset:Ft,setScissorTest:xn,activeTexture:Ln,bindTexture:vn,unbindTexture:F,compressedTexImage2D:Mn,compressedTexImage3D:Ct,texImage2D:T,texImage3D:k,pixelStorei:Q,getParameter:se,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Be,texStorage3D:C,texSubImage2D:ke,texSubImage3D:ie,compressedTexSubImage2D:dt,compressedTexSubImage3D:Le,scissor:oe,viewport:fe,reset:ce}}function CA(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return f?new OffscreenCanvas(C,T):Qa("canvas")}function _(C,T,k){let se=1;const Q=Be(C);if((Q.width>k||Q.height>k)&&(se=k/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const oe=Math.floor(se*Q.width),fe=Math.floor(se*Q.height);d===void 0&&(d=m(oe,fe));const K=T?m(oe,fe):d;return K.width=oe,K.height=fe,K.getContext("2d").drawImage(C,0,0,oe,fe),Pe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+fe+")."),K}else return"data"in C&&Pe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function E(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,T,k,se,Q,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8),k===n.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),k===n.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),T===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),k===n.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),k===n.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){const Z=oe?Vl:tt.getTransfer(Q);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=Z===_t?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),k===n.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(C,T){let k;return C?T===null||T===Pi||T===$r?k=n.DEPTH24_STENCIL8:T===Zn?k=n.DEPTH32F_STENCIL8:T===Ya&&(k=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pi||T===$r?k=n.DEPTH_COMPONENT24:T===Zn?k=n.DEPTH_COMPONENT32F:T===Ya&&(k=n.DEPTH_COMPONENT16),k}function S(C,T){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==$t&&C.minFilter!==Ht?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function y(C){const T=new WeakRef(C);i.get(C).__ref=T,g.add(T),x.register(C,T,T)}function b(C){const T=i.get(C).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function L(C){B(C.target)}function D(C){P(C.target)}function B(C){C.removeEventListener("dispose",L),b(C),X(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function P(C){C.removeEventListener("dispose",D),b(C),ne(C)}function H(){for(const C of g){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):B(T))}g.clear(),h.clear()}function X(C){const T=i.get(C);if(T.__webglInit===void 0)return;const k=C.source,se=p.get(k);if(se){const Q=se[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(C),Object.keys(se).length===0&&p.delete(k)}i.remove(C)}function z(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const k=C.source,se=p.get(k);delete se[T.__cacheKey],a.memory.textures--}function ne(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const k=C.depthTexture;if(k&&k.renderTarget===C&&B(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let oe=0;oe<T.__webglFramebuffer[Q].length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[Q][oe]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=C.textures;for(let Q=0,oe=se.length;Q<oe;Q++){const fe=i.get(se[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(se[Q])}i.remove(C)}let $=0;function V(){$=0}function j(){return $}function ve(C){$=C}function ze(){const C=$;return C>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function Y(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function me(C,T){const k=i.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const se=C.image;if(se===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+T)}function be(C,T){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){zt(k,C,T);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+T)}function Ne(C,T){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){zt(k,C,T);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+T)}function ge(C,T){const k=i.get(C);if(C.version>0&&k.__version!==C.version){sn(k,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+T)}const We={[nr]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},Nt={[$t]:n.NEAREST,[mg]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[Ht]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},Oe={[oM]:n.NEVER,[Tg]:n.ALWAYS,[lM]:n.LESS,[Eg]:n.LEQUAL,[cM]:n.EQUAL,[Ag]:n.GEQUAL,[uM]:n.GREATER,[hM]:n.NOTEQUAL};function Xe(C,T){if(T.type===Zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ht||T.magFilter===yl||T.magFilter===Aa||T.magFilter===Ti||T.minFilter===Ht||T.minFilter===yl||T.minFilter===Aa||T.minFilter===Ti)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,We[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,We[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,We[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Nt[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Nt[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==Aa&&T.minFilter!==Ti||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function je(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",L),y(T));const se=T.source;let Q=p.get(se);Q===void 0&&(Q={},p.set(se,Q));const oe=Y(T);if(oe!==C.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[oe].usedTimes++;const fe=Q[C.__cacheKey];fe!==void 0&&(Q[C.__cacheKey].usedTimes--,fe.usedTimes===0&&z(T)),C.__cacheKey=oe,C.__webglTexture=Q[oe].texture}return k}function De(C,T,k){return Math.floor(Math.floor(C/k)/T)}function At(C,T,k,se){const oe=C.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,k,se,T.data);else{oe.sort((N,J)=>N.start-J.start);let fe=0;for(let N=1;N<oe.length;N++){const J=oe[fe],q=oe[N],ue=J.start+J.count,ae=De(q.start,T.width,4),le=De(J.start,T.width,4);q.start<=ue+1&&ae===le&&De(q.start+q.count-1,T.width,4)===ae?J.count=Math.max(J.count,q.start+q.count-J.start):(++fe,oe[fe]=q)}oe.length=fe+1;const K=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let N=0,J=oe.length;N<J;N++){const q=oe[N],ue=Math.floor(q.start/4),ae=Math.ceil(q.count/4),le=ue%T.width,Ie=Math.floor(ue/T.width),Qe=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,le,Ie,Qe,re,k,se,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function zt(C,T,k){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);const Q=je(C,T),oe=T.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+k);const fe=i.get(oe);if(oe.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const re=tt.getPrimaries(tt.workingColorSpace),Ue=T.colorSpace===fs?null:tt.getPrimaries(T.colorSpace),Ze=T.colorSpace===fs||re===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=_(T.image,!1,s.maxTextureSize);Z=Le(T,Z);const ce=r.convert(T.format,T.colorSpace),N=r.convert(T.type);let J=A(T.internalFormat,ce,N,T.normalized,T.colorSpace,T.isVideoTexture);Xe(se,T);let q;const ue=T.mipmaps,ae=T.isVideoTexture!==!0,le=fe.__version===void 0||Q===!0,Ie=oe.dataReady,Qe=S(T,Z);if(T.isDepthTexture)J=v(T.format===ps,T.type),le&&(ae?t.texStorage2D(n.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,N,null));else if(T.isDataTexture)if(ue.length>0){ae&&le&&t.texStorage2D(n.TEXTURE_2D,Qe,J,ue[0].width,ue[0].height);for(let re=0,Ue=ue.length;re<Ue;re++)q=ue[re],ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,q.width,q.height,ce,N,q.data):t.texImage2D(n.TEXTURE_2D,re,J,q.width,q.height,0,ce,N,q.data);T.generateMipmaps=!1}else ae?(le&&t.texStorage2D(n.TEXTURE_2D,Qe,J,Z.width,Z.height),Ie&&At(T,Z,ce,N)):t.texImage2D(n.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,N,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,J,ue[0].width,ue[0].height,Z.depth);for(let re=0,Ue=ue.length;re<Ue;re++)if(q=ue[re],T.format!==ri)if(ce!==null)if(ae){if(Ie)if(T.layerUpdates.size>0){const Ze=Fp(q.width,q.height,T.format,T.type);for(const _e of T.layerUpdates){const gt=q.data.subarray(_e*Ze/q.data.BYTES_PER_ELEMENT,(_e+1)*Ze/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,_e,q.width,q.height,1,ce,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,Z.depth,ce,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,J,q.width,q.height,Z.depth,0,q.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,Z.depth,ce,N,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,J,q.width,q.height,Z.depth,0,ce,N,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(n.TEXTURE_2D,Qe,J,ue[0].width,ue[0].height);for(let re=0,Ue=ue.length;re<Ue;re++)q=ue[re],T.format!==ri?ce!==null?ae?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(n.TEXTURE_2D,re,J,q.width,q.height,0,q.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,q.width,q.height,ce,N,q.data):t.texImage2D(n.TEXTURE_2D,re,J,q.width,q.height,0,ce,N,q.data)}else if(T.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,J,Z.width,Z.height,Z.depth),Ie)if(T.layerUpdates.size>0){const re=Fp(Z.width,Z.height,T.format,T.type);for(const Ue of T.layerUpdates){const Ze=Z.data.subarray(Ue*re/Z.data.BYTES_PER_ELEMENT,(Ue+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,Z.width,Z.height,1,ce,N,Ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,N,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,ce,N,Z.data);else if(T.isData3DTexture)ae?(le&&t.texStorage3D(n.TEXTURE_3D,Qe,J,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,N,Z.data)):t.texImage3D(n.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,ce,N,Z.data);else if(T.isFramebufferTexture){if(le)if(ae)t.texStorage2D(n.TEXTURE_2D,Qe,J,Z.width,Z.height);else{let re=Z.width,Ue=Z.height;for(let Ze=0;Ze<Qe;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,J,re,Ue,0,ce,N,null),re>>=1,Ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),h.add(T),re.onpaint=Ue=>{const Ze=Ue.changedElements;for(const _e of h)Ze.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{const Ze=n.RGBA,_e=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ze,_e,gt,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&le){const re=Be(ue[0]);t.texStorage2D(n.TEXTURE_2D,Qe,J,re.width,re.height)}for(let re=0,Ue=ue.length;re<Ue;re++)q=ue[re],ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ce,N,q):t.texImage2D(n.TEXTURE_2D,re,J,ce,N,q);T.generateMipmaps=!1}else if(ae){if(le){const re=Be(Z);t.texStorage2D(n.TEXTURE_2D,Qe,J,re.width,re.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,N,Z)}else t.texImage2D(n.TEXTURE_2D,0,J,ce,N,Z);E(T)&&T.mipmapsAutoUpdate===!0&&M(se),fe.__version=oe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function sn(C,T,k){if(T.image.length!==6)return;const se=je(C,T),Q=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);const oe=i.get(Q);if(Q.version!==oe.__version||se===!0){t.activeTexture(n.TEXTURE0+k);const fe=tt.getPrimaries(tt.workingColorSpace),K=T.colorSpace===fs?null:tt.getPrimaries(T.colorSpace),Z=T.colorSpace===fs||fe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const ce=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,J=[];for(let _e=0;_e<6;_e++)!ce&&!N?J[_e]=_(T.image[_e],!0,s.maxCubemapSize):J[_e]=N?T.image[_e].image:T.image[_e],J[_e]=Le(T,J[_e]);const q=J[0],ue=r.convert(T.format,T.colorSpace),ae=r.convert(T.type);let le=A(T.internalFormat,ue,ae,T.normalized,T.colorSpace);const Ie=T.isVideoTexture!==!0,Qe=oe.__version===void 0||se===!0,re=Q.dataReady;let Ue=S(T,q);Xe(n.TEXTURE_CUBE_MAP,T);let Ze;if(T.isDepthTexture){if(le=v(T.format===ps,T.type),Qe)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,q.width,q.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,q.width,q.height,0,ue,ae,null)}else if(ce){Ie&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,le,q.width,q.height);for(let _e=0;_e<6;_e++){Ze=J[_e].mipmaps;for(let gt=0;gt<Ze.length;gt++){const Zt=Ze[gt];T.format!==ri?ue!==null?Ie?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,0,0,Zt.width,Zt.height,ue,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,le,Zt.width,Zt.height,0,Zt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,0,0,Zt.width,Zt.height,ue,ae,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,le,Zt.width,Zt.height,0,ue,ae,Zt.data)}}}else{if(Ze=T.mipmaps,Ie&&Qe){Ze.length>0&&Ue++;const _e=Be(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,le,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(N){Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,J[_e].width,J[_e].height,ue,ae,J[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,J[_e].width,J[_e].height,0,ue,ae,J[_e].data);for(let gt=0;gt<Ze.length;gt++){const ns=Ze[gt].image[_e].image;Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,0,0,ns.width,ns.height,ue,ae,ns.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,le,ns.width,ns.height,0,ue,ae,ns.data)}}else{Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,ae,J[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,ue,ae,J[_e]);for(let gt=0;gt<Ze.length;gt++){const Zt=Ze[gt];Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,0,0,ue,ae,Zt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,le,ue,ae,Zt.image[_e])}}}E(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),oe.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Tt(C,T,k,se,Q,oe){const fe=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Z=A(k.internalFormat,fe,K,k.normalized,k.colorSpace),ce=i.get(T),N=i.get(k);if(N.__renderTarget=T,!ce.__hasExternalTextures){const J=Math.max(1,T.width>>oe),q=Math.max(1,T.height>>oe);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,Z,J,q,T.depth,0,fe,K,null):t.texImage2D(Q,oe,Z,J,q,0,fe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ie(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Q,N.__webglTexture,0,ke(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,Q,N.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(C,T,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const se=T.depthTexture,Q=se&&se.isDepthTexture?se.type:null,oe=v(T.stencilBuffer,Q),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(T),oe,T.width,T.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(T),oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,C)}else{const se=T.textures;for(let Q=0;Q<se.length;Q++){const oe=se[Q],fe=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),Z=A(oe.internalFormat,fe,K,oe.normalized,oe.colorSpace);ie(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(T),Z,T.width,T.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(T),Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(C,T,k){const se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(T.depthTexture);Q.__renderTarget=T;const oe=se?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||oe.width!==T.width||oe.height!==T.height)&&(oe.width=T.width,oe.height=T.height,T.depthTexture.needsUpdate=!0),se?ge(T.depthTexture,0):me(T.depthTexture,0);const fe=Q.__webglTexture,K=ke(T),Z=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ce=T.depthTexture.format===ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===bs)ie(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Z,fe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Z,fe,0);else if(T.depthTexture.format===ps)ie(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Z,fe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xn(C){const T=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const se=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=se}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)Ft(T.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],C,0):Ft(T.__webglFramebuffer,C,0);else if(k){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),Dn(T.__webglDepthbuffer[se],C,!1);else{const Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,oe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Dn(T.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(C,T,k){const se=i.get(C);T!==void 0&&Tt(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&xn(C)}function vn(C){const T=C.texture,k=i.get(C),se=i.get(T);C.addEventListener("dispose",D),y(C);const Q=C.textures,oe=C.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++),oe){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Z=0;Z<T.mipmaps.length;Z++)k.__webglFramebuffer[K][Z]=n.createFramebuffer()}else k.__webglFramebuffer[K]=n.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)k.__webglFramebuffer[K]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let K=0,Z=Q.length;K<Z;K++){const ce=i.get(Q[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ie(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){const Z=Q[K];k.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[K]);const ce=r.convert(Z.format,Z.colorSpace),N=r.convert(Z.type),J=A(Z.internalFormat,ce,N,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),q=ke(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,J,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,k.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Dn(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Tt(k.__webglFramebuffer[K][Z],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Tt(k.__webglFramebuffer[K],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,Z=Q.length;K<Z;K++){const ce=Q[K],N=i.get(ce);let J=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,N.__webglTexture),Xe(J,ce),Tt(k.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+K,J,0),E(ce)&&M(J)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,se.__webglTexture),Xe(K,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Tt(k.__webglFramebuffer[Z],C,T,n.COLOR_ATTACHMENT0,K,Z);else Tt(k.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,K,0);E(T)?M(K):T.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&xn(C)}function F(C){const T=C.textures;for(let k=0,se=T.length;k<se;k++){const Q=T[k];if(E(Q)&&Q.mipmapsAutoUpdate===!0){const oe=R(C),fe=i.get(Q).__webglTexture;t.bindTexture(oe,fe),M(oe),t.unbindTexture()}}}const Mn=[];function Ct(C){if(C.samples>0){if(ie(C)===!1){const T=C.textures,k=C.width,se=C.height;let Q=n.COLOR_BUFFER_BIT;const oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(C),K=T.length>1;if(K)for(let ce=0;ce<T.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);const N=i.get(T[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,k,se,0,0,k,se,Q,n.NEAREST),l===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Mn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<T.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);const N=i.get(T[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ke(C){return Math.min(s.maxSamples,C.samples)}function ie(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(C){const T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Le(C,T){const k=C.colorSpace,se=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Vn&&k!==fs&&(tt.getTransfer(k)===_t?(se!==ri||Q!==Bn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",k)),T}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=V,this.getTextureUnits=j,this.setTextureUnits=ve,this.setTexture2D=me,this.setTexture2DArray=be,this.setTexture3D=Ne,this.setTextureCube=ge,this.rebindTextures=Ln,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ie,this.dispose=H}function LA(n,e){function t(i,s=fs){let r;const a=tt.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===cd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ud)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gg)return n.BYTE;if(i===_g)return n.SHORT;if(i===Ya)return n.UNSIGNED_SHORT;if(i===ld)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===Mg)return n.ALPHA;if(i===yg)return n.RGB;if(i===ri)return n.RGBA;if(i===bs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===hd)return n.RED;if(i===dd)return n.RED_INTEGER;if(i===ir)return n.RG;if(i===fd)return n.RG_INTEGER;if(i===pd)return n.RGBA_INTEGER;if(i===Sl||i===bl||i===El||i===Al)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hu||i===Gu||i===Vu||i===Wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xu||i===$u||i===qu||i===Ku||i===Yu||i===kl||i===Zu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xu||i===$u)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ku)return r.COMPRESSED_R11_EAC;if(i===Yu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===kl)return r.COMPRESSED_RG11_EAC;if(i===Zu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ju||i===ju||i===Qu||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ju)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ju)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===th)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ih)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ah)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ch)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hh||i===dh||i===fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hh)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ph||i===mh||i===Hl||i===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const IA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PA=`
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

}`;class NA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $g(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ui({vertexShader:IA,fragmentShader:PA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DA extends Is{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",f=new NA,m={},_=t.getContextAttributes();let E=null,M=null;const R=[],A=[],v=new He;let S=null,y=null;const b=new An;b.viewport=new vt;const L=new An;L.viewport=new vt;const D=[b,L],B=new Ny;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let me=R[Y];return me===void 0&&(me=new Wc,R[Y]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Y){let me=R[Y];return me===void 0&&(me=new Wc,R[Y]=me),me.getGripSpace()},this.getHand=function(Y){let me=R[Y];return me===void 0&&(me=new Wc,R[Y]=me),me.getHandSpace()};function X(Y){const me=A.indexOf(Y.inputSource);if(me===-1)return;const be=R[me];be!==void 0&&(be.update(Y.inputSource,Y.frame,c||a),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<R.length;Y++){const me=A[Y];me!==null&&(A[Y]=null,R[Y].disconnect(me))}P=null,H=null,f.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(E),p=null,d=null,h=null,s=null,M=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),y!==null){const Y=y.camera;Y.fov=y.fov,Y.zoom=y.zoom,Y.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ne=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=_.stencil?ps:bs,Ne=_.stencil?$r:Pi);const We={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ci(d.textureWidth,d.textureHeight,{format:ri,type:Bn,depthTexture:new Kr(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ci(p.framebufferWidth,p.framebufferHeight,{format:ri,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ne(Y){for(let me=0;me<Y.removed.length;me++){const be=Y.removed[me],Ne=A.indexOf(be);Ne>=0&&(A[Ne]=null,R[Ne].disconnect(be))}for(let me=0;me<Y.added.length;me++){const be=Y.added[me];let Ne=A.indexOf(be);if(Ne===-1){for(let We=0;We<R.length;We++)if(We>=A.length){A.push(be),Ne=We;break}else if(A[We]===null){A[We]=be,Ne=We;break}if(Ne===-1)break}const ge=R[Ne];ge&&ge.connect(be)}}function $(Y,me){me===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(me.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let me=Y.near,be=Y.far;f.texture!==null&&(f.depthNear>0&&(me=f.depthNear),f.depthFar>0&&(be=f.depthFar)),B.near=L.near=b.near=me,B.far=L.far=b.far=be,(P!==B.near||H!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,H=B.far),B.layers.mask=Y.layers.mask|6,b.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;const Ne=Y.parent,ge=B.cameras;$(B,Ne);for(let We=0;We<ge.length;We++)$(ge[We],Ne);B.projectionMatrix.copy(b.projectionMatrix),B.projectionMatrixInverse.copy(b.projectionMatrixInverse),y===null&&Y.isPerspectiveCamera&&(y={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,B,Ne)};function V(Y,me,be){be===null?Y.matrix.copy(me.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(me.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(me.projectionMatrix),Y.projectionMatrixInverse.copy(me.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(Y){return m[Y]};let j=null;function ve(Y,me){if(u=me.getViewerPose(c||a),g=me,u!==null){const be=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ne=!1;be.length!==B.cameras.length&&(B.cameras.length=0,Ne=!0);for(let Oe=0;Oe<be.length;Oe++){const Xe=be[Oe];let je=null;if(p!==null)je=p.getViewport(Xe);else{const At=h.getViewSubImage(d,Xe);je=At.viewport,Oe===0&&(e.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(M))}let De=D[Oe];De===void 0&&(De=new An,De.layers.enable(Oe),De.viewport=new vt,D[Oe]=De),De.matrix.fromArray(Xe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Xe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(je.x,je.y,je.width,je.height),Oe===0&&(B.matrix.copy(De.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ne===!0&&B.cameras.push(De)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Oe=h.getDepthInformation(be[0]);Oe&&Oe.isValid&&Oe.texture&&f.init(Oe,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Oe=0;Oe<be.length;Oe++){const Xe=be[Oe].camera;if(Xe){let je=m[Xe];je||(je=new $g,m[Xe]=je);const De=h.getCameraImage(Xe);je.sourceTexture=De}}}}for(let be=0;be<R.length;be++){const Ne=A[be],ge=R[be];Ne!==null&&ge!==void 0&&ge.update(Ne,me,c||a)}j&&j(Y,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}const ze=new Qg;ze.setAnimationLoop(ve),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}}const UA=new qe,c_=new $e;c_.set(-1,0,0,0,1,0,0,0,1);function FA(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,qg(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Rn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Rn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const _=e.get(m),E=_.envMap,M=_.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(UA.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(c_),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){const _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OA(n,e,t,i){let s={},r={};function a(_,E){const M=E.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,E){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",f));const R=E.program;i.updateUBOMapping(_,R);const A=e.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){const E=n.createBuffer(),M=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(_){const E=s[_.id],M=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,v=M.length;A<v;A++){const S=M[A];if(Array.isArray(S))for(let y=0,b=S.length;y<b;y++)u(S[y],A,y,R);else u(S,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,E,M,R){if(d(_,E,M,R)===!0){const A=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let y=0;y<v.length;y++){const b=v[y],L=x(b,!0);h(b,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function h(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function d(_,E,M,R){const A=_.value,v=E+"_"+M;if(Array.isArray(A)){R[v]===void 0&&(R[v]=[]);const S=R[v];let y=!1;for(let b=0;b<A.length;b++)p(A[b],S,b)===!0&&(y=!0);return y}return p(A,R,v)}function p(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{const R=E[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function g(_){const E=_.uniforms;let M=0;const R=16;for(let v=0,S=E.length;v<S;v++){const y=Array.isArray(E[v])?E[v]:[E[v]];for(let b=0,L=y.length;b<L;b++){const D=y[b],B=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(E[v])||Array.isArray(D.value);let H=M;for(let z=0,ne=B.length;z<ne;z++){const $=B[z],V=x($,P),j=M%R,ve=j%V.boundary,ze=j+ve;M+=ve,ze!==0&&R-ze<V.storage&&(M+=R-ze),z===0&&(H=M),M+=V.storage}const X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}const A=M%R;return A>0&&(M+=R-A),_.__size=M,_.__cache={},this}function x(_,E){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(_){const E=_.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}const BA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function zA(){return Mi===null&&(Mi=new Sd(BA,16,16,ir,Ni),Mi.name="DFG_LUT",Mi.minFilter=Ht,Mi.magFilter=Ht,Mi.wrapS=Ai,Mi.wrapT=Ai,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class u_{constructor(e={}){const{canvas:t=pM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Bn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=p,f=new Set([pd,fd,dd]),m=new Set([Bn,Pi,Ya,$r,cd,ud]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const v=[],S=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1,D=null,B=null,P=null,H=null;this._outputColorSpace=kt;let X=0,z=0,ne=null,$=-1,V=null;const j=new vt,ve=new vt;let ze=null;const Y=new ye(0);let me=0,be=t.width,Ne=t.height,ge=1,We=null,Nt=null;const Oe=new vt(0,0,be,Ne),Xe=new vt(0,0,be,Ne);let je=!1;const De=new to,At=new Ed;let zt=!1,sn=!1;const Tt=new qe,Dn=new I,Ft=new vt,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ln=!1;function vn(){return ne===null?ge:1}let F=i;function Mn(w,U){return t.getContext(w,U)}let Ct,ke,ie,dt,Le,Be,C,T,k,se,Q,oe,fe,K,Z,ce,N,J,q,ue,ae,le,Ie;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ad}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){const U="webgl2";if(F=Mn(U,w),F===null)throw Mn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ve("WebGLRenderer: "+w.message),w}function Qe(){Ct=new VE(F),Ct.init(),ae=new LA(F,Ct),ke=new PE(F,Ct,e,ae),ie=new RA(F,Ct),ke.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),B=F.createFramebuffer(),P=F.createFramebuffer(),H=F.createFramebuffer(),dt=new $E(F),Le=new pA,Be=new CA(F,Ct,ie,Le,ke,ae,dt),C=new GE(b),T=new Ky(F),le=new LE(F,T),k=new WE(F,T,dt,le),se=new KE(F,k,T,le,dt),J=new qE(F,ke,Be),Z=new NE(Le),Q=new fA(b,C,Ct,ke,le,Z),oe=new FA(b,Le),fe=new gA,K=new SA(Ct),N=new CE(b,C,ie,se,g,l),ce=new wA(b,se,ke),Ie=new OA(F,dt,ke,ie),q=new IE(F,Ct,dt),ue=new XE(F,Ct,dt),dt.programs=Q.programs,b.capabilities=ke,b.extensions=Ct,b.properties=Le,b.renderLists=fe,b.shadowMap=ce,b.state=ie,b.info=dt}x!==Bn&&(y=new ZE(x,t.width,t.height,o,s,r));const re=new DA(b,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Ct.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ct.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(be,Ne,!1))},this.getSize=function(w){return w.set(be,Ne)},this.setSize=function(w,U,W=!0){if(re.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=w,Ne=U,t.width=Math.floor(w*ge),t.height=Math.floor(U*ge),W===!0&&(t.style.width=w+"px",t.style.height=U+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(be*ge,Ne*ge).floor()},this.setDrawingBufferSize=function(w,U,W){be=w,Ne=U,ge=W,t.width=Math.floor(w*W),t.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===Bn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Oe)},this.setViewport=function(w,U,W,O){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,U,W,O),ie.viewport(j.copy(Oe).multiplyScalar(vn()).round())},this.getScissor=function(w){return w.copy(Xe)},this.setScissor=function(w,U,W,O){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,U,W,O),ie.scissor(ve.copy(Xe).multiplyScalar(vn()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(w){ie.setScissorTest(je=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){Nt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let O=0;if(w){let G=!1;if(ne!==null){const pe=ne.texture.format;G=f.has(pe)}if(G){const pe=ne.texture.type,Ae=m.has(pe),de=N.getClearColor(),Me=N.getClearAlpha(),Re=de.r,Ke=de.g,it=de.b;Ae?(_[0]=Re,_[1]=Ke,_[2]=it,_[3]=Me,F.clearBufferuiv(F.COLOR,0,_)):(E[0]=Re,E[1]=Ke,E[2]=it,E[3]=Me,F.clearBufferiv(F.COLOR,0,E))}else O|=F.COLOR_BUFFER_BIT}U&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),N.dispose(),fe.dispose(),K.dispose(),Be.dispose(),Le.dispose(),C.dispose(),se.dispose(),k.dispose(),le.dispose(),Ie.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",Pf),re.removeEventListener("sessionend",Nf),Ps.stop()};function Ue(w){w.preventDefault(),Wl("WebGLRenderer: Context Lost."),L=!0}function Ze(){Wl("WebGLRenderer: Context Restored."),L=!1;const w=dt.autoReset,U=ce.enabled,W=ce.autoUpdate,O=ce.needsUpdate,G=ce.type;Qe(),dt.autoReset=w,ce.enabled=U,ce.autoUpdate=W,ce.needsUpdate=O,ce.type=G}function _e(w){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){const U=w.target;U.removeEventListener("dispose",gt),Zt(U)}function Zt(w){ns(w),Le.remove(w)}function ns(w){const U=Le.get(w).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,O,G,pe){U===null&&(U=xn);const Ae=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Tv(w,U,W,O,G);ie.setMaterial(O,Ae);let Me=W.index,Re=1;if(O.wireframe===!0){if(Me=k.getWireframeAttribute(W),Me===void 0)return;Re=2}const Ke=W.drawRange,it=W.attributes.position;let Te=Ke.start*Re,st=(Ke.start+Ke.count)*Re;pe!==null&&(Te=Math.max(Te,pe.start*Re),st=Math.min(st,(pe.start+pe.count)*Re)),Me!==null?(Te=Math.max(Te,0),st=Math.min(st,Me.count)):it!=null&&(Te=Math.max(Te,0),st=Math.min(st,it.count));const Vt=st-Te;if(Vt<0||Vt===1/0)return;le.setup(G,O,de,W,Me);let Lt,wt=q;if(Me!==null&&(Lt=T.get(Me),wt=ue,wt.setIndex(Lt)),G.isMesh)O.wireframe===!0?(ie.setLineWidth(O.wireframeLinewidth*vn()),wt.setMode(F.LINES)):wt.setMode(F.TRIANGLES);else if(G.isLine){let un=O.linewidth;un===void 0&&(un=1),ie.setLineWidth(un*vn()),G.isLineSegments?wt.setMode(F.LINES):G.isLineLoop?wt.setMode(F.LINE_LOOP):wt.setMode(F.LINE_STRIP)}else G.isPoints?wt.setMode(F.POINTS):G.isSprite&&wt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const un=G._multiDrawStarts,we=G._multiDrawCounts,yn=G._multiDrawCount,ct=Me?T.get(Me).bytesPerElement:1,Ns=Le.get(O).currentProgram.getUniforms();for(let hn=0;hn<yn;hn++)Ns.setValue(F,"_gl_DrawID",hn),wt.render(un[hn]/ct,we[hn])}else if(G.isInstancedMesh)wt.renderInstances(Te,Vt,G.count);else if(W.isInstancedBufferGeometry){const un=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,un);wt.renderInstances(Te,Vt,we)}else wt.render(Te,Vt)};function If(w,U,W,O){D!==null&&w.isNodeMaterial&&D.setObject(O,w),zt===!0&&Z.setState(w,W,!1),w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,oa(w,U,O),w.side=Ss,w.needsUpdate=!0,oa(w,U,O),w.side=Tn):oa(w,U,O)}this.compile=function(w,U,W=null){W===null&&(W=w),D!==null&&D.renderStart(w,U,W),A=K.get(W),A.init(U),S.push(A),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),sn=this.localClippingEnabled,zt=Z.init(this.clippingPlanes,sn),zt===!0&&Z.setGlobalState(this.clippingPlanes,U),D!==null&&ce.render(A.state.shadowsArray,W,U);const O=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pe=G.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){const de=pe[Ae];If(de,W,U,G),O.add(de)}else If(pe,W,U,G),O.add(pe)}),A=S.pop(),D!==null&&D.renderEnd(),O},this.compileAsync=function(w,U,W=null){const O=this.compile(w,U,W);return new Promise(G=>{function pe(){if(O.forEach(function(Ae){const Me=Le.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&O.delete(Ae)}),O.size===0){G(w);return}setTimeout(pe,10)}Ct.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Nc=null;function Ev(w){Nc&&Nc(w)}function Pf(){Ps.stop()}function Nf(){Ps.start()}const Ps=new Qg;Ps.setAnimationLoop(Ev),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(w){Nc=w,re.setAnimationLoop(w),w===null?Ps.stop():Ps.start()},re.addEventListener("sessionstart",Pf),re.addEventListener("sessionend",Nf),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(w,U);const W=re.enabled===!0&&re.isPresenting===!0,O=y!==null&&(ne===null||W)&&y.begin(b,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,U,ne),A=K.get(w,S.length),A.init(U),A.state.textureUnits=Be.getTextureUnits(),S.push(A),Tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?At.setFromArrayCamera(U):De.setFromProjectionMatrix(Tt,ai,U.reversedDepth),sn=this.localClippingEnabled,zt=Z.init(this.clippingPlanes,sn),R=fe.get(w,v.length),R.init(),v.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const Ae=b.xr.getDepthSensingMesh();Ae!==null&&Dc(Ae,U,-1/0,b.sortObjects)}Dc(w,U,0,b.sortObjects),R.finish(),D!==null&&D.updateLights(A.state.lightsArray),b.sortObjects===!0&&R.sort(We,Nt),Ln=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ln&&N.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),zt===!0&&Z.beginShadows();const G=A.state.shadowsArray;if(ce.render(G,w,U),zt===!0&&Z.endShadows(),(O&&y.hasRenderPass())===!1){const Ae=R.opaque,de=R.transmissive;if(A.setupLights(),U.isArrayCamera){const Me=U.cameras;if(de.length>0)for(let Re=0,Ke=Me.length;Re<Ke;Re++){const it=Me[Re];Uf(Ae,de,w,it)}Ln&&N.render(w);for(let Re=0,Ke=Me.length;Re<Ke;Re++){const it=Me[Re];Df(R,w,it,it.viewport)}}else de.length>0&&Uf(Ae,de,w,U),Ln&&N.render(w),Df(R,w,U)}ne!==null&&z===0&&(Be.updateMultisampleRenderTarget(ne),Be.updateRenderTargetMipmap(ne)),O&&y.end(b),w.isScene===!0&&w.onAfterRender(b,w,U),le.resetDefaultState(),$=-1,V=null,S.pop(),S.length>0?(A=S[S.length-1],Be.setTextureUnits(A.state.textureUnits),zt===!0&&Z.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,D!==null&&D.renderEnd()};function Dc(w,U,W,O){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){const Ae=U.isArrayCamera?At:De;if(!w.frustumCulled||w.intersectsFrustum(Ae)){O&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);const de=se.update(w),Me=w.material;Me.visible&&R.push(w,de,Me,W,Ft.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Ae=U.isArrayCamera?At:De;if(!w.frustumCulled||w.intersectsFrustum(Ae)){const de=se.update(w),Me=w.material;if(O&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ft.copy(de.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(Me)){const Re=de.groups;for(let Ke=0,it=Re.length;Ke<it;Ke++){const Te=Re[Ke],st=Me[Te.materialIndex];st&&st.visible&&R.push(w,de,st,W,Ft.z,Te,U)}}else Me.visible&&R.push(w,de,Me,W,Ft.z,null,U)}}}const pe=w.children;for(let Ae=0,de=pe.length;Ae<de;Ae++)Dc(pe[Ae],U,W,O)}function Df(w,U,W,O){const{opaque:G,transmissive:pe,transparent:Ae}=w;A.setupLightsView(W),zt===!0&&Z.setGlobalState(b.clippingPlanes,W),O&&ie.viewport(j.copy(O)),G.length>0&&Po(G,U,W),pe.length>0&&Po(pe,U,W),Ae.length>0&&Po(Ae,U,W),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Uf(w,U,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[O.id]===void 0){const Te=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[O.id]=new Ci(1,1,{generateMipmaps:!0,type:Te?Ni:Bn,minFilter:Ti,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const pe=A.state.transmissionRenderTarget[O.id],Ae=O.viewport||j;pe.setSize(Ae.z*b.transmissionResolutionScale,Ae.w*b.transmissionResolutionScale);const de=b.getRenderTarget(),Me=b.getActiveCubeFace(),Re=b.getActiveMipmapLevel();b.setRenderTarget(pe),b.getClearColor(Y),me=b.getClearAlpha(),me<1&&b.setClearColor(16777215,.5),b.clear(),Ln&&N.render(W);const Ke=b.toneMapping;b.toneMapping=Yi;const it=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),A.setupLightsView(O),zt===!0&&Z.setGlobalState(b.clippingPlanes,O),Po(w,W,O),Be.updateMultisampleRenderTarget(pe),Be.updateRenderTargetMipmap(pe),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let st=0,Vt=U.length;st<Vt;st++){const Lt=U[st],{object:wt,geometry:un,material:we,group:yn}=Lt;if(we.side===Tn&&wt.layers.test(O.layers)){const ct=we.side;we.side=Rn,we.needsUpdate=!0,Ff(wt,W,O,un,we,yn),we.side=ct,we.needsUpdate=!0,Te=!0}}Te===!0&&(Be.updateMultisampleRenderTarget(pe),Be.updateRenderTargetMipmap(pe))}b.setRenderTarget(de,Me,Re),b.setClearColor(Y,me),it!==void 0&&(O.viewport=it),b.toneMapping=Ke}function Po(w,U,W){const O=U.isScene===!0?U.overrideMaterial:null;for(let G=0,pe=w.length;G<pe;G++){const Ae=w[G],{object:de,geometry:Me,group:Re}=Ae;let Ke=Ae.material;Ke.allowOverride===!0&&O!==null&&(Ke=O),de.layers.test(W.layers)&&Ff(de,U,W,Me,Ke,Re)}}function Ff(w,U,W,O,G,pe){D!==null&&G.isNodeMaterial&&D.setObject(w,G),w.onBeforeRender(b,U,W,O,G,pe),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(b,U,W,O,w,pe),G.transparent===!0&&G.side===Tn&&G.forceSinglePass===!1?(G.side=Rn,G.needsUpdate=!0,b.renderBufferDirect(W,U,O,G,w,pe),G.side=Ss,G.needsUpdate=!0,b.renderBufferDirect(W,U,O,G,w,pe),G.side=Tn):b.renderBufferDirect(W,U,O,G,w,pe),w.onAfterRender(b,U,W,O,G,pe)}function Of(w){let U=0;for(const W of w)W.texture!==null&&U++;return U}function oa(w,U,W){U.isScene!==!0&&(U=xn);const O=Le.get(w),G=A.state.lights,pe=A.state.shadowsArray,Ae=G.state.version,de=Q.getParameters(w,G.state,pe,U,W,A.state.lightProbeGridArray),Me=Q.getProgramCacheKey(de);let Re=O.programs;O.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,O.fog=U.fog;const Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;O.envMap=C.get(w.envMap||O.environment,Ke),O.envMapRotation=O.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",gt),Re=new Map,O.programs=Re,O.programVariants=new Map);let it=Re.get(Me);if(it!==void 0){if(O.currentProgram===it&&O.lightsStateVersion===Ae)return zf(w,de),it}else de.uniforms=Q.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,W,de),w.onBeforeCompile(de,b),it=Q.acquireProgram(de,Me),Re.set(Me,it),O.uniforms=de.uniforms;const Te=O.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Te.clippingPlanes=Z.uniform),zf(w,de),O.needsLights=Rv(w),O.lightsStateVersion=Ae,O.needsLights&&(Te.ambientLightColor.value=G.state.ambient,Te.lightProbe.value=G.state.probe,Te.sunLights.value=G.state.sun,Te.sunLightShadows.value=G.state.sunShadow,Te.directionalLights.value=G.state.directional,Te.directionalLightShadows.value=G.state.directionalShadow,Te.spotLights.value=G.state.spot,Te.spotLightShadows.value=G.state.spotShadow,Te.rectAreaLights.value=G.state.rectArea,Te.ltc_1.value=G.state.rectAreaLTC1,Te.ltc_2.value=G.state.rectAreaLTC2,Te.pointLights.value=G.state.point,Te.pointLightShadows.value=G.state.pointShadow,Te.hemisphereLights.value=G.state.hemi,Te.sunShadowMatrix.value=G.state.sunShadowMatrix,Te.sunShadowCascade.value=G.state.sunShadowCascade,Te.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Te.spotLightMatrix.value=G.state.spotLightMatrix,Te.spotLightMap.value=G.state.spotLightMap,Te.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=Of(A.state.lightProbeGridArray),O.currentProgram=it,O.uniformsList=null,it}function Av(w,U,W,O,G){const pe=Le.get(w),Ae=pe.currentProgram.id+","+O+","+G;let de=pe.programVariants.get(Ae);return de===void 0?(de=oa(w,U,W),pe.programVariants.set(Ae,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=G),de}function Bf(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=wl.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function zf(w,U){const W=Le.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Tv(w,U,W,O,G){U.isScene!==!0&&(U=xn),Be.resetTextureUnits();const pe=U.fog,Ae=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?U.environment:null,de=ne===null?b.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:tt.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Re=C.get(O.envMap||Ae,Me),Ke=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,it=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Te=!!W.morphAttributes.position,st=!!W.morphAttributes.normal,Vt=!!W.morphAttributes.color;let Lt=Yi;O.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Lt=b.toneMapping);const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,un=wt!==void 0?wt.length:0,we=Le.get(O),yn=A.state.lights;if(zt===!0&&(sn===!0||w!==V)){const Dt=w===V&&O.id===$;Z.setState(O,w,Dt)}let ct=!1,Ns=!1;O.version===we.__version?we.needsLights&&we.lightsStateVersion!==yn.state.version||G.isBatchedMesh&&we.batching===!1||!G.isBatchedMesh&&we.batching===!0||G.isBatchedMesh&&we.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&we.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||G.isSkinnedMesh&&we.skinning===!1||!G.isSkinnedMesh&&we.skinning===!0||G.isInstancedMesh&&we.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&we.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&we.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&we.instancingMorph===!1&&G.morphTexture!==null||we.envMap!==Re||O.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Z.numPlanes||we.numIntersection!==Z.numIntersection)||we.vertexAlphas!==Ke||we.vertexTangents!==it||we.morphTargets!==Te||we.morphNormals!==st||we.morphColors!==Vt||we.morphTargetsCount!==un||we.numLightProbeGrids!==Of(A.state.lightProbeGridArray)?ct=!0:(we.outputColorSpace!==de||we.toneMapping!==Lt)&&(Ns=!0):(ct=!0,we.__version=O.version);let hn=we.currentProgram;(ct===!0||Ns===!0)&&(hn=Ns===!0?Av(O,U,G,de,Lt):oa(O,U,G),D&&O.isNodeMaterial&&D.onUpdateProgram(O,hn,we));let No=!1,is=!1,Ds=!1;const at=hn.getUniforms(),rn=we.uniforms;if(ie.useProgram(hn.program)&&(No=!0,is=!0,Ds=!0),O.id!==$&&($=O.id,is=!0),No||V!==w){ie.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",w.projectionMatrix),at.setValue(F,"viewMatrix",w.matrixWorldInverse);const Jt=at.map.cameraPosition;Jt!==void 0&&Jt.setValue(F,Dn.setFromMatrixPosition(w.matrixWorld)),ke.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&at.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,is=!0,Ds=!0)}if(we.needsLights&&(yn.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",yn.state.sunShadowMap,Be),yn.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",yn.state.directionalShadowMap,Be),yn.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",yn.state.spotShadowMap,Be),yn.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",yn.state.pointShadowMap,Be)),G.isSkinnedMesh){at.setOptional(F,G,"bindMatrix"),at.setOptional(F,G,"bindMatrixInverse");const Dt=G.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),at.setValue(F,"boneTexture",Dt.boneTexture,Be))}G.isBatchedMesh&&(at.setOptional(F,G,"batchingTexture"),at.setValue(F,"batchingTexture",G._matricesTexture,Be),at.setOptional(F,G,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",G._indirectTexture,Be),at.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",G._colorsTexture,Be));const ei=W.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&J.update(G,W,hn),(is||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,at.setValue(F,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=zA()),is){if(at.setValue(F,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&wv(rn,Ds),pe&&O.fog===!0&&oe.refreshFogUniforms(rn,pe),oe.refreshMaterialUniforms(rn,O,ge,Ne,A.state.transmissionRenderTarget[w.id]),we.needsLights&&we.numLightProbeGrids>0){const Dt=M;let Jt=0;for(const Fi of A.state.lightProbeGridArray)Fi.texture!==null&&(Dt.textures[Jt]=Fi.texture,Dt.min[Jt]=Fi.boundingBox.min,Dt.max[Jt]=Fi.boundingBox.max,Dt.resolution[Jt]=Fi.resolution,Jt++);for(const Fi in Dt)Dt[Fi].length=Jt;rn.probesSH.value=Dt.textures,rn.probesMin.value=Dt.min,rn.probesMax.value=Dt.max,rn.probesResolution.value=Dt.resolution}wl.upload(F,Bf(we),rn,Be)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(wl.upload(F,Bf(we),rn,Be),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&at.setValue(F,"center",G.center),at.setValue(F,"modelViewMatrix",G.modelViewMatrix),at.setValue(F,"normalMatrix",G.normalMatrix),at.setValue(F,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){const Dt=O.uniformsGroups;for(let Jt=0,Fi=Dt.length;Jt<Fi;Jt++){const Hf=Dt[Jt];Ie.update(Hf,hn),Ie.bind(Hf,hn)}}return hn}function wv(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Rv(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,U,W){const O=Le.get(w);O.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Le.get(w.texture).__webglTexture=U,Le.get(w.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const W=Le.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){ne=w,X=U,z=W;let O=null,G=!1,pe=!1;if(w){const de=Le.get(w);if(de.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),j.copy(w.viewport),ve.copy(w.scissor),ze=w.scissorTest,ie.viewport(j),ie.scissor(ve),ie.setScissorTest(ze),$=-1;return}else if(de.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(de.__hasExternalTextures)Be.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ke=w.depthTexture;if(de.__boundDepthTexture!==Ke){if(Ke!==null&&Le.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}const Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);const Re=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?O=Re[U][W]:O=Re[U],G=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?O=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?O=Re[W]:O=Re,j.copy(w.viewport),ve.copy(w.scissor),ze=w.scissorTest}else j.copy(Oe).multiplyScalar(ge).floor(),ve.copy(Xe).multiplyScalar(ge).floor(),ze=je;if(W!==0&&(O=B),ie.bindFramebuffer(F.FRAMEBUFFER,O)&&ie.drawBuffers(w,O),ie.viewport(j),ie.scissor(ve),ie.setScissorTest(ze),G){const de=Le.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,W)}else if(pe){const de=U;for(let Me=0;Me<w.textures.length;Me++){const Re=Le.get(w.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,Re.__webglTexture,W,de)}}else if(w!==null&&W!==0){const de=Le.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,W)}$=-1};function kf(w){const U=Le.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ke.textureFormatReadable(w.format),U.__typeReadable=ke.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,O,G,pe,Ae,de=0){if(!(w&&w.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me){ie.bindFramebuffer(F.FRAMEBUFFER,Me);try{const Re=w.textures[de],Ke=Re.format,it=Re.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Te=kf(Re);if(Te.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-O&&W>=0&&W<=w.height-G&&F.readPixels(U,W,O,G,ae.convert(Ke),ae.convert(it),pe)}finally{const Re=ne!==null?Le.get(ne).__webglFramebuffer:null;ie.bindFramebuffer(F.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,O,G,pe,Ae,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me)if(U>=0&&U<=w.width-O&&W>=0&&W<=w.height-G){ie.bindFramebuffer(F.FRAMEBUFFER,Me);const Re=w.textures[de],Ke=Re.format,it=Re.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);const Te=kf(Re);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(U,W,O,G,ae.convert(Ke),ae.convert(it),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Vt=ne!==null?Le.get(ne).__webglFramebuffer:null;ie.bindFramebuffer(F.FRAMEBUFFER,Vt);const Lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await mM(F,Lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(st),F.deleteSync(Lt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){const O=Math.pow(2,-W),G=Math.floor(w.image.width*O),pe=Math.floor(w.image.height*O),Ae=U!==null?U.x:0,de=U!==null?U.y:0;Be.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ae,de,G,pe),ie.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,O=null,G=0,pe=0){let Ae,de,Me,Re,Ke,it,Te,st,Vt;const Lt=w.isCompressedTexture?w.mipmaps[pe]:w.image;if(W!==null)Ae=W.max.x-W.min.x,de=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,Ke=W.min.y,it=W.isBox3?W.min.z:0;else{const at=Math.pow(2,-G);Ae=Math.floor(Lt.width*at),de=Math.floor(Lt.height*at),w.isDataArrayTexture?Me=Lt.depth:w.isData3DTexture?Me=Math.floor(Lt.depth*at):Me=1,Re=0,Ke=0,it=0}O!==null?(Te=O.x,st=O.y,Vt=O.z):(Te=0,st=0,Vt=0);const wt=ae.convert(U.format),un=ae.convert(U.type);let we;U.isData3DTexture?(Be.setTexture3D(U,0),we=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),we=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),we=F.TEXTURE_2D),ie.activeTexture(F.TEXTURE0),ie.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ie.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ie.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const yn=ie.getParameter(F.UNPACK_ROW_LENGTH),ct=ie.getParameter(F.UNPACK_IMAGE_HEIGHT),Ns=ie.getParameter(F.UNPACK_SKIP_PIXELS),hn=ie.getParameter(F.UNPACK_SKIP_ROWS),No=ie.getParameter(F.UNPACK_SKIP_IMAGES);ie.pixelStorei(F.UNPACK_ROW_LENGTH,Lt.width),ie.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt.height),ie.pixelStorei(F.UNPACK_SKIP_PIXELS,Re),ie.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),ie.pixelStorei(F.UNPACK_SKIP_IMAGES,it);const is=w.isDataArrayTexture||w.isData3DTexture,Ds=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const at=Le.get(w),rn=Le.get(U),ei=Le.get(at.__renderTarget),Dt=Le.get(rn.__renderTarget);ie.bindFramebuffer(F.READ_FRAMEBUFFER,ei.__webglFramebuffer),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Jt=0;Jt<Me;Jt++)is&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,G,it+Jt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(U).__webglTexture,pe,Vt+Jt)),F.blitFramebuffer(Re,Ke,Re+Ae,Ke+de,Te,st,Te+Ae,st+de,F.DEPTH_BUFFER_BIT,F.NEAREST);ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Le.has(w)){const at=Le.get(w),rn=Le.get(U);ie.bindFramebuffer(F.READ_FRAMEBUFFER,P),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let ei=0;ei<Me;ei++)is?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,G,it+ei):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,G),Ds?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,pe,Vt+ei):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,pe),G!==0?F.blitFramebuffer(Re,Ke,Re+Ae,Ke+de,Te,st,Te+Ae,st+de,F.COLOR_BUFFER_BIT,F.NEAREST):Ds?F.copyTexSubImage3D(we,pe,Te,st,Vt+ei,Re,Ke,Ae,de):F.copyTexSubImage2D(we,pe,Te,st,Re,Ke,Ae,de);ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ds?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(we,pe,Te,st,Vt,Ae,de,Me,wt,un,Lt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(we,pe,Te,st,Vt,Ae,de,Me,wt,Lt.data):F.texSubImage3D(we,pe,Te,st,Vt,Ae,de,Me,wt,un,Lt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,Te,st,Ae,de,wt,un,Lt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,Te,st,Lt.width,Lt.height,wt,Lt.data):F.texSubImage2D(F.TEXTURE_2D,pe,Te,st,Ae,de,wt,un,Lt);ie.pixelStorei(F.UNPACK_ROW_LENGTH,yn),ie.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),ie.pixelStorei(F.UNPACK_SKIP_PIXELS,Ns),ie.pixelStorei(F.UNPACK_SKIP_ROWS,hn),ie.pixelStorei(F.UNPACK_SKIP_IMAGES,No),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(we),ie.unbindTexture()},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),ie.unbindTexture()},this.resetState=function(){X=0,z=0,ne=null,ie.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const zs={name:"ルミ",hairColor:"#e5639a",hairStyle:"bob",eyeColor:"#4455cc",outfitColor:"#7a6ff0",outfitPattern:"plain",ear:"cat",weapon:"blaster",back:"wing",personality:"cheerful"},kA=["bob","twin","long","ponytail","braid","short"],HA=["none","cat","antenna","rabbit","headgear"],GA=["blade","blaster","wand","hammer","dagger","missile"],VA=["none","wing","pack","jet","ribbon"],WA=["plain","stripe","dot","check"];function Nd(n){const e={...zs,...n??{}};return kA.includes(e.hairStyle)||(e.hairStyle=zs.hairStyle),HA.includes(e.ear)||(e.ear=zs.ear),GA.includes(e.weapon)||(e.weapon=zs.weapon),VA.includes(e.back)||(e.back=zs.back),WA.includes(e.outfitPattern)||(e.outfitPattern="plain"),Zl.includes(e.personality)||(e.personality=zs.personality),e.name||(e.name=zs.name),e}const Ge={blade:{id:"blade",label:"ブレード",kind:"melee",range:70,aim:.03,speed:1,move:1,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"命中・連射・機動のバランス型"},blaster:{id:"blaster",label:"ブラスター",kind:"ranged",range:999,aim:-.03,speed:.95,move:1.02,volley:3,volleyIntervalMs:80,projectileSpeed:150,profile:"3連射のバースト。狙いは甘め"},wand:{id:"wand",label:"ステッキ",kind:"ranged",range:999,aim:.08,speed:1.25,move:.96,volley:4,volleyIntervalMs:70,projectileSpeed:170,profile:"精密な4連射。判断の間隔と機動は鈍い"},hammer:{id:"hammer",label:"ハンマー",kind:"melee",range:64,aim:.12,speed:1.35,move:.9,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最も避けにくい一撃。溜め・連射・機動すべて重い"},dagger:{id:"dagger",label:"デュアルダガー",kind:"melee",range:62,aim:-.08,speed:.6,move:1.08,volley:1,volleyIntervalMs:0,projectileSpeed:0,profile:"最速の連打と機動。一撃は見切られやすい"},missile:{id:"missile",label:"ミサイルランチャー",kind:"ranged",range:999,aim:.05,speed:1.4,move:.94,volley:4,volleyIntervalMs:0,projectileSpeed:38,profile:"ロックオンして誘導弾4発を一斉発射。横へ大きく振られると外れる"}},XA={dagger:180,blade:240,wand:240,blaster:280,hammer:380,missile:380},$A={dagger:144,blade:228,wand:238,blaster:248,hammer:418,missile:400},qA=440;function KA(n){return Math.round(qA*Ge[n].speed)}const Dd=90;function Zr(n){return n==="ranged"?14:1.1}const pc=.6,mc=1.2,wn=100,Fa={x:55,z:0},YA=32,ZA=1700263,sm=12,rm=6,JA=6,am=10;function bo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function jA(){const n=bo(ZA),e=[],t=[{x:-55,z:Fa.z},{x:Fa.x,z:-0}],i=a=>{const o=Math.hypot(a.x,a.z);if(o-a.r<sm||o+a.r>wn-rm||Math.abs(a.z)<a.r+1.5&&Math.abs(a.x)<Fa.x+am)return!1;for(const l of t)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r<am)return!1;for(const l of e)if(Math.hypot(a.x-l.x,a.z-l.z)-a.r-l.r<JA)return!1;return!0},s=sm+1.5,r=wn-rm-1.5;for(let a=0;a<2e4&&e.length<YA*2;a++){const o=n()*Math.PI*2,l=Math.sqrt(s*s+n()*(r*r-s*s)),c=Math.round((1.5+n()*2)*20)/20,u=Math.round((10+n()*20)*2)/2,h={x:Math.cos(o)*l,z:Math.sin(o)*l,r:c,h:u};if(!i(h))continue;e.push(h);const d={...h,x:-h.x,z:-h.z};if(!i(d)){e.pop();continue}e.push(d)}return e}const cn=jA();function h_(n,e,t,i=cn){for(const s of i){const r=s.r+t;let a=n-s.x,o=e-s.z;const l=Math.hypot(a,o);if(!(l>=r)){if(l<1e-6){const c=Math.hypot(s.x,s.z);a=c>1e-6?s.x/c:1,o=c>1e-6?s.z/c:0}else a/=l,o/=l;n=s.x+a*r,e=s.z+o*r}}return{x:n,z:e}}function Ud(n,e,t,i,s,r=cn){const a=t-n,o=i-e,l=a*a+o*o;let c=null,u=1/0;for(const h of r){const d=l>0?Math.min(1,Math.max(0,((h.x-n)*a+(h.z-e)*o)/l)):0;Math.hypot(n+a*d-h.x,e+o*d-h.z)<h.r+s&&d<u&&(c=h,u=d)}return c}function hi(n,e,t,i,s,r,a,o=cn){const l=i-n,c=s-e,u=r-t,h=l*l+u*u;let d=null,p=1/0;for(const g of o){const x=g.r+a,f=n-g.x,m=t-g.z,_=f*f+m*m-x*x;let E,M;if(h<1e-12){if(_>=0)continue;E=0,M=1}else{const A=2*(f*l+m*u),v=A*A-4*h*_;if(v<=0)continue;const S=Math.sqrt(v);if(E=Math.max(0,(-A-S)/(2*h)),M=Math.min(1,(-A+S)/(2*h)),E>M)continue}Math.min(e+c*E,e+c*M)<g.h&&E<p&&(d=g,p=E)}return d}const Fd=30,QA=10,d_=6,Od=2,f_=5,eT=1.5,tT=3;function p_(n,e,t){const i=n>Fd?QA:Math.max(0,e);return t?Math.max(i,d_):i}const Eo=14,so=26,nT=1.4,iT=9,sT=-20,rT=3,m_=-3,aT=11,g_=22,bh=1.3,om=.5,oT=.3,lT=24,cT=.5,uT=4,hT=9,dT=250,fT=550,pT=.35,mT=.08;function Ir(n){const e=-n;return e>=hT?2:e>=uT?1:0}function gT(n){return n===2?fT:n===1?dT:0}function _T(n,e,t){const i=gT(n),s=e+i-t;return i<=0||s<=0||t<e?{tier:0,remainingMs:0,remaining:0}:{tier:n,remainingMs:s,remaining:s/i}}function xT(n){return n===2?mT:n===1?pT:1}function vT(n){return n.tier===2}const MT=0;function yT(n,e){const t=Math.min(iT,Math.max(sT,(e-n)*nT));return e<=0&&n>MT?Math.min(t,-4.5):t}function __(n,e,t){const i=yT(n,t);return n<=0&&i<=0&&e<=0?0:Math.min(so,Math.max(0,Eo+(i-e)*rT))}const ST=800;function bT(n,e){if(n<e)return 0;const t=(n-e)/ST;return t>=1?so:so*t*t}function ET(n,e,t,i,s=so){const r=Math.max(0,i),a=e+(Math.min(s,__(n,e,t))-Eo)*r,o=n+a*r;return o<=0?[0,Math.max(0,a)]:[o,a]}const Ao=100,AT=22,TT=8,wT=-35,RT=-6,Bd=35,Oa=80,CT=-12;function LT(n,e){return e>0?n>Od?"boost":"flight":n<=0?"ground":"fall"}function IT(n){switch(n){case"boost":return AT;case"flight":return TT;case"ground":return wT;case"fall":return RT}}function PT(n,e,t){return Math.min(Ao,Math.max(0,n+IT(e)*Math.max(0,t)))}function NT(n,e){return n?e>Bd:e>=Ao}function DT(n,e){return e?n>Bd:n>=Oa}function UT(n,e,t){const i=Math.max(0,t),s=Math.max(CT,e-Eo*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function FT(n,e,t){return n>0&&t<=0&&e<m_}function x_(n,e,t,i,s,r){const a=t-n,o=i-e,l=Math.hypot(a,o),c=Math.max(0,s)*Math.max(0,r);return l<=c?[t,i]:[n+a/l*c,e+o/l*c]}function OT(n){const e=Math.min(1,Math.max(0,n)/lT);return om+(oT-om)*e}function BT(n,e,t,i,s,r){const a=Math.max(0,s),o=Math.max(0,r),l=Math.hypot(n,e);if(l<cT){const E=Math.hypot(t,i)<l?a*bh:a;return x_(n,e,t,i,E,o)}const c=n/l,u=e/l,h=t-n,d=i-e,p=h*c+d*u,g=-h*u+d*c,x=(p>=0?a:a*bh)*o,f=a*OT(l)*o,m=Math.max(-x,Math.min(x,p)),_=Math.max(-f,Math.min(f,g));return m===p&&_===g?[t,i]:[n+m*c-_*u,e+m*u+_*c]}function v_(n){return n>Od?g_:aT}function Rl(n){return v_(n)*bh}function zT(n,e){return n>0&&e>0?n*n/(2*e):0}function kT(n,e,t){return zT(Math.max(0,n)+Math.max(0,e),t)}const M_=32,HT=8;function Eh(){return M_/f_}function ro(n){return n>=eT}function ms(n){return n>Od?f_:1}const zd=1.7,GT=10,VT=900,WT=30,XT=18,lm=.4,$T=36,qT=1100,KT=-30,YT=-13,ZT=-20,JT=1.5,_n=(n,e)=>({x:n.x-e.x,y:n.y-e.y,z:n.z-e.z}),li=(n,e)=>n.x*e.x+n.y*e.y+n.z*e.z,sr=n=>Math.hypot(n.x,n.y,n.z);function jT(n,e,t,i,s){return n<zd&&e>=GT&&t&&i-s>=VT}function QT(n){return n>=WT}function kd(n,e,t,i){const s=_n(n,t),r=_n(_n(e,i),s),a=li(r,r),o=a<1e-12?1:Math.min(1,Math.max(0,-li(s,r)/a));return{dist:sr({x:s.x+r.x*o,y:s.y+r.y*o,z:s.z+r.z*o}),t:o,closing:li(s,r)<0}}function Hd(n,e,t,i,s){const r=_n(n,t),a=_n(_n(e,i),r),o=li(r,r)-s*s;if(o<=0)return 0;const l=li(a,a),c=li(r,a),u=c*c-l*o;if(l<1e-12||u<0)return null;const h=(-c-Math.sqrt(u))/l;return h>=0&&h<=1?h:null}function ew(n,e,t,i){let s=_n(n,t),r=sr(s);r<1e-6&&(s=_n(i,e),r=sr(s),r<1e-6&&(s={x:1,y:0,z:0},r=1)),s={x:s.x/r,y:s.y/r,z:s.z/r};const a=li(_n(e,i),s),o=a<0?-1.55*a/2:0,l={x:(n.x+t.x)/2,y:(n.y+t.y)/2,z:(n.z+t.z)/2},c=zd/2;return{pa:{x:l.x+s.x*c,y:l.y+s.y*c,z:l.z+s.z*c},va:{x:e.x+s.x*o,y:e.y+s.y*o,z:e.z+s.z*o},pb:{x:l.x-s.x*c,y:l.y-s.y*c,z:l.z-s.z*c},vb:{x:i.x-s.x*o,y:i.y-s.y*o,z:i.z-s.z*o}}}function tw(n,e,t,i){const s=Math.hypot(t,i);if(s<1e-9)return null;const r=t/s,a=i/s,o=n*r+e*a,l=-o;return l<=XT?null:{speed:l,destroys:l>=$T,vx:(n-2*o*r)*lm,vz:(e-2*o*a)*lm}}function nw(n){return n<=ZT?"destroyed":n<=YT?"crash":null}function iw(n,e,t){const i=Math.max(0,t),s=Math.max(KT,e-Eo*i),r=n+s*i;return r<=0?{alt:0,vy:0,landedVy:n>0?s:null}:{alt:r,vy:s,landedVy:null}}function sw(n,e){return n&&e?"draw":e?"win":n?"lose":null}function rw(n){return n>=JT}function aw(n,e,t,i){return n<=e&&Math.abs(t-i)<=tT}const Ah=14,ow=.9;function Th(n,e=cn){let t=wn-Math.hypot(n.x,n.z);for(const i of e)t=Math.min(t,Math.hypot(n.x-i.x,n.z-i.z)-i.r);return t}function lw(n,e=cn){const t=Math.hypot(n.x,n.z);let i=wn-t,s=t>1e-6?{x:n.x/t*wn,z:n.z/t*wn}:{x:wn,z:0};for(const r of e){const a=Math.hypot(n.x-r.x,n.z-r.z)-r.r;a<i&&(i=a,s={x:r.x,z:r.z})}return s}function cw(n,e,t,i=cn){let s=Ud(n.x,n.z,e.x,e.z,0,i);if(!s){let d=1/0;for(const p of i){const g=Math.hypot(n.x-p.x,n.z-p.z)-p.r;g<d&&(d=g,s=p)}d>Ah&&(s=null)}if(!s)return null;let r=s.x-e.x,a=s.z-e.z,o=Math.hypot(r,a);o<1e-6&&(r=n.x-s.x,a=n.z-s.z,o=Math.hypot(r,a),o<1e-6&&(r=1,a=0,o=1));let l=s.x+r/o*(s.r+t),c=s.z+a/o*(s.r+t);const u=wn-1,h=Math.hypot(l,c);return h>u&&(l*=u/h,c*=u/h),h_(l,c,t,i)}function y_(n,e,t=cn){const i=lw(n,t);let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r);if(a<1e-6){const o=Math.hypot(n.x,n.z);s=o>1e-6?-n.x:1,r=o>1e-6?-n.z:0,a=o>1e-6?o:1}return{x:n.x+s/a*e,z:n.z+r/a*e}}function uw(n){return XA[n]}function cm(n){return $A[n]}const hw=.7;function S_(n,e=1){const t=Math.min(1,Math.max(0,e));return{move:1,dodge:b_[n]*t*hw,aim:0}}const di={aggressive:{id:"aggressive",label:"好戦的",description:"ぐいぐい前に出て攻める。反応はやや粗い。",weights:{approach:34,shoot:30,evade:8,guard:6,retreat:2,strafe:14,jump:22}},cautious:{id:"cautious",label:"慎重",description:"距離を見て、守りと引き際を大事にする。反応は鋭い。",weights:{approach:12,shoot:24,evade:16,guard:22,retreat:14,strafe:16,jump:6}},calm:{id:"calm",label:"冷静",description:"どの行動も均等に選び、状況補正がそのまま効く。反応はいちばん確か。",weights:{approach:20,shoot:22,evade:14,guard:16,retreat:8,strafe:16,jump:12}},cheerful:{id:"cheerful",label:"元気",description:"よく動き、よく撃つ。回避も多め。反応はふつう。",weights:{approach:24,shoot:26,evade:20,guard:6,retreat:4,strafe:20,jump:18}},free:{id:"free",label:"自由奔放",description:"ウェイトの偏りが小さく、その場の気分(乱数)で大きく揺れる。反応はムラが大きい。",weights:{approach:18,shoot:18,evade:16,guard:14,retreat:14,strafe:20,jump:16}},shy:{id:"shy",label:"臆病",description:"距離を取りたがり、詰められると露骨に下がる。反応は遅れがち。",weights:{approach:8,shoot:20,evade:18,guard:18,retreat:22,strafe:12,jump:5}}},Zl=Object.keys(di),fu=480*60*1e3;function dw(n){const e=Math.min(Math.max(0,n),fu),t=Math.floor(e/6e4);return t<5?{coins:0,minutes:t,capped:n>fu}:{coins:t*2,minutes:t,capped:n>fu}}function fw(n){const e=n.foe;return e?e.windingUp&&e.windupKind==="melee"?"windup_melee":e.windingUp&&e.windupKind==="ranged"?"windup_ranged":e.airborne?"airborne":e.dashingToward?"dash_in":e.guarding?"foe_guard":e.tumbling?"foe_tumbling":null:null}const b_={calm:.85,cautious:.8,cheerful:.7,aggressive:.65,shy:.6,free:.5};function E_(n){return Math.min(1,Math.max(0,.45+n*.11))}function pw(n){const e=Math.min(1,Math.max(0,n.skillScale??1));return b_[n.personality]*e}const mw={aggressive:.1,cautious:.2,calm:.26,cheerful:.14,free:.24,shy:.16};function um(n,e){const t=mw[n];return e===void 0?t:t*E_(e)}const hm=.6,gw=.9,dm=600,_w=300,Gd=2e3,fm=600,xw=.8,vw=1.2;function Mw(n,e,t){const i=hm+(gw-hm)*Math.min(1,Math.max(0,t));return n+e*i}function yw(n){return n.losClear&&n.distW>n.holdDist*vw?"forward":"side"}function Sw(n,e,t){return t>=n&&t<=e+_w}function bw(n,e){return e>=n&&e-n<=Gd}const Ew=.5;function Aw(n){return n.baited&&n.startMs>=n.cutAtMs&&n.startMs-n.cutAtMs<=Gd?Ew:1}function Tw(n,e){return Math.max(n,e??0)+xw}const ww={windup_melee:{aggressive:{shoot:1.6,jump:1.5},cautious:{guard:2,evade:1.6},calm:{strafe:1.7,evade:1.3},cheerful:{evade:1.9},free:{jump:1.5},shy:{guard:1.7,retreat:1.8}},windup_ranged:{aggressive:{approach:1.6},cautious:{guard:1.9},calm:{evade:1.7},cheerful:{evade:2,strafe:1.4},free:{evade:1.3,jump:1.3},shy:{guard:1.7}},airborne:{aggressive:{shoot:1.6},cautious:{evade:1.8},calm:{shoot:1.4,evade:1.4},cheerful:{evade:1.8},free:{jump:1.5},shy:{retreat:1.8}},dash_in:{aggressive:{jump:1.6},cautious:{guard:2,evade:1.6},calm:{strafe:1.7},cheerful:{evade:1.8,strafe:1.4},free:{jump:1.3},shy:{retreat:2,guard:1.6}},foe_guard:{aggressive:{shoot:1.3},cautious:{strafe:1.7},calm:{strafe:1.5},cheerful:{strafe:1.6},free:{jump:1.4},shy:{shoot:1.2}},foe_tumbling:{aggressive:{approach:1.5,jump:1.4},cautious:{shoot:1.4},calm:{shoot:1.3},cheerful:{approach:1.4},free:{jump:1.4},shy:{shoot:1.5}}},Rw={windup_melee:{guard:"近接予備動作を検知。防御",strafe:"大振り予備動作を検知。側方へ移動",evade:"振りかぶり中に回避",shoot:"振りかぶり中に先制攻撃",jump:"斬撃を跳躍回避。上方から照準",retreat:"斬撃範囲外まで後退"},windup_ranged:{evade:"射撃チャージを検知。発射前に回避",guard:"射撃チャージを検知。正面防御",approach:"発射前に近距離へ進入",strafe:"射線外へ側方移動"},airborne:{shoot:"跳躍中の敵機を射撃",evade:"降下攻撃を回避",jump:"空中迎撃",retreat:"着地点から離脱"},dash_in:{jump:"急接近を検知。跳躍迎撃",guard:"突進を検知。迎撃防御",strafe:"急接近をいなし、側方から後方へ回り込み",evade:"突進を側方跳躍で回避",retreat:"後退して間合いを復元"},foe_guard:{strafe:"正面防御を避けて攻撃角を変更",shoot:"敵機の防御越しに攻撃",jump:"防御を跳び越え、上方から照準"},foe_tumbling:{shoot:"敵機の姿勢制御喪失。回避復帰前に射撃",approach:"敵機の姿勢制御喪失。急速接近",jump:"敵機の姿勢制御喪失。跳躍攻撃"}},Cw={windup_melee:"近接攻撃予備動作に対応",windup_ranged:"射撃チャージに対応",airborne:"敵機の跳躍接近に対応",dash_in:"敵機の急接近に対応",foe_guard:"敵機の防御態勢に対応",foe_tumbling:"敵機の姿勢制御喪失に合わせて攻撃を変更"};function Vd(n,e){var t;return((t=Rw[n])==null?void 0:t[e])??Cw[n]}function A_(n,e){const i={...di[n.personality].weights},s=[`性格「${di[n.personality].label}」の基本傾向`],r=Ge[n.weapon].kind,a=r==="melee",o=Jd(n.weapon,n.rangeBand,n.engageRange);if(o){const u=n.distance/Dd,h=Zd(n.engageRange)?`攻撃の間合い(${xc(n.weapon,n.engageRange).toFixed(1)}m)`:`基本間合い(${o.min.toFixed(1)}〜${o.max.toFixed(1)}m)`;u>o.max?(i.approach*=1.8,i.jump*=1.4,a?(i.shoot*=.4,i.jump*=1.6,s.push(`${h}より遠いので近づきたい(近接武器は遠距離が苦手)`)):s.push(`${h}より遠いので接近を優先`)):u<o.min?(i.retreat*=2.6,i.strafe*=1.8,i.approach*=.3,i.jump*=.5,s.push(`${h}より近いので、下がって距離を取り直す`)):s.push(`${h}の内。動きは相棒の判断に任せる`)}else Lw(i,s,n.distance,r);Iw(i,s,n);const l=fw(n),c=l!==null&&e!==void 0&&e<pw(n);if(c&&l){const u=ww[l][n.personality];for(const h of Object.keys(u))i[h]*=u[h]??1}return{weights:i,reasons:s,trigger:l,reacted:c}}function Lw(n,e,t,i){const s=i==="melee",r=Zr(i)*Dd,a=!s&&t<r*pc,o=!s&&!a&&t<=r*mc;t>110?(n.approach*=1.8,n.jump*=1.4,s?(n.shoot*=.4,n.jump*=1.6,e.push("遠いので近づきたい(近接武器は遠距離が苦手)")):!a&&!o&&e.push("距離が遠いので接近を優先")):t<=55?(n.approach*=.3,n.shoot*=1.5,n.jump*=.5,n.strafe*=.7,e.push("間合いに入ったので攻撃寄り")):(n.shoot*=1.25,n.strafe*=1.6,e.push("間合いを保ちながら攻撃寄り")),a?(n.retreat*=2.6,n.strafe*=1.8,n.approach*=.3,e.push("射撃の間合いより近いので、下がって距離を取り直す")):o&&(n.approach*=.3,n.shoot*=1.2,n.strafe*=1.3,e.push("射撃の間合いを保って撃ち合う"))}function Iw(n,e,t){t.selfHpRatio>.3||(t.personality==="shy"||t.personality==="cautious"?(n.retreat*=2.2,n.guard*=1.8,n.approach*=.4,n.jump*=.3,e.push("HPが少なくて慎重になっている")):t.personality==="aggressive"?(n.shoot*=1.3,n.jump*=1.2,e.push("HPが少ないが攻めの姿勢は崩さない")):(n.evade*=1.5,n.guard*=1.3,n.jump*=.7,e.push("HPが少なくて守りを意識")))}function Pw(n,e,t,i){if(i!=null&&i.gambit)return Nw(n,i.gambit);const{weights:s,reasons:r,trigger:a,reacted:o}=A_(n,t),l=Object.entries(s),c=l.reduce((g,[,x])=>g+x,0);let u=Math.min(.999999,Math.max(0,e))*c,h="shoot";for(const[g,x]of l)if(u-=x,u<0){h=g;break}const d={base:r[0]};r.length>1&&(d.situation=r.slice(1).join(" / ")),o&&a&&(d.reaction=Vd(a,h));const p=d.reaction?[...r,d.reaction].join(" / "):r.join(" / ");return{action:h,trigger:a,reacted:o,reasonParts:d,reason:p}}function Nw(n,e){const{reasons:t}=A_(n),i=qd(e.rule),s=e.action,r=e.rule.cond,a=`ガンビット「${i}」`,o={base:t[0],gambit:a};t.length>1&&(o.situation=t.slice(1).join(" / "));let l=null;Hw(r)&&(l=r,o.reaction=Vd(r,s));const c=[...t,a,...o.reaction?[o.reaction]:[]].join(" / ");return{action:s,trigger:l,reacted:o.reaction!==void 0,reasonParts:o,reason:c,gambitLabel:i}}const Jl={windup_melee:"近接攻撃予備動作",windup_ranged:"射撃チャージ中",airborne:"跳躍接近",dash_in:"急接近",foe_guard:"防御態勢",foe_tumbling:"姿勢制御喪失"},wh={evade:"回避",guard:"ガード",lamp:"灯"},T_=["approach","shoot","evade","guard","retreat","strafe","jump","cover","corner"],Es={approach:"接近",shoot:"攻撃",evade:"回避",guard:"ガード",retreat:"後退",strafe:"回り込み",jump:"ジャンプ",cover:"壁陰に隠れる",corner:"壁際に追い込む"},pm={approach:"前に出る",shoot:"先に打ち込む",evade:"身をかわす",guard:"ガードで受ける",retreat:"下がって間合いを取る",strafe:"横へ回り込む",jump:"跳んで仕掛ける",cover:"壁陰に隠れる",corner:"壁際に追い込む"},Dw={windup_melee:"斬りかかる気配",windup_ranged:"射撃のチャージ",airborne:"跳び込み",dash_in:"詰め寄り",foe_guard:"相手の守り",foe_tumbling:"崩れた隙"};function Uw(n){if(!n||typeof n!="object")return null;const e=n;return e.version!==1||typeof e.rivalName!="string"||!Array.isArray(e.decisions)||!Array.isArray(e.hits)||e.result!=="win"&&e.result!=="lose"&&e.result!=="draw"||!Zl.includes(e.rivalPersonality)||!Zl.includes(e.playerPersonality)?null:e}function mm(n){let e=null;for(const t of T_)n[t]>0&&(e===null||n[t]>n[e])&&(e=t);return e}function gm(){return{approach:0,shoot:0,evade:0,guard:0,retreat:0,strafe:0,jump:0,cover:0,corner:0}}function w_(n){const e=n.decisions.filter(u=>u.actor==="player"),t=gm(),i=gm();let s=0,r=0;for(const u of e)t[u.action]+=1,u.trigger!==null&&(r+=1,u.reacted&&(s+=1,i[u.action]+=1));const a=di[n.playerPersonality].label,o=mm(t);if(!o)return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:`${a}な性格だが、今回は判断を下す前に決着した。`};const l=`${a}らしく、${pm[o]}判断が目立った（${e.length}回中${t[o]}回）。`;let c;if(r===0)c="相手の仕掛けを読む場面はなかった。";else if(s===0)c=`相手の仕掛けには${r}回とも反応できなかった。`;else{const u=mm(i);c=`相手の仕掛けには${r}回中${s}回反応し、${pm[u]}場面が多かった。`}return{actionCounts:t,reactionsHit:s,reactionsTotal:r,summaryText:l+c}}const _m=["ko_dealt","ko_taken","first_reaction","missed","feint","final"];function Fw(n){const e=_=>_==="player"?n.playerName||"この子":n.rivalName,t=_=>_==="player"?"rival":"player",i=(_,E)=>{let M;for(const R of n.decisions)R.actor===_&&R.tMs<=E&&(M=R);return M},s=_=>_.reacted&&_.reactionLine?`${Es[_.action]}「${_.reactionLine}」`:Es[_.action],r=_=>_?`（直前の判断：${s(_)}）`:"",a=[],o=_=>_.feintKill?"（フェイントが効いた）":"",l=n.hits.find(_=>_.attacker==="player");l&&a.push({kind:"ko_dealt",tMs:l.tMs,text:`${e("player")}の一撃が${e("rival")}を撃破した${o(l)}${r(i("player",l.tMs))}`});const c=n.hits.find(_=>_.attacker==="rival");c&&a.push({kind:"ko_taken",tMs:c.tMs,text:`${e("rival")}の一撃で${e("player")}が撃破された${o(c)}${r(i("rival",c.tMs))}`});const u=Array.isArray(n.feints)?n.feints:[],h=n.hits.find(_=>_.feintKill),d=h?[...u].reverse().find(_=>_.actor===h.attacker&&_.tMs<=h.tMs&&h.tMs-_.tMs<=Gd):void 0,p=d??u.find(_=>_.baited)??u[0];if(p){const _=p.kind==="melee"?"踏み込み":"溜め",E=p.baited?`。${e(t(p.actor))}の${wh[p.baited]}を誘った`:"",M=p===d?"。その隙の一撃で決着":"";a.push({kind:"feint",tMs:p.tMs,text:`フェイント：${e(p.actor)}の${_}は見せかけだった${E}${M}`})}const g=n.decisions.find(_=>_.actor==="player"&&_.reacted&&_.trigger!==null);g&&g.trigger&&a.push({kind:"first_reaction",tMs:g.tMs,text:`初めての読み勝ち：${e("rival")}：${Jl[g.trigger]} → ${e("player")}は${s(g)}`});const x=n.hits.find(_=>_.missedReaction);if(x){const _=t(x.attacker),E=i(_,x.tMs),M=E!=null&&E.trigger&&!E.reacted?`${Dw[E.trigger]}を見ていたのに`:"";a.push({kind:"missed",tMs:x.tMs,text:`読み負け：${e(_)}は${M}反応が間に合わず、撃破された`})}const f=i("player",1/0),m=i("rival",1/0);if(f||m){const _=[];f&&_.push(`${e("player")}は${s(f)}`),m&&_.push(`${e("rival")}は${s(m)}`),a.push({kind:"final",tMs:Math.max((f==null?void 0:f.tMs)??0,(m==null?void 0:m.tMs)??0),text:`最後の読み合い：${_.join("、")}`})}return a.sort((_,E)=>_.tMs-E.tMs||_m.indexOf(_.kind)-_m.indexOf(E.kind))}const Ow=2500,R_=10,C_=25,Bw=1.8,gc={windup_melee:null,windup_ranged:null,airborne:null,dash_in:null,foe_guard:null,foe_tumbling:null,foe_far:{min:2,max:60,def:C_,step:.5,unit:"m"},foe_near:{min:.5,max:20,def:Bw,step:.1,unit:"m"},los_blocked:null,foe_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},self_near_wall:{min:.5,max:12,def:2,step:.5,unit:"m"},foe_overheated:null},Bt=(n,e,t)=>Math.min(t,Math.max(e,n));function jl(n){const e=gc[n.cond];return e?typeof n.param=="number"&&Number.isFinite(n.param)?n.param:e.def:null}function ao(n){const e=n.cooldownSec;return typeof e=="number"&&Number.isFinite(e)&&e>=0?e*1e3:Ow}function L_(n,e){const t=gc[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Bt(e,t.min,t.max)}function I_(n){if(!(typeof n!="number"||!Number.isFinite(n)))return Bt(n,0,R_)}const To={approach:{label:"停止距離",min:.8,max:30,step:.1,unit:"m"},shoot:{label:"間合い",min:.8,max:60,step:.2,unit:"m"},evade:null,guard:null,retreat:{label:"距離",min:.5,max:40,step:.5,unit:"m"},strafe:{label:"半径",min:.8,max:30,step:.2,unit:"m"},jump:null,cover:{label:"壁からの距離",min:.5,max:3,step:.1,unit:"m"},corner:{label:"間合い",min:.8,max:30,step:.2,unit:"m"}},pu=2500;function Wd(n,e){const t=To[n];if(!(!t||typeof e!="number"||!Number.isFinite(e)))return Bt(e,t.min,t.max)}function oo(n){return Wd(n.action,n.aparam)??null}const P_=["windup_melee","windup_ranged","airborne","dash_in","foe_guard","foe_tumbling"],zw=[...P_,"foe_far","foe_near","los_blocked","foe_near_wall","self_near_wall","foe_overheated"],kw={windup_ranged:"相手が射撃チャージ",windup_melee:"相手が斬りかかり",airborne:"相手が滞空",dash_in:"相手が詰めてきた",foe_guard:"相手が防御中",foe_tumbling:"相手がタンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線が遮られている",foe_near_wall:"敵が壁際",self_near_wall:"自分が壁際",foe_overheated:"相手がオーバーヒート中"},Xd={windup_ranged:"射撃チャージ中",windup_melee:"斬りかかり",airborne:"滞空中",dash_in:"詰めてきた",foe_guard:"防御中",foe_tumbling:"タンブル中",foe_far:"距離が遠い",foe_near:"距離が近い",los_blocked:"射線遮断",foe_near_wall:"敵壁際",self_near_wall:"自分壁際",foe_overheated:"オーバーヒート中"};function Hw(n){return P_.includes(n)}function $d(n,e=!1){const t=(e?Xd:kw)[n.cond],i=jl(n),s=gc[n.cond];if(i===null||!s)return t;const r=`${+i.toFixed(2)}${s.unit}`,a=n.cond==="foe_far"?"超":n.cond==="foe_near"?"未満":"以下";return`${t}(${r}${a})`}function N_(n){const e=n.side==="right"?"（右）":n.side==="left"?"（左）":"",t=oo(n),i=To[n.action],s=t!==null&&i?`（${i.label}${t.toFixed(1)}${i.unit}）`:"";return`${Es[n.action]}${e}${s}`}function qd(n){return`${$d(n)} → ${N_(n)}`}function Gw(n,e){const t=e.snap,i=jl(n)??0;switch(n.cond){case"windup_melee":return t.windingUp&&t.windupKind==="melee";case"windup_ranged":return t.windingUp&&t.windupKind==="ranged";case"airborne":return t.airborne;case"dash_in":return t.dashingToward;case"foe_guard":return t.guarding;case"foe_tumbling":return t.tumbling;case"foe_far":return e.distance>i;case"foe_near":return e.distance<i;case"los_blocked":return!!e.selfPos&&!!e.foePos&&hi(e.selfPos.x,e.selfAlt??0,e.selfPos.z,e.foePos.x,e.foeAlt??0,e.foePos.z,0)!==null;case"foe_near_wall":return!!e.foePos&&Th(e.foePos)<=i;case"self_near_wall":return!!e.selfPos&&Th(e.selfPos)<=i;case"foe_overheated":return!!t.overheated}}function Vw(n,e,t,i){for(const s of n){const r=t[s.id];if(!(r!==void 0&&i-r<ao(s))&&Gw(s,e))return{rule:s,action:s.action}}return null}function Kd(n){return 3+Math.min(5,Math.floor(Math.max(0,n)/5))}function Rh(){return[{id:"g1",cond:"windup_ranged",action:"guard"},{id:"g2",cond:"dash_in",action:"strafe",side:"right"}]}const xm=[[],[{cond:"windup_ranged",action:"guard"}],[{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"}],[{cond:"windup_ranged",action:"retreat"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_ranged",action:"retreat"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"windup_ranged",action:"cover"}],[{cond:"foe_near_wall",param:2,action:"corner"},{cond:"foe_tumbling",action:"shoot"},{cond:"windup_melee",action:"evade"},{cond:"windup_ranged",action:"guard"},{cond:"dash_in",action:"strafe",side:"right"},{cond:"foe_guard",action:"approach"},{cond:"windup_ranged",action:"cover"}]];function Ww(n){const e=Math.min(xm.length-1,Math.max(0,Math.floor(n)||0));return xm[e].map((t,i)=>({...t,id:`r${i+1}`}))}function Xw(n){if(!Array.isArray(n))return Rh();const e=[],t=new Set;for(const i of n){if(!i||typeof i!="object")continue;const s=i;if(typeof s.id!="string"||!s.id||t.has(s.id)||!zw.includes(s.cond)||!T_.includes(s.action))continue;const r={id:s.id,cond:s.cond,action:s.action};(s.side==="left"||s.side==="right")&&(r.side=s.side);const a=L_(r.cond,s.param);a!==void 0&&(r.param=a);const o=I_(s.cooldownSec);o!==void 0&&(r.cooldownSec=o);const l=Wd(r.action,s.aparam);l!==void 0&&(r.aparam=l),t.add(s.id),e.push(r)}return n.length>0&&e.length===0?Rh():e}const Ks={min:.8,max:60,step:.2},Yd=1.8,$w=1;function D_(n){return Ge[n].kind==="ranged"?{min:10,max:18}:{min:.8,max:1.6}}function U_(n,e,t="min"){const i=n&&typeof n=="object"?n:null,s=o=>typeof o=="number"&&Number.isFinite(o);if(!i||!s(i.min)||!s(i.max))return D_(e);let r=Bt(i.min,Ks.min,Ks.max),a=Bt(i.max,Ks.min,Ks.max);return r>a&&(t==="min"?a=r:r=a),{min:r,max:a}}function _c(n,e){if(Ge[e].kind==="ranged")return{min:n.min,max:n.max};const t=Math.min(n.max,Yd);return{min:Math.min(n.min,$w,t),max:t}}function Zd(n){return typeof n=="number"&&Number.isFinite(n)&&n>0}function xc(n,e){return Ge[n].kind==="melee"?Math.min(e,Yd):e}function qw(n,e){const t=xc(n,e);let i=t*mc;return Ge[n].kind==="melee"&&(i=Math.min(i,Yd)),{min:Math.min(t*pc,i),max:i}}function Jd(n,e,t){return Zd(t)?qw(n,t):e?_c(e,n):null}const Ch={min:.7,max:1.6},Kw=900,Yw=["evade","strafe","retreat","guard"];function vm(n){return Yw.includes(n)}function wo(n,e,t){const i=Ge[n].kind;if(i!=="ranged")return null;const s=Zr(i),r=Jd(n,e,t)??{min:s*pc,max:s*mc};return{min:r.min*Ch.min,max:r.max*Ch.max}}function Zw(n,e,t,i){const s=wo(n,t,i);return s!==null&&e>=s.min&&e<=s.max}function Jw(n,e){return Ge[n].kind==="ranged"&&e.inEnvelope&&e.losClear&&e.cooldownReady}const jw={fire_first:"撃てる間合い。かわしながら撃ち返す",counter:"かわした直後、反撃に転じる"};function Qw(n,e){const t=Ge[e.weapon].kind==="ranged",i=e.counterUntil>e.nowMs,s=h=>{let d=i?e.counterUntil:0;return t?h.action==="shoot"?d=0:h.reacted&&vm(h.action)&&(d=e.nowMs+Kw):d=0,{decision:h,override:null,moveAlong:null,counterUntil:d}};if(n.gambitLabel!==void 0||!t||!e.fireReady||n.action==="shoot")return s(n);let r=null;if(i?r="counter":n.reacted&&vm(n.action)&&(r="fire_first"),!r)return s(n);const a=n.action,o=a==="evade"||a==="strafe"||a==="retreat"?a:null,l={...n.reasonParts};n.reacted&&n.trigger&&(l.reaction=Vd(n.trigger,"shoot"));const c=jw[r],u=[l.base,l.situation,l.reaction,c].filter(h=>!!h);return{decision:{...n,action:"shoot",reasonParts:l,reason:u.join(" / ")},override:r,moveAlong:o,counterUntil:0}}function Ro(n,e,t){const i=wo(n,e,t);return i?i.max:HT}const eR="遠いので全速で間合いへ詰める",Mm=["windup_melee","windup_ranged"];function tR(n,e){const t=n.reacted&&n.trigger!==null&&Mm.includes(n.trigger);if(n.gambitLabel!==void 0||t||e.distWorld<=Ro(e.weapon,e.band,e.engageRange))return{decision:n,rush:!1};const{base:i,situation:s}=n.reasonParts,r=[i,s,eR].filter(l=>!!l).join(" / "),a=n.trigger!==null&&Mm.includes(n.trigger)?n.trigger:null,o={base:i};return s&&(o.situation=s),{decision:{...n,action:"approach",trigger:a,reacted:!1,reasonParts:o,reason:r},rush:!0}}const ym=[2,2,3,3,4,4];function Sm(n,e){const t=Ge[n].volley;if(n!=="missile"||e===void 0||e===null)return t;const i=Math.min(ym.length-1,Math.max(0,Math.floor(e)||0));return Math.min(t,ym[i])}function bm(n,e=Ge[n].volley){return Math.max(0,e-1)*Ge[n].volleyIntervalMs}const nR=.06;function iR(n,e){return Math.max(0,Math.floor(n))*(1-Bt(e,0,1))*nR}const F_=2.4,sR=3500,rR=1.3,aR=.8,oR=300,Em=.4,lR=.2,cR=.15,uR=F_,hR=120,jd=(n,e)=>({x:n.x*e,y:n.y*e,z:n.z*e}),zn=n=>{const e=sr(n);return e>1e-9?jd(n,1/e):{x:0,y:0,z:1}},O_=(n,e)=>Math.acos(Bt(li(zn(n),zn(e)),-1,1));function dR(n){const e=Math.max(1,Math.floor(n));return Array.from({length:e},(t,i)=>({yaw:e===1?0:-Em+2*Em*i/(e-1),pitch:lR}))}function fR(n,e,t,i,s=Ge.missile.projectileSpeed){const r=e.x-n.x,a=e.z-n.z,o=(Math.hypot(r,a)>1e-6?Math.atan2(r,a):0)+t,l=Math.cos(i);return{pos:{...n},vel:{x:Math.sin(o)*l*s,y:Math.sin(i)*s,z:Math.cos(o)*l*s},ageMs:0,locked:!0,los:zn(_n(e,n)),losOverMs:0}}function pR(n,e,t){return t>0?O_(n,e)/t:0}function mR(n,e,t){const i=zn(n),s=zn(e),r=Math.acos(Bt(li(i,s),-1,1)),a=Math.max(0,t);if(r<=a)return s;const o=Math.sin(r);if(o<1e-6){const u=zn({x:i.z,y:0,z:-i.x});return zn({x:i.x*Math.cos(a)+u.x*Math.sin(a),y:i.y*Math.cos(a),z:i.z*Math.cos(a)+u.z*Math.sin(a)})}const l=Math.sin(r-a)/o,c=Math.sin(a)/o;return zn({x:i.x*l+s.x*c,y:i.y*l+s.y*c,z:i.z*l+s.z*c})}function gR(n,e,t){const i=Math.max(0,t),s=sr(n.vel);let r=zn(n.vel),a=n.locked,o=n.los,l=n.losOverMs??0;if(a){const u=_n(e,n.pos),h=zn(u),d=n.ageMs>=oR;d&&o&&(l=pR(o,h,i)>uR?l+i*1e3:0),o=h,d&&(O_(r,u)>aR||l>=hR)?a=!1:r=mR(r,u,F_*i)}const c=jd(r,s);return{pos:{x:n.pos.x+c.x*i,y:n.pos.y+c.y*i,z:n.pos.z+c.z*i},vel:c,ageMs:n.ageMs+i*1e3,locked:a,los:o,losOverMs:l}}function _R(n,e,t){const i=_n(e,n),s=li(i,i),r=s<1e-12?0:Bt(li(_n(t,n),i)/s,0,1);return sr(_n(t,{x:n.x+i.x*r,y:n.y+i.y*r,z:n.z+i.z*r}))}function Am(n,e,t,i,s=cn){return hi(n.x,n.y,n.z,e.x,e.y,e.z,cR,s)?"tower":_R(n,e,t)<=rR?"hit":e.y<=0?"ground":i>=sR?"expired":null}const B_=1.2,xR=.5,vR=Math.PI/3,MR=5,yR=25,SR=1.5,bR=8,Lh=.1,ER=120,Qd=14,AR=4.3*1.5*1.4*1.6,TR=5.2,wR=2.2,Tm=(n,e)=>({x:n.y*e.z-n.z*e.y,y:n.z*e.x-n.x*e.z,z:n.x*e.y-n.y*e.x});function RR(n){return Bt(MR-n*yR,SR,bR)}function z_(n,e,t,i){const s=i>0?sr(_n(e,n))/i:0;return{x:e.x+t.x*s,y:e.y+t.y*s,z:e.z+t.z*s}}function CR(n,e){return Bt(Math.min(n,e),0,1)}function LR(n,e,t,i,s){const r=zn(n),a=Math.abs(r.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},o=zn(Tm(r,a)),l=Tm(r,o),c=Math.max(0,e)*Math.PI/180*CR(i,s),u=t*Math.PI*2,h=Math.cos(c),d=Math.sin(c),p=o.x*Math.cos(u)+l.x*Math.sin(u),g=o.y*Math.cos(u)+l.y*Math.sin(u),x=o.z*Math.cos(u)+l.z*Math.sin(u);return zn({x:r.x*h+p*d,y:r.y*h+g*d,z:r.z*h+x*d})}function IR(n,e,t,i,s){const r=s(),a=s(),o=s();return jd(LR(_n(e,n),i,r,a,o),t)}function k_(n,e){const t=-e.x,i=-e.z,s=Math.hypot(t,i);return s<1e-9?!1:(Math.sin(n)*t+Math.cos(n)*i)/s>=Math.cos(vR)-1e-12}function PR(n,e,t){return n&&k_(e,t)?xR:B_}function wm(n,e,t,i,s,r,a=cn){const o=kd(n,e,t,i);if(o.dist<=s){const c=Hd(n,e,t,i,s)??o.t,u={x:n.x+(e.x-n.x)*c,y:n.y+(e.y-n.y)*c,z:n.z+(e.z-n.z)*c},h=hi(n.x,n.y,n.z,u.x,u.y,u.z,Lh,a);return h?{kind:"tower",obstacle:h}:{kind:"hit",t:c}}const l=hi(n.x,n.y,n.z,e.x,e.y,e.z,Lh,a);return l?{kind:"tower",obstacle:l}:e.y<=0?{kind:"ground"}:r>=ER?{kind:"spent"}:null}function H_(n,e,t,i,s=Qd){const r=Math.hypot(t,i);if(r<1e-9)return[n,e];const a=t/r,o=i/r,l=n*a+e*o;return l>=s?[n,e]:[n+a*(s-l),e+o*(s-l)]}const NR=1;function G_(n,e,t=NR){if(!n)return{x:e.x,y:e.y,z:e.z};const i=Bt(t,0,1);return{x:n.x*i+e.x*(1-i),y:n.y*i+e.y*(1-i),z:n.z*i+e.z*(1-i)}}const Rm=450,DR=900,Ih=3.1*1.4*1.6,V_=.8,UR=1.6,FR=.6,OR=8,ef=.5,W_=60,BR=.45;function tf(n){return Rm+Bt(n,0,1)*(DR-Rm)}function Ph(n,e,t){const i=Zr(Ge[n].kind),s=Jd(n,e,t)??{min:i*pc,max:i*mc};return{hold:(s.min+s.max)/2,far:s.max}}function zR(n){let e=Ih*V_*Math.max(0,n.moveMul);n.melee&&n.distW<=OR&&(e=Math.min(e,Ih/Math.max(1,n.boostMul)));const t=e*FR,i=Bt((n.distW-n.holdDist)*UR,-t,t);return{x:n.dirX*i-n.dirZ*n.side*e,z:n.dirZ*i+n.dirX*n.side*e}}const kR=80,Cm=100,HR=250,Lm=350,GR=550;function X_(n,e,t){const i=t!==null?kR:W_,s=t!==null?t:e;if(n>=i)return 0;const r=Math.max(1e-6,i-s);return BR*Bt((i-n)/r,0,1)}function VR(n){return Cm+Bt(n,0,1)*(HR-Cm)}function WR(n){return Lm+Bt(n,0,1)*(GR-Lm)}function Im(n,e,t,i,s,r,a,o=cn){if(s<=0)return!1;const l=r>0?o.filter(c=>c.h>r):o;return Ud(n,e,n+t*s,e+i*s,a,l)!==null}function XR(n,e,t,i,s=0){const r=Math.hypot(e.x,e.z);if(r<1e-9)return{vx:e.x,vz:e.z};const a=i??r*ef;if(!(a>0))return{vx:e.x,vz:e.z};const o=e.x/r,l=e.z/r,c=-l,u=o;let h=null;for(const E of t){const M=E.x-n.x,R=E.z-n.z,A=E.r+s,v=M*o+R*l,S=M*c+R*u;v<=0||v-A>a||Math.abs(S)>=A||(!h||v<h.along)&&(h={rx:M,rz:R,along:v,lat:S,c:A})}if(!h)return{vx:e.x,vz:e.z};const d=h.lat>0?-1:1,p=Math.hypot(h.rx,h.rz),g=h.rx/p,x=h.rz/p,f=p>h.c?Math.asin(h.c/p):Math.PI/2,m=Math.cos(f),_=Math.sin(f)*d;return{vx:(g*m-x*_)*r,vz:(x*m+g*_)*r}}const Pm=3.5,$R=16,qR=3,Nm=1e3,KR=2e3;function YR(n,e){return(Math.max(0,n)+Math.max(0,e))/2}function ZR(n){return(Bt(n,0,1)*2-1)*qR}function JR(n){return Nm+Bt(n,0,1)*(KR-Nm)}function jR(n,e,t,i,s,r){if(i===null||r||n>Fd||i<Pm)return p_(n,e,t);const a=Bt(i+s,Pm,$R);return t?Math.max(a,d_):a}const QR=700,Dm=250,eC=500,tC=M_;function $_(n,e){return Math.min(AR*Math.max(0,n),tC/Math.max(1,e))}function nC(n,e,t,i){const s=i?i==="right"?1:-1:t<.5?1:-1;return{startMs:n,untilMs:n+QR,flipAtMs:n+Dm+Bt(e,0,1)*(eC-Dm),side:s}}function nf(n,e){return!n||e<n.startMs||e>=n.untilMs?0:e<n.flipAtMs?n.side:n.side===1?-1:1}function Pr(n,e,t,i){if(Zd(t))return xc(n,t);const s=Zr(Ge[n].kind);if(!e)return s;const r=_c(e,n),a=Bt(s,r.min,r.max);return i!==void 0&&i<=a?r.min:a}const iC={ranged:[{min:6.6,max:30},{min:8,max:26.6},{min:9.4,max:23.4},{min:10,max:20.6},{min:11.4,max:18.6},{min:12,max:16.6}],melee:[{min:.8,max:3},{min:.8,max:2.6},{min:.8,max:2.2},{min:.8,max:1.8},{min:.8,max:1.6},{min:.8,max:1.4}]};function sC(n,e){const t=iC[Ge[e].kind],i=Math.min(t.length-1,Math.max(0,Math.floor(n)||0));return{...t[i]}}const q_=30;function rC(n,e){return Ge[e].kind!=="ranged"?{...n}:{min:n.min,max:Math.max(n.max,q_)}}const aC=q_;function oC(n){return Math.max(n,aC)*Ch.max}function lC(n,e,t){return n+Math.max(0,e)*(t/1e3)}function cC(n){return Ge[n.weapon].kind==="ranged"&&n.approaching&&n.intent&&!n.windingUp&&!n.tumbling&&n.cooldownReady&&n.distWorld<=n.lockRange&&n.losClear}const wr={normal:.25,rare:.15,super:.05},K_=[{id:"back:ribbon",label:"リボン",kind:"back",value:"ribbon",rarity:"normal",unlockable:!0},{id:"weapon:hammer",label:"ハンマー",kind:"weapon",value:"hammer",rarity:"normal",unlockable:!0},{id:"ear:rabbit",label:"うさ耳",kind:"ear",value:"rabbit",rarity:"rare",unlockable:!0},{id:"back:jet",label:"ジェットパック",kind:"back",value:"jet",rarity:"rare",unlockable:!0},{id:"ear:headgear",label:"ヘッドギア",kind:"ear",value:"headgear",rarity:"super",unlockable:!0},{id:"weapon:dagger",label:"デュアルダガー",kind:"weapon",value:"dagger",rarity:"super",unlockable:!0}];function uC(n,e){const t=Math.min(.999999,Math.max(0,e)),i=t<wr.super?["super","rare","normal"]:t<wr.super+wr.rare?["rare","normal"]:t<wr.super+wr.rare+wr.normal?["normal"]:[];if(i.length===0)return{droppedId:null,rarity:null,bonusCoins:0};for(const s of i){const r=K_.filter(a=>a.rarity===s&&!n.includes(a.id));if(r.length>0){const a=t*997%1;return{droppedId:r[Math.floor(a*r.length)%r.length].id,rarity:s,bonusCoins:0}}}return{droppedId:null,rarity:null,bonusCoins:50}}function hC(n,e){return n?{coins:35+Math.max(0,Math.floor(e)||0)*10}:{coins:8}}const Xs=[{name:"ブロンズ",minWins:0},{name:"シルバー",minWins:5},{name:"ゴールド",minWins:12},{name:"プラチナ",minWins:22},{name:"ダイヤ",minWins:35},{name:"マスター",minWins:55}];function $s(n){let e=0;for(let i=0;i<Xs.length;i++)n>=Xs[i].minWins&&(e=i);const t=e+1<Xs.length?Xs[e+1]:null;return{rank:Xs[e],index:e,next:t,winsToNext:t?t.minWins-n:0}}const mu=[{name:"ミント",personality:"cheerful",weapon:"blaster",hairStyle:"twin",hairColor:"#57b96a",outfitColor:"#3cb8a6",ear:"cat",back:"wing"},{name:"ソラ",personality:"free",weapon:"blaster",hairStyle:"short",hairColor:"#5aa7e5",outfitColor:"#5aa7e5",ear:"antenna",back:"none"},{name:"ピノ",personality:"shy",weapon:"wand",hairStyle:"braid",hairColor:"#b58a3c",outfitColor:"#e5a83c",ear:"none",back:"pack"},{name:"カエデ",personality:"calm",weapon:"blade",hairStyle:"long",hairColor:"#a03c2e",outfitColor:"#9a6ff0",ear:"none",back:"ribbon"},{name:"ユズ",personality:"aggressive",weapon:"hammer",hairStyle:"ponytail",hairColor:"#e5a83c",outfitColor:"#e56363",ear:"cat",back:"none"},{name:"リン",personality:"cautious",weapon:"wand",hairStyle:"bob",hairColor:"#666f7a",outfitColor:"#7a6ff0",ear:"headgear",back:"pack"},{name:"アカリ",personality:"aggressive",weapon:"dagger",hairStyle:"twin",hairColor:"#e56363",outfitColor:"#e5639a",ear:"rabbit",back:"jet"},{name:"ハヤテ",personality:"cheerful",weapon:"missile",hairStyle:"short",hairColor:"#d9d9e3",outfitColor:"#5a6b8c",ear:"antenna",back:"jet"},{name:"シズク",personality:"calm",weapon:"blade",hairStyle:"braid",hairColor:"#3cb8a6",outfitColor:"#4455cc",ear:"antenna",back:"wing"}];function dC(n){return{spec:mu[Math.floor(Math.min(.999999,Math.max(0,n))*mu.length)%mu.length]}}const fC=6,pC=3.33,mC=10;function gC(n){return n==="foe_low_hp"?"foe_tumbling":n==="self_low_hp"?"windup_ranged":null}function _C(n,e){let t=n.rangeBand;const i=t&&typeof t=="object"?t:null;if(Ge[e].kind==="ranged"&&i&&typeof i.min=="number"&&typeof i.max=="number"&&Number.isFinite(i.min)&&Number.isFinite(i.max)&&i.max<=fC){const r=a=>Math.round(a*pC*100)/100;t={min:r(i.min),max:r(i.max)}}const s=Array.isArray(n.gambits)?n.gambits.map(r=>{if(!r||typeof r!="object")return r;const a=r,o=gC(a.cond);if(o){const l={...a,cond:o};return delete l.param,l}return a.cond==="foe_far"&&typeof a.param=="number"&&a.param<mC?{...a,param:C_}:r}):n.gambits;return{rangeBand:t,gambits:s}}const Nh=3,vc=3,xC=4e3,vC=5,MC=Qd;function yC(n=0){return{lamps:Nh,used:0,lastAttackAt:n,lastThreatAt:n,lastRegenAt:n}}function SC(n,e,t){return n||t<e}function bC(n,e,t){return e||n.lamps<=0?!1:(n.lamps-=1,n.used+=1,n.lastThreatAt=t,!0)}function EC(n,e,t){if(e&&(n.lastAttackAt=t),n.lamps>=vc)return!1;const i=Math.max(n.lastAttackAt,n.lastThreatAt,n.lastRegenAt);return t-i<xC?!1:(n.lamps+=1,n.lastRegenAt=t,!0)}function AC(n,e=cn){const t=Math.hypot(n.shotVel.x,n.shotVel.z),i=t<1e-9?1:-n.shotVel.z/t,s=t<1e-9?0:n.shotVel.x/t,r=(n.center.x-n.shotFrom.x)*i+(n.center.z-n.shotFrom.z)*s,a=n.vel.x*i+n.vel.z*s,o=1e-6,l=r>o?1:r<-o||a<-o?-1:1,c=p=>{const g=vC+(p===l?0:Math.abs(r));return{x:n.center.x+i*p*g,z:n.center.z+s*p*g,dirX:i*p,dirZ:s*p,side:p}},u=p=>Math.hypot(p.x,p.z)>wn||hi(n.center.x,n.altitude,n.center.z,p.x,n.altitude,p.z,n.bodyR,e)!==null,h=c(l);if(!u(h))return h;const d=c(l===1?-1:1);return u(d)?h:d}const sf=n=>n==="strafe"||n==="evade";function TC(n,e){n.cond=e,delete n.param}function wC(n,e){n.action=e,sf(e)?n.side=n.side??"right":delete n.side,delete n.aparam}function RC(n,e){const t=L_(n.cond,e);t===void 0?delete n.param:n.param=t}function CC(n,e){const t=I_(e);t===void 0?delete n.cooldownSec:n.cooldownSec=t}function LC(n,e){const t=e===null?void 0:Wd(n.action,e);t===void 0?delete n.aparam:n.aparam=t}function Um(n,e,t){return e<0||t<0||e>=n.length||t>=n.length||e===t?!1:([n[e],n[t]]=[n[t],n[e]],!0)}function Fm(n,e,t){const i=Math.round(n/t.step)*t.step,s=Math.abs(i-n)<1e-9?n+e*t.step:e>0?Math.ceil(n/t.step)*t.step:Math.floor(n/t.step)*t.step;return Math.min(t.max,Math.max(t.min,+s.toFixed(4)))}function Y_(n,e){return Math.min(e.max,Math.max(e.min,+(Math.round(n/e.step)*e.step).toFixed(4)))}const IC={min:0,max:R_,step:.5};function PC(n){const e=To[n];return e?Y_((e.min+e.max)/2,e):null}function NC(n){const e=sf(n.action)?n.side==="left"?"（左）":"（右）":"";return`${Es[n.action]}${e}`}function Mc(n){return`${$d(n,!0)} → ${NC(n)}`}function Z_(n){const e=[],t=To[n.action],i=oo(n);return t&&i!==null&&e.push(`${t.label}${i.toFixed(1)}${t.unit}`),e.push(`再発動 ${+(ao(n)/1e3).toFixed(2)}秒`),e.join(" ・ ")}function DC(n){return n==="foe_far"?"超":n==="foe_near"?"未満":"以下"}const UC=[{title:"相手の仕掛け",items:["windup_ranged","windup_melee","dash_in","airborne"]},{title:"相手の状態",items:["foe_guard","foe_tumbling","foe_overheated"]},{title:"距離",items:["foe_far","foe_near"]},{title:"地形",items:["los_blocked","foe_near_wall","self_near_wall"]}],FC=[{title:"守る・かわす",items:["guard","evade","retreat","cover"]},{title:"動く",items:["strafe","jump"]},{title:"攻める",items:["shoot","approach","corner"]}],OC={windup_ranged:"射撃の溜め・ロックしたミサイルが飛来中",windup_melee:"近接攻撃の溜めに入った",dash_in:"ダッシュでこちらへ詰めてきた",airborne:"相手が空中にいる",foe_guard:"相手がガードを構えている",foe_tumbling:"衝突で姿勢を崩している",foe_far:"相手との距離がしきい値より遠い",foe_near:"相手との距離がしきい値より近い",los_blocked:"障害物で射線が通らない",foe_near_wall:"相手が外壁のそばにいる",self_near_wall:"自分が外壁のそばにいる",foe_overheated:"飛びすぎて熱がたまり、冷めるまで飛べない"},BC=n=>Xd[n],zC=[{key:"dodge_shot",title:"射撃チャージを避ける",hint:"撃たれる直前に横へ回避",rule:{cond:"windup_ranged",action:"evade",side:"right"}},{key:"dodge_missile",title:"ミサイルを避ける",hint:"飛来中は横へ回り込んで振り切る",rule:{cond:"windup_ranged",action:"strafe",side:"right"}},{key:"flank_rush",title:"詰めてきたら回り込む",hint:"突っ込んできた相手の横へ",rule:{cond:"dash_in",action:"strafe",side:"right"}},{key:"punish_tumble",title:"タンブル中を狙う",hint:"姿勢を崩した隙に攻撃",rule:{cond:"foe_tumbling",action:"shoot"}},{key:"take_cover",title:"壁陰に隠れる",hint:"撃たれそうなら障害物の陰へ",rule:{cond:"windup_ranged",action:"cover"}},{key:"corner",title:"壁際に追い込む",hint:"相手が外壁のそばなら押し込む",rule:{cond:"foe_near_wall",param:2,action:"corner"}},{key:"keep_away",title:"近づかれたら距離を取る",hint:"間合いの内側に入られたら後退",rule:{cond:"foe_near",action:"retreat"}},{key:"custom",title:"カスタム",hint:"条件と行動を自分で選ぶ",rule:{cond:"windup_ranged",action:"evade",side:"right"}}];function Om(n,e){return{id:e,...n.rule}}function kC(n,e){if(!Array.isArray(n))return[];const t=new Set(e.map(s=>s.id)),i=[];for(const s of n)typeof s=="string"&&t.has(s)&&!i.includes(s)&&i.push(s);return i}function HC(n,e){const t=[];return n.forEach((i,s)=>{e.includes(i.id)||t.push({rule:i,no:s+1})}),t}function GC(n,e,t){const i=n.filter(s=>s!==e);return t?i:[...i,e]}const _i={minCutIntervalMs:2600,blendMs:450,hardCutDist:14,killcamBlendMs:700,foeCutMs:1100,missileCutMs:1300,dollyRiseMs:160,dollyHoldMs:220,dollyReleaseMs:380,dollyAmount:.2,approachFarDist:90,approachNearDist:25,fovBase:44,fovWide:46,fovDolly:42,killcamFollowBreakupMs:1500,killcamFollowGroundMs:600,killcamHoldMs:1400,aimRate:3.5},gu={back:4.35,height:-.5,shoulder:1.35},_u={back:5.1,height:-.5,shoulder:1.85},xu={back:4.55,height:-.5,shoulder:1.5},VC={back:4.7,height:-.35,shoulder:1.2},J_=1.2,rf=.6,Bm=.95;function j_(n){return{shot:"base",since:n,until:1/0,lastCutAt:n,cuts:0,dollyFrom:-1/0,dollyLast:-1/0}}const Dh=n=>Math.min(1,Math.max(0,n)),af=n=>{const e=Dh(n);return e*e*(3-2*e)},Ys=(n,e,t)=>n+(e-n)*t,zm=(n,e,t)=>({x:Ys(n.x,e.x,t),y:Ys(n.y,e.y,t),z:Ys(n.z,e.z,t)});function Q_(n,e,t){const i=Dh((e-n.dollyFrom)/t.dollyRiseMs),s=1-Dh((e-n.dollyLast-t.dollyHoldMs)/t.dollyReleaseMs);return Math.min(i,s)}function WC(n,e,t=_i){return af(Q_(n,e,t))}function XC(n,e,t,i=_i){if(e==="ko")return n.shot==="killcam"?n:{...n,shot:"killcam",since:t,until:1/0,lastCutAt:t,cuts:n.cuts+1};if(n.shot==="killcam")return n;if(e==="playerFire"){const r=Q_(n,t,i);return{...n,dollyFrom:t-r*i.dollyRiseMs,dollyLast:t}}if(n.shot==="foeCut")return e==="foeSalvo"?{...n,shot:"missileCut",since:t,until:t+i.missileCutMs}:n;if(n.shot!=="base"||t-n.lastCutAt<i.minCutIntervalMs)return n;const s=e==="foeSalvo";return{...n,shot:s?"missileCut":"foeCut",since:t,until:t+(s?i.missileCutMs:i.foeCutMs),lastCutAt:t,cuts:n.cuts+1}}function $C(n,e,t){return!(n.shot==="foeCut"||n.shot==="missileCut")||!(e>=n.until||n.shot==="missileCut"&&!t&&e-n.since>250)?n:{...n,shot:"base",since:e,until:1/0,lastCutAt:e,cuts:n.cuts+1}}function qC(n,e,t,i=_i){const s=t?i.killcamFollowBreakupMs:i.killcamFollowGroundMs;return e-n.since<s?"follow":"orbit"}function KC(n,e=_i){return af((n-e.approachNearDist)/(e.approachFarDist-e.approachNearDist))}function Cl(n,e){return{...n,shoulder:n.shoulder*Math.min(1,Math.max(.45,e))}}function YC(n,e,t,i=_i){const s=Cl({back:Ys(gu.back,_u.back,n)*(1-i.dollyAmount*e),height:Ys(gu.height,_u.height,n),shoulder:Ys(gu.shoulder,_u.shoulder,n)},t),r=Ys(i.fovBase,i.fovWide,n)+(i.fovDolly-i.fovBase)*e;return{params:s,fov:r}}function Ba(n,e){const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=Math.max(-Bm,Math.min(Bm,Math.atan2(e.y-n.y,s)));return{yaw:s>1e-6?Math.atan2(t,i):0,pitch:r}}function km(n,e,t){let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+i*t}function ZC(n,e,t=_i){const i=t.aimRate*Math.min(1,Math.max(.25,n/4));return 1-Math.exp(-i*e)}const wi=n=>({x:n.x,y:n.y+J_,z:n.z});function ex(n,e){let t=0,i=0,s=0,r=0;for(const l of e){const c=l.x-n.x,u=l.y-n.y,h=l.z-n.z,d=Math.hypot(c,u,h);d<1e-6||(t+=c/d,i+=u/d,s+=h/d,r+=d)}const a=Math.hypot(t,i,s);if(a<1e-6||r<=0)return e.length>0?{...e[0]}:{...n,z:n.z+1};const o=Math.max(1,r/e.length);return{x:n.x+t/a*o,y:n.y+i/a*o,z:n.z+s/a*o}}const JC=.3;function ul(n,e,t,i,s,r){const a=wi(n),o=Math.min(i,JC),l=Math.cos(o),c={x:Math.sin(t)*l,y:Math.sin(o),z:Math.cos(t)*l},u={x:-Math.cos(t),z:Math.sin(t)},h={x:a.x-c.x*s.back+u.x*s.shoulder,y:Math.max(rf,a.y-c.y*s.back+s.height),z:a.z-c.z*s.back+u.z*s.shoulder};return{pos:h,look:ex(h,r??[a,wi(e)])}}function Hm(n,e,t,i){const s={x:n.x,y:n.y+J_,z:n.z};return{pos:{x:s.x+Math.sin(e)*t,y:Math.max(rf,s.y+i),z:s.z+Math.cos(e)*t},look:{x:s.x,y:s.y-.1,z:s.z}}}function jC(n,e,t){return t<=0?1:af((n-e)/t)}function QC(n,e,t=_i){return Math.hypot(e.pos.x-n.pos.x,e.pos.y-n.pos.y,e.pos.z-n.pos.z)>t.hardCutDist}function e2(n,e,t){return{pos:zm(n.pos,e.pos,t),look:zm(n.look,e.look,t)}}function t2(n,e,t,i,s=.82){const r={x:n.look.x-n.pos.x,y:n.look.y-n.pos.y,z:n.look.z-n.pos.z},a=Math.hypot(r.x,r.y,r.z)||1;r.x/=a,r.y/=a,r.z/=a;let o={x:-r.z,y:0,z:r.x};const l=Math.hypot(o.x,o.z);l<1e-6?o={x:1,y:0,z:0}:(o.x/=l,o.z/=l);const c={x:o.y*r.z-o.z*r.y,y:o.z*r.x-o.x*r.z,z:o.x*r.y-o.y*r.x},u={x:e.x-n.pos.x,y:e.y-n.pos.y,z:e.z-n.pos.z},h=u.x*r.x+u.y*r.y+u.z*r.z;if(h<=.1)return!1;const d=Math.tan(t*Math.PI/360),p=(u.x*o.x+u.y*o.y+u.z*o.z)/h,g=(u.x*c.x+u.y*c.y+u.z*c.z)/h;return Math.abs(p)<=d*i*s&&Math.abs(g)<=d*s}function tx(n,e,t){if(e<=0)return n;const i={x:n.pos.x-n.look.x,y:n.pos.y-n.look.y,z:n.pos.z-n.look.z},s=Math.hypot(i.x,i.y,i.z)||1,r={x:n.pos.x+i.x/s*e,y:Math.max(rf,n.pos.y+i.y/s*e),z:n.pos.z+i.z/s*e};return{pos:r,look:t?ex(r,t):n.look}}function n2(n,e,t,i,s,r=1.5,a=16,o=.82){for(let l=0;l<=a;l++){const c=tx(n,l*r,s);if(e.every(u=>t2(c,u,t,i,o)))return l*r}return a*r}function i2(n,e,t){return n+((e?1:0)-n)*(1-Math.exp(-2.8*t))}const s2={aggressive:.18,cautious:.45,calm:.39,cheerful:.29,free:.25,shy:.49};function r2(n,e){return s2[n]+Math.min(5,Math.max(0,e))*.075}function a2(n,e,t,i,s=cn){const r=i+.25,a=(h,d)=>Math.hypot(h.x-d.x,h.z-d.z),o=h=>Math.hypot(h.x,h.z)<=wn-r&&Th(h,s)>=r,l=(h,d)=>!Ud(h.x,h.z,d.x,d.z,r,s);let c=null,u=Ah;for(const h of s){if(a(n,h)-h.r>Ah)continue;const d=Math.atan2(h.z-e.z,h.x-e.x),p=h.r+r+.65;for(const g of[d,d+.37,d-.37]){const x={x:h.x+Math.cos(g)*p,z:h.z+Math.sin(g)*p};if(!o(x)||!hi(e.x,e.y,e.z,x.x,t,x.z,-.25,[h]))continue;const f=a(n,x);if(!(f>=u)){if(l(n,x)){c={point:x,via:null,tower:h},u=f;continue}for(const m of[-1,1]){const _=d+m*Math.PI/2,E={x:h.x+Math.cos(_)*p*2,z:h.z+Math.sin(_)*p*2},M=a(n,E)+a(E,x);M>=u||!o(E)||!l(n,E)||!l(E,x)||(c={point:x,via:E,tower:h},u=M)}}}}return c}function nx(n){const e=uw(n);return Ge[n].kind==="ranged"?Math.round(e*1.4):e}function o2(n,e,t,i){const s=n.x-e.x,r=n.z-e.z;if(!k_(t,{x:-s,z:-r}))return 0;const a=Math.cos(t)*s-Math.sin(t)*r;return Math.abs(a)<1e-6?i:a>0?1:-1}const Rt="#2a2f38",Vi="#3b424d",On="#15181f",yt="#4fe3ff",hl="#ffb347",Gm="#5fe8ff",Vm="#ffd9c0";function mn(n,e={}){const t=new es({color:n,metalness:e.metal??.7,roughness:e.rough??.42,flatShading:e.flat??!1,transparent:e.opacity!==void 0,opacity:e.opacity??1});return e.emissive!==void 0&&(t.emissive.set(e.emissive),t.emissiveIntensity=e.glow??1.3),t}function si(n,e=1.4,t){return mn(n,{metal:.2,rough:.3,emissive:n,glow:e,opacity:t})}const pn={metal:.12,rough:.58},Wm={metal:.03,rough:.72};function Xm(n,e){return new ye(n).multiplyScalar(e).getStyle()}function l2(n,e){return new ye(n).lerp(new ye("#ffffff"),e).getStyle()}class ix{constructor(e){ee(this,"group",new ut);ee(this,"inner",new ut);ee(this,"head",new ut);ee(this,"armR",new ut);ee(this,"eyes",[]);ee(this,"mouth");ee(this,"coreMat",null);ee(this,"allMats",[]);ee(this,"flash",!1);ee(this,"swingAt",-1);ee(this,"fallen",!1);ee(this,"fallT",0);ee(this,"celebrate",!1);ee(this,"bank",0);ee(this,"lean",0);ee(this,"expression","normal");ee(this,"flames",[]);ee(this,"thrusterOn",!1);ee(this,"thrusterT",0);ee(this,"weaponTip",new bt);this.group.add(this.inner),this.build(e)}reg(e){const t=e.material;return t&&"emissive"in t&&this.allMats.push({m:t,em:t.emissive.clone(),ei:t.emissiveIntensity}),e.castShadow=!0,e}box(e,t,i,s,r,a,o,l){const c=new Se(new Cn(e,t,i),mn(s,l));return c.position.set(r,a,o),this.reg(c)}glowBox(e,t,i,s,r,a,o,l=1.4){const c=new Se(new Cn(e,t,i),si(s,l));return c.position.set(r,a,o),this.reg(c)}cyl(e,t,i,s,r,a,o,l=12,c){const u=new Se(new Li(e,t,i,l),mn(s,c));return u.position.set(r,a,o),this.reg(u)}sphere(e,t,i,s,r,a=[1,1,1],o){const l=new Se(new ln(e,20,16),mn(t,o));return l.position.set(i,s,r),l.scale.set(a[0],a[1],a[2]),this.reg(l)}glowSphere(e,t,i,s,r,a=1.6){const o=new Se(new ln(e,12,10),si(t,a));return o.position.set(i,s,r),this.reg(o)}addFlame(e,t,i,s=1){const r=new ut;r.position.copy(t),i==="back"&&(r.rotation.x=Math.PI/2);const a=new Se(new bi(.07*s,.42*s,10),new es({color:Gm,emissive:Gm,emissiveIntensity:1.6,transparent:!0,opacity:.5,depthWrite:!1}));a.rotation.x=Math.PI,a.position.y=-.21*s,r.add(a);const o=new Se(new bi(.04*s,.3*s,8),new es({color:hl,emissive:hl,emissiveIntensity:2.2,transparent:!0,opacity:.9,depthWrite:!1}));o.rotation.x=Math.PI,o.position.y=-.15*s,r.add(o),r.visible=!1,r.scale.y=.01,e.add(r),this.flames.push(r)}build(e){const t=e.outfitColor,i=Xm(t,.55),s=e.hairColor,r=Xm(s,.72),a=e.eyeColor,o=l2(a,.25),l=e.outfitPattern,c=l==="check"?i:t,u=l==="check"?t:i,h="#eef3f8",d=this.inner;for(const y of[-1,1]){const b=.16*y;d.add(this.sphere(.085,Vi,b,.84,0)),d.add(this.cyl(.065,.06,.3,Vi,b,.66,0,10)),d.add(this.box(.17,.2,.17,c,b,.69,.01)),d.add(this.sphere(.08,Rt,b,.5,0)),d.add(this.box(.1,.08,.05,u,b,.52,.09)),d.add(this.cyl(.06,.05,.32,Vi,b,.32,0,10)),d.add(this.box(.16,.3,.12,c,b,.31,.06)),d.add(this.glowBox(.04,.2,.015,yt,b,.31,.125)),l==="stripe"&&d.add(this.box(.165,.03,.125,h,b,.22,.06,{metal:.5})),d.add(this.box(.19,.13,.3,Rt,b,.065,.04)),d.add(this.box(.2,.08,.14,u,b,.11,.14));const L=this.cyl(.045,.055,.08,On,b,.09,-.14,10);L.rotation.x=Math.PI/2,d.add(L),this.addFlame(d,new I(b,.09,-.18),"back",.45)}d.add(this.box(.4,.2,.28,Vi,0,.92,0)),d.add(this.box(.46,.07,.34,Rt,0,1,0)),d.add(this.glowBox(.18,.02,.015,yt,0,1,.175));for(const y of[-1,1]){const b=this.box(.19,.3,.035,c,.115*y,.8,.17);b.rotation.x=-.22,b.rotation.z=-.08*y,d.add(b);const L=this.box(.04,.32,.26,u,.26*y,.79,-.01);L.rotation.z=.25*y,d.add(L),l==="dot"&&d.add(this.glowSphere(.02,yt,.115*y,.7,.2))}const p=this.box(.38,.28,.035,u,0,.8,-.17);p.rotation.x=.25,d.add(p),d.add(this.cyl(.17,.19,.2,Vi,0,1.12,0,12)),d.add(this.cyl(.2,.18,.05,On,0,1.12,0,12)),d.add(this.box(.5,.34,.34,c,0,1.38,0));const g=this.box(.44,.14,.12,u,0,1.5,.17);g.rotation.x=-.6,d.add(g);for(const y of[-1,1]){const b=this.box(.2,.22,.07,u,.15*y,1.36,.18);if(b.rotation.y=.35*y,d.add(b),l==="stripe"){const L=this.box(.03,.2,.075,h,.21*y,1.36,.18,{metal:.5});L.rotation.y=.35*y,d.add(L)}l==="dot"&&d.add(this.glowSphere(.02,yt,.15*y,1.46,.23))}const x=this.cyl(.1,.1,.05,On,0,1.37,.21,6);x.rotation.x=Math.PI/2,d.add(x);const f=new Se(new Li(.065,.065,.03,6),si(o,1.5));f.rotation.x=Math.PI/2,f.position.set(0,1.37,.245),d.add(this.reg(f)),this.coreMat=f.material,d.add(this.box(.3,.08,.24,Rt,0,1.58,0)),d.add(this.cyl(.07,.08,.14,Vm,0,1.64,0,10,Wm));for(const y of[-1,1]){d.add(this.sphere(.09,Rt,.33*y,1.5,0));const b=new ut;if(b.position.set(.43*y,1.58,0),b.rotation.z=-.3*y,d.add(b),b.add(this.box(.28,.2,.32,c,0,0,0)),b.add(this.box(.22,.07,.26,u,.02*y,.12,0)),b.add(this.glowBox(.02,.02,.26,yt,.145*y,.03,0)),l==="stripe"&&b.add(this.box(.29,.035,.33,h,0,-.04,0,{metal:.5})),l==="dot")for(const L of[-.09,.09])b.add(this.glowSphere(.022,yt,.146*y,-.04,L))}const m=new ut;if(m.position.set(0,1.3,-.26),d.add(m),e.back!=="none"&&m.add(this.box(.3,.3,.12,Rt,0,.02,-.03)),e.back==="wing")for(const y of[-1,1]){m.add(this.box(.3,.06,.05,Vi,.22*y,.1,-.08));const b=this.box(.72,.16,.03,c,.62*y,.26,-.1);b.rotation.z=.5*y,b.rotation.y=-.25*y,m.add(b);const L=this.glowBox(.66,.025,.035,yt,.62*y,.26,-.1);L.rotation.copy(b.rotation),L.position.add(new I(.03*y,.07,0).applyEuler(b.rotation)),m.add(L);const D=this.box(.5,.12,.03,u,.5*y,0,-.1);D.rotation.z=.18*y,D.rotation.y=-.25*y,m.add(D),m.add(this.cyl(.05,.065,.14,On,.34*y,0,-.1,10)),this.addFlame(m,new I(.34*y,-.07,-.1),"down",.8)}else if(e.back==="jet"){m.add(this.box(.42,.5,.2,Rt,0,.05,-.12)),m.add(this.box(.46,.1,.22,c,0,.26,-.12)),m.add(this.glowBox(.3,.02,.015,yt,0,.1,-.225));for(const y of[-1,1]){m.add(this.cyl(.07,.095,.2,On,.12*y,-.28,-.12,12)),m.add(this.glowBox(.09,.02,.09,hl,.12*y,-.36,-.12,1)),this.addFlame(m,new I(.12*y,-.38,-.12),"down",1);const b=this.cyl(.04,.05,.1,On,.17*y,.14,-.26,10);b.rotation.x=Math.PI/2,m.add(b),this.addFlame(m,new I(.17*y,.14,-.31),"back",.55)}}else if(e.back==="pack"){m.add(this.box(.46,.5,.22,u,0,0,-.13)),m.add(this.box(.4,.08,.24,Rt,0,.2,-.13)),m.add(this.glowBox(.26,.02,.015,yt,0,-.1,-.245)),m.add(this.cyl(.015,.015,.5,Rt,.18,.45,-.14,6)),m.add(this.glowSphere(.03,o,.18,.72,-.14));for(const y of[-1,1]){const b=this.cyl(.04,.045,.56,Rt,.2*y,.34,0,10);b.rotation.x=Math.PI/2-.35,m.add(b);const L=this.cyl(.05,.05,.06,c,.2*y,.43,.26,10);L.rotation.x=Math.PI/2-.35,m.add(L),m.add(this.cyl(.04,.05,.1,On,.14*y,-.29,-.13,10)),this.addFlame(m,new I(.14*y,-.34,-.13),"down",.6)}}else if(e.back==="ribbon"){for(const b of[-1,1]){const L=this.box(.34,.14,.025,c,.26*b,.1,-.1);L.rotation.z=.5*b,m.add(L);const D=this.glowBox(.3,.03,.03,yt,.26*b,.1,-.1);D.rotation.z=.5*b,D.position.add(new I(0,.06,0).applyEuler(L.rotation)),m.add(D),m.add(this.box(.06,.34,.02,u,.1*b,-.3,-.1))}const y=this.cyl(.08,.08,.06,Rt,0,.1,-.11,8);y.rotation.x=Math.PI/2,m.add(y),m.add(this.glowSphere(.04,o,0,.1,-.15)),m.add(this.cyl(.04,.05,.1,On,0,-.18,-.1,10)),this.addFlame(m,new I(0,-.23,-.1),"down",.55)}const _=y=>{const b=new ut;return b.position.set(.33*y,1.5,0),b.add(this.cyl(.05,.045,.26,Vi,0,-.15,0,10)),b.add(this.box(.12,.14,.12,u,.01*y,-.14,0)),b.add(this.sphere(.07,Rt,0,-.3,0)),b.add(this.cyl(.045,.04,.26,Vi,0,-.45,0,10)),b.add(this.box(.14,.24,.15,c,0,-.46,0)),b.add(this.glowBox(.015,.14,.02,yt,.075*y,-.46,.02)),l==="stripe"&&b.add(this.box(.145,.03,.155,h,0,-.4,0,{metal:.5})),b.add(this.box(.09,.1,.09,Rt,0,-.63,0)),b.rotation.z=.35*y,b.rotation.x=-.15,d.add(b),b},E=_(-1);this.armR=_(1);const M=new ut;if(M.position.set(0,-.62,.03),this.armR.add(M),e.weapon==="blade"){M.add(this.cyl(.03,.03,.22,Rt,0,-.06,0,8)),M.add(this.box(.18,.05,.09,c,0,-.16,0)),M.add(this.glowBox(.06,.74,.14,yt,0,-.55,0,1.6)),M.add(this.glowBox(.025,.74,.06,"#ffffff",0,-.55,0,1.2));const y=new Se(new bi(.07,.16,4),si(yt,1.6));y.rotation.x=Math.PI,y.rotation.y=Math.PI/4,y.position.y=-.99,M.add(this.reg(y)),this.weaponTip.position.set(0,-1.02,0)}else if(e.weapon==="blaster"){M.add(this.box(.13,.18,.5,Rt,0,-.08,.16)),M.add(this.box(.1,.06,.4,c,0,.04,.14)),M.add(this.box(.15,.1,.16,u,0,-.1,.36));for(const L of[-1,1])M.add(this.glowBox(.01,.06,.2,yt,.07*L,-.08,.14));const y=this.cyl(.045,.045,.3,Vi,0,-.05,.5,10);y.rotation.x=Math.PI/2,M.add(y);const b=new Se(new Hn(.055,.018,8,16),si(yt,1.6));b.position.set(0,-.05,.64),M.add(this.reg(b)),this.weaponTip.position.set(0,-.05,.66)}else if(e.weapon==="wand"){M.add(this.cyl(.028,.028,.95,Rt,0,-.2,0,8)),M.add(this.cyl(.04,.04,.1,c,0,-.58,0,8)),M.add(this.glowSphere(.09,o,0,-.76,0,1.6));const y=new Se(new Hn(.13,.018,8,20),mn(u));y.position.y=-.76,M.add(this.reg(y));for(let b=0;b<3;b++){const L=this.box(.03,.24,.08,c,0,-.66,0);L.rotation.y=b/3*Math.PI*2,L.position.add(new I(0,0,.1).applyEuler(L.rotation)),M.add(L)}this.weaponTip.position.set(0,-.76,0)}else if(e.weapon==="hammer"){M.add(this.cyl(.035,.035,.82,Rt,0,-.42,0,8)),M.add(this.box(.4,.22,.22,c,0,-.86,0)),M.add(this.box(.08,.26,.26,u,.22,-.86,0)),M.add(this.glowBox(.3,.02,.23,yt,0,-.86,0));const y=this.cyl(.07,.09,.12,On,-.25,-.86,0,12);y.rotation.z=Math.PI/2,M.add(y),M.add(this.glowBox(.02,.1,.1,hl,-.3,-.86,0,1)),this.weaponTip.position.set(.1,-.86,0)}else if(e.weapon==="missile"){M.add(this.box(.26,.24,.46,Rt,0,-.08,.16)),M.add(this.box(.28,.05,.4,c,0,.07,.15));for(const y of[-1,1])for(const b of[-1,1]){const L=this.cyl(.045,.045,.06,On,.065*y,-.08+.06*b,.4,10);L.rotation.x=Math.PI/2,M.add(L),M.add(this.glowBox(.04,.04,.02,yt,.065*y,-.08+.06*b,.43,1.4))}M.add(this.glowBox(.05,.05,.08,yt,.15,.04,.3,1.6)),this.weaponTip.position.set(0,-.08,.45)}else{for(const[y,b]of[[M,1],[null,-1]]){const L=y??new ut;y||(L.position.set(0,-.62,.03),E.add(L)),L.add(this.cyl(.025,.025,.14,Rt,0,-.04,0,8)),L.add(this.box(.12,.035,.07,c,0,-.1,0)),L.add(this.glowBox(.04,.36,.09,yt,0,-.3,0,1.6));const D=new Se(new bi(.045,.1,4),si(yt,1.6));D.rotation.x=Math.PI,D.position.y=-.53,L.add(this.reg(D))}this.weaponTip.position.set(0,-.55,0)}M.add(this.weaponTip),this.head.position.y=1.98,d.add(this.head),this.head.add(this.sphere(.42,Vm,0,0,0,[1,.94,.96],Wm));for(const y of[-1,1]){this.head.add(this.box(.17,.13,.02,On,.16*y,.02,.383));const b=new Se(new ln(.066,20,16),si(o,1.5));b.position.set(.16*y,.02,.395),b.scale.set(.85,1.25,.55),this.head.add(this.reg(b)),this.eyes.push(b),this.head.add(this.glowSphere(.02,"#ffffff",.16*y+.02,.07,.44,1));const L=this.box(.11,.022,.02,r,.16*y,.17,.415,pn);L.name=`brow${y}`,this.head.add(L)}const R=new Se(new Hn(.07,.016,6,12,Math.PI),mn("#b3543f",pn));R.rotation.z=Math.PI,R.position.set(0,-.14,.415),this.head.add(this.reg(R)),this.mouth=R;const A=new ut;this.head.add(A);const v=new Se(new ln(.45,20,14,0,Math.PI*2,0,Math.PI*.58),mn(s,pn));if(v.position.y=.05,A.add(this.reg(v)),A.add(this.sphere(.43,s,0,.18,.04,[1,.55,.95],pn)),A.add(this.sphere(.2,"#ffffff",-.16,.3,.22,[1,.4,.5],{...pn,opacity:.14})),e.hairStyle==="bob"){for(const y of[-1,1])A.add(this.box(.13,.44,.34,s,.4*y,-.18,0,pn));A.add(this.box(.7,.4,.12,s,0,-.16,-.36,pn))}else if(e.hairStyle==="long"){A.add(this.box(.72,1.15,.14,s,0,-.55,-.34,pn));for(const y of[-1,1])A.add(this.box(.11,.5,.3,s,.4*y,-.2,0,pn))}else if(e.hairStyle==="twin")for(const y of[-1,1]){A.add(this.sphere(.13,s,.46*y,.08,0,[1,1,1],pn));const b=new Se(new Da(.1,.34,4,8),mn(s,pn));b.position.set(.5*y,-.28,0),b.rotation.z=.15*y,A.add(this.reg(b));const L=this.cyl(.07,.07,.05,Rt,.5*y,-.05,0,8);A.add(L),A.add(this.glowSphere(.02,yt,.5*y+.06*y,-.05,.03))}else if(e.hairStyle==="ponytail"){const y=new Se(new Da(.11,.4,4,8),mn(s,pn));y.position.set(0,.18,-.5),y.rotation.x=.7,A.add(this.reg(y));const b=this.cyl(.08,.08,.06,Rt,0,.32,-.34,8);b.rotation.x=.7,A.add(b)}else if(e.hairStyle==="braid"){for(let y=0;y<4;y++)A.add(this.sphere(.11-y*.012,y%2?r:s,y%2?.05:-.05,-.25-y*.17,-.4,[1,1,1],pn));A.add(this.cyl(.05,.05,.05,Rt,0,-.95,-.4,8));for(const y of[-1,1])A.add(this.box(.1,.3,.26,s,.4*y,-.12,0,pn))}const S=new ut;if(this.head.add(S),e.ear!=="antenna"){for(const y of[-1,1]){const b=this.box(.035,.24,.03,u,.09*y,.44,.3);b.rotation.z=-.55*y,b.rotation.x=-.15,S.add(b);const L=this.glowBox(.012,.2,.012,yt,.09*y,.44,.3);L.rotation.copy(b.rotation),L.position.add(new I(0,0,.016).applyEuler(b.rotation)),S.add(L)}S.add(this.box(.14,.06,.06,Rt,0,.33,.36)),S.add(this.glowBox(.08,.025,.02,o,0,.33,.39))}if(e.ear!=="headgear")for(const y of[-1,1])S.add(this.box(.1,.2,.22,Rt,.46*y,-.08,.04)),S.add(this.box(.06,.12,.14,c,.5*y,-.08,.04)),S.add(this.glowSphere(.028,yt,.53*y,-.06,.06));if(e.ear==="cat")for(const y of[-1,1]){const b=new Se(new bi(.11,.26,4),mn(s,pn));b.position.set(.27*y,.44,0),b.rotation.z=-.25*y,A.add(this.reg(b));const L=new Se(new bi(.05,.13,4),si(yt,1.2));L.position.set(.27*y,.43,.05),L.rotation.z=-.25*y,A.add(this.reg(L))}else if(e.ear==="rabbit")for(const y of[-1,1]){const b=new Se(new Da(.07,.3,4,8),mn(s,pn));b.position.set(.2*y,.58,0),b.rotation.z=-.18*y,A.add(this.reg(b));const L=this.glowBox(.025,.22,.02,yt,.2*y,.6,.065);L.rotation.z=-.18*y,A.add(L)}else if(e.ear==="antenna"){const y=this.cyl(.018,.018,.34,Rt,.12,.54,0,6);y.rotation.z=-.4,A.add(y),A.add(this.glowSphere(.05,o,.19,.7,0)),A.add(this.box(.12,.05,.08,Rt,.1,.38,0))}else if(e.ear==="headgear"){const y=new Se(new Hn(.44,.035,8,20,Math.PI),mn(On));y.position.y=.06,A.add(this.reg(y));for(const b of[-1,1]){const L=this.cyl(.13,.13,.08,Rt,.45*b,0,0,12);L.rotation.z=Math.PI/2,A.add(L);const D=new Se(new Li(.08,.08,.02,12),si(yt,1.4));D.rotation.z=Math.PI/2,D.position.set(.5*b,0,0),A.add(this.reg(D))}}}setExpression(e){this.expression=e,e==="smile"?this.mouth.scale.set(1.35,1.3,1):e==="serious"?this.mouth.scale.set(.6,.4,1):this.mouth.scale.set(1,1,1);for(const t of[-1,1]){const i=this.head.getObjectByName(`brow${t}`);i&&(i.rotation.z=e==="serious"?-.45*t:e==="smile"?.25*t:0)}}setFlash(e){if(this.flash!==e){this.flash=e;for(const t of this.allMats)e?(t.m.emissive.setHex(16722474),t.m.emissiveIntensity=Math.max(.85,t.ei)):(t.m.emissive.copy(t.em),t.m.emissiveIntensity=t.ei)}}setBank(e){this.bank=e}setLean(e){this.lean=e}setThruster(e){this.thrusterOn=e}setLocomotion(e){}triggerSwing(e){this.swingAt=e}setFallen(e){this.fallen=e}setCelebrate(e){this.celebrate=e,e||(this.inner.rotation.y=0)}get isFallen(){return this.fallen}update(e){const t=e/1e3,i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12,this.inner.rotation.x=-this.fallT*Math.PI*.48+this.lean*(1-this.fallT),this.inner.rotation.z=this.bank*(1-this.fallT),this.inner.position.y=-this.fallT*.4,this.fallen||(this.celebrate?(this.inner.position.y=Math.abs(Math.sin(t*7))*.22,this.inner.rotation.y=Math.sin(t*3.5)*.7):(this.inner.position.y=Math.sin(t*2.1)*.035,this.head.rotation.z=Math.sin(t*.9)*.05,this.head.rotation.x=Math.sin(t*1.3)*.03));const s=e%3400<110?.12:1,r=this.expression==="smile"?.45:s;for(const o of this.eyes)o.scale.y=1.25*r;if(this.swingAt>0){const o=(e-this.swingAt)/260;o>=1?(this.swingAt=-1,this.armR.rotation.x=-.15):this.armR.rotation.x=-.15-Math.sin(o*Math.PI)*1.9}this.thrusterT+=((this.thrusterOn?1:0)-this.thrusterT)*.28;const a=this.thrusterT>.03;for(let o=0;o<this.flames.length;o++){const l=this.flames[o];if(l.visible=a,!a)continue;const c=.8+.3*Math.sin(e*.045+o*1.7)+.15*Math.sin(e*.11+o);l.scale.set(.85+.15*this.thrusterT,Math.max(.01,this.thrusterT*c),.85+.15*this.thrusterT)}this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=1.4+Math.sin(t*3)*.35)}}function sx(n,e=6){const t=new Ng;t.background=new ye(n);const i=e>6;t.add(new Iy(i?10139883:10729164,i?1.15:.85));const s=new Tl(i?16757879:16766637,i?3:2.3);s.position.set(3,i?2.2:6,4).multiplyScalar(i?32:1),i&&(s.shadow.camera.far=e*3.5),s.castShadow=!0;const r=e>6?2048:1024;s.shadow.mapSize.set(r,r),s.shadow.camera.left=-e,s.shadow.camera.right=e,s.shadow.camera.top=e,s.shadow.camera.bottom=-e,t.add(s);const a=new Tl(9743815,i?2.1:1.35);a.position.set(-3,3.5,-5),t.add(a);const o=new Tl(9149100,.4);return o.position.set(-4,2,2),t.add(o),{scene:t,lights:void 0}}function c2(n="#262c36"){const e=new ut,t=new Se(new Li(.95,1.05,.16,28),mn(n,{metal:.75,rough:.4}));t.position.y=-.08,t.receiveShadow=!0,e.add(t);const i=new Se(new Li(.8,.8,.03,28),mn("#343b47",{metal:.8,rough:.35}));i.position.y=.01,i.receiveShadow=!0,e.add(i);const s=new Se(new Hn(.88,.022,8,48),si(yt,1.5));s.rotation.x=Math.PI/2,s.position.y=.012,e.add(s);const r=new Se(new Hn(.45,.012,6,36),si(yt,.9));r.rotation.x=Math.PI/2,r.position.y=.03,e.add(r);for(let a=0;a<8;a++){const o=a/8*Math.PI*2,l=new Se(new Cn(.12,.04,.05),mn(On));l.position.set(Math.cos(o)*1,-.02,Math.sin(o)*1),l.rotation.y=-o,e.add(l)}return e}function u2(){const n=new Se(new ln(680,32,20),new ui({side:Rn,depthWrite:!1,uniforms:{top:{value:new ye("#252b48")},horizon:{value:new ye("#b17b6c")},bottom:{value:new ye("#685052")}},vertexShader:"varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 top, horizon, bottom;
      varying vec3 vPos;
      void main() {
        vec3 ray = normalize(vPos);
        vec3 sky = mix(horizon, top, smoothstep(0.0, 0.64, ray.y));
        sky = mix(sky, bottom, smoothstep(0.0, 0.23, -ray.y));
        float sun = max(0.0, dot(ray, normalize(vec3(3.0, 2.2, 4.0))));
        sky += vec3(0.7, 0.23, 0.07) * pow(sun, 12.0);
        sky += vec3(1.0, 0.52, 0.24) * smoothstep(0.9985, 0.9992, sun);
        gl_FragColor = vec4(sky, 1.0);
        #include <colorspace_fragment>
      }`}));return n.renderOrder=-1,n}function h2(n){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#49403a",t.fillRect(0,0,512,512);for(let s=0;s<18e3;s++){const r=1+n()*5;t.fillStyle=n()<.55?"#231e1b44":"#9e826344",t.fillRect(n()*512,n()*512,r,r)}for(let s=0;s<30;s++){let r=30+n()*452,a=30+n()*452;const o=n()*Math.PI*2;t.beginPath(),t.moveTo(r,a);for(let l=0;l<6;l++){const c=o+(n()-.5)*1.8;r+=Math.cos(c)*(5+n()*14),a+=Math.sin(c)*(5+n()*14),t.lineTo(r,a)}t.strokeStyle="#25201dc9",t.lineWidth=1+n()*2,t.stroke()}const i=new Wg(e);return i.colorSpace=kt,i.wrapS=i.wrapT=nr,i}function d2(n){const e=new ut,t=bo(4509783),i=h2(t),s=n*6;i.repeat.setScalar(s/19);const r=new Se(new lr(s,s),new es({map:i,roughness:1}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r);const a=new Se(new Hn(n,.08,4,192),new pt({color:7102551}));a.rotation.x=-Math.PI/2,a.position.y=.01,e.add(a);const o=["#777572","#676966","#81807d"].map(d=>mn(d,{rough:.98}));for(const[d,{x:p,z:g,r:x,h:f}]of cn.entries()){const m=new ut;m.position.set(p,0,g),m.rotation.y=Math.atan2(p,g)+.24;const _=x*Math.SQRT2,E=(d%2?1:-1)*Math.min(.05,x*.19/f);for(const[M,R,A,v,S]of[[f*.67,0,_,0,0],[f*.24,f*.66,_*.94,-_*.02,1],[f*.11,f*.89,_*.57,_*.16,2]]){const y=new Se(new Cn(A,M,_*.98),o[S]),b=R+M/2;y.position.set(v-E*b,b,0),y.rotation.z=E,y.castShadow=y.receiveShadow=!0,m.add(y)}e.add(m)}const l=new Cn(1,1,1),c=new zg(l,o[1],950),u=new bt;for(let d=0;d<c.count;d++){const p=t()*Math.PI*2,g=Math.sqrt(t())*n,x=.1+t()*.42;u.position.set(Math.cos(p)*g,x*.12,Math.sin(p)*g),u.rotation.set(t()*.4,p,t()*.4),u.scale.set(x,x*.36,x*(.6+t())),u.updateMatrix(),c.setMatrixAt(d,u.matrix),c.setColorAt(d,new ye().setScalar(.58+t()*.42))}c.receiveShadow=!0,e.add(c);const h=new pt({color:6114645,fog:!1});for(let d=0;d<9;d++){const p=new ut,g=d/9*Math.PI*2,x=n*(2.2+t()*.65);p.position.set(Math.cos(g)*x,0,Math.sin(g)*x),p.rotation.y=-g+Math.PI/2;const f=29+t()*42;for(const[m,_,E,M,R]of[[-15,f*.32,13,f*.64,12],[13,f*.5,17,f,17],[0,f*.53,33,6,10],[15,f+4,5,8,5]]){const A=new Se(l,h);A.position.set(m,_,0),A.scale.set(E,M,R),p.add(A)}e.add(p)}return e}function f2(){const n=new Se(new lr(3.6,3.6),new ui({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.76}},vertexShader:"varying vec2 point; void main(){ point = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float opacity; varying vec2 point; void main(){ gl_FragColor = vec4(0.045, 0.033, 0.04, opacity * (1.0 - smoothstep(0.12, 1.0, length(point)))); }"}));return n.rotation.x=-Math.PI/2,n}function $m(n,e){if(e===iM)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===_h||e===bg){let t=n.getIndex();if(t===null){const r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===_h)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function rx(n){const e=new Map,t=new Map,i=n.clone();return ax(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function ax(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)ax(n.children[i],e.children[i],t)}class p2 extends sa{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new v2(t)}),this.register(function(t){return new M2(t)}),this.register(function(t){return new y2(t)}),this.register(function(t){return new L2(t)}),this.register(function(t){return new I2(t)}),this.register(function(t){return new P2(t)}),this.register(function(t){return new b2(t)}),this.register(function(t){return new E2(t)}),this.register(function(t){return new A2(t)}),this.register(function(t){return new T2(t)}),this.register(function(t){return new x2(t)}),this.register(function(t){return new w2(t)}),this.register(function(t){return new S2(t)}),this.register(function(t){return new C2(t)}),this.register(function(t){return new R2(t)}),this.register(function(t){return new g2(t)}),this.register(function(t){return new qm(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new qm(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new N2(t)})}load(e,t,i,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ua.extractUrlBase(e);a=Ua.resolveURL(c,this.path)}else a=Ua.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Jg(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ox){try{a[et.KHR_BINARY_GLTF]=new D2(e)}catch(h){s&&s(h);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new q2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:a[h]=new _2;break;case et.KHR_DRACO_MESH_COMPRESSION:a[h]=new U2(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[h]=new F2;break;case et.KHR_MESH_QUANTIZATION:a[h]=new O2;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function m2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ut(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class g2{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new ye(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Vn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Tl(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cy(u),c.distance=h;break;case"spot":c=new wy(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class _2{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,i){const s=[];e.color=new ye(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}}class x2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class v2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}}class M2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class y2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class S2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class b2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,kt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class E2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class A2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}}class T2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class w2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(r[0],r[1],r[2],Vn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,kt)),Promise.all(s)}}class R2{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class C2{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class L2{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class I2{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class P2{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class qm{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class N2{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const g of h){const x=new qe,f=new I,m=new nn,_=new I(1,1,1),E=new zg(g.geometry,g.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,R),l.SCALE&&_.fromBufferAttribute(l.SCALE,R),E.setMatrixAt(R,x.compose(f,m,_));let M=null;for(const R in l)if(R==="_COLOR_0"){const A=l[R];E.instanceColor=new Xl(A.array,A.itemSize,A.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(M===null){const v=E.geometry;M=new Yt,M.name=v.name;for(const S in v.attributes)M.setAttribute(S,v.attributes[S]);for(const S in v.morphAttributes)M.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(const S of v.groups)M.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),E.geometry=M}const A=l[R];M.setAttribute(R,new Xl(A.array,A.itemSize,A.normalized))}bt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),p.push(E)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const ox="glTF",Ma=12,Km={JSON:1313821514,BIN:5130562};class D2{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ma),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ox)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ma,r=new DataView(e,Ma);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Km.JSON){const c=new Uint8Array(e,Ma+a,o);this.content=i.decode(c)}else if(l===Km.BIN){const c=Ma+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class U2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Uh[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Uh[u]||u.toLowerCase();if(a[u]!==void 0){const d=i.accessors[e.attributes[u]],p=kr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const g in p.attributes){const x=p.attributes[g],f=l[g];f!==void 0&&(x.normalized=f)}h(p)},o,c,Vn,d)})})}}class F2{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class O2{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class lx extends ta{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(i-t)/u,d=h*h,p=d*h,g=e*c,x=g-c,f=-2*p+3*d,m=p-d,_=1-f,E=m-d+h;for(let M=0;M!==o;M++){const R=a[x+M+o],A=a[x+M+l]*u,v=a[g+M+o],S=a[g+M]*u;r[M]=_*R+E*A+f*v+m*S}return r}}const B2=new nn;class z2 extends lx{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return B2.fromArray(r).normalize().toArray(r),r}}const $n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ym={9728:$t,9729:Ht,9984:mg,9985:yl,9986:Aa,9987:Ti},Zm={33071:Ai,33648:zl,10497:nr},vu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},k2={CUBICSPLINE:void 0,LINEAR:Ja,STEP:Za},Mu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function H2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new es({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ss})),n.DefaultMaterial}function ks(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Si(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function G2(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function V2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function W2(n){let e;const t=n.extensions&&n.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yu(t.attributes):e=n.indices+":"+yu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+yu(n.targets[i]);return e}function yu(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Fh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function X2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const $2=new qe;class q2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new uc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Py(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jg(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return ks(r,o,s),Si(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){i.load(Ua.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=vu[s.type],o=kr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Gn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=vu[s.type],c=kr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,f;if(p&&p!==h){const m=Math.floor(d/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let E=t.cache.get(_);E||(x=new c(o,m*p,s.count*p/u),E=new Fg(x,p/u),t.cache.add(_,E)),f=new eo(E,l,d%p/u,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),f=new Gn(x,l,g);if(s.sparse!==void 0){const m=vu.SCALAR,_=kr[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new _(a[1],E,s.sparse.count*m),A=new c(a[2],M,s.sparse.count*l);o!==null&&(f=new Gn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let v=0,S=R.length;v<S;v++){const y=R[v];if(f.setX(y,A[v*l]),l>=2&&f.setY(y,A[v*l+1]),l>=3&&f.setZ(y,A[v*l+2]),l>=4&&f.setW(y,A[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Ym[d.magFilter]||Ht,u.minFilter=Ym[d.minFilter]||Ti,u.wrapS=Zm[d.wrapS]||nr,u.wrapT=Zm[d.wrapT]||nr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==Ht,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){t.parse(d,p,g)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,g){let x=p;t.isImageBitmapLoader===!0&&(x=function(f){const m=new Xt(f);m.needsUpdate=!0,p(m)}),t.load(Ua.resolveURL(d,r.path),x,void 0,g)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Si(d,a),d.userData.mimeType=a.mimeType||X2(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Hg,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new kg,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return es}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const h=s[et.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Vn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,kt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tn);const u=r.alphaMode||Mu.OPAQUE;if(u===Mu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Mu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==pt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==pt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==pt){const h=r.emissiveFactor;o.emissive=new ye().setRGB(h[0],h[1],h[2],Vn)}return r.emissiveTexture!==void 0&&a!==pt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Si(h,r),t.associations.set(h,{materials:e}),r.extensions&&ks(s,h,r),h})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Jm(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=W2(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Jm(new Yt,c,t),c.mode===$n.TRIANGLE_STRIP?d=d.then(p=>$m(p,bg)):c.mode===$n.TRIANGLE_FAN&&(d=d.then(p=>$m(p,_h))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?H2(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){const x=u[p],f=a[p];let m;const _=c[p];if(f.mode===$n.TRIANGLES||f.mode===$n.TRIANGLE_STRIP||f.mode===$n.TRIANGLE_FAN||f.mode===void 0){const E=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&M?new QM(x,_):new Se(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===$n.LINES)m=new iy(x,_);else if(f.mode===$n.LINE_STRIP)m=new Ad(x,_);else if(f.mode===$n.LINE_LOOP)m=new sy(x,_);else if(f.mode===$n.POINTS)m=new Gg(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&V2(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Si(m,r),f.extensions&&ks(s,m,f),t.assignFinalMaterial(m),h.push(m)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&ks(s,h[0],r),h[0];const d=new ut;r.extensions&&ks(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new An(Gt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Cd(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Si(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new qe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bd(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],g=s.samplers[p.sampler],x=p.target,f=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],g=h[2],x=h[3],f=h[4],m=[];for(let E=0,M=d.length;E<M;E++){const R=d[E],A=p[E],v=g[E],S=x[E],y=f[E];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const b=i._createAnimationTracks(R,A,v,S,y);if(b)for(let L=0;L<b.length;L++)m.push(b[L])}const _=new Mh(r,void 0,m);return Si(_,s),_})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,$2)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,g=h[0];u.pivot=new I().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Bg:c.length>1?u=new ut:c.length===1?u=c[0]:u=new bt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Si(u,r),r.extensions&&ks(i,u,r),r.matrix!==void 0){const h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new ut;i.name&&(r.name=s.createUniqueName(i.name)),Si(r,i),i.extensions&&ks(t,r,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(rx(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof oi||d instanceof Xt)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}cs[r.path]===cs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(cs[r.path]){case cs.weights:u=no;break;case cs.rotation:u=io;break;case cs.translation:case cs.scale:u=Kl;break;default:switch(i.itemSize){case 1:u=no;break;case 2:case 3:default:u=Kl;break}break}const h=s.interpolation!==void 0?k2[s.interpolation]:Ja,d=this._getArrayFromAccessor(i);for(let p=0,g=l.length;p<g;p++){const x=new u(l[p]+"."+cs[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Fh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof io?z2:lx;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function K2(n,e,t){const i=e.attributes,s=new ci;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const u=Fh(kr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const x=Fh(kr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const a=new pi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Jm(n,e,t){const i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=Uh[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return tt.workingColorSpace!==Vn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Si(n,e),K2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?G2(n,e.targets,t):n})}const Ri=(n,e)=>Math.max(-e,Math.min(e,n)),yc=(n,e,t)=>Math.max(e,Math.min(t,n)),Sc=n=>{const e=yc(n,0,1);return e*e*(3-2*e)};function Wi(n,e,t,i){return i<=0?n:e+(n-e)*Math.exp(-t*i)}function Su(n,e,t,i){if(i<=0)return;const s=Math.max(1,Math.ceil(i*120)),r=i/s;for(let a=0;a<s;a++)n.v+=(-e*e*n.x-2*t*e*n.v)*r,n.x+=n.v*r;Math.abs(n.x)<1e-5&&Math.abs(n.v)<1e-4&&(n.x=0,n.v=0)}function dl(n,e){n.v+=e}function cx(n){const e=Math.hypot(n.x,n.z);return e<1e-9&&Math.abs(n.y)<1e-9?{yaw:0,elev:0}:{yaw:Math.atan2(n.x,n.z),elev:Math.atan2(n.y,e)}}function ux(n,e){const t=Math.cos(e);return{x:Math.sin(n)*t,y:Math.sin(e),z:Math.cos(n)*t}}const Y2=.5,hx=.6,Z2=.7,J2=.4,j2=.3,Q2=.5;function eL(n,e){const t=Ri(n*Y2,hx),i=Ri(n-t,Z2),s=Ri(-e*J2,j2),r=Ri(-e-s,Q2);return{torsoYaw:t,torsoPitch:s,headYaw:i,headPitch:r}}const tL=-1.5,nL=.6,iL=1.1;function sL(n){const e=cx(n);return ux(yc(e.yaw,tL,nL),Ri(e.elev,iL))}const jm=320;function Qm(n){const e=Sc(n),t=-1.35+(.85+1.35)*e,i=.75+(-.4-.75)*e;return ux(t,i)}function dx(n){return n<=0||n>=1?0:n<.7?1:1-Sc((n-.7)/.3)}function e0(n){if(n<=0||n>=1)return 0;const e=Sc(Math.min(1,n/.7));return(Oh+(.45-Oh)*e)*dx(n)}const Oh=-.35,rL=.38,aL=.22,oL=.6,lL=.6;function cL(n,e,t){const i=Math.hypot(n,e);return i<1e-9?{pitch:0,roll:0}:{pitch:e/i*t,roll:-(n/i)*t}}function uL(n){return yc((n-3)/10,0,1)}const hL=.012,dL=.012,t0=.3;function fL(n,e){return{pitch:Ri(e*hL,t0),roll:Ri(n*dL,t0)}}const pL=[0,.2,.42],mL=[0,.1,.28],gL=.35;function fx(n){return Sc(n/gL)}function n0(n){return!n||n.tier===0?0:pL[n.tier]*fx(n.remaining)}function _L(n){return!n||n.tier===0?0:mL[n.tier]*fx(n.remaining)}const xL=3.2,vL=-2.6,ML=[1,1.35,1.8],px={pitch:0,roll:0,yaw:0,headYaw:0,headPitch:0,aimW:0,readyW:0,evadeW:0,flightW:0};function yL(n){if(n.fallen)return{...px};const e=n.aiming&&n.look?cx(n.look):{yaw:0,elev:0},t=eL(e.yaw,e.elev),i=n.evade?cL(n.evade.x,n.evade.z,rL):{pitch:0,roll:0},s=yc(n.flight,0,1),r=n.aiming&&n.melee,a=n.accel?fL(n.accel.x,n.accel.z):{pitch:0,roll:0},o=_L(n.impact);return{pitch:Ri(n.lean+i.pitch+s*aL+t.torsoPitch+a.pitch+o,oL),roll:Ri(n.bank+i.roll+a.roll,lL),yaw:Ri(t.torsoYaw+(r?Oh:0),hx),headYaw:t.headYaw,headPitch:t.headPitch,aimW:n.aiming&&!n.melee?1:0,readyW:r?1:0,evadeW:n.evade?1:0,flightW:s}}const SL="./models/partner.glb",i0=2.35;let ya=null;function bL(){return ya||(ya=new p2().loadAsync(SL).then(e=>{for(const t of e.animations)for(const i of t.tracks)if(i.name.endsWith(".position")&&i.name.includes("Hips")){const s=i.values,r=s[0],a=s[2];for(let o=0;o<s.length;o+=3)s[o]=r,s[o+2]=a}return e}),ya.catch(()=>{ya=null})),ya}function EL(n){const e=n.clone();return e.color.setHex(7830657),e.metalness=.5,e.roughness=.86,e.roughnessMap=null,e.emissive.setHex(0),e.emissiveMap=null,e.emissiveIntensity=0,e.onBeforeCompile=t=>{const i=Je.map_fragment.replace("diffuseColor *= sampledDiffuseColor;",`
      float gray = dot(sampledDiffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      sampledDiffuseColor.rgb = mix(vec3(gray), sampledDiffuseColor.rgb, 0.12);
      sampledDiffuseColor.rgb = vec3(0.12) + sampledDiffuseColor.rgb * 0.45;
      diffuseColor *= sampledDiffuseColor;
    `);t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",i)},e}const AL=.2,Pn=2764600,s0=3883597,Hs=1382431,r0=16757575,bu=new I(0,1,0),Xn=[Math.PI/2,0,0],a0=[0,0,Math.PI/2],TL={headTop:.3,eyeY:.12,faceZ:.1,headBackZ:-.1,headHalfW:.1,chestFrontZ:.12,chestBackZ:-.1},o0=new WeakMap,ds=Gt.clamp;function wL(n,e,t){const i={...TL};if(e){let s=-1/0;for(let c=0;c<n.length;c+=3){const u=n[c+1];u>e.y&&u>s&&Math.abs(n[c]-e.x)<.2&&Math.abs(n[c+2]-e.z)<.25&&(s=u)}Number.isFinite(s)&&(i.headTop=ds(s-e.y,.15,.6)),i.eyeY=i.headTop*.4;const r=e.y+i.eyeY;let a=-1/0,o=1/0,l=0;for(let c=0;c<n.length;c+=3){if(Math.abs(n[c+1]-r)>.02)continue;const u=n[c]-e.x,h=n[c+2]-e.z;Math.abs(u)>.25||Math.abs(h)>.3||(l=Math.max(l,Math.abs(u)),Math.abs(u)<.03&&(a=Math.max(a,h),o=Math.min(o,h)))}Number.isFinite(a)&&(i.faceZ=ds(a,.02,.25)),Number.isFinite(o)&&(i.headBackZ=ds(o,-.25,-.02)),l>0&&(i.headHalfW=ds(l,.05,.2))}if(t){let s=-1/0,r=1/0;for(let a=0;a<n.length;a+=3){if(Math.abs(n[a+1]-t.y)>.03||Math.abs(n[a]-t.x)>.06)continue;const o=n[a+2]-t.z;Math.abs(o)>.4||(s=Math.max(s,o),r=Math.min(r,o))}Number.isFinite(s)&&(i.chestFrontZ=ds(s,.04,.3)),Number.isFinite(r)&&(i.chestBackZ=ds(r,-.3,-.03))}return i}function RL(n,e){const t=[],i=new qe,s=new I;n.traverse(o=>{const l=o;if(!l.isMesh)return;const c=l.geometry.getAttribute("position");if(!c)return;i.multiplyMatrices(e,l.matrixWorld);const u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)s.fromBufferAttribute(c,h).applyMatrix4(i),u[h*3]=s.x,u[h*3+1]=s.y,u[h*3+2]=s.z;t.push(u)});const r=new Float32Array(t.reduce((o,l)=>o+l.length,0));let a=0;for(const o of t)r.set(o,a),a+=o.length;return r}const l0=(n,e)=>new ye(n).multiplyScalar(e),c0=n=>new ye(Pn).lerp(new ye(n),.18),fl=(n,e)=>new ye(n).lerp(new ye(16777215),e),Ye=(n,e,t)=>new Cn(n,e,t),Qt=(n,e,t,i=10)=>new Li(n,e,t,i),yi=n=>new ln(n,12,10),Sa=(n,e,t=4)=>new bi(n,e,t);function CL(n,...e){for(const t of e){const i=n.find(s=>t.test(s.name));if(i)return i}return null}const Eu=.35,u0=9,Au=12,h0=14,d0=10,LL=22,IL=.35,PL=7,NL=12,DL=.55,UL=5.5,FL=10,OL=.24,BL=380,zL=new I(-.3,-.6,-.75).normalize(),kL=new I(.3,-.6,-.75).normalize(),f0=new I(-.06,-.86,-.5).normalize(),p0=new I(.06,-.86,-.5).normalize(),pl=new I(1,0,0),HL=new I(-1,0,0),m0=new nn,GL=.58;class Bh{constructor(){ee(this,"group",new ut);ee(this,"inner",new ut);ee(this,"weaponTip",new bt);ee(this,"onFail",null);ee(this,"mixer",null);ee(this,"actions",new Map);ee(this,"current",null);ee(this,"mats",[]);ee(this,"flash",!1);ee(this,"tint",null);ee(this,"fallen",!1);ee(this,"fallT",0);ee(this,"celebrate",!1);ee(this,"celebrateAt",0);ee(this,"swingAt",-1);ee(this,"locomotion","idle");ee(this,"lastNow",-1);ee(this,"failed",!1);ee(this,"config",null);ee(this,"bodyTint",null);ee(this,"mounts",null);ee(this,"partGroups",[]);ee(this,"attachMats",[]);ee(this,"coreMat",null);ee(this,"poseBones",null);ee(this,"poseList",[]);ee(this,"clipQ",[]);ee(this,"bank",0);ee(this,"lean",0);ee(this,"aiming",!1);ee(this,"aimMelee",!1);ee(this,"aimPoint",new I);ee(this,"hasAimPoint",!1);ee(this,"dashVel",new I);ee(this,"dashing",!1);ee(this,"lampDir",new I);ee(this,"lampUntil",-1);ee(this,"flight",0);ee(this,"pose",{...px});ee(this,"recoil",{x:0,v:0});ee(this,"land",{x:0,v:0});ee(this,"accelW",new I);ee(this,"impact",{tier:0,remaining:0});ee(this,"wobble",{x:0,v:0});ee(this,"qInnerInv",new nn);ee(this,"qA",new nn);ee(this,"qB",new nn);ee(this,"qC",new nn);ee(this,"eA",new Qi);ee(this,"vA",new I);ee(this,"vB",new I);ee(this,"vC",new I);ee(this,"vD",new I);ee(this,"aimArm",new I);ee(this,"swingArmAt",-1);this.group.add(this.inner),this.init()}async init(){var e;try{const t=await bL(),i=rx(t.scene);i.updateMatrixWorld(!0);const s=new ci,r=new ci;i.traverse(c=>{const u=c;u.isMesh&&(u.geometry.computeBoundingBox(),u.geometry.boundingBox&&(r.copy(u.geometry.boundingBox).applyMatrix4(u.matrixWorld),s.union(r)))});const a=s.max.y-s.min.y,o=a>0?i0/a:1;i.scale.setScalar(o),i.position.y=-s.min.y*o,i.traverse(c=>{const u=c;if(u.isMesh){u.castShadow=!0,u.frustumCulled=!1;const h=u.material;if(h&&"emissive"in h){const d=EL(h);u.material=d,this.mats.push({m:d,em:d.emissive.clone(),ei:d.emissiveIntensity,c:d.color.clone()})}}}),this.inner.add(i);let l=null;i.traverse(c=>{!l&&/RightHand$/.test(c.name)&&(l=c)}),(l??i).add(this.weaponTip);try{this.mounts=this.setupMounts(t,i,l??i)}catch(c){console.warn("ModelDoll: アタッチメントの取り付けに失敗",c),this.mounts=null}this.setupPoseBones(i),this.mixer=new $y(i);for(const c of t.animations){const u=this.mixer.clipAction(c);u.loop=Sg,this.actions.set(c.name,u)}this.config&&this.rebuildAttachments(),this.applyFlash(),this.applyTint(),this.applyLocomotion(!0)}catch{this.failed=!0,(e=this.onFail)==null||e.call(this)}}get isFailed(){return this.failed}playIdle(){this.setLocomotion("idle")}playMove(){this.setLocomotion("move")}playDash(){this.setLocomotion("dash")}setLocomotion(e){this.locomotion!==e&&(this.locomotion=e,this.applyLocomotion())}applyLocomotion(e=!1){if(!this.mixer)return;let t="Casual_Walk",i=.6;this.celebrate?(t="Casual_Walk",i=1.25):this.locomotion==="move"?(t="Walking",i=1.2):this.locomotion==="dash"&&(t="Running",i=1.3);const s=this.fallen?void 0:this.actions.get(t);if(s===this.current){s&&(s.timeScale=i);return}const r=this.current;r&&(e?r.stop():r.fadeOut(.22)),s&&(s.reset(),s.enabled=!0,s.timeScale=i,e?s.setEffectiveWeight(1):s.fadeIn(.22),s.play()),this.current=s??null}setExpression(e){}setFlash(e){this.flash!==e&&(this.flash=e,this.applyFlash())}applyFlash(){for(const e of[...this.mats,...this.attachMats])this.flash?(e.m.emissive.setHex(16722474),e.m.emissiveIntensity=Math.max(.85,e.ei)):(e.m.emissive.copy(e.em),e.m.emissiveIntensity=e.ei)}setTeamTint(e){this.tint=new ye(e),this.applyTint()}applyTint(){for(const e of this.mats)e.m.color.copy(e.c),this.bodyTint&&e.m.color.multiply(this.bodyTint),this.tint&&e.m.color.multiply(this.tint)}applyConfig(e){this.config={...e},this.bodyTint=new ye(16777215).lerp(new ye(e.outfitColor),AL),this.applyTint(),this.mounts&&this.rebuildAttachments()}setupMounts(e,t,i){const s=[];t.traverse(x=>s.push(x));const r=(...x)=>{for(const f of x){const m=s.find(_=>f.test(_.name));if(m)return m}return null},a=r(/Head$/),o=r(/Spine2$/,/Spine1$/,/Spine$/),l=r(/RightHand$/),c=r(/LeftHand$/);this.inner.updateWorldMatrix(!0,!0);const u=new qe().copy(this.inner.matrixWorld).invert(),h=x=>new I().setFromMatrixPosition(x.matrixWorld).applyMatrix4(u);let d=o0.get(e);d||(d=wL(RL(t,u),a?h(a):null,o?h(o):null),o0.set(e,d));const p=x=>{if(!x)return null;const f=new I,m=new nn,_=new I;new qe().multiplyMatrices(u,x.matrixWorld).decompose(f,m,_);const E=new ut;return E.quaternion.copy(m).invert(),E.scale.setScalar(1/Math.max(1e-6,(Math.abs(_.x)+Math.abs(_.y)+Math.abs(_.z))/3)),x.add(E),E},g=(x,f)=>{if(!x||!f)return new I;const m=h(f).sub(h(x)).multiplyScalar(.55);return m.length()>.12?m.setLength(.12):m};return{head:p(a),chest:p(o),hand:p(l),handL:p(c),grip:g(l,r(/RightHandMiddle1$/)),gripL:g(c,r(/LeftHandMiddle1$/)),tipHome:i,metrics:d}}clearAttachments(){this.mounts&&this.weaponTip.parent!==this.mounts.tipHome&&(this.weaponTip.position.set(0,0,0),this.mounts.tipHome.add(this.weaponTip));for(const e of this.partGroups)e.removeFromParent(),e.traverse(t=>{const i=t;i.isMesh&&(i.geometry.dispose(),i.material.dispose())});this.partGroups=[],this.attachMats=[],this.coreMat=null}rebuildAttachments(){if(this.clearAttachments(),!(!this.config||!this.mounts)){try{this.buildAttachments(this.config,this.mounts)}catch(e){console.warn("ModelDoll: アタッチメントの生成に失敗",e),this.clearAttachments()}this.applyFlash()}}parts(e,t){const i=new ut;return t&&i.position.copy(t),e.add(i),this.partGroups.push(i),i}part(e,t,i,s,r=[0,0,0]){const a=new Se(t,i);return a.position.set(s[0],s[1],s[2]),a.rotation.set(r[0],r[1],r[2]),a.castShadow=!0,e.add(a),this.attachMats.push({m:i,em:i.emissive.clone(),ei:i.emissiveIntensity,c:i.color.clone()}),a}rod(e,t,i,s,r,a){const o=i.clone().normalize(),l=this.part(e,Qt(r,r,s,8),a,[0,0,0]);return l.position.copy(t).addScaledVector(o,s/2),l.quaternion.setFromUnitVectors(bu,o),t.clone().addScaledVector(o,s)}metal(e,t=.7,i=.72){return new es({color:e,metalness:t,roughness:i})}lit(e,t=1.4,i){const s=new es({color:e,emissive:e,emissiveIntensity:t*.45,metalness:.2,roughness:.3});return i!==void 0&&(s.transparent=!0,s.opacity=i,s.depthWrite=!1),s}accent(e,t,i,s,r,a=[0,0,0]){if(t.outfitPattern==="stripe")this.part(e,Ye(s,.012,.006),this.metal(i),r,a);else if(t.outfitPattern==="dot"){const o=new ut;o.position.set(r[0],r[1],r[2]),o.rotation.set(a[0],a[1],a[2]),e.add(o);for(const l of[-1,0,1])this.part(o,yi(.011),this.metal(i),[l*s*.35,0,0])}}buildAttachments(e,t){const i=e.outfitPattern==="check",s=c0(e.hairColor),r=i?fl(s,.08):l0(s,.55),a=c0(e.outfitColor),o=i?fl(a,.08):l0(a,.55),l=fl(e.eyeColor,.3),c=fl(a,.18);if(t.head&&this.buildHead(e,t.head,t.metrics,s,r,l),t.chest&&this.buildChest(e,t.chest,t.metrics,a,o,l,c),t.hand){const u=this.parts(t.hand,t.grip);this.buildWeapon(e,u,a,o,l,!0)}e.weapon==="dagger"&&t.handL&&this.buildWeapon(e,this.parts(t.handL,t.gripL),a,o,l,!1)}buildHead(e,t,i,s,r,a){const o=this.parts(t),l=ds(i.headTop/.3,.7,1.3),c=i.headTop,u=i.eyeY,h=i.headHalfW,d=(i.faceZ+i.headBackZ)/2,p=(x,f,m)=>new I(x,f,m),g=ds(h*1.3,.07,.18);switch(this.part(o,Ye(g,.022*l,.01),this.lit(a,1.6),[0,u,i.faceZ+.004]),e.hairStyle){case"bob":{this.part(o,Ye(.05*l,.02*l,.14*l),this.metal(r),[0,c-.004,d]);const x=this.part(o,Ye(.018*l,.08*l,.16*l),this.metal(s),[0,c+.035*l,d-.01],[.12,0,0]);this.part(x,Ye(.02*l,.01,.13*l),this.metal(a.clone().multiplyScalar(.2)),[0,.042*l,0]),this.accent(x,e,a,.1*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"twin":{for(const x of[-1,1]){const f=p(x*h*.72,c-.03*l,d);this.part(o,Qt(.022*l,.026*l,.03*l),this.metal(r),[f.x,f.y,f.z],[0,0,-.5*x]);const m=this.rod(o,f,p(.45*x,1,-.15),.2*l,.008*l,this.metal(s));this.part(o,yi(.017*l),this.metal(a.clone().multiplyScalar(.2)),[m.x,m.y,m.z])}break}case"long":{const x=p(h*.45,c-.015,d-.02);this.part(o,Ye(.04*l,.03*l,.05*l),this.metal(r),[x.x,x.y,x.z]);const f=this.rod(o,x,p(.2,1,-.5),.34*l,.008*l,this.metal(s));this.part(o,yi(.02*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"ponytail":{const x=this.part(o,Ye(.018*l,.06*l,.26*l),this.metal(s),[0,c-.035*l,i.headBackZ-.05*l],[.4,0,0]);this.part(x,Ye(.02*l,.01,.22*l),this.metal(a.clone().multiplyScalar(.2)),[0,.032*l,0]),this.accent(x,e,a,.14*l,[.0105*l,0,0],[0,Math.PI/2,0]);break}case"braid":{const x=u+.02,f=i.headBackZ-.005;this.part(o,Ye(.1*l,.03*l,.035*l),this.metal(r),[0,x,f]);for(const m of[-1,0,1]){const _=this.rod(o,p(m*.028*l,x,f-.01),p(m*.08,-1,-.3),.2*l,.011*l,this.metal(m===0?r:s));this.part(o,yi(.014*l),this.metal(a.clone().multiplyScalar(.2)),[_.x,_.y,_.z])}break}case"short":{for(const x of[-1,1])this.part(o,Ye(.014*l,.045*l,.1*l),this.metal(s),[x*(h+.004),u+.045*l,d-.015],[.25,0,-.3*x]),this.part(o,yi(.01*l),this.metal(a.clone().multiplyScalar(.2)),[x*(h+.012),u+.045*l,d+.03*l]);break}}switch(e.ear){case"cat":{for(const x of[-1,1]){const f=x*h*.5;this.part(o,Sa(.032*l,.075*l),this.metal(r),[f,c+.02*l,d],[0,0,-.3*x]),this.part(o,Sa(.016*l,.045*l),this.metal(a.clone().multiplyScalar(.2)),[f,c+.015*l,d+.016*l],[0,0,-.3*x])}break}case"antenna":{const x=-(h+.008);this.part(o,Ye(.025,.05*l,.05*l),this.metal(Pn),[x,u,d]);const f=this.rod(o,p(x-.004,u+.02*l,d),p(-.15,1,-.1),.22*l,.006*l,this.metal(Pn));this.part(o,yi(.018*l),this.metal(a.clone().multiplyScalar(.2)),[f.x,f.y,f.z]);break}case"rabbit":{for(const x of[-1,1]){const f=this.part(o,Ye(.03*l,.2*l,.045*l),this.metal(s),[x*h*.42,c+.085*l,d-.01],[0,0,-.15*x]);this.part(f,Ye(.012*l,.15*l,.006),this.metal(a.clone().multiplyScalar(.2)),[0,0,.0225*l+.003])}break}case"headgear":{const x=this.part(o,new Hn(h+.012,.012*l,6,20,Math.PI),this.metal(Hs),[0,u+.01,d]);x.scale.y=Math.max(1,(c-u+.005)/(h+.012));for(const f of[-1,1])this.part(o,Qt(.04*l,.04*l,.03*l,12),this.metal(Pn),[f*(h+.012),u+.01,d],a0),this.part(o,Qt(.025*l,.025*l,.006,12),this.metal(a.clone().multiplyScalar(.2)),[f*(h+.012+.018*l),u+.01,d],a0);this.part(o,Ye(g+.02,.036*l,.008),this.metal(Hs),[0,u,i.faceZ]);break}}}buildChest(e,t,i,s,r,a,o){const l=this.parts(t),c=i.chestFrontZ,u=i.chestBackZ;this.part(l,Qt(.042,.042,.012,6),this.metal(Hs),[0,0,c+.002],Xn);const h=this.part(l,Qt(.028,.028,.012,6),this.lit(o,1.5),[0,0,c+.007],Xn);if(this.coreMat=h.material,e.back!=="none")switch(this.part(l,Ye(.16,.18,.05),this.metal(Pn),[0,.02,u-.02]),e.back){case"wing":{for(const d of[-1,1]){this.part(l,Ye(.14,.03,.03),this.metal(s0),[d*.1,.06,u-.05]);const p=this.part(l,Ye(.42,.09,.02),this.metal(s),[d*.32,.17,u-.07],[0,-.25*d,.5*d]);this.part(p,Ye(.38,.012,.024),this.metal(a.clone().multiplyScalar(.2)),[0,.045,0]),this.accent(p,e,a,.24,[0,-.01,-.012]),this.part(l,Ye(.3,.07,.02),this.metal(r),[d*.26,.02,u-.07],[0,-.25*d,.18*d])}break}case"pack":{this.part(l,Ye(.28,.3,.13),this.metal(s),[0,0,u-.09]),this.part(l,Ye(.24,.05,.14),this.metal(r),[0,.16,u-.09]),this.accent(l,e,a,.2,[0,-.04,u-.157]);const d=this.rod(l,new I(.1,.18,u-.09),bu,.26,.007,this.metal(Pn));this.part(l,yi(.02),this.metal(a.clone().multiplyScalar(.2)),[d.x,d.y,d.z]);for(const p of[-1,1])this.part(l,Qt(.03,.038,.06),this.metal(Hs),[p*.08,-.18,u-.09]);break}case"jet":{this.part(l,Ye(.26,.3,.12),this.metal(Pn),[0,.02,u-.08]),this.part(l,Ye(.28,.06,.13),this.metal(s),[0,.17,u-.08]),this.part(l,Ye(.18,.012,.006),this.metal(a.clone().multiplyScalar(.2)),[0,.06,u-.143]),this.accent(l,e,a,.18,[0,-.04,u-.143]);for(const d of[-1,1])this.part(l,Qt(.045,.06,.12,12),this.metal(Hs),[d*.075,-.18,u-.08]),this.part(l,Qt(.04,.04,.012,12),this.lit(r0,1.2),[d*.075,-.245,u-.08]),this.part(l,Sa(.03,.1,10),this.lit(a,1.6,.55),[d*.075,-.3,u-.08],[Math.PI,0,0]);break}case"ribbon":{this.part(l,Qt(.05,.05,.04,8),this.metal(Pn),[0,.04,u-.06],Xn),this.part(l,yi(.022),this.metal(a.clone().multiplyScalar(.2)),[0,.04,u-.082]);for(const d of[-1,1]){const p=this.part(l,Ye(.22,.08,.02),this.metal(s),[d*.15,.07,u-.06],[0,0,.45*d]);this.accent(p,e,a,.16,[0,0,-.012]);for(const g of[0,1]){const x=this.rod(l,new I(d*(.03+g*.03),0,u-.06),new I(d*.15,-1,-.12),.26-g*.05,.008,this.metal(r));this.part(l,yi(.012),this.metal(a.clone().multiplyScalar(.2)),[x.x,x.y,x.z])}}break}}}buildWeapon(e,t,i,s,r,a){let o=[0,0,0];switch(e.weapon){case"blade":{this.part(t,Qt(.022,.022,.16,8),this.metal(Pn),[0,0,0],Xn),this.part(t,Ye(.04,.13,.035),this.metal(i),[0,0,.095]),this.accent(t,e,r,.08,[.021,0,.095],[0,0,Math.PI/2]),this.part(t,Ye(.016,.055,.58),this.lit(r,1.6),[0,0,.405]),this.part(t,Ye(.008,.025,.58),this.lit(16777215,1.2),[0,0,.405]);const l=this.part(t,Sa(.04,.12),this.lit(r,1.6),[0,0,.755],Xn);l.scale.x=.4,o=[0,0,.8];break}case"blaster":{this.part(t,Ye(.085,.12,.32),this.metal(Pn),[0,0,.08]),this.part(t,Ye(.06,.04,.26),this.metal(i),[0,.08,.07]),this.part(t,Ye(.1,.09,.12),this.metal(s),[0,0,.24]);for(const l of[-1,1])this.part(t,Ye(.006,.03,.16),this.lit(r,1.4),[l*.045,.02,.07]);this.accent(t,e,r,.14,[.0435,-.03,.07],[0,Math.PI/2,0]),this.part(t,Qt(.03,.03,.2),this.metal(s0),[0,0,.38],Xn),this.part(t,new Hn(.04,.012,8,16),this.lit(r,1.6),[0,0,.48]),o=[0,0,.5];break}case"wand":{this.part(t,Qt(.018,.018,.8,8),this.metal(Pn),[0,0,.2],Xn),this.part(t,Qt(.032,.032,.08,8),this.metal(i),[0,0,.52],Xn),this.part(t,yi(.065),this.lit(r,1.6),[0,0,.66]),this.part(t,new Hn(.1,.014,8,20),this.metal(s),[0,0,.66]);for(let l=0;l<3;l++){const c=l/3*Math.PI*2;this.part(t,Ye(.022,.07,.16),this.metal(i),[Math.cos(c)*.06,Math.sin(c)*.06,.58],[0,0,c-Math.PI/2])}this.accent(t,e,r,.12,[0,.02,.3],[0,Math.PI/2,0]),o=[0,0,.66];break}case"hammer":{this.part(t,Qt(.025,.025,.7,8),this.metal(Pn),[0,0,.25],Xn),this.part(t,Ye(.16,.3,.16),this.metal(i),[0,0,.66]),this.part(t,Ye(.18,.05,.18),this.metal(s),[0,.165,.66]),this.part(t,Ye(.165,.015,.165),this.lit(r,1.4),[0,.05,.66]),this.accent(t,e,r,.12,[.082,-.04,.66],[0,Math.PI/2,0]),this.part(t,Qt(.05,.065,.08,12),this.metal(Hs),[0,-.19,.66]),this.part(t,Ye(.06,.012,.06),this.lit(r0,1),[0,-.232,.66]),o=[0,.1,.66];break}case"missile":{this.part(t,Ye(.16,.14,.3),this.metal(Pn),[0,0,.1]),this.part(t,Ye(.17,.03,.26),this.metal(i),[0,.085,.09]);for(const l of[-1,1])for(const c of[-1,1])this.part(t,Qt(.028,.028,.04),this.metal(Hs),[l*.04,c*.035,.27],Xn),this.part(t,Ye(.025,.025,.012),this.lit(r,1.4),[l*.04,c*.035,.29]);this.part(t,Ye(.03,.03,.05),this.lit(r,1.6),[.095,.06,.2]),this.accent(t,e,r,.12,[.081,-.03,.1],[0,Math.PI/2,0]),o=[0,0,.3];break}case"dagger":{this.part(t,Qt(.018,.018,.11,8),this.metal(Pn),[0,0,0],Xn),this.part(t,Ye(.03,.09,.03),this.metal(i),[0,0,.065]),this.accent(t,e,r,.05,[.016,0,.065],[0,0,Math.PI/2]),this.part(t,Ye(.012,.045,.28),this.lit(r,1.6),[0,0,.22]);const l=this.part(t,Sa(.03,.08),this.lit(r,1.6),[0,0,.4],Xn);l.scale.x=.4,o=[0,0,.42];break}}a&&(this.weaponTip.position.set(o[0],o[1],o[2]),t.add(this.weaponTip))}setBank(e){this.bank=Number.isFinite(e)?e:0}setLean(e){this.lean=Number.isFinite(e)?e:0}setThruster(e){}setAim(e,t){this.aiming=e!==null,this.aimMelee=t,e&&(this.aimPoint.copy(e),this.hasAimPoint=!0)}notifyFire(e){this.fallen||dl(this.recoil,PL*Math.max(0,e))}setEvade(e,t,i){this.dashing=i&&Math.hypot(e,t)>.5,this.dashing&&this.dashVel.set(e,0,t)}triggerEvade(e,t,i){this.lampDir.set(e,0,t),this.lampUntil=i+BL}setFlight(e){this.flight=Number.isFinite(e)?e:0}notifyLanding(e,t=0){if(this.fallen)return;const i=uL(e);i>0&&dl(this.land,UL*i*ML[t]),t===2&&dl(this.wobble,xL)}setAccel(e,t){this.accelW.set(Number.isFinite(e)?e:0,0,Number.isFinite(t)?t:0)}setLandingImpact(e,t){this.impact.tier===2&&e!==2&&!this.fallen&&dl(this.wobble,vL),this.impact.tier=e,this.impact.remaining=Number.isFinite(t)?t:0}setupPoseBones(e){const t=[];e.traverse(r=>t.push(r));const i=r=>CL(t,r),s={spine:[i(/Spine$/),i(/Spine1$/),i(/Spine2$/)].filter(r=>r!==null),head:i(/Head$/),armR:i(/RightArm$/),foreR:i(/RightForeArm$/),handR:i(/RightHand$/),armL:i(/LeftArm$/),foreL:i(/LeftForeArm$/),handL:i(/LeftHand$/),upLegR:i(/RightUpLeg$/),legR:i(/RightLeg$/),footR:i(/RightFoot$/),upLegL:i(/LeftUpLeg$/),legL:i(/LeftLeg$/),footL:i(/LeftFoot$/)};this.poseBones=s,this.poseList=[...s.spine,s.head,s.armR,s.foreR,s.handR,s.armL,s.foreL,s.upLegR,s.legR,s.upLegL,s.legL].filter(r=>r!==null),this.clipQ=this.poseList.map(r=>r.quaternion.clone())}stepPose(e,t){let i=null;this.aiming&&this.hasAimPoint&&(i=this.inner.worldToLocal(this.vA.copy(this.aimPoint)),i.y-=i0*GL);let s=null;const r=e<this.lampUntil?this.lampDir:this.dashing?this.dashVel:null;if(r){const c=this.vB.copy(r).applyQuaternion(this.qInnerInv);s={x:c.x,z:c.z}}const a=this.vC.copy(this.accelW).applyQuaternion(this.qInnerInv),o=yL({bank:this.bank,lean:this.lean,aiming:this.aiming,melee:this.aimMelee,look:i,evade:s,flight:this.flight,fallen:this.fallen,accel:{x:a.x,z:a.z},impact:this.impact}),l=this.pose;l.pitch=Wi(l.pitch,o.pitch,u0,t),l.roll=Wi(l.roll,o.roll,u0,t),l.yaw=Wi(l.yaw,o.yaw,Au,t),l.headYaw=Wi(l.headYaw,o.headYaw,Au,t),l.headPitch=Wi(l.headPitch,o.headPitch,Au,t),l.aimW=Wi(l.aimW,o.aimW,h0,t),l.readyW=Wi(l.readyW,o.readyW,h0,t),l.evadeW=Wi(l.evadeW,o.evadeW,d0,t),l.flightW=Wi(l.flightW,o.flightW,d0*.6,t),Su(this.recoil,LL,IL,t),Su(this.land,NL,DL,t),Su(this.wobble,FL,OL,t)}rotateInDoll(e,t){const i=e.parent;i&&(i.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),this.qC.copy(this.qB).invert().multiply(t).multiply(this.qB),e.quaternion.premultiply(this.qC).normalize())}posInDoll(e,t){return this.inner.worldToLocal(e.getWorldPosition(t))}pointBone(e,t,i,s){if(!e||!t||s<.001)return;const r=this.posInDoll(t,this.vC).sub(this.posInDoll(e,this.vD));r.lengthSq()<1e-10||(this.qA.setFromUnitVectors(r.normalize(),this.vB.copy(i).normalize()),this.rotateInDoll(e,this.qA.slerp(m0,1-Math.min(1,s))))}turnBone(e,t,i){!e||Math.abs(i)<1e-4||this.rotateInDoll(e,this.qA.setFromAxisAngle(t,i))}weaponForward(e){var i;const t=(i=this.mounts)==null?void 0:i.hand;return t?(t.getWorldQuaternion(this.qB).premultiply(this.qInnerInv),e.set(0,0,1).applyQuaternion(this.qB)):null}applyPose(e){const t=this.poseBones;if(!t)return;const i=this.pose,s=this.swingArmAt>0?(e-this.swingArmAt)/jm:-1,r=dx(s),a=this.recoil.x,o=Gt.clamp(this.land.x+(this.fallen?0:n0(this.impact)),-.05,.75),l=this.fallen?0:Gt.clamp(this.wobble.x,-.35,.45);if(Math.abs(i.pitch)+Math.abs(i.roll)+Math.abs(i.yaw)+Math.abs(i.headYaw)+Math.abs(i.headPitch)+i.aimW+i.readyW+i.evadeW+i.flightW+Math.abs(a)+Math.abs(o)+Math.abs(l)+r<1e-4)return;const u=1-Eu,h=Math.max(1,t.spine.length),d=i.pitch*u-a*.35+o*.3+l*.6,p=i.yaw+e0(s);for(const m of t.spine)this.eA.set(d/h,p/h,i.roll*u/h,"YXZ"),this.rotateInDoll(m,this.qA.setFromEuler(this.eA));t.head&&(this.eA.set(i.headPitch-d*.5,i.headYaw-e0(s)*.6,-i.roll*u*.5,"YXZ"),this.rotateInDoll(t.head,this.qA.setFromEuler(this.eA)));const g=i.evadeW*.8;if(this.pointBone(t.armR,t.foreR,zL,g),this.pointBone(t.armL,t.foreL,kL,g),i.readyW>.001){const m=Qm(0);this.vA.set(m.x,m.y,m.z),this.pointBone(t.armR,t.foreR,this.vA,i.readyW),this.pointBone(t.foreR,t.handR,this.vA,i.readyW*.6)}if(r>.001){const m=Qm(s);this.vA.set(m.x,m.y,m.z),this.pointBone(t.armR,t.foreR,this.vA,r),this.pointBone(t.foreR,t.handR,this.vA,r*.8)}let x=null;if(i.aimW>.001&&this.hasAimPoint&&t.armR){const m=this.inner.worldToLocal(this.vD.copy(this.aimPoint)).sub(this.posInDoll(t.armR,this.vC)),_=sL(m);x=this.aimArm.set(_.x,_.y,_.z),this.pointBone(t.armR,t.foreR,x,i.aimW),this.pointBone(t.foreR,t.handR,x,i.aimW);const E=this.weaponForward(this.vB);E&&t.handR&&E.lengthSq()>1e-10&&(this.qA.setFromUnitVectors(E.normalize(),x),this.rotateInDoll(t.handR,this.qA.slerp(m0,1-Math.min(1,i.aimW))))}if(a>1e-4&&t.armR&&t.foreR){const m=x??this.posInDoll(t.foreR,this.vC).sub(this.posInDoll(t.armR,this.vD)).normalize(),_=this.vB.crossVectors(m,bu);_.lengthSq()<1e-6&&_.copy(HL),_.normalize(),this.turnBone(t.armR,_,a*.6),this.turnBone(t.foreR,_,a*.6)}const f=i.flightW*.8;f>.001&&(this.pointBone(t.upLegR,t.legR,f0,f),this.pointBone(t.legR,t.footR,f0,f*.85),this.pointBone(t.upLegL,t.legL,p0,f),this.pointBone(t.legL,t.footL,p0,f*.85)),Math.abs(o)>1e-4&&(this.turnBone(t.upLegR,pl,-o*.9),this.turnBone(t.upLegL,pl,-o*.9),this.turnBone(t.legR,pl,o*1.8),this.turnBone(t.legL,pl,o*1.8))}triggerSwing(e){this.swingAt=e,this.swingArmAt=e}setFallen(e){this.fallen!==e&&(this.fallen=e,this.applyLocomotion())}setCelebrate(e){this.celebrate!==e&&(this.celebrate=e,e&&(this.celebrateAt=this.lastNow>0?this.lastNow:0),this.applyLocomotion())}get isFallen(){return this.fallen}update(e){const t=this.lastNow<0?0:Math.min(.05,Math.max(0,(e-this.lastNow)/1e3));this.lastNow=e;for(let u=0;u<this.poseList.length;u++)this.poseList[u].quaternion.copy(this.clipQ[u]);this.mixer&&t>0&&this.mixer.update(t);for(let u=0;u<this.poseList.length;u++)this.clipQ[u].copy(this.poseList[u].quaternion);this.swingArmAt>0&&e-this.swingArmAt>=jm&&(this.swingArmAt=-1);const i=this.fallen?1:0;this.fallT+=(i-this.fallT)*.12;let s=0,r=0;if(this.swingAt>0){const u=(e-this.swingAt)/260;if(u>=1)this.swingAt=-1;else{const h=Math.sin(u*Math.PI);s=h*.38,r=h*.16}}let a=0;if(this.celebrate&&!this.fallen){const u=(e-this.celebrateAt)/1e3;a=Math.abs(Math.sin(u*7))*.22,this.inner.rotation.y=Math.sin(u*3.5)*.5}else this.inner.rotation.y=0;const o=1-this.fallT,l=Math.max(0,this.land.x+(this.fallen?0:n0(this.impact)))*.2,c=this.fallen?0:Gt.clamp(this.wobble.x,-.35,.45)*.4;this.inner.rotation.x=-this.fallT*Math.PI*.48+(r+this.pose.pitch*Eu+c)*o,this.inner.rotation.z=this.pose.roll*Eu*o,this.inner.position.y=-this.fallT*.4+a-l*o,this.inner.position.z=s*o,this.poseBones&&(this.inner.updateWorldMatrix(!0,!1),this.inner.getWorldQuaternion(this.qInnerInv).invert(),this.stepPose(e,t),this.applyPose(e)),this.coreMat&&!this.flash&&(this.coreMat.emissiveIntensity=.55+Math.sin(e/1e3*3)*.12)}}const mx="pocket-partner-muted";let an=null,qi=null,za=null,bc=VL();const g0=new Map;function VL(){try{return typeof localStorage<"u"&&localStorage.getItem(mx)==="1"}catch{return!1}}function WL(){if(typeof window>"u")return null;const n=window;return n.AudioContext??n.webkitAudioContext??null}function gx(){try{if(!an){const n=WL();if(!n)return;an=new n;const e=an.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.12,qi=an.createGain(),qi.gain.value=bc?0:.5,qi.connect(e),e.connect(an.destination),za=an.createBuffer(1,an.sampleRate,an.sampleRate);const t=za.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}an.state==="suspended"&&an.resume().catch(()=>{})}catch{an=null,qi=null,za=null}}function XL(n){bc=n;try{typeof localStorage<"u"&&localStorage.setItem(mx,n?"1":"0")}catch{}try{an&&qi&&qi.gain.setTargetAtTime(n?0:.5,an.currentTime,.02)}catch{}}function _x(){return bc}function $L(n,e){if(bc||!an||!qi||!za||an.state!=="running")return null;const t=an.currentTime*1e3,i=g0.get(n);return i!==void 0&&t-i<e?null:(g0.set(n,t),an)}function Ot(n,e,t,i,s,r=qi){const a=n.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t,e+i),a.gain.exponentialRampToValueAtTime(1e-4,e+i+s),a.connect(r),a}function Qn(n,e,t,i){const s=n.createBufferSource();s.buffer=za,s.loop=!0,s.connect(i),s.start(e,Math.random()*.8),s.stop(e+t+.02)}function As(n,e,t,i,s){const r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=i,r.connect(s),r}function fi(n,e,t,i,s,r,a){const o=n.createOscillator();return o.type=e,o.frequency.setValueAtTime(s,t),r!==s&&o.frequency.exponentialRampToValueAtTime(Math.max(1,r),t+i),o.connect(a),o.start(t),o.stop(t+i+.02),o}function xi(n,e,t){try{const i=$L(n,e);i&&t(i,i.currentTime+.005)}catch{}}function qL(n=400){xi("charge",60,(e,t)=>{const i=Math.min(1.2,Math.max(.15,n/1e3)),s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.12,t+i*.85),s.gain.exponentialRampToValueAtTime(1e-4,t+i+.05),s.connect(qi),fi(e,"sine",t,i,220,880,s),fi(e,"triangle",t,i,223,890,Ot(e,t,.03,i*.8,.1,s));const r=e.createBiquadFilter();r.type="bandpass",r.Q.value=6,r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3200,t+i),r.connect(Ot(e,t,.25,i*.9,.08,s)),Qn(e,t,i,r)})}function xx(){xi("shoot",40,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=8,t.frequency.setValueAtTime(6e3,e),t.frequency.exponentialRampToValueAtTime(300,e+.18),t.connect(Ot(n,e,.32,.004,.2)),fi(n,"sawtooth",e,.2,1800,160,t);const i=As(n,"highpass",2500,.7,Ot(n,e,.12,.002,.07));Qn(n,e,.08,i)})}function KL(){xi("swing",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=2.2,t.frequency.setValueAtTime(700,e),t.frequency.exponentialRampToValueAtTime(2600,e+.08),t.frequency.exponentialRampToValueAtTime(900,e+.2),t.connect(Ot(n,e,.4,.05,.17)),Qn(n,e,.24,t)})}function of(n=!1){xi("hit",45,(e,t)=>{const i=As(e,"lowpass",n?2600:3800,.8,Ot(e,t,n?.55:.4,.002,n?.16:.09));Qn(e,t,n?.2:.11,i);const s=As(e,"bandpass",n?1300:1900,9,Ot(e,t,.18,.002,.12));Qn(e,t,.14,s);const r=Ot(e,t,n?.6:.35,.003,n?.32:.13);fi(e,"sine",t,n?.34:.15,n?150:200,n?42:70,r),n&&fi(e,"triangle",t,.25,90,35,Ot(e,t,.25,.004,.24))})}function YL(){xi("guard",45,(n,e)=>{for(const[i,s,r]of[[2210,.1,.22],[3370,.07,.16],[5130,.05,.1]])fi(n,"sine",e,r,i,i*.985,Ot(n,e,s,.001,r));const t=As(n,"highpass",3e3,.7,Ot(n,e,.2,.001,.035));Qn(n,e,.05,t)})}function vx(){xi("dash",120,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=1.4,t.frequency.setValueAtTime(500,e),t.frequency.exponentialRampToValueAtTime(1500,e+.14),t.connect(Ot(n,e,.08,.04,.12)),Qn(n,e,.17,t)})}function ZL(n=1){if(n===0)return;const e=n===2;xi("land",90,(t,i)=>{const s=Ot(t,i,e?.6:.38,.003,e?.36:.18);fi(t,"sine",i,e?.4:.2,e?110:150,e?34:55,s);const r=As(t,"lowpass",e?700:1e3,.7,Ot(t,i,e?.45:.28,.002,e?.22:.12));if(Qn(t,i,e?.26:.14,r),e){const a=As(t,"bandpass",820,7,Ot(t,i+.03,.1,.01,.22));Qn(t,i+.03,.24,a)}})}function Mx(){xi("whiff",40,(n,e)=>{const t=n.createBiquadFilter();t.type="bandpass",t.Q.value=3,t.frequency.setValueAtTime(1200,e),t.frequency.exponentialRampToValueAtTime(3200,e+.1),t.connect(Ot(n,e,.2,.03,.09)),Qn(n,e,.13,t)})}function JL(){xi("ko",300,(n,e)=>{const t=n.createBiquadFilter();t.type="lowpass",t.Q.value=6,t.frequency.setValueAtTime(4e3,e),t.frequency.exponentialRampToValueAtTime(200,e+.7),t.connect(Ot(n,e,.22,.01,.7)),fi(n,"sawtooth",e,.7,900,60,t),fi(n,"sine",e,.6,120,30,Ot(n,e,.7,.003,.6));const i=As(n,"lowpass",1800,.7,Ot(n,e,.6,.002,.35));Qn(n,e,.4,i)})}function jL(n){xi("result",500,(e,t)=>{const i=n?[523.25,659.25,783.99]:[392,329.63,261.63];i.forEach((s,r)=>{const a=t+r*.14,l=r===i.length-1?.5:.16,c=Ot(e,a,.16,.008,l);fi(e,"triangle",a,l,s,s,c),fi(e,"sine",a,l,s*2,s*2,Ot(e,a,.04,.008,l*.6))})})}function yx(){xi("click",30,(n,e)=>{const t=As(n,"bandpass",2400,4,Ot(n,e,.15,.001,.025));Qn(n,e,.03,t)})}const QL="modulepreload",eI=function(n,e){return new URL(n,e).href},_0={},tI=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(t.map(u=>{if(u=eI(u,i),u in _0)return;_0[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const f=o[x];if(f.href===u&&(!h||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":QL,h||(g.as="script"),g.crossOrigin="",g.href=u,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((x,f)=>{g.addEventListener("load",x),g.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var Jr;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Jr||(Jr={}));class Tu extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}}const nI=n=>{var e,t;return n!=null&&n.androidBridge?"android":!((t=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},iI=n=>{const e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},i=t.Plugins=t.Plugins||{},s=()=>e!==null?e.name:nI(n),r=()=>s()!=="web",a=h=>{const d=c.get(h);return!!(d!=null&&d.platforms.has(s())||o(h))},o=h=>{var d;return(d=t.PluginHeaders)===null||d===void 0?void 0:d.find(p=>p.name===h)},l=h=>n.console.error(h),c=new Map,u=(h,d={})=>{const p=c.get(h);if(p)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),p.proxy;const g=s(),x=o(h);let f;const m=async()=>(!f&&g in d?f=typeof d[g]=="function"?f=await d[g]():f=d[g]:e!==null&&!f&&"web"in d&&(f=typeof d.web=="function"?f=await d.web():f=d.web),f),_=(S,y)=>{var b,L;if(x){const D=x==null?void 0:x.methods.find(B=>y===B.name);if(D)return D.rtype==="promise"?B=>t.nativePromise(h,y.toString(),B):(B,P)=>t.nativeCallback(h,y.toString(),B,P);if(S)return(b=S[y])===null||b===void 0?void 0:b.bind(S)}else{if(S)return(L=S[y])===null||L===void 0?void 0:L.bind(S);throw new Tu(`"${h}" plugin is not implemented on ${g}`,Jr.Unimplemented)}},E=S=>{let y;const b=(...L)=>{const D=m().then(B=>{const P=_(B,S);if(P){const H=P(...L);return y=H==null?void 0:H.remove,H}else throw new Tu(`"${h}.${S}()" is not implemented on ${g}`,Jr.Unimplemented)});return S==="addListener"&&(D.remove=async()=>y()),D};return b.toString=()=>`${S.toString()}() { [capacitor code] }`,Object.defineProperty(b,"name",{value:S,writable:!1,configurable:!1}),b},M=E("addListener"),R=E("removeListener"),A=(S,y)=>{const b=M({eventName:S},y),L=async()=>{const B=await b;R({eventName:S,callbackId:B},y)},D=new Promise(B=>b.then(()=>B({remove:L})));return D.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await L()},D},v=new Proxy({},{get(S,y){switch(y){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return x?A:M;case"removeListener":return R;default:return E(y)}}});return i[h]=v,c.set(h,{name:h,proxy:v,platforms:new Set([...Object.keys(d),...x?[g]:[]])}),v};return t.convertFileSrc||(t.convertFileSrc=h=>h),t.getPlatform=s,t.handleError=l,t.isNativePlatform=r,t.isPluginAvailable=a,t.registerPlugin=u,t.Exception=Tu,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},sI=n=>n.Capacitor=iI(n),zh=sI(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ec=zh.registerPlugin;class lf{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,t);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){const s=this.listeners[e];if(!s){if(i){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}s.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:i=>{this.notifyListeners(t,i)}}}unimplemented(e="not implemented"){return new zh.Exception(e,Jr.Unimplemented)}unavailable(e="not available"){return new zh.Exception(e,Jr.Unavailable)}async removeListener(e,t){const i=this.listeners[e];if(!i)return;const s=i.indexOf(t);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(i=>{this.notifyListeners(e,i)}))}}const x0=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),v0=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class rI extends lf{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=v0(s).trim(),r=v0(r).trim(),t[s]=r}),t}async setCookie(e){try{const t=x0(e.key),i=x0(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${s}; path=${r}; ${a};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Ec("CapacitorCookies",{web:()=>new rI});const aI=async n=>new Promise((e,t)=>{const i=new FileReader;i.onload=()=>{const s=i.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>t(s),i.readAsDataURL(n)}),oI=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[e[a]],s),{})},lI=(n,e=!0)=>n?Object.entries(n).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,cI=(n,e={})=>{const t=Object.assign({method:n.method||"GET",headers:n.headers},e),s=oI(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(n.data||{}))r.set(a,o);t.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(n.data))r.append(o,n.data[o]);t.body=r;const a=new Headers(t.headers);a.delete("content-type"),t.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t};class uI extends lf{async request(e){const t=cI(e,e.webFetchExtra),i=lI(e.params,e.shouldEncodeUrlParams),s=i?`${e.url}?${i}`:e.url,r=await fetch(s,t),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await aI(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const u={};return r.headers.forEach((h,d)=>{u[d]=h}),{data:l,headers:u,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Ec("CapacitorHttp",{web:()=>new uI});var M0;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(M0||(M0={}));var y0;(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(y0||(y0={}));class hI extends lf{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ec("SystemBars",{web:()=>new hI});var Ql;(function(n){n.Heavy="HEAVY",n.Medium="MEDIUM",n.Light="LIGHT"})(Ql||(Ql={}));var S0;(function(n){n.Success="SUCCESS",n.Warning="WARNING",n.Error="ERROR"})(S0||(S0={}));const dI=Ec("Haptics",{web:()=>tI(()=>import("./web-pvf-O2Hy.js"),[],import.meta.url).then(n=>new n.HapticsWeb)}),fI=["projectile","missile","melee","tower-crash","ground-crash","mutual-crash","timeout"],jr=["stationary","preEvading","moving","guarding","rushing"],Sx=1/60,bx=3e5,pI=3,mI=2,gI=200,_I=1e4,xI=.05,vI=28.8,MI=48,yI=["light","strong","heavy"];function SI(n,e){const t=new URLSearchParams(n);if(t.get("sim")!=="1")return null;const i=(l,c,u,h)=>{const d=t.get(l);if(d===null||d==="")return c;const p=Number(d);return!Number.isInteger(p)||p<u||p>h?`${l}=${d} は ${u}〜${h} の整数で指定してください`:p},s=i("rank",0,0,e),r=i("seed",1,0,4294967295),a=i("battles",10,1,_I),o=[s,r,a].find(l=>typeof l=="string");return o!==void 0?{ok:!1,error:o}:{ok:!0,params:{rank:s,seed:r,battles:a}}}const wu=n=>n!==null&&n>=gI;function bI(n){return wu(n.evadeElapsedMs)||wu(n.jumpElapsedMs)||wu(n.dashElapsedMs)?"preEvading":n.guarding?"guarding":n.rushing?"rushing":n.speed<mI?"stationary":"moving"}function EI(n,e){return!e&&n<=pI}function AI(n){if(n.result!=="win"&&n.result!=="lose")return!1;const e=n.result==="win"?"player":"rival";return n.finishCause==="projectile"?n.shotsFired[e]>0&&n.shotsFired[e]<=n.volley[e]:n.finishCause==="missile"?n.missilesFired[e]>0&&n.missilesFired[e]<=n.volley[e]:!1}function TI(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function wI(n,e){const t=Math.hypot(e.x,e.y,e.z);if(t===0)return Math.hypot(n.x,n.y,n.z);const i=e.x/t,s=e.y/t,r=e.z/t,a=n.x*i+n.y*s+n.z*r;return Math.hypot(n.x-a*i,n.y-a*s,n.z-a*r)}function RI(n,e,t){if(n==="timeout")return"timeout";const i=n==="win"?"rival":n==="lose"?"player":t;return(i&&e[i])??"timeout"}function CI(n,e,t){const i=Math.max(e/2,e+Math.max(0,t));return i>0?n/i:1/0}function LI(n,e){return n&&e>xI}function II(n){return n>=vI&&n<=MI}function PI(n,e,t){II(e)&&(n.opportunities+=1,t&&(n.choseShoot+=1))}function NI(n,e){if(n!=="draw")return!1;const t=i=>i==="projectile"||i==="missile";return t(e.player)&&t(e.rival)}const In=()=>({player:0,rival:0}),b0=()=>Object.fromEntries(jr.map(n=>[n,{fired:0,hit:0}])),E0=()=>Object.fromEntries(jr.map(n=>[n,{bursts:0,kills:0}])),A0=n=>Object.fromEntries(jr.map(e=>[e,{...n[e]}])),T0=n=>Object.fromEntries(jr.map(e=>[e,{...n[e]}]));class DI{constructor(){ee(this,"shotsFired",In());ee(this,"projectileHits",In());ee(this,"nearMisses",In());ee(this,"missilesFired",In());ee(this,"missilesHit",In());ee(this,"missilesLost",In());ee(this,"meleeSwings",In());ee(this,"meleeHits",In());ee(this,"evadeActions",In());ee(this,"shotsByTargetState",{player:b0(),rival:b0()});ee(this,"burstsByTargetState",{player:E0(),rival:E0()});ee(this,"tumbles",In());ee(this,"bursts",[]);ee(this,"lastEvadeAt",{});ee(this,"causes",{});ee(this,"firstDestroyed",null);ee(this,"leadErr",{n:0,sum:0,rushingN:0,rushingSum:0});ee(this,"latSpeed",{melee:{n:0,sum:0},shooting:{n:0,sum:0}});ee(this,"firstShooter",null);ee(this,"firstShotRec",{by:null,distW:null,flightSec:null,targetWeaving:null});ee(this,"rivalBandShoot",{opportunities:0,choseShoot:0});ee(this,"fireControlEngagedFlag",!1);ee(this,"lampsUsed",In());ee(this,"landings",{light:0,strong:0,heavy:0});ee(this,"overheats",In());ee(this,"feints",In());ee(this,"baits",In());ee(this,"feintKillFlag",!1)}feint(e){this.feints[e]+=1}bait(e){this.baits[e]+=1}feintKill(){this.feintKillFlag=!0}overheat(e){this.overheats[e]+=1}lampUsed(e){this.lampsUsed[e]+=1}landing(e){this.landings[yI[e]]+=1}get hasFirstShot(){return this.firstShotRec.by!==null}firstShotKinematics(e){this.firstShotRec.by===null&&(this.firstShotRec={by:e.by,distW:e.distW,flightSec:CI(e.distW,e.projectileSpeed,e.targetClosingSpeed),targetWeaving:LI(e.targetRushing,e.targetTiltAngle)})}rivalDecision(e,t){PI(this.rivalBandShoot,e,t)}fireControlEngage(){this.fireControlEngagedFlag=!0}shot(e,t){this.shotsFired[e]+=1,this.shotsByTargetState[e][t].fired+=1,this.firstShooter===null&&(this.firstShooter=e)}shotKinematics(e){if(e.lockVel){const i=TI(e.lockVel,e.targetVel);this.leadErr.n+=1,this.leadErr.sum+=i,e.state==="rushing"&&(this.leadErr.rushingN+=1,this.leadErr.rushingSum+=i)}const t=this.latSpeed[e.targetWeapon];t.n+=1,t.sum+=wI(e.targetVel,e.shotVel)}projectileEnd(e,t,i,s){i?(this.projectileHits[e]+=1,t&&(this.shotsByTargetState[e][t].hit+=1)):EI(s,i)&&(this.nearMisses[e]+=1)}burstStart(e,t){return this.bursts.push({shooter:e,state:t,killed:!1}),this.burstsByTargetState[e][t].bursts+=1,this.bursts.length-1}burstKill(e,t){const i=this.bursts[t];!i||i.shooter!==e||i.killed||(i.killed=!0,this.burstsByTargetState[e][i.state].kills+=1)}tumble(e){this.tumbles[e]+=1}missileFired(e){this.missilesFired[e]+=1,this.firstShooter===null&&(this.firstShooter=e)}missileEnd(e,t){t?this.missilesHit[e]+=1:this.missilesLost[e]+=1}meleeSwing(e){this.meleeSwings[e]+=1}meleeHit(e){this.meleeHits[e]+=1}evade(e,t){this.evadeActions[e]+=1,this.lastEvadeAt[e]=t}msSinceEvade(e,t){const i=this.lastEvadeAt[e];return i===void 0?null:t-i}destroyed(e,t){this.causes[e]||(this.causes[e]=t,this.firstDestroyed===null&&(this.firstDestroyed=e))}finish(e){const t=s=>({...s}),i={rank:e.rank,seed:e.seed,result:e.result,durationSec:e.durationSec,finishCause:RI(e.result,this.causes,this.firstDestroyed),playerWeapon:e.playerWeapon,rivalWeapon:e.rivalWeapon,rivalName:e.rivalName,volley:t(e.volley),shotsFired:t(this.shotsFired),projectileHits:t(this.projectileHits),nearMisses:t(this.nearMisses),missilesFired:t(this.missilesFired),missilesHit:t(this.missilesHit),missilesLost:t(this.missilesLost),meleeSwings:t(this.meleeSwings),meleeHits:t(this.meleeHits),evadeActions:t(this.evadeActions),shotsByTargetState:{player:A0(this.shotsByTargetState.player),rival:A0(this.shotsByTargetState.rival)},burstsByTargetState:{player:T0(this.burstsByTargetState.player),rival:T0(this.burstsByTargetState.rival)},tumbles:t(this.tumbles),leadErr:{...this.leadErr},latSpeed:{melee:{...this.latSpeed.melee},shooting:{...this.latSpeed.shooting}},missedBursts:this.bursts.filter(s=>!s.killed).length,firstShooter:this.firstShooter,firstShot:{...this.firstShotRec},rivalWeaponKind:Ge[e.rivalWeapon].kind,rivalBandShoot:{...this.rivalBandShoot},doubleKill:NI(e.result,this.causes),fireControlEngaged:this.fireControlEngagedFlag,lampsUsed:t(this.lampsUsed),lampsLeft:e.lampsLeft?t(e.lampsLeft):{player:Math.max(0,Nh-this.lampsUsed.player),rival:Math.max(0,Nh-this.lampsUsed.rival)},landings:{...this.landings},overheats:t(this.overheats),feints:t(this.feints),baits:t(this.baits),feintKill:this.feintKillFlag};return{...i,oneBurstKill:AI(i)}}}const UI=(n,e)=>({fired:n,hit:e,rate:n>0?e/n:null}),ml=(n,e)=>({n,sum:e,mean:n>0?e/n:null}),FI=(n,e)=>({bursts:n,kills:e,rate:n>0?e/n:null});function OI(n){if(n.length===0)return null;const e=[...n].sort((i,s)=>i-s),t=Math.floor(e.length/2);return e.length%2===1?e[t]:(e[t-1]+e[t])/2}function BI(n,e){if(n.length===0)return null;const t=[...n].sort((s,r)=>s-r),i=Math.min(t.length,Math.max(1,Math.ceil(e/100*t.length)));return t[i-1]}function zI(n,e){const t=e.length;if(t===0)return null;const i=f=>e.filter(m=>m.result===f).length,s=f=>e.reduce((m,_)=>m+f(_),0),r=Object.fromEntries(fI.map(f=>[f,0]));for(const f of e)r[f.finishCause]+=1;const a=f=>Object.fromEntries(jr.map(m=>{const _=s(M=>f(M).reduce((R,A)=>R+A[m].fired,0)),E=s(M=>f(M).reduce((R,A)=>R+A[m].hit,0));return[m,UI(_,E)]})),o=f=>Object.fromEntries(jr.map(m=>{const _=s(M=>f(M).reduce((R,A)=>R+A[m].bursts,0)),E=s(M=>f(M).reduce((R,A)=>R+A[m].kills,0));return[m,FI(_,E)]})),l=e.filter(f=>f.result!=="timeout").map(f=>f.durationSec),c=i("win"),u=(f,m)=>e.filter(_=>_.firstShot.by===f).map(_=>m(_.firstShot)).filter(_=>_!==null),h=f=>{const m=e.filter(_=>_.rivalWeaponKind===f);return{player:m.filter(_=>_.firstShooter==="player").length,rival:m.filter(_=>_.firstShooter==="rival").length,none:m.filter(_=>_.firstShooter===null).length}},d=s(f=>f.rivalBandShoot.opportunities),p=s(f=>f.rivalBandShoot.choseShoot),g=(f,m)=>({player:s(_=>f(_).player)/m,rival:s(_=>f(_).rival)/m}),x=f=>({retreats:s(m=>{var _;return((_=m.duelTactics)==null?void 0:_[f].retreats)??0}),coolingRoutes:s(m=>{var _;return((_=m.duelTactics)==null?void 0:_[f].coolingRoutes)??0}),coverArrivals:s(m=>{var _;return((_=m.duelTactics)==null?void 0:_[f].coverArrivals)??0}),flanks:s(m=>{var _;return((_=m.duelTactics)==null?void 0:_[f].flanks)??0})});return{rank:n,battles:t,wins:c,losses:i("lose"),draws:i("draw"),timeouts:i("timeout"),winRate:c/t,avgDurationSec:s(f=>f.durationSec)/t,finishCauses:r,avgShotsFired:{player:s(f=>f.shotsFired.player)/t,rival:s(f=>f.shotsFired.rival)/t},avgNearMisses:{player:s(f=>f.nearMisses.player)/t,rival:s(f=>f.nearMisses.rival)/t},hitRateByTargetState:{player:a(f=>[f.shotsByTargetState.player]),rival:a(f=>[f.shotsByTargetState.rival]),all:a(f=>[f.shotsByTargetState.player,f.shotsByTargetState.rival])},oneBurstKills:e.filter(f=>f.oneBurstKill).length,duelTactics:{player:x("player"),rival:x("rival")},medianDurationSecDecided:OI(l),p90DurationSecDecided:BI(l,90),burstKillRateByTargetState:{player:o(f=>[f.burstsByTargetState.player]),rival:o(f=>[f.burstsByTargetState.rival]),all:o(f=>[f.burstsByTargetState.player,f.burstsByTargetState.rival])},avgTumbles:{player:s(f=>f.tumbles.player)/t,rival:s(f=>f.tumbles.rival)/t},leadErr:{all:ml(s(f=>f.leadErr.n),s(f=>f.leadErr.sum)),rushing:ml(s(f=>f.leadErr.rushingN),s(f=>f.leadErr.rushingSum))},latSpeed:{melee:ml(s(f=>f.latSpeed.melee.n),s(f=>f.latSpeed.melee.sum)),shooting:ml(s(f=>f.latSpeed.shooting.n),s(f=>f.latSpeed.shooting.sum))},missedBursts:s(f=>f.missedBursts),avgMissedBursts:s(f=>f.missedBursts)/t,firstShooter:{player:e.filter(f=>f.firstShooter==="player").length,rival:e.filter(f=>f.firstShooter==="rival").length,none:e.filter(f=>f.firstShooter===null).length},firstShotDistW:{player:u("player",f=>f.distW),rival:u("rival",f=>f.distW)},firstShotFlightSec:{player:u("player",f=>f.flightSec),rival:u("rival",f=>f.flightSec)},firstShotTargetWeaving:{player:e.filter(f=>f.firstShot.by==="player"&&f.firstShot.targetWeaving===!0).length,rival:e.filter(f=>f.firstShot.by==="rival"&&f.firstShot.targetWeaving===!0).length},firstShooterByRivalKind:{ranged:h("ranged"),melee:h("melee")},rivalBandShoot:{opportunities:d,choseShoot:p,rate:d>0?p/d:null},doubleKills:e.filter(f=>f.doubleKill).length,fireControlEngagedBattles:e.filter(f=>f.fireControlEngaged).length,lampsUsed:g(f=>f.lampsUsed,1),avgLampsUsed:g(f=>f.lampsUsed,t),lampsLeft:g(f=>f.lampsLeft,1),avgLampsLeft:g(f=>f.lampsLeft,t),overheats:g(f=>f.overheats??{player:0,rival:0},1),avgOverheats:g(f=>f.overheats??{player:0,rival:0},t),battlesWithOverheat:e.filter(f=>{var m,_;return(((m=f.overheats)==null?void 0:m.player)??0)+(((_=f.overheats)==null?void 0:_.rival)??0)>0}).length,landings:{light:s(f=>{var m;return((m=f.landings)==null?void 0:m.light)??0}),strong:s(f=>{var m;return((m=f.landings)==null?void 0:m.strong)??0}),heavy:s(f=>{var m;return((m=f.landings)==null?void 0:m.heavy)??0})},battlesWithStrongLanding:e.filter(f=>{var m,_;return(((m=f.landings)==null?void 0:m.strong)??0)+(((_=f.landings)==null?void 0:_.heavy)??0)>0}).length,feints:g(f=>f.feints??{player:0,rival:0},1),avgFeints:g(f=>f.feints??{player:0,rival:0},t),baits:g(f=>f.baits??{player:0,rival:0},1),avgBaits:g(f=>f.baits??{player:0,rival:0},t),feintKills:e.filter(f=>f.feintKill===!0).length}}function kI(n){return[...new Set(n.map(t=>t.rank))].sort((t,i)=>t-i).map(t=>zI(t,n.filter(i=>i.rank===t)))}class HI{constructor(){ee(this,"group",new ut);ee(this,"weaponTip",new bt);ee(this,"fallen",!1)}get isFallen(){return this.fallen}setExpression(){}setFlash(){}setBank(){}setLean(){}setThruster(){}triggerSwing(){}setFallen(e){this.fallen=e}setCelebrate(){}setLocomotion(){}update(){}}class GI extends Ng{add(...e){return this}remove(...e){return this}}function Ex(){return{shadowMap:{enabled:!1,type:Ia},setPixelRatio(){},setSize(){},render(){}}}const VI=.35,WI=2;function XI(n,e){return e||n<=0}function $I(n){return n.inFlight&&n.targetAlive&&XI(n.targetLamps,n.targetAttacking)}function Ax(){return{active:!1,used:0}}function qI(n,e,t,i=WI){const s=e&&t.some($I);return n.active?s?n:{active:!1,used:n.used}:s&&n.used<i?{active:!0,used:n.used+1}:n}function KI(n){return n.realNow<n.hitstopUntil||n.realNow<n.gambitStopUntil?0:n.realNow<n.koSlowUntil?n.koSlowRate:n.decisiveSlow?VI:1}const Ru=1800,YI=100,ZI=600;function JI(n){return n.slowing||n.realNow<n.stoppedUntil||n.realNow-n.lastStopAt<ZI?null:n.realNow+YI}function jI(n){return n>=1&&n<=20?String.fromCharCode(9312+n-1):`${n}.`}function QI(n,e){return`${jI(e)} ${Mc(n)}`}function eP(n,e,t,i){const s=(o,l,c)=>c<l?(l+c)/2:Math.max(l,Math.min(c,o)),r=s((n.x+1)/2*e,i.x,e-i.x),a=s((1-n.y)/2*t,i.y,t-i.y);return{x:r,y:a,visible:n.z<1}}function tP(n,e,t){return Math.max(0,Math.min(1,(n-e)/Math.max(1,t-e)))}function nP(n){const e=Math.max(0,Math.min(1,n));return{width:.03+.12*e*e,opacity:.18+.72*e}}function iP(n,e,t,i,s){const r=Ge[n];return r.kind!=="ranged"?null:n==="missile"?{x:t.x,y:t.y,z:t.z}:z_(e,t,G_(i,s),r.projectileSpeed)}const kh=SI(location.search,Xs.length-1),mt=kh!==null;let w0=0;function Tx(n){if(mt)return;const e=performance.now();if(!(e<w0)){w0=e+300;try{dI.impact({style:n?Ql.Heavy:Ql.Medium}).catch(()=>{})}catch{}}}const cf="pocket-partner-save-v1",sP=["totalExp","level","training","trainingPool","energy","lastEnergyAt","bond"],wx=10;function Ll(n){const e=Nd(null);return{config:e,coins:100,noLevelMigrated:!0,owned:[],wins:0,streak:0,bestStreak:0,lastVisit:n,lastReview:null,battleHistory:[],gambits:Rh(),gambitOff:[],rangeBand:D_(e.weapon)}}function rP(){const n=Date.now(),e=localStorage.getItem(cf);if(!e)return{save:Ll(n),welcomeText:null};try{const t=JSON.parse(e),i={...Ll(n),...t,config:Nd(t.config)};for(const o of sP)delete i[o];let s=t;t.noLevelMigrated!==!0&&(s=_C(t,i.config.weapon),i.noLevelMigrated=!0),i.lastReview=Uw(t.lastReview),i.battleHistory=Array.isArray(t.battleHistory)?t.battleHistory.slice(-wx):[],i.gambits=Xw(s.gambits),i.gambitOff=kC(t.gambitOff,i.gambits),i.rangeBand=U_(s.rangeBand,i.config.weapon);const r=dw(n-i.lastVisit);let a=null;return r.coins>0&&(i.coins+=r.coins,a=`${i.config.name}：待機時間 ${r.minutes} 分。
コイン +${r.coins}${r.capped?"（上限8時間分まで）":""}`),i.lastVisit=n,{save:i,welcomeText:a}}catch{return{save:Ll(n),welcomeText:null}}}const{save:te,welcomeText:R0}=mt?{save:Ll(Date.now()),welcomeText:null}:rP();function Co(){mt||(te.lastVisit=Date.now(),localStorage.setItem(cf,JSON.stringify(te)))}function Ee(n){const e=document.getElementById(n);if(!e)throw new Error(`要素 #${n} がありません`);return e}const aP=()=>S_(te.config.personality),ka=()=>$s(te.wins),Rx=Ee("preview"),Lo=mt?Ex():new u_({canvas:Rx,antialias:!0});Lo.setPixelRatio(Math.min(window.devicePixelRatio,2));Lo.setSize(340,360,!1);Lo.shadowMap.enabled=!0;Lo.shadowMap.type=od;const{scene:Nr}=sx(856608);Nr.add(c2());const uf=new An(38,340/360,.1,60);uf.position.set(0,2,4.9);uf.lookAt(0,1.2,0);let Yn=null;function Cx(){Yn&&Nr.remove(Yn.group);const n=new Bh;n.applyConfig(te.config),n.group.position.y=.02,Nr.add(n.group),Yn=n,n.onFail=()=>{if(Yn!==n)return;Nr.remove(n.group);const e=new ix(te.config);e.group.position.y=.02,Nr.add(e.group),Yn=e}}mt||Cx();function oP(){Yn!=null&&Yn.applyConfig?Yn.applyConfig(te.config):Cx()}let Ac=!1,Hh=0,Gh=.5;Rx.addEventListener("pointerdown",n=>{Ac=!0,Hh=n.clientX});window.addEventListener("pointermove",n=>{if(!Ac)return;const e=n.clientX-Hh;Hh=n.clientX,Gh+=e*.012});const Lx=()=>{Ac=!1};window.addEventListener("pointerup",Lx);window.addEventListener("pointercancel",Lx);let ec="home";function lP(n,e){const t=Ge[e],i=(r,a)=>`<span><small>${r}</small><b>${a}</b></span>`,s=Math.round((n.aim+t.aim)*100);return i("機動",`×${(n.move*t.move).toFixed(2)}`)+i("反応",`${Math.round(n.dodge*100)}%`)+i("命中",`${s>=0?"+":""}${s}%`)}function hf(){const n=aP(),e=ka();Ee("st-level").innerHTML=`<span>${er(te.config.name)}</span>`,Ee("st-coins").innerHTML=`🪙 <b>${te.coins}</b>`,Ee("speech").textContent=`待機中｜武装：${Ge[te.config.weapon].label}`,Ee("st-rank").innerHTML=`🏅 <b>${e.rank.name}</b> <small>${e.next?`次まで${e.winsToNext}勝`:"MAX"}</small>`;const t=lP(n,te.config.weapon)+`<span>武器 <em>${Ge[te.config.weapon].label}</em></span><span>通算 <em>${te.wins}</em>勝 / 連勝 <em>${te.streak}</em>（最高 ${te.bestStreak}）</span>`;Ee("stats-view").innerHTML=t,Ee("grow-stats").innerHTML=t,Ee("personality-desc").innerHTML=`性格 <b>${di[te.config.personality].label}</b> ― ${di[te.config.personality].description}`,Ee("weapon-profile").textContent=Ge[te.config.weapon].profile,sd()}const cP=[{selectId:"in-ear",value:"rabbit",partId:"ear:rabbit"},{selectId:"in-ear",value:"headgear",partId:"ear:headgear"},{selectId:"in-back",value:"jet",partId:"back:jet"},{selectId:"in-back",value:"ribbon",partId:"back:ribbon"},{selectId:"in-weapon",value:"hammer",partId:"weapon:hammer"},{selectId:"in-weapon",value:"dagger",partId:"weapon:dagger"}];function Vh(){for(const n of cP){const e=Ee(n.selectId);for(const t of Array.from(e.options))t.value===n.value&&(t.disabled=!te.owned.includes(n.partId))}}function uP(){const n=Ee("in-personality");for(const s of Zl){const r=document.createElement("option");r.value=s,r.textContent=di[s].label,n.appendChild(r)}const e=(s,r)=>{Ee(s).value=r};e("in-name",te.config.name),e("in-personality",te.config.personality),e("in-hair-style",te.config.hairStyle),e("in-hair-color",te.config.hairColor),e("in-eye-color",te.config.eyeColor),e("in-outfit-color",te.config.outfitColor),e("in-outfit-pattern",te.config.outfitPattern),e("in-ear",te.config.ear),e("in-weapon",te.config.weapon),e("in-back",te.config.back),Vh();const t=(s,r)=>{const a=o=>{r(o.target.value),Co(),hf(),Vh(),oP()};Ee(s).addEventListener("input",a),Ee(s).addEventListener("change",a)};t("in-name",s=>{te.config.name=s||"ルミ"}),t("in-personality",s=>{te.config.personality=s}),t("in-hair-style",s=>{te.config.hairStyle=s}),t("in-hair-color",s=>{te.config.hairColor=s}),t("in-eye-color",s=>{te.config.eyeColor=s}),t("in-outfit-color",s=>{te.config.outfitColor=s}),t("in-outfit-pattern",s=>{te.config.outfitPattern=s}),t("in-ear",s=>{te.config.ear=s}),t("in-weapon",s=>{te.config.weapon=s}),t("in-back",s=>{te.config.back=s});const i={"in-hair-color":["#e5639a","#5aa7e5","#57b96a","#e5a83c","#9a6ff0","#e56363","#3cb8a6","#666f7a"],"in-eye-color":["#4455cc","#2e8b57","#b3543f","#7a3ea8","#c9930a","#3c2b33"],"in-outfit-color":["#7a6ff0","#e5639a","#3cb8a6","#e5a83c","#5aa7e5","#e56363","#57b96a"]};for(const s of Array.from(document.querySelectorAll(".swatches"))){const r=s.dataset.for??"";for(const a of i[r]??[]){const o=document.createElement("button");o.style.background=a,o.title=a,o.addEventListener("click",()=>{const l=Ee(r);l.value=a,l.dispatchEvent(new Event("input"))}),s.appendChild(o)}}Ee("btn-reset").addEventListener("click",()=>{confirm("セーブを消して、はじめからやり直しますか？")&&(localStorage.removeItem(cf),location.reload())})}const hP={"ear:rabbit":"ロングセンサー","ear:headgear":"バイザーバンド","back:ribbon":"ケーブルユニット","back:jet":"スラスター"},dP=n=>hP[n.id]??n.label;for(const n of Array.from(document.querySelectorAll(".tab")))n.addEventListener("click",()=>{for(const e of Array.from(document.querySelectorAll(".tab")))e.classList.remove("active");n.classList.add("active"),ec=n.dataset.tab??"home",Pc(!1),or();for(const e of["home","battle"])Ee(`tab-${e}`).classList.toggle("hidden",e!==ec)});const Hr=Dd;function Il(n,e){return _T(n.landTier,n.landAt,e)}const fP=600;let xt=null,he=null,df=null;const Ix=n=>n.destroyed?0:1,Et=n=>n.isPlayer?"player":"rival";function qs(n,e,t){n.dashUntil=e+t,n.dashStartAt=e,n.dashFromRush=!1}const Ha=1,pP=2.4,Wh=Math.round((Ha-.62)*Hr),Ra=n=>n.range+26+Wh,_s=Ha/2,Tc=Lh,mP=3,ff=1.6,Xi=1.5*1.4*ff,Xh=1.6*1.5*ff,gl=1.4*ff,Cu=2.6,gP=35,Pt=1.35,Px=850,_P=2,_l=.35,xP=6,C0=.6,vP=28,MP=new I,yP=.12,SP=.0025,L0=600,pf=3.4*Xi,Js=n=>Gt.clamp(n*2.1,3.2,6.4)*Xh,Ii=n=>Ge[n.cfg.weapon].move*n.perf.move,bP=2.5,mf=3,EP=10;let Fe=null,lt=!1,rt=0,gf=!1,Gr=null,Vr=null,ot=0,wc=0,I0=0,Rc=0;const Lu=900,AP=.3;let Ga=Ax(),$h=-1/0,tc=0;const _f=1200,qh=_f+400;let Ki=!1,Nx=0,jn=0,Io=0;const TP=150,Kh=Ee("arena"),aa=mt?Ex():new u_({canvas:Kh,antialias:!0});aa.setPixelRatio(Math.min(window.devicePixelRatio,2));aa.setSize(640,360,!1);aa.shadowMap.enabled=!0;aa.shadowMap.type=od;const Dx=8545895,Ce=mt?new GI:sx(Dx,wn+4).scene,Va=mt?null:u2();Va&&Ce.add(Va);const Pl=new Md(Dx,18,125);Ce.fog=Pl;const wP=mt?new ut:d2(wn);Ce.add(wP);const It=new An(44,640/360,.1,900),Ux=new I(105,90,140);let Wa=0;const tn=Ux.clone(),kn=new I(0,1.1,0);It.position.copy(tn);It.lookAt(kn);let lo="immersive",En=j_(0);const en={meYaw:0,mePitch:0,foeYaw:0,foePitch:0};let Nl=0,xl=_i.fovBase,Ca=0,La=0,Dr="",Ur=null,P0=0,N0=0,Yh=0;const ba=new I;function Cc(n){En=XC(En,n,ot)}function Fx(){if(!Fe)return;const[n,e]=Fe,t=Ba(wi(n.pos),wi(e.pos)),i=Ba(wi(e.pos),wi(n.pos));en.meYaw=t.yaw,en.mePitch=t.pitch,en.foeYaw=i.yaw,en.foePitch=i.pitch,Nl=Di(n,e),Ca=0,La=0}const Qr=Ee("fx-layer"),Xa=Ee("vs-hud"),Zh=Ee("ko-hud"),Iu=1800;let Ts=0,Vs=null;function RP(n,e){return n.isPlayer?`ルール${e}`:"相手のルール"}function Jh(n,e,t){if(mt||ot<Ts)return;const i=document.createElement("div");i.className=`react-callout ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=e;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${n.cfg.name}：${t}`;const a=document.createElement("span");a.className="rc-tag",a.textContent=di[n.cfg.personality].label,r.appendChild(a),i.append(s,r),xf(i)}function xf(n){if(!(ot<Ts)){if(Ts=ot+Iu,n.style.animationDuration=`${Iu}ms`,Vs==null||Vs.remove(),document.body.classList.contains("battle-full")){const e=Ee("battle-hp").getBoundingClientRect().bottom-Qr.getBoundingClientRect().top;n.style.top=`${Math.max(8,e+8)}px`}Qr.appendChild(n),Vs=n,window.setTimeout(()=>{n.remove(),Vs===n&&(Vs=null)},Iu)}}const js=Ee("gambit-live"),CP=1200,LP=100,IP=64,PP=880;let co=[],vf={},nc=0;function NP(n,e){js.innerHTML="",co=[],vf={},nc=0,n.forEach((t,i)=>{const s=document.createElement("div");s.className="gl-row";const r=Object.assign(document.createElement("span"),{className:"gl-no",textContent:String(e[t.id]??i+1)}),a=Object.assign(document.createElement("span"),{className:"gl-text",textContent:`${$d(t,!0)} → ${N_(t)}`}),o=Object.assign(document.createElement("span"),{className:"gl-cd"});s.title=qd(t),s.append(r,a,o),js.appendChild(s),co.push({rule:t,row:s,cd:o,state:"",cdText:"",flashAt:-1})}),js.classList.toggle("hidden",n.length===0)}function Ox(){js.classList.add("hidden"),js.innerHTML="",co=[]}function DP(n){vf[n]=ot,nc=0}function UP(n,e){if(co.length===0||ot<nc)return;nc=ot+LP;const t=Ee("battle-hp").getBoundingClientRect().bottom,i=`${Math.round(t+8+(window.innerWidth>=PP?0:IP))}px`;js.style.top!==i&&(js.style.top=i);for(const s of co){const r=vf[s.rule.id],a=r!==void 0&&ot-r<CP?r:-1,o=n.gambitLastFired[s.rule.id],l=o===void 0?0:ao(s.rule)-(e-o),c=a>=0?"fired":l>0?"cd":"",u=l>0?`${(Math.ceil(l/100)/10).toFixed(1)}s`:"",h=c==="fired"&&s.state==="fired"&&a!==s.flashAt;(c!==s.state||h)&&(s.row.className="gl-row",h&&s.row.offsetWidth,c&&s.row.classList.add(c),s.state=c),s.flashAt=a,u!==s.cdText&&(s.cd.textContent=u,s.cdText=u)}}let ws=[],Rs=[],uo=[],ho=[],fo=[],ea=[];const FP=new wd(.075),Bx=new ln(.12,8,6),qn=bo(3461207);function St(n,e,t,i,s,r,a=!1,o=Math.random){for(let l=0;l<t;l++){const c=new Se(a?Bx:FP,new pt({color:e,transparent:!0,opacity:.95}));c.position.copy(n);const u=o()*Math.PI*2,h=o(),d=i*(.35+o()*.75),p=new I(Math.cos(u)*d*Math.sqrt(1-h*h),h*d*(a?.5:1),Math.sin(u)*d*Math.sqrt(1-h*h));Ce.add(c),ea.push({mesh:c,vel:p,born:rt,life:s*(.7+o()*.6),gravity:r})}}function D0(n,e,t,i,s,r){if(Math.hypot(e,t)<1e-6)return;const o=Math.atan2(t,e);for(let l=0;l<i;l++){const c=new Se(Bx,new pt({color:15261394,transparent:!0,opacity:.95}));c.position.set(n.x+(qn()-.5)*.4,n.y,n.z+(qn()-.5)*.4);const u=o+(qn()-.5)*.9,h=s*(.5+qn()*.7),d=new I(Math.cos(u)*h,.3+qn()*.7,Math.sin(u)*h);Ce.add(c),ea.push({mesh:c,vel:d,born:rt,life:r*(.7+qn()*.6),gravity:-.5})}}let po=[],mo=[],ic=[];const OP=10,BP=14,zP=2600,jh=new ln(1,16,12),kP=new yo(.85,1,48),HP=new Cn(.22,.12,.3),U0=new ln(.24,12,10);let rr=[];const Jn=8,Qh=Jn*Jn;let zx=null;mt||new uc().load("./fx/explosion-flipbook-8x8.png",n=>{n.colorSpace=kt,n.generateMipmaps=!1,n.minFilter=Ht,n.repeat.set(1/Jn,1/Jn),zx=n});let Dl=null;mt||new uc().load("./fx/thruster-flame-flipbook-8x8.png",n=>{n.colorSpace=kt,n.generateMipmaps=!1,n.minFilter=Ht,n.magFilter=Ht,n.repeat.set(1/Jn,1/Jn),Dl=n});let Mf=null,Qs=null,ed=null;if(!mt){const n=new uc,e=(t,i)=>{n.load(`./fx/${t}`,s=>{s.colorSpace=kt,s.generateMipmaps=!1,s.minFilter=Ht,s.repeat.set(1/Jn,1/Jn),i(s)})};e("muzzle-flash-flipbook-8x8.png",t=>{Mf=t}),e("impact-sparks-flipbook-8x8.png",t=>{Qs=t}),e("smoke-flipbook-8x8.png",t=>{ed=t})}function Lc(n,e){n.offset.x=e%Jn/Jn,n.offset.y=1-(Math.floor(e/Jn)+1)/Jn}function td(n){Ce.remove(n.sprite),n.sprite.material.dispose(),n.tex.dispose()}const GP=bo(65);function Cs(n,e,t,i,s,r,a,o){if(!n)return!1;const{blending:l=gn,opacity:c=1,riseSpeed:u=0}=o??{},h=n.clone();h.needsUpdate=!0,Lc(h,0);const d=new yd(new lc({map:h,color:r,rotation:a??GP()*Math.PI*2,transparent:!0,blending:l,opacity:c,depthWrite:!1}));return d.position.copy(e),d.scale.setScalar(i),Ce.add(d),rr.push({sprite:d,tex:h,born:rt,life:t,from:i,to:s,opacity:c,riseSpeed:u}),!0}function Ul(n,e,t,i,s){n.scale.setScalar(t),Ce.add(n),po.push({mesh:n,born:rt,life:e,from:t,to:i,opacity:s})}function VP(n){n.brokenUp=!0,n.doll.group.visible=!1,n.flameRig.visible=!1,n.boostGlow.visible=!1,n.guardMesh&&(n.guardMesh.visible=!1),n.teamRing.visible=!1;for(const o of n.lampOrbs)o.visible=!1;Ls(n);const e=n.pos.clone();e.y+=1.2;const t={transparent:!0,blending:gn,depthWrite:!1};if(!Cs(zx,e,1400,5,8.5,16777215,0)){const o=new Se(jh,new pt({color:16774358,opacity:1,...t}));o.position.copy(e),Ul(o,380,.4,3.2,1);const l=new Se(jh,new pt({color:16742954,opacity:.85,...t}));l.position.copy(e),Ul(l,700,.8,4.6,.85)}const i=new Se(kP,new pt({color:16769712,opacity:.9,side:Tn,...t}));i.position.copy(e),i.lookAt(tn),Ul(i,650,.5,9,.9);const s=new ye(n.cfg.outfitColor);for(let o=0;o<OP;o++){const l=o%4===3?new ye(10134445):s.clone().multiplyScalar(.55+Math.random()*.6),c=new Se(HP,new pt({color:l,transparent:!0,opacity:1}));c.position.copy(e),c.scale.set(.6+Math.random()*1.2,.6+Math.random()*1,.6+Math.random()*1.2);const u=Math.random()*Math.PI*2,h=4+Math.random()*6,d=new I(Math.cos(u)*h+n.vx*.3,2+Math.random()*6+n.vy*.3,Math.sin(u)*h+n.vz*.3),p=new I((Math.random()-.5)*18,(Math.random()-.5)*18,(Math.random()-.5)*18);Ce.add(c),mo.push({mesh:c,vel:d,spin:p,born:rt,life:zP*(.8+Math.random()*.4)})}St(e,16765562,22,7,650,6),St(e,5918792,10,2.5,1100,-1.2,!0);const r=new Se(U0,new pt({color:16747066})),a=new Se(U0,new pt({color:16756832,opacity:.5,...t}));a.scale.setScalar(2.2),r.add(a),r.position.copy(e),Ce.add(r),ic.push({mesh:r,f:n,nextSparkAt:rt,landed:!1}),jn=Math.max(jn,.32),Io=ot,of(!0)}function WP(n,e){rr=rr.filter(t=>{const i=n-t.born,s=i/t.life;if(s>=1)return t.reusable?Ce.remove(t.sprite):td(t),!1;Lc(t.tex,Math.min(Qh-1,Math.floor(s*Qh)));const r=1-(1-s)*(1-s);return t.sprite.scale.setScalar(t.from+(t.to-t.from)*r),t.sprite.material.opacity=t.opacity*(s<.8?1:(1-s)/.2),t.sprite.position.y+=t.riseSpeed*Math.min(e,i/1e3),!0}),po=po.filter(t=>{const i=(n-t.born)/t.life;if(i>=1)return Ce.remove(t.mesh),t.mesh.material.dispose(),!1;const s=1-(1-i)*(1-i);return t.mesh.scale.setScalar(t.from+(t.to-t.from)*s),t.mesh.material.opacity=t.opacity*(1-i),!0}),mo=mo.filter(t=>{const i=n-t.born;return i>=t.life?(Ce.remove(t.mesh),t.mesh.material.dispose(),!1):(t.mesh.position.y<=.06||(t.vel.y-=BP*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<=.06&&(t.mesh.position.y=.06)),t.mesh.material.opacity=Math.min(1,(t.life-i)/500),!0)});for(const t of ic){if(t.mesh.position.set(t.f.pos.x,t.f.pos.y+.3,t.f.pos.z),!t.landed&&t.f.altitude<=0){t.landed=!0;const s=t.mesh.position.clone();St(s,16751164,14,3.2,520,6),St(s,5918792,8,1.6,1200,-.8,!0)}n>=t.nextSparkAt&&(t.nextSparkAt=n+(t.landed?220:45),St(t.mesh.position,16752704,t.landed?1:2,.8,420,-1.5),t.landed||St(t.mesh.position,4867136,1,.4,700,-1,!0));const i=.85+Math.sin(n*.05)*.15;t.mesh.scale.setScalar((t.landed?.75:1)*i)}}const Ji=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z),Di=(n,e)=>Math.hypot(n.pos.x-e.pos.x,n.altitude-e.altitude,n.pos.z-e.pos.z),XP=(n,e)=>Di(n,e)*Hr,go=(n,e,t)=>aw(Ji(n,e)*Hr,t,n.altitude,e.altitude);function xs(n,e){const t=new I(e.pos.x-n.pos.x,0,e.pos.z-n.pos.z);return t.lengthSq()<1e-4?new I(1,0,0):t.normalize()}function ht(n,e){var s;if(mt)return;const t=document.createElement("li");t.innerHTML=n,e&&(t.className=e);const i=Ee("battle-log");for(i.prepend(t);i.children.length>40;)(s=i.lastChild)==null||s.remove()}function Ic(){if(!mt){if(!Fe){Ee("battle-hp").innerHTML="";return}Ee("battle-hp").innerHTML=Fe.map(n=>`<div>${n.isPlayer?"あなた":"ライバル"}: ${er(n.cfg.name)}（${di[n.cfg.personality].label}） <b class="${n.destroyed?"down":"alive"}">${n.destroyed?"撃破":"健在"}</b> <span class="lamps" aria-label="灯 残り${n.lamp.lamps}">灯 ${"●".repeat(n.lamp.lamps)}${"○".repeat(vc-n.lamp.lamps)}</span> <span class="heat" data-side="${Et(n)}" role="img"><span class="heat-label">熱</span><span class="heat-bar"><i></i></span><span class="heat-val"></span></span></div>`).join("");for(const n of Fe){const e=document.querySelector(`#battle-hp .heat[data-side="${Et(n)}"]`);e&&_v(e,n)}}}function gs(n,e,t){const i=Math.max(.7,t*.3),s=new Se(new Cn(.55,1.6,i),new pt({color:16777215,transparent:!0,opacity:.32}));s.position.copy(n.pos).addScaledVector(e,-i*.45),s.position.y+=1.15,s.rotation.y=Math.atan2(e.x,e.z),Ce.add(s),ho.push({mesh:s,until:rt+230,fadeMs:230})}function _o(n,e){n.destroyed||(n.destroyed=!0,he==null||he.destroyed(Et(n),e),n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),of(!0),Tx(!0),ot>=I0&&(wc=ot+90,I0=ot+450),jn=Math.max(jn,.32),Io=ot,Ic())}function ts(n,e){return n.brokenUp||e<n.tumbleUntil||n.overheated}function yf(n,e,t,i){if(!lt||e.destroyed)return!1;const s=e.pos.clone();s.y=e.altitude+Pt;const r=xs(n,e),a=2.8*_P;e.vx+=r.x*a,e.vz+=r.z*a,e.vy=Math.max(e.vy,2.4),St(s,6285567,12,2.6,480,6),St(s,16757575,8,1.7,380,5);const o=bw(n.lastFeintCutAt,rt);if(o&&(he==null||he.feintKill()),xt){const l=e.lastDecision;xt.hits.push({tMs:Math.round(rt),attacker:Et(n),missedReaction:!!l&&l.trigger!==null&&!l.reacted&&rt-l.atMs<=fP,...o?{feintKill:!0}:{}})}return t(`${e.cfg.name} に命中 → <span class="dmg">撃破</span>`),_o(e,i),!0}function kx(n,e){n.nextActAt=Math.max(n.nextActAt,e)+cm(n.cfg.weapon)+bm(n.cfg.weapon,n.volley),n.attackReadyAt=n.nextActAt,n.lampBusyUntil=e+cm(n.cfg.weapon)+bm(n.cfg.weapon,n.volley)}const $P=new ln(.2,12,10),F0=1.25,Hx=1.75,qP=.0016;function Sf(n,e){return SC(n.pendingAttack!==null,n.lampBusyUntil,e)}function KP(n,e){n.destroyed||!EC(n.lamp,Sf(n,e),e)||(Ic(),St(new I(n.pos.x,n.altitude+Hx,n.pos.z),16771496,5,1,380,-.4))}function Gx(n,e,t,i,s){var u,h;const r=rt;if(!bC(n.lamp,Sf(n,r),r))return!1;const a=AC({center:ar(n),shotFrom:t,shotVel:i,vel:{x:n.vx,z:n.vz},altitude:n.altitude,bodyR:_s}),o=new I(n.pos.x,n.altitude+Pt,n.pos.z),l=Math.hypot(a.x-n.pos.x,a.z-n.pos.z);n.pos.x=a.x,n.pos.z=a.z,[n.vx,n.vz]=H_(n.vx,n.vz,a.dirX,a.dirZ,MC);const c=ar(n);for(const d of ws)d.target===n&&(d.tgtPrev=c);return he==null||he.lampUsed(Et(n)),St(o,16771496,10,2.2,420,2),gs(n,new I(a.dirX,0,a.dirZ),l/.3),(h=(u=n.doll).triggerEvade)==null||h.call(u,a.dirX,a.dirZ,r),vx(),ht(`🏮 ${n.cfg.name} は灯を払って ${e.cfg.name} の${s}をかわした（灯 残り${n.lamp.lamps}）`,"lamp"),Ic(),id(n,"lamp",r),!0}function Vx(n,e,t){n.doll.triggerSwing(t);const i=xs(n,e),s=n.pos.clone().addScaledVector(i,.72);s.y+=1.35;const r=new Se(new Hn(.82,.05,6,16,Math.PI*.95),new pt({color:10482175,transparent:!0,opacity:.95}));r.position.copy(s),r.rotation.y=n.facing,r.rotation.z=-.7,Ce.add(r),uo.push({mesh:r,until:t+210,fadeMs:210})}function nd(n,e,t,i,s,r=null){var d;const a=Ge[n.cfg.weapon];kx(n,t),((d=n.engage)==null?void 0:d.kind)==="shoot"&&(n.engage=null);const o=s?"空中から":"",l=a.kind==="melee"?`${o}${a.label}の一撃`:`${o}${a.label}の射撃`,c=e.guarding&&!ts(e,t),u=p=>ht(`${n.cfg.name} の${l} → ${p} ${i}`),h=he&&a.kind==="ranged"?he.burstStart(Et(n),Sv(e,t)):void 0;n.cfg.weapon==="missile"?e3(n,e,i,h):a.kind==="ranged"?($x(n,e,0,c,i,s,r,h),n.burst=n.volley>1?{foe:e,next:1,nextAt:t+a.volleyIntervalMs,guard:c,reasonHtml:i,airborne:s,lockVel:r,simBurst:h}:null):(KL(),Vx(n,e,t),he==null||he.meleeSwing(Et(n)),yf(n,e,u,"melee")&&(he==null||he.meleeHit(Et(n)))),e.guarding=!1,e.evading=!1}function Wx(n){const e=new Cn(n,n,Cu).translate(0,0,-Cu/2),{position:t,uv:i}=e.attributes;for(let s=0;s<i.count;s++)i.setXY(s,Gt.clamp(1+t.getZ(s)/Cu,0,1),.5);return e}function Xx(n){const e=document.createElement("canvas");e.width=64,e.height=n?64:1;const t=e.getContext("2d");if(!t)return null;const i=n?t.createRadialGradient(32,32,0,32,32,31):t.createLinearGradient(.5,0,63.5,0);return i.addColorStop(0,n?"#fff":"rgba(255,255,255,0)"),i.addColorStop(1,n?"rgba(255,255,255,0)":"#fff"),t.fillStyle=i,t.fillRect(0,0,e.width,e.height),new Wg(e)}const YP=Wx(.06),ZP=Wx(.18),O0=mt?null:Xx(!1),B0=mt?null:Xx(!0),JP=new ln(.1,10,8),jP=new Li(.07,.1,.55,8).rotateX(Math.PI/2),ar=n=>({x:n.pos.x,y:n.altitude+Pt,z:n.pos.z});function $x(n,e,t,i,s,r,a,o){var S,y;const l=Ge[n.cfg.weapon];xx(),n.isPlayer&&Cc("playerFire"),(y=(S=n.doll).notifyFire)==null||y.call(S,n.volley>1?.6:1);const c=new I;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(c):c.set(n.pos.x,n.altitude+Pt,n.pos.z);const u=ar(e),h=G_(a,{x:e.vx,y:e.vy,z:e.vz}),d=z_(c,u,h,l.projectileSpeed),p=l.aim+n.perf.aim-iR(t,n.skill),g=IR(c,d,l.projectileSpeed,RR(p),Math.random),x=n.isPlayer?10482175:16761466;Cs(Mf,c,150,.55,.95,x);const f=new ye(x).lerp(new ye(16777215),.6),m=new Se(JP,new pt({color:f}));m.position.copy(c),Ce.add(m);const _=new Se(YP,new pt({color:f,map:O0,transparent:!0,opacity:.95,blending:gn,depthWrite:!1}));_.position.copy(c),_.lookAt(c.x+g.x,c.y+g.y,c.z+g.z),Ce.add(_);let E,M;mt||(E=new Se(ZP,new pt({color:x,map:O0,transparent:!0,opacity:.32,blending:gn,depthWrite:!1})),E.position.copy(_.position),E.quaternion.copy(_.quaternion),Ce.add(E),B0&&(M=new yd(new lc({color:x,map:B0,transparent:!0,blending:gn,depthWrite:!1})),M.position.copy(c),M.scale.setScalar(.55),Ce.add(M)));const R=n.volley>1?`（${t+1}/${n.volley}発目）`:"",A=`${r?"空中から":""}${l.label}の射撃${R}`,v=he?Sv(e,rt):void 0;he&&v&&(bv(n,e,rt),he.shot(Et(n),v),he.shotKinematics({lockVel:a,targetVel:{x:e.vx,y:e.vy,z:e.vz},shotVel:g,state:v,targetWeapon:Ge[e.cfg.weapon].kind==="melee"?"melee":"shooting"})),ws.push({mesh:m,trail:_,glow:E,head:M,vel:g,traveled:0,owner:n,target:e,tgtPrev:u,guard:i,nearest:1/0,resolved:!1,label:A,reasonHtml:s,simState:v,simBurst:o})}function QP(n,e){const t=n.burst;if(!t)return;if(!lt||n.destroyed||ts(n,e)){n.burst=null;return}const i=Ge[n.cfg.weapon].volleyIntervalMs;for(;n.burst&&e>=t.nextAt;)$x(n,t.foe,t.next,t.guard,t.reasonHtml,t.airborne,t.lockVel,t.simBurst),t.next+=1,t.nextAt+=i,t.next>=n.volley&&(n.burst=null)}function e3(n,e,t,i){var a,o;xx(),(o=(a=n.doll).notifyFire)==null||o.call(a,1.3);const s=new I;n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(s):s.set(n.pos.x,n.altitude+Pt,n.pos.z);const r={x:e.pos.x,y:e.altitude+Pt,z:e.pos.z};Cs(Mf,s,260,1.1,1.9,n.isPlayer?3531007:16751164),bv(n,e,rt);for(const l of dR(n.volley)){const c=new Se(jP,new pt({color:n.isPlayer?14678271:16769216}));c.position.copy(s),Ce.add(c),he==null||he.missileFired(Et(n)),Rs.push({mesh:c,state:fR({x:s.x,y:s.y,z:s.z},r,l.yaw,l.pitch),owner:n,target:e,nextSmokeAt:rt,lostLogged:!1,reasonHtml:t,simBurst:i})}ht(`🚀 ${n.cfg.name} はミサイル${n.volley}発を一斉発射！ ${t}`),Cc(n.isPlayer?"playerFire":"foeSalvo")}function t3(n){Cs(Qs,n,400,1.2,2.4,16757575)||Ul(new Se(jh,new pt({color:16757575,transparent:!0,opacity:.9,blending:gn,depthWrite:!1})),260,.3,1.8,.9),St(n,16757575,8,3.2,360,6),St(n,10133158,4,1.2,600,-.8,!0)}function n3(n,e){Rs=Rs.filter(t=>{const i=t.target,s={x:i.pos.x,y:i.altitude+Pt,z:i.pos.z},r=t.state.pos;t.state=gR(t.state,s,e);const a=t.state.pos;!t.state.locked&&!t.lostLogged&&(t.lostLogged=!0,lt&&!i.destroyed&&ht(`${i.cfg.name} はミサイルを振り切った`));let o=Am(r,a,s,t.state.ageMs);if(o==="hit"&&lt&&!i.destroyed&&Gx(i,t.owner,r,t.state.vel,"ミサイル")&&(o=Am(r,a,ar(i),t.state.ageMs)),o){const l=new I(a.x,Math.max(.2,a.y),a.z);return Ce.remove(t.mesh),t.mesh.material.dispose(),t3(l),o==="hit"?yf(t.owner,i,u=>ht(`${t.owner.cfg.name} のミサイル → ${u} ${t.reasonHtml}`),"missile")&&(he==null||he.missileEnd(Et(t.owner),!0),t.simBurst!==void 0&&(he==null||he.burstKill(Et(t.owner),t.simBurst))):(he==null||he.missileEnd(Et(t.owner),!1),o==="tower"&&lt&&ht(`${t.owner.cfg.name} のミサイルは塔に当たって爆発した`)),!1}return t.mesh.position.set(a.x,a.y,a.z),t.mesh.lookAt(a.x+t.state.vel.x,a.y+t.state.vel.y,a.z+t.state.vel.z),n>=t.nextSmokeAt&&(t.nextSmokeAt=n+gP,St(new I(a.x,a.y,a.z),12106948,1,.25,650,-.6,!0)),!0})}function Fr(){!mt&&qn()<.55&&vx()}function i3(n,e,t){const i=Ge[e.cfg.weapon].kind,s=Rs.some(a=>a.owner===e&&a.target===n&&a.state.locked),r=e.pendingAttack!==null&&e.windupUntil>t||s;return{hpRatio:Ix(e),weaponKind:i,windingUp:r,windupKind:r?i:null,dashingToward:e.dashUntil>t&&e.rushUntil<=t&&e.vel.dot(xs(e,n))>1,airborne:ro(e.altitude),guarding:e.guarding,tumbling:ts(e,t),overheated:e.overheated}}const s3=750,r3=2400,z0=.85;function qx(n,e,t){return hi(e.pos.x,e.altitude+Pt,e.pos.z,n.pos.x,t+Pt,n.pos.z,0)}function Kx(n,e,t){const i=t===0?qx(n,e,t):null;return i&&Math.hypot(n.vx,n.vz)<=2?{point:{x:n.pos.x,z:n.pos.z},via:null,tower:i}:a2(n.pos,{x:e.pos.x,y:e.altitude+Pt,z:e.pos.z},t+Pt,_s)}function a3(n,e,t){const i=e.pendingAttack;if(!i||t>=e.windupUntil||Ge[e.cfg.weapon].kind!=="ranged"||i.start===n.seenWindupAt||(n.seenWindupAt=i.start,n.duelCover||n.engage&&t<n.engage.until||t<n.explicitActionUntil))return null;const s=n.heatCooling?0:n.altitude,r=Kx(n,e,s),a=$s(te.wins).index;return r&&Math.random()<r2(n.cfg.personality,a)?r:null}function Yx(n,e,t,i,s,r){n.lastDecision={trigger:s,reacted:s!==null,atMs:t},xt==null||xt.decisions.push({tMs:Math.round(t),actor:Et(n),action:i,trigger:s,reacted:s!==null,reactionLine:r}),!n.isPlayer&&Ge[n.cfg.weapon].kind==="ranged"&&(he==null||he.rivalDecision(Di(n,e),!1))}function o3(n,e,t,i,s,r){n.duelCover={route:t,cooling:i,holdAltitude:n.altitude,arriveBy:r+r3,waitUntil:null},n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.jumpUntil=0,n.jumpAttackPending=!1,s&&n.duelTactics.retreats++,i&&n.duelTactics.coolingRoutes++;const a=s?"射撃の構え":"飛行熱が上昇",o=i?"遮蔽へ移動し冷却":"遮蔽へ退避";Yx(n,e,r,"cover",s?"windup_ranged":null,o),ht(`${n.cfg.name}：${a} → ${o}`,"reaction"),Jh(n,s?`${e.cfg.name}：${a}`:a,o)}function l3(n,e,t){const i=n.duelCover;if(!i)return;const{route:s}=i;s.via&&Math.hypot(s.via.x-n.pos.x,s.via.z-n.pos.z)<=z0&&(i.route={...s,via:null});const r=i.route.via??s.point,a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=!i.route.via&&l<=z0&&qx(n,e,n.altitude)!==null,u=Math.hypot(n.vx,n.vz)<=2;if(i.waitUntil===null&&c&&u&&(i.waitUntil=t+s3,n.duelTactics.coverArrivals++),i.waitUntil===null?t>=i.arriveBy:t>=i.waitUntil&&(!i.cooling||!n.heatCooling||!c)){n.duelCover=null;return}if(i.waitUntil!==null||l<1e-6){n.vel.set(0,0,0);return}const h=ms(n.altitude),d=Math.sqrt(2*Rl(n.altitude)*l)*.8,p=Math.min(Js(l)*Ii(n),d/h,l*mf/h);n.vel.set(a/l*p,0,o/l*p)}function k0(n,e,t,i){var $;const s=Ge[n.cfg.weapon],r=t>=n.nextActAt&&n.pendingAttack===null;n.nextActAt=Math.max(n.nextActAt,t+KA(n.cfg.weapon));const a=XP(n,e),o=i3(n,e,t),l=Ix(n),c=r?Vw(n.gambits,{snap:o,distance:Di(n,e),selfPos:{x:n.pos.x,z:n.pos.z},foePos:{x:e.pos.x,z:e.pos.z},selfAlt:n.altitude+Pt,foeAlt:e.altitude+Pt},n.gambitLastFired,t):null,u=c?n.gambitNo[c.rule.id]??n.gambits.indexOf(c.rule)+1:0;n.fireIntent=!c||c.action==="shoot",c&&(n.explicitActionUntil=n.nextActAt,n.duelCover=null,n.duelFlanking=!1,n.gambitLastFired[c.rule.id]=t,n.isPlayer&&DP(c.rule.id),cN(n,c.rule,u));const h=c?oo(c.rule):null;if(n.engage&&t>=n.engage.until&&(n.engage=null),c&&n.engage&&n.engage.kind!=="shoot"&&(n.engage=null),c&&c.action==="shoot"&&h!==null&&(n.engage={kind:"shoot",range:h,until:t+pu}),!c&&!n.engage){if(n.duelCover)return;const V=n.heatCooling?i??Kx(n,e,0):null,j=i??V;if(j){o3(n,e,j,V!==null,i!==null,t);return}const ve=e.guarding&&Di(n,e)<=Ro(n.cfg.weapon,n.fireBand,null)?o2(n.pos,e.pos,e.facing,n.strafeDir):0;if(ve){n.duelFlanking||(n.duelTactics.flanks++,Yx(n,e,t,"strafe","foe_guard","側面へ回り込む"),ht(`${n.cfg.name} はガードの側面へ回り込む`,"reaction"),Jh(n,`${e.cfg.name}：ガード`,"側面へ回り込む")),n.duelFlanking=!0,n.strafeDir=ve,n.guarding=!1,n.evadeWin=null,n.rushUntil=n.dashUntil=n.retreatUntil=0,n.manHold=Ph(n.cfg.weapon,n.rangeBand,null).hold;return}}const d=!c&&n.duelFlanking&&e.guarding;n.duelFlanking=!1;const p=(($=n.engage)==null?void 0:$.kind)==="shoot"?n.engage.range:null,g=Pw({distance:a,selfHpRatio:l,weapon:n.cfg.weapon,personality:n.cfg.personality,foe:o,rangeBand:n.rangeBand,engageRange:p,skillScale:n.skill},Math.random(),Math.random(),c?{gambit:c}:void 0),x=a/Hr,f=tR(g,{weapon:n.cfg.weapon,distWorld:x,band:n.fireBand,engageRange:p}),m=t<n.rushUntil;n.rushUntil=0;const _=Jw(n.cfg.weapon,{inEnvelope:Zw(n.cfg.weapon,x,n.fireBand,p),losClear:hi(n.pos.x,n.altitude+Pt,n.pos.z,e.pos.x,e.altitude+Pt,e.pos.z,Tc)===null,cooldownReady:r}),E=Qw(f.decision,{weapon:n.cfg.weapon,fireReady:_,nowMs:t,counterUntil:n.counterUntil});n.counterUntil=E.counterUntil;const M=d&&(_||s.kind==="melee"&&go(n,e,Ra(s))),R=M?void 0:E.moveAlong,A=M?{action:"shoot",reacted:!1,trigger:null,reason:"ガードの側面を取った",reasonParts:{}}:E.decision;he&&!n.isPlayer&&s.kind==="ranged"&&he.rivalDecision(x,A.action==="shoot"),(A.action==="evade"||R==="evade")&&(he==null||he.evade(Et(n),t));const{action:v,reason:S}=A;v==="evade"||R==="evade"?id(n,"evade",t):v==="guard"&&id(n,"guard",t),v!=="guard"&&(n.guarding=!1),(v==="guard"||A.gambitLabel!==void 0&&v!=="evade"&&v!=="shoot")&&(n.evadeWin=null),n.lastDecision={trigger:A.trigger,reacted:A.reacted,atMs:t},xt==null||xt.decisions.push({tMs:Math.round(t),actor:Et(n),trigger:A.trigger,reacted:A.reacted,action:v,...A.reasonParts.reaction?{reactionLine:A.reasonParts.reaction}:{},...A.gambitLabel?{gambitLabel:A.gambitLabel}:{}});const y=`<span class="reason">― ${S}</span>`,b=xs(n,e),L=c&&(v==="strafe"||v==="evade")?c.rule.side:void 0;L&&(n.strafeDir=L==="right"?1:-1,n.manFlipAt=t+tf(Math.random()));const D=()=>new I(-b.z,0,b.x).multiplyScalar(n.strafeDir),B=A.gambitLabel??null,P=!B&&A.reacted?A.trigger:null;P&&A.reasonParts.reaction&&Jh(n,`⚔ ${e.cfg.name}：${Jl[P]}`,A.reasonParts.reaction);const H=V=>B?ht(`<span class="trig">⚙ ${RP(n,u)}「${er(B)}」発動 →</span> ${V}`,"gambit"):P?ht(`<span class="trig">${e.cfg.name}：${Jl[P]} →</span> ${V}`,"reaction"):ht(V),X=Ji(n,e);v!=="guard"&&v!=="shoot"&&(n.retreatUntil=0);const z=Ii(n),ne=Ph(n.cfg.weapon,n.rangeBand,p);if(n.manHold=ne.hold,v==="approach"&&f.rush)n.rushUntil=n.nextActAt+150,n.dashUntil=n.rushUntil,n.dashFromRush=!0,n.dashStop=Pr(n.cfg.weapon,n.rangeBand,p,X),n.manHold=n.dashStop,n.vel.copy(b).multiplyScalar(Eh()*z),m||(gs(n,b,Eh()*z),Fr(),H(`${n.cfg.name} はブーストで一気に詰める ${y}`));else if(v==="approach"){const V=Js(X)*z;n.vel.copy(b).multiplyScalar(V),qs(n,t,260),n.dashStop=h??Pr(n.cfg.weapon,n.rangeBand,p,X),n.manHold=n.dashStop,gs(n,b,V),Fr(),H(`${n.cfg.name} はダッシュで近づいた ${y}`)}else if(v==="strafe"){!L&&Math.random()<.3&&(n.strafeDir=n.strafeDir*-1);const V=h===null?.8:Gt.clamp((X-h)*1.6,-3.1,3.1);n.vel.copy(D().multiplyScalar(3.1*gl*z).addScaledVector(b,V*gl*z)),qs(n,t,200),n.dashStop=h??Pr(n.cfg.weapon,n.rangeBand,p),h!==null&&(n.manHold=h),Fr(),H(`${n.cfg.name} は横に回り込んだ ${y}`)}else if(v==="jump"){if(n.jumpUntil=t+Px,n.vel.addScaledVector(b,(s.kind==="melee"?3.1:1.1)*Xh*z),n.jumpAttackPending=!0,qs(n,t,200),n.dashStop=Pr(n.cfg.weapon,n.rangeBand,p),n.altitude<.3){const V=n.pos.clone();V.y=.12,St(V,15261394,6,1.2,380,-.6,!0)}H(`${n.cfg.name} は高く跳んだ！ ${y}`)}else if(v==="retreat")n.manHold=h??ne.far,h!==null&&X>=h?n.vel.copy(D().multiplyScalar(.9*Xi*z)):(n.vel.copy(b).multiplyScalar(-3.4*Xi*z).addScaledVector(D(),.9*Xi*z),h!==null&&(n.retreatTo=h,n.retreatUntil=t+L0)),H(`${n.cfg.name} は後方へステップした ${y}`);else if(v==="cover"){const V=h??ow,j=cw(n.pos,e.pos,V);j?(n.engage={kind:"cover",range:V,until:t+pu,point:j},G0(n,j,t,0),H(`${n.cfg.name} は壁陰に隠れた ${y}`)):(n.vel.copy(b).multiplyScalar(-3.4*Xi*z).addScaledVector(D(),.9*Xi*z),H(`${n.cfg.name} は隠れる壁が無く、後方へステップした ${y}`))}else if(v==="corner"){const V=_c(n.rangeBand,n.cfg.weapon),j=h??(V.min+V.max)/2;n.engage={kind:"corner",range:j,until:t+pu},G0(n,y_(e.pos,j),t,j),H(`${n.cfg.name} は${e.cfg.name}を壁際に追い込む ${y}`)}else if(v==="evade")H0(n,b,t,L),Math.random()<.5&&(n.vy=Math.max(n.vy,1.9)),n.evading=!0,H(`${n.cfg.name} は横っ跳びで射線を外す ${y}`);else if(v==="guard")n.facing=Math.atan2(b.x,b.z),n.guarding=!0,H(`${n.cfg.name} は防御態勢 ${y}`);else{const V=p!==null?xc(n.cfg.weapon,p):null,j=V!==null?wo(n.cfg.weapon,n.fireBand,p):null;if(V!==null&&(n.manHold=V),s.kind==="melee"&&!go(n,e,Ra(s))){n.retreatUntil=0;const ve=Js(X)*z;n.vel.copy(b).multiplyScalar(ve).addScaledVector(D(),.7*Xh*z),qs(n,t,260),n.dashStop=V!==null?Math.min(V,Zr("melee")):Zr("melee");const ze=Tw(Ra(s)/Hr,Ge[e.cfg.weapon].kind==="melee"?Ra(Ge[e.cfg.weapon])/Hr:null);X>ze&&Math.random()<n.feintRate&&(n.dashStop=ze,n.manHold=ze,n.feint={kind:"melee",start:t,cutAt:t+fm,cut:!1,baited:null,recIdx:-1},n.nextActAt=Math.max(n.nextActAt,t+fm)),gs(n,b,ve),H(`${n.cfg.name} は間合いを詰めた ${y}`)}else if(s.kind==="ranged"&&V!==null&&j&&x>j.max){n.retreatUntil=0;const ve=Js(X)*z;n.vel.copy(b).multiplyScalar(ve),qs(n,t,260),n.dashStop=V,gs(n,b,ve),Fr(),H(`${n.cfg.name} は間合い${V.toFixed(1)}mまで詰める ${y}`)}else if(s.kind==="ranged"&&V!==null&&j&&x<j.min)n.vel.copy(b).multiplyScalar(-3.4*Xi*z),n.retreatTo=V,n.retreatUntil=t+L0,H(`${n.cfg.name} は間合い${V.toFixed(1)}mまで下がる ${y}`);else{if(R==="evade"?H0(n,b,t,void 0):R==="strafe"?n.vel.copy(D().multiplyScalar(3.1*gl*z).addScaledVector(b,.8*gl*z)):R==="retreat"&&(n.vel.copy(b).multiplyScalar(-3.4*Xi*z).addScaledVector(D(),.9*Xi*z),n.manHold=ne.far),P||B||E.override||M){const ve=R==="retreat"?"下がりながら狙いを定めた":R?"動きながら狙いを定めた":"狙いを定めた";H(`${n.cfg.name} は${s.kind==="melee"?"踏み込んで構えた":ve} ${y}`)}jx(n,e,t,y,ro(n.altitude))}}}function c3(n,e,t){if(Ge[n.cfg.weapon].kind!=="ranged"||e.destroyed)return!1;const i=t<n.rushUntil&&!n.manEngaged;if(!i)return!1;const s=Di(n,e),r=e.pos.x-n.pos.x,a=e.altitude-n.altitude,o=e.pos.z-n.pos.z,l=s>1e-6?((n.vx-e.vx)*r+(n.vy-e.vy)*a+(n.vz-e.vz)*o)/s:0,c=lC(oC(n.rangeBand.max),l,nx(n.cfg.weapon));if(s>c||!cC({weapon:n.cfg.weapon,approaching:i,intent:n.fireIntent,windingUp:n.pendingAttack!==null,tumbling:ts(n,t),cooldownReady:t>=n.attackReadyAt,distWorld:s,lockRange:c,losClear:hi(n.pos.x,n.altitude+Pt,n.pos.z,e.pos.x,e.altitude+Pt,e.pos.z,Tc)===null}))return!1;const h='<span class="reason">― 射程に入る瞬間に合わせて溜める</span>';return ht(`${n.cfg.name} は詰めながら狙いを定めた ${h}`),jx(n,e,t,h,ro(n.altitude)),he==null||he.fireControlEngage(),!0}function H0(n,e,t,i){const s=nC(t,Math.random(),Math.random(),i);n.evadeWin=s;const r=Ii(n),a=new I(-e.z,0,e.x).multiplyScalar(s.side);n.vel.copy(a).multiplyScalar($_(r,ms(n.altitude))),[n.vx,n.vz]=H_(n.vx,n.vz,a.x,a.z,Qd*r),n.strafeDir=s.side===1?-1:1,n.manFlipAt=s.untilMs+tf(Math.random())}function G0(n,e,t,i){const s=new I(e.x-n.pos.x,0,e.z-n.pos.z),r=s.length();if(r<1e-6)return;s.divideScalar(r);const a=Ii(n);if(r>bP){const o=Js(r)*a;n.vel.copy(s).multiplyScalar(o),qs(n,t,260),n.dashStop=i,gs(n,s,o),Fr()}else n.vel.copy(s).multiplyScalar(Math.min(pf*a,r*mf))}function u3(n,e,t,i){const s=n.engage;if(!s||s.kind==="shoot")return;const r=s.kind==="cover"&&s.point?s.point:y_(e.pos,s.range),a=r.x-n.pos.x,o=r.z-n.pos.z,l=Math.hypot(a,o),c=(t<n.dashUntil?Js(l):pf)*Ii(n),u=Math.min(c,l*mf),h=l>1e-6?a/l*u:0,d=l>1e-6?o/l*u:0,p=Math.min(1,i*EP);n.vel.x+=(h-n.vel.x)*p,n.vel.z+=(d-n.vel.z)*p}const h3=new ln(.1,12,10),d3=new ln(.6,14,10),f3=new bi(.12,1,12,1,!0).rotateX(Math.PI).translate(0,-.5,0),p3=new lr(1,1).translate(0,-.5,0),m3=new yo(.45,.7,40),Zx=450;function g3(n,e=1,t=Zx){const i=new Se(m3,new pt({color:15261394,transparent:!0,opacity:.7,side:Tn,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n.pos.x,.05,n.pos.z),i.scale.setScalar(e),Ce.add(i),fo.push({mesh:i,until:rt+t,fadeMs:t,size:e})}const _3={0:{count:7,speed:1.3,ring:1,ringMs:Zx},1:{count:12,speed:1.9,ring:1.6,ringMs:520},2:{count:20,speed:2.8,ring:2.4,ringMs:650}},x3=.09,v3=.25,M3=5,y3=80,S3=.82,b3=3,E3=50;function V0(n,e,t){const i=Ir(e);i===0||n.destroyed||Il(n,t).tier>i||(n.landTier=i,n.landAt=t,!he&&(ZL(i),i===2&&(jn=Math.max(jn,x3),Io=ot)))}function Jx(n,e){const t=_3[Ir(e)],i=n.pos.clone();i.y=.12,St(i,15261394,t.count,t.speed,420,-.6,!0,qn),g3(n,t.ring,t.ringMs)}function A3(n,e){if(he||n.altitude>v3||e<n.groundDustAt)return;const t=Math.hypot(n.vx,n.vz);if(t<b3)return;const i=ms(n.altitude),s=n.vel.x*i,r=n.vel.z*i,a=Math.hypot(s,r),o=n.pos.clone();if(o.y=.1,(a>.5?(n.vx*s+n.vz*r)/(t*a):-1)<S3){let c=n.vx,u=n.vz;if(a>.5){const h=s/a,d=r/a,p=n.vx*h+n.vz*d,g=n.vx-p*h,x=n.vz-p*d;Math.hypot(g,x)>=.3*t&&(c=g,u=x)}D0(o,c,u,3,2.2+t*.08,520),n.groundDustAt=e+E3;return}t<M3||(D0(o,-n.vx,-n.vz,1,.9,380),n.groundDustAt=e+y3)}function jx(n,e,t,i,s){n.pendingAttack={target:e,reasonHtml:i,airborne:s,start:t,lockVel:{x:e.vx,y:e.vy,z:e.vz}};const r=n.feint,a=r&&r.cut?Aw({baited:r.baited!==null,cutAtMs:r.cutAt,startMs:t}):1;a!==1&&(n.feint=null);const o=nx(n.cfg.weapon)*a;n.windupUntil=t+o,Ge[n.cfg.weapon].kind==="ranged"&&Math.random()<n.feintRate&&(n.feint={kind:"ranged",start:t,cutAt:Mw(t,o,Math.random()),cut:!1,baited:null,recIdx:-1}),qL(o),!n.isPlayer&&Ge[n.cfg.weapon].kind==="ranged"&&Cc("foeWindup"),!mt&&(n.chargeMesh||(n.chargeMesh=new Se(h3,new pt({color:n.isPlayer?3531007:16751164,transparent:!0,opacity:0,blending:gn,depthWrite:!1})),Ce.add(n.chargeMesh)),Qx(n,t))}function Ls(n){n.feint&&n.feint.kind==="ranged"&&!n.feint.cut&&(n.feint=null),n.pendingAttack=null,n.chargeMesh&&(Ce.remove(n.chargeMesh),n.chargeMesh.material.dispose(),n.chargeMesh=null)}function Qx(n,e){const t=n.pendingAttack;if(!t||!n.chargeMesh)return;const i=Gt.clamp((e-t.start)/Math.max(1,n.windupUntil-t.start),0,1);n.doll.weaponTip.parent?n.doll.weaponTip.getWorldPosition(n.chargeMesh.position):n.chargeMesh.position.set(n.pos.x,n.pos.y+1.3,n.pos.z),n.chargeMesh.scale.setScalar(.6+i*2.4),n.chargeMesh.material.opacity=.25+i*.7}function T3(n,e){const t=n.pendingAttack;if(Ls(n),!t||!lt||n.destroyed)return;const i=t.target,s=Ge[n.cfg.weapon];if(s.kind==="melee"&&!go(n,i,Ra(s))){Mx(),Vx(n,i,e),he==null||he.meleeSwing(Et(n)),kx(n,e),ht(`${n.cfg.name} の${s.label}は空を切った ${t.reasonHtml}`);return}nd(n,i,e,t.reasonHtml,t.airborne,t.lockVel)}function w3(n,e,t){var a;const i=n.feint;if(!i||i.cut)return;i.cut=!0,n.lastFeintCutAt=t;let s="踏み込みを止めた";if(i.kind==="ranged"){Ls(n);const o=xs(n,e),l=Ji(n,e),c=Ii(n),u=yw({distW:l,holdDist:n.manHold,losClear:hi(n.pos.x,n.altitude+Pt,n.pos.z,e.pos.x,e.altitude+Pt,e.pos.z,Tc)===null});n.rushUntil=0,n.evadeWin=null,n.retreatUntil=0;const h=Js(l)*c;if(u==="forward")n.vel.copy(o).multiplyScalar(h),n.dashStop=Pr(n.cfg.weapon,n.rangeBand,((a=n.engage)==null?void 0:a.kind)==="shoot"?n.engage.range:null,l),gs(n,o,h),s="間合いを詰め直す";else{n.strafeDir=n.strafeDir*-1;const d=new I(-o.z,0,o.x).multiplyScalar(n.strafeDir);n.vel.copy(d).multiplyScalar(h),n.dashStop=0,gs(n,d,h),s="横へ切り返した"}qs(n,t,260),Fr(),n.nextActAt=Math.max(n.nextActAt,t+dm),n.attackReadyAt=Math.max(n.attackReadyAt,t+dm)}he==null||he.feint(Et(n)),xt&&(xt.feints??(xt.feints=[]),i.recIdx=xt.feints.length,xt.feints.push({tMs:Math.round(t),actor:Et(n),kind:i.kind,...i.baited?{baited:i.baited}:{}}));const r=i.kind==="ranged"?"溜め":"踏み込み";ht(`🎭 ${n.cfg.name} の${r}はフェイントだった → ${s}`,"feint"),i.baited&&ev(n,e,i.baited)}function id(n,e,t){var a;if(!Fe)return;const i=Fe[0]===n?Fe[1]:Fe[0],s=i.feint;if(!s||s.baited||i.destroyed||!Sw(s.start,s.cutAt,t)||(s.baited=e,he==null||he.bait(Et(i)),!s.cut))return;const r=(a=xt==null?void 0:xt.feints)==null?void 0:a[s.recIdx];r&&(r.baited=e),ev(i,n,e)}function ev(n,e,t){if(ht(`<span class="trig">🎭 フェイント成立</span> ${e.cfg.name} の${wh[t]}を誘発`,"feint"),mt||ot<Ts)return;const i=document.createElement("div");i.className=`react-callout feint ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="rc-trigger",s.textContent=`🎭 ${n.cfg.name}：フェイント成立`;const r=document.createElement("div");r.className="rc-answer",r.textContent=`→ ${e.cfg.name}の${wh[t]}を誘発`,i.append(s,r),xf(i)}function R3(n){if(mt){lt=!1,df=n;return}const e=n==="win",t=n==="draw";lt=!1;const i=Ee("btn-battle");if(!Fe){i.disabled=!1,i.textContent="もう一度バトル";return}const[s,r]=Fe,a=e?s:r,o=e?r:s;gf=!0,Gr=a,Vr=o,Yh=Math.atan2(a.pos.x-o.pos.x,a.pos.z-o.pos.z)+.9,Cc("ko"),Ls(s),Ls(r),Ox(),Rc=ot+Lu,Zh.classList.add("show"),JL(),Tx(!0),a.guarding=!1,a.evading=!1,o.guarding=!1,o.evading=!1,t||a.doll.setCelebrate(!0);for(const h of t?[s,r]:[o])if(rw(h.altitude))ht(`💥 ${h.cfg.name} は高度 ${h.altitude.toFixed(1)} で空中分解した！`,"impact"),VP(h);else{h.tumbleUntil=0,h.doll.setFallen(!0),h.doll.setExpression("serious");const d=h.pos.clone();d.y+=.9,St(d,16757575,8,2.2,450,6)}const l=hC(e,ka().index);te.coins+=l.coins;let c="";if(e){const h=ka();te.wins+=1,te.streak+=1,te.bestStreak=Math.max(te.bestStreak,te.streak);const d=ka();d.index>h.index&&(c+=` 🏅 ランクアップ！ ${d.rank.name} に昇格！`),te.streak>=3&&(c+=` 🔥 ${te.streak}連勝中！`);const p=uC(te.owned,Math.random());if(p.droppedId){te.owned.push(p.droppedId);const g=K_.find(x=>x.id===p.droppedId);c+=` パーツ「${g?dP(g):p.droppedId}」を入手！ エディットで付け替えられる。`}else p.bonusCoins>0&&(te.coins+=p.bonusCoins,c+=` パーツは全種所持済みだったので、代わりにコイン +${p.bonusCoins}。`)}else te.streak=0;const u=e?`勝利。コイン +${l.coins}。${c}`:t?`引き分け。相打ちで両機撃破。コイン +${l.coins}。`:`敗北。コイン +${l.coins}。装備・戦術の再点検を推奨。`;if(ht(e?"バトル終了：勝利":t?"バトル終了： 相打ちで引き分け":"バトル終了： 敗北"),xt){xt.result=n,xt.durationMs=Math.round(rt);const h=w_(xt);te.lastReview=xt,te.battleHistory=[...te.battleHistory??[],{rivalName:xt.rivalName,result:xt.result,at:Date.now(),reactionsHit:h.reactionsHit,reactionsTotal:h.reactionsTotal}].slice(-wx),xt=null}Co(),hf(),Vh(),Ef(),window.setTimeout(()=>{Zh.classList.remove("show"),Ee("battle-result").textContent=u,jL(e),i.disabled=!1,i.textContent="もう一度バトル",bf()},lo==="immersive"?Lu+_i.killcamHoldMs:Lu)}const W0=["#ff5a5a","#3fd0ff","#ffcf3a","#7cff6b","#c77dff","#ff8ad8"],X0=["plain","stripe","dot","check"];function C3(n){let e=0;for(const t of n)e=e*31+t.charCodeAt(0)>>>0;return{eyeColor:W0[e%W0.length],outfitPattern:X0[(e>>>3)%X0.length]}}const Wr=1.3,tv=1.35,vl=4;function L3(n){const e=Array.from({length:vl},()=>new vt(0,1,0,-1)),t={value:0},i={value:1},s={uTime:t,uCameraFade:i,uPhase:{value:n?0:Math.PI},uColor:{value:new ye(10474751)},uHits:{value:e}},r=`
    uniform float uTime;
    uniform float uPhase;
    uniform vec4 uHits[${vl}];
  `,a=new ui({uniforms:s,transparent:!0,blending:gn,depthWrite:!1,side:Tn,forceSinglePass:!0,vertexShader:`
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
        for (int i = 0; i < ${vl}; i++) {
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
    `}),o=new Se(new ln(Wr,32,24),a);o.visible=!1;const l=300,c=new Float32Array(l*3),u=Math.PI*(3-Math.sqrt(5));for(let g=0;g<l;g++){const x=1-2*(g+.5)/l,f=g*u,m=Wr+.06*Math.sin(g*13.7),_=Math.sqrt(1-x*x)*m;c.set([Math.cos(f)*_,x*m,Math.sin(f)*_],g*3)}const h=new Yt;h.setAttribute("position",new Gn(c,3)),h.boundingSphere=new pi(new I,Wr+.5);const d=new Gg(h,new ui({uniforms:s,transparent:!0,blending:gn,depthWrite:!1,vertexShader:`
      ${r}
      varying float vOpacity;

      void main() {
        float motion = uTime * 0.23 + uPhase;
        float wobble = sin(dot(position, vec3(16.0, 23.0, 11.0)) + motion * 3.0);
        vec3 dir = normalize(position);
        dir.xz = mat2(cos(motion), sin(motion), -sin(motion), cos(motion)) * dir.xz;
        dir = normalize(dir + vec3(0.012 * wobble, 0.016 * wobble, 0.0));
        float scatter = 0.0;
        for (int i = 0; i < ${vl}; i++) {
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
    `}));o.add(d);const p=Array.from({length:8},()=>{const g=new Xt;return{sprite:new yd(new lc({map:g,color:12576511,transparent:!0,blending:gn,depthWrite:!1})),tex:g,born:0,life:250,from:.5,to:.9,opacity:1,riseSpeed:0,reusable:!0}});return{mesh:o,points:d,time:t,cameraFade:i,hits:e,nextHit:0,sparks:p,nextSpark:0}}function $0(n,e,t,i){var A,v;const s=e?1:E_($s(te.wins).index),r=S_(n.personality,s),a=mt?new HI:new Bh;(A=a.applyConfig)==null||A.call(a,n),a.group.position.copy(t),a.group.rotation.y=i,Ce.add(a.group);const o=mt?null:L3(e),l=(o==null?void 0:o.mesh)??null;l&&Ce.add(l);const c=new Se(new yo(.62,.8,40),new pt({color:e?3531007:16751164,transparent:!0,opacity:.6,side:Tn,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(t.x,.02,t.z),Ce.add(c);const u=mt?null:f2();u&&(u.position.set(t.x,.012,t.z),Ce.add(u));const h=new Se(d3,new pt({color:e?3531007:16751164,transparent:!0,opacity:0,blending:gn,depthWrite:!1}));h.position.set(t.x,t.y+1.2,t.z),Ce.add(h);const d=new ut,p=Dl!==null,g=new pt({color:e?3531007:16751164,transparent:!0,opacity:p?.85:.8,blending:gn,depthWrite:!1,side:Tn}),x=[g];for(const S of[-.17,.17])if(Dl){const y=S<0?g:g.clone(),b=Dl.clone();b.needsUpdate=!0,y.map=b,S>0&&x.push(y);for(const L of[0,Math.PI/2]){const D=new Se(p3,y);D.position.set(S,1.15,-.32),D.rotation.set(.3,L,0),d.add(D)}}else{const y=new Se(f3,g);y.position.set(S,1.15,-.32),y.rotation.x=.3,d.add(y)}d.visible=!1,Ce.add(d);const f=new pt({color:16771496,transparent:!0,opacity:.95,blending:gn,depthWrite:!1}),m=Array.from({length:vc},()=>{const S=new Se($P,f);return S.visible=!1,Ce.add(S),S});e||(v=a.setTeamTint)==null||v.call(a,16763304);const _=e?{...te.rangeBand}:sC($s(te.wins).index,n.weapon),E=e?{..._}:rC(_,n.weapon),M=e?HC(te.gambits,te.gambitOff).map(({rule:S,no:y})=>({rule:{...S},no:y})):Ww($s(te.wins).index).map((S,y)=>({rule:S,no:y+1})),R={cfg:n,perf:r,skill:s,destroyed:!1,isPlayer:e,guarding:!1,evading:!1,nextActAt:rt+(e?400:650),doll:a,guardMesh:l,guardField:o,pos:t.clone(),vel:new I,vx:0,vz:0,altitude:t.y,vy:0,thrust:0,tiltPitch:0,tiltRoll:0,flameRig:d,flameIsFlipbook:p,flameMaterials:x,flameLen:0,facing:i,strafeDir:e?1:-1,jumpAttackPending:!1,jumpUntil:0,dashUntil:0,boostGlow:h,teamRing:c,contactShadow:u,windupUntil:0,pendingAttack:null,chargeMesh:null,lastDecision:null,gambits:M.map(S=>S.rule),gambitNo:Object.fromEntries(M.map(S=>[S.rule.id,S.no])),gambitLastFired:{},rangeBand:_,fireBand:E,engage:null,dashStop:Pr(n.weapon,_),retreatTo:0,retreatUntil:0,counterUntil:0,rushUntil:0,volley:e?Sm(n.weapon):Sm(n.weapon,$s(te.wins).index),burst:null,tumbleUntil:0,tumbleSpin:0,brokenUp:!1,manEngaged:!1,manFlipAt:0,rushTiltIn:!1,manHold:Ph(n.weapon,_).hold,manBaseAlt:null,manAltOffset:0,manAltAt:0,evadeWin:null,dashStartAt:0,dashFromRush:!1,fireIntent:!0,attackReadyAt:0,lamp:yC(rt),lampBusyUntil:0,lampOrbs:m,landTier:0,landAt:0,groundDustAt:0,heat:0,overheated:!1,heatCooling:!1,heatFxAt:0,duelCover:null,duelFlanking:!1,seenWindupAt:-1/0,explicitActionUntil:0,duelTactics:{retreats:0,coolingRoutes:0,coverArrivals:0,flanks:0},feintRate:e?um(n.personality):um(n.personality,$s(te.wins).index),feint:null,lastFeintCutAt:-1/0};return a instanceof Bh&&(a.onFail=()=>{if(R.doll!==a)return;Ce.remove(a.group);const S=new ix(n);S.group.visible=!R.brokenUp,S.group.position.copy(R.pos),S.group.rotation.y=R.facing,Ce.add(S.group),R.doll=S}),R}function nv(){var n;if(Fe)for(const e of Fe){if(Ce.remove(e.doll.group),e.guardField){const{mesh:t,points:i,sparks:s}=e.guardField;Ce.remove(t),t.material.dispose(),t.geometry.dispose(),i.material.dispose(),i.geometry.dispose();for(const r of s)td(r)}Ce.remove(e.teamRing),e.contactShadow&&(Ce.remove(e.contactShadow),e.contactShadow.geometry.dispose(),e.contactShadow.material.dispose()),Ce.remove(e.boostGlow),e.boostGlow.material.dispose(),Ce.remove(e.flameRig);for(const t of e.flameMaterials)(n=t.map)==null||n.dispose(),t.dispose();for(const t of e.lampOrbs)Ce.remove(t);e.lampOrbs[0].material.dispose(),Ls(e)}for(const e of ws)Bl(e);for(const e of Rs)Ce.remove(e.mesh),e.mesh.material.dispose();Rs=[];for(const e of uo)Ce.remove(e.mesh);for(const e of ho)Ce.remove(e.mesh);for(const e of fo)Ce.remove(e.mesh),e.mesh.material.dispose();for(const e of ea)Ce.remove(e.mesh);for(const e of po)Ce.remove(e.mesh),e.mesh.material.dispose();for(const e of rr)e.reusable||td(e);rr=[];for(const e of mo)Ce.remove(e.mesh),e.mesh.material.dispose();for(const e of ic)Ce.remove(e.mesh),e.mesh.material.dispose(),e.mesh.children[0].material.dispose();ws=[],uo=[],ho=[],fo=[],ea=[],po=[],mo=[],ic=[],Fe=null,gf=!1,Gr=null,Vr=null,Qr.innerHTML="",Vs=null,Ts=0,Ox(),Zh.classList.remove("show"),Xa.classList.remove("show"),wc=0,Rc=0,jn=0,mN(),Ki=!1}function iv(){let n=640,e=360;document.body.classList.contains("battle-full")&&(n=Kh.clientWidth,e=Kh.clientHeight,n<2||e<2)||(aa.setSize(n,e,!1),It.aspect=n/e,It.updateProjectionMatrix())}new ResizeObserver(iv).observe(Ee("tab-battle").querySelector(".arena-wrap"));function Pc(n){document.body.classList.toggle("battle-full",n),iv()}Ee("btn-battle-exit").addEventListener("click",()=>Pc(!1));const Fl=Ee("btn-cam-mode");function sv(){const n=lo==="immersive";Fl.textContent=n?"臨場感":"俯瞰",Fl.setAttribute("aria-pressed",String(n)),Fl.setAttribute("aria-label",n?"カメラ: 臨場感（タップで俯瞰に切替）":"カメラ: 俯瞰（タップで臨場感に切替）")}Fl.addEventListener("click",()=>{yx(),lo=lo==="immersive"?"overview":"immersive",Fx(),Dr="",Ur=null,Fe&&(Wa=(Fe[0].pos.y+Fe[1].pos.y)/2),sv()});sv();let xo=!1;const er=n=>n.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),rv=n=>`${(n/1e3).toFixed(1)}s`;function bf(){Ee("btn-review").classList.toggle("hidden",!te.lastReview||lt)}function av(){Ee("review-panel").classList.add("hidden")}function ov(n){const e=n.playerName||te.config.name,t=xo?n.decisions:n.decisions.filter(s=>s.reacted||s.gambitLabel),i=Ee("review-timeline");i.innerHTML=t.length===0?'<li class="empty">反応判断はなかった。「全部見る」で全判断を表示できる。</li>':t.map(s=>{const r=s.actor==="player",a=er(r?e:n.rivalName),o=s.trigger?`${Jl[s.trigger]} → `:"",l=s.trigger&&!s.reacted?'<span class="miss">（反応できず）</span>':"",c=s.gambitLabel?`<span class="gambit-tag">⚙ ${er(s.gambitLabel)}</span>`:"",u=`<span class="t">${rv(s.tMs)}</span> <span class="who">${a}：</span>${o}<b>${Es[s.action]}</b>${l}${c}`,h=`${r?"me":"foe"}${s.reacted?" reacted":""}${s.gambitLabel?" gambit":""}`;return s.reactionLine?`<li class="${h}"><details><summary>${u}</summary><p class="why">${er(s.reactionLine)}</p></details></li>`:`<li class="${h}">${u}</li>`}).join(""),Ee("review-filter").textContent=xo?"反応だけ見る":`全部見る（${n.decisions.length}件）`}function I3(n){const e=w_(n),t=n.result==="win"?["rv-win","勝利"]:n.result==="draw"?["rv-draw","引き分け（相打ち）"]:["rv-lose","敗北"];Ee("review-head").innerHTML=`<b class="${t[0]}">${t[1]}</b> <span>vs ${er(n.rivalName)}（${di[n.rivalPersonality].label}）・${(n.durationMs/1e3).toFixed(0)}秒</span>`,Ee("review-summary").textContent=e.summaryText;const i=Ee("review-counts");i.innerHTML="";for(const[o,l]of Object.entries(Es)){const c=document.createElement("span");c.textContent=`${l} ${e.actionCounts[o]}`,i.appendChild(c)}const s=document.createElement("span");s.className="react",s.textContent=`反応成功 ${e.reactionsHit}/${e.reactionsTotal}`,i.appendChild(s);const r=Ee("review-highlights");r.innerHTML="";const a=Fw(n);for(const o of a){const l=document.createElement("li");l.className=`hl-${o.kind}`;const c=document.createElement("span");c.className="t",c.textContent=rv(o.tMs),l.append(c,` ${o.text}`),r.appendChild(l)}a.length===0&&(r.innerHTML='<li class="empty">見どころになる場面はなかった。</li>'),ov(n)}Ee("btn-review").addEventListener("click",()=>{const n=te.lastReview;if(!n||lt)return;Pc(!1),xo=!1,I3(n);const e=Ee("review-panel");e.classList.remove("hidden"),e.scrollIntoView({behavior:"smooth",block:"start"})});Ee("review-filter").addEventListener("click",()=>{te.lastReview&&(xo=!xo,ov(te.lastReview))});Ee("review-close").addEventListener("click",av);bf();function P3(){let n=`g${Date.now().toString(36)}`;for(let e=1;te.gambits.some(t=>t.id===n);e++)n=`g${Date.now().toString(36)}${e}`;return n}function $a(){Co(),Ef()}function N3(n,e){const t=document.createElement("div");t.className=`gambit-num ${n.className}`;const i=document.createElement("input");i.type="number",i.inputMode="decimal",i.min=String(n.min),i.max=String(n.max),i.step=String(n.step);const s=o=>{i.value=o===null?"":String(+o.toFixed(2))};s(n.value),n.placeholder&&(i.placeholder=n.placeholder),i.title=`${n.label}（${n.min}〜${n.max}${n.unit}${n.optional?"、空欄は既定":""}）`,i.setAttribute("aria-label",i.title);const r=()=>{if(n.optional&&i.value==="")return!1;const o=i.valueAsNumber;return Number.isNaN(o)||o<n.min||o>n.max};i.addEventListener("input",()=>i.classList.toggle("out",r())),i.addEventListener("change",()=>{s(e(i.valueAsNumber)),i.classList.remove("out")});const a=document.createElement("span");if(a.className="gambit-unit",a.textContent=n.unit,n.prefix){const o=document.createElement("span");o.className="gambit-prefix",o.textContent=n.prefix,t.append(o)}return t.append(i,a),t}function ji(n,e,t,i){const s=document.createElement("button");return s.type="button",s.className=t,s.textContent=n,s.setAttribute("aria-label",e),s.addEventListener("click",i),s}const on=(n,e)=>Object.assign(document.createElement("span"),{className:n,textContent:e});function Ef(){const n=te.gambits,e=Kd(te.wins);Ee("gambit-slots").innerHTML=`<b>${n.length}</b><span>/ 最大 ${e} 枠</span>`,Ee("btn-gambit-add").disabled=n.length>=e;const t=Ee("gambit-list");if(t.innerHTML="",n.length===0){t.innerHTML='<p class="desc gambit-empty">ルールなし（性格どおりに動く）</p>';return}n.forEach((i,s)=>{const r=!te.gambitOff.includes(i.id),a=document.createElement("div");a.className=`gcard${r?"":" off"}`;const o=s===0?" rank-1":s<3?" rank-high":"",l=on(`gambit-no${o}`,String(s+1));l.setAttribute("aria-label",`優先${s+1}`);const c=document.createElement("button");c.type="button",c.className="gcard-body",c.setAttribute("aria-label",`ルール${s+1}を編集：${qd(i)}${r?"":"（OFF）"}`),c.append(on("gcard-title",Mc(i)),on("gcard-sub",Z_(i))),c.addEventListener("click",()=>D3(i.id));const u=document.createElement("div");u.className="gcard-ops";const h=ji("▲","優先度を上げる","gcard-move",()=>{Um(n,s,s-1)&&$a()}),d=ji("▼","優先度を下げる","gcard-move",()=>{Um(n,s,s+1)&&$a()});h.disabled=s===0,d.disabled=s===n.length-1,u.append(h,d);const p=ji("",`ルール${s+1}を${r?"OFF":"ON"}にする`,"gswitch",()=>{te.gambitOff=GC(te.gambitOff,i.id,!r),$a()});p.setAttribute("role","switch"),p.setAttribute("aria-checked",String(r)),p.append(on("gswitch-knob",""),on("gswitch-text",r?"ON":"OFF")),a.append(l,c,u,p),t.appendChild(a)})}const vs=Ee("gambit-sheet"),lv=Ee("gambit-sheet-title"),Nn=Ee("gambit-sheet-body"),Ol=Ee("gambit-sheet-foot");let Ms=null,ys=null;function cv(){vs.classList.add("open"),vs.inert=!1,vs.setAttribute("aria-hidden","false"),document.body.classList.add("gsheet-lock"),Ee("gambit-sheet-close").focus({preventScroll:!0})}function or(){vs.classList.remove("open"),vs.inert=!0,vs.setAttribute("aria-hidden","true"),document.body.classList.remove("gsheet-lock"),Ms=null,ys=null}function D3(n){const e=te.gambits.find(t=>t.id===n);e&&(Ms={id:n,draft:{...e}},Af(),Nn.scrollTop=0,cv())}function U3(){if(te.gambits.length>=Kd(te.wins))return;Ms=null,ys=null,lv.textContent="ルールを追加",Nn.innerHTML="",Ol.innerHTML="",Nn.append(Object.assign(document.createElement("p"),{className:"gs-lead",textContent:"どの型から始める？ あとで条件・行動・数値を変えられます。"}));const n=document.createElement("div");n.className="gs-templates";for(const e of zC){const t=document.createElement("button");t.type="button",t.className=`gs-template${e.key==="custom"?" custom":""}`,t.dataset.template=e.key,t.append(on("gs-template-name",e.title),on("gs-template-hint",e.hint)),e.key!=="custom"&&t.append(on("gs-template-rule",Mc(Om(e,"")))),t.addEventListener("click",()=>{Ms={id:null,draft:Om(e,P3())},Af(),Nn.scrollTop=0}),n.appendChild(t)}Nn.appendChild(n),Nn.scrollTop=0,cv()}function uv(){!Ms||!ys||(ys.title.textContent=Mc(Ms.draft),ys.sub.textContent=Z_(Ms.draft))}function Ml(n,e,...t){const i=document.createElement("section");i.className="gs-section";const s=document.createElement("h4");return s.append(on("gs-step",n),e),i.append(s,...t),i}function q0(n,e,t,i,s,r){const a=document.createElement("div");a.className="gs-choices",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label",n);for(const o of e){a.append(on("gs-group",o.title));const l=document.createElement("div");l.className="gs-grid";for(const c of o.items){const u=document.createElement("button");u.type="button",u.className=`gs-choice${c===t?" on":""}`,u.dataset.value=c,u.setAttribute("role","radio"),u.setAttribute("aria-checked",String(c===t)),u.append(on("gs-choice-name",i(c))),s&&u.append(on("gs-choice-hint",s(c))),u.addEventListener("click",()=>{c!==t&&r(c)}),l.appendChild(u)}a.appendChild(l)}return a}function Pu(n,e){var g;const t=document.createElement("div");t.className="gs-stepper";const i=document.createElement("div");i.className="gs-stepper-head",i.append(on("gs-stepper-label",n.label));const s=document.createElement("div");s.className="gs-stepper-row";const r=document.createElement("output");r.className="gs-stepper-val";const a=document.createElement("input");a.type="range",a.className="gs-slider",a.min=String(n.min),a.max=String(n.max),a.step=String(n.step),a.setAttribute("aria-label",`${n.label}（${n.min}〜${n.max}${n.unit}）`);let o=n.value;const l=x=>{o=e(x),p(),uv()},c=n.optional?ji("既定に戻す",`${n.label}を既定に戻す`,"gs-reset",()=>l(null)):null;c&&i.append(c);const u=((g=n.optional)==null?void 0:g.seed)??n.min,h=ji("−",`${n.label}を減らす`,"gs-step-btn",()=>l(o===null?u:Fm(o,-1,n))),d=ji("＋",`${n.label}を増やす`,"gs-step-btn",()=>l(o===null?u:Fm(o,1,n)));function p(){var x;r.innerHTML="",o===null?r.append(Object.assign(document.createElement("b"),{textContent:((x=n.optional)==null?void 0:x.text)??""})):r.append(Object.assign(document.createElement("b"),{textContent:String(+o.toFixed(2))}),on("gs-stepper-unit",`${n.unit}${n.suffix??""}`)),a.value=String(o??u),t.classList.toggle("is-default",o===null),h.disabled=o!==null&&o<=n.min,d.disabled=o!==null&&o>=n.max,c&&(c.disabled=o===null)}return a.addEventListener("input",()=>l(Y_(a.valueAsNumber,n))),s.append(h,r,d),t.append(i,s,a),p(),t}function Af(){const n=Ms;if(!n)return;const e=n.draft,t=n.id===null?-1:te.gambits.findIndex(c=>c.id===n.id),i=Nn.scrollTop;lv.textContent=t<0?"ルールを追加":`ルール${t+1}を編集`,Nn.innerHTML="";const s=()=>Af(),r=document.createElement("div");r.className="gs-preview",ys={title:on("gcard-title",""),sub:on("gcard-sub","")},r.append(ys.title,ys.sub),Nn.append(r),uv(),Nn.append(Ml("1","こんなとき（条件）",q0("条件",UC,e.cond,BC,c=>OC[c],c=>{TC(e,c),s()})));const a=gc[e.cond];a&&Nn.append(Ml("2","しきい値",Pu({...a,label:Xd[e.cond],value:jl(e),suffix:DC(e.cond)},c=>(c!==null&&RC(e,c),jl(e))))),Nn.append(Ml(a?"3":"2","こうする（行動）",q0("行動",FC,e.action,c=>Es[c],null,c=>{wC(e,c),s()})));const o=[];if(sf(e.action)){const c=document.createElement("div");c.className="gs-stepper";const u=document.createElement("div");u.className="gs-stepper-head",u.append(on("gs-stepper-label","向き"));const h=document.createElement("div");h.className="gs-seg",h.setAttribute("role","radiogroup"),h.setAttribute("aria-label","向き");for(const[d,p]of[["left","← 左へ"],["right","右へ →"]]){const g=(e.side??"right")===d,x=ji(p,`向き：${d==="left"?"左":"右"}`,`gs-seg-btn${g?" on":""}`,()=>{e.side=d,s()});x.setAttribute("role","radio"),x.setAttribute("aria-checked",String(g)),h.appendChild(x)}c.append(u,h),o.push(c)}const l=To[e.action];l&&o.push(Pu({...l,label:`${Es[e.action]}の${l.label}`,value:oo(e),optional:{text:"既定の動き",seed:PC(e.action)??l.min}},c=>(LC(e,c),oo(e)))),o.push(Pu({label:"再発動まで（クールダウン）",...IC,unit:"秒",value:ao(e)/1e3},c=>(c!==null&&CC(e,c),ao(e)/1e3))),Nn.append(Ml(a?"4":"3","細かい調整",...o)),Nn.scrollTop=i,Ol.innerHTML="",t>=0&&Ol.append(ji("削除","このルールを削除","gs-delete",()=>{const c=te.gambits.findIndex(u=>u.id===n.id);c>=0&&te.gambits.splice(c,1),te.gambitOff=te.gambitOff.filter(u=>u!==n.id),or(),$a()})),Ol.append(ji(t<0?"この内容で追加":"決定",t<0?"ルールを追加":"変更を決定","gs-commit",()=>{if(t<0)te.gambits.length<Kd(te.wins)&&te.gambits.push(e);else{const c=te.gambits.findIndex(u=>u.id===n.id);c>=0&&(te.gambits[c]=e)}or(),$a()}))}Ee("gambit-sheet-close").addEventListener("click",or);var ig;(ig=vs.querySelector(".gsheet-backdrop"))==null||ig.addEventListener("click",or);document.addEventListener("keydown",n=>{n.key==="Escape"&&vs.classList.contains("open")&&or()});Ee("btn-gambit-add").addEventListener("click",U3);or();Ef();function sd(){const n=_c(te.rangeBand,te.config.weapon),e=n.min!==te.rangeBand.min||n.max!==te.rangeBand.max;Ee("range-band-note").textContent=e?`${Ge[te.config.weapon].label}では ${n.min.toFixed(1)}〜${n.max.toFixed(1)}m`:""}function F3(){const n={},e=(r,a)=>N3({min:Ks.min,max:Ks.max,step:Ks.step,value:te.rangeBand[r],unit:"m",label:`基本間合いの${a}`,className:"range-band-num",prefix:a},o=>{Number.isNaN(o)||(te.rangeBand=U_({...te.rangeBand,[r]:o},te.config.weapon,r)),Co();const l=r==="min"?"max":"min",c=n[l];return c&&(c.value=String(+te.rangeBand[l].toFixed(2)),c.classList.remove("out")),sd(),te.rangeBand[r]}),t=e("min","下限"),i=e("max","上限");n.min=t.querySelector("input")??void 0,n.max=i.querySelector("input")??void 0;const s=Object.assign(document.createElement("span"),{className:"range-band-sep",textContent:"〜"});Ee("range-band-inputs").append(t,s,i),sd()}F3();const hv=Ee("btn-mute"),dv=()=>{hv.textContent=_x()?"🔇":"🔊"};dv();hv.addEventListener("click",()=>{gx(),XL(!_x()),dv(),yx()});function fv(){nv(),rt=0,rd=-1/0;const{spec:n}=dC(Math.random()),e=Nd({name:n.name,personality:n.personality,weapon:n.weapon,hairStyle:n.hairStyle,hairColor:n.hairColor,outfitColor:n.outfitColor,ear:n.ear,back:n.back,...C3(n.name)});Wa=0;const t=new I(-55,0,Fa.z),i=new I(Fa.x,0,-0),s=$0(te.config,!0,t,Math.atan2(i.x-t.x,i.z-t.z)),r=$0(e,!1,i,Math.atan2(t.x-i.x,t.z-i.z));return Fe=[s,r],xt={version:1,playerName:s.cfg.name,rivalName:r.cfg.name,rivalPersonality:r.cfg.personality,playerPersonality:s.cfg.personality,result:"lose",durationMs:0,decisions:[],hits:[]},Ki=!0,s.nextActAt=qh,r.nextActAt=qh,lt=!0,{me:s,rival:r}}Ee("btn-battle").addEventListener("click",()=>{gx(),Pc(!0);const{me:n,rival:e}=fv(),t=ka();av(),Xa.innerHTML="";for(const[i,s]of[["vs-name me",n.cfg.name],["vs-sep","― 対峙 ―"],["vs-name foe",e.cfg.name]]){const r=document.createElement(i==="vs-sep"?"em":"span");i!=="vs-sep"&&(r.className=i),r.textContent=s,Xa.appendChild(r)}Xa.classList.add("show"),tn.copy(xv(0)),kn.set(0,1.05,0),En=j_(ot),Fx(),Dr="",Ur=null,Ee("battle-log").innerHTML="",Ee("battle-result").textContent="",Ee("battle-meta").textContent=`あなたのランク: ${t.rank.name}（通算 ${te.wins} 勝 / 現在 ${te.streak} 連勝）`,Ee("rival-info").textContent=`ライバル: ${e.cfg.name}（性格: ${di[e.cfg.personality].label} / 武器: ${Ge[e.cfg.weapon].label}）｜${te.config.name}：戦闘開始`,Ee("btn-battle").disabled=!0,Ee("btn-battle").textContent="バトル中…",bf(),Ic(),NP(n.gambits,n.gambitNo),ht("戦闘開始。自律戦闘モード。行動選択の根拠を記録。")});function pv(n,e,t=tf){e<n.manFlipAt||(n.manFlipAt>0&&(n.strafeDir=n.strafeDir*-1),n.manFlipAt=e+t(Math.random()))}function O3(n,e,t){var r;const i=((r=n.engage)==null?void 0:r.kind)==="shoot"?n.engage.range:null,s=Ji(n,e);Di(n,e)<=Ro(n.cfg.weapon,n.rangeBand,i)?n.manEngaged=!0:s>W_&&(n.manEngaged=!1),s>Fd?n.manBaseAlt=null:n.manBaseAlt===null&&(n.manBaseAlt=YR(n.altitude,e.altitude)),n.manBaseAlt!==null&&t>=n.manAltAt&&(n.manAltOffset=ZR(Math.random()),n.manAltAt=t+JR(Math.random())),n.evadeWin&&t>=n.evadeWin.untilMs&&(n.evadeWin=null)}function B3(n,e,t,i){n.duelFlanking||pv(n,i);const s=Ii(n),r=ms(n.altitude),a=Math.max(Math.hypot(n.vx,n.vz),Ih*V_*s*r)*ef,o=-t.z*n.strafeDir,l=t.x*n.strafeDir;Im(n.pos.x,n.pos.z,o,l,a,n.altitude,_s)&&!Im(n.pos.x,n.pos.z,-o,-l,a,n.altitude,_s)&&(n.strafeDir=n.strafeDir*-1);const c=Ge[n.cfg.weapon].kind==="melee",u=zR({dirX:t.x,dirZ:t.z,side:n.strafeDir,distW:Ji(n,e),holdDist:n.manHold,moveMul:s,boostMul:r,melee:c});if(c&&n.pendingAttack){const h=u.x*t.x+u.z*t.z;n.vel.set(t.x*h,0,t.z*h)}else n.vel.set(u.x,0,u.z)}function mv(n,e){const t=Gt.clamp(n.altitude/1.5,0,1);return n.pos.y+Math.sin(e*SP+(n.isPlayer?0:1.9))*yP*t}function K0(n,e,t,i){var H,X,z,ne,$,V,j,ve,ze,Y,me,be,Ne,ge,We,Nt,Oe;const s=Math.max(1,Math.ceil(i/.025)),r=i/s,a=n.vx,o=n.vz;lt&&!ts(n,t)&&O3(n,e,t);for(let Xe=0;Xe<s;Xe++){if(ts(n,t)){n.thrust=0;const ke=n.overheated&&!n.brokenUp&&t>=n.tumbleUntil,ie=ke?UT(n.altitude,n.vy,r):iw(n.altitude,n.vy,r);n.altitude=ie.alt,n.vy=ie.vy,n.pos.y=n.altitude,ie.landedVy!==null&&(ke&&!n.destroyed&&(he==null||he.landing(Ir(ie.landedVy)),(X=(H=n.doll).notifyLanding)==null||X.call(H,-ie.landedVy,Ir(ie.landedVy))),V0(n,ie.landedVy,t),J0(n,ie.landedVy,!0)),Y0(n,t,r),n.altitude<=0&&([n.vx,n.vz]=x_(n.vx,n.vz,0,0,Rl(0),r)),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,sc(n),vo(n.pos),n.brokenUp||Q0(n,e,r);continue}const je=vT(Il(n,t));je&&(n.dashUntil=Math.min(n.dashUntil,t),n.rushUntil=0);const De=nf(n.evadeWin,t),At=xs(n,e),zt=!!n.engage&&n.engage.kind!=="shoot"&&t<n.engage.until,sn=lt&&!Ki&&!n.destroyed&&De===0&&(n.manEngaged||n.duelFlanking)&&!zt&&!n.duelCover&&t>=n.rushUntil&&t>=n.dashUntil&&!n.guarding;if(lt&&n.duelCover)l3(n,e,t);else if(De!==0)n.vel.set(-At.z*De,0,At.x*De).multiplyScalar($_(Ii(n),ms(n.altitude)));else if(sn)B3(n,e,At,t);else{const ke=Math.exp(-(t<n.dashUntil?wR:TR)*r);n.vel.multiplyScalar(ke)}De===0&&n.engage&&n.engage.kind!=="shoot"&&(t>=n.engage.until?n.engage=null:u3(n,e,t,r));const Tt=Ji(n,e),Dn=t<n.jumpUntil,Ft=!lt||n.destroyed||je||n.overheated||n.heatCooling?0:n.duelCover?n.duelCover.holdAltitude:n.manBaseAlt!==null?jR(Tt,e.altitude,Dn,n.manBaseAlt,n.manAltOffset,Ge[n.cfg.weapon].kind==="melee"):p_(Tt,e.altitude,Dn);if(De===0&&t<n.rushUntil){const ke=((z=n.engage)==null?void 0:z.kind)==="shoot"?n.engage.range:null,ie=((ne=wo(e.cfg.weapon,e.fireBand))==null?void 0:ne.max)??null,dt=X_(Tt,Ro(n.cfg.weapon,n.rangeBand,ke),ie);dt>0?(n.rushTiltIn||(n.rushTiltIn=!0,n.manFlipAt=t+VR(Math.random())),pv(n,t,WR)):n.rushTiltIn=!1;const Le=Eh()*Ii(n),Be=Math.cos(dt),C=Math.sin(dt)*n.strafeDir;n.vel.set((At.x*Be-At.z*C)*Le,0,(At.z*Be+At.x*C)*Le)}if(De===0&&(t<n.rushUntil||sn)){const ke=ms(n.altitude),ie=Math.max(Math.hypot(n.vx,n.vz),Math.hypot(n.vel.x,n.vel.z)*ke)*ef,dt=n.altitude>0?cn.filter(Be=>Be.h>n.altitude):cn,Le=XR(n.pos,{x:n.vel.x,z:n.vel.z},dt,ie,_s);n.vel.x=Le.vx,n.vel.z=Le.vz}if(De===0&&t<n.dashUntil){const ke=xs(n,e),ie=n.vel.dot(ke),dt=n.vx*ke.x+n.vz*ke.z,Le=-(e.vx*ke.x+e.vz*ke.z),Be=Math.min(Rl(n.altitude),Rl(Ft));ie>0&&Ji(n,e)-kT(dt,Le,Be)<=n.dashStop&&(n.vel.addScaledVector(ke,-ie),n.rushUntil=0)}if(De===0&&t<n.retreatUntil){const ke=xs(e,n),ie=n.vel.dot(ke),dt=pf*Ii(n);Ji(n,e)>=n.retreatTo?(ie>0&&n.vel.addScaledVector(ke,-ie),n.retreatUntil=0):ie<dt&&n.vel.addScaledVector(ke,dt-ie)}const xn=n.altitude,Ln=n.vy,vn=bT(t,qh);n.thrust=Math.min(vn,__(n.altitude,n.vy,Ft));const F=n.vy+(n.thrust-Eo)*r;[n.altitude,n.vy]=ET(n.altitude,n.vy,Ft,r,vn),n.pos.y=n.altitude,xn>0&&n.altitude<=0&&(n.destroyed||he==null||he.landing(Ir(F)),V0(n,F,t),FT(xn,Ln,n.altitude)&&Jx(n,F),J0(n,F,!1),(V=($=n.doll).notifyLanding)==null||V.call($,-F,Ir(F))),Y0(n,t,r);const Mn=ms(n.altitude),Ct=v_(n.altitude)*xT(Il(n,t).tier);if([n.vx,n.vz]=BT(n.vx,n.vz,n.vel.x*Mn,n.vel.z*Mn,Ct,r),n.pos.x+=n.vx*r,n.pos.z+=n.vz*r,sc(n),n.jumpAttackPending&&lt){const ke=Ge[n.cfg.weapon];ro(n.altitude)&&(ke.kind==="ranged"||go(n,e,ke.range+46+Wh))?(n.jumpAttackPending=!1,nd(n,e,t,'<span class="reason">― 空中からの攻撃</span>',!0)):t>=n.jumpUntil&&(n.jumpAttackPending=!1,ke.kind==="ranged"||go(n,e,ke.range+70+Wh)?nd(n,e,t,'<span class="reason">― 上昇の終わり際のジャンプ攻撃</span>',ro(n.altitude)):ht(`${n.cfg.name} のジャンプ攻撃は届かなかった`))}vo(n.pos),Q0(n,e,r)}if(n.brokenUp){n.flameRig.visible=!1,n.boostGlow.visible=!1,n.guardMesh&&(n.guardMesh.visible=!1);for(const Xe of n.lampOrbs)Xe.visible=!1;return}const l=t<n.tumbleUntil,c=mv(n,t);n.doll.group.position.set(n.pos.x,c,n.pos.z);let h=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-n.facing;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;n.guarding||(n.facing+=h*Math.min(1,i*10));const d=new I(Math.cos(n.facing),0,-Math.sin(n.facing)),p=new I(Math.sin(n.facing),0,Math.cos(n.facing)),g=i>0?(n.vx-a)/i:0,x=i>0?(n.vz-o)/i:0,f=Gt.clamp((g*p.x+x*p.z)*.006+(n.vx*p.x+n.vz*p.z)*.008-n.vy*.02,-_l,_l),m=Gt.clamp(-((g*d.x+x*d.z)*.006+(n.vx*d.x+n.vz*d.z)*.008),-_l,_l),_=n.doll.isFallen?1:Math.min(1,i*xP);n.tiltPitch+=((n.doll.isFallen?0:f)-n.tiltPitch)*_,n.tiltRoll+=((n.doll.isFallen?0:m)-n.tiltRoll)*_,l?n.tumbleSpin+=i*z3:n.tumbleSpin!==0&&(n.tumbleSpin=Math.atan2(Math.sin(n.tumbleSpin),Math.cos(n.tumbleSpin)),n.tumbleSpin*=1-Math.min(1,i*8),Math.abs(n.tumbleSpin)<.01&&(n.tumbleSpin=0)),n.doll.group.rotation.set(n.tiltPitch+n.tumbleSpin,n.facing,n.tiltRoll+n.tumbleSpin*.6,"YXZ"),n.doll.setBank(n.tiltRoll*C0),n.doll.setLean(n.tiltPitch*C0);const E=!n.doll.isFallen&&!l&&!n.overheated&&ms(n.altitude)>1,M=(n.thrust/so)**2,R=E?Math.min(1,Math.hypot(n.vx,n.vz)*.02+Math.hypot(g,x)/g_):0,A=n.doll.isFallen||n.overheated?0:1.5*Math.max(M,R);for(const Xe of n.flameMaterials)J3(n.isPlayer,n.heat,Xe.color);if($3(n,c,t),n.flameLen+=(A-n.flameLen)*Math.min(1,i*12),n.flameRig.visible=n.flameLen>.03,n.flameRig.visible){n.flameRig.position.copy(n.doll.group.position),n.flameRig.rotation.copy(n.doll.group.rotation);const Xe=n.flameLen*(.9+Math.sin(t*.06+(n.isPlayer?0:2))*.1);if(n.flameIsFlipbook){const je=Math.floor(t/22+(n.isPlayer?0:17));n.flameMaterials.forEach((De,At)=>{De.map&&Lc(De.map,(je+At*32)%Qh)});for(const De of n.flameRig.children)De.scale.set(.5+n.flameLen*.2,Xe*1.15,1)}else for(const je of n.flameRig.children)je.scale.set(.8+n.flameLen*.3,Xe,.8+n.flameLen*.3)}n.doll.setThruster(!n.doll.isFallen&&!l&&!n.overheated&&(t<n.dashUntil||n.altitude>.05));const v=n.boostGlow.material,S=E?Gt.clamp(.1+Math.hypot(n.vel.x,n.vel.z)*.008,.1,.22):0;v.opacity+=(S-v.opacity)*Math.min(1,i*6),n.boostGlow.visible=v.opacity>.01,n.boostGlow.scale.setScalar(1+v.opacity*1.2),n.boostGlow.position.set(n.pos.x,c+1.2,n.pos.z);const y=Math.hypot(n.vel.x,n.vel.z);n.doll.setLocomotion(n.doll.isFallen?"idle":t<n.dashUntil?"dash":y>.7?"move":"idle");const b=!n.destroyed&&!n.doll.isFallen&&!l,L=Ge[n.cfg.weapon].kind,D=b&&(n.pendingAttack!==null||L==="ranged"&&t<n.lampBusyUntil),B=((j=n.pendingAttack)==null?void 0:j.target)??e;(ze=(ve=n.doll).setAim)==null||ze.call(ve,D?MP.set(B.pos.x,B.altitude+Pt,B.pos.z):null,L==="melee"),(me=(Y=n.doll).setEvade)==null||me.call(Y,n.vx,n.vz,b&&t<n.dashUntil),(Ne=(be=n.doll).setFlight)==null||Ne.call(be,b&&E?Gt.clamp(Math.hypot(n.vx,n.vz)/vP,.3,1):0),(We=(ge=n.doll).setAccel)==null||We.call(ge,b?g:0,b?x:0);const P=Il(n,t);if((Oe=(Nt=n.doll).setLandingImpact)==null||Oe.call(Nt,b?P.tier:0,b?P.remaining:0),b&&A3(n,t),n.doll.update(t),n.guardField){const{mesh:Xe,time:je}=n.guardField;Xe.visible=n.guarding,n.guarding&&(Xe.position.set(n.pos.x,c+tv,n.pos.z),je.value=t*.001)}n.teamRing.position.set(n.pos.x,.02,n.pos.z),n.contactShadow&&(n.contactShadow.position.set(n.pos.x,.012,n.pos.z),n.contactShadow.material.uniforms.opacity.value=.76/(1+n.altitude*.48),n.contactShadow.visible=!n.brokenUp);for(const[Xe,je]of n.lampOrbs.entries()){if(je.visible=!n.destroyed&&Xe<n.lamp.lamps,!je.visible)continue;const De=t*qP*(n.isPlayer?1:-1)+Xe*Math.PI*2/vc;je.position.set(n.pos.x+Math.cos(De)*F0,c+Hx,n.pos.z+Math.sin(De)*F0)}}function vo(n){const e=Math.hypot(n.x,n.z);e>wn&&(n.x*=wn/e,n.z*=wn/e)}function sc(n){const e=n.altitude>0?cn.filter(u=>u.h>n.altitude):cn,{x:t,z:i}=h_(n.pos.x,n.pos.z,_s,e),s=t-n.pos.x,r=i-n.pos.z,a=Math.hypot(s,r);if(a<1e-9)return;n.pos.x=t,n.pos.z=i;const o=(n.vel.x*s+n.vel.z*r)/a;o<0&&(n.vel.x-=s/a*o,n.vel.z-=r/a*o);const l=tw(n.vx,n.vz,s,r);if(l){if(n.vx=l.vx,n.vz=l.vz,lt&&!n.brokenUp&&!n.destroyed){const u=new I(n.pos.x-s/a*_s,n.altitude+1.2,n.pos.z-r/a*_s);St(u,16769696,12,4,450,8),l.destroys?(ht(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)} → <span class="dmg">撃破</span>`,"impact"),_o(n,"tower-crash")):(ht(`🗼 ${n.cfg.name} が塔に激突！ 速度 ${Math.round(l.speed)}`,"impact"),Tf(n),gv(n))}return}const c=(n.vx*s+n.vz*r)/a;c<0&&(n.vx-=s/a*c,n.vz-=r/a*c)}let rd=-1/0;const z3=11;function Tf(n){n.doll.setFlash(!0),window.setTimeout(()=>n.doll.setFlash(!1),170),of(!1),jn=Math.max(jn,.14),Io=ot}function gv(n){n.tumbleUntil=rt+qT,n.nextActAt=Math.max(n.nextActAt,n.tumbleUntil),Ls(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),he==null||he.tumble(Et(n)),ht(`🌀 ${n.cfg.name} は制御を失った！`,"impact")}function Y0(n,e,t){n.heat=PT(n.heat,LT(n.altitude,n.thrust),t);const i=n.overheated,s=NT(i,n.heat);s&&!i?lt&&!n.destroyed&&!n.brokenUp&&k3(n,e):!s&&i&&H3(n),n.heatCooling=DT(n.heat,n.heatCooling)}function k3(n,e){if(n.overheated=!0,Ls(n),n.jumpAttackPending=!1,n.jumpUntil=0,n.dashUntil=0,n.retreatUntil=0,n.rushUntil=0,n.burst=null,n.engage=null,n.duelCover=null,n.duelFlanking=!1,n.guarding=!1,n.evading=!1,n.evadeWin=null,n.vel.set(0,0,0),n.heatFxAt=e,he==null||he.overheat(Et(n)),ht(`🔥 ${n.cfg.name}：過熱。推力停止`,"impact"),G3(n),!he){const t=new I(n.pos.x,n.altitude+1.2,n.pos.z);St(t,16738874,8,2.2,380,4,!1,qn),St(t,7040629,6,1,900,-.8,!0,qn)}}function H3(n){n.overheated=!1,lt&&!n.destroyed&&ht(`${n.cfg.name}：冷却完了。飛行可能`)}function G3(n){if(mt||ot<Ts)return;const e=document.createElement("div");e.className=`react-callout heat ${n.isPlayer?"me":"foe"}`;const t=document.createElement("div");t.className="rc-trigger",t.textContent=`🔥 ${n.cfg.name}：過熱`;const i=document.createElement("div");i.className="rc-answer",i.textContent=n.isPlayer?"→ 飛行熱過多。冷却完了まで飛行不能":"→ 敵機推力停止。攻撃機会を検出",e.append(t,i),xf(e)}const V3=90,W3=170,X3=8;function $3(n,e,t){if(he||n.destroyed||n.brokenUp||t<n.heatFxAt)return;const i=-Math.sin(n.facing)*.35,s=-Math.cos(n.facing)*.35;if(n.overheated){n.heatFxAt=t+V3;const r=new I(n.pos.x+i,e+1.25,n.pos.z+s);Cs(ed,r,1100,.5,1.6,3816770,void 0,{blending:Zs,opacity:.55,riseSpeed:.8})||St(r,6119528,2,.6,950,-1.1,!0,qn)}else if(n.altitude<=0&&n.thrust===0&&n.heat>X3){n.heatFxAt=t+W3;const r=new I(n.pos.x+i*.5,e+1.6,n.pos.z+s*.5);Cs(ed,r,900,.35,.9,14674160,void 0,{blending:Zs,opacity:.35,riseSpeed:.6})||St(r,15002610,1,.3,650,-.9,!0,qn)}}const q3=new ye(3531007),K3=new ye(16751164),Y3=new ye(16747039),Z3=new ye(16720916);function J3(n,e,t){const i=Gt.clamp((e-40)/(Oa-40),0,1),s=Gt.clamp((e-Oa)/(Ao-Oa),0,1);t.copy(n?q3:K3).lerp(Y3,i).lerp(Z3,s)}function j3(n){const e=Gt.clamp(n/Ao,0,1);return`hsl(${Math.round(205*(1-e))}, 90%, ${Math.round(58-6*e)}%)`}const Q3=80;let Z0=0;function eN(){if(!(mt||!Fe||ot<Z0)){Z0=ot+Q3;for(const n of Fe){const e=document.querySelector(`#battle-hp .heat[data-side="${Et(n)}"]`);e&&_v(e,n)}}}function _v(n,e){const t=n.querySelector("i"),i=n.querySelector(".heat-val");t&&(t.style.width=`${Math.round(e.heat/Ao*100)}%`,t.style.background=j3(e.heat));const s=e.overheated?"OH":`${Math.round(e.heat)}`;i&&i.textContent!==s&&(i.textContent=s),n.classList.toggle("oh",e.overheated),n.classList.toggle("hot",!e.overheated&&e.heat>=Oa),n.setAttribute("aria-label",e.overheated?`熱 オーバーヒート(${Bd}以下で回復)`:`熱 ${Math.round(e.heat)}`)}function J0(n,e,t){if(n.brokenUp)return;const i=n.pos.clone();i.y=.12,t&&e<m_&&Jx(n,e);const s=nw(e);!s||!lt||n.destroyed||(St(i,15261394,12,2.6,600,-.6,!0),St(i,16757575,8,3,380,8),s==="destroyed"?(ht(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)} → <span class="dmg">撃破</span>`,"impact"),_o(n,"ground-crash")):(ht(`🪨 ${n.cfg.name} が地面に激突！ 落下速度 ${Math.round(-e)}`,"impact"),Tf(n)))}const rc=n=>({x:n.pos.x,y:n.altitude,z:n.pos.z});function tN(n,e,t,i){if(!lt||Ki||n.brokenUp||e.brokenUp)return;const s=rc(n),r=rc(e),{dist:a,t:o,closing:l}=kd(t,s,i,r),c={x:n.vx,y:n.vy,z:n.vz},u={x:e.vx,y:e.vy,z:e.vz},h=Math.hypot(c.x-u.x,c.y-u.y,c.z-u.z);if(!jT(a,h,l,rt,rd))return;rd=rt;const d=Hd(t,s,i,r,zd)??o,p=(_,E)=>({x:_.x+(E.x-_.x)*d,y:_.y+(E.y-_.y)*d,z:_.z+(E.z-_.z)*d}),g=p(t,s),x=p(i,r),f=ew(g,c,x,u);for(const[_,E,M]of[[n,f.pa,f.va],[e,f.pb,f.vb]])_.pos.x=E.x,_.pos.z=E.z,_.altitude=Math.max(0,E.y),_.pos.y=_.altitude,_.vx=M.x,_.vy=M.y,_.vz=M.z,vo(_.pos);const m=new I((g.x+x.x)/2,(g.y+x.y)/2+1.2,(g.z+x.z)/2);if(St(m,16769696,18,5,520,8),St(m,6285567,10,3.5,420,6),QT(h))ht(`💥 高速衝突！ 相対速度 ${Math.round(h)} → <span class="dmg">両機撃破</span>`,"impact"),_o(n,"mutual-crash"),_o(e,"mutual-crash");else{ht(`💥 衝突！ 相対速度 ${Math.round(h)} → 両機とも制御を失った`,"impact");for(const _ of[n,e])Tf(_),gv(_)}}function j0(n){if(!lt||!Fe)return;const e=sw(Fe[0].destroyed,Fe[1].destroyed);e&&(Nx=n,R3(e))}function Q0(n,e,t){let i=n.pos.x-e.pos.x,s=n.pos.z-e.pos.z,r=Math.hypot(i,s);if(r>=Ha)return;r<1e-4?(i=Math.cos(n.facing),s=-Math.sin(n.facing),r=0):(i/=r,s/=r);const a=Math.min((Ha-r)/2,pP*t);if(n.pos.x+=i*a,n.pos.z+=s*a,e.pos.x-=i*a,e.pos.z-=s*a,n.pos.y<=.3&&e.pos.y<=.3){const o=n.vel.x*i+n.vel.z*s;o<0&&(n.vel.x-=i*o,n.vel.z-=s*o);const l=e.vel.x*i+e.vel.z*s;l>0&&(e.vel.x-=i*l,e.vel.z-=s*l);const c=n.vx*i+n.vz*s;c<0&&(n.vx-=i*c,n.vz-=s*c);const u=e.vx*i+e.vz*s;u>0&&(e.vx-=i*u,e.vz-=s*u);const h=Math.max(0,(Ha-(r+a*2))/2);n.pos.x+=i*h,n.pos.z+=s*h,e.pos.x-=i*h,e.pos.z-=s*h}vo(n.pos),vo(e.pos),sc(n),sc(e)}function xv(n){const e=n*n*(3-2*n),t=-.55+e*1.25,i=80-e*11,s=18+e*17;return new I(Math.sin(t)*i,s,Math.cos(t)*i)}function Ws(n){const e=[];for(const t of[.3,1.3,2.35]){const i=n.pos.clone();i.y+=t,e.push(i)}if(n.doll.isFallen){const t=new I(-Math.sin(n.facing),0,-Math.cos(n.facing));for(const i of[.8,1.5,2]){const s=n.pos.clone().addScaledVector(t,i);s.y+=.35,e.push(s)}}return e}function vv(n,e){xl+=(n-xl)*(1-Math.exp(-4*e)),Math.abs(It.fov-xl)>.01&&(It.fov=xl,It.updateProjectionMatrix())}function nN(n){if(!Fe)return;const[e,t]=Fe,i=ot,s=_i,r=It.aspect;let a=null,o=1/0;for(const y of Rs){if(y.owner!==t||y.target!==e||!y.state.locked)continue;const b=Math.hypot(y.state.pos.x-e.pos.x,y.state.pos.y-e.altitude-Pt,y.state.pos.z-e.pos.z);b<o&&(o=b,a=y)}En=$C(En,i,a!==null);const l=En.shot==="foeCut"?t:e;La=i2(La,l.pendingAttack!==null,n);const c=Di(e,t);Nl+=(c-Nl)*(1-Math.exp(-1.5*n));const u=wi(e.pos),h=wi(t.pos),d=ZC(c,n),p=Ba(u,h),g=Ba(h,u);en.meYaw=km(en.meYaw,p.yaw,d),en.mePitch+=(p.pitch-en.mePitch)*d,en.foeYaw=km(en.foeYaw,g.yaw,d),en.foePitch+=(g.pitch-en.foePitch)*d;let x=En.shot,f,m=s.fovBase,_=[...Ws(e),...Ws(t)],E=[u,h];const M=Gr,R=Vr;if(En.shot==="killcam"&&M&&R)if(M.destroyed&&R.destroyed){x="killcam-draw";const y={x:(e.pos.x+t.pos.x)/2,y:(e.pos.y+t.pos.y)/2,z:(e.pos.z+t.pos.z)/2},b=Gt.clamp(6+c*.9,7,120);f=Hm(y,Yh+(i-En.since)/5200,b,2+c*.15),_=[u,h],E=void 0}else{const y=wi(M.pos),b=wi(R.pos),L=qC(En,i,R.brokenUp);if(x=`killcam-${L}`,L==="follow"){const D=Ba(y,b);E=[y,b],f=ul(M.pos,R.pos,D.yaw,D.pitch,Cl(VC,r),E),_=[...Ws(M),...R.brokenUp?[b]:Ws(R)]}else f=Hm(M.pos,Yh+(i-En.since)/5200,4.7,-.45),_=Ws(M),E=void 0}else if(En.shot==="missileCut"&&a)Dr!==x?ba.set(a.state.pos.x,a.state.pos.y,a.state.pos.z):ba.lerp(new I(a.state.pos.x,a.state.pos.y,a.state.pos.z),1-Math.exp(-10*n)),E=[{x:ba.x,y:ba.y,z:ba.z},u],f=ul(t.pos,e.pos,en.foeYaw,en.foePitch,Cl(xu,r),E),_=[E[0],...Ws(e)];else if(En.shot==="foeCut"||En.shot==="missileCut"){x="foeCut",E=[h,u];const y=Cl({...xu,back:xu.back*(1-s.dollyAmount*La)},r);f=ul(t.pos,e.pos,en.foeYaw,en.foePitch,y,E)}else{x="base";const y=YC(KC(Nl),Math.max(La,WC(En,i)),r);m=y.fov,f=ul(e.pos,t.pos,en.meYaw,en.mePitch,y.params,E)}const A=n2(f,_,m,r,E);Ca+=(A-Ca)*(1-Math.exp(-(A>Ca?10:1.2)*n));const v=tx(f,Ca,E);if(x!==Dr){const y={pos:{x:tn.x,y:tn.y,z:tn.z},look:{x:kn.x,y:kn.y,z:kn.z}};Ur=Dr&&!QC(y,v)?y:null,P0=i,N0=x.startsWith("killcam")?s.killcamBlendMs:s.blendMs,Dr=x}let S=v;if(Ur){const y=jC(i,P0,N0);y>=1?Ur=null:S=e2(Ur,v,y)}tn.set(S.pos.x,S.pos.y,S.pos.z),kn.set(S.look.x,S.look.y,S.look.z),vv(m,n),It.position.copy(tn),It.lookAt(kn),It.updateMatrixWorld()}function iN(n,e){const t=lo==="immersive"&&Fe!==null;t?nN(e):sN(n,e);let i=tn.distanceTo(kn);if(t&&Fe)for(const s of Fe)i=Math.max(i,tn.distanceTo(s.pos));if(Pl.near=8+i*.35,Pl.far=Pl.near+100,Va==null||Va.position.copy(tn),jn>0){const s=1-(ot-Io)/TP;if(s<=0)jn=0;else{const r=jn*s,a=new I().setFromMatrixColumn(It.matrixWorld,0),o=new I().setFromMatrixColumn(It.matrixWorld,1),l=a.multiplyScalar(Math.sin(ot*.09)*r).addScaledVector(o,Math.cos(ot*.13)*r*.7);It.position.copy(tn).add(l),It.lookAt(kn.clone().add(l))}}if(Fe)for(const{guardField:s}of Fe){if(!(s!=null&&s.mesh.visible))continue;const r=It.position.distanceTo(s.mesh.position);s.cameraFade.value=Gt.smoothstep(r,2.5,6)}}function sN(n,e){vv(_i.fovBase,e);let t,i,s=2.4;if(Fe){const[r,a]=Fe,o=r.pos.clone().add(a.pos).multiplyScalar(.5);Wa+=(o.y-Wa)*(1-Math.exp(-1.5*e)),o.y=Wa;const l=Di(r,a);if(gf&&Gr){const u=(Vr?Math.atan2(Gr.pos.x-Vr.pos.x,Gr.pos.z-Vr.pos.z):0)+.9+n/5200,h=Math.min(1,Math.max(0,(n-Nx)/6e3)),d=Gt.clamp(8+l*.9-h*.8,7,120);t=o.clone().add(new I(Math.sin(u)*d,3+l*.15,Math.cos(u)*d)),i=o.clone(),i.y+=.95}else if(Ki)t=xv(Math.min(1,n/_f)).add(o),i=o.clone(),i.y+=1.05,s=7;else{const c=Math.sin(n/11e3)*.75+Math.sin(n/4700)*.18+.65,u=Gt.clamp(18+l*.55,24,120),h=u*.88,d=u*.45;t=o.clone().add(new I(Math.sin(c)*h,d,Math.cos(c)*h)),t.y+=Math.sin(n/1900)*.06,i=o.clone(),i.y+=1.05}}else t=Ux.clone(),i=new I(0,1.1,0);if(tn.lerp(t,1-Math.exp(-s*e)),kn.lerp(i,1-Math.exp(-3.2*e)),It.position.copy(tn),It.lookAt(kn),Fe){It.updateMatrixWorld();for(let r=0;r<6;r++){let a=!1;for(const l of Fe){for(const c of Ws(l)){const u=c.clone().project(It);if(Math.abs(u.x)>.82||u.y>.82||u.y<-.88||u.z>1){a=!0;break}}if(a)break}if(!a)break;const o=tn.clone().sub(kn).normalize();tn.addScaledVector(o,1.6),tn.y+=.2,It.position.copy(tn),It.lookAt(kn),It.updateMatrixWorld()}}}function Bl(n){Ce.remove(n.mesh),Ce.remove(n.trail),n.mesh.material.dispose(),n.trail.material.dispose(),n.glow&&(Ce.remove(n.glow),n.glow.material.dispose()),n.head&&(Ce.remove(n.head),n.head.material.dispose())}function eg(n){if(n.resolved)return;n.resolved=!0;const e=n.target;if(!lt||e.destroyed)return;const t=s=>ht(`${n.owner.cfg.name} の${n.label} → ${s} ${n.reasonHtml}`),i=new I(e.pos.x,e.altitude+Pt,e.pos.z);if(n.guard&&n.nearest<=B_)St(i,10482175,4,1.2,300,3),YL(),t(`${e.cfg.name} はガードで受け流した`);else if(n.nearest<=mP){Mx();const s=Math.hypot(e.vx,e.vz)>3;t(s?`${e.cfg.name} は動いて射線を外した`:"わずかに逸れた")}else t("外れた")}function rN(n,e,t,i,s){const r=n.target,a=r.guardField;if(!a||n.guardImpactShown||!r.guarding||r.brokenUp)return;const o={x:r.pos.x,y:mv(r,rt)+tv,z:r.pos.z},l=e.x-o.x,c=e.y-o.y,u=e.z-o.z;if(l*l+c*c+u*u<Wr*Wr)return;const h=Hd(e,t,o,o,Wr);if(h===null||h>i)return;const d=new I(e.x+(t.x-e.x)*h,e.y+(t.y-e.y)*h,e.z+(t.z-e.z)*h);if(s&&hi(e.x,e.y,e.z,d.x,d.y,d.z,Tc))return;const p=new I(d.x-o.x,d.y-o.y,d.z-o.z).normalize();if(p.x*n.vel.x+p.y*n.vel.y+p.z*n.vel.z>=0||(n.guardImpactShown=!0,a.hits[a.nextHit].set(p.x,p.y,p.z,rt*.001),a.nextHit=(a.nextHit+1)%a.hits.length,!Qs))return;const g=a.sparks[a.nextSpark];a.nextSpark=(a.nextSpark+1)%a.sparks.length,g.tex.source!==Qs.source&&g.tex.copy(Qs),Lc(g.tex,0),g.born=rt,g.sprite.position.copy(d),g.sprite.scale.setScalar(g.from),g.sprite.material.opacity=g.opacity,rr.includes(g)||(Ce.add(g.sprite),rr.push(g))}function aN(n,e){var c,u,h;if(e<=0)return!0;const t=n.target,i={x:n.mesh.position.x,y:n.mesh.position.y,z:n.mesh.position.z},s={x:i.x+n.vel.x*e,y:i.y+n.vel.y*e,z:i.z+n.vel.z*e};n.traveled+=Math.hypot(n.vel.x,n.vel.y,n.vel.z)*e;let r=ar(t);const a=lt&&!t.destroyed,o=PR(n.guard&&!ts(t,rt),t.facing,n.vel);let l=wm(i,s,n.tgtPrev,r,a?o:-1,n.traveled);if(n.nearest=Math.min(n.nearest,kd(i,s,n.tgtPrev,r).dist),n.tgtPrev=r,(l==null?void 0:l.kind)==="hit"&&Gx(t,n.owner,i,n.vel,n.label)&&(r=ar(t),n.tgtPrev=r,n.resolved=!0,l=wm(i,s,r,r,o,n.traveled)),a&&t.guardField){const d=(l==null?void 0:l.kind)==="hit"?l.t:s.y<=0&&i.y>0?i.y/(i.y-s.y):1;rN(n,i,s,d,(l==null?void 0:l.kind)==="tower")}if((l==null?void 0:l.kind)==="hit"){Bl(n),n.resolved=!0;const d=yf(n.owner,t,p=>ht(`${n.owner.cfg.name} の${n.label} → ${p} ${n.reasonHtml}`),"projectile");return he==null||he.projectileEnd(Et(n.owner),n.simState,d,n.nearest),d&&n.simBurst!==void 0&&(he==null||he.burstKill(Et(n.owner),n.simBurst)),!1}if(l&&(he==null||he.projectileEnd(Et(n.owner),n.simState,!1,n.nearest)),(l==null?void 0:l.kind)==="tower"){const d=l.obstacle,p=Math.hypot(i.x-d.x,i.z-d.z)||1,g=new I(d.x+(i.x-d.x)/p*d.r,i.y,d.z+(i.z-d.z)/p*d.r);return Cs(Qs,g,340,.8,1.5,16764826),St(g,10482175,6,1.8,300,4),Bl(n),!n.resolved&&lt&&ht(`${n.owner.cfg.name} の${n.label}は障害物に阻まれた`),n.resolved=!0,!1}if(l){if(l.kind==="ground"){const d=new I(s.x,.05,s.z);Cs(Qs,d,300,.7,1.2,16764826),St(d,10482175,4,1.2,260,4)}return Bl(n),eg(n),!1}return!n.resolved&&(s.x-r.x)*n.vel.x+(s.y-r.y)*n.vel.y+(s.z-r.z)*n.vel.z>0&&eg(n),n.mesh.position.set(s.x,s.y,s.z),n.trail.position.copy(n.mesh.position),n.trail.lookAt(s.x+n.vel.x,s.y+n.vel.y,s.z+n.vel.z),(c=n.glow)==null||c.position.copy(n.trail.position),(u=n.glow)==null||u.quaternion.copy(n.trail.quaternion),(h=n.head)==null||h.position.copy(n.mesh.position),!0}function oN(n,e){n3(n,e),ws=ws.filter(t=>aN(t,e)),uo=uo.filter(t=>t.until<=n?(Ce.remove(t.mesh),!1):(t.mesh.material.opacity=Math.max(0,(t.until-n)/t.fadeMs)*.95,t.mesh.rotation.z-=e*7,!0)),ho=ho.filter(t=>t.until<=n?(Ce.remove(t.mesh),!1):(t.mesh.material.opacity=Math.max(0,(t.until-n)/t.fadeMs)*.32,!0)),fo=fo.filter(t=>{if(t.until<=n)return Ce.remove(t.mesh),t.mesh.material.dispose(),!1;const i=1-Math.max(0,(t.until-n)/t.fadeMs);return t.mesh.scale.setScalar(t.size*(1+i*2.6)),t.mesh.material.opacity=.7*(1-i),!0}),ea=ea.filter(t=>{const i=n-t.born;return i>=t.life?(Ce.remove(t.mesh),t.mesh.material.dispose(),!1):(t.vel.y-=t.gravity*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.position.y<.04&&(t.mesh.position.y=.04),t.mesh.material.opacity=.95*(1-i/t.life),t.mesh.scale.setScalar(.6+.8*(i/t.life)),!0)})}function lN(){const n=rt,e=(t,i)=>({inFlight:i,targetAlive:!t.destroyed,targetLamps:t.lamp.lamps,targetAttacking:Sf(t,n)});return[...ws.map(t=>e(t.target,!t.resolved)),...Rs.map(t=>e(t.target,t.state.locked))]}const tr=new Map;function cN(n,e,t){if(mt||ot<Ts)return;for(const o of tr.values())o.el.remove();tr.clear(),Ts=ot+Ru;const i=document.createElement("div");i.className=`gambit-card ${n.isPlayer?"me":"foe"}`;const s=document.createElement("div");s.className="gc-who",s.textContent=`⚙ ${n.isPlayer?"":"相手 "}${n.cfg.name}`;const r=document.createElement("div");r.className="gc-text",r.textContent=QI(e,t),i.append(s,r),i.style.visibility="hidden",i.style.animationDuration=`${Ru}ms`,Qr.appendChild(i),tr.set(n,{el:i,until:ot+Ru});const a=JI({realNow:ot,slowing:Ga.active||ot<Rc,stoppedUntil:Math.max(wc,tc),lastStopAt:$h});a!==null&&($h=ot,tc=a)}const tg=new I;function uN(){if(tr.size===0)return;const n=Qr.clientWidth,e=Qr.clientHeight;for(const[t,i]of tr){if(ot>=i.until||!i.el.isConnected){i.el.remove(),tr.delete(t);continue}tg.set(t.pos.x,t.altitude+Pt+1.6,t.pos.z).project(It);const s=eP(tg,n,e,{x:i.el.offsetWidth/2+6,y:i.el.offsetHeight+6});i.el.style.visibility=s.visible?"visible":"hidden",i.el.style.left=`${Math.round(s.x)}px`,i.el.style.top=`${Math.round(s.y)}px`}}const hN=new Cn(1,1,1).translate(0,0,.5),dN=new ln(1,12,10),Mo=new Map,Gs=new I;function fN(n){let e=Mo.get(n);if(!e){const t=()=>new pt({color:n.isPlayer?3531007:16751164,transparent:!0,opacity:0,blending:gn,depthWrite:!1});e={line:new Se(hN,t()),tip:new Se(dN,t())},Ce.add(e.line,e.tip),Mo.set(n,e)}return e}function pN(n){if(!(mt||!Fe))for(const e of Fe){const t=e.pendingAttack;let i=null;if(t&&lt&&!e.destroyed){e.doll.weaponTip.parent?e.doll.weaponTip.getWorldPosition(Gs):Gs.set(e.pos.x,e.altitude+Pt,e.pos.z);const o=t.target;i=iP(e.cfg.weapon,Gs,ar(o),t.lockVel,{x:o.vx,y:o.vy,z:o.vz})}if(!t||!i){const o=Mo.get(e);o&&(o.line.visible=!1,o.tip.visible=!1);continue}const s=fN(e),r=nP(tP(n,t.start,e.windupUntil)),a=Math.hypot(i.x-Gs.x,i.y-Gs.y,i.z-Gs.z);s.line.position.copy(Gs),s.line.lookAt(i.x,i.y,i.z),s.line.scale.set(r.width,r.width,Math.max(.01,a)),s.line.material.opacity=r.opacity,s.tip.position.set(i.x,i.y,i.z),s.tip.scale.setScalar(r.width*2.5),s.tip.material.opacity=r.opacity,s.line.visible=!0,s.tip.visible=!0}}function mN(){Ga=Ax(),$h=-1/0,tc=0,tr.clear();for(const n of Mo.values())Ce.remove(n.line,n.tip),n.line.material.dispose(),n.tip.material.dispose();Mo.clear()}let Nu=0;function Mv(n){requestAnimationFrame(Mv);const e=Math.min(.1,Nu>0?(n-Nu)/1e3:.016);if(Nu=n,ec==="home"&&Yn&&(Ac||(Gh+=.0035),Yn.group.rotation.y=Gh,Yn.update(n),Lo.render(Nr,uf)),ec==="battle"){ot=n,Ga=qI(Ga,lt&&Fe!==null,lN());const t=KI({realNow:n,hitstopUntil:wc,gambitStopUntil:tc,koSlowUntil:Rc,koSlowRate:AP,decisiveSlow:Ga.active}),i=e*t;yv(i),eN(),iN(rt,e),pN(rt),uN(),aa.render(Ce,It)}}function yv(n){rt+=n*1e3;const e=rt;if(Ki&&e>=_f&&(Ki=!1,Xa.classList.remove("show")),lt&&Fe&&!Ki){for(const[t,i]of Fe.entries()){if(KP(i,e),QP(i,e),i.feint&&!i.feint.cut&&e>=i.feint.cutAt&&!i.destroyed){w3(i,Fe[1-t],e);continue}if(i.pendingAttack){e>=i.windupUntil&&T3(i,e);continue}if(i.destroyed||ts(i,e))continue;const s=Fe[1-t],r=a3(i,s,e);if(r){k0(i,s,e,r);continue}!i.duelCover&&!i.duelFlanking&&!i.heatCooling&&c3(i,s,e)||e>=i.nextActAt&&k0(i,s,e,null)}j0(e)}if(lt&&Fe&&UP(Fe[0],e),oN(e,n),Fe){const t=rc(Fe[0]),i=rc(Fe[1]);K0(Fe[0],Fe[1],e,n),K0(Fe[1],Fe[0],e,n),tN(Fe[0],Fe[1],t,i),Ki||j0(e);for(const s of Fe)Qx(s,e)}WP(e,n)}mt||requestAnimationFrame(Mv);function Sv(n,e){const t=n.evadeWin,i=e<n.rushUntil||n.dashFromRush&&e<n.dashUntil;return bI({speed:Math.hypot(n.vx,n.vy,n.vz),evadeElapsedMs:nf(t,e)!==0&&t?e-t.startMs:null,jumpElapsedMs:e<n.jumpUntil?e-(n.jumpUntil-Px):null,dashElapsedMs:!n.dashFromRush&&e<n.dashUntil?e-n.dashStartAt:null,guarding:n.guarding&&!ts(n,e),rushing:i})}function bv(n,e,t){var u,h;if(!he||he.hasFirstShot)return;const i=Di(n,e),s=n.pos.x-e.pos.x,r=n.altitude-e.altitude,a=n.pos.z-e.pos.z,o=i>1e-6?(e.vx*s+e.vy*r+e.vz*a)/i:0,l=t<e.rushUntil||e.dashFromRush&&t<e.dashUntil;let c=0;if(t<e.rushUntil&&nf(e.evadeWin,t)===0){const d=((u=e.engage)==null?void 0:u.kind)==="shoot"?e.engage.range:null,p=((h=wo(n.cfg.weapon,n.fireBand))==null?void 0:h.max)??null;c=X_(Ji(e,n),Ro(e.cfg.weapon,e.rangeBand,d),p)}he.firstShotKinematics({by:Et(n),distW:i,projectileSpeed:Ge[n.cfg.weapon].projectileSpeed,targetClosingSpeed:o,targetRushing:l,targetTiltAngle:c})}function gN(){return df}function _N(n,e){const t=Math.random;Math.random=bo(e);const i=new DI;try{te.wins=Xs[n].minWins,he=i,df=null;const{me:s,rival:r}=fv();for(;lt&&rt<bx;)yv(Sx);const a=lt?null:gN();lt=!1;for(const l of ws)i.projectileEnd(Et(l.owner),l.simState,!1,l.nearest);const o=i.finish({rank:n,seed:e,result:a??"timeout",durationSec:Math.round(rt)/1e3,playerWeapon:s.cfg.weapon,rivalWeapon:r.cfg.weapon,rivalName:r.cfg.name,volley:{player:s.volley,rival:r.volley},lampsLeft:{player:s.lamp.lamps,rival:r.lamp.lamps}});return o.duelTactics={player:s.duelTactics,rival:r.duelTactics},xt&&(o.timeline={decisions:xt.decisions,hits:xt.hits}),o}finally{he=null,nv(),Math.random=t}}function ng(n){const e=document.createElement("pre");e.id="sim-results",e.textContent=JSON.stringify(n,null,2),document.body.prepend(e),window.__simResults=n,window.__simDone=!0}function xN(n){if(!n.ok){ng({version:1,params:null,error:n.error,battles:[],summary:[]});return}const e=n.params,t=document.createElement("pre");t.id="sim-progress",document.body.prepend(t);const i=[],s=r=>{if(r>=e.battles){t.textContent=`計測完了 ${e.battles}/${e.battles}`,ng({version:1,params:{...e,dtSec:Sx,timeLimitSec:bx/1e3},battles:i,summary:kI(i)});return}i.push(_N(e.rank,e.seed+r>>>0)),t.textContent=`計測中 ${r+1}/${e.battles}`,window.setTimeout(()=>s(r+1),0)};t.textContent=`計測中 0/${e.battles}`,window.setTimeout(()=>s(0),0)}if(R0){const n=Ee("welcome");n.textContent=R0,n.classList.remove("hidden")}uP();hf();Co();kh&&xN(kh);export{Ql as I,S0 as N,lf as W};
