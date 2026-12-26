(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var al=1e3,ol=1001,_l=1002,yl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,ee=33776,M=33777,N=33778,P=33779,te=35840,F=35841,I=35842,L=35843,R=36196,z=37492,B=37496,V=37488,H=37489,ne=37490,U=37491,re=37808,ie=37809,ae=37810,oe=37811,se=37812,ce=37813,le=37814,ue=37815,de=37816,fe=37817,pe=37818,me=37819,he=37820,ge=37821,_e=36492,ve=36494,ye=36495,be=36283,xe=36284,Se=36285,Ce=36286,we=2300,Te=2301,Ee=2302,et=2303,W=2400,tt=2401,nt=2402,rt=3200,it=`srgb`,G=`srgb-linear`,at=`linear`,K=`srgb`,ot=7680,st=35044,ct=2e3;function lt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ut={};function dt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ft(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function q(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function J(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function pt(...e){let t=e.join(` `);t in ut||(ut[t]=!0,q(...e))}var mt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ht=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_t=1234567,vt=Math.PI/180,yt=180/Math.PI;function bt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(gt[e&255]+gt[e>>8&255]+gt[e>>16&255]+gt[e>>24&255]+`-`+gt[t&255]+gt[t>>8&255]+`-`+gt[t>>16&15|64]+gt[t>>24&255]+`-`+gt[n&63|128]+gt[n>>8&255]+`-`+gt[n>>16&255]+gt[n>>24&255]+gt[r&255]+gt[r>>8&255]+gt[r>>16&255]+gt[r>>24&255]).toLowerCase()}function xt(e,t,n){return Math.max(t,Math.min(n,e))}function St(e,t){return(e%t+t)%t}function Ct(e,t,n){return(1-n)*e+n*t}function wt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Et(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function en(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var tn={DEG2RAD:vt,RAD2DEG:yt,generateUUID:bt,clamp:xt,euclideanModulo:St,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Ct,damp:function(e,t,n,r){return Ct(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(St(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(_t=e);let t=_t+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*vt},radToDeg:function(e){return e*yt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:wt,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:q(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:en,denormalize:Et},Y=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:q(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(an.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(an.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rn.copy(this).projectOnVector(e),this.sub(rn)}reflect(e){return this.sub(rn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rn=new X,an=new nn,on=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return pt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(sn.makeScale(e,t)),this}rotate(e){return pt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(sn.makeRotation(-e)),this}translate(e,t){return pt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sn=new on,cn=new on().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ln=new on().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),un=function(){let e={enabled:!0,workingColorSpace:G,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dn(e.r),e.g=dn(e.g),e.b=dn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?at:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[G]:{primaries:t,whitePoint:r,transfer:at,toXYZ:cn,fromXYZ:ln,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:it},outputColorSpaceConfig:{drawingBufferColorSpace:it}},[it]:{primaries:t,whitePoint:r,transfer:K,toXYZ:cn,fromXYZ:ln,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:it}}}),e}();function dn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pn,mn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pn===void 0&&(pn=lt(`canvas`)),pn.width=e.width,pn.height=e.height;let t=pn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dn(t[e]/255)*255):t[e]=dn(t[e]);return{data:t,width:e.width,height:e.height}}return q(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hn=0,gn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=bt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_n(r[t].image)):e.push(_n(r[t]))}else e=_n(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _n(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(q(`Texture: Unable to serialize Texture.`),{})}var vn=0,yn=new X,bn=class e extends ht{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ol,i=ol,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=bt(),this.name=``,this.source=new gn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new on,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yn).x}get height(){return this.source.getSize(yn).y}get depth(){return this.source.getSize(yn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){q(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case al:e.x-=Math.floor(e.x);break;case ol:e.x=e.x<0?0:1;break;case _l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case al:e.y-=Math.floor(e.y);break;case ol:e.y=e.y<0?0:1;break;case _l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null,bn.DEFAULT_MAPPING=300,bn.DEFAULT_ANISOTROPY=1;var xn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sn=class extends ht{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xn(0,0,e,t),this.scissorTest=!1,this.viewport=new xn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new bn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cn=class extends Sn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wn=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yl,this.minFilter=yl,this.wrapR=ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tn=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yl,this.minFilter=yl,this.wrapR=ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},En=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/er.setFromMatrixColumn(e,0).length(),i=1/er.setFromMatrixColumn(e,1).length(),a=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nr,e,rr)}lookAt(e,t,n){let r=this.elements;return or.subVectors(e,t),or.lengthSq()===0&&(or.z=1),or.normalize(),ir.crossVectors(n,or),ir.lengthSq()===0&&(Math.abs(n.z)===1?or.x+=1e-4:or.z+=1e-4,or.normalize(),ir.crossVectors(n,or)),ir.normalize(),ar.crossVectors(or,ir),r[0]=ir.x,r[4]=ar.x,r[8]=or.x,r[1]=ir.y,r[5]=ar.y,r[9]=or.y,r[2]=ir.z,r[6]=ar.z,r[10]=or.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=er.set(r[0],r[1],r[2]).length(),o=er.set(r[4],r[5],r[6]).length(),s=er.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tr.copy(this);let c=1/a,l=1/o,u=1/s;return tr.elements[0]*=c,tr.elements[1]*=c,tr.elements[2]*=c,tr.elements[4]*=l,tr.elements[5]*=l,tr.elements[6]*=l,tr.elements[8]*=u,tr.elements[9]*=u,tr.elements[10]*=u,t.setFromRotationMatrix(tr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new X,tr=new En,nr=new X(0,0,0),rr=new X(1,1,1),ir=new X,ar=new X,or=new X,sr=new En,cr=new nn,lr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:q(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cr.setFromEuler(this),this.setFromQuaternion(cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER=`XYZ`;var ur=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},dr=0,fr=new X,pr=new nn,mr=new En,hr=new X,gr=new X,_r=new X,vr=new nn,yr=new X(1,0,0),br=new X(0,1,0),xr=new X(0,0,1),Sr={type:`added`},Cr={type:`removed`},wr={type:`childadded`,child:null},Tr={type:`childremoved`,child:null},Er=class e extends ht{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=bt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new lr,r=new nn,i=new X(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new En},normalMatrix:{value:new on}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(yr,e)}rotateY(e){return this.rotateOnAxis(br,e)}rotateZ(e){return this.rotateOnAxis(xr,e)}translateOnAxis(e,t){return fr.copy(e).applyQuaternion(this.quaternion),this.position.add(fr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yr,e)}translateY(e){return this.translateOnAxis(br,e)}translateZ(e){return this.translateOnAxis(xr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(gr,hr,this.up):mr.lookAt(hr,gr,this.up),this.quaternion.setFromRotationMatrix(mr),r&&(mr.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(mr),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?J(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sr),wr.child=e,this.dispatchEvent(wr),wr.child=null):J(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sr),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,_r),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,vr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Er.DEFAULT_UP=new X(0,1,0),Er.DEFAULT_MATRIX_AUTO_UPDATE=!0,Er.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Er{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ti={type:`move`},ni=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ti)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ri={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ii={h:0,s:0,l:0},ai={h:0,s:0,l:0};function oi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=it){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,un.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=un.workingColorSpace){return this.r=e,this.g=t,this.b=n,un.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=un.workingColorSpace){if(e=St(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oi(i,r,e+1/3),this.g=oi(i,r,e),this.b=oi(i,r,e-1/3)}return un.colorSpaceToWorking(this,r),this}setStyle(e,t=it){function n(t){t!==void 0&&parseFloat(t)<1&&q(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:q(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);q(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=it){let n=ri[e.toLowerCase()];return n===void 0?q(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=it){return un.workingToColorSpace(si.copy(this),e),Math.round(xt(si.r*255,0,255))*65536+Math.round(xt(si.g*255,0,255))*256+Math.round(xt(si.b*255,0,255))}getHexString(e=it){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=un.workingColorSpace){un.workingToColorSpace(si.copy(this),t);let n=si.r,r=si.g,i=si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=un.workingColorSpace){return un.workingToColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=it){un.workingToColorSpace(si.copy(this),e);let t=si.r,n=si.g,r=si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(ai);let n=Ct(ii.h,ai.h,t),r=Ct(ii.s,ai.s,t),i=Ct(ii.l,ai.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Z;Z.NAMES=ri;var ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Z(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},li=class extends Er{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new X,di=new X,fi=new X,pi=new X,mi=new X,hi=new X,gi=new X,_i=new X,vi=new X,yi=new X,bi=new xn,xi=new xn,Si=new xn,Ci=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ui.subVectors(r,t),di.subVectors(n,t),fi.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(di),s=ui.dot(fi),c=di.dot(di),l=di.dot(fi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pi)!==null&&pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pi.x),s.addScaledVector(a,pi.y),s.addScaledVector(o,pi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return bi.setScalar(0),xi.setScalar(0),Si.setScalar(0),bi.fromBufferAttribute(e,t),xi.fromBufferAttribute(e,n),Si.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bi,i.x),a.addScaledVector(xi,i.y),a.addScaledVector(Si,i.z),a}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),di.subVectors(e,t),ui.cross(di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),di.subVectors(this.a,this.b),ui.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;mi.subVectors(r,n),hi.subVectors(i,n),_i.subVectors(e,n);let s=mi.dot(_i),c=hi.dot(_i);if(s<=0&&c<=0)return t.copy(n);vi.subVectors(e,r);let l=mi.dot(vi),u=hi.dot(vi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(mi,a);yi.subVectors(e,i);let f=mi.dot(yi),p=hi.dot(yi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(hi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return gi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(gi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(mi,a).addScaledVector(hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ei):Ei.fromBufferAttribute(r,t),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),ca.subVectors(this.max,sa),ta.subVectors(e.a,sa),na.subVectors(e.b,sa),ra.subVectors(e.c,sa),ia.subVectors(na,ta),aa.subVectors(ra,na),oa.subVectors(ta,ra);let t=[0,-ia.z,ia.y,0,-aa.z,aa.y,0,-oa.z,oa.y,ia.z,0,-ia.x,aa.z,0,-aa.x,oa.z,0,-oa.x,-ia.y,ia.x,0,-aa.y,aa.x,0,-oa.y,oa.x,0];return!da(t,ta,na,ra,ca)||(t=[1,0,0,0,1,0,0,0,1],!da(t,ta,na,ra,ca))?!1:(la.crossVectors(ia,aa),t=[la.x,la.y,la.z],da(t,ta,na,ra,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new X,new X,new X,new X,new X,new X,new X,new X],Ei=new X,ea=new wi,ta=new X,na=new X,ra=new X,ia=new X,aa=new X,oa=new X,sa=new X,ca=new X,la=new X,ua=new X;function da(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ua.fromArray(e,a);let o=i.x*Math.abs(ua.x)+i.y*Math.abs(ua.y)+i.z*Math.abs(ua.z),s=t.dot(ua),c=n.dot(ua),l=r.dot(ua);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fa=new X,pa=new Y,ma=0,ha=class extends ht{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ma++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=st,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix4(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyNormalMatrix(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.transformDirection(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?en(e,this.array):Math.round(e*t)}},ga=class extends ha{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_a=class extends ha{constructor(e,t,n){super(new Uint32Array(e),t,n)}},va=class extends ha{constructor(e,t,n){super(new Float32Array(e),t,n)}},ya=new wi,ba=new X,xa=new X,Sa=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ya.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ba,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(xa)),this.expandByPoint(ba.copy(e.center).sub(xa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ca=0,wa=new En,Ta=new Er,Ea=new X,eo=new wi,to=new wi,no=new X,ro=class e extends ht{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=bt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_a:ga)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new on().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wa.makeRotationFromQuaternion(e),this.applyMatrix4(wa),this}rotateX(e){return wa.makeRotationX(e),this.applyMatrix4(wa),this}rotateY(e){return wa.makeRotationY(e),this.applyMatrix4(wa),this}rotateZ(e){return wa.makeRotationZ(e),this.applyMatrix4(wa),this}translate(e,t,n){return wa.makeTranslation(e,t,n),this.applyMatrix4(wa),this}scale(e,t,n){return wa.makeScale(e,t,n),this.applyMatrix4(wa),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new va(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&q(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];eo.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,eo.min),this.boundingBox.expandByPoint(no),no.addVectors(this.boundingBox.max,eo.max),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(eo.min),this.boundingBox.expandByPoint(eo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&J(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(eo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];to.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(eo.min,to.min),eo.expandByPoint(no),no.addVectors(eo.max,to.max),eo.expandByPoint(no)):(eo.expandByPoint(to.min),eo.expandByPoint(to.max))}eo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)no.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(no));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)no.fromBufferAttribute(a,t),o&&(Ea.fromBufferAttribute(e,t),no.add(Ea)),r=Math.max(r,n.distanceToSquared(no))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&J(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){J(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ha(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ha(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)no.fromBufferAttribute(e,t),no.normalize(),e.setXYZ(t,no.x,no.y,no.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ha(a,r,i)}if(this.index===null)return q(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=st,this.updateRanges=[],this.version=0,this.uuid=bt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ao(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ao(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ao(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=bt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var oo=new X,so=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){dt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ha(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?en(e,this.data.array):Math.round(e*t)}},co=new X,lo=new X,uo=new on,fo=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=co.subVectors(n,t).cross(lo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uo.getNormalMatrix(e),r=this.coplanarPoint(co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},po=0,mo=class extends ht{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=bt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ot,this.stencilZFail=ot,this.stencilZPass=ot,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){q(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ho=class extends mo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Z(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},go,_o=new X,vo=new X,yo=new X,bo=new Y,xo=new Y,So=new En,Co=new X,wo=new X,To=new X,Eo=new Y,es=new Y,ts=new Y,ns=class extends Er{constructor(e=new ho){if(super(),this.isSprite=!0,this.type=`Sprite`,go===void 0){go=new ro;let e=new io(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);go.setIndex([0,1,2,0,2,3]),go.setAttribute(`position`,new so(e,3,0,!1)),go.setAttribute(`uv`,new so(e,2,3,!1))}this.geometry=go,this.material=e,this.center=new Y(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&J(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),vo.setFromMatrixScale(this.matrixWorld),So.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vo.multiplyScalar(-yo.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;rs(Co.set(-.5,-.5,0),yo,a,vo,r,i),rs(wo.set(.5,-.5,0),yo,a,vo,r,i),rs(To.set(.5,.5,0),yo,a,vo,r,i),Eo.set(0,0),es.set(1,0),ts.set(1,1);let o=e.ray.intersectTriangle(Co,wo,To,!1,_o);if(o===null&&(rs(wo.set(-.5,.5,0),yo,a,vo,r,i),es.set(0,1),(o=e.ray.intersectTriangle(Co,To,wo,!1,_o))===null))return;let s=e.ray.origin.distanceTo(_o);s<e.near||s>e.far||t.push({distance:s,point:_o.clone(),uv:Ci.getInterpolation(_o,Co,wo,To,Eo,es,ts,new Y),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function rs(e,t,n,r,i,a){bo.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?xo.copy(bo):(xo.x=a*bo.x-i*bo.y,xo.y=i*bo.x+a*bo.y),e.copy(t),e.x+=xo.x,e.y+=xo.y,e.applyMatrix4(So)}var is=new X,as=new X,os=new X,ss=new X,cs=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){as.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(as);let i=e.distanceTo(t)*.5,a=-this.direction.dot(os),o=ss.dot(this.direction),s=-ss.dot(os),c=ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(as).addScaledVector(os,d),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),r=is.dot(is)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,F=T-N*D,I=E-P*D,L=O-N*A,R=k-P*A,z=j-N*M,B=ee-P*M,V=z*R-B*L,H=F*B-I*z,ne=L*I-R*F;if(r){if(V<0||H<0||ne<0)return null}else if((V<0||H<0||ne<0)&&(V>0||H>0||ne>0))return null;let U=V+H+ne;if(U===0)return null;let re=te*(V*D+H*A+ne*M);return(U>0?re<0:re>0)?null:this.at(re/U,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},us=new En,ds=new cs,fs=new Sa,ps=new X,ms=new X,hs=new X,gs=new X,_s=new X,vs=new X,ys=new X,bs=new X,xs=class extends Er{constructor(e=new ro,t=new ls){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_s.fromBufferAttribute(s,e),a?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(t),r))}t.add(vs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),ds.copy(e.ray).recast(e.near),fs.containsPoint(ds.origin)===!1&&(ds.intersectSphere(fs,ps)===null||ds.origin.distanceToSquared(ps)>(e.far-e.near)**2)||(us.copy(i).invert(),ds.copy(e.ray).applyMatrix4(us),(n.boundingBox===null||ds.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ss(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ms),e.getVertexPosition(c,hs),e.getVertexPosition(l,gs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}(e,t,n,r,ms,hs,gs,ys);if(u){let e=new X;Ci.getBarycoord(ys,ms,hs,gs,e),i&&(u.uv=Ci.getInterpolatedAttribute(i,s,c,l,e,new Y)),a&&(u.uv1=Ci.getInterpolatedAttribute(a,s,c,l,e,new Y)),o&&(u.normal=Ci.getInterpolatedAttribute(o,s,c,l,e,new X),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new X,materialIndex:0};Ci.getNormal(ms,hs,gs,t.normal),u.face=t,u.barycoord=e}return u}var Cs=class extends bn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=yl,l=yl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ws=class extends ha{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new En,Es=new En,ec=[],tc=new wi,nc=new En,rc=new xs,ic=new Sa,ac=class extends xs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),tc.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ic.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ic)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rc.geometry=this.geometry,rc.material=this.material,rc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(n),e.ray.intersectsSphere(ic)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ts),Es.multiplyMatrices(n,Ts),rc.matrixWorld=Es,rc.raycast(e,ec);for(let e=0,n=ec.length;e<n;e++){let n=ec[e];n.instanceId=i,n.object=this,t.push(n)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oc=new Sa,sc=new Y(.5,.5),cc=new X,lc=class{constructor(e=new fo,t=new fo,n=new fo,r=new fo,i=new fo,a=new fo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oc)}intersectsSprite(e){return oc.center.set(0,0,0),oc.radius=.7071067811865476+sc.distanceTo(e.center),oc.applyMatrix4(e.matrixWorld),this.intersectsSphere(oc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=new En,dc=class e{constructor(){this.coordinateSystem=ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new lc),n[e].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fc=class extends mo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pc=new En,mc=new cs,hc=new Sa,gc=new X,_c=class extends Er{constructor(e=new ro,t=new fc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),hc.radius+=i,e.ray.intersectsSphere(hc)===!1)return;pc.copy(r).invert(),mc.copy(e.ray).applyMatrix4(pc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gc.fromBufferAttribute(l,n),vc(gc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gc.fromBufferAttribute(l,a),vc(gc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vc(e,t,n,r,i,a,o){let s=mc.distanceSqToPoint(e);if(s<n){let n=new X;mc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yc=class extends bn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bc=class extends bn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xc=class extends bn{constructor(e,t,n=m,r,i,a,o=yl,s=yl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sc=class extends xc{constructor(e,t=m,n=301,r,i,a=yl,o=yl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cc=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wc=class e extends ro{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new va(c,3)),this.setAttribute(`normal`,new va(l,3)),this.setAttribute(`uv`,new va(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tc=class e extends ro{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new X,g=new X;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new va(o,3)),this.setAttribute(`normal`,new va(s,3)),this.setAttribute(`uv`,new va(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ec=class e extends ro{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new X,l=new Y;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new va(a,3)),this.setAttribute(`normal`,new va(o,3)),this.setAttribute(`uv`,new va(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},el=class e extends ro{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new X,_=new X,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new va(u,3)),this.setAttribute(`normal`,new va(d,3)),this.setAttribute(`uv`,new va(f,2));function _(n){let i=p,a=new Y,m=new X,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class e extends el{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class e extends ro{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new X,r=new X,i=new X;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new X;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new X;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new X,t=new X,n=new X,r=new X,o=new Y,s=new Y,c=new Y;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new va(i,3)),this.setAttribute(`normal`,new va(i.slice(),3)),this.setAttribute(`uv`,new va(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},rl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){q(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new Y:new X);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],i=[],a=[],o=new X,s=new En;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new X)}i[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(xt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(xt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},il=class extends rl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Y){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},e=class extends il{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function t(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var sl=new X,cl=new X,ll=new t,ul=new t,dl=new t,fl=class extends rl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(cl.subVectors(n[0],n[1]).add(n[0]),s=cl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(sl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=sl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ll.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ul.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),dl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ll.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ul.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),dl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ll.calc(o),ul.calc(o),dl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ml(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function hl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var gl=class extends rl{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(hl(e,n.x,r.x,i.x,a.x),hl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},n=class extends rl{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(hl(e,n.x,r.x,i.x,a.x),hl(e,n.y,r.y,i.y,a.y),hl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends rl{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Y){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r=class extends rl{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new X){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends rl{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2;return t.set(ml(e,n.x,r.x,i.x),ml(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends rl{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2;return t.set(ml(e,n.x,r.x,i.x),ml(e,n.y,r.y,i.y),ml(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends rl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Y){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(pl(a,o.x,s.x,c.x,l.x),pl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:e,CatmullRomCurve3:fl,CubicBezierCurve:gl,CubicBezierCurve3:n,EllipseCurve:il,LineCurve:vl,LineCurve3:r,QuadraticBezierCurve:bl,QuadraticBezierCurve3:xl,SplineCurve:Sl}),wl=class extends rl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Cl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Tl=class extends wl{constructor(e){super(),this.type=`Path`,this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vl(this.currentPoint.clone(),new Y(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new bl(this.currentPoint.clone(),new Y(e,t),new Y(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new gl(this.currentPoint.clone(),new Y(e,t),new Y(n,r),new Y(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Sl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new il(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},El=class extends Tl{constructor(e){super(e),this.uuid=bt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Tl().fromJSON(n))}return this}};function eu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=tu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=tu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(fu(o))}i.sort(cu);for(let e=0;e<i.length;e++)n=lu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ru(a,o,n,s,c,l,0),o}function tu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cu(i/r|0,e[i],e[i+1],a);return a&&_u(a,a.next)&&(wu(a),a=a.next),a}function nu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(_u(n,n.next)||gu(n.prev,n,n.next)===0)){if(wu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ru(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=du(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?au(e,r,i,a):iu(e))t.push(c.i,e.i,l.i),wu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ou(nu(e),t),ru(e,t,n,r,i,a,2)):o===2&&su(e,t,n,r,i,a):ru(nu(e),t,n,r,i,a,1);break}}}function iu(e){let t=e.prev,n=e.next;if(gu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&mu(r,o,i,s,a,c,p.x,p.y)&&gu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function au(e,t,n,r){let i=e.prev,a=e.next;if(gu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=du(f,p,t,n,r),_=du(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mu(o,l,s,u,c,d,v.x,v.y)&&gu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mu(o,l,s,u,c,d,y.x,y.y)&&gu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mu(o,l,s,u,c,d,v.x,v.y)&&gu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mu(o,l,s,u,c,d,y.x,y.y)&&gu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ou(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_u(r,i)&&vu(r,n,n.next,i)&&xu(r,i)&&xu(i,r)&&(t.push(r.i,n.i,i.i),wu(n),wu(n.next),n=e=i),n=n.next}while(n!==e);return nu(n)}function su(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hu(o,e)){let s=Su(o,e);o=nu(o,o.next),s=nu(s,s.next),ru(o,t,n,r,i,a,0),ru(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function lu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_u(e,n))return n;do{if(_u(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&uu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Su(n,e);return nu(r,r.next),nu(n,n.next)}function uu(e,t){return gu(e.prev,e,t.prev)<0&&gu(t.next,e,e.next)<0}function du(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function fu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function mu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pu(e,t,n,r,i,a,o,s)}function hu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(xu(e,t)&&xu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(gu(e.prev,e,t.prev)||gu(e,t.prev,t))||_u(e,t)&&gu(e.prev,e,e.next)>0&&gu(t.prev,t,t.next)>0)}function gu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _u(e,t){return e.x===t.x&&e.y===t.y}function vu(e,t,n,r){let i=bu(gu(e,t,n)),a=bu(gu(e,t,r)),o=bu(gu(n,r,e)),s=bu(gu(n,r,t));return!!(i!==a&&o!==s||i===0&&yu(e,n,t)||a===0&&yu(e,r,t)||o===0&&yu(n,e,r)||s===0&&yu(n,t,r))}function yu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bu(e){return e>0?1:e<0?-1:0}function xu(e,t){return gu(e.prev,e,e.next)<0?gu(e,t,e.next)>=0&&gu(e,e.prev,t)>=0:gu(e,t,e.prev)<0||gu(e,e.next,t)<0}function Su(e,t){let n=Tu(e.i,e.x,e.y),r=Tu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cu(e,t,n,r){let i=Tu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Tu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Eu=class{static triangulate(e,t,n=2){return eu(e,t,n)}},ed=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];td(e),nd(n,e);let a=e.length;t.forEach(td);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,nd(n,t[e]);let o=Eu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function td(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function nd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var rd=class e extends ro{constructor(e=new El([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new va(r,3)),this.setAttribute(`uv`,new va(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?id:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new X,b=new X,x=new X}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ed.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ed.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||J(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new Y(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new Y(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let P;if(p===0)P=ed.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);L(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);L(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=ed.triangulateShape(e,t)}let te=P.length,F=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),L(x.x,x.y,x.z)):L(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),L(x.x,x.y,x.z)):L(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);L(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?L(i.x,i.y+g[s-1].y,g[s-1].x+n):L(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];R(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];R(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];R(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];R(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);z(t+r+n,t+i+n,t+i+a,t+r+a)}}}function L(e,t,n){a.push(e),a.push(t),a.push(n)}function R(e,t,i){B(e),B(t),B(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);V(o[0]),V(o[1]),V(o[2])}function z(e,t,i,a){B(e),B(t),B(a),B(t),B(i),B(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);V(s[0]),V(s[1]),V(s[3]),V(s[1]),V(s[2]),V(s[3])}function B(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function V(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Cl[i.type]().fromJSON(i)),new e(r,t.options)}},id={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new Y(a,o),new Y(s,c),new Y(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-d),new Y(f,1-m),new Y(h,1-_)]:[new Y(s,1-c),new Y(u,1-d),new Y(p,1-m),new Y(g,1-_)]}},ad=class e extends nl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},od=class e extends nl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sd=class e extends ro{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new va(p,3)),this.setAttribute(`normal`,new va(m,3)),this.setAttribute(`uv`,new va(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cd=class e extends ro{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new X,p=new Y;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new va(s,3)),this.setAttribute(`normal`,new va(c,3)),this.setAttribute(`uv`,new va(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ld=class e extends ro{constructor(e=new El([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new va(r,3)),this.setAttribute(`normal`,new va(i,3)),this.setAttribute(`uv`,new va(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ed.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ed.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ed.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},ud=class e extends ro{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new X,d=new X,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new va(p,3)),this.setAttribute(`normal`,new va(m,3)),this.setAttribute(`uv`,new va(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},dd=class e extends ro{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new X,f=new X,p=new X;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new va(c,3)),this.setAttribute(`normal`,new va(l,3)),this.setAttribute(`uv`,new va(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},fd=class e extends ro{constructor(e=new xl(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,s=new X,c=new Y,l=new X,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new va(u,3)),this.setAttribute(`normal`,new va(d,3)),this.setAttribute(`uv`,new va(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hd(i))i.isRenderTargetTexture?(q(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function md(e){let t={};for(let n=0;n<e.length;n++){let r=pd(e[n]);for(let e in r)t[e]=r[e]}return t}function hd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:un.workingColorSpace}var _d={clone:pd,merge:md},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bd=class extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new on().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new En().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xd=class extends bd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sd=class extends mo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cd=class extends mo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wd=class extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=rt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Td=class extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ed(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ef(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var tf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},nf=class extends tf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:W,endingEnd:W}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tt:i=e,o=2*t-n;break;case nt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tt:a=e,s=2*n-t;break;case nt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},af=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},of=class extends tf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lf(n,t,g,y,r);i[p]=sf(x,o,_,b,m)}return i}};function sf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var uf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ed(t,this.TimeBufferType),this.values=Ed(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ed(e.times,Array),values:Ed(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ef(e.settings)&&(n.settings={inTangents:Ed(e.settings.inTangents,Array),outTangents:Ed(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new of(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case we:t=this.InterpolantFactoryMethodDiscrete;break;case Te:t=this.InterpolantFactoryMethodLinear;break;case Ee:t=this.InterpolantFactoryMethodSmooth;break;case et:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return q(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return we;case this.InterpolantFactoryMethodLinear:return Te;case this.InterpolantFactoryMethodSmooth:return Ee;case this.InterpolantFactoryMethodBezier:return et}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ef(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ef(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(J(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(J(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){J(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){J(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){J(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ee,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ef(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function df(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ff(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}uf.prototype.ValueTypeName=``,uf.prototype.TimeBufferType=Float32Array,uf.prototype.ValueBufferType=Float32Array,uf.prototype.DefaultInterpolation=Te;var pf=class extends uf{constructor(e,t,n){super(e,t,n)}};pf.prototype.ValueTypeName=`bool`,pf.prototype.ValueBufferType=Array,pf.prototype.DefaultInterpolation=we,pf.prototype.InterpolantFactoryMethodLinear=void 0,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`color`;var hf=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`number`;var gf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)nn.slerpFlat(i,0,a,c-o,a,c,s);return i}},_f=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};_f.prototype.ValueTypeName=`quaternion`,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends uf{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`string`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=we,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`vector`;var bf=class extends Er{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xf=class extends bf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Er.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sf=new En,Cf=new X,wf=new X,Tf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new En,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ef=new X,ep=new nn,tp=new X,np=class extends Er{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ef,ep,tp),tp.x===1&&tp.y===1&&tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,ep,tp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ef,ep,tp),tp.x===1&&tp.y===1&&tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,ep,tp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rp=new X,ip=new Y,ap=new Y,op=class extends np{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yt*2*Math.atan(Math.tan(vt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rp.x,rp.y).multiplyScalar(-e/rp.z),rp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rp.x,rp.y).multiplyScalar(-e/rp.z)}getViewSize(e,t){return this.getViewBounds(e,ip,ap),t.subVectors(ap,ip)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sp=class extends Tf{constructor(){super(new op(90,1,.5,500)),this.isPointLightShadow=!0}},cp=class extends bf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lp=class extends np{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},up=class extends Tf{constructor(){super(new lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dp=class extends bf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Er.DEFAULT_UP),this.updateMatrix(),this.target=new Er,this.shadow=new up}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fp=-90,pp=1,mp=class extends Er{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new op(fp,pp,e,t);r.layers=this.layers,this.add(r);let i=new op(fp,pp,e,t);i.layers=this.layers,this.add(i);let a=new op(fp,pp,e,t);a.layers=this.layers,this.add(a);let o=new op(fp,pp,e,t);o.layers=this.layers,this.add(o);let s=new op(fp,pp,e,t);s.layers=this.layers,this.add(s);let c=new op(fp,pp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hp=class extends op{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_p.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _p(){this._document.hidden===!1&&this.reset()}var vp=RegExp(`[\\[\\]\\.:\\/]`,`g`),yp=`[^\\[\\]\\.:\\/]`,bp=`((?:WC+[\\/:])*)`.replace(`WC`,yp),xp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yp),Sp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yp),Cp=RegExp(`^`+bp+`([^\\[\\]:\\/]+)?`+xp+Sp+`$`),wp=[`material`,`materials`,`bones`,`map`],Tp=class{constructor(e,t,n){let r=n||Ep.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ep=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vp,``)}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){q(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){J(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){J(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){J(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){J(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){J(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){J(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ep.Composite=Tp,Ep.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ep.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ep.prototype.GetterByBindingType=[Ep.prototype._getValue_direct,Ep.prototype._getValue_array,Ep.prototype._getValue_arrayElement,Ep.prototype._getValue_toArray],Ep.prototype.SetterByBindingTypeAndVersioning=[[Ep.prototype._setValue_direct,Ep.prototype._setValue_direct_setNeedsUpdate,Ep.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_array,Ep.prototype._setValue_array_setNeedsUpdate,Ep.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_arrayElement,Ep.prototype._setValue_arrayElement_setNeedsUpdate,Ep.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_fromArray,Ep.prototype._setValue_fromArray_setNeedsUpdate,Ep.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var em=new En,tm=class{constructor(e,t,n=0,r=1/0){this.ray=new cs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):J(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(em),this}intersectObject(e,t=!0,n=[]){return rm(e,this,n,t),n.sort(nm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)rm(e[r],this,n,t);return n.sort(nm),n}};function nm(e,t){return e.distance-t.distance}function rm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)rm(r[e],t,n,!0)}}function im(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case ee:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case L:return Math.max(e,16)*Math.max(t,8)/4;case te:case I:return Math.max(e,8)*Math.max(t,8)/2;case R:case z:case V:case H:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case B:case ne:case U:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ae:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case oe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ce:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ue:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case de:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case he:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ge:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _e:case ve:case ye:return Math.ceil(e/4)*Math.ceil(t/4)*16;case be:case xe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?q(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function am(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function om(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var sm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new on},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new on}},envmap:{envMap:{value:null},envMapRotation:{value:new on},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new on}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new on}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new on},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new on},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new on},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new on}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new on}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new on}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0},uvTransform:{value:new on}},sprite:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new on},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0}}},cm={basic:{uniforms:md([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:sm.meshbasic_vert,fragmentShader:sm.meshbasic_frag},lambert:{uniforms:md([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:sm.meshlambert_vert,fragmentShader:sm.meshlambert_frag},phong:{uniforms:md([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sm.meshphong_vert,fragmentShader:sm.meshphong_frag},standard:{uniforms:md([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag},toon:{uniforms:md([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Z(0)}}]),vertexShader:sm.meshtoon_vert,fragmentShader:sm.meshtoon_frag},matcap:{uniforms:md([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:sm.meshmatcap_vert,fragmentShader:sm.meshmatcap_frag},points:{uniforms:md([Q.points,Q.fog]),vertexShader:sm.points_vert,fragmentShader:sm.points_frag},dashed:{uniforms:md([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sm.linedashed_vert,fragmentShader:sm.linedashed_frag},depth:{uniforms:md([Q.common,Q.displacementmap]),vertexShader:sm.depth_vert,fragmentShader:sm.depth_frag},normal:{uniforms:md([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:sm.meshnormal_vert,fragmentShader:sm.meshnormal_frag},sprite:{uniforms:md([Q.sprite,Q.fog]),vertexShader:sm.sprite_vert,fragmentShader:sm.sprite_frag},background:{uniforms:{uvTransform:{value:new on},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sm.background_vert,fragmentShader:sm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new on}},vertexShader:sm.backgroundCube_vert,fragmentShader:sm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sm.cube_vert,fragmentShader:sm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sm.equirect_vert,fragmentShader:sm.equirect_frag},distance:{uniforms:md([Q.common,Q.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sm.distance_vert,fragmentShader:sm.distance_frag},shadow:{uniforms:md([Q.lights,Q.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:sm.shadow_vert,fragmentShader:sm.shadow_frag}};cm.physical={uniforms:md([cm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new on},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new on},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new on},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new on},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new on},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new on},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new on},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new on},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new on},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new on},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new on},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new on},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new on}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag};var lm={r:0,b:0,g:0},um=new En,dm=new on;dm.set(-1,0,0,0,1,0,0,0,1);function fm(e,t,n,r,i,a){let o=new Z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(lm,gd(e)),n.buffers.color.setClear(lm.r,lm.g,lm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new xs(new wc(1,1,1),new bd({name:`BackgroundCubeMaterial`,uniforms:pd(cm.backgroundCube.uniforms),vertexShader:cm.backgroundCube.vertexShader,fragmentShader:cm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dm),l.material.toneMapped=un.getTransfer(i.colorSpace)!==K,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xs(new sd(2,2),new bd({name:`BackgroundMaterial`,uniforms:pd(cm.background.uniforms),vertexShader:cm.background.vertexShader,fragmentShader:cm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=un.getTransfer(i.colorSpace)!==K,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function pm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function mm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(q(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&q(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fo,s=new on,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _m=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wc(5,5,5),i=new bd({name:`CubemapFromEquirect`,uniforms:pd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new mp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vm=256,ym=3,bm=20,xm=256,Sm=16,Cm=3,wm=new X,Tm=new Z,Em=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mp(1,10,null),this._boxMesh=new xs(new wc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Tm));let h=new mp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vm,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=eh(e,!1,!1),n=Math.log2(e)-ym;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=th(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`),this._integrationMaterial=th(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Sm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Cm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(xm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=th(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function eh(e,t,n){return new _m(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:G,depthBuffer:n})}function th(e,t,n){return new bd({name:e,uniforms:t,vertexShader:sm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function nh(){return th(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function rh(){return th(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ih(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Em(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Em(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _m(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ah(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function oh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?_a:ga)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function sh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ch(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:J(`WebGLInfo: Unknown draw mode:`,r)}}}}function lh(e,t,n){let r=new WeakMap,i=new xn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new wn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new Y(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function uh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var dh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fh(e,t,n,r,i,a){let o=new Cn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ro;u.setAttribute(`position`,new va([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new va([0,2,0,0,2,0],2));let d=new xd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xs(u,d),p=new lp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Cn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},un.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=dh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ph=new bn,mh=new xc(1,1),hh=new Sc(1),gh=new wn,_h=new Tn,vh=new yc,yh=[],bh=[],xh=new Float32Array(16),Sh=new Float32Array(9),Ch=new Float32Array(4);function wh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yh[i];if(a===void 0&&(a=new Float32Array(i),yh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Th(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Eh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function eg(e,t){let n=bh[t];n===void 0&&(n=new Int32Array(t),bh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2fv(this.addr,t),Eh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Th(n,t))return;e.uniform3fv(this.addr,t),Eh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4fv(this.addr,t),Eh(n,t)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;Ch.set(r),e.uniformMatrix2fv(this.addr,!1,Ch),Eh(n,r)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;Sh.set(r),e.uniformMatrix3fv(this.addr,!1,Sh),Eh(n,r)}}function sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;xh.set(r),e.uniformMatrix4fv(this.addr,!1,xh),Eh(n,r)}}function cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2iv(this.addr,t),Eh(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Th(n,t))return;e.uniform3iv(this.addr,t),Eh(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4iv(this.addr,t),Eh(n,t)}}function fg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2uiv(this.addr,t),Eh(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Th(n,t))return;e.uniform3uiv(this.addr,t),Eh(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4uiv(this.addr,t),Eh(n,t)}}function gg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gg(mh):ph,n.setTexture2D(t||a,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_h,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gg(hh):vh,n.setTextureCube(t||a,i)}function bg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gh,i)}function xg(e,t){e.uniform1fv(this.addr,t)}function Sg(e,t){let n=wh(t,this.size,2);e.uniform2fv(this.addr,n)}function Cg(e,t){let n=wh(t,this.size,3);e.uniform3fv(this.addr,n)}function wg(e,t){let n=wh(t,this.size,4);e.uniform4fv(this.addr,n)}function Tg(e,t){let n=wh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Eg(e,t){let n=wh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e_(e,t){let n=wh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t_(e,t){e.uniform1iv(this.addr,t)}function n_(e,t){e.uniform2iv(this.addr,t)}function r_(e,t){e.uniform3iv(this.addr,t)}function i_(e,t){e.uniform4iv(this.addr,t)}function a_(e,t){e.uniform1uiv(this.addr,t)}function o_(e,t){e.uniform2uiv(this.addr,t)}function s_(e,t){e.uniform3uiv(this.addr,t)}function c_(e,t){e.uniform4uiv(this.addr,t)}function l_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i),o;Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gg(mh):ph;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i);Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_h,a[e])}function d_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i),o;Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gg(hh):vh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i);Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gh,a[e])}var p_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return tg;case 35664:return ng;case 35665:return rg;case 35666:return ig;case 35674:return ag;case 35675:return og;case 35676:return sg;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return bg}}(t.type)}},m_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return xg;case 35664:return Sg;case 35665:return Cg;case 35666:return wg;case 35674:return Tg;case 35675:return Eg;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return r_;case 35669:case 35673:return i_;case 5125:return a_;case 36294:return o_;case 36295:return s_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}(t.type)}},h_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g_=/(\w+)(\])?(\[|\.)?/g;function __(e,t){e.seq.push(t),e.map[t.id]=t}function v_(e,t,n){let r=e.name,i=r.length;for(g_.lastIndex=0;;){let a=g_.exec(r),o=g_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){__(n,l===void 0?new p_(s,e,t):new m_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h_(s),__(n,e)),n=e}}}var y_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x_=37297,S_=0,C_=new on;function w_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var T_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},E_=new X;function e1(e){return e!==``}function t1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function i1(e){return e.replace(r1,a1)}function a1(e,t){let n=sm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return i1(n)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s1(e){return e.replace(o1,c1)}function c1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function l1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var u1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},d1={302:`ENVMAP_MODE_REFRACTION`},f1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function p1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return u1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:d1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:f1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(e1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e1).join(`
`)).length>0&&(g+=`
`)):(h=[l1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(e1).join(`
`),g=[l1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=T_[t];return n===void 0?(q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sm.colorspace_pars_fragment,function(e,t){let n=function(e){un._getMatrix(C_,un.workingColorSpace,e);let t=`mat3( ${C_.elements.map(e=>e.toFixed(4))} )`;switch(un.getTransfer(e)){case at:return[t,`LinearTransferOETF`];case K:return[t,`sRGBTransferOETF`];default:return q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(un.getLuminanceCoefficients(E_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${E_.x.toFixed(4)}, ${E_.y.toFixed(4)}, ${E_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(e1).join(`
`)),o=i1(o),o=t1(o,n),o=n1(o,n),s=i1(s),s=t1(s,n),s=n1(s,n),o=s1(o),s=s1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b_(i,i.VERTEX_SHADER,v),x=b_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=w_(i,b,`vertex`),n=w_(i,x,`fragment`);J(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var m1=0,h1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new g1(e),t.set(e,n)),n}},g1=class{constructor(e){this.id=m1++,this.code=e,this.usedTimes=0}};function _1(e,t,n,r,i,a){let o=new ur,s=new h1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=cm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,L=!!i.aoMap,R=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,V=!!i.displacementMap,H=!!i.emissiveMap,ne=!!i.metalnessMap,U=!!i.roughnessMap,re=i.anisotropy>0,ie=i.clearcoat>0,ae=i.diffuseRoughness>0,oe=i.dispersion>0,se=i.retroreflectivity>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=re&&!!i.anisotropyMap,fe=ie&&!!i.clearcoatMap,pe=ie&&!!i.clearcoatNormalMap,me=ie&&!!i.clearcoatRoughnessMap,he=ae&&!!i.diffuseRoughnessMap,ge=ce&&!!i.iridescenceMap,_e=ce&&!!i.iridescenceThicknessMap,ve=le&&!!i.sheenColorMap,ye=le&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=ue&&!!i.transmissionMap,we=ue&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,W=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:un.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?rt.length-1:null,envMapSize:I?rt[0].width:null,aoMap:L,lightMap:R,bumpMap:z,normalMap:B,displacementMap:V,emissiveMap:H,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ne,roughnessMap:U,anisotropy:re,anisotropyMap:de,clearcoat:ie,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,diffuseRoughness:ae,diffuseRoughnessMap:he,dispersion:oe,retroreflection:se,iridescence:ce,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:le,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:ue,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:W,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:V&&p(i.displacementMap.channel),emissiveMapUv:H&&p(i.emissiveMap.channel),metalnessMapUv:ne&&p(i.metalnessMap.channel),roughnessMapUv:U&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||re),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&un.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:H&&i.emissiveMap.isVideoTexture===!0&&un.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=cm[t];n=_d.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new p1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function v1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function y1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||y1),r.length>1&&r.sort(t||b1),i.length>1&&i.sort(t||b1)}}}function S1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new x1,e.set(t,[i])):n>=r.length?(i=new x1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function C1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new Z};break;case`SpotLight`:n={position:new X,direction:new X,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}var w1=0;function T1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function E1(e){let t=new C1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new X);let i=new X,a=new En,o=new En;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(T1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=w1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function e0(e){let t=new E1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function t0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new e0(e),t.set(n,[a])):r>=i.length?(a=new e0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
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
}`,i0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],a0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],o0=new En,s0=new X,c0=new X;function l0(e,t,n){let r=new lc,i=new Y,a=new Y,s=new xn,c=new wd,l=new Td,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new bd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:n0,fragmentShader:r0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ro;v.setAttribute(`position`,new ha(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(q(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){q(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Cn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new xc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=yl,f.map.depthTexture.magFilter=yl}else u.isPointLight?(f.map=new _m(i.x),f.map.depthTexture=new Sc(i.x,m)):(f.map=new Cn(i.x,i.y),f.map.depthTexture=new xc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=yl,f.map.depthTexture.magFilter=yl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),s0.setFromMatrixPosition(u.matrixWorld),e.position.copy(s0),c0.copy(e.position),c0.add(i0[t]),e.up.copy(a0[t]),e.lookAt(c0),e.updateMatrixWorld(),n.makeTranslation(-s0.x,-s0.y,-s0.z),o0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(o0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new Cn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function u0(e,t){let n=new function(){let t=!1,n=new xn,r=null,i=new xn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new xn().fromArray(P),I=new xn().fromArray(te);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),U(!1),re(1),z(e.CULL_FACE),ne(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:J(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:J(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:J(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:J(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(V[n],V[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function U(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function re(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ie(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),U(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ie(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:re,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ie,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function d0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Y,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):lt(`canvas`)}function C(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?at:un.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function M(e){P(e.target)}function N(e){te(e.target)}function P(e){e.removeEventListener(`dispose`,M),ee(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,N),ee(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let I=0;function L(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function R(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ne(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=un.getPrimaries(un.workingColorSpace),r=i.colorSpace===``?null:un.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=de(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(H(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let z={[al]:e.REPEAT,[ol]:e.CLAMP_TO_EDGE,[_l]:e.MIRRORED_REPEAT},B={[yl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},V={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function H(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&q(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,z[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,z[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,z[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,B[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,B[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,V[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,l.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function U(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ne(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=un.getPrimaries(un.workingColorSpace),r=i.colorSpace===``?null:un.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=C(i.image,!1,l.maxTextureSize);t=de(i,t);let r=u.convert(i.format,i.colorSpace),f=u.convert(i.type),p=O(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);H(o,i);let m,h=i.mipmaps,_=i.isVideoTexture!==!0,v=d.__version===void 0||s===!0,y=c.dataReady,b=A(i,t);if(i.isDepthTexture)p=k(i.format===E,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=U(n.start,r.width,4),c=U(t.start,r.width,4);n.start<=i+1&&a===c&&U(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(_){if(y){if(i.layerUpdates.size>0){let t=im(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=im(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),g.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&v){let t=fe(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(_){if(v){let r=fe(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ie(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,le(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ue(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?R(i.depthTexture,0):L(i.depthTexture,0);let l=s.__webglTexture,u=le(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ue(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)oe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?oe(i.__webglFramebuffer[0],t,0):oe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ae(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ae(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(l.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(un.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):J(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=I;return e>=l.maxTextures&&q(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=L,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=R,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ie(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ue(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ae(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),H(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ie(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ie(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),H(l,o),ie(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),H(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ie(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ie(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):P(t))}y.clear(),g.clear()}}function f0(e,t){return{convert:function(n,r=``){let i,a=un.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var p0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m0=`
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

}`,h0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bd({vertexShader:p0,fragmentShader:m0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new sd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g0=class extends ht{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new h0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new Y,k=null,A=null,j=new op;j.viewport=new xn;let ee=new op;ee.viewport=new xn;let M=[j,ee],N=new hp,P=null,te=null;function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,L);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function L(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function R(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ni,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ni,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ni,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,L),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Cn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new xc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Cn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(P!==N.near||te!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,te=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;R(N,i);for(let e=0;e<a.length;e++)R(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=yt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let z=null,B=new am;B.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new op,o.layers.enable(n),o.viewport=new xn,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Cc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},_0=new En,v0=new on;v0.set(-1,0,0,0,1,0,0,0,1);function y0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(v0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function b0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):q(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var x0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S0=null,C0=class{constructor(e={}){let{canvas:t=function(){let e=lt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},M=null,N=null,P=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,z=null,B=null,V=null;this._outputColorSpace=it;let H=0,ne=0,U=null,re=-1,ie=null,ae=new xn,oe=new xn,se=null,ce=new Z(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new xn(0,0,ue,de),ge=new xn(0,0,ue,de),_e=!1,ve=new lc,ye=new dc,be=!1,xe=!1,Se=new En,Ce=new X,we=new xn,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return U===null?fe:1}let W=n;function tt(e,n){return t.getContext(e,n)}let nt,rt,G,at,K,ot,st,ut,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Y,!1),t.addEventListener(`webglcontextrestored`,nn,!1),t.addEventListener(`webglcontextcreationerror`,rn,!1),W===null){let t=`webgl2`;if((W=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}en()}catch(e){throw t.removeEventListener(`webglcontextlost`,Y,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),J(`WebGLRenderer: `+e.message),e}function en(){nt=new ah(W),nt.init(),wt=new f0(W,nt),rt=new hm(W,nt,e,wt),G=new u0(W,nt),rt.reversedDepthBuffer&&b&&G.buffers.depth.setReversed(!0),z=W.createFramebuffer(),B=W.createFramebuffer(),V=W.createFramebuffer(),at=new ch(W),K=new v1,ot=new d0(W,nt,G,K,rt,wt,at),st=new ih(I),ut=new om(W),Tt=new pm(W,ut),ft=new oh(W,ut,at,Tt),pt=new uh(W,ft,ut,Tt,at),xt=new lh(W,rt,ot),vt=new gm(K),mt=new _1(I,st,nt,rt,Tt,vt),ht=new y0(I,K),gt=new S1,_t=new t0(nt),bt=new fm(I,st,G,pt,S,u),yt=new l0(I,pt,rt),Et=new b0(W,at,rt,G),St=new mm(W,nt,at),Ct=new sh(W,nt,at),at.programs=mt.programs,I.capabilities=rt,I.extensions=nt,I.properties=K,I.renderLists=gt,I.shadowMap=yt,I.state=G,I.info=at}C!==1009&&(F=new fh(C,t.width,t.height,s,r,i));let tn=new g0(I,W);function Y(e){e.preventDefault(),dt(`WebGLRenderer: Context Lost.`),L=!0}function nn(){dt(`WebGLRenderer: Context Restored.`),L=!1;let e=at.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;en(),at.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function rn(e){J(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function an(e){let t=e.target;t.removeEventListener(`dispose`,an),function(e){(function(e){let t=K.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial&&mt.releaseShaderCache(e))})(e),K.remove(e)}(t)}function on(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),be===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vn(e,t,r),e.side=0,e.needsUpdate=!0,vn(e,t,r),e.side=2):vn(e,t,r)}this.xr=tn,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){tn.isPresenting?q(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)J(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){q(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),G.viewport(ae.copy(he).multiplyScalar(et()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),G.scissor(oe.copy(ge).multiplyScalar(et()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){G.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(U!==null){let t=U.texture.format;e=w.has(t)}if(e){let e=U.texture.type,t=T.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,W.clearBufferuiv(W.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,W.clearBufferiv(W.COLOR,0,D))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Y,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),bt.dispose(),gt.dispose(),_t.dispose(),ot.dispose(),K.dispose(),st.dispose(),pt.dispose(),ft.dispose(),Tt.dispose(),Et.dispose(),mt.dispose(),tn.dispose(),tn.removeEventListener(`sessionstart`,cn),tn.removeEventListener(`sessionend`,ln),dn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=Te),ot.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=U===null?I.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:un.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=st.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=K.get(r),x=N.state.lights;if(be===!0&&(xe===!0||e!==ie)){let t=e===ie&&r.id===re;vt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==vt.numPlanes||b.numIntersection!==vt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===_n(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=K.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=vn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):vn(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(G.useProgram(w.program)&&(D=E=T=!0),r.id!==re&&(re=r.id,E=!0),T||ie!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(W,`projectionMatrix`,e.projectionMatrix),O.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(W,Ce.setFromMatrixPosition(e.matrixWorld)),rt.logarithmicDepthBuffer&&O.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(W,`sunShadowMap`,x.state.sunShadowMap,ot),x.state.directionalShadowMap.length>0&&O.setValue(W,`directionalShadowMap`,x.state.directionalShadowMap,ot),x.state.spotShadowMap.length>0&&O.setValue(W,`spotShadowMap`,x.state.spotShadowMap,ot),x.state.pointShadowMap.length>0&&O.setValue(W,`pointShadowMap`,x.state.pointShadowMap,ot)),i.isSkinnedMesh){O.setOptional(W,i,`bindMatrix`),O.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(W,`boneTexture`,e.boneTexture,ot))}i.isBatchedMesh&&(O.setOptional(W,i,`batchingTexture`),O.setValue(W,`batchingTexture`,i._matricesTexture,ot),O.setOptional(W,i,`batchingIdTexture`),O.setValue(W,`batchingIdTexture`,i._indirectTexture,ot),O.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(W,`batchingColorTexture`,i._colorsTexture,ot));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&xt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(S0===null&&(S0=new Cs(x0,16,16,k,g),S0.name=`DFG_LUT`,S0.minFilter=o,S0.magFilter=o,S0.wrapS=ol,S0.wrapT=ol,S0.generateMipmaps=!1,S0.needsUpdate=!0),S0)),E){if(O.setValue(W,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&ht.refreshFogUniforms(A,a),ht.refreshMaterialUniforms(A,r,fe,de,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}y_.upload(W,yn(b),A,ot)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y_.upload(W,yn(b),A,ot),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(W,`center`,i.center),O.setValue(W,`modelViewMatrix`,i.modelViewMatrix),O.setValue(W,`normalMatrix`,i.normalMatrix),O.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,w),Et.bind(n,w)}}return w}(e,t,n,r,i);G.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=ft.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;Tt.setup(i,r,c,n,l);let _,v=St;if(l!==null&&(_=ut.get(l),(v=Ct).setIndex(_)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*et()),v.setMode(W.LINES)):v.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*et()),i.isLineSegments?v.setMode(W.LINES):i.isLineLoop?v.setMode(W.LINE_LOOP):v.setMode(W.LINE_STRIP)}else i.isPoints?v.setMode(W.POINTS):i.isSprite&&v.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ut.get(l).bytesPerElement:1,o=K.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),N=_t.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),R!==null&&R.updateLights(N.state.lightsArray),xe=this.localClippingEnabled,(be=vt.init(this.clippingPlanes,xe))===!0&&vt.setGlobalState(this.clippingPlanes,t),R!==null&&yt.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];on(o,n,t,e),r.add(o)}else on(i,n,t,e),r.add(i)}}),N=te.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=K.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sn=null;function cn(){dn.stop()}function ln(){dn.start()}let dn=new am;function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=pt.update(e),a=e.material;a.visible&&M.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,we.z,s,t)}}else a.visible&&M.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),be===!0&&vt.setGlobalState(I.clippingPlanes,n),r&&G.viewport(ae.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new Cn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,rt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:un.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(ce),(le=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),Ee&&bt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),be===!0&&vt.setGlobalState(I.clippingPlanes,r),hn(e,n,r),ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ot.updateMultisampleRenderTarget(a),ot.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(ce,le),p!==void 0&&(r.viewport=p),I.toneMapping=f}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function vn(e,t,n){t.isScene!==!0&&(t=Te);let r=K.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=st.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,an),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return bn(e,s),d}else s.uniforms=mt.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),bn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function yn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bn(e,t){let n=K.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e){let t=K.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=rt.textureFormatReadable(e.format),t.__typeReadable=rt.textureTypeReadable(e.type)),t}dn.setAnimationLoop(function(e){sn&&sn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){sn=e,tn.setAnimationLoop(e),e===null?dn.stop():dn.start()},tn.addEventListener(`sessionstart`,cn),tn.addEventListener(`sessionend`,ln),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){J(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=tn.enabled===!0&&tn.isPresenting===!0,r=F!==null&&(U===null||n)&&F.begin(I,U);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tn.enabled===!0&&tn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(tn.cameraAutoUpdate===!0&&tn.updateCamera(t),t=tn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,U),N=_t.get(e,te.length),N.init(t),N.state.textureUnits=ot.getTextureUnits(),te.push(N),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Se,ct,t.reversedDepth),xe=this.localClippingEnabled,be=vt.init(this.clippingPlanes,xe),M=gt.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,tn.enabled===!0&&tn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,I.sortObjects)}fn(e,t,0,I.sortObjects),M.finish(),R!==null&&R.updateLights(N.state.lightsArray),I.sortObjects===!0&&M.sort(pe,me),(Ee=tn.enabled===!1||tn.isPresenting===!1||tn.hasDepthSensing()===!1)&&bt.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&vt.beginShadows();let i=N.state.shadowsArray;if(yt.render(i,e,t),be===!0&&vt.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);Ee&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(M,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),Ee&&bt.render(e),pn(M,e,t)}U!==null&&ne===0&&(ot.updateMultisampleRenderTarget(U),ot.updateRenderTargetMipmap(U)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),Tt.resetDefaultState(),re=-1,ie=null,te.pop(),te.length>0?(N=te[te.length-1],ot.setTextureUnits(N.state.textureUnits),be===!0&&vt.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,R!==null&&R.renderEnd()},this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(e,t,n){let r=K.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),K.get(e.texture).__webglTexture=t,K.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=K.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){U=e,H=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=K.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,G.viewport(ae),G.scissor(oe),G.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)ot.setupRenderTarget(e);else if(o.__hasExternalTextures)ot.rebindTextures(e,K.get(e.texture).__webglTexture,K.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&K.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ot.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=K.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ot.useMultisampledRTT(e)===!1?K.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).floor(),oe.copy(ge).multiplyScalar(fe).floor(),se=_e;if(n!==0&&(r=z),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(ae),G.scissor(oe),G.setScissorTest(se),i){let r=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=K.get(e.textures[r]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}re=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){G.bindFramebuffer(W.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{let e=U===null?null:K.get(U).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(W.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let d=Sn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,wt.convert(l),wt.convert(u),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let p=U===null?null:K.get(U).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,p);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(f),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ot.setTexture2D(e,0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(ot.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ot.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(ot.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=K.get(e),r=K.get(t),h=K.get(n.__renderTarget),g=K.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||K.has(e)){let n=K.get(e),r=K.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,B),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){K.get(e).__webglFramebuffer===void 0&&ot.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ot.setTextureCube(e,0):e.isData3DTexture?ot.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ot.setTexture2DArray(e,0):ot.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){H=0,ne=0,U=null,G.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=un._getDrawingBufferColorSpace(e),t.unpackColorSpace=un._getUnpackColorSpace()}},w0={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},T0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},E0=new lp(-1,1,1,-1,0,1),ev=new class extends ro{constructor(){super(),this.setAttribute(`position`,new va([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new va([0,2,0,0,2,0],2))}},tv=class{constructor(e){this._mesh=new xs(ev,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},nv=class extends T0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bd?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_d.clone(e.uniforms),this.material=new bd({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new tv(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},rv=class extends T0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},iv=class extends T0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},av=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Y);this._width=n.width,this._height=n.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nv(w0),this.copyPass.material.blending=0,this.timer=new gp}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}rv!==void 0&&(r instanceof rv?n=!0:r instanceof iv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ov=class extends T0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Z}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},sv={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},cv=class e extends T0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new Y(256,256):new Y(e.x,e.y),this.clearColor=new Z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Cn(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Cn(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=sv;this.highPassUniforms=_d.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bd({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new Y(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_d.clone(w0.uniforms),this.blendMaterial=new bd({uniforms:this.copyUniforms,vertexShader:w0.vertexShader,fragmentShader:w0.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Z,this._oldClearAlpha=1,this._basic=new ls,this._fsQuad=new tv(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new Y(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new bd({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Y(.5,.5)},direction:{value:new Y(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bd({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};cv.BlurDirectionX=new Y(1,0),cv.BlurDirectionY=new Y(0,1);var lv={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},uv=class extends T0{constructor(){super(),this.isOutputPass=!0,this.uniforms=_d.clone(lv.uniforms),this.material=new xd({name:lv.name,uniforms:this.uniforms,vertexShader:lv.vertexShader,fragmentShader:lv.fragmentShader}),this._fsQuad=new tv(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},un.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function dv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ro;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ha(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var pv=new X;function mv(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pv.copy(t),pv[r]=0,pv.normalize();let l=.5*o/(o+s),u=1-pv.angleTo(e)/c;return Math.sign(pv[n])===1?u*l:s/(o+s)+l+l*(1-u)}var hv=class e extends wc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new X,c=new X,l=new X(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new X,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=mv(m,c,`z`,`y`,i,n),f[a+1]=1-mv(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-mv(m,c,`z`,`y`,i,n),f[a+1]=1-mv(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-mv(m,c,`x`,`z`,i,e),f[a+1]=mv(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-mv(m,c,`x`,`z`,i,e),f[a+1]=1-mv(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-mv(m,c,`x`,`y`,i,e),f[a+1]=1-mv(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=mv(m,c,`x`,`y`,i,e),f[a+1]=1-mv(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},gv={value:0},_v={value:0},vv={value:(()=>{let e=fy(21),t=t=>{let n=new Float32Array(t**3).map(()=>e());return(e,r,i)=>{let a=Math.floor(e),o=Math.floor(r),s=Math.floor(i),c=e=>e*e*(3-2*e),l=c(e-a),u=c(r-o),d=c(i-s),f=(e,r,i)=>n[(a+e)%t+t*((o+r)%t+t*((s+i)%t))],p=(e,t,n)=>e+(t-e)*n;return p(p(p(f(0,0,0),f(1,0,0),l),p(f(0,1,0),f(1,1,0),l),u),p(p(f(0,0,1),f(1,0,1),l),p(f(0,1,1),f(1,1,1),l),u),d)}},n=t(16),r=t(32),i=t(64),a=new Float32Array(64**3),c=new Uint8Array(64**3*4);for(let e=0,t=0;e<64;e++)for(let o=0;o<64;o++)for(let s=0;s<64;s++){let l=n(s/4,o/4,e/4);c[t*4]=l*255,a[t++]=l*.5+r(s/2,o/2,e/2)*.28+i(s,o,e)*.22}for(let e=0;e<64**3;e++){let t=e%64==63?e-64+1:e+1,n=e%4096>=4032?e-4032:e+64;c[e*4+1]=a[e]*255,c[e*4+2]=127.5+(a[t]-a[e])*255,c[e*4+3]=127.5+(a[n]-a[e])*255}let l=new Tn(c,64,64,64);return l.format=w,l.wrapS=l.wrapT=l.wrapR=al,l.minFilter=s,l.magFilter=o,l.generateMipmaps=!0,l.unpackAlignment=1,l.needsUpdate=!0,l})()};function yv(e,{height:t=`0.`,paint:n=``,key:r}){return e.onBeforeCompile=e=>{e.uniforms.uNoise=vv,e.uniforms.uNight=gv,e.uniforms.uTime=_v,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP,vWN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 wq=vec4(transformed,1.); vec3 wnn=objectNormal;
      #ifdef USE_INSTANCING
        wq=instanceMatrix*wq; wnn=mat3(instanceMatrix)*wnn;
      #endif
      vP=(modelMatrix*wq).xyz; vWN=mat3(modelMatrix)*wnn;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP,vWN; uniform float uNight,uTime; 
  uniform highp sampler3D uNoise;
  float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float n3(vec3 p){ return texture(uNoise,p/16.).r; }
  float fbm(vec3 p){ return texture(uNoise,p/16.).g; }
  // the colours that shine in the dark: deep blue, leaf green, violet and sky blue, around a circle
  vec3 shine(float h){ h=fract(h)*4.; vec3 a=vec3(.04,.26,1.), b=vec3(.06,.85,.34), c=vec3(.40,.16,1.), d=vec3(.06,.46,1.); return h<1.?mix(a,b,smoothstep(.2,.8,h)):h<2.?mix(b,c,smoothstep(1.2,1.8,h)):h<3.?mix(c,d,smoothstep(2.2,2.8,h)):mix(d,a,smoothstep(3.2,3.8,h)); }
 float relief(vec3 p, vec3 wn){ return ${t}; }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        { float H=relief(vP,normalize(vWN)); vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 g=sign(dt)*(dFdx(H)*r1+dFdy(H)*r2); normal=normalize(max(abs(dt),1e-9)*normal-g); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 { vec3 p=vP, wn=normalize(vWN); ${n} }`)},e.customProgramCacheKey=()=>r,e}var bv=e=>new Sd({vertexColors:!0,...e}),xv={key:`sheen`,paint:`roughnessFactor*=.75+.5*fbm(p*3.);`},Sv={solid:yv(bv({roughness:.46,metalness:.08}),xv),metal:yv(bv({roughness:.3,metalness:.92}),xv),gloss:yv(bv({roughness:.16,metalness:.15}),xv),matte:new Cd({vertexColors:!0}),glow:yv(bv({roughness:.35}),{key:`glow`,paint:`totalEmissiveRadiance+=vColor.rgb*mix(.3,1.5,uNight);`}),leaf:bv({roughness:.45,side:2}),lamp:new ls({vertexColors:!0,color:new Z(2.2,2.2,2.2)}),soft:new ls({vertexColors:!0}),glass:new Sd({color:`#dfe9ff`,transparent:!0,opacity:.16,roughness:.04,metalness:.2,depthWrite:!1}),cloth:yv(new Cd({vertexColors:!0}),{key:`cloth`,height:`fbm(p*1.1)*.22+fbm(p*14.)*.012`,paint:`diffuseColor.rgb*=.8+.4*fbm(p*9.);`})},Cv=new En,wv=new nn,Tv=new lr,Ev={value:1},ey=(e,t)=>Math.min(e,Math.max(t,Math.round(e*Ev.value)));function ty(e,t,n,r=14,i=8,a=1){r=ey(r,4),i=ey(i,4);let o=new fl(e.map(e=>e.isVector3?e:new X(...e))),s=new fd(o,r,1,i),c=s.attributes.position,l=new X;for(let e=0;e<=r;e++){o.getPointAt(e/r,l);let s=t+(n-t)*(e/r)**a;for(let t=0;t<=i;t++){let n=e*(i+1)+t;c.setXYZ(n,l.x+(c.getX(n)-l.x)*s,l.y+(c.getY(n)-l.y)*s,l.z+(c.getZ(n)-l.z)*s)}}return s}var ny={map:null,table:null},ry={cream:[36,.55,1.03],beige:[31,.46,.92],coffee:[24,.44,.62],blue:[210,.95,1],sage:[120,.2,.8]},iy=[`blue`,`beige`,`coffee`,`cream`,`blue`,`coffee`],ay=Object.keys(ry),oy=[[0,.7,.26],[.2,.8,.4],[.42,.9,.56],[.62,.95,.7],[.8,1,.79],[.92,.8,.89],[1,.6,.95]],sy=(e,t)=>{let n=1;for(;n<oy.length-1&&t>oy[n][0];)n++;let r=oy[n-1],i=oy[n],a=Math.min(1,Math.max(0,(t-r[0])/(i[0]-r[0]))),[o,s,c]=ry[e];return new Z().setHSL(o/360,s*(r[1]+(i[1]-r[1])*a),Math.min(.96,(r[2]+(i[2]-r[2])*a)*c),it)},cy=Object.fromEntries(ay.map(e=>[e,{map:(t,n)=>{let r=(e=>e.r*.3+e.g*.59+e.b*.11)(t.getRGB({r:0,g:0,b:0},it));return t.copy(sy(e,n===`lamp`?Math.max(.94,r):r))},table:Array.from({length:256},(t,n)=>{let r=sy(e,n/255).getRGB({r:0,g:0,b:0},it);return[r.r*255,r.g*255,r.b*255]})}])),ly=0,uy=e=>{let t={...ny};return e===`mix`?(ny.map=(e,t)=>cy[iy[ly++%6]].map(e,t),ny.table=cy[iy[ly++%6]].table):Object.assign(ny,cy[e]??{map:null,table:null}),()=>Object.assign(ny,t)},dy=class{constructor(){this.lists={}}add(e,t,{p:n=[0,0,0],r=[0,0,0],s:i=[1,1,1],mat:a=`solid`,flat:o=!1,top:s}={}){let c=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(c.attributes))[`position`,`normal`].includes(e)||c.deleteAttribute(e);typeof i==`number`&&(i=[i,i,i]),Cv.compose(new X(...n),wv.setFromEuler(Tv.set(...r)),new X(...i)),s&&c.computeBoundingBox();let l=c.attributes.position.count,u=e=>{let t=new Z(e);return ny.map?ny.map(t,a):t},d=u(t),f=s&&u(s),p=new Float32Array(l*3),m=new Z;for(let e=0;e<l;e++){if(m.copy(d),s){let t=c.boundingBox;m.lerp(f,(c.attributes.position.getY(e)-t.min.y)/(t.max.y-t.min.y))}p.set([m.r,m.g,m.b],e*3)}return c.setAttribute(`color`,new ha(p,3)),c.applyMatrix4(Cv),o&&c.computeVertexNormals(),(this.lists[a]??=[]).push(c),this}box(e,t,n,r,i,a,o,s={}){let c=s.round??Math.min(.09,e/4,t/4,n/4),l=c>.012&&Ev.value>.6?new hv(e,t,n,2,c):new wc(e,t,n);return this.add(l,r,{...s,p:[i,a+t/2,o]})}cyl(e,t,n,r,i,a,o,s={}){return this.add(new el(e,t,n,ey(s.seg??32,6)),r,{...s,p:[i,a+n/2,o]})}ball(e,t,n,r,i,a={}){return this.add(new ud(e,ey(a.seg??24,6),ey(a.seg?Math.ceil(a.seg/1.5):16,4)),t,{...a,p:[n,r,i]})}torus(e,t,n,r,i,a,o={}){return this.add(new dd(e,t,ey(o.sides??8,4),ey(o.seg??40,10),o.arc??Math.PI*2),n,{...o,p:[r,i,a]})}tube(e,t,n,r={}){return this.add(ty(e,t,r.end??t,r.seg??18,r.sides??7),n,r)}gable(e,t,n,r,i,a,o,s={}){let c=new rd(new El([new Y(-n/2,0),new Y(n/2,0),new Y(0,t)]),{depth:e,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return c.translate(0,0,-e/2),c.rotateY(Math.PI/2),this.add(c,r,{...s,p:[i,a,o]})}awning(e,t,n,r,i,a,o,s=7){for(let c=0;c<s;c++){let l=i-e/2+e/s*(c+.5),u=c%2?r:n;this.box(e/s,.1,t,u,l,a,o+t/2,{r:[.42,0,0],round:0}),this.cyl(e/s/2,e/s/2,.08,u,l,a-t*.2-.12,o+t*.955,{r:[Math.PI/2,0,0],seg:16})}return this}window(e,t,n,r,i,{frame:a=`#0d1018`,light:o=`#cfe3ff`,bars:s=!0}={}){return this.box(e+.2,t+.2,.14,a,n,r-.1,i,{mat:`metal`}),this.box(e,t,.12,o,n,r,i+.05,{mat:`glow`,round:0}),s&&(this.box(.06,t,.1,a,n,r,i+.1,{round:0}),this.box(e,.06,.1,a,n,r+t/2,i+.1,{round:0})),this}lantern(e,t,n,r=`#bcd4ff`,i=1){return this.cyl(.09*i,.09*i,.7*i,r,e,t-.35*i,n,{mat:`glow`,seg:14}),this.cyl(.13*i,.13*i,.07*i,`#0d1018`,e,t+.35*i,n,{seg:14}),this.cyl(.13*i,.13*i,.07*i,`#0d1018`,e,t-.42*i,n,{seg:14})}build({cast:e=!0,receive:t=!0}={}){let n=new ei;for(let[r,i]of Object.entries(this.lists)){let a=new xs(dv(i),Sv[r]),o=r===`glass`||r===`lamp`||r===`soft`;a.castShadow=e&&!o,a.receiveShadow=t&&!o,r===`glass`&&(a.renderOrder=2),n.add(a)}return n}};function fy(e=7){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}function py(e,t,n,r,i,{color:a=`#2f5a50`,dark:o=`#15302c`,rib:s=`#4f8c7a`,trim:c=`#f0b040`,lift:l=.8,gap:u=.42,glow:d}={}){let f=t.length,p=(e,t,n)=>e+(t-e)*n,m=(e,a,o,s=0)=>{let c=t[e],u=t[(e+1)%f],d=n[e],m=n[(e+1)%f],h=(a+1)/2;return[p(p(c[0],u[0],h),p(d[0],m[0],h),o),r+i*o**1.55+l*Math.abs(a)**3.2*(1-o)**2+s,p(p(c[1],u[1],h),p(d[1],m[1],h),o)]},h=(e,t)=>{let n=[];for(let r=0;r<f;r++)for(let i=0;i<14;i++)for(let a=0;a<7;a++){let o=i/14*2-1,s=(i+1)/14*2-1,c=a/7,l=(a+1)/7,u=[m(r,o,c,e),m(r,s,c,e),m(r,s,l,e),m(r,o,l,e)];for(let e of t?[0,2,1,0,3,2]:[0,1,2,0,2,3])n.push(...u[e])}let r=new ro;return r.setAttribute(`position`,new va(n,3)),r.computeVertexNormals(),r};e.add(h(0,!1),a,{mat:`solid`}),e.add(h(-.16,!0),o,{mat:`matte`});for(let r=0;r<f;r++){let i=t[r],a=t[(r+1)%f],l=n[r],h=n[(r+1)%f],g=Math.hypot(a[0]-i[0],a[1]-i[1]),_=Math.hypot(h[0]-l[0],h[1]-l[1]),v=Math.floor(g/u);for(let t=0;t<=v;t++){let n=(t-v/2)*u,i=Math.abs(n)<=_/2?1:(g/2-Math.abs(n))/(g/2-_/2);if(i<.08)continue;let a=Array.from({length:6},(e,t)=>{let a=t/5*i;return m(r,n/p(g/2,_/2,a),a,.05)});e.tube(a,.075,s,{seg:6,sides:5});let o=a[0];e.ball(.115,c,o[0],o[1],o[2],{seg:7,mat:`metal`})}let y=Array.from({length:13},(e,t)=>m(r,t/12*2-1,0,-.1));e.tube(y,.1,o,{seg:24,sides:6}),d&&e.tube(y.map(([e,t,n])=>[e,t-.15,n]),.03,d,{seg:24,sides:5,mat:`lamp`});let b=t.reduce((e,t)=>e+t[0],0)/f,x=t.reduce((e,t)=>e+t[1],0)/f,S=m(r,-1,0,.12),C=S[0]-b,w=S[2]-x,T=Math.hypot(C,w),E=[[S[0]+C/T*.65,S[1]+.62,S[2]+w/T*.65],[S[0]+C/T*.42,S[1]+.2,S[2]+w/T*.42]];e.tube([...E,...Array.from({length:6},(e,t)=>m(r,-1,t/5,.12))],.15,s,{seg:18,sides:7}),e.ball(.14,c,...E[0],{seg:9,mat:`metal`})}}var my=(e,t,n,r)=>[[e-n/2,t+r/2],[e+n/2,t+r/2],[e+n/2,t-r/2],[e-n/2,t-r/2]],hy=(e,t,n,r,i=0)=>Array.from({length:r},(a,o)=>{let s=i-o/r*Math.PI*2;return[e+Math.cos(s)*n,t+Math.sin(s)*n]}),gy=[`#f2b632`,`#d8921f`,`#ffcf5a`],_y=`#d42a1c`,vy=[`#1f8f74`,`#17705f`,`#35b08c`],yy=(e=0,t=0,n=0)=>new X(e,t,n),by=yy(0,0,1),xy=new En,Sy=(e,t,n)=>{let r=new lr().setFromRotationMatrix(xy.makeBasis(e,t,n));return[r.x,r.y,r.z]},Cy=(e,t,n,r,i,a,o,s=.35)=>e.tube([0,.3,.6,1].map((e,a)=>t.clone().addScaledVector(n,i*e).addScaledVector(r,i*s*[0,.45,.1,.75][a]).toArray()),a,o,{end:a*.12,seg:7,sides:5});function wy(e,{path:t,r:n,back:r,face:i,crown:a,rings:o=80,legs:s=[]}){let c=new fl(t),l=n/.3,u=e=>n*(e<.45?.2+.8*Math.sin(e/.45*Math.PI*.5):1-(e-.45)*.3),d=yy(),f=yy(),p=yy(),m=yy(),h=yy(),g=e=>{c.getPointAt(e,d);let t=c.getTangentAt(e);return f.copy(r(e,t)),f.addScaledVector(t,-f.dot(t)).normalize(),p.crossVectors(t,f),t},_=c.getLength()/o,v=new od(1),y=new tl(1,1,4).translate(0,.5,0);for(let t=0;t<24;t++){let n=t/24,r=(t+1)/24;e.tube([0,.5,1].map(e=>c.getPointAt(n+(r-n)*e)),u(n)*.96,`#b5701a`,{end:u(r)*.96,seg:4,sides:9})}for(let t=0;t<o;t++){let n=(t+.5)/o,r=g(n),i=u(n);for(let n=0;n<10;n++){let a=(n+t%2/2)/10*Math.PI*2,o=Math.cos(a)<-.7;m.copy(f).multiplyScalar(Math.cos(a)).addScaledVector(p,Math.sin(a)),h.copy(d).addScaledVector(m,i*.97),e.add(v,o?`#ffe9c0`:gy[(t+n*2)%3],{p:h.toArray(),r:Sy(r,m,yy().crossVectors(r,m)),s:[_*.95,i*.1,i*.36],mat:o?`solid`:`gloss`})}if(n>.04){let n=i*(t%2?1.15:1.5),a=yy().copy(f).addScaledVector(r,-.55).normalize(),o=p.clone();h.copy(d).addScaledVector(f,i*.85),e.add(y,t%3?_y:`#f0532a`,{p:h.toArray(),r:Sy(yy().crossVectors(a,o),a,o),s:[_*.85,n,i*.16]})}}{let t=g(.001).clone().negate(),n=f.clone(),r=d.clone();for(let i=0;i<13;i++){let a=(i/12-.5)*1.9;Cy(e,r,t.clone().multiplyScalar(Math.cos(a)).addScaledVector(n,Math.sin(a)).addScaledVector(p,(i%3-1)*.18),n,l*(.75+i%4*.13),.085*l,vy[i%3],i%2?.3:-.25)}}for(let[t,r,i]of s){g(t);let a=d.clone().addScaledVector(p,r*u(t)*.8),o=a.clone().addScaledVector(p,r*n*1.1).addScaledVector(f,n*.35),s=o.clone().addScaledVector(i,n*1.7).addScaledVector(p,r*n*.2);e.tube([a,o,s],n*.42,gy[0],{end:n*.25,seg:8,sides:7,mat:`gloss`});let l=c.getTangentAt(t);for(let t=-1;t<3;t++){let r=t<2?l.clone().addScaledVector(p,t*.7):l.clone().negate();e.tube([s,s.clone().addScaledVector(r,n*.5).addScaledVector(i,-n*.18),s.clone().addScaledVector(r,n*.95).addScaledVector(i,n*.2)],n*.17,vy[2],{end:n*.04,seg:5,sides:5})}for(let t=0;t<3;t++)Cy(e,o,f.clone().addScaledVector(l,-.4-t*.5).normalize(),l,n*1.8,n*.16,vy[t])}let b=i.clone().normalize(),x=a.clone().addScaledVector(b,-a.dot(b)).normalize(),S=yy().crossVectors(b,x),C=c.getPointAt(1),w=Sy(b,x,S),T=(e,t,n)=>C.clone().addScaledVector(b,e*l).addScaledVector(x,t*l).addScaledVector(S,n*l),E=(e,t,n)=>yy().addScaledVector(b,e).addScaledVector(x,t).addScaledVector(S,n).normalize(),D=(t,n,r,i,a,o=[1,1,1],s=`gloss`)=>e.ball(t*l,n,...T(r,i,a).toArray(),{s:o,r:w,seg:14,mat:s}),O=(t,n,r,i,a=`solid`)=>e.tube(t.map(e=>T(...e)),n*l,i,{end:r*l,seg:10,sides:6,mat:a});D(.36,gy[0],.18,.05,0,[1.25,.9,.9]),D(.24,gy[2],.62,.07,0,[1.5,.62,.95]),D(.2,gy[1],.5,-.24,0,[1.7,.42,.85]),D(.2,`#8f1414`,.5,-.09,0,[1.5,.5,.8],`solid`),O([[.4,-.12,0],[.7,-.1,0],[.98,0,0]],.07,.03,`#ff5a4a`),D(.12,_y,.92,.2,0,[.9,.9,1.5]);for(let t of[-1,1]){D(.11,`#ffffff`,.38,.25,t*.2),D(.06,`#120c10`,.46,.27,t*.25),O([[.2,.32,t*.24],[.4,.42,t*.22],[.58,.32,t*.18]],.06,.03,`#17705f`),D(.05,`#5a1410`,1,.22,t*.1),O([[.1,.3,t*.16],[-.12,.62,t*.24],[-.48,.8,t*.3],[-.72,1.08,t*.26]],.075,.02,`#2a1a1c`),O([[-.2,.68,t*.26],[-.2,.92,t*.36]],.045,.015,`#2a1a1c`),O([[.92,.16,t*.16],[1.2,.3,t*.36],[1.12,.78,t*.42],[1.36,1.12,t*.34],[1.24,1.36,t*.36]],.045,.016,`#ffd25a`,`gloss`);for(let[e,n]of[[.88,-.02],[.72,-.03],[.56,-.03]])D(.04,`#fffdf2`,e,n,t*.14,[.7,1.5,.7]);for(let n=0;n<9;n++){let r=-.9+n*.3;Cy(e,T(-.02,.1+r*.1,t*.2),E(-.9,r*.95,t*.55),x,l*(.8+n%3*.16),.09*l,vy[n%3],n%2?.3:-.2)}for(let n=0;n<3;n++)Cy(e,T(.42-n*.16,-.3,t*.08),E(.1-n*.3,-1,t*.25),b,l*.55,.065*l,vy[n],.3)}}function Ty(e,t,n,r,i=9){for(let a=0;a<i;a++){let o=-t/2+a*t/(i-1),s=r*(.8+a%3*.16);for(let t of[-1,1])e.ball(s,a%2?`#e8f0fa`:`#c3d6ee`,o,n+s*.5,t*r*.35,{s:[1.1,.85,.6],seg:12}),e.torus(s*.6,s*.1,`#6f9bd0`,o,n+s*.6,t*r*.88,{seg:16,sides:5,arc:5}),e.torus(s*.28,s*.09,`#6f9bd0`,o+s*.06,n+s*.56,t*r*.94,{seg:12,sides:5,arc:5})}}function Ey(e,t,n=1,r=90){wy(e,{path:[[3,1.75,0],[2.85,1,0],[2.35,.5,.08],[1.85,.9,.05],[1.5,1.65,0],[.95,1.75,0],[.6,1,-.05],[.15,.5,0],[-.35,.95,.05],[-.7,1.7,0],[-1.3,1.75,0],[-1.65,1,0],[-2.15,.5,.08],[-2.8,.7,.12],[-3.1,1.4,.05],[-2.85,2.15,0],[-2.3,2.4,0]].map(([e,r,i])=>yy(e*n,t+r*n,i*n)),r:.3*n,rings:r,face:yy(1,.12,0),crown:yy(0,1,0),legs:[[.2,1,yy(0,-1,0)],[.23,-1,yy(0,-1,0)],[.71,1,yy(0,-1,0)],[.74,-1,yy(0,-1,0)]],back:(e,t)=>{let n=Math.PI*Math.min(1,Math.max(0,(e-.74)/.12));return yy().crossVectors(t,by).normalize().multiplyScalar(Math.cos(n)).addScaledVector(by,Math.sin(n))}}),Ty(e,6*n,t,.26*n,13),e.ball(.2*n,`#ffe08a`,-.95*n,t+2.75*n,0,{mat:`lamp`,seg:16});for(let r=0;r<7;r++){let i=r*.9;Cy(e,yy(-.95*n,t+2.75*n,0),yy(Math.cos(i),Math.sin(i),0),yy(-Math.sin(i),Math.cos(i),0),.42*n,.06*n,`#ff6a2c`)}}function e2(e,t,n,r,i,a,o,s=1){let c=Array.from({length:26},(e,o)=>{let c=o/25,l=s*(c*Math.PI*5+Math.PI*.5),u=a+(c>.94?.16:0);return yy(t+Math.cos(l)*u,r+(i-r)*c,n+Math.sin(l)*u)}),l=yy(),u=c.at(-1);wy(e,{path:c,r:o,rings:64,face:yy((Math.sign(u.x-t)||1)*.25,.05,1),crown:yy(0,1,0),legs:[[.5,1,yy(0,-1,0)],[.85,1,yy(0,-1,0)]],back:e=>(new fl(c).getPointAt(e,l),yy(l.x-t,0,l.z-n))})}var t2={night:{needles:[`#1f8f78`,`#2ba58a`,`#17705f`,`#3cc0a0`],snow:.16,balls:[`#ff4fb8`,`#ffd36a`,`#8f6bff`,`#35e6ff`],lights:[`#ffd98a`,`#ff7fd0`,`#7ce9ff`],chain:`#ffc47a`,star:`#ffe08a`,gifts:[[`#ff4fb8`,`#fff0c0`],[`#7c55c8`,`#7ce9ff`],[`#2ba6a4`,`#ffd36a`],[`#ff9a5a`,`#fff`]]},cosy:{needles:[`#5f8f72`,`#74a384`,`#4c7a60`,`#8db89a`],snow:.2,balls:[`#a9d2f5`,`#f3e6d2`,`#b98a63`,`#dff0ff`],lights:[`#ffe2ae`,`#fff1d6`,`#ffd48f`],chain:`#ffe2b0`,star:`#ffe6a8`,gifts:[[`#a9d2f5`,`#fffaf0`],[`#c9a27c`,`#fff3e0`],[`#f3e6d2`,`#9a6b48`],[`#8a5f42`,`#cfe6fb`]]}};function n2(e=5,t=`night`){let n=new ei,r=t2[t],i=new dy,a=fy(8),o=e*.3,s=ny.map;ny.map=null;let c=e=>o*(1-e)**.86+.05;i.cyl(e*.03,e*.04,e*.2,t===`cosy`?`#d9b8a4`:`#5a3550`,0,0,0,{seg:12}),i.cyl(e*.09,e*.075,e*.09,r.balls[1],0,0,0,{seg:26,mat:`gloss`}),i.add(new tl(o*.72,e*.78,20),r.needles[2],{p:[0,e*.54,0],mat:`matte`});let l=[70,62,54,46,38,30,21,12],u=l.reduce((e,t)=>e+t,0)*3,d=new ac(new tl(.5,1,5).rotateX(Math.PI/2).translate(0,0,.5),new Sd({roughness:.7}),u),f=new En,p=new nn,m=new lr(0,0,0,`YXZ`),h=new X,g=new X,_=new Z,v=new Z(`#f4faff`),y=0;for(let t=0;t<8;t++)for(let n=0;n<3;n++)for(let i=0;i<l[t];i++){let o=(t+n*.3)/8,s=(i+n*.33+a()*.5)/l[t]*Math.PI*2,u=c(o)*(1.08-n*.13),b=u*.62+e*.03;h.set(Math.sin(s)*(u-b*.8),e*(.17+o*.8)+e*.03,Math.cos(s)*(u-b*.8)),p.setFromEuler(m.set(.42+a()*.22-o*.1,s,0)),g.set(e*.034,e*.02,b),d.setMatrixAt(y,f.compose(h,p,g)),d.setColorAt(y++,_.set(r.needles[Math.floor(a()*4)]).lerp(v,a()<r.snow?.6+a()*.35:0))}d.castShadow=d.receiveShadow=!0,n.add(d);let b=(t,n,r=1.06)=>[Math.sin(n)*c(t)*r,e*(.17+t*.8),Math.cos(n)*c(t)*r];for(let t=0;t<40;t++){let n=.02+t/40*.86,[a,o,s]=b(n,t*2.39996,1.02),c=e*(.024-n*.009);i.ball(c,r.balls[t%4],a,o-c,s,{seg:12,mat:`gloss`}),i.cyl(c*.3,c*.3,c*.4,`#fff3d8`,a,o-c*.12,s,{seg:7,mat:`metal`})}i.tube(Array.from({length:90},(e,t)=>{let n=t/89*.95;return b(n,n*34,1+.03*Math.sin(t*1.7))}),e*.006,r.chain,{mat:`lamp`,seg:260,sides:4});{let t=new El;for(let n=0;n<10;n++){let r=n/10*Math.PI*2+Math.PI/2,i=e*(n%2?.03:.07);t[n?`lineTo`:`moveTo`](Math.cos(r)*i,Math.sin(r)*i)}i.add(new rd(t,{depth:e*.012,bevelEnabled:!0,bevelSize:e*.006,bevelThickness:e*.006,bevelSegments:1}),r.star,{p:[0,e*1.02,-e*.006],mat:`lamp`})}[[.8,.25,.17,.12],[.45,.95,.14,.16],[-.5,.9,.18,.11],[-.95,.3,.13,.13],[.05,1.1,.11,.08],[.7,-.75,.16,.12],[-.7,-.75,.15,.15]].forEach(([t,n,a,s],c)=>{let[l,u]=r.gifts[c%4],d=a*e,f=s*e,p=t*o,m=n*o;i.box(d,f,d,l,p,0,m,{round:.02}),i.box(d*1.02,f*1.01,d*.16,u,p,0,m,{round:0}),i.box(d*.16,f*1.01,d*1.02,u,p,0,m,{round:0});for(let e of[-1,1])i.torus(d*.13,d*.035,u,p+e*d*.12,f+d*.09,m,{r:[0,0,e*.5],seg:12,sides:5})}),n.add(i.build());let x=r.lights.map((t,r)=>{let i=new dy;for(let n=0;n<34;n++){let a=(n*3+r)/102*.93;i.ball(e*.0085,t,...b(a,(n*3+r)*1.13,1.1),{seg:6,mat:`lamp`})}let a=i.build({cast:!1}).children[0];return a.material=Sv.lamp.clone(),n.add(a),a.material}),S=0;return ny.map=s,{root:n,party(){S=6},update(e,t=.016){S=Math.max(0,S-t),x.forEach((t,n)=>t.color.setScalar(S?1+2.6*Math.max(0,Math.sin(e*11+n*2.1)):1.5+1.1*Math.sin(e*1.9+n*2.1)))}}}var r2=`https://fearlessturtle.github.io`,i2={name:`Milena Larissa Ünal`,intro:`I build software, from neural signal analysis to sports games. This is my house: come in, look around, or go skating on the lake.`,cvUrl:r2+`/cv.pdf`,links:[{label:`GitHub`,url:`https://github.com/fearlessturtle`},{label:`LinkedIn`,url:`https://www.linkedin.com/in/milena-larissa-%C3%BCnal-876092424`},{label:`Email`,url:`mailto:milenalarissaunal@gmail.com`}]},a2=[{id:`neuroscope`,title:`NeuroScope`,kind:`Research software`,color:`#2f6bff`,app:r2+`/neuroscope/index.html`,summary:`Records, analyses and visualizes neural signals.`,text:[`NeuroScope opens recordings from the Cortical Labs CL1, Open Ephys, Mentalab Explore, EDF, CSV and NumPy, and treats them all the same way: signal cleaning, spectra, spikes, bursts, connectivity and interactive 3D views.`,`You can explore the results inside a 3D laboratory, with Pixel the cat as your guide.`],points:[`A case study on public EEG from 30 people found the expected rise in alpha power with closed eyes in all 30, by a median of 8.8 dB.`,`Six learning experiments on simulated networks, each with a control group.`,`Every recording is marked as synthetic, simulated, recorded or of unknown origin.`],tech:[`Python`,`Streamlit`,`3D`,`Signal processing`],images:[{src:r2+`/images/neuroscope-world.webp`,alt:`The NeuroScope 3D laboratory, with Pixel the cat over an electrode array`},{src:r2+`/images/neuroscope-teach.webp`,alt:`A simulated network plays the double-slit game`},{src:r2+`/images/neuroscope-dashboard.webp`,alt:`The NeuroScope dashboard with a synthetic recording`}],links:[{label:`See the code`,url:`https://github.com/fearlessturtle/NeuroScope`}]},{id:`sports-manager`,app:r2+`/sports-manager/index.html`,title:`Sports Manager`,kind:`Team project`,color:`#b9ecdc`,summary:`A manager game for football and basketball teams.`,text:[`Pick a team, train it, choose the tactics and play through a league. The fixtures, the matches and the standings are all simulated.`],points:[`Football and basketball run on the same core, so another sport can be added beside them.`,`Save a season and come back to it later.`],tech:[`Java`,`JavaFX`,`JUnit`],images:[],links:[{label:`See the code`,url:`https://github.com/fearlessturtle/216project`}]},{id:`exam-scheduler`,app:r2+`/exam-scheduler/index.html`,title:`Exam Scheduler`,kind:`Team project`,color:`#c9bbf7`,summary:`Finds an exam timetable in which nobody has two exams at once.`,text:[`A desktop app that imports students, courses and classrooms, then searches for a timetable that respects every rule. It treats the timetable as a constraint satisfaction problem and solves it by backtracking.`],points:[`No student sits two exams at the same time.`,`No classroom hosts two exams at once, or more students than it has seats.`,`Shows the result by calendar, classroom, course or student.`],tech:[`Java`,`JavaFX`,`SQLite`,`Constraint solving`],images:[],links:[{label:`See the code`,url:`https://github.com/haxala1r/se302`}]},{id:`conscious-machine`,app:r2+`/player-piano/`,title:`The Conscious Machine`,kind:`Interdisciplinary research and creative technology`,color:`#5b1220`,summary:`Can a machine dream? A clockwork girl plays the piano in the dark.`,text:[`An interactive piece about artificial intelligence, consciousness and music. Listen to her, ask her something, or sit down and play yourself.`,`It asks whether a machine can ever feel what it does, or only behave as if it did. It is a question, not an answer.`],points:[`Reads theories of mind side by side, the disputed ones too, and lists its sources.`,`Punch your name into a paper roll and hear how it sounds.`,`In English and Turkish.`],tech:[`JavaScript`,`three.js`,`Blender`,`Web Audio`,`MIDI`],images:[{src:r2+`/images/conscious-machine.webp`,alt:`A clockwork girl in a white lace gown plays an old piano by candlelight`}],links:[{label:`See the code`,url:`https://github.com/fearlessturtle/player-piano`}]}],o2=[{artist:`Britney Spears`,title:`Gimme More`,file:`gimme_more.mp4`,youtube:`elueA2rofoo`},{artist:`Britney Spears`,title:`Criminal`,file:`criminal.mp4`,youtube:`s6b33PTbGxk`},{artist:`Britney Spears`,title:`Oops!... I Did It Again`,file:`oops_i_did_it_again.mp4`,youtube:`CduA0TULnow`},{artist:`Britney Spears`,title:`...Baby One More Time`,file:`baby_one_more_time.mp4`,youtube:`C-u5WLJ9Yk4`},{artist:`Kirill Richter`,title:`In Memoriam`,file:`in_memoriam.mp4`,youtube:`XWC4u5TlF-E`}],s2=`Consolas, "Cascadia Code Variable", monospace`,c2=(e,t,n,r)=>{let i=e.getImageData(0,0,t,n),a=i.data;for(let e=0;e<a.length;e+=4)if(a[e+3]){let t=r[a[e]*77+a[e+1]*151+a[e+2]*28>>8];a[e]=t[0],a[e+1]=t[1],a[e+2]=t[2]}e.putImageData(i,0,0)};function l2(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);n(i,e,t),ny.table&&c2(i,e,t,ny.table);let a=new bc(r);return a.colorSpace=it,a.anisotropy=8,a}var u2=(e,t,n,r=1,i={})=>new xs(new sd(t,n),new ls({map:e,color:new Z(r,r,r),...i})),d2=(e,t,n)=>{let r=e.createLinearGradient(0,0,0,t);return n.forEach((e,t)=>r.addColorStop(t/(n.length-1),e)),r},f2=l2(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let e=0;e<=8;e++)t.addColorStop(e/8,`rgba(255,255,255,${(1-e/8)**2.2})`);e.fillStyle=t,e.fillRect(0,0,128,128)});function p2(e,t,n,r,[i,a,o],[s,c]=[0,0],l=.5){let u=u2(f2,n,r,1,{blending:2,transparent:!0,depthWrite:!1});return u.material.color.set(t),ny.map&&ny.map(u.material.color,`lamp`),u.material.color.multiplyScalar(l),u.position.set(i,a,o),u.rotation.set(s,c,0,`YXZ`),u.renderOrder=3,e.add(u),u}var m2=(e,t=700,n=460)=>l2(t,n,r=>{let i=fy(e*13+5);r.fillStyle=d2(r,n,e===1?[`#ffb3a6`,`#ffc79a`,`#ff9f8f`]:e===3?[`#ffc3a0`,`#ffb0b8`,`#c98ad0`]:[`#ffcf83`,`#ffdf9f`,`#f6a25c`]),r.fillRect(0,0,t,n);let a=(e,i,a,o=`255,250,215`)=>{let s=r.createRadialGradient(e,i,0,e,i,a);s.addColorStop(0,`rgba(${o},.95)`),s.addColorStop(1,`rgba(${o},0)`),r.fillStyle=s,r.fillRect(0,0,t,n)};if(e===0){r.fillStyle=`#d98a55`,r.fillRect(0,n*.66,t,n*.34),r.fillStyle=`#a95d47`;for(let e=0;e<7;e++)r.fillRect(e*t/7+3,n*.7,t/7-6,n*.3);r.fillStyle=`#fff0cf`,r.fillRect(0,n*.64,t,10),r.fillStyle=`#b8684e`;for(let e of[.22,.42]){r.fillRect(t*.08,n*e,t*.55,8);for(let a=0;a<13;a++){r.fillStyle=[`#ff8fb3`,`#fff3dc`,`#7fd6c8`,`#a78be8`,`#e8624f`][a%5];let o=14+i()*26;r.fillRect(t*(.09+a*.041),n*e-o,15,o)}r.fillStyle=`#b8684e`}r.fillStyle=`#efe6f4`,r.fillRect(t*.76,n*.22,t*.15,n*.62),r.fillStyle=`#6d4a68`,r.fillRect(t*.775,n*.32,5,50),r.fillStyle=`#7a3a4a`,r.fillRect(t*.42,n*.56,60,36);for(let e of[.25,.5])r.strokeStyle=`#7a3a4a`,r.lineWidth=4,r.beginPath(),r.moveTo(t*e,0),r.lineTo(t*e,n*.1),r.stroke(),a(t*e,n*.13,110)}else if(e===1){r.fillStyle=`#ffe9dc`,r.fillRect(0,n*.24,t*.7,9);for(let e=0;e<15;e++){r.fillStyle=[`#ff7fae`,`#fff`,`#8fd8e8`,`#b89bf0`][e%4];let a=20+i()*34;r.fillRect(t*(.03+e*.044),n*.24-a,18,a)}r.fillStyle=`#c9577f`,r.beginPath(),r.roundRect(t*.12,n*.62,t*.6,n*.5,40),r.fill(),r.fillStyle=`#ffe3ee`;for(let e of[.17,.35])r.beginPath(),r.roundRect(t*e,n*.5,t*.16,n*.17,24),r.fill();r.fillStyle=`#d96a86`;for(let e=0;e<6;e++)r.fillRect(t*.82+e*21,0,15,n);a(t*.76,n*.38,150)}else if(e===3){r.fillStyle=`#7a4a9c`,r.fillRect(0,n*.7,t,n*.3),a(t*.72,n*.3,230),r.fillStyle=`#2a1840`,r.beginPath(),r.moveTo(t*.16,n*.62),r.lineTo(t*.72,n*.62),r.lineTo(t*.66,n*.2),r.quadraticCurveTo(t*.4,n*.3,t*.18,n*.5),r.fill(),r.fillRect(t*.14,n*.6,t*.62,n*.1);for(let e of[.2,.45,.7])r.fillRect(t*e,n*.68,12,n*.3);r.fillStyle=`#fff`,r.fillRect(t*.62,n*.635,t*.12,8)}else r.fillStyle=`#c0745a`,r.fillRect(t*.1,n*.55,t*.8,n*.45),a(t*.5,n*.3,260);r.fillStyle=`rgba(46,96,74,.9)`;for(let e=0;e<3;e++){let a=t*(.03+e*.44);for(let e=0;e<12;e++)r.beginPath(),r.ellipse(a+i()*50,n*.93-i()*90,9,27,i()*3,0,7),r.fill()}}),h2=(e,t,n=5)=>l2(e,t,r=>{let i=fy(n);r.fillStyle=d2(r,t,[`#04040f`,`#090a24`,`#141543`,`#23245f`]),r.fillRect(0,0,e,t);for(let n=0;n<300;n++){let n=.8+i()**4*4;r.fillStyle=`rgba(225,232,255,${.15+i()*.6})`,r.beginPath(),r.arc(i()*e,i()*t*.8,n,0,7),r.fill()}let a=r.createLinearGradient(0,t*.74,0,t*.9);a.addColorStop(0,`#2f5fae`),a.addColorStop(1,`#6fa4e6`);for(let[n,i,o]of[[.7,`#5b66b4`,.025],[.755,a,.004],[.87,`#a9b6ee`,.03],[.93,`#d3dcff`,.03]]){r.fillStyle=i,r.beginPath(),r.moveTo(0,t);for(let i=0;i<=e;i+=8)r.lineTo(i,t*(n+Math.sin(i/e*9+n*30)*o+Math.sin(i/e*23+n*12)*o*.4));r.lineTo(e,t),r.fill()}}),g2=(e=[`#c08a62`,`#b57c56`,`#cf9b70`,`#a96f4d`])=>l2(1024,1024,t=>{let n=Math.SQRT1_2,r=256*n*8,i=fy(4),a=Array.from({length:128},()=>i());t.scale(1024/r,1024/r),t.fillStyle=`#7d4c35`,t.fillRect(0,0,r,r);let o=(n,r,i,o)=>{t.save(),t.translate(n,r),t.rotate(i),t.fillStyle=e[Math.floor(a[o]*4)],t.fillRect(1.5,1.5,253,61);for(let e=0;e<10;e++){let n=(a[o]*97+e*.37)%1,r=(a[o]*53+e*.61)%1;t.fillStyle=`rgba(80,40,22,${n*.14})`,t.fillRect(4+n*90,4+r*54,60+r*100,1.5)}t.restore()};for(let e=-10;e<30;e++)for(let t=-2;t<6;t++){let r=t*256*n*2,i=e*64/n,a=((t+4)%4*16+(e+16)%16)*2;o(r,i,Math.PI/4,a),o(r+256*n*2,i,Math.PI/4*3,a+1)}}),_2={x:2.5,z:.5,rx:15.5,rz:13,reach:3},v2=(e,t)=>Math.hypot((e-_2.x)/_2.rx,(t-_2.z)/_2.rz),y2=(e,t=1)=>[_2.x+Math.cos(e)*_2.rx*t,_2.z+Math.sin(e)*_2.rz*t],b2=Math.PI/2,x2=`#eef2ff`,S2=`#c9501f`,C2=`#981712`,w2=`#f5e2c0`,T2=`#756a66`,E2=`#9a7a5c`,e4=`#2f6f5c`,t4=`#2c1512`,n4=`#ffc23d`,r4=`#ff5236`,i4=`#ffcf57`,a4=`#ff8a3c`,o4=`#ffbe78`,s4=`#9be8b0`,c4=(e,t,n,r,i=1)=>{e.cyl(.17*i,.18*i,.025,`#fffaf2`,t,n,r,{s:[1.15,1,.95],seg:18,mat:`gloss`}),e.ball(.075*i,`#ffb52e`,t+.02,n+.035,r,{s:[1,.6,1],seg:12,mat:`gloss`})},l4=e=>{e.cyl(.36,.24,.05,`#fdf3f8`,0,0,0,{seg:30,mat:`gloss`}),e.torus(.33,.014,`#f3a6c8`,0,.052,0,{r:[Math.PI/2,0,0],mat:`gloss`})},u4=(e,t,n,r,i=`#ffd98c`)=>{for(let a=0;a<r;a++){let r=a*2.4,o=n*(.35+.65*(a*7%10)/10);e.tube(Array.from({length:7},(e,n)=>[Math.cos(r+n*.9)*o,t+a*3%5*.018+n%2*.02,Math.sin(r+n*.9)*o]),.017,a%3?i:`#ffe6ab`,{seg:14,sides:5})}},d4={eggs(e){e.box(.56,.14,.34,`#c9b6e8`,0,0,0,{round:.04});for(let t=0;t<6;t++)e.ball(.075,t%2?`#fff4e8`:`#ffd9c4`,-.17+t%3*.17,.17,t<3?-.08:.08,{s:[1,1.25,1],seg:12})},milk(e){e.box(.24,.42,.24,`#ffffff`,0,0,0,{round:.02}),e.box(.245,.16,.245,`#8fd3f5`,0,.12,0,{round:.02}),e.gable(.24,.12,.24,`#ffffff`,0,.42,0),e.box(.2,.06,.03,`#8fd3f5`,0,.53,0)},cake(e,t){t||l4(e),e.cyl(.24,.24,.2,`#fff4ea`,0,.05,0,{seg:28}),e.cyl(.245,.245,.04,`#ff9fbf`,0,.13,0,{seg:28}),e.cyl(.25,.25,.035,`#fffafc`,0,.24,0,{seg:28});for(let t=0;t<6;t++){let n=t*1.047;e.add(new tl(.05,.1,10),`#ff3f6c`,{p:[Math.cos(n)*.15,.32,Math.sin(n)*.15],mat:`gloss`})}},juice(e){e.cyl(.12,.1,.34,`#ffb23f`,0,0,0,{mat:`gloss`,seg:18}),e.cyl(.12,.12,.05,`#fff3d6`,0,.34,0,{seg:18}),e.tube([[.03,.2,0],[.06,.45,0],[.13,.5,0]],.016,`#ff6fa8`,{seg:8}),e.torus(.07,.022,`#ff9a2e`,-.1,.38,.02,{r:[0,.4,0]})},friedEggs(e,t){t||l4(e),c4(e,-.1,.055,.03),c4(e,.12,.06,-.05);for(let t=0;t<5;t++)e.ball(.022,`#58b57c`,Math.cos(t*2)*.22,.07,Math.sin(t*2)*.2,{seg:6})},spaghetti(e,t){t||l4(e),u4(e,.08,.22,16),e.ball(.13,`#e0402f`,0,.17,0,{s:[1.15,.45,1.1],seg:14,mat:`gloss`});for(let[t,n]of[[-.05,.03],[.07,-.03],[.01,.08]])e.ball(.045,`#8f4a32`,t,.24,n,{seg:9});e.ball(.04,`#4fae66`,.02,.27,-.01,{s:[1.6,.4,1],seg:8})},empty(e){l4(e)},fork(e){e.box(.022,.3,.014,`#f4f6fb`,0,-.3,0,{mat:`gloss`,round:0}),e.box(.075,.03,.014,`#f4f6fb`,0,-.33,0,{mat:`gloss`,round:0});for(let t of[-.03,0,.03])e.box(.014,.1,.012,`#f4f6fb`,t,-.42,0,{mat:`gloss`,round:0})},clothes(e){e.box(.78,.3,.5,`#e8c39a`,0,-.05,0,{round:.08});for(let t=0;t<5;t++)e.box(.8,.02,.52,`#c99a6c`,0,0+t*.05,0,{round:0});[[`#ff9fc8`,-.18],[`#fff4fa`,.03],[`#9fd8f2`,.2]].forEach(([t,n],r)=>e.box(.22,.14+r*.03,.4,t,n,.22,0,{round:.05,mat:`cloth`}))},skates(e){for(let t of[-1,1]){let n=t*.15;e.box(.18,.26,.17,`#ffffff`,n,.12,-.06,{round:.04}),e.box(.18,.13,.36,`#ffffff`,n,.05,.03,{round:.05}),e.box(.17,.035,.36,`#7a4f8f`,n,.02,.03);for(let t=0;t<3;t++)e.box(.12,.018,.02,`#ff8fd0`,n,.2+t*.05,.035);e.box(.02,.03,.42,`#e2f7ff`,n,-.06,.03,{mat:`metal`,round:0});for(let t of[-.08,.14])e.box(.022,.07,.04,`#e2f7ff`,n,-.04,t,{mat:`metal`,round:0})}},book(e){e.box(.34,.07,.46,`#4f68c8`,0,0,0,{round:.02}),e.box(.31,.05,.44,`#fff6e4`,.015,.012,0,{round:0})}},f4=(e,t)=>{let n=new dy;d4[e](n,t);let r=n.build({cast:!1});return r.name=e,r},p4=Math.PI/2,m4=10.4,h4=`#d9effc`,g4=`#5fa8dc`,_4=`#7fc0ec`,v4=`#c4e4f8`,y4=`#d5e8f4`,b4=`#173a5c`,x4=`#e4f7ff`,S4={x0:9.5,x1:11.6,z0:-.4,z1:5.9,up:4.6},C4=(e,t,n=Math.min(.5,e*.24))=>[[-e/2,0],[e/2,0],[e/2,t-n],[e/2-n,t],[-e/2+n,t],[-e/2,t-n]],w4=(e,t,n,r=1)=>{let i=new ld(new El(C4(t,n).map(e=>new Y(...e)))),a=i.attributes.position,o=i.attributes.uv;for(let e=0;e<a.count;e++)o.setXY(e,a.getX(e)/t+.5,a.getY(e)/n);return new xs(i,new ls({map:e,color:new Z(r,r,r)}))},T4=(e,t,n,r)=>{let i=(e,i)=>C4(n+e,r+e/2).concat([C4(n+e,r+e/2)[0]]).map(([e,n])=>t(e,n,i));for(let[t,n,r,a,o]of[[.2,.04,.13,h4,`gloss`],[.02,.15,.025,x4,`lamp`]]){let s=i(t,n);for(let t=1;t<6;t++)e.tube([s[t],s[t+1]],r,a,{seg:1,sides:6,mat:o}),e.ball(r,a,...s[t],{seg:8,mat:o})}},E4=(e,t,n,r=.3)=>{let i=new El([[-e/2,0],[e/2,0],[e/2,t],[-e/2,t]].map(e=>new Y(...e)));for(let[e,t,r,a]of n)i.holes.push(new Tl(C4(r,a).map(([n,r])=>new Y(e+n,t+r)).reverse()));return new rd(i,{depth:r,bevelEnabled:!1})},e3=(e,t,n,r,i)=>{let a=uy(`sage`),o=2.3*i;e.cyl(.52*i,.6*i,.34*i,h4,t,n,r,{seg:30,mat:`gloss`}),e.torus(.53*i,.03*i,x4,t,n+.35*i,r,{r:[p4,0,0],mat:`lamp`}),e.cyl(.47*i,.47*i,o,`#fff`,t,n+.34*i,r,{seg:30,mat:`glass`}),e.cyl(.52*i,.5*i,.2*i,h4,t,n+.34*i+o,r,{seg:30,mat:`gloss`}),e.cyl(.4*i,.4*i,.02,x4,t,n+.31*i+o,r,{mat:`lamp`,seg:24}),e.cyl(.4*i,.42*i,.2*i,`#5b9fd2`,t,n+.34*i,r,{seg:20});for(let a=0;a<13;a++){let o=a*2.4,s=(.14+a%4*.07)*i,c=(.55+a*5%7*.19)*i;e.tube([[t,n+.5*i,r],[t+Math.cos(o)*s*.4,n+.5*i+c*.7,r+Math.sin(o)*s*.4],[t+Math.cos(o)*s,n+.5*i+c,r+Math.sin(o)*s]],.018*i,`#4d95cb`,{seg:4,sides:4}),e.ball(.15*i,a%3?`#79bdec`:`#c3e6fb`,t+Math.cos(o)*s,n+.5*i+c,r+Math.sin(o)*s,{s:[1,.32,.62],r:[.4,-o,.3],seg:8})}a()},t3=(e,t)=>{let n=uy(null),r=g2([`#a97c57`,`#b98a63`,`#c79a72`,`#9d714e`]);n(),r.wrapS=r.wrapT=al,r.repeat.set(e/5.2,t/5.2);let i=new xs(new sd(e,t),new Sd({map:r,roughness:.55}));return i.rotation.x=-p4,i.receiveShadow=!0,i.userData.floor=!0,i},n3=(e,t)=>{let n=l2(512,512,n=>{n.fillStyle=e,n.fillRect(0,0,512,512);let r=(e,r,i,a)=>{n.strokeStyle=t,n.lineWidth=4,n.strokeRect(e,r,i,a),n.strokeStyle=`rgba(255,255,255,.55)`,n.lineWidth=2,n.strokeRect(e+5,r+5,i-10,a-10),n.fillStyle=t;for(let[t,o]of[[18,18],[i-18,18],[18,a-18],[i-18,a-18]])n.beginPath(),n.arc(e+t,r+o,3.5,0,7),n.fill()};r(0,0,256,512),r(256,0,256,200),r(256,200,256,312),n.fillStyle=t;for(let e=0;e<6;e++)n.fillRect(300,60+e*15,168,6)});return n.wrapS=n.wrapT=al,n},r3=(e,t,n,r=3.2)=>{let i=e.clone();i.repeat.set(t/r,n/r),i.needsUpdate=!0;let a=new xs(new sd(t,n),new Cd({map:i}));return a.receiveShadow=!0,a},i3=(e,t,n=h4,r=1.1)=>{e(t,r,.06,n,0,0,.03,{mat:`gloss`}),e(t,.06,.05,x4,0,r,.05,{mat:`lamp`,round:0}),e(t,.16,.1,`#5b9fd2`,0,0,.05);let i=Math.max(1,Math.round(t/1.6));for(let n=1;n<i;n++)e(.025,r,.01,`#6aa9d8`,-t/2+n*t/i,0,.065,{round:0})},a3=(e,t=512,n=320)=>l2(t,n,r=>{let i=fy(e*7+3);r.fillStyle=`#0a2742`,r.fillRect(0,0,t,n),r.strokeStyle=`rgba(140,210,250,.16)`,r.lineWidth=1;for(let e=0;e<t;e+=32)r.beginPath(),r.moveTo(e,0),r.lineTo(e,n),r.stroke();for(let e=0;e<n;e+=32)r.beginPath(),r.moveTo(0,e),r.lineTo(t,e),r.stroke();if(r.strokeStyle=`#a8e2ff`,r.fillStyle=`#c9eeff`,r.lineWidth=4,e%5==0)for(let e=0;e<5;e++){r.globalAlpha=1-e*.12,r.beginPath();for(let i=0;i<=t;i+=3){let a=i/t*Math.PI*2;r.lineTo(i,n*(.16+e*.17)+Math.sin(a*(3+e*2))*9+Math.sin(a*(11+e))*6+Math.sin(a*2+e)**9*26)}r.stroke()}else if(e%5==1)for(let e=0;e<t;e+=16){let i=e/t*Math.PI*4,a=n/2+Math.sin(i)*n*.32,o=n/2-Math.sin(i)*n*.32;r.globalAlpha=.5,r.lineWidth=3,r.beginPath(),r.moveTo(e,a),r.lineTo(e,o),r.stroke(),r.globalAlpha=1;for(let t of[a,o])r.beginPath(),r.arc(e,t,7,0,7),r.fill()}else if(e%5==2){let e=Array.from({length:26},()=>{let e=i()*6.3,r=Math.sqrt(i());return[t/2+Math.cos(e)*r*t*.42,n/2+Math.sin(e)*r*n*.42]});r.lineWidth=1.6;for(let t of e)for(let n of e)Math.hypot(t[0]-n[0],t[1]-n[1])<92&&(r.globalAlpha=.45,r.beginPath(),r.moveTo(...t),r.lineTo(...n),r.stroke());r.globalAlpha=1;for(let t of e)r.beginPath(),r.arc(...t,4+i()*7,0,7),r.fill()}else if(e%5==3){for(let e=0;e<14;e++){r.globalAlpha=.35+i()*.65;let t=30+i()*(n*.62);r.fillRect(24+e*34,n-26-t,22,t)}r.globalAlpha=1,r.beginPath();for(let e=0;e<14;e++)r.lineTo(35+e*34,40+i()*n*.35);r.stroke()}else{r.lineWidth=2;let e=n*.38;for(let i=0;i<6;i++){r.beginPath(),r.ellipse(t/2,n/2,e*Math.abs(Math.cos(i*.52)),e,0,0,7),r.stroke();let a=i/6*2-1;r.beginPath(),r.ellipse(t/2,n/2+a*e,e*Math.sqrt(1-a*a),6,0,0,7),r.stroke()}r.font=`600 17px ${s2}`;for(let e=0;e<9;e++)r.globalAlpha=.7,r.fillText((i()*99).toFixed(2),20,50+e*28),r.fillText((i()*99).toFixed(2),t-76,50+e*28)}}),o3=[`#7fc0ec`,`#fff`,`#a9d8f7`,`#4f98cf`,`#d9effc`,`#5fa8dc`,`#c3e6fb`,`#86c6f0`,`#b5dffa`],s3=e=>440*2**((e-69)/12),c3=[{title:`pastel_rain.mp4`,bpm:74,chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],scale:[72,74,76,79,81,84],lead:`triangle`,drums:1,seed:3},{title:`sofa_cloud.mp4`,bpm:86,chords:[[57,61,64,68],[54,57,61,64],[50,54,57,61],[52,56,59,62]],scale:[73,76,78,81,83,85],lead:`sine`,drums:1,seed:8},{title:`moon_box.mp4`,bpm:62,chords:[[50,57,61,66],[47,54,57,62],[55,59,62,66],[57,61,64,67]],scale:[74,76,78,81,83,86],lead:`sine`,drums:0,seed:21},{title:`pixel_candy.mp4`,bpm:118,chords:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]],scale:[72,76,79,81,84,88],lead:`square`,drums:1,seed:33,busy:.4},{title:`neon_sea.mp4`,bpm:98,chords:[[57,60,64,71],[53,57,60,67],[48,55,60,64],[55,59,62,69]],scale:[69,72,74,76,79,81],lead:`sawtooth`,drums:1,seed:47,busy:.55}],l3=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},u3,d3,f3,p3,m3,h3,g3={get music(){return h3},playMusic(){this.on||this.toggle(),(h3??=function(e,t){let n=function(e,t){let n=e.createGain(),r=e.createBiquadFilter(),i=e.createAnalyser();n.gain.value=0,r.type=`lowpass`,r.frequency.value=2600,n.connect(r).connect(i).connect(t),i.fftSize=64;let a=new Uint8Array(i.frequencyBinCount),o=e.createBuffer(1,e.sampleRate,e.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;let c=0,l=0,u=0,d=0,f=(t,r,i,a,o,s=.012)=>{let c=e.createOscillator(),l=e.createGain();c.type=t,c.frequency.value=s3(r),c.detune.value=Math.sin(i*2)*6,l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(o,i+s),l.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(l).connect(n),c.start(i),c.stop(i+a+.05)},p=(t,r,i,a,s=`highpass`)=>{let c=e.createBufferSource(),l=e.createBiquadFilter(),u=e.createGain();c.buffer=o,l.type=s,l.frequency.value=a,u.gain.setValueAtTime(i,t),u.gain.exponentialRampToValueAtTime(1e-4,t+r),c.connect(l).connect(u).connect(n),c.start(t,Math.random()*.8),c.stop(t+r+.02)},m=t=>{let r=e.createOscillator(),i=e.createGain();r.frequency.setValueAtTime(120,t),r.frequency.exponentialRampToValueAtTime(42,t+.12),i.gain.setValueAtTime(.5,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.24),r.connect(i).connect(n),r.start(t),r.stop(t+.3)};function h(e){let t=c3[c],n=l%16,r=Math.floor(l/16),i=t.chords[r%4],a=60/t.bpm;n===0&&(i.forEach((t,n)=>f(`triangle`,t,e+n*.02,a*3.6,.09,.03)),f(`sine`,i[0]-12,e,a*1.8,.24,.02)),n===10&&(i.slice(1).forEach(t=>f(`sine`,t+12,e,a*1.4,.05)),f(`sine`,i[0]-12,e,a,.16,.02));let o=r%2*16+n+Math.floor(r/4)%3*64;n%2==0&&l3(o+t.seed)>(t.busy??(t.drums?.62:.45))&&f(t.lead,t.scale[Math.floor(l3(o*3+t.seed)*t.scale.length)],e,a*(t.drums?.9:1.9),t.lead===`square`||t.lead===`sawtooth`?.035:.085),t.drums&&((n===0||n===7||n===10)&&m(e),(n===4||n===12)&&p(e,.16,.13,1500,`bandpass`),n%2==0&&p(e,.05,n%4?.05:.028,7e3)),Math.random()<.25&&p(e+Math.random()*.1,.012,.035,3e3)}function g(){let t=60/c3[c].bpm/4;for(u<e.currentTime&&(u=e.currentTime+.05);u<e.currentTime+.35;)h(u+(l%2?t*.22:0)),u+=t,++l>=512&&(l=0,c=(c+1)%c3.length)}return{get playing(){return!!d},get song(){return c},get count(){return c3.length},get title(){return c3[c].title},get at(){return l%512/512},start(){d||=(l=0,u=0,n.gain.setTargetAtTime(.9,e.currentTime,.25),g(),setInterval(g,90))},stop(){clearInterval(d),d=0,n.gain.setTargetAtTime(0,e.currentTime,.25)},skip(e){c=(c+e+c3.length)%c3.length,l=0},levels(){return i.getByteFrequencyData(a),a}}}(e,t),r=o2.length+n.count,i=new Uint8Array(32),a=0,o=!1,s=!1,c=null,l=!1,u=0,d=0,f=0,p=document.createElement(`div`);p.id=`tube`,p.className=`song`,p.hidden=!0,p.innerHTML=`<section aria-label="Now playing"><header><span></span><button class="pill icon" aria-label="Stop the music"><svg viewBox="0 0 24 24"><path class="wave" d="M6 6l12 12M18 6L6 18"/></svg></button></header><div></div></section>`,document.body.append(p);let m=p.querySelector(`section > div`),h=()=>o2[a],g=e=>c?.contentWindow?.postMessage(JSON.stringify({id:1,channel:`widget`,...e}),`https://www.youtube-nocookie.com`),_=e=>g({event:`command`,func:e,args:[]});function v(){clearInterval(f),m.replaceChildren(),c=null,l=!1,u=d=0,p.hidden=!0}function y(){let e=h();v(),p.hidden=!1,p.querySelector(`span`).textContent=`${e.artist} - ${e.title}`,c=document.createElement(`iframe`),c.title=`${e.artist} - ${e.title}`,c.allow=`autoplay; encrypted-media; picture-in-picture`,c.referrerPolicy=`strict-origin-when-cross-origin`,c.src=`https://www.youtube-nocookie.com/embed/${e.youtube}?${new URLSearchParams({autoplay:1,start:e.start??0,playsinline:1,rel:0,enablejsapi:1,origin:location.origin})}`,m.replaceChildren(c),f=setInterval(()=>l?clearInterval(f):g({event:`listening`}),400)}addEventListener(`message`,e=>{if(!c||e.source!==c.contentWindow||e.origin!==`https://www.youtube-nocookie.com`)return;let t;try{t=JSON.parse(e.data)}catch{return}l=!0;let n=t.info;n&&typeof n==`object`&&(n.currentTime!==void 0&&(u=n.currentTime),n.duration&&(d=n.duration),n.playerState===1?o=!0:n.playerState===2&&!s?o=!1:n.playerState===0&&(a=(a+1)%r,b()))});function b(){o=!0,s=!1,h()?(n.stop(),y()):(v(),n.skip(a-o2.length-n.song),n.start())}let x={get playing(){return h()?o:n.playing},get song(){return h()?a:o2.length+n.song},count:r,get title(){return h()?h().file:n.title},get artist(){return h()?.artist??``},get at(){return h()?d?u/d:0:n.at},start(){(!this.playing||s)&&(h()&&c&&l?(o=!0,s=!1,p.hidden=!1,_(`playVideo`)):b())},stop(){o=s=!1,n.stop(),c&&l?(_(`pauseVideo`),p.hidden=!0):v()},skip(e){let t=this.playing;n.stop(),a=(this.song+e+r)%r,v(),t?b():h()||n.skip(a-o2.length-n.song)},pick(e){let t=o2.findIndex(t=>t.title===e);t<0||(n.stop(),v(),a=t,b())},hush(e){h()&&o&&e!==s&&(s=e,l?_(e?`pauseVideo`:`playVideo`):e?v():y(),p.hidden=e)},levels(){if(!h())return n.levels();let e=performance.now()/1e3,t=Math.exp(-(e*2%1)*3.2);for(let n=0;n<32;n++)i[n]=255*Math.min(1,Math.max(.06,(.25+t*.65*(1-n/22)+Math.sin(e*(3.1+n*.73)+n*2.1)*.2)*(1-n/30)));return i},closed:()=>{}};return p.querySelector(`button`).onclick=()=>{x.stop(),x.closed()},x}(u3,d3)).start()},musicKey(e){if(e===`play`&&h3?.playing&&this.on)return h3.stop();h3&&e!==`play`&&h3.skip(e===`next`?1:-1),this.playMusic()},get ctx(){return u3},get out(){return d3},on:!1,toggle(){if(!u3){u3=new AudioContext,(d3=u3.createGain()).connect(u3.destination),f3=u3.createBufferSource();let e=u3.createBuffer(1,u3.sampleRate*2,u3.sampleRate),t=e.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;f3.buffer=e,f3.loop=!0,p3=u3.createGain(),p3.gain.value=0,m3=u3.createBiquadFilter(),m3.type=`bandpass`,m3.Q.value=.7,m3.frequency.value=900,f3.connect(m3).connect(p3).connect(d3),f3.start()}return u3.resume(),this.on=!this.on,d3.gain.setTargetAtTime(this.on?.5:0,u3.currentTime,.05),h3?.hush(!this.on),this.on&&this.chime(),this.on},drive(e){this.on&&(p3.gain.setTargetAtTime(Math.min(.12,e*.012),u3.currentTime,.1),m3.frequency.setTargetAtTime(900+e*260,u3.currentTime,.1))},tone(e,t,n,r,i,a=0){if(!this.on)return;let o=u3.currentTime+a,s=u3.createOscillator(),c=u3.createGain();s.type=e,s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(n,o+r),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+r),s.connect(c).connect(d3),s.start(o),s.stop(o+r+.05)},hop(){this.tone(`triangle`,420,980,.28,.2),this.tone(`sine`,840,1700,.3,.08,.05)},star(){[784,988,1175,1568].forEach((e,t)=>this.tone(`sine`,e,e,.45,.14,t*.06))},bump(e){this.tone(`sine`,150,48,.18,Math.min(.5,e*.05))},chime(){[523,659,784].forEach((e,t)=>this.tone(`sine`,e,e,.5,.14,t*.08))},noise(e,t,n,r=0){if(!this.on)return;let i=u3.currentTime+r,a=Math.ceil(u3.sampleRate*t),o=u3.createBuffer(1,a,u3.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*Math.sin(e/a*Math.PI);let c=u3.createBufferSource(),l=u3.createBiquadFilter(),u=u3.createGain();c.buffer=o,l.type=`bandpass`,l.frequency.value=e,l.Q.value=.8,u.gain.value=n,c.connect(l).connect(u).connect(d3),c.start(i)}},_3=e=>`${e} ${e}`,v3=(...e)=>e.join(` `),y3=`E5 D#5 E5 B4 D5 C5 A4:2 - C4 E4 A4 B4:2 - E4 G#4 B4 C5:2 - E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4:2 - C4 E4 A4 B4:2 - E4 C5 B4`,b3=`-:6 A2 E3 A3 -:3 E2 E3 G#3 -:3 A2 E3 A3 -:3 -:6 A2 E3 A3 -:3 E2 E3 G#3 -:3`,x3=(e,t=1)=>Array(t).fill(e).join(` `),S3=`D2:2 A2:2 D3:2 F#3:2 A1:2 E2:2 A2:2 C#3:2 B1:2 F#2:2 B2:2 D3:2 F#1:2 C#2:2 F#2:2 A2:2 G1:2 D2:2 G2:2 B2:2 D2:2 A2:2 D3:2 F#3:2 G1:2 D2:2 G2:2 B2:2 A1:2 E2:2 A2:2 C#3:2`,C3=`G2:2 B3+D4:2 D2:2 B3+D4:2`,w3=`C3:2 C4+E4:2 G2:2 C4+E4:2`,T3=`D2:2 C4+F#4:2 A2:2 C4+F#4:2`,E3=`G2 B3+D4+F#4:2 D2 A3+C#4+F#4:2`,e6=[{id:`elise`,title:`Für Elise`,by:`Beethoven`,step:.2,loud:.62,right:v3(`E5 D#5`,y3,`A4:2 - - E5 D#5`,y3,`A4:2 - B4 C5 D5 E5:3 G4 F5 E5 D5:3 F4 E5 D5 C5:3 E4 D5 C5 B4:2 E4 E5 - E5 E6 - D#5 E5 - D#5 E5 D#5 E5 D#5 E5 D#5`,y3,`A4:6`),left:v3(`-:2`,b3,`A2 E3 A3 -:3`,b3,`A2 E3 A3 -:3 C3 G3 C4 -:3 G2 G3 B3 -:3 A2 E3 A3 -:3 E2 E3 -:4 -:6 -:6`,b3,`A2+E3+A3:6`)},{id:`moonlight`,title:`Moonlight Sonata`,by:`Beethoven`,step:.36,loud:.42,right:v3(x3(`G#3 C#4 E4`,8),x3(`A3 C#4 E4`,2),x3(`A3 D4 F#4`,2),`G#3 C4 F#4 G#3 C#4 E4 G#3 C#4 D#4 F#3 C4 D#4`,`E3 G#3 C#4`,x3(`G#3 C#4 E4`,2),`G#3+G#4 C#4 G#4`,`G#3+G#4 D#4 F#4`,x3(`G#3 D#4 F#4`,2),`G#3+G#4 D#4 G#4`,`G#3+G#4 C#4 E4`,x3(`G#3 C#4 E4`,3),`A3+A4 C#4 E4 A3 C#4 E4 G#3+G#4 B3 E4 G#3 B3 E4 A3+F#4 B3 D#4 A3 B3 D#4 A3+B4 B3 D#4 A3 B3 D#4`,`G#3+E4 B3 E4`,x3(`G#3 B3 E4`,2),`G#3+B3+E4:4`),left:`C#2+C#3:12 B1+B2:12 A1+A2:6 F#1+F#2:6 G#1+G#2:6 G#1+G#2:6 C#2+C#3:12 C2+C3:12 C#2+C#3:12 A1+A2:6 E2+E3:6 B1+B2:6 B1+B2:6 E2+E3:13`},{id:`gymnopedie`,title:`Gymnopédie No. 1`,by:`Satie`,step:.78,loud:.42,right:`-:12 - F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 F#4:9 -:3 - F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 C#5:3 F#5:3 E4:9 D4+F#4:3`,left:v3(E3,E3,E3,E3,E3,E3,E3,E3,`F#2 A3+C#4+F#4:2 B2 B3+D4+F#4:2 E2 G3+B3+E4:2 E2 B3+D4+G4:2 A1 G3+C#4+E4:2 D2+A2:3`)},{id:`canon`,title:`Canon in D`,by:`Pachelbel`,step:.17,loud:.52,right:`F#5:8 E5:8 D5:8 C#5:8 B4:8 A4:8 B4:8 C#5:8 D5+F#5:8 C#5+E5:8 B4+D5:8 A4+C#5:8 G4+B4:8 F#4+A4:8 G4+B4:8 A4+C#5:8 D5:4 F#5:4 A5:4 G5:4 F#5:4 D5:4 F#5:4 E5:4 D5:4 B4:4 D5:4 A5:4 G5:4 B5:4 A5:4 G5:4 A5:2 F#5 G5 A5:2 F#5 G5 A5 A4 B4 C#5 D5 E5 F#5 G5 F#5:2 D5 E5 F#5:2 F#4 G4 A4 B4 A4 G4 A4 F#4 G4 A4 G4:2 B4 A4 G4:2 F#4 E4 F#4 E4 D4 E4 F#4 G4 A4 B4 G4:2 B4 A4 B4:2 C#5 D5 A4 B4 C#5 D5 E5 F#5 G5 A5 F#5+A5+D6:12`,left:v3(_3(S3),_3(S3),`D2+A2+D3:12`)},{id:`jingle`,title:`Jingle Bells`,by:`Pierpont`,step:.17,loud:.6,right:`B4:2 B4:2 B4:4 B4:2 B4:2 B4:4 B4:2 D5:2 G4:3 A4 B4:8 C5:2 C5:2 C5:3 C5 C5:2 B4:2 B4:2 B4 B4 B4:2 A4:2 A4:2 B4:2 A4:4 D5:4 B4:2 B4:2 B4:4 B4:2 B4:2 B4:4 B4:2 D5:2 G4:3 A4 B4:8 C5:2 C5:2 C5:3 C5 C5:2 B4:2 B4:2 B4 B4 D5:2 D5:2 C5:2 A4:2 G4+B4+D5+G5:8`,left:v3(C3,C3,C3,C3,w3,C3,`A2:2 C#4+E4:2 E2:2 C#4+E4:2`,T3,C3,C3,C3,C3,w3,C3,T3,`G2+D3+G3:8`)}],t6=Math.PI/2,n6=`#d9effc`,r6=`#d5e8f4`,i6=`#0b0b10`,a6=`#e9b64c`,o6=`#173a5c`,s6=`#c4e4f8`,c6=`#e4f7ff`,l6=.058,u6=[0,1,0,1,0,0,1,0,1,0,1,0],d6=[0,.5,1,1.5,2,3,3.5,4,4.5,5,5.5,6],f6={C:0,D:2,E:4,F:5,G:7,A:9,B:11},p6=e=>!!u6[e%12],m6=e=>(Math.floor(e/12)-2)*7+d6[e%12],h6=e=>(m6(e)-21)*l6,g6=e=>(e-21)*l6,_6=e=>{let t=/^([A-G])(#?)(\d)$/.exec(e);return f6[t[1]]+ +!!t[2]+(Number(t[3])+1)*12};function v6(e,t,n){let r=Math.min(5,e.length),i={d:1e9,f:[]},a=(o,s,c,l)=>{if(!(l>=i.d)){if(o===r)i.d=l,i.f=c;else for(let r=s;r<5;r++)a(o+1,r+1,[...c,n>0?r:4-r],l+Math.abs(m6(e[o])-(t+r))+(p6(e[o])&&r===(n>0?0:4)?.6:0))}};return a(0,0,[],0),i.f}function y6(e,t,n){let r=0,i=[];for(let t of e.trim().split(/\s+/)){let[e,a=`1`]=t.split(`:`),o=Number(a)*n;e!==`-`&&i.push({t:r,len:o,keys:e.split(`+`).map(_6).sort((e,t)=>e-t)}),r+=o}for(let e=0;e<i.length;){let n=1e9,r=-1e9,a=e;for(;a<i.length;){let t=Math.min(n,m6(i[a].keys[0])),o=Math.max(r,m6(i[a].keys.at(-1)));if(a>e&&o-t>4.6)break;n=t,r=o,a++}let o=r-n>4?(n+r)/2-2:t>0?Math.min(n,r-2):Math.max(n,r-4);for(;e<a;e++)i[e].base=o,i[e].fingers=v6(i[e].keys,o,t)}return{list:i,end:r}}var b6=new Map,x6,S6;function C6(){uy(`blue`);let e=new li,t=[],n=new dy,r=fy(31),i=[];e.background=new Z(`#1b1a2a`);let a=(e,n,r)=>(e.traverse(e=>{e.userData.act=n,e.userData.name=r}),t.push(e),e),o=(e,t,n,r,i,o,s,c)=>{let l=new xs(new wc(e,t,n));return l.position.set(r,i,o),l.updateMatrixWorld(),a(l,s,c)},s=(t,n,r,i,a=0,o=0)=>(t.position.set(n,r,i),t.rotation.set(o,a,0,`YXZ`),e.add(t),t),c=s(t3(16,10),0,0,0,0,-t6),l=n3(`#b4dcf6`,`#83bce4`);n.box(16.6,.5,10.4,`#4b8fc4`,0,-.52,0,{round:0}),n.box(16.6,.06,.08,c6,0,-.2,5.22,{mat:`lamp`,round:0});let u=[-.6,2.6,5.8];n.add(E4(16,7.2,u.map(e=>[e,.75,2.3,5.4])),`#a9d6f4`,{p:[0,0,-5.3],mat:`matte`});let d=uy(null);s(u2(h2(1700,900,5),19,10,1.15),2,4.2,-6.8),d(),s(r3(l,5.4,7.2),-5.3,3.6,-4.988);for(let e of[-8,8])n.box(.3,7.2,10.3,`#a9d6f4`,e+Math.sign(e)*.15,0,0,{round:0,mat:`matte`}),s(r3(l,10,7.2),e-Math.sign(e)*.01,3.6,0,-Math.sign(e)*t6);let f=(e,t)=>(r,i,a,o,s,c,l,u)=>n.box(a,i,r,o,e-t*l,c,s,{round:.012,...u});i3(f(8,1),10),i3(f(-8,-1),10),i3((e,t,r,i,a,o,s,c)=>n.box(e,t,r,i,-5.3+a,o,-5+s,{round:.012,...c}),5.4),n.box(16,.3,10,n6,0,7.2,0,{round:0,mat:`matte`}),n.box(16,.3,.3,n6,0,6.9,-4.85),n.box(16,.05,.05,c6,0,6.8500000000000005,-4.72,{mat:`lamp`,round:0});for(let e of[-1,1])n.box(.3,.3,10,n6,e*7.85,6.9,0),n.box(.05,.05,10,c6,e*7.72,6.8500000000000005,0,{mat:`lamp`,round:0});for(let e of[-3,2.6])n.box(9,.08,.4,n6,.6,7.11,e),n.box(8.8,.03,.28,c6,.6,7.08,e,{mat:`lamp`,round:0});for(let e of u)T4(n,(t,n,r)=>[e+t,.75+n,-4.98+r],2.3,5.4),n.box(2.3,.06,.08,n6,e,3.4,-4.97,{round:0}),n.box(.06,5.3,.08,n6,e,.8,-4.97,{round:0}),n.box(2.7,.12,.5,n6,e,.6,-4.86,{mat:`gloss`});for(let e of[1,4.2])n.box(.4,6.8,.24,n6,e,0,-4.88,{mat:`gloss`}),n.box(.07,6.2,.04,c6,e,.3,-4.75,{mat:`lamp`,round:0});uy(null);let p=new ei,m=new dy,h=e=>{let t=new El;return t.moveTo(-1.42-e,.36-e),t.lineTo(1.42+e,.36-e),t.lineTo(1.42+e,1.35),t.bezierCurveTo(1.38+e,2.25,.62+e,2.2,.42+e,3.05),t.bezierCurveTo(.3+e,3.7+e,-.35,3.85+e,-.8,3.75+e),t.quadraticCurveTo(-1.42-e,3.62+e,-1.42-e,3),t},g=(e,t)=>new rd(e,{depth:t,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:18}).rotateX(-t6);{let e=h(0),t=new Tl(h(-.09).getPoints(18));e.holes.push(t),m.add(g(e,.5),i6,{p:[0,1.03,0],mat:`gloss`}),m.add(g(h(0),.05),i6,{p:[0,1,0],mat:`gloss`}),m.add(g(h(-.1),.02),`#c9834e`,{p:[0,1.2,0]}),m.add(g(h(-.13),.02),`#e9bf7c`,{p:[0,1.28,0],mat:`metal`});for(let[e,t]of[[-1.35,.55],[-1.9,.3],[-2.6,-.1]])m.cyl(.13,.13,.03,`#7a3f5c`,t,1.3,e,{seg:20});for(let e=0;e<38;e++){let t=-1.26+e*.066,n=e<14?-3.45+e*.02:-3.35+(e-14)*.095;m.box(.007,.007,Math.abs(n+.75),e<14?`#d98a58`:`#f1ecff`,t+(n+.75)*-0,1.35,(n-.75)/2,{round:0,mat:`metal`})}m.box(2.6,.09,.16,`#5a2f52`,0,1.36,-.78)}m.box(2.84,.16,.92,i6,0,1.03,-.02,{mat:`gloss`,round:.04});for(let e of[-1,1])m.box(.15,.4,.92,i6,e*1.36,1.1,-.02,{mat:`gloss`,round:.05});m.box(2.6,.08,.07,i6,0,1.18,.05,{mat:`gloss`}),m.box(2.6,.36,.05,i6,0,1.2,-.46,{mat:`gloss`}),m.box(2.56,.03,.03,`#b3203f`,0,1.32,-.425,{mat:`cloth`,round:0}),m.box(1.7,.72,.03,`#121118`,0,1.6,-.62,{r:[-.28,0,0],mat:`gloss`}),m.box(1.7,.03,.12,a6,0,1.58,-.54,{mat:`metal`});for(let e of[-1,1])m.box(.42,.56,.012,`#fffaf0`,e*.23,1.62,-.6,{r:[-.28,0,0],round:0});{let e=new ei,t=new dy,n=h(.03);t.add(g(n,.035),i6,{p:[1.45,0,0],mat:`gloss`}),e.add(t.build()),e.position.set(-1.45,1.6,0),e.rotation.z=.62,p.add(e);let r=new xs(new ld(h(-.05),18).rotateX(t6).scale(1,1,-1),new Sd({color:`#15141b`,roughness:.16,metalness:.3,side:2}));r.position.set(1.45,-.025,0),r.scale.z=1,r.geometry.computeVertexNormals(),e.add(r),m.tube([[1.15,1.5,-1.2],[.95,3,-1.2]],.03,a6,{seg:2,mat:`metal`})}for(let[e,t]of[[-1.15,-.35],[1.15,-.35],[-.5,-3.1]])m.cyl(.13,.07,.85,i6,e,.14,t,{seg:18,mat:`gloss`}),m.cyl(.17,.17,.09,a6,e,.92,t,{seg:18,mat:`metal`}),m.ball(.08,a6,e,.09,t,{mat:`metal`,seg:12});m.box(.5,.72,.07,i6,0,.32,-.45,{mat:`gloss`}),m.box(.56,.1,.16,i6,0,.24,-.42,{mat:`gloss`});for(let e of[-.15,0,.15])m.box(.07,.025,.22,a6,e,.22,-.28,{mat:`metal`});m.box(1.5,.2,.66,`#a9c9f0`,0,.76,.98,{round:.08,mat:`cloth`}),m.box(1.46,.1,.62,i6,0,.67,.98,{mat:`gloss`});for(let[e,t]of[[-.62,.76],[.62,.76],[-.62,1.2],[.62,1.2]])m.cyl(.05,.035,.68,a6,e,0,t,{mat:`metal`,seg:10});for(let e=0;e<5;e++)m.ball(.022,a6,-.5+e*.25,.955,.98,{mat:`metal`,seg:8});for(let e of[-1,1])m.cyl(.05,.13,.07,a6,e*1.12,1.56,-.62,{mat:`metal`}),m.cyl(.03,.03,.42,`#ffe9c4`,e*1.12,1.63,-.62,{seg:12,mat:`lamp`});let _=s(u2(l2(840,560,(e,t,n)=>{e.fillStyle=`#fffaf0`,e.fillRect(0,0,t,n),e.strokeStyle=e.fillStyle=`#3a2a5c`,e.lineWidth=1.5;let r=fy(5);for(let n of[30,t/2+30])for(let i=0;i<5;i++){for(let r=0;r<5;r++)e.beginPath(),e.moveTo(n,60+i*98+r*11),e.lineTo(n+t/2-60,60+i*98+r*11),e.stroke();for(let t=0;t<11;t++){let a=n+26+t*30,o=54+i*98+Math.floor(r()*9)*5.5;e.beginPath(),e.ellipse(a,o,6.5,4.6,-.3,0,7),e.fill(),e.beginPath(),e.moveTo(a+6,o),e.lineTo(a+6,o-32),e.stroke()}}e.fillStyle=`#d0508c`,e.font=`700 20px ${s2}`,e.fillText(`for Milena`,40,34)}),.9,.54,.92),0,1.9,-.588,0,-.28);p.add(_);let v={},y=new ac(new wc(l6*.94,.07,.42),new Sd({roughness:.22}),43),b=[];for(let e=24;e<=96;e++)p6(e)&&b.push(e);let x=new ac(new wc(l6*.52,.06,.255),new Sd({roughness:.16}),b.length);{let e=0;for(let t=24;t<=96;t++)v[t]=p6(t)?{mesh:x,i:b.indexOf(t),n:t,z:-.29,y:1.326,plain:new Z(`#0f0e14`),lit:new Z(`#9ccdf5`)}:{mesh:y,i:e++,n:t,z:-.21,y:1.2850000000000001,plain:new Z(`#f4fbff`),lit:new Z(`#7fb8ec`)}}for(let e of Object.values(v))e.at=0,e.until=-1,e.mesh.setColorAt(e.i,e.plain);for(let e of[y,x])e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,p.add(e);let S=new En,C=new nn,w=new X,T=new X(1,1,1),E=new X(1,0,0),D=new Z,O=e=>{C.setFromAxisAngle(E,e.at*.05),w.set(h6(e.n),e.y-e.at*.018,e.z),e.mesh.setMatrixAt(e.i,S.compose(w,C,T)),e.mesh.setColorAt(e.i,D.copy(e.plain).lerp(e.lit,e.at*.85)),e.mesh.instanceMatrix.needsUpdate=!0,e.mesh.instanceColor.needsUpdate=!0};Object.values(v).forEach(O);{let e=h(.035).getPoints(20).map(e=>[e.x,1.29,-e.y]);m.tube([...e,e[0]],.012,`#ffd98a`,{seg:260,sides:5,mat:`lamp`})}p.add(m.build()),p.position.set(-2.3,0,.5),p.rotation.y=-t6,e.add(p),p.updateMatrixWorld(!0);let k=new Sd({color:`#f9cdb9`,roughness:.5}),A=new Sd({color:`#33205a`,roughness:.8}),j=new Sd({color:`#8fe6ff`,emissive:`#3fc8ff`,emissiveIntensity:.5}),ee=new Sd({color:`#ff6fb0`,roughness:.15}),M=[-1,1].map(e=>{let t=function(e,t,n,r,i){let a=new ei,o=new X(0,0,1),s=(e,t,n=a)=>{let r=new xs(e,t);return r.castShadow=!0,n.add(r),r},c=()=>new X,l=[[.105,.085],[.112,.1],[.122,.11],[.114,.102],[.09,.08]],u=[.026,.0225,.023,.0215,.0185],d=l.map(([e,n],r)=>{let a=u[r],o=(e,t)=>new Tc(t,e,6,12).rotateX(t6).translate(0,0,e/2),l=s(o(e,a),t),d=s(o(n-a*.6,a*.9),t),f=s(new ud(1,12,8),i,d);return f.scale.set(a*.62,a*.28,+a),f.position.set(0,a*.72,n-a*.55),{a:e,b:n,r:a,A:l,B:d,tip:c(),key:0,until:-1,next:9}}),f=s(new ud(1,24,16),t),p=s(new ud(1,18,12),t),m=s(new el(.052,.044,1,16).rotateX(t6).translate(0,0,.5),t),h=s(new el(.1,.066,1,20).rotateX(t6).translate(0,0,.5),n),g=s(new dd(.066,.013,10,26),r),_=new En,v=new X(0,1,0),y={x:g6(e>0?24:16),y:0,z:.05},b=c(),x=c(),S=c(),C=c(),w=c(),T=c(),E=!0,D=(e,t,n,r)=>{S.copy(n).sub(t);let i=S.length()||1e-4;e.position.copy(t),e.quaternion.setFromRotationMatrix(_.lookAt(n,t,v)),S.divideScalar(i),e.scale.set(1,1,r?i/r:i)};return{root:a,fingers:d,base:e>0?22:14,step(t,n,r){let i=1-Math.exp(-t*15),a=d.some(e=>(e.until>n||e.next<.25)&&p6(e.key)),s=g6(r+2),c=d.every(e=>e.until<=n)?.012:0;E&&(y.x=s),y.x+=(s-y.x)*i,y.z+=((a?-.045:.03)-y.z)*i,y.y+=(c+Math.min(.05,Math.abs(s-y.x)*.18)-y.y)*i,d.forEach((r,i)=>{let a=e>0?i-2:2-i,o=r.until>n,s=r.next<.28,c=o||s,l=c&&p6(r.key),u=c?h6(r.key):y.x+a*l6*1.02,d=1.32+(l?.036:0)+(o?-.018:s?.022:.03+(i?0:-.004))+r.r*.85,f=l?-.235:i?-.142-(i===2?.018:i===4?-.026:0):-.075,p=E?1:1-Math.exp(-t*(o?46:20));r.tip.x+=(u-r.tip.x)*p,r.tip.y+=(d-r.tip.y)*p,r.tip.z+=(f-r.tip.z)*p;let m=y.x+a*l6*.86;b.set(m+(r.tip.x-m)*.32,1.4220000000000002+y.y-Math.abs(a)*.007,y.z+(i===4?.03:i===3?.01:0)),i||b.set(y.x-e*l6*1.35,1.395+y.y,y.z+.095),S.copy(r.tip).sub(b);let h=S.length(),g=r.a,_=r.b,v=Math.max(1,h/(g+_)*1.02),w=g*v,T=_*v,O=(w*w-T*T+h*h)/(2*h),k=Math.sqrt(Math.max(0,w*w-O*O));S.divideScalar(h),C.set(i?0:-e*.75,1,i?0:.2).addScaledVector(S,-(S.x*(i?0:-e*.75)+S.y+S.z*(i?0:.2))).normalize(),x.copy(b).addScaledVector(S,O).addScaledVector(C,k),D(r.A,b,x,g),D(r.B,x,r.tip,_)}),f.position.set(y.x+e*.004,1.4160000000000001+y.y,y.z+.07),f.scale.set(.113,.042,.118),f.rotation.set(-.1,0,-e*.08),p.position.set(y.x-e*.052,1.4000000000000001+y.y,y.z+.11),p.scale.set(.055,.036,.09),p.rotation.set(0,e*.5,0),w.set(y.x+e*.012,1.4200000000000002+y.y,y.z+.13),T.set(y.x*.55+e*.42,1.3,1.35),S.copy(T).sub(w).normalize(),b.copy(w).addScaledVector(S,.2),D(m,w,b),x.copy(w).addScaledVector(S,.16),D(h,x,T),g.position.copy(x),g.quaternion.setFromUnitVectors(o,S),E=!1}}}(e,k,A,j,ee);return t.root.visible=!1,p.add(t.root),t});{let e=new xs(new wc(3,1.7,4.4));e.position.set(.3-.4,1.1,.5),e.updateMatrixWorld(),a(e,`piano`,`the piano`)}uy(`beige`),n.cyl(2.7,2.75,.05,`#c6e6fa`,-.5,0,.5,{s:[1.5,1,1.05],seg:60});for(let[e,t]of[[2.6,.03],[2.25,.014]])n.torus(e,t,c6,-.5,.055,.5,{r:[t6,0,0],s:[1.5,1.05,1],seg:90,mat:`lamp`});uy(`coffee`),n.box(.8,2.1,3.1,n6,7.6,0,-.6,{round:.12,mat:`gloss`}),n.box(.1,1.5,2,o6,7.22,.2,-.6,{round:.04,mat:`gloss`}),n.box(1,.14,3.3,s6,7.55,2.1,-.6,{round:.05,mat:`gloss`});for(let e of[.2,1.7])n.box(.05,.04,2,c6,7.16,e,-.6,{mat:`lamp`,round:0});for(let e of[-1,1])n.box(.05,1.5,.04,c6,7.16,.2,-.6+e,{mat:`lamp`,round:0});n.box(.3,.12,1.5,s6,7.04,.24,-.6,{mat:`metal`});let N=Array.from({length:9},(t,n)=>{let r=new xs(new tl(.13+n%3*.03,.7,7).translate(0,.3,0),new ls({color:new Z([`#ff9a4a`,`#ffd98a`,`#ff7a3a`][n%3]).multiplyScalar(1.7)}));return r.position.set(7.02+n%2*.1,.36,-1.15+n*.137),e.add(r),r});o(1.2,2.2,3.2,7.5,1.1,-.6,`fire`,`the fire`);{let e=a3(0);e.wrapS=al,i.push(t=>{e.offset.x=t*.05%1}),n.box(.1,1.9,3,o6,7.94,2.75,-.6,{mat:`gloss`}),s(u2(e,2.8,1.7,1.15),7.87,3.7,-.6,-t6),s(u2(a3(4),1.6,1,1.1),7.93,3.6,2.6,-t6),n.box(.06,1.12,1.74,o6,7.97,3.04,2.6,{mat:`gloss`}),s(u2(a3(2),2.6,1.6,1.1),-7.93,3.6,-2.4,t6),n.box(.06,1.76,2.76,o6,-7.97,2.72,-2.4,{mat:`gloss`})}uy(`coffee`);{let e=-3.1;n.tube([[4.8999999999999995,.25,e],[4.85,1.6,e],[4.75,3.1,e]],.085,r6,{mat:`metal`,seg:10}),n.tube([[4.75,3.1,e],[5.1499999999999995,3.25,e],[5.5,2.75,e],[6.05,2.55,e]],.075,r6,{mat:`metal`,seg:18}),n.tube([[6.05,2.55,e],[5.699999999999999,1.4,e],[5.1,.3,e]],.2,`#c98a5a`,{mat:`gloss`,seg:14,end:.3}),n.box(1,.22,.7,`#c98a5a`,5.05,.05,e,{mat:`gloss`}),n.torus(.13,.05,r6,4.699999999999999,3.2,e,{mat:`metal`});for(let t=0;t<17;t++){let r=t/16;n.tube([[4.9799999999999995+r*.98,3.12-r*.52+Math.sin(r*5)*.05,e],[5.18+r*.72,.55+r*1.65,e]],.007,t%7==0?`#ff6fa8`:t%7==3?`#6f8cff`:`#fff6e8`,{seg:1,sides:4})}o(1.8,3.3,.9,5.449999999999999,1.7,e,`harp`,`the harp`)}uy(`coffee`),n.box(1.5,.85,.72,`#8a4f3c`,-6.6,0,-4.45,{round:.05});for(let e of[-1,1])n.box(.62,.62,.04,`#a9654c`,-6.6+e*.35,.12,-4.08),n.ball(.04,r6,-6.6+e*.08,.45,-4.04,{mat:`metal`,seg:8});n.box(.72,.18,.56,i6,-6.75,.86,-4.48);let P=new xs(new el(.25,.25,.02,30),new Sd({map:l2(128,128,e=>{e.fillStyle=`#1a1230`,e.fillRect(0,0,128,128),e.strokeStyle=`#4a3a7c`;for(let t=24;t<62;t+=5)e.beginPath(),e.arc(64,64,t,.3,5.8),e.stroke();e.fillStyle=`#ff7fb8`,e.beginPath(),e.arc(64,64,20,0,7),e.fill(),e.fillStyle=`#fff`,e.fillRect(62,48,4,10)}),roughness:.3}));s(P,-6.75,1.06,-4.48),n.tube([[-6.45,1.05,-4.65],[-6.35,1.3,-4.7],[-6.15,1.5,-4.55]],.035,r6,{mat:`metal`,seg:8}),n.add(new el(.46,.05,.62,28,1,!0),r6,{p:[-6,1.78,-4.38],r:[.55,0,-.35],mat:`metal`}),o(1.7,2.2,.9,-6.5,1.1,-4.45,`record`,`the record player`);{let e=-4.35;n.box(1.7,3.6,.08,`#7a5aa8`,e,0,-4.95);for(let t of[-1,1])n.box(.1,3.6,.55,n6,e+t*1.7/2,0,-4.7);for(let t=0;t<6;t++){let i=t*3.6/5;if(n.box(1.7,.08,.55,n6,e,i-(t===5?.08:0),-4.7),t===5)break;let a=-5.079999999999999;for(;a<-3.6999999999999997;){let e=.05+r()*.09;n.box(e,.42+r()*.14,.38,[`#e889b4`,`#fff3e6`,`#a994d6`,`#7fc3e0`,`#ffcf8f`,`#a3416e`,`#4f8fa6`][Math.floor(r()*7)],a+e/2,i+.08,-4.7,{round:.01}),a+=e+.012}n.box(1.55,.03,.03,`#ffcf9a`,e,i+.72-.04,-4.45,{mat:`lamp`,round:0})}o(1.8,3.6,.7,e,1.8,-4.65,`books`,`the books`)}n.box(2.6,.5,.9,n6,2.6,0,-4.28,{round:.04}),n.box(2.55,.24,.88,`#c25a86`,2.6,.5,-4.26,{round:.1,mat:`cloth`});for(let[e,t,r]of[[1.75,`#ffcf8f`,.2],[2.1,`#c9b6f2`,-.1],[3.45,`#f3b8c8`,-.2]])n.box(.55,.55,.25,t,e,.76,-4.48,{round:.11,r:[-.25,0,r],mat:`cloth`});o(2.6,1.3,1,2.6,.6,-4.28,`seat`,`the window seat`),e3(n,-2.95,0,-4.25,1.05,`#fbe3ea`,`#ff9fc6`),e3(n,7.2,0,3.6,1.25,`#dcd2f4`,`#fff3f6`),n.cyl(.03,.03,2.7,r6,-6.9,0,3.1,{mat:`metal`,seg:8}),n.cyl(.32,.34,.06,r6,-6.9,0,3.1,{mat:`metal`}),n.cyl(.26,.5,.55,`#ffd0a6`,-6.9,2.55,3.1,{mat:`soft`,seg:26}),uy(`cream`);for(let[e,t,r]of[[1.5,5.3,.1],[.95,5.75,-.16],[.5,6.1,.14]]){n.torus(e,.07,n6,.6,t,-.4,{r:[t6+r,0,0],mat:`gloss`,seg:60}),n.torus(e,.045,c6,.6,t-.05,-.4,{r:[t6+r,0,0],mat:`lamp`,seg:60});for(let i=0;i<3;i++)n.tube([[.6+Math.cos(i*2.1)*e,t-Math.sin(i*2.1)*r*e,-.4+Math.sin(i*2.1)*e],[.6,7.2,-.4]],.008,r6,{seg:1,sides:4,mat:`metal`})}uy(`coffee`),s(w4(l2(260,480,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#ffcf9a`),r.addColorStop(1,`#e58a9c`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#a3416e`,e.beginPath(),e.roundRect(30,n*.62,200,90,24),e.fill(),e.fillStyle=`#c0815a`,e.fillRect(0,n*.8,t,n),e.fillStyle=`#fff6df`,e.beginPath(),e.arc(130,120,26,0,7),e.fill()}),1.7,3.3,1),-7.9,.02,1,t6),T4(n,(e,t,n)=>[-7.9+n,t,1-e],1.7,3.3),o(.8,3.4,2,-7.8,1.7,1,`hall`,`back to the living room`),p2(e,`#ffb98a`,3.4,4,[-7.2,.03,1],[-t6,0],.4),p2(e,`#ff9a5a`,4.4,4,[6.3,.05,-.6],[-t6,0],.75);for(let t of u)p2(e,`#7f9cff`,2.6,4.6,[t,.052,-2.7],[-t6,0],.3);e.add(n.build()),uy(null);let te=new xf(`#fff1e0`,`#c9a88c`,.5),F=new dp(`#ffe8d0`,.8);F.position.set(-3,12,9),F.target.position.set(0,0,-1),F.castShadow=!0,F.shadow.mapSize.set(2048,2048),Object.assign(F.shadow.camera,{left:-10,right:10,top:9,bottom:-8,far:30}),F.shadow.bias=-5e-4,F.shadow.normalBias=.02,F.shadow.radius=5,e.add(te,F,F.target);let I=[[`#ffe0b8`,7,.6,5,-.4,13],[`#ffc9a8`,6.5,6,1.2,-.6,9],[`#ffe6bc`,4,-6.6,2.7,2.8,8],[`#ffd9b0`,4,2.6,3.2,-3.6,9],[`#fff0f6`,2,-2.6,2.6,.5,4.5]].map(([t,n,r,i,a,o])=>{let s=new cp(t,n,o,1.5);return s.position.set(r,i,a),e.add(s),s}),L=0,R=null,z=[14,24],B=new Map,V=(e,t,n)=>{let r=v[e];if(!r)return;r.until=L+Math.max(.12,t),B.get(e)?.stop(0);let i=function(e,t){let{ctx:n,out:r}=g3;if(!g3.on||!n)return null;if(!x6){S6=n.createGain(),S6.gain.value=.9,S6.connect(r),x6=n.createConvolver();let e=n.sampleRate*1.8,t=n.createBuffer(2,e,n.sampleRate);for(let n=0;n<2;n++){let r=t.getChannelData(n);for(let t=0;t<e;t++)r[t]=(Math.random()*2-1)*(1-t/e)**3.2}x6.buffer=t;let i=n.createGain();i.gain.value=.16,x6.connect(i).connect(r)}let i=b6.get(e);if(!i){let t=24e3,r=440*2**((e-69)/12),a=t*(e<50?4:e<72?3:2),o=new Float32Array(a),s=Math.min(12,Math.floor(10500/r));for(let n=1;n<=s;n++){let i=2*Math.PI*r*n*Math.sqrt(1+4e-4*n*n)/t,s=1/n**1.25*(n===7?.4:1),c=Math.exp(-(.9+n*.55+(e-40)*.028)/t),l=0,u=Math.sin(i)*s,d=1,f=2*Math.cos(i);for(let e=0;e<a;e++){o[e]+=u*d;let t=f*u-l;l=u,u=t,d*=c}}let c=0;for(let e=0;e<a;e++)o[e]*=Math.min(1,e/90)*Math.min(1,(a-e)/3e3),c=Math.max(c,Math.abs(o[e]));for(let e=0;e<a;e++)o[e]/=c;(i=n.createBuffer(1,a,t)).copyToChannel(o,0),b6.set(e,i)}let a=n.createBufferSource(),o=n.createGain(),s=n.createBiquadFilter(),c=n.currentTime;return a.buffer=i,s.type=`lowpass`,s.frequency.value=900+t*5200,o.gain.value=t*.62,a.connect(s).connect(o),o.connect(S6),o.connect(x6),a.start(),{stop(e){o.gain.setTargetAtTime(0,c+e,.16),a.stop(c+e+1.2)}}}(e,n);i?.stop(Math.max(.25,t)),i&&B.set(e,i)},H=(e,t,n,r,i)=>t.forEach((t,a)=>{let o=M[e].fingers[t];o.key=n[a],o.until=L+Math.max(.1,r*.92),V(n[a],r,i)}),ne={fire:!0,record:!1};return{scene:e,hits:t,floors:[c],on:ne,piano:p,hands:M,scores:e6,wide:14.5,mid:[0,3,-.6],bounds:[-7.5,-4.3,7.3,4.6],start:[-6.6,1],blocks:[[-2.9,-1.2,1.9,2.2],[-3.8,-.4,-2.9,1.4],[6.6,-2.4,8,1.1],[4.5,-3.7,6.3,-2.6],[-7.6,-5,-5.5,-3.9],[-5.4,-5,-3.3,-4],[1.2,-5,4,-3.75],[-3.6,-5,-2.3,-3.6],[6.5,3,8,4.7],[-7.4,2.7,-6.4,3.6]],places:{piano:{at:[-4.2,.5],to:[0,.5],rest:[`type`,-3.28,.06,.5,t6]},hall:{at:[-7.2,1],to:[-9,1]},fire:{at:[6.1,.4],to:[8,-.4]},harp:{at:[5.2,-2.1],to:[5.4,-4]},record:{at:[-6.4,-3.4],to:[-6.5,-5]},books:{at:[-4.35,-3.5],to:[-4.35,-5]},seat:{at:[2.6,-3.3],to:[2.6,0],rest:[`sit`,2.6,-.12,-4.2,0]}},sleeves(e,t){A.color.set(e),j.color.set(t)},view(e,t){let n=(g6(z[0]+2)+g6(z[1]+2))/2*(t>1.2?1:.6);return e.position.set(n*.9,1.32+1.12*t,.74*t),w.set(n,1.3,-.12),p.localToWorld(e.position),p.localToWorld(w)},get song(){return R?.id??null},get at(){return R?Math.min(1,L/R.end):0},play(e){let t=e6.find(t=>t.id===e);this.stop();let n=[y6(t.left,-1,t.step),y6(t.right,1,t.step)];R={id:e,loud:t.loud,parts:n,i:[0,0],end:Math.max(n[0].end,n[1].end)},L=-.9;for(let e of M)for(let t of e.fingers)t.until=-9;for(let e of Object.values(v))e.until=-9},stop(){R=null;for(let e of B.values())e.stop(0);B.clear();for(let e of M)for(let t of e.fingers)t.until=-9,t.next=9;for(let e of Object.values(v))e.until=-9},touch(e){if(R&&this.stop(),e<24||e>96)return;let t=m6(e),n=+(Math.abs(t-z[1]-2)<=Math.abs(t-z[0]-2));t<z[n]?z[n]=Math.floor(t):t>z[n]+4&&(z[n]=Math.ceil(t)-4),z[1]-z[0]<5&&(n?z[0]=z[1]-5:z[1]=z[0]+5),H(n,v6([e],z[n],n?1:-1),[e],.55,.6)},keyAt(e){let t=null;for(let n of[x,y]){let r=e.intersectObject(n)[0];r&&(!t||r.distance<t.distance)&&(t=r)}return t?Object.values(v).find(e=>e.mesh===t.object&&e.i===t.instanceId).n:null},update(e,t){for(let t of i)t(e);if(L+=t,R&&(R.parts.forEach((e,t)=>{for(;e.list[R.i[t]]?.t<=L;){let n=e.list[R.i[t]++];H(t,n.fingers,n.keys,n.len,R.loud*(t?1:.7)*(n.keys.length>2?.8:1))}let n=e.list[R.i[t]];for(let e of M[t].fingers)e.next=9;n&&n.t-L<.4&&(z[t]=n.base,n.fingers.forEach((e,r)=>{let i=M[t].fingers[e];i.until<=L&&(i.key=n.keys[r],i.next=n.t-L)}))}),L>R.end+1.2)){R=null;for(let e of M)for(let t of e.fingers)t.next=9;this.ended?.()}M[0].root.visible&&M.forEach((e,n)=>e.step(t,L,z[n]));for(let e of Object.values(v)){let n=+(e.until>L);Math.abs(n-e.at)>.004&&(e.at+=(n-e.at)*Math.min(1,t*(n?40:14)),O(e))}N.forEach((t,n)=>{t.visible=ne.fire,t.scale.set(1,.75+Math.sin(e*(7+n)+n*2)*.28,1),t.rotation.z=Math.sin(e*5+n)*.1}),I[1].intensity=ne.fire?11+Math.sin(e*9)*1.2+Math.sin(e*23)*.7:0,ne.record&&(P.rotation.y-=t*2.6)}}}var w6=.055,T6=`#241640`,E6=`#33205a`,eb=`#ffdccb`,tb=[`#b78cff`,`#c79bf6`,`#dd8fe6`,`#ff86cf`],nb=`#ff6fc0`,rb=`#6fe6ff`,ib=`#fff2fa`,ab=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(e=>{let t=[e[1],e[2],e[0]],n=[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];return{n:e,q:[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].map(([r,i])=>e.map((e,a)=>(e+r*t[a]+i*n[a])/2))}}),ob=[6,5,6,5,6,4,0],sb=(()=>{let e=document.createElement(`canvas`);e.width=40,e.height=40;let t=e.getContext(`2d`),n=new bc(e);n.colorSpace=it,n.magFilter=n.minFilter=yl,n.generateMipmaps=!1;let r=(e,t)=>{let n=Math.floor(e/4)-5,r=9-Math.floor(t/4),i=n<0?-1-n:n;return e>=0&&t>=0&&e<40&&t<40&&i<5&&r<ob[i]+3&&!(r===0&&i>3)},i=(e,t,n,r)=>{let i=[];for(let a=0;a<40;a++)for(let o=0;o<40;o++){let s=Math.hypot((o+.5-e)/n,(a+.5-t)/r);s<1&&i.push([o,a,.85*(1-s*s*.75)])}return i},a=(e,t,n,r,i)=>{let a=[];for(let o=t;o<=r;o++)for(let t=e;t<=n;t++)a.push([t,o,i]);return a},o={blush:{at:[34,29.5],near:8,px:i(34.2,29.6,5.6,3.2)},shadow:{at:[33.5,13],near:11,px:[...a(27,5,39,7,.75),...a(27,8,39,9,.95),...a(26,9,27,13,.55)]},liner:{at:[33.5,16],near:11,px:[...a(28,10,39,11,1),...a(28,24,38,24,1),...a(26,11,27,11,1),...a(39,22,39,23,1)]},glitter:{at:[33.5,20],near:14,px:[[30,26],[33,28],[36,26],[38,29],[35,30],[28,28],[31,30],[29,7],[37,6],[26,12]].map(([e,t],n)=>[e,t,1,n])}},s=[{kind:`lipstick`,at:[20,34],near:8,px:a(16,32,23,35,1)}];for(let[e,t]of Object.entries(o))s.push({kind:e,...t},{kind:e,near:t.near,at:[40-t.at[0],t.at[1]],px:t.px.map(([e,t,...n])=>[39-e,t,...n])});for(let e of s)e.px=e.px.filter(([e,t])=>r(e,t)),e.c=null,e.k=0;let c=[`blush`,`shadow`,`liner`,`lipstick`,`glitter`].flatMap(e=>s.filter(t=>t.kind===e));function l(){t.clearRect(0,0,40,40);for(let e of c)if(e.k>0)for(let[n,r,i,a]of e.px)e.kind===`glitter`&&a/e.px.length>e.k||(t.globalAlpha=i*(e.kind===`glitter`?1:e.k),t.fillStyle=e.kind===`glitter`?[`#fff6c8`,`#ffe08a`,`#ffffff`][a%3]:e.c,t.fillRect(n,r,1,1));s[0].k>.6&&(t.globalAlpha=.5,t.fillStyle=`#ffffff`,t.fillRect(21,34,2,1),t.globalAlpha=.25,t.fillStyle=`#3a0a28`,t.fillRect(16,33,8,1)),t.globalAlpha=1,n.needsUpdate=!0}try{localStorage.removeItem(`makeup`);let e=JSON.parse(localStorage.getItem(`makeup2`));Array.isArray(e)&&e.forEach(([e,t],n)=>{s[n]&&/^#[0-9a-f]{6}$/i.test(e)&&t>0&&(s[n].c=e,s[n].k=Math.min(1,+t))}),l()}catch{}let u=(e,t)=>Math.hypot(e.at[0]-t.x,e.at[1]-t.y)-e.near;return{w:40,h:40,canvas:e,texture:n,places:s,touch(e,t){if(e.kind===`wipe`){let e=s.filter(e=>e.k>0&&u(e,t)<0).sort((e,n)=>u(e,t)-u(n,t));if(!e.length)return!1;for(let t of e)t.k=Math.max(0,t.k-.25);return l(),!0}let n=s.filter(n=>n.kind===e.kind&&u(n,t)<0).sort((e,n)=>u(e,t)-u(n,t))[0];return!n||(n.c!==e.c&&(n.c=e.c,n.k=0),n.k>=1)?!1:(n.k=Math.min(1,n.k+(n.k?.12:.5)),l(),!0)},save(){try{localStorage.setItem(`makeup2`,JSON.stringify(s.map(e=>[e.c,e.k])))}catch{}}}})();function cb(e){let t={solid:new bd({uniforms:{uNight:e},vertexColors:!0,vertexShader:`varying vec3 vC,vN,vV; void main(){ vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vC,vN,vV; uniform float uNight; void main(){ vec3 n=normalize(vN); float l=dot(n,normalize(vec3(-.45,.75,.5))); vec3 o=vC*mix(mix(vec3(.66,.58,.82),vec3(.50,.42,.82),uNight),vec3(1.04,1.,1.04),smoothstep(-.5,.75,l)); float rim=1.-clamp(dot(n,normalize(vV)),0.,1.); o+=mix(vec3(1.,.3,.8),vec3(.25,.8,1.),step(0.,n.x))*rim*rim*rim*uNight*.4; gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`}),glow:new ls({vertexColors:!0,color:new Z(1.3,1.3,1.3)}),sheer:new ls({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,blending:2})},n=(e,n,r,i,[a,o,s,c,l,u],d)=>{let f=new ei;f.position.set(n,r,i),e.add(f);let p=new Map,m={},h=new Z;for(let e=a;e<c;e++)for(let t=o;t<l;t++)for(let n=s;n<u;n++){let r=d(e,t,n);r&&p.set(e+`,`+t+`,`+n,r)}for(let[e,t]of p){let[n,r,i]=e.split(`,`).map(Number),a=t[0]===`!`?`glow`:t[0]===`~`?`sheer`:`solid`,o=m[a]??={p:[],n:[],c:[]};h.set(a===`solid`?t:t.slice(1)),a===`solid`&&h.multiplyScalar(1-((n*73^r*151^i*283)&7)*.011);for(let e of ab){let t=p.get(n+e.n[0]+`,`+(r+e.n[1])+`,`+(i+e.n[2]));if(!(t&&t[0]!==`~`))for(let t of e.q)o.p.push((n+.5+t[0])*w6,(r+.5+t[1])*w6,(i+.5+t[2])*w6),o.n.push(...e.n),o.c.push(h.r,h.g,h.b)}}for(let e in m){let n=new ro;for(let[t,r]of[[`position`,`p`],[`normal`,`n`],[`color`,`c`]])n.setAttribute(t,new va(m[e][r],3));let r=new xs(n,t[e]);r.frustumCulled=!1,e===`sheer`&&(r.renderOrder=4),f.add(r)}return f},r=e=>e+.5,i=e=>e<0?-1-e:e,a=new ei,o=n(a,0,.98,0,[0,0,0,0,0,0],()=>null),s=n(o,0,0,0,[-9,-5,-8,9,3,8],(e,t,n)=>{let a=Math.max(Math.abs(r(e)),Math.abs(r(n))*1.12),o=3.6+(2-t)*.55;if(!(a>o||t<0&&a<o-1.7))return t===2?ib:t===-5?`!`+rb:(i(e)+i(n))%3?`#ff9ed6`:`#ff78c4`}),c=n(o,0,.13,0,[-5,0,-4,5,10,4],(e,t,n)=>{let r=i(e);if(!(r>=(t<2?3:4)||n<-3||n>2||t>7&&r>2)){if(t>8)return r<2&&n>-2&&n<2?eb:void 0;if(t===8)return ib;if(n===2){if(t===7&&r===0)return`!`+rb;if(t===7&&r<3||t===6&&r>0&&r<3)return nb;if(r===0)return`!`+nb}return t===0?`!`+nb:t%3?T6:E6}}),l=n(c,0,0,0,[-14,0,-6,14,10,-3],(e,t,n)=>{let r=i(e),a=[`...000...`,`..00000..`,`.0000000.`,`00000000.`,`.00000...`,`..000....`,`...0.....`][8-t];if(n===-5&&r>1&&r<11&&a?.[r-2]===`0`)return r%3?`~#ff8fd6`:`~#8fdcff`}),u=n(c,0,.56,0,[-9,0,-7,9,18,7],(e,t,n)=>{let r=i(e);if(r>6||t>12||n<-6||n>5||(r>5)+(t>11||t<1)+(n>4||n<-5)>1||t===0&&(r>3||n<-2))return;let a=tb[t>9||(e*7+t*3)%5?0:1];return n===5?t>=ob[r]+3?t===11&&r<3?`#d9bcff`:a:r===5?a:eb:r>4||t>9||n<1?a:eb}),d=n(u,0,0,0,[-9,0,-7,9,18,7],(e,t,n)=>{let r=i(e);if(r===7&&t>3&&t<9&&n>-3&&n<3)return n===0&&t===6?`!`+rb:ib;if(r===8&&t>4&&t<8&&n>-2&&n<2)return`!`+rb;if(n===-1||n===0){if(r===7&&t<12&&t>3||t===13&&r<6||t===12&&r===6)return ib;let e=t-13;if(e>0&&e<5&&r>=2+Math.floor(e/2)&&r<=6-Math.ceil(e/2))return n===0&&r===4&&e<4?`!`+nb:ib}}),f={open:[`.AAA`,`.WPA`,`.WPP`,`.PPP`,`.QQ.`],shut:[`....`,`....`,`....`,`A..A`,`.AA.`]},p={A:`#2a1140`,W:`#ffffff`,P:`#7a35e8`,Q:`#ff86d8`},m=(e,t)=>n(u,0,0,.004,[-7,0,5,7,9,6],(n,r)=>{let a=i(n),o=e[7-r];if(a>0&&a<5&&o){let e=p[o[a-1]];if(e)return e}if(r===2&&a>2&&a<5)return`#ffa3b8`;if(t&&r===1&&a<1)return`#d0527c`}),h=m(f.open,!0),g=m(f.shut,!0);g.visible=!1;let _=new xs(new sd(10*w6,10*w6),new bd({uniforms:{uNight:e,uMap:{value:sb.texture}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D uMap; uniform float uNight; void main(){ vec4 c=texture2D(uMap,v); if(c.a<.02) discard; gl_FragColor=vec4(c.rgb*mix(1.,.86,uNight),c.a);
#include <colorspace_fragment>
}`}));_.position.set(0,5*w6,.34400000000000003),_.frustumCulled=!1,u.add(_);let v=(e,t)=>{let n=9,r=0;for(let i=0;i<e.length-1;i++){let[a,o]=[e[i],e[i+1]],s=o.map((e,t)=>e-a[t]),c=tn.clamp(t.reduce((e,t,n)=>e+(t-a[n])*s[n],0)/s.reduce((e,t)=>e+t*t,0),0,1),l=Math.hypot(...t.map((e,t)=>e-a[t]-s[t]*c));l<n&&(n=l,r=(i+c)/(e.length-1))}return[n,r]},y=[-1,1].map(e=>n(u,e*.33,.52,-.1,[-12,-25,-7,12,4,5],(t,n,i)=>{let a=[r(t)*e,r(n),r(i)];if(Math.abs(a[0]-1)<2&&Math.abs(a[1])<1&&Math.abs(a[2])<2)return`!`+rb;let[o,s]=v([[1,0,0],[4.5,-1,-1],[6.5,-7,-2],[6,-14,-2],[8,-22,-3]],a);if(o>2.7*(1-s*s*.8))return;let c=(t+n+i&1)*.12;return tb[Math.min(3,Math.floor((s+c)*4))]})),b=[-1,1].map(e=>{let t=n(c,e*.275,.39,0,[-2,-5,-2,2,2,2],(e,t,n)=>t===-3?`!`+nb:t>0&&(e===-2||e===1)&&(n===-2||n===1)?void 0:T6);return{up:t,low:n(t,0,-.28,0,[-2,-7,-2,2,0,2],(e,t,n)=>t>-5?t===-4?`!`+rb:E6:e>-2&&n>-2?eb:void 0)}}),x=[-1,1].map(e=>{let t=n(o,e*.12,-.04,0,[-2,-8,-2,2,0,2],(e,t)=>t>-5?eb:t===-5?`!`+nb:T6);return{up:t,low:n(t,0,-.43,0,[-2,-10,-2,2,0,4],(e,t,n)=>{if(t===-10)return`!`+nb;if(t<-7)return`#f3e4f6`;if(!(n>1))return t<-4?ib:t===-4?`!`+rb:T6})}}),S=(e,t,n)=>!!(e*31+t*57+n*91&3),C=(e,t,n,r)=>e[((t*13^n*7^r*29)>>>0)%3],w=[`#86b0e6`,`#96bfef`,`#78a3db`],T=[`#f6f1f6`,`#ebe4ee`,`#fdfafd`],E=[`#fbe0e4`,`#f4d0d8`,`#fdebee`],D=[`#6aabea`,`#78b5f0`,`#5f9fe2`],O=`#d6ecff`,k=[`#fffaf0`,`#fff4e6`,`#f7ecde`],A=(e,t,r,i=1)=>{let a=n(e,0,0,0,t,r);return a.scale.set(.5*i,.5,.5*i),a},j=(e,t)=>Math.max(Math.abs(r(e)),Math.abs(r(t))),ee=(e,t,n,i)=>e.some(([e,a,o,s])=>Math.hypot(r(t)-e,r(n)-a,r(i)-o)<s+(S(t,n,i)?.35:-.1)),M=([e,t,n],i,a,o,s)=>{let c=Math.abs(r(a)-e),l=r(o)-t;return s!==n&&!(s===n+1&&c<1&&Math.abs(l)<1)?!1:c<4&&Math.abs(l)<.7+c*.55||l<0&&l>-i&&c>.6&&c<1.8},N=[[-9,14,11],[9,14,11]],P=[[-7,-4,15],[7,-4,15]],te=[[-10,5.5,12.5,1.9],[-8,2.5,13,1.9],[8,5.5,12.5,1.9],[10,2.5,13,1.9],[-3.4,6,8.6,1.7],[-.6,5,8.8,1.7]],F=Array.from({length:14},(e,t)=>{let n=t/14*Math.PI*2+.22,r=Math.sin(n),i=Math.cos(n),a=17/Math.max(Math.abs(r),Math.abs(i)*1.12);return[r*a,-9.6,i*a,1.7]}),I=[n(c,0,0,0,[-8,0,-7,8,12,7],(e,t,n)=>{let a=i(e),o=Math.max(r(a),Math.abs(n+.5)+.6);if(!(n>0&&a<(t>7?3:2))){if(t>7)return o<6.8&&o>3&&(t<10||o>4)&&(o<5.6||S(e,t,n))?C(E,e,t,n):void 0;if(!(o>6||o<3.6||o>5.6&&!S(e,t,n)))return n>3&&a===2?`#dfe9f5`:C(w,e,t,n)}}),(()=>{let e=n(c,0,0,0,[-4,0,-3,4,8,3],(e,t,n)=>t===7?S(e,t,n)?`#ffffff`:`#fdeef3`:C(D,e,t,n));return e.scale.set(1.07,1,1.09),e})(),n(o,0,0,0,[-11,-5,-10,11,4,10],(e,t,n)=>{let a=Math.max(Math.abs(r(e)),Math.abs(r(n))*1.12),o=t<-1,s=4.7+(2-t)*.45+(o?.7:0);if(t<-3)return a<s+ +!!S(e,t,n)&&a>s-2.2?C(T,e,t,n):void 0;if(!(a>s||a<s-1.9))return t===-1?e+n&1?`#ffffff`:`#dcecfb`:(i(e)+i(n))%3?C(D,e,t,n):`#5490d2`}),A(o,[-22,-17,-20,22,0,20],(e,t,n)=>P.some(r=>M(r,3,e,t,n))?O:ee(F,e,t,n)?`#ffffff`:void 0),A(c,[-12,-18,-10,13,22,17],(e,t,n)=>{if(t>14&&t<20){let t=Math.max(Math.abs(r(e))*.95,Math.abs(n+.5));if(t>4.6&&t<7.4)return(e+n+40)%3?`#4f86c8`:`#4176b8`}let i=11+Math.floor(Math.max(0,2-t)/4.5)+(t>12?Math.floor((12-t)/1.6):0);if(e>0&&e<7&&t<17&&t>-14&&(n===i||n===i+1))return t<-9?e%2?`#4f86c8`:void 0:e%2?`#4f86c8`:t%2?`#4176b8`:`#487ec0`;if(N.some(r=>M(r,9,e,t,n))||M([-2,12,7],6,e,t,n))return O;if(ee(te,e,t,n))return`#ffffff`}),n(u,0,0,0,[-12,1,-5,12,16,5],(e,t,n)=>{let a=i(e),o=Math.hypot((r(a)-8.4)*1.25,r(t)-6.2,n+.5);if(a>5&&o<3.7+(S(e,t,n)?.4:-.2)||!(n<-2||n>1)&&(t>8&&t<13&&a===7||t===13&&a>4&&a<8||t===14&&a<6))return C(T,e,t,n)}),...b.flatMap(({up:e,low:t})=>[n(e,0,0,0,[-4,-6,-4,4,4,4],(e,t,n)=>{let r=j(e,n);return r<3||r<3.6&&S(e,t,n)&&t<3?C(w,e,t,n):void 0}),n(t,0,0,0,[-5,-9,-5,5,1,5],(e,t,n)=>{let r=j(e,n);return t<-4?r<2.6&&!(t===-9&&r>2)?C(k,e,t,n):void 0:t<-1?r<3.6||r<4.6&&S(e,t,n)&&t===-3?C(E,e,t,n):void 0:r<3?C(w,e,t,n):void 0})]),...x.flatMap(({up:e,low:t})=>{let n=(e,t,n)=>{let r=e+n+40;return(r+t+80)%6==0||(r-t+80)%6==0?`#fff4f2`:`#e79aa4`};return[A(e,[-4,-16,-4,4,0,4],n,1.08),A(t,[-4,-16,-4,4,3,4],n,1.06),A(t,[-7,-13,-7,7,-4,7],(e,t,n)=>{let r=j(e,n);return t>-7?r<5.7?e+n&1?`#fff8ec`:`#f4eadb`:void 0:r<((t%3+3)%3?6:5.1)?e*3+t&3?`#97c1e8`:`#c6def2`:void 0})]})],L=(e,t,r,i)=>n(e,0,0,0,[-3,t,-3,3,r,5],i),R=x.map(({low:e})=>L(e,-11,-5,(e,t,n)=>t===-11?n<5?`#d9c3ae`:void 0:t<-7?C(k,e,t,n):n>2?void 0:C(T,e,t,n))),z=x.map(({low:e})=>{let t=L(e,-10,-5,(e,t,n)=>{let r=i(e);if(t<-7)return t===-10?`#7a5648`:n===4&&t===-8?void 0:n>1&&n<4&&t===-8&&r===0?`#dfe3ea`:`#ffffff`;if(!(n>2))return n===2&&r===0&&t%2?`#cfd6e2`:`#ffffff`}),n=new ls({color:`#e2f7ff`});for(let[e,r,i,a,o]of[[.022,.05,.47,-.655,.07],[.028,.08,.05,-.6,-.08],[.028,.08,.05,-.6,.2]]){let s=new xs(new wc(e,r,i),n);s.position.set(0,a,o),t.add(s)}return t}),B=new ei;B.position.set(0,.16,.46),c.add(B);let V=f4(`fork`);V.scale.setScalar(1.25),V.visible=!1,b[1].low.add(V);let H={winter:!1,skates:!1},ne=()=>{for(let e of I)e.visible=H.winter;for(let e of R)e.visible=H.winter&&!H.skates;for(let e of z)e.visible=H.skates;l.visible=d.visible=s.visible=!H.winter};ne(),a.scale.setScalar(1.18);let U=0,re=0,ie=2,ae=0,oe={},se={x:0,z:0,vx:0,vz:0},ce=new X,le=new X,ue=new nn,de={hy:0,pitch:0,lean:0,twist:0,bow:0,ll:0,rl:0,lz:-.03,rz:.03,lk:.05,rk:.05,la:0,ra:0,lo:.16,ro:.16,le:-.25,re:-.25,fork:0},fe={sit:{lean:-.06,ll:-1.5,rl:-1.5,lz:-.08,rz:.08,lk:1.45,rk:1.45,la:-.5,ra:-.5,le:-.5,re:-.5},type:{lean:.1,ll:-1.5,rl:-1.5,lz:-.08,rz:.08,lk:1.45,rk:1.45,la:-.85,ra:-.85,lo:.02,ro:.02,le:-.7,re:-.7},listen:{lean:-.06,ll:-1.5,rl:-1.5,lz:-.08,rz:.08,lk:1.45,rk:1.45,la:-1,ra:-1,lo:-.12,ro:-.12,le:-1,re:-1,bow:.25},lace:{lean:.75,ll:-1.45,rl:-1.45,lz:-.05,rz:.05,lk:1.2,rk:1.2,la:-.95,ra:-.95,lo:-.05,ro:-.05,le:-.2,re:-.2,bow:.25},lie:{ll:0,rl:.06,lk:.05,rk:.12,la:-.35,ra:-.35,lo:.2,ro:.2,le:-1.5,re:-1.5},use:{lean:.12,la:-1.15,ra:-.95,lo:0,ro:.05,le:-.45,re:-.55,bow:.12},back:{lean:.2,ll:.1,rl:-.25,lk:.35,rk:.45,la:.1,ra:.1,lo:1.15,ro:1.15,le:-.12,re:-.12},prep:{lean:.42,ll:-.55,lk:1.05,rl:.85,rk:.35,la:.7,ra:.7,lo:.5,ro:.5,le:-.1,re:-.1},pick:{lean:.5,ll:-.6,lk:1.15,rl:1.05,rk:.05,la:-.6,ra:.8,lo:.7,ro:.7,le:-.1,re:-.1},swing:{lean:.05,ll:.05,lk:.1,rl:-1.35,rk:1.05,la:-1.9,ra:-1.9,lo:.2,ro:.2,le:-.4,re:-.4},air:{lean:.02,ll:.06,rl:-.1,lz:.1,rz:-.1,lk:.08,rk:.1,la:-1,ra:-1,lo:-.32,ro:-.32,le:-1.75,re:-1.75},land:{lean:.3,rl:-.42,rk:.8,ll:1.05,lk:.02,lz:-.2,la:-.1,ra:-.1,lo:1.45,ro:1.45,le:-.05,re:-.05,bow:-.25},spin:{rl:-.45,rk:1.2,rz:-.1,la:-2.85,ra:-2.85,lo:.1,ro:.1,le:-.35,re:-.35,bow:-.15},sitspin:{lean:.55,ll:-1.75,lk:2.15,rl:-1.4,rk:.02,rz:.12,la:-1.35,ra:-1.35,lo:.05,ro:.05,le:-.1,re:-.1},camel:{pitch:1.32,lean:-.08,ll:-1.32,lk:.05,rl:.22,rk:.02,la:.1,ra:.1,lo:1.35,ro:1.35,le:0,re:0,bow:-.7},layback:{lean:-.75,ll:.05,rl:.55,rk:1.25,rz:.3,la:-2.5,ra:-2.5,lo:.55,ro:.55,le:-.7,re:-.7,bow:-.55},biellmann:{pitch:.3,lean:-.62,ll:-.3,lk:.03,rl:2.45,rk:.75,la:-3,ra:-3,lo:.05,ro:.05,le:-.35,re:-.35,bow:-.35},rippon:{lean:.02,ll:.06,rl:-.1,lz:.1,rz:-.1,lk:.08,rk:.1,la:-3,ra:-3,lo:-.12,ro:-.12,le:-.15,re:-.15,bow:-.1},twizzle:{lean:.05,ll:.02,lk:.06,rl:-.25,rk:.95,rz:-.12,la:-2.95,ra:-.6,lo:.05,ro:-.25,le:-.1,re:-1.4},bauer:{lean:-.72,ll:-.75,lk:1,lz:-.1,rl:.75,rk:.02,rz:.12,la:-2.6,ra:-2.3,lo:.5,ro:.8,le:-.2,re:-.2,bow:-.5},eagle:{lean:-.12,lz:-.55,rz:.55,lk:.02,rk:.02,la:-.5,ra:-.5,lo:1.5,ro:1.5,le:-.1,re:-.1,bow:-.2},lunge:{lean:.1,ll:-1.35,lk:1.55,rl:1.05,rk:.12,la:-2.2,ra:.5,lo:.3,ro:.9,le:-.2,re:-.1,bow:-.2},reach:{lean:-.16,ll:.03,rl:.3,rk:.35,la:-2.9,ra:.25,lo:.12,ro:.7,le:-.1,re:-.2,bow:-.4},reachR:{lean:-.16,rl:.03,ll:.3,lk:.35,ra:-2.9,la:.25,ro:.12,lo:.7,re:-.1,le:-.2,bow:-.4},hug:{lean:.2,ll:.02,rl:.22,rk:.3,la:-1,ra:-1,lo:-.35,ro:-.35,le:-1.55,re:-1.55,bow:.42},sway:{lean:-.05,ll:-.1,lk:.3,rl:.55,rk:.1,rz:.4,la:-1.5,ra:-1.2,lo:1,ro:.2,le:-.3,re:-.7,twist:.45},swayR:{lean:-.05,rl:-.1,rk:.3,ll:.55,lk:.1,lz:-.4,ra:-1.5,la:-1.2,ro:1,lo:.2,re:-.3,le:-.7,twist:-.45},kneel:{lean:.15,ll:-1.45,lk:1.55,rl:.15,rk:1.5,la:-2.5,ra:-2.2,lo:.4,ro:.55,le:-.3,re:-.3,bow:-.35},fly:{pitch:.75,lean:.1,ll:.75,lk:.1,rl:.35,rk:.1,la:-.2,ra:-.2,lo:1.45,ro:1.45,le:0,re:0,bow:-.4},bow:{lean:.95,ll:.12,rl:.75,lk:.25,rk:.2,la:-.6,ra:.5,lo:1.1,ro:1.1,le:-.2,re:-.2,bow:.3}},pe=new Set([`back`,`prep`,`pick`,`land`,`spin`,`sitspin`,`camel`,`layback`,`biellmann`,`bow`,`skate`,`twizzle`,`bauer`,`eagle`,`lunge`,`reach`,`reachR`,`hug`,`sway`,`swayR`,`kneel`]),me={ra:-.8,ro:-.7,re:-2.14,fork:1.6},he={ra:.42,ro:.45,re:-2.5,fork:-.5},ge=e=>{let t=e/1.5%1;return tn.smoothstep(t,.15,.45)*(1-tn.smoothstep(t,.65,.95))};return{root:a,fork:V,face:_,wear:H,dress:ne,hold(e){B.clear(),e&&B.add(e)},get held(){return B.children[0]??null},pose(e,t,n,r=0){U+=e*(n===`skate`?2.6+r*2.6:5+r*8.5);let i=Math.sin(U),s=Math.cos(U),l=n===`walk`?r:0,d=Math.sin(t*1.9)*.03,f=B.children.length>0&&(n===`walk`||n===`skate`);V.visible=n===`dine`,V.position.set(0,H.winter?-.3:-.2,.05),n!==`dine`&&(re=0);let p={...de,...fe[n]??{}};if(n===`jump`)Object.assign(p,{lean:.1,bow:.1,ll:-1,rl:.35,lk:1.4,rk:.7,la:-2.4,ra:-2.1,lo:.65,ro:.65});else if(n===`skate`)Object.assign(p,{lean:.12+.3*r,bow:-.05,ll:.1+Math.max(0,i)*.75*r-.25,rl:.1+Math.max(0,-i)*.75*r-.25,lz:-.04-Math.max(0,i)*.5*r,rz:.04+Math.max(0,-i)*.5*r,lk:.4+Math.max(0,-i)*.45*r,rk:.4+Math.max(0,i)*.45*r,la:-i*.5*r,ra:i*.5*r,lo:.35+.5*r,ro:.35+.5*r,le:-.2,re:-.2});else if(n===`walk`)Object.assign(p,{hy:Math.abs(s)*.075*l-.02*l,lean:.17*l+d*.5,bow:d,ll:i*.95*l,rl:-i*.95*l,lk:.12+Math.max(0,-s)*1.35*l,rk:.12+Math.max(0,s)*1.35*l,la:-i*.95*l+.05,ra:i*.95*l+.05,lo:.16+.06*l+d,ro:.16+.06*l+d,le:-.25-1.05*l,re:-.25-1.05*l});else if(n===`use`)p.la+=Math.sin(t*7)*.16,p.ra+=Math.cos(t*7)*.16;else if(n===`type`)p.le+=Math.sin(t*13)*.08,p.re+=Math.cos(t*11)*.08;else if(n===`dine`){let t=ge(re+=e);Object.assign(p,fe.sit,{lean:.12-.04*t,bow:.22-.2*t,la:-.75,lo:.1,le:-.5});for(let e in me)p[e]=me[e]+(he[e]-me[e])*t}else n===`eat`?Object.assign(p,fe.sit,{la:-.9+Math.sin(t*4)*.35,le:-1.35,ra:-.7,re:-.6,lean:.08}):n===`sit`||n===`listen`?p.lean+=d:n===`lace`&&(p.la+=Math.sin(t*9)*.12);f&&Object.assign(p,{la:-.75,ra:-.75,lo:.02,ro:.02,le:-.75,re:-.75}),H.winter&&(p.lo+=.12,p.ro+=.12);let m=1-Math.exp(-e*(n===`walk`&&l>.2?26:n===`air`||n===`rippon`?20:11));for(let e in p)oe[e]=(oe[e]??p[e])+(p[e]-(oe[e]??p[e]))*m;let _=(e,t)=>.43*Math.cos(e+oe.pitch)+.55*Math.cos(e+t+oe.pitch);ae+=(+!!pe.has(n)-ae)*m,o.position.y=.98+oe.hy+(Math.max(_(oe.ll,oe.lk),_(oe.rl,oe.rk))-.98)*ae,o.rotation.x=oe.pitch,c.rotation.x=oe.lean,c.rotation.y=i*.12*l+oe.twist,o.rotation.y=-i*.1*l,u.rotation.x=oe.bow-oe.lean*.6,u.rotation.y=n===`walk`&&!l?Math.sin(t*.6)*.22:0,u.rotation.z=Math.sin(t*.8)*.035,x[0].up.rotation.set(oe.ll,0,oe.lz),x[1].up.rotation.set(oe.rl,0,oe.rz),x[0].low.rotation.x=oe.lk,x[1].low.rotation.x=oe.rk,b[0].up.rotation.set(oe.la,0,-oe.lo),b[1].up.rotation.set(oe.ra,0,oe.ro),b[0].low.rotation.x=oe.le,b[1].low.rotation.x=oe.re,V.rotation.x=oe.fork,a.getWorldPosition(le);let v=le.clone().sub(ce).divideScalar(Math.max(e,.008));ce.copy(le),v.length()>80&&v.set(0,0,0),v.applyQuaternion(a.getWorldQuaternion(ue).invert());let S=tn.clamp(v.z*.055,-.4,1.15)-v.y*.02,C=tn.clamp(-v.x*.05,-.6,.6);se.vx+=((S-se.x)*60-se.vx*7)*e,se.vz+=((C-se.z)*60-se.vz*7)*e,se.x+=se.vx*e,se.z+=se.vz*e,y.forEach((e,n)=>e.rotation.set(se.x+Math.sin(t*2.2+n)*.05+(l?i*.08:0),0,se.z+(n?1:-1)*(.05+Math.max(0,se.x)*.25))),ie-=e,g.visible=ie<.12,h.visible=!g.visible,ie<0&&(ie=1.8+t*7.3%3)}}}var lb=`14px Consolas, "Cascadia Code Variable", monospace`,ub={wuthering:{file:`wuthering-heights`,title:`Wuthering Heights`,by:`Emily Brontë`,year:1847,cover:`#6f86d8`,ink:`#5a70c4`,line:`he is more myself than i am`,mark:`he’s more myself than I am`,from:`Catherine, chapter IX`},frankenstein:{file:`frankenstein`,title:`Frankenstein`,by:`Mary Shelley`,year:1818,cover:`#a994d6`,ink:`#6a4f9a`,line:`Beware, for I am fearless and therefore powerful.`,mark:`Beware, for I am fearless and therefore powerful`,from:`the creature, chapter 20`},pride:{file:`pride-and-prejudice`,title:`Pride and Prejudice`,by:`Jane Austen`,year:1813,cover:`#7fc4a8`,ink:`#2f6a55`,line:`You must allow me to tell you how ardently I admire and love you.`,mark:`You must allow me to tell you how ardently I admire and love you`,from:`Mr. Darcy, chapter 34`},eyre:{file:`jane-eyre`,title:`Jane Eyre`,by:`Charlotte Brontë`,year:1847,cover:`#e889b4`,ink:`#a03a6e`,line:`I am no bird; and no net ensnares me.`,mark:`I am no bird; and no net ensnares me`,from:`Jane, chapter XXIII`}},db={milk:[`the milk`,`Drink it`],juice:[`the juice`,`Drink it`],cake:[`the cake`,`Eat it`],friedEggs:[`the fried eggs`,`Eat it`],spaghetti:[`the spaghetti`,`Eat it`]},fb=[`friedEggs`,`spaghetti`,`cake`],pb=Math.PI,mb=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),hb={axel:[`Double Axel`,2.5],salchow:[`Double Salchow`,2],toe:[`Double toe loop`,2,`pick`],loop:[`Double loop`,2],flip:[`Double flip`,2,`pick`],lutz:[`Double Lutz`,2,`pick`]},gb={scratch:[`Scratch spin`,[[`spin`,3.4,17]]],sit:[`Sit spin`,[[`sitspin`,3.2,13]]],camel:[`Camel spin`,[[`camel`,3,9]]],layback:[`Layback spin`,[[`layback`,3.2,11]]],biellmann:[`Biellmann spin`,[[`layback`,1,10],[`biellmann`,2.8,12]]],combo:[`Combination spin`,[[`camel`,1.8,9],[`sitspin`,1.9,13],[`spin`,2.2,18]]],spiral:[`Spiral`]},_b=[`spiral`,`salchow`,`combo`,`lutz`,`axel`,`layback`,`toe`,`biellmann`];function vb(e,t){let n={d:t?.55:.85,pose:`skate`,v:6.4,name:null,off:[0,0]};if(hb[e]){let[t,r,i]=hb[e],a=e===`axel`,o=a?0:pb,s=o+r*2*pb;return[n,...a?[]:[{d:.4,pose:`back`,v:6.2,off:[0,pb]},{d:.3,pose:`back`,v:6,off:[pb,pb]}],{d:.45,pose:i??`prep`,v:5.8,off:[o,o],name:t},{d:.15,pose:`swing`,v:5.6,off:[o,o+.6]},{d:.94,pose:`air`,v:5,off:[o+.6,s],up:1.35,even:!0,leap:!0},{d:1.05,pose:`land`,v:4.6,off:[s,s],land:!0},{d:.45,pose:`skate`,v:4.4,off:[s,Math.ceil(s/(2*pb)-.01)*2*pb]}]}let[r,i]=gb[e];if(!i)return[n,{d:3,pose:`camel`,v:5,off:[0,0],name:r},{d:.4,pose:`skate`,v:4.6,off:[0,0]}];let a=0,o=[n,{d:.45,pose:`prep`,v:1.4,off:[0,.5],name:r}];a=.5;for(let[e,t,n]of i)o.push({d:t,pose:e,v:.05,off:[a,a+t*n],even:!0,turning:!0}),a+=t*n;let s=Math.ceil((a-pb)/(2*pb))*2*pb+pb;return o.push({d:.8,pose:`land`,v:2.4,off:[a,s],land:!0},{d:.4,pose:`skate`,v:3,off:[s,s+pb]}),o}function yb(e,t){let n=null,r=0,i=0,a=0,o=0,s=null,c=1,l=0,u=1.5,d=0,f=()=>Math.atan2((e.z-_2.z)/_2.rz,(e.x-_2.x)/_2.rx);return{get busy(){return!!n},get program(){return s===`program`||s===`memoriam`?s:null},get dir(){return a},get wide(){return!!n?.[r].wide},start(t){if(n)return;let p=t===`memoriam`?function(){let e=[],t=0,n=2*pb,r=(n,r,i,a=0,o={})=>{e.push({d:n,pose:r,v:i,off:[t,t+a],...o}),t+=a},i=(e,i=.45,a=`skate`,o=6)=>{let s=Math.ceil((t-(e?pb:0))/n-.02)*n+(e?pb:0);r(i,e&&a===`skate`?`back`:a,o,s-t)},a=(e,t,{pick:a,air:o=`rippon`,forward:s,hold:c=1.1,next:l}={})=>{e&&(i(!s,.5),r(.45,s?`skate`:`back`,6.2,0,{curve:.5}));let u=s?t+.5:t;r(e?.5:.34,a?`pick`:`prep`,5.8,0,{name:e??void 0}),r(.14,`swing`,5.6,.6),r(e?.96:.8,o,5,u*n-.6,{up:e?1.4:1.05,even:!0,leap:!0}),r(l?.3:c,`land`,4.8,0,{land:!0,curve:.55})},o=(e,t)=>t.forEach(([t,n,i],a)=>r(n,t,.05,n*i,{even:!0,turning:!0,name:a?void 0:e})),s=()=>r(.7,`land`,2.6,Math.ceil((t-pb)/n)*n+pb-t,{land:!0});r(2.2,`hug`,.1,0,{name:`In Memoriam`}),r(1.3,`reach`,.2),r(1.1,`swayR`,1.2,0,{name:``}),r(.9,`sway`,2.4,0,{curve:.8}),r(1.2,`skate`,5.4),i(!0),r(1.3,`back`,6.4,0,{curve:.7}),r(.8,`eagle`,6.2,pb/2),i(!1,.4),r(.4,`skate`,6.4),a(`Triple Axel`,3,{forward:!0,air:`air`}),r(.7,`reachR`,5,0,{name:``,curve:.8}),i(!1,.45),r(1.5,`bauer`,5.6,0,{curve:-.5}),r(.7,`sway`,5.4),a(`Triple flip`,3,{pick:!0}),r(.6,`swayR`,4.8,0,{name:``}),i(!1),r(1,`skate`,4.4),r(.6,`lunge`,3),r(.5,`prep`,1.4,.5),o(`Change foot combination spin`,[[`camel`,2.2,9],[`sitspin`,2.1,13],[`spin`,.5,9],[`layback`,1.2,11],[`biellmann`,2.2,12.5]]),s(),r(.6,`hug`,2.4,0,{name:``}),i(!1,.5,`reach`,3),r(1.4,`skate`,5.8),i(!0),r(1.6,`back`,6.6,0,{curve:.6}),a(`Triple Lutz`,3,{pick:!0,next:!0}),a(null,3,{pick:!0}),e.at(-1).name=`+ triple toe loop`,r(.8,`reach`,5,0,{curve:.8}),i(!1,.5),r(.5,`sway`,6,0,{name:`Step sequence`,curve:1.2}),r(1.5,`twizzle`,6,3*n,{even:!0,curve:0}),r(.5,`swayR`,6,0,{curve:-1.2}),r(1.2,`twizzle`,6,-2*n,{even:!0,curve:0}),r(.5,`lunge`,6,0,{curve:1});let c=(e,t)=>{for(let n of e)r(.42,n>0?`sway`:`swayR`,t,0,{curve:n*1.6,name:``}),r(.34,`back`,t,n*pb,{curve:n*1.2}),r(.4,n>0?`reach`:`reachR`,t,0,{curve:-n*1.5}),r(.36,`skate`,t,n*pb,{curve:-n})},l=()=>{r(.3,`prep`,6),r(.42,`fly`,6,pb,{up:.45,even:!0}),r(.4,`land`,5.8,0,{land:!0})};c([1,-1,1],6.4),r(1.2,`skate`,7.4),l(),i(!1,.4,`sway`,6),r(.9,`kneel`,5.4,0,{curve:.7}),r(.6,`reach`,5.6),r(1,`twizzle`,6,2*n,{even:!0,curve:0}),r(.5,`hug`,5.8,0,{curve:1.2}),r(1.5,`eagle`,6.8,pb/2,{curve:.5}),i(!1,.35),r(1.1,`skate`,7.4),c([-1,1,-1,1],6.6),r(1.3,`bauer`,6.8,0,{curve:-.7}),r(.6,`lunge`,6),i(!0,.4),r(1.2,`back`,7.2,0,{curve:.8}),r(.5,`reachR`,6.6,0,{curve:-1}),i(!1,.4),r(1.1,`twizzle`,6.2,-2*n,{even:!0,curve:0}),r(.5,`swayR`,6.2,0,{curve:1.2}),l(),i(!1,.4),r(1.1,`skate`,7.4),c([1,-1],6.6),r(1.2,`eagle`,6.8,-pb/2,{curve:-.5}),i(!1,.35),r(.8,`kneel`,5.6,0,{curve:-.7}),r(.6,`lunge`,5.4,0,{curve:.8}),r(2.6,`camel`,5.6,0,{name:`Spiral`,curve:.5}),r(.6,`skate`,3.4,0,{name:``}),r(.4,`prep`,1.8,.5),r(.55,`fly`,.8,5,{up:.75,even:!0,leap:!0,name:`Flying camel spin`}),o(void 0,[[`camel`,3.4,9.5],[`spin`,.7,12]]),s(),r(.6,`sway`,2.2,0,{name:``}),r(.5,`swayR`,1.6),r(.4,`prep`,.8,.4),o(`Layback spin`,[[`layback`,3.4,11],[`biellmann`,2.8,13]]),r(.7,`spin`,.05,Math.ceil(t/n)*n-t,{name:``}),r(1.1,`reach`,.05,0,{name:`In Memoriam`}),r(2.8,`hug`,.03),r(1.8,`bow`,.05,0,{name:`Thank you!`});let u=e.findIndex(e=>e.name===`Step sequence`),d=e.findIndex(e=>e.name===`Spiral`);return e.forEach((e,t)=>{e.wide=t>=u&&t<=d}),e}():t===`program`?_b.flatMap((e,t)=>vb(e,t>0)):vb(t);t===`program`&&p.push({d:.6,pose:`skate`,v:1,off:[0,0],name:``},{d:1.8,pose:`bow`,v:.1,off:[0,0],name:`Thank you!`}),n=p,s=t,r=0,i=0,o=Math.hypot(e.vx,e.vz),a=o>.6?Math.atan2(e.vx,e.vz):e.h;let[m,h]=y2(f()+.05,v2(e.x,e.z));c=(m-e.x)*Math.sin(a)+(h-e.z)*Math.cos(a)<0?-1:1,u=v2(e.x,e.z),d=0,l=0,this.begin()},begin(){let e=n[r];e.name!==void 0&&e.name!==null&&t.name(e.name),e.leap&&(t.dust(18),t.sound(`leap`)),e.land&&(t.dust(24),t.sound(`land`)),e.turning&&t.sound(`spin`)},stop(){n&&(n=null,s=null,e.y=0,t.name(``))},step(p){let m=n[r];i+=p;let h=Math.min(1,i/m.d),g=m.even?h:h*h*(3-2*h),_=m.turning;o+=(m.v-o)*(1-Math.exp(-p*(m.v<1.5?6:3.2)));let v=_?null:function(t,n){let r=s===`program`||s===`memoriam`,[i,o,p]=t.wide?[2.3,.6,3.5]:r?[2.05,.35,2.5]:[Math.min(2.5,Math.max(1.8,u)),.2,2],m=1-Math.exp(-n*.8);u+=(i-u)*m,d+=(o-d)*m;let h=f(),g=5/(14*v2(e.x,e.z)),[_,v]=y2(h+c*g,u+d*(Math.sin(l+g*p)+.3*Math.sin(l*.43+2))),y=Math.atan2(_-e.x,v-e.z)+(t.curve??0)*.4;return a+=Math.max(-2,Math.min(2,mb(a,y)*2.8))*n,()=>{l+=Math.abs(mb(h,f()))*p}}(m,p);e.vx=Math.sin(a)*o,e.vz=Math.cos(a)*o,e.x+=e.vx*p,e.z+=e.vz*p;let y=v2(e.x,e.z),b=Math.min(_2.reach,Math.max(1.05,y));b!==y&&(e.x=_2.x+(e.x-_2.x)*b/y,e.z=_2.z+(e.z-_2.z)*b/y),v?.(),e.y=m.up?4*m.up*h*(1-h):0,e.h=a+m.off[0]+(m.off[1]-m.off[0])*g;let x={pose:m.pose,turning:_,air:!!m.up,speed:m.pose===`skate`?.8:.5};return h>=1&&(r++,i=0,r>=n.length?(n=null,s=null,e.y=0,t.name(``)):this.begin()),x}}}var bb=`Consolas, "Cascadia Code Variable", monospace`;function xb([e,t,n,r],i,a=.3){let o=Math.ceil((n-e)/.3)+1,s=Math.ceil((r-t)/.3)+1,c=new Uint8Array(o*s).fill(1),l=t=>e+t*.3,u=e=>t+e*.3;for(let e=0;e<s;e++)for(let t=0;t<o;t++)for(let[n,r,s,d]of i)if(l(t)>n-a&&l(t)<s+a&&u(e)>r-a&&u(e)<d+a){c[e*o+t]=0;break}let d=(n,r)=>{let i=Math.max(0,Math.min(o-1,Math.round((n-e)/.3))),a=Math.max(0,Math.min(s-1,Math.round((r-t)/.3)));if(c[a*o+i])return a*o+i;let l=-1,u=1e9;for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=(t-i)**2+(e-a)**2;n<u&&c[e*o+t]&&(u=n,l=e*o+t)}return l},f=(e,t)=>{let n=e%o,r=Math.floor(e/o),i=t%o,a=Math.floor(t/o),s=Math.max(Math.abs(i-n),Math.abs(a-r))*2;for(let e=1;e<s;e++){let t=e/s;if(!c[Math.round(r+(a-r)*t)*o+Math.round(n+(i-n)*t)])return!1}return!0};return(e,t)=>{let n=d(...e),r=d(...t);if(n===r||n<0)return[t];let i=new Float32Array(o*s).fill(1e9),a=new Int32Array(o*s).fill(-1),p=[[0,n]];for(i[n]=0;p.length;){let e=0;for(let t=1;t<p.length;t++)p[t][0]<p[e][0]&&(e=t);let[,t]=p[e];if(p[e]=p[p.length-1],p.pop(),t===r)break;let n=t%o,l=Math.floor(t/o);for(let e=-1;e<2;e++)for(let u=-1;u<2;u++){let d=n+u,f=l+e,m=f*o+d;if(!u&&!e||d<0||f<0||d>=o||f>=s||!c[m]||u&&e&&!(c[l*o+d]&&c[f*o+n]))continue;let h=i[t]+(u&&e?1.414:1);h<i[m]-1e-4&&(i[m]=h,a[m]=t,p.push([h+Math.hypot(d-r%o,f-Math.floor(r/o)),m]))}}if(a[r]<0)return[t];let m=[r];for(;m[0]!==n;)m.unshift(a[m[0]]);let h=[],g=0;for(;g<m.length-1;){let e=m.length-1;for(;e>g+1&&!f(m[g],m[e]);)e--;h.push([l(m[e]%o),u(Math.floor(m[e]/o))]),g=e}return h[h.length-1]=t,h}}var Sb=e=>document.querySelector(e),Cb=(e,t={},...n)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t))e.startsWith(`on`)?r.addEventListener(e.slice(2),n):r.setAttribute(e,n);return r.append(...n.flat().filter(e=>e!=null)),r},wb=(e,t=`btn quiet`)=>Cb(`a`,{class:t,href:e.url,...e.url.startsWith(`mailto:`)?{}:{target:`_blank`,rel:`noopener`}},e.label),Tb=i2.links.filter(e=>e.url),Eb=e=>{try{history.replaceState(null,``,e)}catch{}},e8=e=>a2.find(t=>t.id===e),t8=e=>e.app?Cb(`button`,{class:`btn`,onclick:()=>$.app(e.id)},`Open`):null,$={open:null,running:!1,onRun:()=>{},onClose:()=>{},init({door:e,sound:t}){Sb(`#b-door`).onclick=e,Sb(`#b-projects`).onclick=()=>this.show(`projects`),Sb(`#b-hello`).onclick=()=>this.show(`hello`),Sb(`#b-sound`).onclick=t,Sb(`#close`).onclick=()=>this.hide(),i2.cvUrl?Sb(`#b-cv`).href=i2.cvUrl:Sb(`#b-cv`).hidden=!0},show(e){let t=e8(e);Sb(`#panel-body`).replaceChildren(...(t?[Cb(`p`,{class:`kind`},t.kind),Cb(`h2`,{id:`panel-title`},t.title),Cb(`p`,{class:`lead`},t.summary),Cb(`div`,{class:`row`},t8(t),(t.links??[]).map(e=>wb(e))),t.images?.length?Cb(`div`,{class:`shots`,tabindex:`0`,"aria-label":`Pictures of ${t.title}`},t.images.map(e=>Cb(`img`,{src:e.src,alt:e.alt,width:1120,height:630,loading:`lazy`}))):null,(t.text??[]).map(e=>Cb(`p`,{},e)),t.points?.length?Cb(`ul`,{},t.points.map(e=>Cb(`li`,{},e))):null,Cb(`p`,{class:`tech`},`Made with ${(t.tech??[]).join(`, `)}`)]:e===`about`?[Cb(`h2`,{id:`panel-title`},i2.name),Cb(`p`,{class:`lead`},i2.intro),Cb(`div`,{class:`row`},i2.cvUrl?wb({label:`Open my CV`,url:i2.cvUrl},`btn`):null,Tb.map(e=>wb(e)))]:e===`hello`?[Cb(`h2`,{id:`panel-title`},`Say hello`),Cb(`p`,{class:`lead`},`You can find me here:`),Cb(`div`,{class:`row`},Tb.map(e=>wb(e,`btn`)))]:[Cb(`h2`,{id:`panel-title`},`Projects`),a2.map(e=>Cb(`article`,{},Cb(`h3`,{},e.title),Cb(`p`,{},e.summary),Cb(`p`,{class:`tech`},(e.tech??[]).join(`, `)),Cb(`div`,{class:`row`},t8(e),Cb(`button`,{class:`btn quiet`,onclick:()=>$.show(e.id)},`Read more`),(e.links??[]).map(e=>wb(e))))),Cb(`h2`,{},`The pink room`),Cb(`p`,{},`The study of this house is my first site: a pink room, and a dragon that flies between floating islands.`),Cb(`div`,{class:`row`},Cb(`a`,{class:`btn quiet`,href:`https://fearlessturtle.github.io/`},`Go to the pink room`))]).flat().filter(Boolean)),Sb(`#panel`).hidden=!1,Sb(`#panel`).scrollTop=0,document.body.classList.add(`reading`),this.open=e,Eb(`#${e}`),Sb(`#close`).focus({preventScroll:!0})},hide(){this.open&&(this.open=null,Sb(`#panel`).hidden=!0,document.body.classList.remove(`reading`),Eb(location.pathname),this.onClose())},acts(e){let t=Sb(`#acts`);this.list=e??[],t.hidden=!this.list.length,document.body.classList.toggle(`acting`,!t.hidden),t.replaceChildren(...this.list.map((e,t)=>Cb(`button`,{...e.off?{disabled:``}:{},onclick:()=>e.run?.()},e.off?null:Cb(`kbd`,{},String(t+1)),e.label))),document.body.style.setProperty(`--acts`,`${t.offsetHeight}px`)},press(e){let t=this.list?.[e];return!t||t.off?!1:(t.run?.(),!0)},figure(e){let t=Sb(`#figure`);t.textContent=e,t.classList.toggle(`on`,!!e)},app(e){let t=e8(e);this.frame(t.app,t.title)},frame(e,t,n=``){let r=Sb(`#inside`),i=Cb(`iframe`,{src:e,title:t,allow:`fullscreen; autoplay; encrypted-media`});Sb(`#inside-close`).classList.toggle(`wide`,!!n),Sb(`#inside-close`).textContent=n||`×`,r.prepend(i),r.hidden=!1,this.running=!0,this.onRun(!0);let a=()=>{removeEventListener(`keydown`,o,!0),r.hidden=!0,i.remove(),this.running=!1,this.onRun(!1)},o=e=>{e.code===`Escape`&&(e.stopPropagation(),a())};addEventListener(`keydown`,o,!0),Sb(`#inside-close`).onclick=a,Sb(`#inside-close`).focus()},hint(e,t=7e3){let n=Sb(`#hint`);n.textContent=e,n.classList.add(`on`),clearTimeout(this.timer),this.timer=setTimeout(()=>n.classList.remove(`on`),t)},tag(e,t,n){let r=Sb(`#tag`);r.classList.toggle(`on`,!!e),e&&(r.textContent=e,r.style.translate=`${Math.min(t+16,innerWidth-r.offsetWidth-8)}px ${n+18}px`)}},{clamp:n8,lerp:r8}=tn,i8=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),a8=e=>document.querySelector(e),o8=matchMedia(`(pointer: coarse)`).matches,s8=matchMedia(`(prefers-reduced-motion: reduce)`).matches,c8;try{c8=new C0({canvas:a8(`#world`),antialias:!1,powerPreference:`high-performance`})}catch{}c8?async function(){await Promise.race([document.fonts.load(`800 40px Consolas, "Cascadia Code Variable"`,`MÜ`),new Promise(e=>setTimeout(e,900))]);let e=c8.domElement;gv.value=1,c8.toneMapping=4,c8.toneMappingExposure=1.05,c8.shadowMap.enabled=!0,c8.shadowMap.type=1,c8.shadowMap.autoUpdate=!1;let t=new Em(c8),n=(e,...n)=>{let r=new li;r.background=new Z(e);for(let[e,t,i,a,o,s,c]of[[n[0],5,0,6,0,7,7],[n[1],6,-6,1,0,2,5],[n[2],6,6,1,0,2,5],[n[3],4,0,1,6,8,3]]){let n=new xs(new sd(s,c),new ls({color:new Z(e).multiplyScalar(t),side:2}));n.position.set(i,a,o),n.lookAt(0,0,0),r.add(n)}return t.fromScene(r,.03).texture},r=n(`#1c1440`,`#ffb3e0`,`#ff4fb8`,`#3fdcff`,`#ffc48f`),i=n(`#8a7460`,`#fff4e4`,`#ffdcb4`,`#cfe6ff`,`#ffe4c4`),a=function(){let e=new li,t=[],n=new dy,r=fy(3),i=new ei,a=[0,1,2,3].map(e=>m2(e,512,400)),o=[];e.background=new Z(`#010107`),e.fog=new ci(`#010107`,64,150);let s=(e,n,r)=>(e.traverse(e=>{e.userData.act=n,e.userData.name=r}),t.push(e),e),c=(e,t,n,r,i,a,o,c)=>{let l=new xs(new wc(e,t,n));return l.position.set(r,i,a),l.updateMatrixWorld(),s(l,o,c)},l=(e,t,r,a,o)=>{let s=new dy,c=new En().makeRotationY(a).setPosition(e,t,r);o(s,(e,t,n,r,a=0,o=0)=>(e.position.set(t,n,r),e.rotation.set(o,a,0,`YXZ`),e.updateMatrix(),e.applyMatrix4(c),i.add(e),e),(e,t,n,r)=>{let o=new X(...e).applyMatrix4(c);return p2(i,t,n,r,o.toArray(),[0,a],.4)});for(let[e,t]of Object.entries(s.lists))for(let r of t)r.applyMatrix4(c),(n.lists[e]??=[]).push(r)},u=[[-2.6,9.2,0],[7.8,9,Math.PI]],d=Math.PI,f=b2,p=-b2,m=(e,t,n,i,a,o)=>{for(let o=0;o<7;o++){let s=o*2.4,c=a*.5*Math.sqrt(o/7);e.ball(a*(.4+r()*.15),[`#2f7f6c`,`#3f9c74`,`#58b57c`][o%3],t+Math.cos(s)*c,n+a*(.35+r()*.35),i+Math.sin(s)*c,{seg:8,mat:`cloth`})}for(let s=0;s<6;s++)e.ball(a*.13,s%3?o:x2,t+Math.cos(s*2.1)*a*.5,n+a*(.7+r()*.3),i+Math.sin(s*2.1)*a*.5,{seg:6,mat:s%3?`soft`:`cloth`})},h=(e,t,n)=>u2(a[e],t,n,1.05),g=(e,t,n,r,i,a=C2,o=.09)=>{for(let i=0;i<=r;i++)e.box(i%r?.055:.14,n,.1,a,-t/2+i*t/r,0,o,{round:0});for(let r=0;r<=i;r++)e.box(t+.14,r%i?.055:.14,.1,a,0,r*n/i-(r%i?.03:.07),o,{round:0})},_=(e,t,n,r,i,a,{kind:o=2,cols:s=4,rows:c=3,box:u,hood:d,c:f=C2}={})=>l(e,t,n,r,(e,t,n)=>{if(t(h(o,i,a),0,a/2,.06),g(e,i,a,s,c,f),e.box(i+.5,.15,.45,f,0,-.2,.18),e.box(i+.4,.14,.24,f,0,a+.06,.1),d){e.box(i+.9,.1,1.1,d,0,a+.38,.5,{r:[.38,0,0]});for(let t=0;t<=Math.round((i+.9)/.3);t++)e.tube([[-(i+.9)/2+t*.3,a+.68,.02],[-(i+.9)/2+t*.3,a+.28,1.02]],.05,`#58a488`,{seg:1,sides:5});for(let t of[-1,1])e.tube([[t*i*.45,a-.2,.05],[t*i*.45,a+.22,.85]],.05,f,{seg:1})}if(u){e.box(i+.2,.4,.55,f,0,-.62,.42,{round:.04});for(let t=0;t<Math.round(i*1.6);t++)m(e,-i/2+.25+t*.62,-.34,.45,.46,t%2?`#ffb5a0`:`#ffd98a`)}n([0,a*.5,.4],`#ff9a4f`,i*1.9,a*1.8)}),v=(e,t,n,r,i=1,a=o4)=>{e.cyl(.02,.02,.4*i,t4,t,n,r,{seg:5}),e.cyl(.2*i,.2*i,.08*i,t4,t,n-.06*i,r,{seg:12}),e.ball(.3*i,a,t,n-.4*i,r,{s:[1,1.2,1],mat:`lamp`,seg:14});for(let a=-1;a<2;a++)e.torus((.3-Math.abs(a)*.03)*i,.012*i,C2,t,n-.4*i+a*.15*i,r,{r:[b2,0,0],seg:18,sides:4});e.cyl(.16*i,.12*i,.08*i,t4,t,n-.82*i,r,{seg:12}),e.cyl(.03*i,.05*i,.24*i,`#ff6a3c`,t,n-1.06*i,r,{seg:6})},y=(e,t,n,r,i=o4)=>l(e,t,n,r,(e,t,n)=>{e.tube([[0,0,0],[0,.3,.3],[0,.25,.7]],.045,E2,{seg:8,mat:`metal`}),v(e,0,0,.7,.85,i),n([0,-.3,.3],i,3,3)}),b=(e,t,n=.09,r=`#c98a3c`)=>{e.tube(t,n,r,{seg:t.length*7,sides:8,mat:`metal`});for(let i of t.slice(1,-1))e.ball(n*1.35,r,...i,{seg:9,mat:`metal`})},x=(e,t,n,r=.7,i=.028,a=`#4a2a20`)=>e.tube([t,[(t[0]*2+n[0])/3,Math.min(t[1],n[1])*.33+(t[1]*2+n[1])/3*.67-r*.8,(t[2]*2+n[2])/3],[(t[0]+n[0]*2)/3,Math.min(t[1],n[1])*.33+(t[1]+n[1]*2)/3*.67-r*.8,(t[2]+n[2]*2)/3],n],i,a,{seg:20,sides:5}),S=(e,t,n,r,i=1)=>l(e,t,n,r,(e,t)=>{e.box(1.5*i,1.05*i,.62*i,`#c9a27a`,0,0,.42*i,{round:.06}),e.cyl(.4*i,.4*i,.05,t4,-.25*i,.5*i,.75*i,{r:[b2,0,0]});let n=new ei,r=new dy;for(let e=0;e<5;e++)r.box(.14*i,.34*i,.02,E2,0,.02,0,{round:0,r:[0,.3,0]}),r.lists.solid.at(-1).applyMatrix4(new En().makeRotationZ(e*1.257));n.add(r.build({cast:!1})),t(n,-.25*i,.5*i,.79*i),o.push(e=>n.children.forEach(t=>{t.rotation.z=e*5}));for(let t=0;t<4;t++)e.torus((.12+t*.09)*i,.012,`#e8cfa8`,-.25*i,.525*i,.82*i,{seg:22,sides:4});for(let t=0;t<5;t++)e.box(.36*i,.05*i,.03,t4,.48*i,(.2+t*.14)*i,.74*i,{round:0});for(let t of[-.5,.5])e.tube([[t*i,-.4*i,0],[t*i,-.03,.6*i]],.04,E2,{seg:1,mat:`metal`});b(e,[[.7*i,.25*i,.3],[.95*i,.25*i,.2],[.95*i,-1.2*i,.12]],.05,`#d08a5c`)}),C=(e,t)=>{for(let[n,r,i,a,o,s]of t)e.box(i,a,o,s,n,r,o/2+.02,{round:.04}),e.box(i*.7,.04,.03,t4,n,r+a*.75,o+.03,{round:0}),e.ball(.035,s4,n+i*.32,r+a*.3,o+.03,{mat:`lamp`,seg:6})},w=(e,t)=>{for(let[n,r]of t)e.box(.82,.36,.13,`#dc7a35`,n,r,.04,{round:.04}),e.box(.82,.36,.12,S2,n+.44,r-.41,.04,{round:.04})},T=(e,t,n=900,r=170,i=104)=>l2(n,r,a=>{a.textAlign=`center`;do a.font=`800 ${i}px ${s2}`,i*=.95;while(a.measureText(e).width>n*.9);a.shadowColor=t,a.shadowBlur=40,a.fillStyle=`#fff6e4`;for(let t=0;t<3;t++)a.fillText(e,n/2,r/2+i*.36)}),E={neuroscope:(e,t,n)=>{e.fillStyle=`#06123c`,e.fillRect(0,0,t,n);for(let r=0;r<5;r++){e.strokeStyle=[i4,r4,s4,`#ffd36a`,a4][r],e.lineWidth=5,e.beginPath();for(let i=0;i<=t;i+=4)e.lineTo(i,n*(.34+r*.13)+Math.sin(i*.05*(r+1))*9+Math.sin(i*.21+r)*12*Math.exp(-(((i/t-.3-r*.1)*9)**2)));e.stroke()}},"sports-manager":(e,t,n)=>{e.fillStyle=`#0f7a5c`,e.fillRect(0,0,t,n),e.fillStyle=`#15936c`;for(let r=0;r<t;r+=80)e.fillRect(r,0,40,n);e.strokeStyle=`#fff6e4`,e.lineWidth=6,e.strokeRect(24,n*.28,t-48,n*.64),e.beginPath(),e.moveTo(t/2,n*.28),e.lineTo(t/2,n*.92),e.stroke(),e.beginPath(),e.arc(t/2,n*.6,n*.14,0,7),e.stroke(),e.fillStyle=`#ffb347`,e.beginPath(),e.arc(t*.66,n*.5,22,0,7),e.fill()},"exam-scheduler":(e,t,n)=>{e.fillStyle=`#4a1712`,e.fillRect(0,0,t,n);for(let r=0;r<4;r++)for(let i=0;i<6;i++)e.fillStyle=(i*5+r*3)%7<3?[`#ff7a4a`,`#ffd98a`,`#ffe08a`][(i+r)%3]:`#a3241c`,e.beginPath(),e.roundRect(28+i*(t-56)/6,n*.3+r*n*.16,(t-56)/6-10,n*.16-10,8),e.fill()}},D=e=>l2(560,360,(t,n,r)=>{(E[e.id]??(t=>{t.fillStyle=e.color??`#4a1712`,t.fillRect(0,0,n,r)}))(t,n,r),t.fillStyle=`rgba(4,4,24,.55)`,t.fillRect(0,0,n,r*.23),t.fillStyle=`#fff`,t.textAlign=`center`,t.font=`800 48px ${s2}`,t.fillText(e.title,n/2,r*.165)}),O=a2.map(e=>({p:e,map:D(e)})),k=(e,t=300,n=300)=>l2(t,n,r=>{let i=[[`#ff5236`,`#6a1812`],[`#ffb02c`,`#7a1812`],[`#ffb05c`,`#b0301c`],[`#ff8a3c`,`#5a1410`],[`#2bd0a4`,`#1c4a3c`]][e%5];r.fillStyle=i[1],r.fillRect(0,0,t,n),r.translate(t/2,n/2),r.fillStyle=i[0];for(let e=0;e<9;e++)for(let t=0;t<6;t++)for(let[n,a]of[[36,1],[30,0],[22,1],[16,0],[9,1]])r.fillStyle=i[1-a],r.beginPath(),r.arc((t-2.5)*72+e%2*36,(e-3)*36+20,n,0,7),r.fill();r.fillStyle=i[1],r.beginPath(),r.arc(0,0,122,0,7),r.fill(),r.fillStyle=`#fff3e4`;let a=e%5;if(r.beginPath(),a===0){r.arc(0,10,72,0,7),r.moveTo(-70,-10),r.lineTo(-62,-96),r.lineTo(-10,-54),r.moveTo(70,-10),r.lineTo(62,-96),r.lineTo(10,-54),r.fill(),r.strokeStyle=`#2a1c56`,r.lineWidth=8,r.lineCap=`round`;for(let e of[-1,1])r.beginPath(),r.arc(e*30,2,13,3.4,6),r.stroke();r.beginPath(),r.arc(-9,24,9,0,3.1),r.arc(9,24,9,3.14,0,!0),r.stroke()}else if(a===1)r.fillRect(-16,-84,14,120),r.fillRect(56,-98,14,116),r.fillRect(-16,-98,86,30),r.ellipse(-28,40,34,25,-.3,0,7),r.ellipse(44,22,34,25,-.3,0,7),r.fill();else if(a===2){r.fillRect(-86,0,172,20),r.arc(0,14,80,0,Math.PI),r.fill(),r.strokeStyle=`#fff3e4`,r.lineWidth=9;for(let e of[-34,0,34])r.beginPath(),r.moveTo(e,-20),r.quadraticCurveTo(e+18,-46,e,-64),r.quadraticCurveTo(e-18,-84,e,-104),r.stroke()}else if(a===3)for(let e=0;e<6;e++)r.rotate(Math.PI/3),r.fillRect(-6,0,12,98),r.save(),r.translate(0,62),r.rotate(.8),r.fillRect(-5,0,10,38),r.rotate(-1.6),r.fillRect(-5,0,10,38),r.restore();else r.moveTo(0,84),r.bezierCurveTo(-130,-10,-66,-110,0,-40),r.bezierCurveTo(66,-110,130,-10,0,84),r.fill()}),A=(e,t,n,r,i,a,o,c,l,u,d=0)=>{e.box(o+.26,c+.26,.26,t4,r,i-.13,a-.16,{round:.05,r:[d,0,0]});let f=t(u2(n,o,c,1.15),r,i+c/2,a+.02,0,d);return l&&s(f,l,u),f};n.box(11.1,.55,9.9,T2,0,0,0,{round:.08}),n.box(10,5.3,8.8,`#bf431b`,0,0,0,{round:.03,mat:`matte`});for(let[e,t,n,r]of[[0,4.4,10,0],[0,-4.4,10,d],[5,0,8.8,f],[-5,0,8.8,p]])l(e,0,t,r,e=>{let t=Math.round(n/2.4);for(let r=0;r<=t;r++)e.box(.3,4.8,.26,C2,-n/2+r*n/t,.5,.05);e.box(n+.2,.26,.3,C2,0,4.85,.06),e.box(n+.1,.16,.2,C2,0,.9,.05);for(let t=0;t<n*1.5;t++)e.box(.62,.26,.1,[`#7a6e68`,`#6e625c`,`#8a7d76`][t%3],-n/2+.2+t*.66,.05+t%2*.24,.56,{round:.06});for(let t=0;t<n*1.2;t++)e.box(.12,.16,1,C2,-n/2+.2+t*.82,5.14,.6)});py(n,my(0,0,13.4,12.2),my(-.3,0,7.2,6.2),5.5,1.7,{glow:r4}),n.box(7.2,4,6.2,w2,-.3,6.9,0,{round:.02,mat:`matte`});for(let[e,t,n,r]of[[-.3,3.1,7.2,0],[-.3,-3.1,7.2,d],[3.3000000000000003,0,6.2,f],[-3.9,0,6.2,p]])l(e,6.9,t,r,e=>{let t=Math.round(n/1.8);for(let r=0;r<=t;r++)e.box(.24,3.9,.2,C2,-n/2+r*n/t,0,.05);for(let t of[.3,2.95,3.6])e.box(n+.2,.2,.22,C2,0,t,.05);for(let t=0;t<n*1.2;t++)e.box(.11,.15,.9,C2,-n/2+.2+t*.82,3.7600000000000002,.5)});py(n,my(-.3,0,10.4,9.4),my(-.3,0,4.4,.5),10.8,3.1,{lift:1,glow:i4}),n.box(5,.5,.42,e4,-.3,13.780000000000001,0,{round:.1}),n.box(5.1,.14,.54,`#58a488`,-.3,14.26,0),l(-.3,14.360000000000001,0,0,e=>Ey(e,0,1.08,96));let j=e=>hy(8,-.4,e,8,Math.PI/8),ee=3.05,M=ee*Math.cos(Math.PI/8),N=2*ee*Math.sin(Math.PI/8);n.add(new el(3.6,3.7,.55,8).rotateY(Math.PI/8),T2,{p:[8,.275,-.4],flat:!0}),n.add(new el(ee,ee,4.6,8).rotateY(Math.PI/8),S2,{p:[8,2.3,-.4],flat:!0,mat:`matte`}),py(n,j(4.5),j(1.9),4.6,1.5,{lift:.6,glow:a4,color:`#c9301f`,rib:`#f07a3e`,dark:`#5a1410`}),n.add(new el(1.75,1.75,1.5,8).rotateY(Math.PI/8),w2,{p:[8,6.5,-.4],flat:!0}),py(n,j(3),j(.25),7.05,2.3,{lift:.6,glow:r4,color:`#c9301f`,rib:`#f07a3e`,dark:`#5a1410`});for(let[e,t]of[[9.4,.36],[9.85,.26],[10.2,.18]])n.ball(t,n4,8,e,-.4,{s:[1,.8,1],mat:`metal`});n.cyl(.02,.09,.8,n4,8,10.3,-.4,{mat:`metal`}),n.ball(.12,r4,8,11.15,-.4,{mat:`lamp`});for(let e=0;e<8;e++){let t=e*Math.PI/4,r=8+Math.sin(t)*M,i=-.4+Math.cos(t)*M;n.cyl(.15,.15,4.2,C2,8+Math.sin(t+Math.PI/8)*ee,.4,-.4+Math.cos(t+Math.PI/8)*ee,{seg:8}),l(8+Math.sin(t)*1.62,5.95,-.4+Math.cos(t)*1.62,t,(e,t)=>{t(h(2,.95,.9),0,.5,.03),g(e,.95,.9,3,2,C2,.06)});{let r=[8+Math.sin(t+Math.PI/8)*4.55,4.95,-.4+Math.cos(t+Math.PI/8)*4.55];e!==5&&e!==6&&v(n,...r,.8,e%2?`#ff8a5c`:o4)}e!==6&&(l(r,0,i,t,e=>{e.box(N,.2,.22,C2,0,4.25,.04),e.box(N,.14,.18,C2,0,1.15,.04)}),e===0||e===1||e===3||e===7)&&_(r,1.5,i,t,1.55,2.4,{kind:e===1?2:0,cols:3,rows:4})}l(8+M,0,-.4,f,(e,t,n)=>{e.torus(.98,.15,C2,0,2.85,.1),t(new xs(new Ec(.95,30),new ls({map:a[2]})),0,2.85,.08);for(let t of[-.4,0,.4])e.box(.06,1.75,.08,C2,t,1.98,.12,{round:0}),e.box(1.75,.06,.08,C2,0,2.82+t,.12,{round:0});n([0,2.85,.4],`#ff9a4f`,4,4),e.box(2.5,.2,1.5,C2,0,1,.8);for(let t of[-1,1])e.tube([[t,.2,.1],[t,1,1.2]],.08,C2,{seg:1});for(let t=0;t<6;t++)e.cyl(.045,.045,.75,`#e0482c`,-1.15+t*.46,1.2,1.45,{seg:7});e.box(2.5,.09,.12,`#e0482c`,0,1.95,1.45);for(let t of[-.75,.75])m(e,t,1.25,1,.6,`#ff8a5c`)}),l(8+M*.707,0,-.4-M*.707,Math.PI*.75,e=>{e.box(1.1,.9,.7,`#e0482c`,0,.55,.5)}),l(2.4,0,4.4,0,(e,t,n)=>{for(let t=0;t<3;t++)e.box(3.2-t*.2,.19,2.3-t*.5,[`#7a6e68`,`#8a7d76`,`#9a8c84`][t],0,t*.19,1.25-t*.2);for(let t of[-1,1])e.cyl(.16,.18,3.4,`#c4261c`,t*1.4,.4,1.75,{seg:12}),e.box(.45,.2,.45,T2,t*1.4,.32,1.75),v(e,t*1.4,3.35,2.15,.95,t<0?o4:`#ff8a5c`),e.tube([[t*1.4,3.35,1.75],[t*1.4,3.75,2.15]],.04,n4,{seg:2,mat:`metal`});e.box(2.3,3.1,.14,C2,0,.55,.12);for(let n of[-1,1]){t(h(2,.86,1.5),n*.5,2.55,.22),e.box(.95,2.8,.1,`#c22a1c`,n*.5,.6,.16,{round:.02});for(let t=0;t<4;t++)e.box(.86,.05,.05,C2,n*.5,1.8+t*.5,.25,{round:0});for(let t=0;t<3;t++)e.box(.05,1.5,.05,C2,n*.5-.22+t*.22,1.8,.25,{round:0});e.box(.7,.7,.05,`#e8542f`,n*.5,.85,.22),e.torus(.1,.025,n4,n*.16,1.62,.28,{mat:`metal`,seg:14})}n([0,2.2,.35],`#ff9a4f`,4,4.4),n([0,.6,1.5],o4,5,3)}),py(n,my(2.4,5.75,4.5,3.6),my(2.4,5.300000000000001,2.2,.4),4.1,1.3,{lift:.55,gap:.36,glow:`#ff9a5a`,color:`#c9301f`,rib:`#f07a3e`,dark:`#5a1410`}),c(2.7,3.8,2.4,2.4,1.9,5.5,`enter`,`come in`);for(let e of[-1,1])l(2.4+e*1.4,0,6.15,0,t=>e2(t,0,0,.75,2.75,.25,.085,e));for(let[e,t,n]of u)l(e,0,t,n,e=>{e.box(3.3,.22,1.25,`#e9e4dc`,0,0,0,{round:.04}),e.box(3,.42,.95,`#f7f3ec`,0,.2,0,{round:.03}),e.box(3.2,.12,1.15,`#e9e4dc`,0,.6,0,{round:.03});for(let t=0;t<6;t++)for(let n of[-1,1])e.torus(.12,.03,`#c9402a`,-1.2+t*.48,.41,n*.48,{seg:14,sides:5});Ey(e,.7,.44,60)});l(-.7,0,4.800000000000001,0,(e,t,n)=>{e.box(1.7,3.5,1.3,`#c9301f`,0,.15,.65,{round:.12,mat:`gloss`}),e.box(1.75,.5,1.35,`#7a1812`,0,2.75,.65,{round:.06}),s(t(u2(T(`projects`,r4,420,120,80),1.55,.44,1.3,{transparent:!0}),0,3,1.34),`projects`,`the projects`),e.box(1.15,1.75,.08,t4,-.18,.9,1.29),e.box(1.05,1.65,.04,`#fff1d0`,-.18,.95,1.32,{mat:`soft`,round:0});for(let t=0;t<4;t++){for(let n=0;n<5;n++)e.cyl(.075,.075,.26,[r4,`#ffb347`,`#43d68a`,a4,`#ff7a2c`][(n+t*2)%5],-.58+n*.2,1+t*.4,1.4,{seg:9,mat:`gloss`});e.box(1.05,.035,.14,E2,-.18,.96+t*.4,1.38,{round:0})}for(let t=0;t<6;t++)e.ball(.045,t%2?s4:r4,.62,1.2+t*.2,1.33,{mat:`lamp`,seg:7});e.box(1.1,.28,.08,t4,-.18,.4,1.3);for(let t of[-1,1])e.box(.04,3.2,.04,i4,t*.86,.3,1.27,{mat:`lamp`,round:0});e.add(new el(.35,.95,.65,4).rotateY(Math.PI/4),`#c9301f`,{p:[0,3.9,.65],s:[1.2,1,.9],flat:!0}),e.box(.9,.45,.12,r4,0,4.15,.65),n([0,1.8,1.7],i4,4.6,5)}),c(1.7,3.7,1.3,-.7,2,5.45,`projects`,`the projects`),l(-3.2,0,4.95,0,(e,t,n)=>{for(let t of[-1,1]){let n=new El([[0,0],[1.25,0],[1.35,1.35],[.85,1.55],[.65,2.5],[1.1,2.75],[1.05,3.3],[0,3.3]].map(e=>new Y(...e)));e.add(new rd(n,{depth:.12,bevelEnabled:!1}),`#a3241c`,{p:[t*.68+.06,.1,0],r:[0,-b2,0]}),e.tube([[t*.74,.15,1.27],[t*.74,1.45,1.37],[t*.74,1.66,.87],[t*.74,2.6,.68],[t*.74,2.86,1.12],[t*.74,3.4,1.06]],.03,i4,{mat:`lamp`,seg:40,sides:5})}e.box(1.24,1.3,1.1,t4,0,.1,.6),e.box(1.24,.1,.6,r4,0,1.45,1.05,{r:[.35,0,0]}),e.cyl(.03,.03,.25,E2,-.3,1.5,1.05),e.ball(.08,`#ff4a5a`,-.3,1.78,1.05,{mat:`gloss`});for(let t=0;t<3;t++)e.cyl(.06,.06,.06,[s4,`#ffd36a`,i4][t],.08+t*.18,1.55,1.05,{mat:`lamp`,seg:10});t(u2(O[1%O.length].map,1.1,.8,1.2),0,2.15,.82,0,-.2),t(u2(T(`play`,i4,300,100,74),1.1,.4,1.3),0,3.12,1.17),e.box(1.24,.5,.2,`#a3241c`,0,2.88,1.05),n([0,1.7,1.5],a4,4,5)}),c(1.5,3.4,1.4,-3.2,1.8,5.6000000000000005,`open:${a2[Math.min(1,a2.length-1)].id}`,a2[Math.min(1,a2.length-1)].title);{let e=`  ${i2.name}   *   ${a2.map(e=>e.title).join(`   *   `)}   *   ice skating   *   piano   *   hot soup   *`,t=l2(2048,96,(t,n,r)=>{t.fillStyle=`#090a1c`,t.fillRect(0,0,n,r),t.font=`800 58px ${s2}`;let i=t.createLinearGradient(0,0,n,0);[`#ff6a3c`,`#ffd36a`,`#8affc0`,`#ffd98a`,`#ffb45c`,`#ff6a3c`].forEach((e,t)=>i.addColorStop(t/5,e)),t.fillStyle=i,t.fillText(e,0,68,n),t.fillStyle=`rgba(9,10,28,.55)`;for(let e=0;e<n;e+=6)t.fillRect(e,0,1.6,r);for(let e=0;e<r;e+=6)t.fillRect(0,e,n,1.6)});t.wrapS=al,t.repeat.x=.42,o.push(e=>{t.offset.x=e*.035%1}),l(-2.3,4.35,6.0200000000000005,0,(e,n,r)=>{e.box(5.2,.98,.3,`#12305c`,0,0,0),e.box(5.3,.05,.05,i4,0,-.02,.16,{mat:`lamp`,round:0}),n(u2(t,4.9,.72,1.35),0,.49,.165);for(let t of[-2.2,0,2.2])e.tube([[t,.6,-1.5],[t,.6,-.1]],.07,E2,{seg:1,mat:`metal`})})}_(-1.9,7.65,3.1,0,2.3,2.1,{kind:1,cols:4}),_(1.4,7.65,3.1,0,2.3,2.1,{kind:2,cols:4,hood:e4}),l(-.3,0,0,0,(e,t,n)=>{e.box(7.4,1.25,.2,t4,0,11.75,4.35),e.box(7.55,.07,.07,r4,0,11.72,4.46,{mat:`lamp`,round:0}),e.box(7.55,.07,.07,r4,0,12.98,4.46,{mat:`lamp`,round:0});for(let t of[-3,0,3])e.tube([[t,11.3,2.8],[t,12.3,4.25]],.07,E2,{seg:1,mat:`metal`});s(t(u2(T(i2.name.split(` `).slice(0,2).join(` `),r4,1100,180,120),7.1,1.15,1.4),0,12.370000000000001,4.47),`about`,i2.name),n([0,12.3,4.7],r4,10,4.5)});for(let e of[-4.4,4.4])v(n,e*1.45,6.05,5.9,.9,e<0?`#ff8a5c`:o4);l(-5.75,0,4.7,-.5,(e,t,n)=>{for(let t of[-.75,.75])e.cyl(.08,.1,16.6,E2,t,0,-.35,{seg:8,mat:`metal`});for(let t=0;t<10;t++)e.tube([[-.75,.6+t*1.6,-.35],[.75,1.6+t*1.6,-.35]],.04,E2,{seg:1,sides:5,mat:`metal`});let r=6.7;O.slice(0,3).forEach(({p:n,map:i},a)=>{let o=[1.75,1.9,1.7][a],s=[2.75,2.4,2.65][a];A(e,t,i,a%2?.22:-.1,r,.12,s,o,`open:${n.id}`,n.title),r+=o+.55}),A(e,t,k(0),0,r,.1,1.25,1.25),n([0,8,.7],i4,6,10),e.box(1.3,.12,.6,E2,0,3.2,0);for(let[t,n]of[[0,r4],[1,a4]])e.tube([[-1.1,15.3+t*.5,0],[-2.7,16.1+t*.55,.3]],.09,n,{seg:1,mat:`lamp`});e.cyl(.03,.03,1.7,E2,.75,16.6,-.35,{mat:`metal`}),e.ball(.12,`#ff4a5a`,.75,18.35,-.35,{mat:`lamp`,seg:8})}),c(1.7,5,1.2,-5.8,2.5,4.7,`open:${a2[0].id}`,a2[0].title),l(-5.6,.2,4.9,-.5,(e,t)=>{C(e,[[0,.3,1.6,1.3,.8,`#b8683a`],[-.25,1.65,1,1,.65,`#c9a27a`],[.5,1.65,.5,.7,.5,r4]])}),l(3.5,11.200000000000001,1.8,.25,(e,t)=>{e.cyl(.12,.16,2,E2,0,-.6,0,{mat:`metal`}),e.box(2,2.6,1.7,`#8a2a1c`,0,1.2,0,{round:.1}),e.box(1.75,2.35,.08,t4,0,1.32,.85);for(let[t,n]of[[2.05,.62],[3.15,.3]])e.torus(n,.08,`#f0b64a`,0,t,.93,{seg:30}),e.add(new tl(n*.92,n*.45,28,1,!0),`#235a78`,{p:[0,t,.82],r:[-b2,0,0]}),e.ball(n*.34,r4,0,t,.86,{mat:`gloss`});for(let t=0;t<6;t++)e.box(1.5,.1,.06,t4,0,1.6+t*.32,-.87,{round:0});e.box(.06,2,1.2,i4,-1.02,1.5,0,{mat:`lamp`,round:0});for(let t=0;t<4;t++)e.box(.06,.2,1.1,t4,1.02,1.5+t*.5,0,{round:0}),e.ball(.05,[s4,r4,i4,`#ffd36a`][t],1.06,1.8+t*.5,.3,{mat:`lamp`,seg:6})});let P=new ei;{let e=new dy;e.add(new ud(2.1,30,10,0,6.3,0,.85),`#9a4422`,{p:[0,-1.4,0],s:[1,1,1]}),e.add(new ud(2.04,30,10,0,6.3,0,.85).scale(-1,1,1),`#c96a34`,{p:[0,-1.4,0]}),e.torus(1.56,.06,`#f0b64a`,0,0,0,{r:[b2,0,0]});for(let t=0;t<3;t++)e.tube([[Math.cos(t*2.09)*1.5,0,Math.sin(t*2.09)*1.5],[0,-1.15+2,0]],.03,E2,{seg:1,sides:5});e.cyl(.13,.13,.4,r4,0,.7,0,{mat:`lamp`,seg:10});let t=e.build();t.scale.y=-1;let n=new ei;n.add(t),n.rotation.x=.9,P.add(n)}P.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.side=2)}),P.position.set(-3.6,13.200000000000001,-2.6),e.add(P),o.push(e=>{P.rotation.y=2.6+Math.sin(e*.25)*.9}),n.cyl(.13,.17,2.6,E2,-3.6,10.700000000000001,-2.6,{mat:`metal`});for(let[e,t,n]of[[5.6,-3.9,0],[3.4,-4.7,.25]])l(e,6.5,t,Math.PI-.5+n,e=>{e.cyl(.09,.12,2.3,E2,0,0,0,{mat:`metal`}),e.box(2.6,.12,1.8,`#2c4a5a`,0,2.3,0,{r:[.55,0,0],mat:`gloss`});for(let t=0;t<5;t++)e.box(.05,.05,1.8,`#ffd27a`,-1.25+t*.625,2.44,0,{r:[.55,0,0],round:0});for(let t=0;t<4;t++){let n=-.87+t*.58;e.box(2.6,.05,.05,`#ffd27a`,0,2.42-Math.sin(.55)*n,Math.cos(.55)*n+.05,{round:0})}});for(let[e,t,r,i]of[[2.6,12.200000000000001,-2.2,4.6],[-2.6,12.200000000000001,1.9,4],[6.6,7.2,-2.4,4.2]]){n.cyl(.05,.09,i,E2,e,t,r,{mat:`metal`,seg:8});for(let a=0;a<3;a++)n.box(1.1-a*.25,.05,.05,E2,e,t+i*(.65+a*.13),r,{mat:`metal`});n.ball(.1,`#ff4a5a`,e,t+i+.08,r,{mat:`lamp`,seg:8})}x(n,[2.6,16.4,-2.2],[-2.6,15.8,1.9],1.3,.035),x(n,[2.6,16.200000000000003,-2.2],[6.6,11.2,-2.4],1.2,.035),x(n,[-2.6,15.8,1.9],[-5.8,16.2,4.5],1,.035),x(n,[2.6,15.8,-2.2],[3.4,14.600000000000001,1.6],.7,.035);{let e=[[-6.4,6.2,6],[-3,5.5,6.6],[1.5,6.2,6.6],[5.2,5.3999999999999995,5.4],[8,5.6,4.4],[11.4,5,2],[12.2,5.3,-.4],[11,4.9,-3.2],[7.6,5.5,-5],[5.5,5.8,-6],[1,5.3999999999999995,-6.6],[-3,5.8,-6.6],[-6.6,6.1,-6.1],[-7.2,5.5,-2],[-7,5.7,2.4],[-6.4,6.2,6]],t=new fl(e.map(e=>new X(...e)));n.tube(e,.02,t4,{seg:110,sides:4});for(let e=0;e<74;e++){let r=t.getPointAt(e/74);n.ball(.09,[`#ffd98a`,r4,i4][e%3],r.x,r.y-.12,r.z,{mat:`lamp`,seg:7})}}l(-5,0,0,p,(e,t,n)=>{w(e,[[-3.2,3.9],[2.6,3.7],[.3,1.6],[-1,4.1],[3.2,1.7]]),e.box(2.7,2.7,1.5,`#a3241c`,.7,1.55,.8,{round:.06}),t(h(1,1.9,1.6),.7,3,1.58);for(let t=0;t<4;t++)e.box(.06,1.6,.08,C2,-.25+t*.633,2.2,1.6,{round:0});for(let t of[2.2,2.95,3.78])e.box(2,.08,.1,C2,.7,t,1.6,{round:0});for(let t of[-1,1])e.tube([[.7+t,.6,.1],[.7+t,1.55,1.3]],.1,C2,{seg:1});e.box(2.9,.06,.06,r4,.7,1.52,1.56,{mat:`lamp`,round:0}),n([.7,3,1.9],`#ff9a4f`,4.6,4),e.cyl(.85,.85,2.7,`#b5522a`,-2.7,1.1,1.05,{seg:26});for(let t of[1.3,2.4,3.5])e.torus(.87,.05,`#f0b64a`,-2.7,t,1.05,{r:[b2,0,0]});e.ball(.85,`#b5522a`,-2.7,3.8,1.05,{s:[1,.4,1]});for(let t of[.6,2.2,3.9,5.4])e.cyl(.07,.07,1.2,E2,-2.7+Math.cos(t)*.7,0,1.05+Math.sin(t)*.7,{seg:7,mat:`metal`});e.cyl(.24,.24,.05,`#fff3e4`,-2.7,2.7,1.9,{r:[b2,0,0]}),e.box(.03,.2,.03,r4,-2.7,2.72,1.94,{round:0}),b(e,[[-1.85,1.6,1],[-1.35,1.6,.8],[-1.35,4.6,.3],[-.9,4.9,.3],[3.9,4.6,.35],[3.9,.3,.3]]),b(e,[[-1.9,1.3,1.1],[-1.15,1.1,.4],[2.6,1.1,.3],[2.6,.2,.3]],.065,`#d08a5c`),e.torus(.24,.045,`#ff4a5a`,-1.35,2.9,1,{seg:18}),C(e,[[2.95,2.1,.95,1.25,.5,`#c9a27a`],[2.9,.6,1.1,1.2,.55,`#e0482c`]]);for(let t=0;t<4;t++)x(e,[2.6+t*.2,3.3,.3],[.9-t*.7,4.7,.25],.5+t*.15)}),_(-3.9,7.7,1.2,p,1.9,1.9,{kind:1,cols:3,box:!0}),S(-3.9,7.800000000000001,-1.7,p,.9),y(-5,4.4,3.4,p,`#ffd98a`),l(-3.9,9.9,0,p,(e,t,n)=>{e.box(.9,.12,2.2,E2,-.35,.2,1,{mat:`metal`}),e.box(.22,2.6,1.3,t4,-.35,-2.5,1.65);for(let e of[-1,1])t(u2(l2(130,260,(e,t,n)=>{e.fillStyle=`#3a100c`,e.fillRect(0,0,t,n),e.font=`800 58px ${s2}`,e.textAlign=`center`,e.shadowBlur=20,[[`C`,r4],[`A`,i4],[`T`,`#ffd36a`]].forEach(([n,r],i)=>{e.shadowColor=r,e.fillStyle=r,e.fillText(n,t/2,74+i*78)})}),1.2,2.5,1.3),-.35+e*.12,-1.2,1.65,e*b2)}),l(-5,0,0,p,(e,t,n)=>{for(let t of[2.2,4.1])e.tube([[t,4.5,0],[t,4.3,1.9]],.05,E2,{seg:1,mat:`metal`});e.tube([[1.9,4.32,1.8],[4.4,4.32,1.8]],.04,n4,{seg:1,mat:`metal`});for(let[t,n,r,i]of[[2.45,.6,.95,`#ff7a4a`],[3.15,.55,.7,`#fff0dc`],[3.8,.6,1.05,`#ffd98a`]])e.box(n,r,.05,i,t,4.34-r,1.8,{mat:`cloth`,r:[0,0,(t-3)*.05]});e.box(3.2,.12,1.5,`#c9301f`,.7,4.3,1.3,{r:[.35,0,0]});for(let t=0;t<9;t++)e.tube([[-.8+t*.375,4.68,.62],[-.8+t*.375,4.16,2.02]],.06,`#f07a3e`,{seg:1,sides:5});v(e,-.75,4.15,1.95,.7,`#ff8a5c`),v(e,2.1,4.15,1.95,.7),e.box(1.1,.5,.14,t4,-4,3.3,.5),t(u2(T(`tea`,s4,260,120,84),1,.44,1.3),-4,3.55,.59),e.tube([[-4,3.55,0],[-4,3.55,.45]],.06,E2,{seg:1,mat:`metal`})}),l(10.2,0,1.8000000000000003,b2/2,(e,t,n)=>{e.tube([[.55,3.75,0],[.55,3.75,1.75]],.06,E2,{seg:1,mat:`metal`}),e.box(.24,2.3,1.05,t4,.55,1.45,1.15);let r=l2(140,300,(e,t,n)=>{e.fillStyle=`#3a100c`,e.fillRect(0,0,t,n),e.textAlign=`center`,e.font=`800 70px ${s2}`,e.shadowBlur=22,[...`ICE`].forEach((n,r)=>{e.shadowColor=e.fillStyle=[i4,`#fff1d0`,r4][r],e.fillText(n,t/2,84+r*90)})});for(let e of[-1,1])t(u2(r,.95,2.15,1.35),.55+e*.13,2.6,1.15,e*b2);n([.55,2.6,1.2],i4,3.4,4.4)});let te=[[-2.6,-4.4],[-2.6,-5.9],[-1.2,-7.300000000000001],[1.2,-7.300000000000001],[2.6,-5.9],[2.6,-4.4]];{let e=new El(te.map(([e,t])=>new Y(e,-t)));n.add(new rd(e,{depth:.75,bevelEnabled:!1}),T2,{r:[-b2,0,0]})}for(let e=0;e<5;e++){let[t,n]=[te[e],te[e+1]],r=Math.hypot(n[0]-t[0],n[1]-t[1]),i=Math.atan2(-(n[1]-t[1]),n[0]-t[0])+Math.PI;l((t[0]+n[0])/2,.75,(t[1]+n[1])/2,i,(e,t,n)=>{t(h(3,r,2.9),0,1.45,0),g(e,r,2.9,4,4,`#c4261c`,.03),n([0,1.5,.5],`#ff9a6a`,r*1.7,4.6)})}py(n,[[-3.3,-4.300000000000001],[-3.3,-6.2],[-1.5,-8],[1.5,-8],[3.3,-6.2],[3.3,-4.300000000000001]],[[-1.2,-4.300000000000001],[-1.2,-4.7],[-.6,-5.1000000000000005],[.6,-5.1000000000000005],[1.2,-4.7],[1.2,-4.300000000000001]],3.75,1.35,{lift:.4,gap:.36,glow:`#ff9a5a`,color:`#c9301f`,rib:`#f07a3e`,dark:`#5a1410`});for(let[e,t]of[[-3.3,-6.300000000000001],[3.3,-6.300000000000001],[-1.5,-8.15],[1.5,-8.15]])v(n,e,4,t,.75,e<0?o4:`#ff8a5c`);l(0,0,-4.4,d,(e,t,n)=>{w(e,[[3.9,4.2],[-4.2,4.1],[4.3,1.6],[-3.6,1.5]]),e.box(1.5,2.9,1.1,`#8a2a1c`,-3.95,.5,.65,{round:.08});for(let[t,n]of[[1.35,.46],[2.5,.42]])e.torus(n,.07,`#f0b64a`,-3.95,t,1.23,{seg:26}),e.cyl(n*.9,n*.9,.04,t4,-3.95,t-.02,1.2,{r:[b2,0,0]}),e.ball(n*.35,r4,-3.95,t,1.2,{mat:`gloss`});e.box(1.1,.8,.8,r4,-3.95,3.4,.5,{round:.06});for(let t of[-.25,.25])e.torus(.16,.05,t4,-3.95+t,3.8,.92,{seg:16});C(e,[[3.9,.5,1.4,2.1,.7,`#f2dcb8`],[3.6,2.75,.8,1,.55,`#c9a27a`],[4.5,2.75,.55,.75,.4,`#ffb347`]]),t(u2(T(`power`,s4,300,90,60),1,.3,1),3.9,2.1,.75),b(e,[[4.75,.3,.25],[4.75,4.6,.25],[2.6,4.75,.3]],.1);for(let t=0;t<4;t++)x(e,[3.3+t*.35,3.7,.4],[-3.2-t*.3,4.3,.6],.25+t*.12,.035)}),_(-2.1,7.65,-3.1,d,1.8,2,{kind:1,cols:3,hood:e4}),S(1.7,8.1,-3.1,d,1.05),l(.1,7.4,-3.1,d,(e,t,n)=>{e.box(.7,.7,.6,E2,-.1,-.1,.25,{mat:`metal`}),e.box(.6,3.1,.5,`#a8825e`,-.1,.5,.3,{mat:`metal`});for(let t=0;t<5;t++)e.box(.72,.09,.62,E2,-.1,.7+t*.6,.3,{mat:`metal`})}),y(3,4.6,-4.4,d,`#ff8a5c`),y(-4.6,4.6,-4.4,d,`#ffd98a`),l(-.3,11.5,-4,d,(e,t,n)=>{let r=(t,n,r=.065)=>e.tube(t.map(([e,t])=>[e*1.25,.5+t*1.25,0]),r,n,{mat:`lamp`,seg:50});r([[-.85,0],[-.95,.85],[-.82,1.6],[-.42,1.25],[0,1.3],[.42,1.25],[.82,1.6],[.95,.85],[.85,0],[.4,-.25],[-.4,-.25],[-.85,0]],r4);for(let t of[-1,1])r([[t*.5,.72],[t*.35,.86],[t*.2,.72]],i4,.055),r([[t*.75,.42],[t*1.25,.5]],i4,.035),r([[t*.75,.28],[t*1.25,.24]],i4,.035),e.tube([[t*.7,-.4,.6],[t*.7,.2,0]],.06,E2,{seg:1,mat:`metal`});r([[-.22,.34],[-.09,.25],[0,.35],[.09,.25],[.22,.34]],`#ffe08a`,.05),A(e,t,k(1),-2.9,.2,.05,1.6,1.6),A(e,t,k(2),2.8,.1,.05,1.8,1.8);for(let t of[-2.9,2.8])e.tube([[t,-.5,.7],[t,.6,-.2]],.08,E2,{seg:1,mat:`metal`});n([0,1.2,.4],r4,7,5)}),_(3.3000000000000003,7.7,-1.3,f,1.9,1.9,{kind:2,cols:3,hood:e4}),l(3.3000000000000003,7.5,1.4,f,(e,t,n)=>{A(e,t,k(3),0,.35,.4,1.7,1.7),e.tube([[0,1.1,0],[0,1.1,.3]],.1,E2,{seg:1,mat:`metal`}),n([0,1.2,.8],a4,4,4)}),l(5,0,3.5,f,(e,t)=>{C(e,[[0,1.7,.95,1.3,.5,`#c9a27a`],[.1,.6,.8,.9,.6,`#ffb347`]]),b(e,[[-.7,.3,.25],[-.7,4.7,.25]]);for(let t=0;t<3;t++)x(e,[-.2+t*.2,3,.3],[-.6,4.6-t*.2,.3],.2)}),l(5,0,-3.8,f,e=>{b(e,[[.2,.3,.3],[.2,4.7,.3]],.12),C(e,[[-.35,1.4,.7,1.1,.45,r4]])}),l(8+M*.707,0,-.4-M*.707,Math.PI*.75,(e,t,n)=>{A(e,t,k(4),0,2,.3,1.5,1.5),n([0,2.7,.6],`#2bd0a4`,4,4)}),S(8,2.2,-.4-M,d,.85),l(8,0,-.4-M,d,e=>{e.box(1.5,1.3,.8,`#b8683a`,0,.5,.55,{round:.06});for(let t=0;t<4;t++)e.box(1.2,.08,.05,t4,0,.75+t*.22,.97,{round:0})}),l(5,0,6.4,-.25,(e,t)=>{e.cyl(.07,.09,1.3,C2,0,0,0),e.box(.8,.6,.55,r4,0,1.25,0,{round:.12}),e.box(.5,.05,.03,t4,0,1.62,.28,{round:0}),e.box(.05,.4,.05,`#ffd36a`,.44,1.6,0)}),c(1,2,.8,5,1.1,6.4,`hello`,`say hello`);for(let[e,t,r]of[[.55,6.2,.8],[4.4,5.6,.9],[-4.9,6,.9],[10.6,2.8,.8],[-6,-4.9,1],[4.6,-5.9,.9]])n.cyl(.42*r,.3*r,.62*r,[`#e0482c`,`#b5522a`,`#c9301f`][Math.round(e+9)%3],e,0,t,{seg:18,mat:`gloss`}),m(n,e,.5*r,t,r,`#ffb5a0`);let{x:F,z:I,rx:L,rz:R}=_2,z=Math.PI*.25,B=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},V=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},H=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=B(0,1,e-n),a=B(0,1,t-r),o=(e,t,n)=>e+(t-e)*n;return o(o(V(n,r),V(n+1,r),i),o(V(n,r+1),V(n+1,r+1),i),a)},ne=(e,t)=>{let[n,r]=y2(e,1-t),i=.1+.9*B(.16,.36,Math.abs(Math.atan2(Math.sin(e-z),Math.cos(e-z)))),a=.35+H(n*.45,r*.45)*.8+H(n*1.3,r*1.3)*.3;return .03+B(-.03,.045,t)*Math.exp(-(((t-.045)/.06)**2))*1.05*a*i};n.ball(1.1,x2,12.05,-.05,8.35,{s:[1.05,.62,1.2],seg:22,mat:`cloth`}),n.ball(.7,x2,11.1,0,9,{s:[1.3,.5,1],mat:`cloth`});let U=(e,t,n,r)=>{let i=[],a=[],o=[],s=[];for(let c=0;c<=t;c++)for(let l=0;l<=e;l++){let u=l/e*Math.PI*2,d=n(u,c/t);if(i.push(...d),o.push(d[0],d[2]),a.push(...r(u,c/t,d[0],d[2])),l<e&&c<t){let t=c*(e+1)+l;s.push(t,t+e+1,t+1,t+1,t+e+1,t+e+2)}}let c=new ro;return c.setAttribute(`position`,new va(i,3)),c.setAttribute(`uv`,new va(o,2)),c.setAttribute(`color`,new va(a,4)),c.setIndex(s),c.computeVertexNormals(),c.attributes.normal.getY(e*2)<0&&(s.reverse(),c.setIndex(s),c.computeVertexNormals()),c};{let t=new xs(U(380,34,(e,t)=>{let n=-.03+t**1.5*.68,[r,i]=y2(e,1-n);return[r,ne(e,n),i]},(e,t,n,r)=>{let i=-.03+t**1.5*.68,a=.9+H(n*.8,r*.8)*.1;return[a*.93,a*.97,a,1-B(.16+H(n*.35,r*.35)*.16,.6,i)]}),new Sd({color:x2,vertexColors:!0,transparent:!0,roughness:.85,emissive:`#2a3c78`,emissiveIntensity:.25}));t.receiveShadow=!0,t.renderOrder=1,e.add(t)}let re=n2(7.2),ie=n2(7.2);re.root.position.set(12.9,0,3.9),ie.root.position.copy(re.root.position),e.add(re.root),c(4,7,4,12.9,3.5,3.9,`tree`,`the New Year tree`),p2(e,`#ffc98a`,8,8,[12.9,.3,3.9],[-b2,0],.28);let ae=n.build(),oe=new ei;e.add(ae,i),oe.add(ae.clone());for(let e of i.children)e.renderOrder!==3&&oe.add(e.clone());oe.add(ie.root),oe.scale.y=-1,oe.traverse(e=>{e.castShadow=e.receiveShadow=!1}),e.add(oe);let se=new xs(new Ec(1,120),new Sd({color:`#080a18`,roughness:.75}));se.rotation.x=-b2,se.scale.set(L,R,1),se.position.set(F,.012,I),se.receiveShadow=!0,e.add(se);let ce=l2(1024,1024,(e,t,n)=>{let r=fy(31);e.fillStyle=`#9fd3f2`,e.fillRect(0,0,t,n);for(let i=0;i<90;i++){let a=r()*t,o=r()*n,s=40+r()*150,c=e.createRadialGradient(a,o,0,a,o,s);c.addColorStop(0,i%3?`rgba(235,250,255,.35)`:`rgba(70,130,210,.3)`),c.addColorStop(1,`rgba(160,210,240,0)`),e.fillStyle=c,e.fillRect(a-s,o-s,s*2,s*2)}let i=(t,n,a,o,s)=>{e.strokeStyle=`rgba(248,254,255,${.35+s*.18})`,e.lineWidth=s,e.beginPath(),e.moveTo(t,n);for(let c=0;c<o;c++)a+=(r()-.5)*.7,t+=Math.cos(a)*22,n+=Math.sin(a)*22,e.lineTo(t,n),s>1&&r()<.16&&(e.stroke(),i(t,n,a+(r()-.5)*2,o/2,s*.6),e.beginPath(),e.moveTo(t,n),e.lineWidth=s);e.stroke()};for(let e=0;e<15;e++)i(r()*t,r()*n,r()*6.3,18,1+r()*2.2);for(let i=0;i<220;i++)e.fillStyle=`rgba(255,255,255,${r()*.5})`,e.beginPath(),e.arc(r()*t,r()*n,r()*3,0,7),e.fill()});ce.wrapS=ce.wrapT=_l,ce.repeat.set(1/23,1/23);let le=new xs(U(120,40,(e,t)=>{let[n,r]=y2(e,.97+t**1.6*5.6);return[n,.005,r]},(e,t)=>{let n=t**1.6*5.6;return[1,1,1,(1-B(.2,4,n))**1.6]}),new Sd({map:ce,color:`#6aa0d6`,vertexColors:!0,roughness:.5,metalness:.05,transparent:!0,opacity:.68,emissive:`#0c2f62`,emissiveIntensity:.32}));le.receiveShadow=!0,e.add(le);for(let[t,n,r,i,a,o]of[[`#ff9a5a`,8,6,2.4,8.2,.3],[i4,9,7,-1.2,7.6,.2],[a4,9,8,-5,7.6,.22],[`#ff5fc8`,20,13,.5,9.4,.12],[`#ff9a5a`,7,9,12.6,-.4,.22],[`#ff7f8a`,11,8,0,-9,.28],[i4,9,7,5.2,-7.4,.18],[`#ff5fc8`,9,13,-8,0,.2],[i4,9,8,-9,-3.4,.14],[a4,40,32,2,0,.05]])p2(e,t,n,r,[i,.05,a],[-b2,0],o);let ue={value:0},de=3600,fe=new Float32Array(de*12),pe=new Float32Array(de*4).fill(-1e4),me=new ro,he=0;me.setAttribute(`position`,new ha(fe,3)),me.setAttribute(`born`,new ha(pe,1));{let e=[];for(let t=0;t<de;t++)e.push(t*4,t*4+1,t*4+2,t*4+2,t*4+1,t*4+3);me.setIndex(e)}let ge=new xs(me,new bd({transparent:!0,depthWrite:!1,side:2,uniforms:{t:ue},vertexShader:`attribute float born; uniform float t; varying float a; void main(){ a=1.-smoothstep(12.,62.,t-born); gl_Position=a<=0.?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float a; void main(){ gl_FragColor=vec4(.92,.97,1.,a*.8); }`}));ge.frustumCulled=!1,ge.renderOrder=2,e.add(ge);let _e=(e,t,n=.035)=>{let r=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(r,i);if(a<.001)return;let o=-i/a*n,s=r/a*n;fe.set([e[0]+o,.02,e[1]+s,e[0]-o,.02,e[1]-s,t[0]+o,.02,t[1]+s,t[0]-o,.02,t[1]-s],he*12),pe.fill(ue.value,he*4,he*4+4),he=(he+1)%de,me.attributes.position.needsUpdate=me.attributes.born.needsUpdate=!0},ve=new Float32Array(3600);for(let e=0;e<1200;e++)ve.set([r()*100-48,r()*28,r()*92-46],e*3);let ye=new ro;ye.setAttribute(`position`,new ha(ve,3));let be=new _c(ye,new bd({transparent:!0,depthWrite:!1,uniforms:{t:ue,k:{value:700}},vertexShader:`uniform float t,k; varying float f; void main(){ vec3 p=position; float s=fract(p.x*7.3); p.y=mod(p.y-t*(.9+s*.8),28.); p.x+=sin(t*.6+s*40.)*.7; vec4 m=modelViewMatrix*vec4(p,1.); f=smoothstep(70.,20.,-m.z); gl_PointSize=k*(.04+s*.05)/-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying float f; void main(){ float a=smoothstep(.5,.1,length(gl_PointCoord-.5)); gl_FragColor=vec4(.86,.9,1.,a*.6*f); }`}));be.frustumCulled=!1,be.renderOrder=4,e.add(be);let xe=l2(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(235,225,255,.6)`),t.addColorStop(1,`rgba(235,225,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}),Se=Array.from({length:8},(t,n)=>{let r=new ns(new ho({map:xe,transparent:!0,depthWrite:!1,fog:!1}));return r.userData.u=n/8,e.add(r),r});e.add(new xf(`#ffe3cc`,`#5a3040`,.8));let Ce=new dp(`#ffe9d6`,.95);Ce.position.set(24,30,26),Ce.target.position.set(4,0,0),Ce.castShadow=!0,Ce.shadow.mapSize.set(2048,2048),Object.assign(Ce.shadow.camera,{left:-24,right:30,top:24,bottom:-20,far:90}),Ce.shadow.bias=-6e-4,Ce.shadow.normalBias=.05,Ce.shadow.radius=5,e.add(Ce,Ce.target);for(let[t,n,r,i,a,o]of[[`#ffb27a`,15,2.4,3.4,8,13],[`#ffc88a`,12,-2,4,9,15],[`#ff9a5a`,26,0,13,9,17],[a4,24,13,5,2,15],[`#ff8a50`,26,0,5.5,-10,17],[i4,22,-10,6,-3,16],[`#8fd0ff`,70,20,9,14,34],[`#9fb0ff`,60,-16,9,-14,34]]){let s=new cp(t,n,o,1.5);s.position.set(r,i,a),e.add(s)}return{scene:e,hits:t,blocks:[...u.map(([e,t])=>[e-1.7,t-.7,e+1.7,t+.7]),[-5.5,-4.9,5.5,5],[5,-3.9,11.2,3.1],[11,-1.6,12.2,.9],[-7,3.6,-4.4,6],[-7.3,-4,-5,3.5],[-2.8,-7.4,2.8,-4.4],[-4.2,4.6,.3,6.3],[2.8,-6,4.8,-4.6],[-4.9,-5.8,-3,-4.6],[4.4,5.9,5.5,6.9],[11,7.4,12.5,9.2],[11.6,2.6,14.2,5.2]],cut:_e,snow:be,party(){re.party(),ie.party()},clear:()=>{pe.fill(-1e4),me.attributes.born.needsUpdate=!0},bounds:[F-L,I-R,F+L,I+R],start:[3.4,10.2],door:[2.4,7.4],bench:{at:[12.9,9],sit:[12.2,.42,8.55],turn:.87,ice:[15,11.2]},update(e,t){ue.value=e;for(let t of o)t(e);re.update(e,t),ie.update(e,t);for(let t of Se){let n=(e*.09+t.userData.u)%1;t.position.set(.2+Math.sin(n*4+t.userData.u*9)*.4,11.100000000000001+n*4.5,-3.9-n),t.scale.setScalar(.5+n*2.2),t.material.opacity=Math.sin(n*Math.PI)*.22}}}}();a.scene.environment=r,a.scene.environmentIntensity=.24;let o=null,s=null,c=null,l=cb(gv),u=cb(gv),d={winter:!1,skates:!1},f={x:a.start[0],y:0,z:a.start[1],h:0,vx:0,vz:0,vy:0,level:0};u.root.visible=!1;let p=new ei;p.scale.y=-1,p.add(u.root),a.scene.add(p);let m=new xs(new Ec(.62,24).rotateX(-Math.PI/2),new ls({color:`#150a2c`,transparent:!0,opacity:.42,depthWrite:!1}));m.renderOrder=2;let h=new xs(new cd(.3,.42,32).rotateX(-Math.PI/2),new ls({color:`#7ce9ff`,transparent:!0,opacity:.9,depthWrite:!1}));h.renderOrder=3,h.visible=!1;let _=Array.from({length:60},()=>({life:0,p:new X,v:new X})),v=new ac(new od(.07),new ls({color:`#dff6ff`}),60);v.frustumCulled=!1,a.scene.add(v);let y=0,b=(e,t=1)=>{for(let n=0;n<e;n++){let e=_[y++%60],n=Math.random()*6.3;e.life=1,e.p.set(f.x,f.y+.08,f.z),e.v.set(Math.cos(n)*1.6-f.vx*.1,1+Math.random()*2*t,Math.sin(n)*1.6-f.vz*.1)}},x=new op(42,1,.3,300),S=new av(c8,new Cn(4,4,{type:g,samples:2})),C=new ov(a.scene,x),w=new cv(new Y(256,256),.11,.5,1);{let e=w.setSize.bind(w);w.setSize=(t,n)=>e(t/2,n/2)}S.addPass(C),S.addPass(w),S.addPass(new uv);let T=1,E=1,D=`outside`,O=0,k=0,A=.22,j=.22,ee=1,M=1,N=null,P=null,te=null,F=!1,I=0,L=!1,R=null,z=null,B=!0,V=()=>({outside:a,hall:o,music:s})[D],H=()=>D!==`outside`,ne=[[1.5,4,1],[1,4,1],[.85,2,1],[.7,0,1],[.55,0,0],[.42,0,0]],U=0,re=[],ie=12,ae=0,oe=!1;function se(){T=innerWidth,E=innerHeight,x.aspect=T/E;let e=Math.min(devicePixelRatio,1.5)*(U?ne[U][0]:1);c8.setPixelRatio(e),c8.setSize(T,E,!1),S.setPixelRatio(e),S.setSize(T,E)}function ce(e){U=n8(e,0,5);for(let e of[S.renderTarget1,S.renderTarget2])e.samples!==ne[U][1]&&(e.samples=ne[U][1],e.dispose());w.enabled=!!ne[U][2],se(),re=[],ie=8}{let e=c8.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``;ce(/swiftshader|basic render|llvmpipe/i.test(n)?4:/intel|uhd|iris|radeon\(tm\) (vega|graphics)|mali|adreno/i.test(n)?2:0)}addEventListener(`resize`,se);let le=Symbol(`stop`),ue=null,de=0,fe=[],pe=()=>{de++,R=null,fe.length=0;let e=ue;ue=null,e?.()};async function me(e){pe();let t=de,n=e=>new Promise((n,r)=>{ue=()=>r(le),fe.push({t:e,f:()=>{t===de&&n()}})}),r={wait:n,go:e=>new Promise((t,n)=>{if(ue=()=>n(le),te===e&&!N)return t();Et(e,t)}),walk:e=>new Promise((t,n)=>{ue=()=>n(le),vn(e,t)}),async do(e,t){R=e,at(),await n(t),R=null}};try{await e(r)}catch(e){if(e!==le)throw e;return}t===de&&(ue=null,R=null,at())}let he=()=>a8(`#b-sound`).setAttribute(`aria-pressed`,g3.on),ge=()=>{g3.on||g3.toggle(),he()},_e=e=>{g3.musicKey(e),g3.music&&(g3.music.closed=()=>at()),he(),at()},ve=function(e,t){let n=document.createElement(`div`);n.id=`book`,n.hidden=!0,n.setAttribute(`role`,`dialog`),n.innerHTML=`<div class="tome"><i class="hand l"></i><i class="hand r"></i><div class="cover"></div><div class="page l"></div><div class="page r"></div><div class="leaf" hidden><div class="page r"></div><div class="page l"></div></div><button class="ribbon" aria-label="Go to the marked line"></button><button class="turn back" aria-label="Previous page"><svg viewBox="0 0 24 24"><path class="wave" d="M15 5l-7 7 7 7"/></svg></button><button class="turn next" aria-label="Next page"><svg viewBox="0 0 24 24"><path class="wave" d="M9 5l7 7-7 7"/></svg></button></div>`,document.body.append(n);let r=e=>n.querySelector(e),i=r(`.tome`),a=r(`.tome > .page.l`),o=r(`.tome > .page.r`),s=r(`.leaf`),c=s.children[0],l=s.children[1],u={},d=ub.wuthering,f=null,p=2,m=0,h=1,g=!1,_=0,v=null,y=!1;function b(e){let t=document.createElement(`canvas`).getContext(`2d`);t.font=lb;let n=new Map,r=e=>{let r=n.get(e);return r===void 0&&n.set(e,r=t.measureText(e).width),r},i=r(` `),a=[{kind:`title`},{kind:`quote`}],o=null,s=()=>{o={lines:[]},a.push(o)},c=e=>(o.lines.length>=25&&s(),o.lines.push(e),a.length-1);for(let t of e.split(`
`)){if(/^(CHAPTER [IVXL\d]+|LETTER \d+|PREFACE)$/.test(t)){s(),o.lines.push({},{t,kind:`head`},{});continue}let e=t.split(` `),n=t.indexOf(d.mark),a=[],l=22,u=!0,f=0,m=0,h=e=>{let t=a.join(` `),r={t,first:u,last:e};if(n>=0){let e=Math.max(0,n-m),i=Math.min(t.length,n+d.mark.length-m);i>e&&e<t.length&&(r.mark=[e,i])}let i=c(r);r.mark&&(p=i),m=f,a=[],l=0,u=!1};for(let t of e){let e=r(t);a.length&&l+i+e>372&&h(!1),l+=(a.length?i:0)+e,a.push(t),f+=t.length+1}h(!0)}return a}function x(e,t){e.replaceChildren();let n=f[t];if(e.classList.toggle(`none`,!n),!n)return;let r=(t,n,r=e)=>{let i=document.createElement(t===`mark`?`mark`:`div`);return t!==`mark`&&(i.className=t),i.textContent=n,r.append(i),i};if(n.kind===`title`)r(`big`,d.title),r(`by`,d.by),r(`by small`,d.year);else if(n.kind===`quote`)r(`love`,d.line),r(`by`,`♥`),r(`by small`,d.from);else{for(let e of n.lines){let t=r(`line`+(e.kind?` `+e.kind:``)+(e.first?` first`:``)+(e.t&&!e.last&&!e.kind?` full`:``),``);e.mark?(t.append(e.t.slice(0,e.mark[0])),r(`mark`,e.t.slice(...e.mark),t),t.append(e.t.slice(e.mark[1]))):t.textContent=e.t??``}r(`no`,t+1)}}let S=()=>{x(a,m),x(o,m+1),i.classList.toggle(`left`,y&&h===0),r(`.back`).disabled=m===0&&(!y||h===0),r(`.next`).disabled=m+2>=f.length&&(!y||h===1)},C=matchMedia(`(prefers-reduced-motion: reduce)`).matches;function w(e){if(e-=e%2,g||e===m||e<0||e>=f.length)return;t();let n=e>m;if(C)return m=e,S();g=!0,n?(x(c,m+1),x(l,e),x(o,e+1)):(x(c,e+1),x(l,m),x(a,e)),s.hidden=!1,v=s.animate([{transform:`rotateY(${n?0:-180}deg)`},{transform:`rotateY(${n?-180:0}deg)`}],{duration:620,easing:`cubic-bezier(.45,.05,.3,1)`}),v.onfinish=v.oncancel=()=>{g&&(g=!1,m=e,S(),s.hidden=!0,T())}}function T(){if(!_)return;let e=Math.sign(_),t=_-e;_=0,E(e),_=t,t&&(g?v.updatePlaybackRate(3):T())}function E(e){if(!f||g)_+=e,v?.updatePlaybackRate(3);else{if(y&&(e>0&&h===0||e<0&&h===1))return h=+(e>0),t(),S();y&&m+e*2>=0&&m+e*2<f.length&&(h=e>0?0:1),w(m+e*2)}}let D=()=>{y=innerWidth<innerHeight*.95;let e=y?470:1010,t=Math.min((innerWidth-(y?16:60))/e,(innerHeight-(y?150:90))/640,1.5);i.style.setProperty(`--s`,t),i.classList.toggle(`one`,y),f&&S()};addEventListener(`resize`,()=>n.hidden||D()),r(`.next`).onclick=()=>E(1),r(`.back`).onclick=()=>E(-1),r(`.ribbon`).onclick=()=>{if(!f)return;let e=m===p-p%2?0:p;h=e?p%2:1,e-e%2===m?S():w(e)};let O=null;return n.addEventListener(`pointerdown`,e=>{O=e.clientX}),n.addEventListener(`pointerup`,t=>{if(O===null)return;let n=t.clientX-O;if(O=null,t.target.closest(`button`))return;if(Math.abs(n)>45)return E(n<0?1:-1);if(!t.target.closest(`.tome`))return e();let r=i.getBoundingClientRect(),a=y?innerWidth*.4:r.left+r.width/2;E(m===0||t.clientX>a?1:-1)}),n.addEventListener(`wheel`,e=>{Math.abs(e.deltaY)>20&&E(e.deltaY>0?1:-1)},{passive:!0}),{root:n,turn:E,get at(){return m},get pages(){return f},get love(){return p},async show(e=`wuthering`){let t=d=ub[e],r=[{kind:`title`},{kind:`quote`}];if(n.setAttribute(`aria-label`,t.title),n.style.setProperty(`--cover`,t.cover),n.style.setProperty(`--ink2`,t.ink),n.hidden=!1,m=0,h=1,g=!1,_=0,v=null,s.getAnimations().forEach(e=>e.cancel()),s.hidden=!0,!u[e]){f=r,D(),f=null;try{let n=await fetch(`${r2}/books/${t.file}.txt`);if(!n.ok)throw Error(n.status);let r=await n.text();await document.fonts?.load(lb);let i=d;d=t,u[e]={pages:b(r),love:p},d=i}catch{return}if(d!==t||n.hidden)return}({pages:f,love:p}=u[e]),D(),T()},hide(){n.hidden=!0}}}(()=>be(),()=>g3.tone(`triangle`,700,300,.09,.05)),ye=e=>{document.body.classList.add(`reading`),ve.show(e)},be=()=>{ve.hide(),document.body.classList.remove(`reading`),e.focus()},xe=yb(f,{name:e=>{e?$.figure(e):xe.program?$.figure(``):setTimeout(()=>xe.busy||$.figure(``),900)},dust:e=>b(e),sound:e=>e===`leap`?g3.hop():e===`land`?g3.noise(3800,.3,.35):g3.noise(1800,1.2,.12)}),Se=()=>{P={act:`bench`,pose:[`lace`,a.bench.sit[0],a.bench.sit[1],a.bench.sit[2],a.bench.turn]},at()},Ce=e=>{d.skates=e;for(let t of[l,u])t.wear.skates=e,t.dress()},we=()=>me(async e=>{await e.walk(a.bench.at),Se(),f.vx=f.vz=0,M=.15,c.carry(`skates`),$.hint(`she laces up her skates`,3e3),await e.wait(1.2),c.carry(null);for(let t=0;t<4;t++)g3.noise(2400,.16,.16),await e.wait(.55),t===1&&Ce(!0);P=null,[f.x,f.z]=a.bench.ice,f.h=Math.atan2(f.x-_2.x,f.z-_2.z),f.vx=Math.sin(f.h)*2.5,f.vz=Math.cos(f.h)*2.5,M=.3,k=.5,b(10),$.hint(o8?`drag to skate, and choose a figure`:`WASD to skate, space for an Axel, and choose a figure below`)}),Te=e=>me(async t=>{xe.stop(),$.figure(``),tt(),v2(f.x,f.z)>.95&&await t.walk(a.bench.ice),Se(),f.vx=f.vz=0,await t.wait(1),Ce(!1),c.carry(`skates`),await t.wait(.8),P=null,[f.x,f.z]=a.bench.at,f.h=-.6,e?.()}),Ee=async()=>{if(!F){F=!0,a8(`#fade`).classList.add(`on`),await Promise.all([er(),new Promise(e=>setTimeout(e,380))]),pe(),N=null,d.winter=!0;for(let e of[l,u])e.wear.winter=!0,e.dress();c.carry(`skates`),c.dress(),g3.star(),a8(`#fade`).classList.remove(`on`),F=!1,we()}},et=()=>v2(f.x,f.z)>.78,W=!1,tt=()=>{W&&(W=!1,g3.music?.stop())},nt=()=>{xe.stop(),f.vx*=.4,f.vz*=.4,$.figure(``),tt(),at()},rt=()=>{if(c?.S.held===`skates`&&d.winter)return we();vn([11.2,9.9],()=>{$.hint(`her winter clothes and the skates are in the wardrobe upstairs`)})},G=(e,t)=>({label:e,run:t});function at(){if(R||P?.act===`bench`)return $.acts(null);if(D===`outside`){if(d.skates){let e=e=>()=>{N=null,xe.start(e),z=null,M=Math.min(M,.35),at()};return xe.busy?$.acts(xe.program?[G(`Stop`,nt),G(`Go home`,()=>{nt(),Te(()=>xn(`hall`))})]:null):$.acts(z===`jumps`?[...Object.entries(hb).map(([t,[n]])=>G(n,e(t))),G(`Back`,()=>{z=null,at()})]:z===`spins`?[...Object.entries(gb).map(([t,[n]])=>G(n,e(t))),G(`Back`,()=>{z=null,at()})]:[G(`Jumps`,()=>{z=`jumps`,at()}),G(`Spins`,()=>{z=`spins`,at()}),G(`In Memoriam program`,()=>{g3.playMusic(),g3.music.pick(`In Memoriam`),he(),W=!0,e(`memoriam`)()}),G(`Free program`,e(`program`)),G(`Take the skates off`,()=>Te())])}if(c?.S.held===`skates`)return $.acts([G(`Put the skates on`,we)]);let e=et();return $.acts(e?[G(`Get dressed and bring the skates`,Ee),G(`Go to the wardrobe`,()=>xn(`hall`,null,()=>Et(`wardrobe`)))]:null)}if(D===`music`)return P?.act===`piano`?$.acts([...s.scores.map(e=>G(e.title,()=>{ge(),s.play(e.id),at()})),...s.song?[G(`Stop`,()=>{s.stop(),at()})]:[],G(B?`See the room`:`See her hands`,()=>{B=!B,dr=!0,at()}),G(`Get up`,en)]):P?$.acts([G(`Get up`,en)]):te===`books`?$.acts(c.menu(`books`)):te===`fire`?$.acts([G(s.on.fire?`Put the fire out`:`Light the fire`,()=>{s.on.fire=!s.on.fire,g3.noise(900,.6,.2),at()})]):te===`record`?$.acts([G(g3.music?.playing&&g3.on?`Stop the record`:`Play a record`,()=>{_e(`play`),s.on.record=!!(g3.music?.playing&&g3.on)}),G(`Next record`,()=>{_e(`next`),s.on.record=!0})]):te===`harp`?$.acts([G(`Play the harp`,K)]):$.acts(c.menu(null));$.acts(c?.menu(P?.act??te))}let K=()=>{ge(),[0,2,4,7,9,12,14,16,19,21,24,28].forEach((e,t)=>{let n=262*2**(e/12);g3.tone(`triangle`,n,n*.999,1.3,.16,t*.085)}),R=`use`,fe.push({t:1.1,f:()=>{R=null,at()}})},ot={ArrowUp:`u`,KeyW:`u`,ArrowDown:`d`,KeyS:`d`,ArrowLeft:`l`,KeyA:`l`,ArrowRight:`r`,KeyD:`r`,Space:`jump`,ShiftLeft:`run`,ShiftRight:`run`},st=new Set,ct=[`KeyA`,`KeyW`,`KeyS`,`KeyE`,`KeyD`,`KeyF`,`KeyT`,`KeyG`,`KeyY`,`KeyH`,`KeyU`,`KeyJ`,`KeyK`,`KeyO`,`KeyL`,`KeyP`,`Semicolon`],lt=e=>{ge();let t=s.song;s.touch(e),t&&at()},ut=()=>{N=null,P&&P.act!==`bench`&&en(),P?.act!==`bench`&&pe()};addEventListener(`keydown`,e=>{if($.running||e.ctrlKey||e.metaKey||e.altKey)return;if(!ve.root.hidden){e.code===`Escape`?be():(e.code===`ArrowRight`||e.code===`ArrowLeft`)&&ve.turn(e.code===`ArrowRight`?1:-1);return}if(e.code===`Escape`){$.open?$.hide():xe.program?nt():z?(z=null,at()):P&&P.act!==`bench`?en():D===`music`?xn(`hall`,`music`):D===`hall`&&xn(`outside`);return}if(e.target.closest?.(`button, a, .shots`)&&[`Enter`,`Space`,`ArrowLeft`,`ArrowRight`].includes(e.code)||$.open||F)return;if(/^(Digit|Numpad)[1-9]$/.test(e.code)&&!e.repeat){$.press(Number(e.code.slice(-1))-1);return}if(P?.act===`piano`){let t=ct.indexOf(e.code);if(t>=0||ot[e.code]){e.preventDefault(),t>=0&&!e.repeat&&lt(60+t);return}}if(e.code===`KeyE`&&!e.repeat)return bn();let t=ot[e.code];t&&(e.preventDefault(),t===`jump`?e.repeat||yn():(st.add(t),t!==`run`&&!xe.busy&&ut()))}),addEventListener(`keyup`,e=>st.delete(ot[e.code])),addEventListener(`blur`,()=>st.clear()),a8(`#jump`).onclick=()=>yn();let dt=new Map,ft=a8(`#stick`),q=new Y,J=new tm,pt=new Y,mt=new fo(new X(0,1,0),0),ht=new X,gt=null,_t=0,vt=null,yt=e=>{pt.set(e.clientX/T*2-1,1-e.clientY/E*2),J.setFromCamera(pt,x)},bt=()=>P?.act===`piano`&&B;function xt(e){yt(e);let t=V();if(!t)return null;if(Tn?.root.visible){let e=J.intersectObject(Tn.front)[0];if(e)return{act:`player`,name:`the music player`,uv:e.uv}}let n=J.intersectObjects(t.hits,!0)[0];if(D===`outside`){let e=J.ray.intersectPlane(mt,ht),t=e?e.distanceTo(x.position):1e9;return n&&n.distance<t+.5?{act:n.object.userData.act,name:n.object.userData.name}:e&&t<95?{act:((e,t)=>v2(e,t)>1)(e.x,e.z)?`ice`:`floor`,x:e.x,z:e.z,y:0}:null}let r=J.intersectObjects(t.floors)[0];return n&&(!r||n.distance<r.distance+.1)?{act:n.object.userData.act,name:n.object.userData.name}:r?{act:`floor`,x:r.point.x,z:r.point.z,y:r.point.y}:null}let St=e=>{yt(e);let t=s.keyAt(J);return t!==null&&t!==vt&&lt(t),vt=t,t!==null};e.addEventListener(`pointerdown`,t=>{if(bt()&&St(t))dt.set(t.pointerId,{key:!0});else{dt.set(t.pointerId,{x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY});try{e.setPointerCapture(t.pointerId)}catch{}_t=0,t.pointerType===`touch`&&gt===null&&!bt()&&t.clientX<T*.5&&t.clientY>E*.45&&(gt=t.pointerId,ft.style.translate=`${t.clientX}px ${t.clientY}px`,ft.firstElementChild.style.translate=`0 0`)}}),e.addEventListener(`pointermove`,t=>{let n=dt.get(t.pointerId);if(n?.key)return void St(t);if(!n){if(t.pointerType!==`mouse`)return;if(bt()){$.tag(``),e.style.cursor=`pointer`,h.visible=!1;return}let n=xt(t);$.tag(n?.name,t.clientX,t.clientY),e.style.cursor=n?.name?`pointer`:n?`grab`:``,h.visible=!!n&&!n.name,h.visible&&h.position.set(n.x,n.y+.05,n.z);return}let r=t.clientX-n.x,i=t.clientY-n.y;if(n.x=t.clientX,n.y=t.clientY,_t=Math.max(_t,Math.hypot(n.x-n.x0,n.y-n.y0)),t.pointerId===gt){if(_t<8)return;xe.busy||ut(),ft.classList.add(`on`),q.set(n.x-n.x0,n.y-n.y0),q.setLength(Math.min(1,q.length()/56)),ft.firstElementChild.style.translate=`${q.x*50}px ${q.y*50}px`}else _t>6&&(xr=_v.value,$.tag(``),k=Ct(k-r*.005),j=n8(j+i*.003,.03,H()?.75:1))});let Ct=e=>H()?n8(e,-.85,.85):e,wt=e=>{let t=dt.get(e.pointerId);if(dt.delete(e.pointerId),vt=null,!t?.key&&(e.pointerId===gt&&(gt=null,q.set(0,0),ft.classList.remove(`on`)),e.type===`pointerup`&&_t<7)){let t=xt(e);t&&Tt(t)}};e.addEventListener(`pointerup`,wt),e.addEventListener(`pointercancel`,wt),e.addEventListener(`wheel`,e=>{e.preventDefault(),M=n8(M+e.deltaY*9e-4,0,1)},{passive:!1});function Tt(e){if(F||P?.act===`bench`)return;let{act:t}=e;if(t===`player`)return _e(Tn.press(e.uv));if(t===`projects`||t===`about`||t===`hello`)return $.show(t);if(t?.startsWith(`open:`))return $.show(t.slice(5));if(t===`tree`&&!xe.busy)return V().party(),g3.star(),$.hint(`happy new year!`,5e3);if(!(P&&t===P.act)&&!xe.busy){if(d.skates)return t===`ice`?(pe(),vn([e.x,e.z])):Te(()=>Tt(e));if(t===`ice`)return pe(),M=Math.min(M,.6),rt();if(pe(),P&&en(),t===`floor`)return vn([e.x,e.z,D===`hall`&&e.y>2]);if(t===`enter`)return vn(a.door,()=>xn(`hall`));Et(t)}}function Et(e,t){let n=V()?.places?.[e];n&&(P&&en(),vn(n.at,()=>{(function(e,t){if(f.h=Math.atan2(t.to[0]-f.x,t.to[1]-f.z),on(e),e===`leave`)return xn(`outside`);if(e===`music`)return xn(`music`);if(e===`hall`)return xn(`hall`,`music`);if(e===`study`)return cn();te=e,t.rest&&(P={act:e,pose:t.rest},M=Math.min(M,e===`bed`?.6:.5),e===`bed`&&(o.on.dim=!0),e===`swing`&&(o.on.swing=1,g3.tone(`sine`,420,640,.3,.08)),e===`piano`&&(B=!0,dr=!0,g3.music?.stop(),$.hint(o8?`touch the keys, or choose a piece`:`choose a piece, click the keys, or play with A S D F G H J K`,8e3)),e===`bed`&&$.hint(`good night`)),e===`cat`&&(o.on.purr=3,g3.tone(`triangle`,520,760,.35,.12)),(e===`fridge`||e===`wardrobe`)&&(o.on[e]=!0,g3.tone(`sine`,420,620,.16,.12)),at()})(e,n),t?.()}))}function en(){if(!P)return;let{act:e}=P,t=V();if(P=null,e===`bench`)return;e===`bed`&&(o.on.dim=!1),e===`swing`&&(o.on.swing=0),e===`piano`&&(s.stop(),dr=!0);let n=t.places[e].at;[f.x,f.z]=n,f.y=n[2]?o.UP:0,f.level=+!!n[2],sn(),at()}let rn=null,an={stove:[.22,.46,.02],fridge:[.35,.3,.2],washer:[.42,.28,.1],tap:[.5,.42,.18],wardrobe:[.45,.2,.18],seatL:[.45,.4,.14],seatR:[-.45,.4,.14]},on=e=>{let t=an[e];t&&D===`hall`&&(rn??=[k,j,M],[k,j,M]=t,T<E&&(M+=.2))},sn=()=>{rn&&=([k,j,M]=rn,null),te===`fridge`&&(o.on.fridge=!1),te===`wardrobe`&&(o.on.wardrobe=!1),te=null},cn=()=>{g3.music?.hush(!0),$.frame(r2+`/`,`The study`,`Back to the house`)},ln={},un=(e,t)=>ln[e]??=t(),dn=S4,fn=(dn.x0+dn.x1)/2,pn=[fn,dn.z1+.3],mn=[fn,dn.z0-.8],hn=Array.from({length:130},(e,t)=>{let[n,r]=y2(t/130*Math.PI*2,1.03);return[n-.5,r-.5,n+.5,r+.5]}),gn=(e,t)=>{let n=e=>Math.atan2((e[1]-_2.z)/_2.rz,(e[0]-_2.x)/_2.rx),r=n(e),i=i8(r,n(t)),a=Math.ceil(Math.abs(i)/.35),o=v2(...e),s=v2(...t),c=[];for(let e=1;e<a;e++)c.push(y2(r+i*e/a,Math.max(1.2,r8(o,s,e/a))));return[...c,t]},_n={outside:()=>un(`outside`,()=>xb(a.bounds,[...a.blocks,...hn],.4)),music:()=>un(`music`,()=>xb(s.bounds,s.blocks,.24)),low:()=>un(`low`,()=>xb(o.bounds,[...o.blocks,[dn.x0-.15,dn.z0-.5,13,dn.z1]],.22)),high:()=>un(`high`,()=>xb([-4.1,o.bounds[1],o.bounds[2],-.8],o.loft,.18))};function vn(e,t){let n=[f.x,f.z],r;if(sn(),d.skates)r=gn(n,e);else if(D!==`hall`)r=_n[D]()(n,e);else{let t=!!e[2],i=f.level;r=i===2?t?[mn,..._n.high()(mn,e)]:[pn,..._n.low()(pn,e)]:t===(i===1)?_n[t?`high`:`low`]()(n,e):t?[..._n.low()(n,pn),mn,..._n.high()(mn,e)]:[..._n.high()(n,mn),pn,..._n.low()(pn,e)]}N={list:r,then:t},I=0,at()}function yn(){if(!(F||$.open)){if(d.skates)!xe.busy&&!P&&(N=null,z=null,xe.start(`axel`),at());else{if(P)return en();f.y>rr()+.02||R||(f.vy=7.4,g3.hop())}}}let bn=()=>{if($.hide(),F)return;let e=()=>xn(D===`outside`||D===`music`?`hall`:`outside`,D===`music`?`music`:null);d.skates?Te(e):e()};async function xn(e,t=null,n){if(F||D===e)return;F=!0,N=null,pe(),sn(),a8(`#fade`).classList.add(`on`),g3.chime(),await new Promise(e=>setTimeout(e,s8?0:360)),e!==`outside`&&await er(),e===`music`&&nr(),P&&en(),D===`music`&&s.stop();let r=D;D=e,document.body.dataset.place=e;let i=V();[f.x,f.z]=t?i.places[t].at:e===`outside`?[i.door[0],i.door[1]+.8]:i.start,f.y=f.vy=f.vx=f.vz=f.level=0,f.h=e===`music`?Math.PI/2:0,rn=null,O=k=0,A=j=e===`hall`?.1:e===`music`?.12:.22,ee=M=1,e===`outside`&&c?.S.held===`skates`&&(M=.6),L=!1,dr=!0,i.scene.add(l.root,m,h),h.visible=!1,C.scene=i.scene,c8.shadowMap.needsUpdate=!0,w.strength=e===`outside`?.11:.05,Sn(),a8(`#fade`).classList.remove(`on`),F=!1,ie=12,at(),$.hint(e===`music`?`click the piano to play`:e===`outside`?c?.S.held===`skates`?`the lake is on the right`:`click the ground to walk. drag to look around the house`:r===`music`?``:`click things: the fridge, the stove, the wardrobe, the doors to the study and the music room`),n?.()}let Sn=()=>{a8(`#b-door`).textContent={outside:`Come in`,hall:`Go outside`,music:`Living room`}[D]},wn=null,Tn=null,er=()=>wn??=(async()=>{o=function(){uy(`cream`);let e=new li,t=[],n=new dy,r=fy(12),i=[];e.background=new Z(`#1b1a2a`);let a=(e,n,r)=>(e.traverse(e=>{e.userData.act=n,e.userData.name=r}),t.push(e),e),o=(e,t,n,r,i,o,s,c)=>{let l=new xs(new wc(e,t,n));return l.position.set(r,i,o),l.updateMatrixWorld(),a(l,s,c)},s=(t,n,r,i,a=0,o=0)=>(t.position.set(n,r,i),t.rotation.set(o,a,0,`YXZ`),e.add(t),t),c=(e,t,n,r,i=0)=>{let a=new dy;return e(a),s(a.build(),t,n,r,i)},l=(e,t,r,i,a,o,s,c=[0,0,0])=>n.box(e,t,r,i,a,o,s,{round:Math.min(e,t,r)*.46,mat:`cloth`,r:c}),u=(e,t,n,i=.6)=>{let a=uy(`mix`),o=-t/2;for(;o<t/2-.08;){let t=.07+r()*.1;r()<.07?o+=.12:(e(t,i*(.72+r()*.3),.4,o3[Math.floor(r()*9)],o+t/2,n,.05,{round:.01}),o+=t+.008)}a()},d=(e,t,n,r,o,c,l=0,u,d)=>{let f=uy([`blue`,`coffee`][c%2]),p=Math.sin(l),m=Math.cos(l),h=a3(c);c%5<2&&(h.wrapS=al,i.push(e=>{h.offset.x=e*.05%1}));let g=new dy;g.box(r+.16,o+.16,.1,b4,0,-.08,0,{round:.04,mat:`gloss`}),g.box(r+.2,.03,.12,x4,0,-.12,0,{mat:`lamp`,round:0}),s(g.build(),e,t,n,l);let _=s(u2(h,r,o,1.15),...(r=>[e+p*r,t+o/2,n+m*r])(.06),l);return u&&a(_,u,d),f(),_},f=[s(t3(21,13),1.5,0,0,0,-p4),s(t3(16.6,6.1),3.7,4.611999999999999,-3.45,0,-p4)];uy(`blue`);let p=n3(`#b4dcf6`,`#83bce4`);uy(`beige`);let m=n3(`#b4dcf6`,`#83bce4`);uy(`beige`);let h=n3(`#b4dcf6`,`#83bce4`);uy(`cream`),n.box(21.6,.5,13.4,`#4b8fc4`,1.5,-.52,0,{round:0}),n.box(21.6,.06,.08,x4,1.5,-.2,6.72,{mat:`lamp`,round:0}),n.box(21.6,m4,.3,`#b4dcf6`,1.5,0,-6.65,{round:0,mat:`matte`}),n.box(.3,m4,13.3,`#b4dcf6`,12.15,0,0,{round:0,mat:`matte`}),s(r3(m,21,4.199999999999999),1.5,2.0999999999999996,-6.49),s(r3(p,21,5.800000000000001),1.5,7.5,-6.49),s(r3(h,13,m4),11.99,m4/2,0,-p4);let g=(e,t)=>(r,i,a,o,s,c,l,u)=>n.box(r,i,a,o,t+s,e+c,-6.5+l,{round:.012,...u}),_=(e,t)=>(r,i,a,o,s,c,l,u)=>n.box(a,i,r,o,12-l,e+c,t+s,{round:.012,...u});i3(g(0,4.6),9.4),i3(g(4.6,3.7),16.6),i3(_(0,0),13),i3(_(4.6,-3.4),6);for(let e of[-4.55,-.95,4.9,7.55])n.box(.3,5.300000000000001,.16,h4,e,4.699999999999999,-6.42,{mat:`gloss`}),n.box(.07,5.1000000000000005,.04,x4,e,4.8,-6.33,{mat:`lamp`,round:0});n.box(21,.4,.4,h4,1.5,10,-6.3),n.box(21,.06,.06,x4,1.5,9.94,-6.14,{mat:`lamp`,round:0}),n.box(.4,.4,13,h4,11.8,10,0),n.box(.06,.06,13,x4,11.64,9.94,0,{mat:`lamp`,round:0});let v=[2.2,-.6,10,5.8];for(let[e,t,r,i]of[[8.2,13,-5.9,0],[4.8,13,9.6,0],[10,3.4,v[0],-4.9],[10,4.4,v[0],4.4]])n.box(e,.3,t,h4,r,m4,i,{round:0,mat:`matte`});{let[e,t,r,i]=v;for(let[a,o,s,c]of[[r+.3,.16,e,t-i/2],[r+.3,.16,e,t+i/2],[.16,i,e-r/2,t],[.16,i,e+r/2,t]])n.box(a,.5,o,`#eaf7ff`,s,10.040000000000001,c,{round:.02}),n.box(Math.max(.05,a-.3),.05,Math.max(.05,o-.3),x4,s,9.99,c,{mat:`lamp`,round:0});for(let r of[-2.5,0,2.5])n.box(.1,.16,i,h4,e+r,m4,t);s(u2(h2(900,520,8),r,i,1.15),e,10.75,t,0,p4)}for(let e of[-4.6,-1.6,1.4,4.4])n.box(5.2,.09,.42,h4,-5.8,10.3,e),n.box(5,.03,.3,x4,-5.8,10.27,e,{mat:`lamp`,round:0});n.tube([[-8.5,9.9,5.9],[-8.5,9.9,-6.1]],.13,v4,{seg:1,sides:12,mat:`metal`}),uy(`cream`);let y=[-4.2,0,4.2];n.add(E4(13,m4,y.map(e=>[e,.7,3.2,8.3])),`#b4dcf6`,{p:[-9.15,0,0],r:[0,p4,0],mat:`matte`}),uy(null),s(u2(h2(1700,1100,3),19,13,1.1),-11,5.4,0,p4),uy(`cream`);let b={value:0},x=new Float32Array(1260).map((e,t)=>t%3==0?-9.5-r():t%3==1?r()*11:r()*14-7),S=new ro;S.setAttribute(`position`,new ha(x,3));let C=new _c(S,new bd({transparent:!0,depthWrite:!1,uniforms:{t:b,k:{value:700}},vertexShader:`uniform float t,k; void main(){ vec3 p=position; float s=fract(p.z*7.3); p.y=mod(p.y-t*(.7+s*.7),11.); p.z+=sin(t*.6+s*40.)*.4; vec4 m=modelViewMatrix*vec4(p,1.); gl_PointSize=k*(.05+s*.06)/-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:`void main(){ gl_FragColor=vec4(.95,.95,1.,smoothstep(.5,.1,length(gl_PointCoord-.5))*.8); }`}));C.frustumCulled=!1,e.add(C);for(let e of y){T4(n,(t,n,r)=>[-8.98+r,.7+n,e-t],3.2,8.3);for(let t of[3.3,6])n.box(.1,.07,3.2,h4,-8.98,t,e,{round:0});n.box(.1,8.2,.07,h4,-8.98,.75,e,{round:0}),n.box(.4,.14,3.7,h4,-8.88,.52,e,{mat:`gloss`}),n.box(.02,8,3.1,`#fff`,-9.030000000000001,.7,e,{mat:`glass`,round:0})}for(let e of[-6.15,-2.1,2.1,6.15])n.box(.3,9.6,.42,h4,-8.84,0,e,{mat:`gloss`}),n.box(.05,9,.08,x4,-8.67,.3,e,{mat:`lamp`,round:0});uy(`cream`),n.box(16.6,.42,6.1,h4,3.7,4.18,-3.45,{round:.03}),n.box(16.6,.1,.06,x4,3.7,4.35,-.38,{mat:`lamp`,round:0}),n.box(16.4,.05,.05,x4,3.7,4.119999999999999,-.5,{mat:`lamp`,round:0});for(let e of[-4.35,4.3]){n.cyl(.2,.2,4.18,h4,e,0,-.7,{seg:24,mat:`gloss`});for(let t of[.4,2,3.6])n.torus(.21,.025,x4,e,t,-.7,{r:[p4,0,0],mat:`lamp`,seg:24});n.cyl(.34,.38,.14,v4,e,0,-.7,{seg:24})}let w=(e,t,r)=>{let i=Math.hypot(t[0]-e[0],t[1]-e[1]),a=Math.abs(t[0]-e[0])>1;for(let i=0;i<=r;i++){let a=i/r;n.box(.08,1.15,.08,y4,e[0]+(t[0]-e[0])*a,4.6,e[1]+(t[1]-e[1])*a,{mat:`metal`})}n.box(a?i:.03,.95,a?.03:i,`#fff`,(e[0]+t[0])/2,4.72,(e[1]+t[1])/2,{mat:`glass`,round:0}),n.box(a?i+.1:.12,.07,a?.12:i+.1,h4,(e[0]+t[0])/2,5.739999999999999,(e[1]+t[1])/2,{mat:`gloss`}),n.box(a?i:.05,.03,a?.05:i,x4,(e[0]+t[0])/2,5.71,(e[1]+t[1])/2,{mat:`lamp`,round:0})};w([-4.45,-.5],[9.45,-.5],9),w([-4.45,-6.4],[-4.45,-.5],4),uy(`blue`);let T=-4.35;n.cyl(1.6,1.6,.05,`#cbe8fb`,1.2,4.6,-1.95,{s:[2,1,.8],seg:44}),n.torus(1.55,.03,x4,1.2,4.6499999999999995,-1.95,{r:[p4,0,0],s:[2,.8,1],mat:`lamp`}),n.box(4.8,.62,4,h4,1.2,4.699999999999999,T,{round:.22,mat:`gloss`}),n.box(4.5,.05,3.8,x4,1.2,4.659999999999999,T,{mat:`lamp`,round:0}),n.box(4.4,.5,3.7,`#f2fbff`,1.2,5.22,T,{round:.2,mat:`cloth`}),n.box(4.62,.34,2.75,`#8fc9ee`,1.2,5.56,-3.7499999999999996,{round:.16,mat:`cloth`}),n.box(4.66,.36,.6,`#f2fbff`,1.2,5.58,-5.069999999999999,{round:.16,mat:`cloth`});{let e=new el(2.62,2.62,1.5,44,1,!0,-p4,Math.PI).rotateX(-p4);n.add(e,`#cfeafc`,{p:[1.2,5.3,-5.55],s:[1,1.02,1],mat:`leaf`}),n.add(new el(2.5,2.5,1.46,44,1,!0,-p4,Math.PI).rotateX(-p4),`#9ccdef`,{p:[1.2,5.3,-5.55],mat:`leaf`});for(let e of[-.45,-1.95])n.torus(2.56,.09,h4,1.2,5.3,T+e,{arc:Math.PI,seg:50,mat:`gloss`});for(let e of[-.5,-.95,-1.4])n.torus(2.46,.028,x4,1.2,5.3,T+e,{arc:Math.PI,seg:50,mat:`lamp`});for(let e of[-1,1])n.box(.3,.75,1.6,h4,1.2+e*2.56,4.6,-5.55,{mat:`gloss`})}s(u2(a3(1),2.2,.9,1.1),1.2,6.949999999999999,-6.25),n.box(2.36,1.06,.08,b4,1.2,6.42,-6.33,{mat:`gloss`});for(let[e,t,n]of[[-1.25,`#fff2ec`,1.16],[1.25,`#fff2ec`,1.16],[-.8,`#f3b8c8`,1.24],[.85,`#c9b6f2`,1.24]])l(1.4,.7,.4,t,1.2+e,4.6+n,T-(t===`#fff2ec`?1.5:1.2),[-.35,0,0]);o(4.8,1.8,3.9,1.2,5.5,T,`bed`,`the bed`),uy(`coffee`);for(let t of[-1,1]){let r=1.2+t*3.05;n.cyl(.45,.45,.08,v4,r,5.55,-5.7,{seg:28}),n.cyl(.42,.42,.42,h4,r,5.1,-5.7,{seg:28});for(let e=0;e<3;e++)n.cyl(.03,.04,.5,y4,r+Math.cos(e*2.1)*.3,4.6,-5.7+Math.sin(e*2.1)*.3,{mat:`metal`,seg:7});n.cyl(.05,.16,.4,y4,r,5.63,-5.7,{mat:`metal`,seg:16}),n.cyl(.2,.36,.42,`#ffd0a6`,r,6.02,-5.7,{mat:`soft`,seg:24}),p2(e,`#ffad70`,3.4,3.4,[r,6.3,-6.45],[0,0],.7)}n.box(.34,.06,.24,_4,4.35,5.63,-5.45),n.box(3,.32,.8,g4,1.2,5.1,-1.95,{round:.14,mat:`cloth`});for(let e of[-1.3,1.3])n.box(.1,.5,.7,y4,1.2+e,4.6,-1.95,{mat:`metal`});uy(`beige`);let E=-3.35,D=-5.85;n.box(2,3.7,.1,`#e8c6d2`,E,4.72,-6.3999999999999995);for(let e of[-1,1])n.box(.1,3.7,1.15,h4,E+e*1,4.72,D);for(let[e,t]of[[.12,1.15],[1,1],[2.95,1],[3.7,1.2]])n.box(2.1,.1,t,h4,E,4.6+e,D);n.box(2.3,.16,1.3,h4,E,8.48,D),n.box(2.1,.05,.05,x4,E,8.5,-5.1899999999999995,{mat:`lamp`,round:0}),n.cyl(.03,.03,1.9,y4,E,6.449999999999999,D,{r:[0,0,p4],mat:`metal`,seg:8}),n.box(1.8,.04,.05,`#ffcf9a`,E,7.5,-5.449999999999999,{mat:`lamp`,round:0});let O=(e,t,r)=>{n.box(.13,r,.62,t,e,7.279999999999999-r,D,{round:.06,mat:`cloth`}),n.torus(.05,.012,y4,e,7.369999999999999,D,{mat:`metal`,seg:12})};[[`#6a55a8`,1.1],[`#fff4fa`,1.3],[`#7fc3e0`,1],[`#a3416e`,1.4],[`#ffcf8f`,1.1]].forEach(([e,t],n)=>O(-3.23+n*.17,e,t));let k=uy(null),A=c(e=>{e.box(.42,1.25,.6,`#a9c9f0`,0,0,0,{round:.18,mat:`cloth`});for(let t of[0,1.15])e.box(.5,.17,.68,`#fff7fb`,0,t,0,{round:.08,mat:`cloth`});e.box(.1,1.1,.7,`#fff7fb`,0,.06,0,{round:.05,mat:`cloth`})},-3.9000000000000004,6.02,D),j=c(e=>{for(let t of[-1,1])e.box(.19,.34,.2,`#ffffff`,t*.13,.12,-.06,{round:.04}),e.box(.19,.15,.4,`#ffffff`,t*.13,.06,.04,{round:.05}),e.box(.02,.05,.44,`#e2f7ff`,t*.13,0,.04,{mat:`metal`,round:0}),e.box(.1,.2,.02,`#cfd6e2`,t*.13,.2,.05)},-3.85,4.83,-5.75),ee=[0,1,2,3].map(e=>c(t=>t.box(.62,.14,.6,[`#ff9fc8`,`#fff4fa`,`#9fd8f2`,`#c9b6f2`][e],0,0,0,{round:.05,mat:`cloth`}),-2.9,5.699999999999999+e*.14,D));k(),ee.forEach((e,t)=>{e.visible=t<1}),n.box(.5,.3,.5,`#e889b4`,-2.85,4.819999999999999,D,{round:.03});for(let[e,t]of[[-.6,`#c9b6f2`],[0,`#ffcf8f`],[.6,`#7fc3e0`]])n.cyl(.24,.24,.32,t,E+e,7.6499999999999995,D,{seg:22});let M=[-1,1].map(t=>{let n=new dy;n.box(1.02,3.6,.08,h4,-t*.51,0,0),n.box(.62,2.9,.03,`#a9d8f7`,-t*.51,.35,.04,{mat:`gloss`}),n.box(.04,3.1,.03,x4,-t*.9,.25,.05,{mat:`lamp`,round:0}),n.box(.4,.22,.02,b4,-t*.51,2.6,.06,{round:0}),n.box(.3,.03,.02,x4,-t*.51,2.7,.075,{mat:`lamp`,round:0}),n.ball(.06,y4,-t*.94,1.7,.09,{mat:`metal`});let r=n.build();return r.position.set(E+t*1.03,4.8,-5.25),e.add(r),r});o(2.2,4,1.3,E,6.6,-5.75,`wardrobe`,`the wardrobe`),uy(`coffee`);let N=(e,t,n,r)=>{e(t,n,.08,`#c98fa8`,0,0,.02);for(let r of[-1,1])e(.12,n,.62,h4,r*t/2,0,.3);for(let i=0;i<=r;i++)e(t+(i===r?.3:0),i===r?.16:.09,i===r?.72:.6,h4,0,i*n/r,.3);for(let i=0;i<r;i++){let a=i*n/r+.09;u((t,n,r,i,a,o,s,c)=>e(t,n,r,i,a,o,.3+s*0,c),t-.25-(i%2?.5:0),a,n/r*.8),e(t-.2,.03,.03,`#ffcf9a`,0,(i+1)*n/r-.06,.55,{mat:`lamp`,round:0}),i%2&&e(.24,.3,.24,[`#7fc3e0`,y4,`#ff9fc6`][i%3],t/2-.26,a,.32,{round:.1,mat:`gloss`})}};N(g(4.6,6.35),1.9,4.2,5),N(g(0,2.3),2.1,3.9,5),o(2.1,4.3,.8,6.35,6.699999999999999,-6.1,`books`,`the books`),o(2.3,4,.8,2.3,2,-6.1,`books`,`the books`);let P=(e,t,n,r,i,o,s)=>{let l=c(e=>{e.box(1.5,.42,1.4,i,0,.28,0,{round:.18,mat:`cloth`}),e.box(1.25,.26,1.1,i,0,.62,.08,{round:.12,mat:`cloth`});for(let t=0;t<5;t++){let n=(t-2)*.42;e.box(.46,1.5-Math.abs(t-2)*.14,.26,i,Math.sin(n)*.72,.55,-Math.cos(n)*.66+.02,{round:.12,r:[-.12,-n,0],mat:`cloth`})}for(let t of[-1,1])e.box(.3,.72,1.25,i,t*.7,.35,.06,{round:.14,mat:`cloth`});for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.cyl(.05,.035,.3,y4,t*.58,0,n*.52,{mat:`metal`,seg:8});e.box(.7,.55,.22,h4,0,.9,-.36,{round:.1,r:[-.25,0,.1],mat:`cloth`})},e,t,n,r);return a(l,o,s)};P(6.3,4.6,-3.5,.5,_4,`chair2`,`the reading chair`),n.cyl(.03,.03,2.4,y4,5.1,4.6,-4.4,{mat:`metal`,seg:8}),n.cyl(.3,.3,.05,y4,5.1,4.6,-4.4,{mat:`metal`}),n.add(new tl(.4,.4,24,1,!0),`#ffd6b0`,{p:[5.1,7.1,-4.4],mat:`soft`}),p2(e,`#ffb070`,3.6,4,[5.1,7,-5.78],[0,0],.35),n.box(1.9,.1,.85,h4,9.3,5.949999999999999,-6);for(let e of[-1,1]){n.box(.5,.45,.75,h4,9.3+e*.66,5.52,-6),n.ball(.05,y4,9.3+e*.66,5.739999999999999,-5.6,{mat:`metal`,seg:8});for(let t of[-6.3,-5.7])n.cyl(.04,.025,.95,y4,9.3+e*.82,4.6,t,{mat:`metal`,seg:8})}n.cyl(.74,.74,.08,y4,9.3,7.1,-6.36,{r:[p4,0,0],seg:44,mat:`metal`}),n.cyl(.65,.65,.1,`#e4f4ff`,9.3,7.09,-6.35,{r:[p4,0,0],seg:44,mat:`gloss`});for(let e=0;e<14;e++)n.ball(.06,`#ffe2b4`,9.3+Math.cos(e*.4488)*.74,7.14+Math.sin(e*.4488)*.74,-6.24,{mat:`lamp`,seg:8});n.cyl(.42,.42,.28,g4,9.3,5.199999999999999,-4.9,{mat:`cloth`}),n.cyl(.05,.26,.6,y4,9.3,4.6,-4.9,{mat:`metal`}),[[`#ff9fc0`,.3],[`#ffd9a0`,.24],[`#c9b6f2`,.36],[`#7fc3e0`,.2]].forEach(([e,t],r)=>{n.cyl(.07,.08,t,e,8.600000000000001+r*.2,6.05,-6.1,{mat:`gloss`,seg:12}),n.ball(.045,y4,8.600000000000001+r*.2,6.1+t,-6.1,{mat:`metal`,seg:8})}),o(2,2.6,1.8,9.3,6,-5.6,`vanity`,`the dressing table`);for(let[e,t,n,r,i]of[[-2.05,9,1.5,.8,0],[4.2,7.4,.95,.75,2],[4.2,8.6,.95,.75,3],[8.7,8.7,1.7,1,4]])d(e,t-.2,-6.38,n,r,i);e3(n,-3.95,4.6,-1.3,.8),e3(n,11.2,4.6,-5.6,1.1),uy(`beige`);let te=(S4.x0+S4.x1)/2+.2;for(let e=0;e<12;e++){let t=4.6*(e+1)/12,r=S4.z1-(e+.5)*(S4.z1-S4.z0)/12;n.box(2.3,.12,.62,h4,te,t-.12,r,{round:.03,mat:`gloss`}),n.box(2.3,t-.12,.53,`#9ccdef`,te,0,r,{round:0}),n.box(2.0999999999999996,.035,.03,x4,te,t-.17,r+.3,{mat:`lamp`,round:0}),e%3==1&&n.box(.07,1.12,.07,y4,S4.x0+.05,t,r,{mat:`metal`})}n.tube([[9.55,1.55,S4.z1],[9.55,5.779999999999999,S4.z0]],.06,h4,{seg:2,mat:`gloss`}),n.tube([[9.55,1.48,S4.z1],[9.55,5.71,S4.z0]],.025,x4,{seg:2,mat:`lamp`}),n.box(.16,1.62,.16,h4,9.55,0,S4.z1+.1,{mat:`gloss`}),n.ball(.13,x4,9.55,1.72,S4.z1+.1,{mat:`lamp`});let F=[];for(let[e,t,r]of[[.75,1.5,3],[2.4,1.3,1.9]]){n.box(.2,r,t,b4,9.36,.12,e,{mat:`gloss`});for(let i of[-1,1])n.box(.05,r,.04,x4,9.25,.12,e+i*(t/2-.05),{mat:`lamp`,round:0});for(let i=0;i<Math.floor(r/.27);i++){let r=.22+i*.27;n.box(.08,.2,t-.24,i%4==3?`#4f98cf`:`#2d6a9f`,9.24,r,e,{round:.02});for(let t=0;t<4;t++)n.box(.02,.03,.12,`#7fc0ec`,9.19,r+.085,e-.1+t*.16,{round:0});F.push([9.18,r+.1,e-t/2+.24],[9.18,r+.1,e-t/2+.33])}}o(.7,3.2,3.4,9.2,1.6,1.5,`books`,`the library`);let I=new ac(new wc(.03,.05,.05),new ls,F.length);{let t=new En,n=new Z(`#fff0f8`).multiplyScalar(2),r=new Z(`#5a7fa0`);F.forEach((e,r)=>{I.setMatrixAt(r,t.makeTranslation(...e)),I.setColorAt(r,n)}),e.add(I);let a=0;i.push(e=>{if(!(e-a<.16&&e>=a)){a=e;for(let e=0;e<9;e++)I.setColorAt(Math.floor(Math.random()*F.length),Math.random()<.6?n:r);I.instanceColor.needsUpdate=!0}})}[[3.6,3.6,2,1.25,0],[1.2,5.6,2.1,1.3,2],[3.9,6,1.6,1,3],[-.9,7.6,1.5,.95,1],[2.3,7.8,1.9,1.1,4]].forEach(([e,t,n,r,i])=>d(11.92,t,e,n,r,i,-p4)),uy(`blue`);let L=-5.65,R=`#fbf3f4`;n.box(7.6,1.33,1.45,`#79b8e4`,-3.2,0,L,{round:.02}),n.box(7.5,.16,1.5,b4,-3.2,0,-5.69);let z=l2(1024,200,e=>{e.fillStyle=`#fbf1f3`,e.fillRect(0,0,1024,200);for(let t=0;t<26;t++){e.strokeStyle=`rgba(${t%3?`170,130,170`:`210,160,120`},${.12+r()*.25})`,e.lineWidth=.6+r()*2.4;let n=r()*1024,i=-10;for(e.beginPath(),e.moveTo(n,i);i<210;)n+=(r()-.35)*46,i+=8+r()*22,e.lineTo(n,i);e.stroke()}});n.box(7.8,.13,1.66,R,-3.2,1.3399999999999999,-5.630000000000001,{round:.04,mat:`gloss`});{let e=new xs(new sd(7.74,1.6),new Sd({map:z,roughness:.14}));e.receiveShadow=!0,s(e,-3.2,1.474,-5.630000000000001,0,-p4)}for(let e=0;e<6;e++){let t=-6.4+e*1.27;e!==2&&e!==5&&(n.box(1.22,1.14,.06,h4,t,.2,-4.9,{round:.03,mat:`gloss`}),n.box(1,.035,.03,x4,t,1.2,-4.86,{mat:`lamp`,round:0}),n.box(.3,.16,.02,b4,t,.86,-4.865,{round:0}))}n.box(7.7,1.2,.05,`#cfeafc`,-3.2,1.5,-6.45,{mat:`gloss`});for(let e=0;e<11;e++)n.box(.02,1.2,.02,`#83bce4`,-6.7+e*.7,1.5,-6.42,{round:0});uy(`mix`);let B=(e,t,r,i,a,o)=>{if(a===0)n.add(new tl(.17*i,.34*i,18),o,{p:[e,t+.17*i,r],mat:`gloss`}),n.cyl(.05*i,.05*i,.2*i,`#fff`,e,t+.26*i,r,{seg:12,mat:`gloss`}),n.torus(.055*i,.012*i,`#fff`,e,t+.46*i,r,{r:[p4,0,0],seg:14});else if(a===1)n.ball(.16*i,o,e,t+.16*i,r,{seg:16,mat:`gloss`}),n.cyl(.045*i,.045*i,.24*i,`#fff`,e,t+.26*i,r,{seg:12,mat:`gloss`});else{for(let a=-1;a<2;a++)n.cyl(.04*i,.04*i,.2*i,o,e+a*.11*i,t+.06*i,r,{seg:10,mat:`lamp`}),n.cyl(.042*i,.042*i,.16*i,`#fff`,e+a*.11*i,t+.26*i,r,{seg:10,mat:`gloss`});n.box(.42*i,.04*i,.14*i,h4,e,t+.2*i,r),n.box(.42*i,.05*i,.14*i,h4,e,t,r)}};for(let[e,t]of[[-5.3,3],[-1,3]]){n.box(t,.08,.7,h4,e,2.8,-6.14,{mat:`gloss`}),n.box(t-.1,.04,.05,x4,e,2.77,-5.9,{mat:`lamp`,round:0});for(let n=0;n<6;n++)B(e-t/2+.35+n*.46,2.88,-6.1,1.25,(n*2+ +(e>-3))%3,[`#4f98cf`,`#86c6f0`,`#2d6a9f`][n%3])}p2(e,`#c8efff`,9,2.6,[-3.2,2.2,-6.3],[0,0],.4);let V=-5.4;n.box(1.3,.04,.85,`#d9c8a0`,V,1.462,L,{mat:`metal`}),n.box(1.1,.03,.65,`#7a6f96`,V,1.48,L),n.tube([[V,1.45,-6.15],[V,2.25,-6.15],[V,2.35,-5.8500000000000005],[V,2.05,-5.75]],.045,y4,{mat:`metal`});for(let e of[-1,1])n.box(.2,.05,.06,y4,V+e*.25,1.5699999999999998,-6.15,{mat:`metal`});o(1.4,.9,1.2,V,1.85,L,`tap`,`the tap`),uy(`cream`);let H=-3.15;n.box(1.75,1.47,1.62,`#f3d9df`,H,0,-5.590000000000001,{round:.05,mat:`gloss`}),n.box(1.7,.05,1.3,b4,H,1.46,L,{mat:`gloss`}),n.box(1.45,.72,.05,b4,H,.24,-4.7700000000000005,{mat:`gloss`}),n.box(1.2,.42,.02,`#ffb066`,H,.38,-4.74,{mat:`soft`,round:0}),n.cyl(.03,.03,1.3,y4,H,.4,-4.67,{r:[0,0,p4],mat:`metal`});for(let e=0;e<5;e++)n.cyl(.07,.07,.07,y4,-3.75+e*.3,1.2,-4.75,{r:[p4,0,0],mat:`metal`,seg:14});for(let e of[-1,1]){n.torus(.27,.02,`#6f6a92`,H+e*.42,1.55,L,{r:[p4,0,0]});for(let t=0;t<4;t++)n.box(.03,.03,.6,`#3b3566`,H+e*.42,1.53,L,{r:[0,t*.785,0],round:0})}n.cyl(.42,.42,1,h4,H,3.15,-5.95,{seg:30,mat:`gloss`}),n.cyl(.85,.95,.24,h4,H,2.95,-5.9,{seg:36,mat:`gloss`}),n.torus(.93,.03,x4,H,2.95,-5.9,{r:[p4,0,0],mat:`lamp`,seg:40}),n.cyl(.36,.28,.13,b4,-2.73,1.58,L),n.cyl(.33,.31,.02,`#4a4270`,-2.73,1.685,L),n.box(.09,.05,.7,v4,-2.55,1.65,-5.03,{r:[0,.25,0]}),n.cyl(.32,.3,.42,`#e27f9f`,-3.57,1.58,L,{mat:`gloss`}),n.torus(.32,.025,`#f7b9cb`,-3.57,2,L,{r:[p4,0,0],mat:`gloss`});for(let e of[-1,1])n.torus(.08,.025,y4,-3.57+e*.35,1.85,L,{mat:`metal`,seg:14});let ne=[-1,1].map(t=>{let n=new dy;for(let e=0;e<12;e++)n.add(new tl(.035,.13,6),e%2?`#48b8ff`:`#7f8cff`,{p:[Math.cos(e*.5236)*.2,.05,Math.sin(e*.5236)*.2],mat:`lamp`});let r=n.build();return r.position.set(H+t*.42,1.51,L),e.add(r),r});o(1.75,1.6,1.5,H,1.55,L,`stove`,`the stove`),uy(null);let U=c(e=>{c4(e,-.13,0,.05,.95),c4(e,.13,.005,-.08,.9)},-2.73,1.71,L),re=s(new xs(new Ec(.3,26),new Sd({color:`#bfe6f6`,roughness:.1})),-3.57,1.93,L,0,-p4),ie=c(e=>u4(e,0,.27,16),-3.57,1.93,L),ae=c(e=>{for(let t=0;t<16;t++)e.tube([[Math.cos(t)*.05,0,Math.sin(t)*.05],[Math.cos(t*2.4)*.2,.75,Math.sin(t*2.4)*.2]],.012,`#ffdf96`,{seg:2,sides:4})},-3.57,1.65,L);uy(`beige`);let oe=l2(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,.7)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}),se=Array.from({length:12},(t,n)=>{let r=new ns(new ho({map:oe,transparent:!0,depthWrite:!1}));return r.userData.u=n/12,e.add(r),r});uy(`beige`);let ce=-.05;n.box(1.22,1.31,.12,`#f7eef6`,ce,.05,-4.9,{round:.04,mat:`gloss`}),n.torus(.4,.07,y4,ce,.7,-4.8100000000000005,{mat:`metal`}),n.box(.42,.1,.04,b4,-.3,1.17,-4.83),n.cyl(.07,.07,.06,y4,.3,1.19,-4.8100000000000005,{r:[p4,0,0],mat:`metal`,seg:14});let le=s(new xs(new Ec(.37,32),new ls({map:(e=>l2(128,128,t=>{t.fillStyle=e,t.fillRect(0,0,128,128),[`#ff9fc0`,`#ffe0a8`,`#c9b6f2`,`#fff`].forEach((e,n)=>{t.fillStyle=e,t.beginPath(),t.ellipse(64+Math.cos(n*1.6)*30,64+Math.sin(n*1.6)*30,26,15,n,0,7),t.fill()}),t.fillStyle=`rgba(255,255,255,.7)`;for(let e=0;e<26;e++)t.beginPath(),t.arc(r()*128,r()*128,2+r()*6,0,7),t.fill()}))(`#5d83c9`)})),ce,.7,-4.805000000000001),ue=s(new xs(new Ec(.37,32),new Sd({color:`#245c8c`,roughness:.15})),ce,.7,-4.8100000000000005);o(1.3,1.45,.6,ce,.72,-4.95,`washer`,`the washing machine`);let de=c(e=>{e.cyl(.42,.34,.6,`#e0b48a`,0,0,0,{seg:26});for(let t=0;t<5;t++)e.torus(.36+t*.016,.02,`#b98a5f`,0,.06+t*.12,0,{r:[p4,0,0]});[[`#ff9fc8`,.1,.05],[`#fff4fa`,-.14,.1],[`#9fd8f2`,.02,-.16],[`#ffcf8f`,.2,-.1]].forEach(([t,n,r],i)=>e.ball(.22,t,n,.62+i%2*.08,r,{s:[1.2,.7,1],mat:`cloth`}))},1,0,-4.75);a(de,`washer`,`the washing`),uy(`coffee`);{let e=-1.6;n.box(.5,.07,.6,h4,e,1.48,-5.6000000000000005,{mat:`gloss`}),n.tube([[e,1.51,-5.82],[e,1.9,-5.9],[e,2.2,-5.720000000000001]],.06,h4,{mat:`gloss`}),n.cyl(.07,.05,.42,v4,e,1.8699999999999999,-5.57,{r:[.35,0,0],mat:`metal`,seg:14}),n.cyl(.055,.055,.16,b4,e,2.25,-5.74,{r:[.35,0,0],seg:14}),n.box(.36,.03,.3,`#4f98cf`,e,1.71,-5.5200000000000005),n.cyl(.06,.06,.02,x4,e,1.74,-5.5200000000000005,{mat:`lamp`,seg:14})}n.cyl(.2,.27,.42,`#86c6f0`,-.75,1.48,-5.9,{mat:`gloss`}),n.torus(.19,.03,v4,-.75,1.97,-5.9);let fe=(e,t)=>{let n=new dy,r=new ei;return n.box(t,e,t,h4,0,0,0,{round:t*.3,mat:`gloss`}),n.cyl(t*.72,t*.72,t*1.3,`#4f98cf`,0,-t*.65,0,{r:[p4,0,0],seg:18,mat:`gloss`}),n.box(t*.2,e*.7,.02,x4,0,e*.15,t*.51,{mat:`lamp`,round:0}),r.add(n.build()),r},pe=fe(.62,.17),me=fe(.52,.14),he=new ei;{let e=new dy;e.box(.2,.06,.12,v4,0,0,0,{mat:`metal`});for(let t of[-1,1])e.box(.03,.17,.08,v4,t*.08,.04,0,{mat:`metal`});e.ball(.035,x4,0,.1,0,{mat:`lamp`,seg:8}),he.add(e.build())}n.cyl(.2,.26,.14,h4,.05,1.48,-5.8500000000000005,{mat:`gloss`}),pe.position.set(.05,1.69,-5.8500000000000005),me.position.y=.6,he.position.y=.52,pe.add(me),me.add(he),e.add(pe),i.push(e=>{let t=Math.sin(e*.7),n=Math.sin(e*1.1+1);pe.rotation.set(.25+n*.18,t*.9,0,`YXZ`),me.rotation.x=1.15-n*.35,he.rotation.set(.7,e*1.3,0)}),B(-6.75,1.47,-5.8500000000000005,1.7,0,`#4f98cf`),B(-6.35,1.47,-6,1.4,1,`#86c6f0`),uy(`blue`);let ge=-8.05;n.box(1.6,3.4,.1,`#f4b9c9`,ge,.08,-6.3500000000000005);for(let e of[-1,1])n.box(.12,3.4,1.45,`#f4b9c9`,ge+e*.76,.08,L,{round:.05,mat:`gloss`});for(let e of[.02,2.2,3.4])n.box(1.62,.12,1.5,`#f4b9c9`,ge,e,L,{round:.05,mat:`gloss`});n.box(1.36,2,.03,`#fff6dc`,ge,.2,-6.25,{mat:`soft`,round:0});for(let e=0;e<3;e++)n.box(1.4,.03,1.15,`#cfe3f5`,ge,.62+e*.55,L,{round:0});for(let[e,t,r,i,a]of[[-.45,.2,`#79c087`,.4,.3],[.2,.2,`#ff8f5f`,.5,.25],[-.45,.66,`#ffd56a`,.35,.3],[.35,.66,`#c9b6f2`,.3,.34],[-.05,.66,`#ff6f8f`,.26,.24],[-.45,1.21,`#ffffff`,.24,.42],[-.1,1.21,`#ffb23f`,.22,.36],[.35,1.21,`#fff0f5`,.45,.2],[0,1.76,`#c9b6e8`,.6,.16]])n.box(i,a,.4,r,ge+e,t,-5.4,{round:.05,mat:`gloss`});let _e=new dy;_e.box(1.6,2.1,.16,`#f7c3d1`,.8,0,0,{round:.07,mat:`gloss`}),_e.cyl(.035,.035,.8,y4,1.42,.9,.14,{mat:`metal`,seg:10}),_e.box(.72,.5,.03,b4,.65,1.3,.085,{round:0});for(let e=0;e<4;e++)_e.box(.5-e*.09,.035,.02,x4,.65-e*.045,1.4+e*.09,.105,{mat:`lamp`,round:0});_e.box(1.3,.03,.03,x4,.8,1.98,.08,{mat:`lamp`,round:0});let ve=_e.build();ve.position.set(-8.850000000000001,.12,-4.82),e.add(ve),n.box(1.6,1.12,.16,`#f7c3d1`,ge,2.3,-4.82,{round:.07,mat:`gloss`}),n.cyl(.035,.035,.5,y4,-7.430000000000001,2.55,-4.680000000000001,{mat:`metal`,seg:10}),n.box(1.3,.55,.9,v4,ge,3.52,L,{round:.06}),o(1.7,3.5,1.5,ge,1.75,-5.550000000000001,`fridge`,`the fridge`),uy(`coffee`);let ye=-1.5,be=-2.35;n.cyl(1.05,1.05,.1,R,ye,1.32,be,{seg:48,mat:`gloss`}),n.torus(1.05,.035,y4,ye,1.37,be,{r:[p4,0,0],mat:`metal`}),n.cyl(.1,.14,1.2,y4,ye,.12,be,{mat:`metal`}),n.cyl(.55,.6,.12,y4,ye,0,be,{mat:`metal`}),n.cyl(.16,.2,.08,b4,ye,1.42,-2.8000000000000003,{mat:`gloss`,seg:20}),n.torus(.15,.015,x4,ye,1.51,-2.8000000000000003,{r:[p4,0,0],mat:`lamp`,seg:20});for(let e of[-1,1])a(c(e=>{e.cyl(.46,.42,.18,g4,0,.78,0,{mat:`cloth`,seg:26});for(let t=0;t<7;t++){let n=-1.05+t*.35;e.box(.2,.85,.12,g4,Math.sin(n)*.46,.92,-Math.cos(n)*.46,{r:[0,-n,0],round:.05,mat:`cloth`})}for(let t=0;t<4;t++)e.cyl(.035,.025,.8,y4,Math.cos(t*1.57+.78)*.32,0,Math.sin(t*1.57+.78)*.32,{mat:`metal`,seg:8})},ye+e*1.55,0,be,-e*p4),e<0?`seatL`:`seatR`,`the table`);for(let[e,t]of[[-1.95,3.05],[-1.05,3.3]])n.cyl(.015,.015,4.199999999999999-t,y4,e,t,be,{seg:6}),n.add(new ud(.3,24,12,0,6.3,0,p4),`#c98a72`,{p:[e,t-.1,be],mat:`metal`}),n.ball(.14,`#ffd9a0`,e,t-.14,be,{mat:`lamp`,seg:12});let xe=new ei;xe.position.set(-.88,1.42,be),e.add(xe),uy(`coffee`);for(let[t,r,i,a,c]of[[4.9,l2(300,520,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#ff9fd0`),r.addColorStop(1,`#f48fc0`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let t=0;t<20;t++)e.fillStyle=t%2?`#ff7fbe`:`#ffb3da`,e.fillRect(t*15,0,15,n*.72);e.fillStyle=`#8f7fb8`,e.fillRect(0,n*.74,t,n),e.fillStyle=`#fff4fa`,e.fillRect(40,n*.55,220,14),e.fillStyle=`#1d1440`,e.fillRect(84,n*.33,132,88);let i=e.createLinearGradient(84,0,216,0);i.addColorStop(0,`#1b4fa8`),i.addColorStop(1,`#8f4fd8`),e.fillStyle=i,e.fillRect(90,n*.33+6,120,76),e.fillStyle=`#ffd3ec`,e.font=`800 20px ${s2}`,e.textAlign=`center`,e.fillText(`MILENA`,150,n*.33+50),e.fillStyle=`#ff8fc4`,e.beginPath(),e.roundRect(110,n*.6,80,100,20),e.fill()}),`study`,`the study`,`#ff8fc8`],[7.75,l2(300,520,(e,t,n)=>{e.fillStyle=`#3d3a8c`,e.fillRect(0,0,t,n),e.fillStyle=`#b0654a`,e.fillRect(0,n*.8,t,n),e.fillStyle=`#6f8cf0`,e.beginPath(),e.roundRect(150,90,104,250,[52,52,0,0]),e.fill(),e.fillStyle=`#c9d6ff`,e.fillRect(150,270,104,70),e.fillStyle=`#fff`;for(let t=0;t<14;t++)e.fillRect(160+t*37%84,120+t*53%140,3,3);e.fillStyle=`#f4e6ee`,e.fillRect(199,90,6,250),e.fillRect(150,200,104,6),e.fillStyle=`#a3416e`,e.fillRect(256,60,44,n*.73),e.fillStyle=`#ffd9a0`,e.beginPath(),e.arc(70,150,13,0,7),e.arc(100,140,13,0,7),e.arc(40,140,13,0,7),e.fill(),e.fillStyle=`#5a3f92`,e.beginPath(),e.ellipse(150,n*.9,130,26,0,0,7),e.fill(),e.fillStyle=`#160e2c`,e.beginPath(),e.moveTo(70,330),e.lineTo(60,232),e.bezierCurveTo(150,225,170,262,236,268),e.quadraticCurveTo(262,290,246,330),e.fill(),e.fillRect(30,330,226,34);for(let t of[52,130,232])e.fillRect(t,360,11,92);e.fillStyle=`#fff`,e.fillRect(34,326,44,8)}),`music`,`the music room`,`#c79bff`]]){s(w4(r,1.75,3.45,1),t,.02,-6.4),T4(n,(e,n,r)=>[t+e,n,-6.38+r],1.75,3.45);for(let e of[-1,1])n.box(.1,.9,.08,x4,t+e*1.24,1.5,-6.36,{mat:`lamp`,round:0});p2(e,c,5,6,[t,1.9,-6.28],[0,0],.32),p2(e,c,3,3.4,[t,.03,-5.2],[-p4,0],.5),s(u2(l2(512,100,(e,t,n)=>{e.textAlign=`center`,e.font=`700 52px ${s2}`,e.fillStyle=`#fff1e4`,e.shadowColor=c,e.shadowBlur=20,e.fillText(a.replace(`the `,``),t/2,66)}),1.7,.33,1.2,{transparent:!0}),t,3.86,-6.38),o(2,3.6,.8,t,1.8,-6.2,i,a)}n.box(.2,3.5,2.1,h4,11.94,0,-3),n.box(.16,3.2,1.7,g4,11.87,.06,-3);for(let[e,t]of[[.3,.9],[1.5,1.4]])for(let r of[-1,1])n.box(.05,t,.6,`#b8537f`,11.78,e,-3+r*.38);n.ball(.09,y4,11.72,1.4,-2.3,{mat:`metal`}),o(.7,3.5,2.1,11.85,1.75,-3,`leave`,`go outside`),n.box(.04,3.1,.06,x4,11.76,.1,-3,{mat:`lamp`,round:0}),n.box(1.3,.04,1.8,`#5fa8dc`,11.05,0,-3),n.box(.05,.05,1.8,x4,10.4,0,-3,{mat:`lamp`,round:0}),uy(`beige`);let Se=-7.3;n.box(2.1,.12,6.6,x4,Se,.06,1.9,{mat:`lamp`,round:0}),n.box(2.3,.42,6.8,h4,Se,.2,1.9,{round:.12,mat:`gloss`});for(let e=0;e<3;e++)l(1.95,.4,2.12,`#8fc9ee`,-7.1,.58,-.25+e*2.15),n.box(.5,1.15,2.08,`#79bdec`,-8.22,.75,-.25+e*2.15,{round:.2,r:[0,0,.13],mat:`cloth`});for(let e of[-1,1])n.box(2.3,.95,.42,h4,Se,.3,1.9+e*3.42,{round:.16,mat:`gloss`}),n.box(1.9,.03,.05,x4,-7.25,1.24,1.9+e*3.42,{mat:`lamp`,round:0});uy(`mix`);for(let[e,t,n]of[[-2.6,`#a9d8f7`,.3],[.3,`#b5dffa`,.2],[2.6,`#8fc9ee`,-.25]])l(.4,.86,.86,t,-7.72,1.02,1.9+e,[0,n,.35]);o(2.6,1.8,7,Se,.9,1.9,`sofa`,`the sofa`);let Ce=function(){let e=new dy,t=`#fff0ea`,n={mat:`cloth`};e.ball(.55,t,0,.3,0,{...n,s:[1.3,.62,1]}),e.ball(.3,t,.55,.36,.28,n);for(let t of[-1,1])e.add(new tl(.1,.22,8),`#a9d8f7`,{p:[.55+t*.16,.66,.24],mat:`cloth`});for(let t of[-1,1])e.box(.1,.025,.03,b4,.55+t*.12,.38,.57,{round:0});return e.ball(.04,`#ff8fb0`,.55,.31,.59,{seg:8}),e.tube([[-.6,.2,-.1],[-.75,.16,.4],[-.3,.14,.68],[.15,.14,.66]],.11,`#f3c9c0`,{mat:`cloth`,end:.07}),e.build()}();Ce.position.set(-7.05,.98,3.0999999999999996),Ce.rotation.y=.9,e.add(a(Ce,`cat`,`the cat`)),uy(`blue`),n.cyl(3.1,3.2,.05,`#c6e6fa`,-2.2,0,2.3,{seg:64});for(let[e,t]of[[3.05,.03],[2.3,.015]])n.torus(e,t,x4,-2.2,.055,2.3,{r:[p4,0,0],mat:`lamp`,seg:90});n.torus(2.68,.1,`#a5d3f2`,-2.2,0,2.3,{r:[p4,0,0],s:[1,1,.6],seg:80}),uy(`coffee`),n.add(new el(1,1,.12,44),`#f2fbff`,{p:[-2.7,.8,2.2],s:[1.25,1,.85],mat:`gloss`}),n.torus(1,.025,x4,-2.7,.8,2.2,{r:[p4,0,0],s:[1.25,.85,1],mat:`lamp`}),n.cyl(.35,.62,.75,h4,-2.7,.03,2.2,{mat:`gloss`}),n.cyl(.34,.4,.1,b4,-2.7,.87,2.2,{mat:`gloss`}),n.torus(.34,.02,x4,-2.7,.98,2.2,{r:[p4,0,0],mat:`lamp`,seg:30}),n.box(.5,.03,.36,b4,-3.45,.87,2.35,{r:[0,.4,0]}),uy(`blue`);let we=(e,t)=>new ls({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1}),Te=new ei;{let e=new ac(new ud(.045,8,6),we(`#bfe2ff`,.95),44),t=new ac(new el(.011,.011,.62,5).rotateZ(p4),we(`#8fc6f5`,.7),22),n=new Er;for(let r=0;r<22;r++){let i=r*.42,a=r*.082;for(let t of[0,1])n.position.set(Math.cos(i+t*Math.PI)*.31,a,Math.sin(i+t*Math.PI)*.31),n.rotation.set(0,0,0),n.updateMatrix(),e.setMatrixAt(r*2+t,n.matrix);n.position.set(0,a,0),n.rotation.set(0,-i,0),n.updateMatrix(),t.setMatrixAt(r,n.matrix)}Te.add(e,t)}Te.position.set(-2.7,1.12,2.2);let Ee=new xs(new el(.62,.3,1.9,30,1,!0),Object.assign(we(`#8fdcff`,.09),{side:2}));Ee.position.set(-2.7,1.93,2.2);let et=new xs(new ad(.24,1),Object.assign(we(`#aee8ff`,.8),{wireframe:!0}));et.position.set(ye,1.92,-2.8000000000000003),e.add(Te,Ee,et),i.push(e=>{Te.rotation.y=e*.7,Te.position.y=1.12+Math.sin(e*1.3)*.03,et.rotation.set(e*.4,e*.6,0)}),P(1.35,0,2.6,-1.1,_4,`chair1`,`the armchair`),n.cyl(.36,.36,.06,v4,1.9,.95,1.1,{seg:24}),n.cyl(.04,.04,.95,y4,1.9,0,1.1,{mat:`metal`}),n.cyl(.22,.24,.05,y4,1.9,0,1.1,{mat:`metal`}),n.box(.3,.05,.42,`#4f68c8`,1.9,1.01,1.1,{r:[0,.4,0]}),e3(n,-8,0,-2.6,1.35),e3(n,9.95,0,-5.8,1.15),uy(`coffee`);let W=new ei;{let e=new dy;e.cyl(.02,.02,7,y4,0,-7,0,{seg:6});for(let t=0;t<13;t++){let n=-2.2+t*.367;e.tube(Array.from({length:9},(e,t)=>{let r=t/8*Math.PI;return[Math.sin(n)*Math.sin(r)*1.05,-8.4-Math.cos(r)*1.35,-Math.cos(n)*Math.sin(r)*1.05]}),.028,`#f3dccb`,{seg:16,sides:5})}for(let[t,n]of[[-.35,.9],[.4,1.04],[1.1,.88]])e.torus(1.03*n,.028,x4,0,-8.75+t,0,{r:[p4,0,-2.6+p4*0],arc:4.4,seg:30,mat:`lamp`});e.ball(.85,`#c9b6f2`,0,-9.37,0,{s:[1,.35,1],mat:`cloth`}),e.box(.9,.7,.3,h4,0,-9.1,-.6,{round:.13,r:[-.2,0,0],mat:`cloth`}),W.add(e.build())}W.position.set(5.6,m4,2.6),W.rotation.y=-.35,e.add(a(W,`swing`,`the hanging chair`)),n.cyl(1.25,1.25,.05,`#dcd2f4`,5.6,0,2.6,{seg:40,mat:`cloth`}),uy(`cream`);for(let[t,r,i,a,o]of[[-5.2,1.6,7.6,1.25,.1],[-5.2,1.6,7,.75,-.16],[-2.2,2.8,8.6,.8,.14]]){let s=new dy;s.torus(a,.075,h4,0,0,0,{r:[p4,0,0],mat:`gloss`,seg:60}),s.torus(a,.05,x4,0,-.05,0,{r:[p4,0,0],mat:`lamp`,seg:60});let c=s.build({cast:!1});c.position.set(t,i,r),c.rotation.x=o,e.add(c);for(let e=0;e<3;e++)n.tube([[t+Math.cos(e*2.1)*a,i+Math.sin(e*2.1)*-Math.sin(o)*a,r+Math.sin(e*2.1)*a],[t,m4,r]],.01,y4,{seg:1,sides:4,mat:`metal`})}n.tube(Array.from({length:70},(e,t)=>{let n=t/69,r=Math.exp(-(((n-.5)*7)**2));return[-8.6+n*3.7,7.5+Math.sin(n*40)*r*.9+Math.sin(n*15)*.07,-6.38]}),.04,x4,{mat:`lamp`,seg:260,sides:5}),p2(e,`#a8e4ff`,5,4,[-6.7,7.5,-6.45],[0,0],.45),uy(`cream`);let tt=n2(4.6,`cosy`);tt.root.position.set(7.7,0,4.5),e.add(tt.root),o(2.6,4.6,2.6,7.7,2.3,4.5,`tree`,`the New Year tree`),n.cyl(1.7,1.75,.04,`#d9effc`,7.7,0,4.5,{seg:50}),n.torus(1.7,.025,x4,7.7,.045,4.5,{r:[p4,0,0],mat:`lamp`,seg:60}),p2(e,`#c8efff`,5,5,[7.7,.06,4.5],[-p4,0],.4),e.add(n.build());let nt=new xf(`#fff1e0`,`#c9a88c`,.5),rt=new dp(`#ffe8d0`,.8);rt.position.set(-6,16,15),rt.target.position.set(2,1,-2),rt.castShadow=!0,rt.shadow.mapSize.set(2048,2048),Object.assign(rt.shadow.camera,{left:-15,right:15,top:14,bottom:-13,far:44}),rt.shadow.bias=-5e-4,rt.shadow.normalBias=.03,rt.shadow.radius=5,e.add(nt,rt,rt.target);let it=[[`#ffdfb8`,9,-3.2,3.4,-3.6,9],[`#ffd2a4`,8,6.2,3,-4,9],[`#ffdcb4`,10,1.2,8.9,-3.2,12],[`#ffe4c4`,11,-5,6.8,1.8,13],[`#ffcf9c`,5,-7.6,3,-1,8],[`#ffdcae`,8,8,4,4.4,10],[`#ffd8ac`,6,8,8,-3.6,9]].map(([t,n,r,i,a,o])=>{let s=new cp(t,n*.55,o,1.5);return s.position.set(r,i,a),e.add(s),[s,n*.55]}),G={hob:0,fridge:!1,wardrobe:!1,wash:0,tap:!1,purr:0,dim:!1,swing:0,dirty:!0,egg:0,pasta:0,boil:0,shirts:1},at=0,K=0,ot=0,st=new xs(new el(.03,.03,.55,8),new ls({color:`#bfeaff`,transparent:!0,opacity:.75}));st.position.set(V,1.77,-5.75),e.add(st),uy(null);let ct=(e,t,n,r)=>({at:[e,t],to:n,...r}),lt=(e,t,n,r)=>({at:[e,t,!0],to:n,...r});return{scene:e,hits:t,floors:f,snow:C,on:G,party:tt.party,UP:4.6,coat:A,shoes:j,dish:xe,table:{x:ye,z:be},stairs:S4,wide:21,mid:[1.5,4.85,-1.5],bounds:[-8.4,-6,11.6,6.35],start:[6.6,-2.4],blocks:[[-9,-6.5,1.55,-4.6],[1.1,-6.5,3.5,-5.5],[-2.7,-3.5,-.3,-1.2],[-9,-1.7,-6,5.8],[-3.95,1.3,-1.45,3.1],[.5,1.8,2.2,3.5],[1.5,.7,2.3,1.5],[9.4,-6.5,10.5,-5.2],[-9,-3.5,-7.2,-1.7],[4.8,1.8,6.4,3.4],[-4.6,-1,-4.1,-.4],[4.05,-1,4.55,-.4],[6.6,3.4,8.8,5.6]],loft:[[-1.35,-6.5,3.75,-2.35],[-1.3,-6.5,-1.2,-4.6],[3.75,-6.5,4.8,-5],[5.2,-6.5,7.5,-5.6],[5.5,-4.4,7.1,-2.7],[8.2,-6.5,10.4,-4.4],[-4.6,-6.5,-2.2,-5.1],[-4.6,-1.9,-3.3,-.6],[-.4,-2.4,2.8,-1.5]],places:{stove:ct(-4.1,-4.35,[-3.05,-5.7]),tap:ct(V,-4.2,[V,-6]),washer:ct(-.75,-4.2,[ce,-5.7]),fridge:ct(-7.3,-4,[ge,-6]),study:ct(4.9,-5.6,[4.9,-8]),music:ct(7.75,-5.6,[7.75,-8]),leave:ct(11,-3,[14,-3]),books:ct(2.3,-4.9,[2.3,-7]),sofa:ct(-5.6,.9,[-9,.9],{rest:[`sit`,-6.95,.02,.9,p4]}),cat:ct(-5.6,3,[-7,3.1]),chair1:ct(.1,3,[2,2.5],{rest:[`sit`,1.28,0,2.66,-1.1]}),swing:ct(5.2,4.2,[5.6,2],{rest:[`sit`,5.6,.28,2.5,-.35]}),seatL:ct(-3.55,-1.6,[-2,-2.4],{rest:[`sit`,-2.95,.08,be,p4]}),seatR:ct(.55,-1.6,[-1,-2.4],{rest:[`sit`,-.05,.08,be,-p4]}),bed:lt(4.2,-2,[1.2,-4],{rest:[`lie`,1.2,6.22,-2.7,0]}),wardrobe:lt(-3.25,-4.3,[E,-6]),chair2:lt(6.9,-1.9,[6.3,-3.5],{rest:[`sit`,6.33,4.6,-3.42,.5]}),vanity:lt(9.3,-3.9,[9.3,-6],{rest:[`sit`,9.3,4.58,-4.85,Math.PI]})},update(e,t){b.value=e;for(let t of i)t(e);tt.update(e,t);let n=(e,n,r)=>e+(n-e)*Math.min(1,t*r);at=n(at,+!!G.fridge,5),ve.rotation.y=-at*1.9,K=n(K,+!!G.wardrobe,4.5),M.forEach((e,t)=>{e.rotation.y=(t?1:-1)*K*1.95}),st.visible=G.tap,le.visible=G.wash>0,G.wash>0&&(le.rotation.z-=t*(3+Math.sin(e)*2.5),le.position.x=ce+Math.sin(e*40)*.006),ue.visible=!le.visible,de.visible=G.dirty,ee.forEach((e,t)=>{e.visible=t<G.shirts}),ne.forEach((t,n)=>{t.visible=!!(G.hob&1<<n),t.scale.y=.85+Math.sin(e*17+n*2)*.18}),U.visible=G.egg>0,U.scale.setScalar(Math.min(1,.3+G.egg*1.4)),U.position.y=1.71+(G.hob&2?Math.abs(Math.sin(e*23))*.006:0),re.visible=G.boil>0||G.pasta>0,re.position.y=1.93+Math.sin(e*19)*.006,ae.visible=G.pasta>0&&G.pasta<.6,ae.position.y=1.65-G.pasta*.9,ae.rotation.y=e,ie.visible=G.pasta>.35,ie.rotation.y=Math.sin(e*2)*.6,ie.scale.setScalar(Math.min(1,G.pasta)),G.purr=Math.max(0,G.purr-t),Ce.scale.set(1,1+Math.sin(e*(G.purr?16:2.1))*(G.purr?.035:.025),1);let r=Math.sin(e*1.7)*(.012+G.swing*.055);W.rotation.x=r,this.sway=r,se.forEach((t,n)=>{let r=n%2;t.visible=!!(r?G.hob&1:G.hob&2);let i=(e*.28+t.userData.u)%1;t.position.set(H+(r?-.42:.42)+Math.sin(i*5+t.userData.u*9)*.12,1.9+i*1.2,L),t.scale.setScalar(.2+i*.5),t.material.opacity=Math.sin(i*Math.PI)*.4});let a=+!!G.dim;Math.abs(a-ot)>.002&&(ot+=(a-ot)*Math.min(1,t*1.6),nt.intensity=.62-ot*.38,rt.intensity=.85-ot*.72,it.forEach(([e,t],n)=>{e.intensity=t*(1-ot*(n===2?.45:.65))}))}}}(),o.scene.environment=i,o.scene.environmentIntensity=.3,Tn=function(){let e=new ei,t=new dy,n=document.createElement(`canvas`);n.width=240,n.height=372;let r=n.getContext(`2d`),i=new bc(n);i.colorSpace=it,t.box(.42,.65,.06,`#a9cdf0`,0,-.325,0,{round:.028});for(let e of[-1,1]){t.box(.1,.16,.13,`#ffdccb`,e*.235,-.32,-.02,{round:0});for(let n=0;n<3;n++)t.box(.05,.034,.05,`#ffd2be`,e*.2,-.305+n*.045,.045,{round:0});t.box(.05,.1,.05,`#ffdccb`,e*.185,-.2,.045,{round:0,r:[0,0,e*.3]}),t.box(.17,.06,.17,`#a9e4ff`,e*.265,-.385,-.03,{round:0}),t.box(.16,.5,.16,`#33205a`,e*.29,-.87,-.05,{round:0,r:[0,0,e*.1]})}e.add(t.build({cast:!1,receive:!1})),e.visible=!1;let a=new xs(new sd(.385,.597),new ls({map:i}));a.position.z=.0615,a.userData.act=`player`,e.add(a);let o=0,s=0,c=new X,l=(e,t,n,i)=>{r.beginPath();let a=(e,a)=>{r.moveTo(t+e-a*i/2,n-i),r.lineTo(t+e+a*i/2,n),r.lineTo(t+e-a*i/2,n+i)};e===`next`?(a(-i*.5,1),a(i*.5,1)):e===`prev`?(a(-i*.5,-1),a(i*.5,-1)):e===`play`?a(2,1.6):(r.rect(t-i*.75,n-i,i*.5,i*2),r.rect(t+i*.25,n-i,i*.5,i*2)),r.fill()};function u(e){r.fillStyle=`#f3e8d8`,r.fillRect(0,0,240,372),r.fillStyle=`#4a3528`,r.beginPath(),r.roundRect(12,12,216,164,12),r.fill(),r.textAlign=`left`,r.fillStyle=`#cfe6fb`,r.font=`600 13px ${bb}`,r.fillText(`${(e?.song??0)+1}/${e?.count??9}`,24,36),r.textAlign=`right`,r.fillText(e?.playing?`playing`:`paused`,216,36),r.textAlign=`center`,r.fillStyle=`#fff0dc`,r.font=`700 18px ${bb}`,r.fillText(e?.title??`music.mp4`,120,66,206),e?.artist&&(r.fillStyle=`#d9bfa0`,r.font=`600 12px ${bb}`,r.fillText(e.artist.toLowerCase(),120,83));let t=e?.playing?e.levels():null;for(let e=0;e<12;e++){let n=4+(t?t[1+e]/255*52:0);r.fillStyle=[`#ffb4d8`,`#cbb5ff`,`#a9dcff`,`#cfe6fb`,`#ffeab0`][e%5],r.fillRect(30+e*15.4,146-n,11,n)}r.fillStyle=`#5a4488`,r.fillRect(28,158,184,5),r.fillStyle=`#ffb4d8`,r.fillRect(28,158,184*(e?.at??0),5),r.fillStyle=`#ffffff`,r.beginPath(),r.arc(120,274,82,0,7),r.fill(),r.fillStyle=`#fff0dc`,r.beginPath(),r.arc(120,274,32,0,7),r.fill(),r.fillStyle=`#7a5640`,l(e?.playing?`pause`:`play`,120,274,12),l(`prev`,63,274,9),l(`next`,177,274,9),i.needsUpdate=!0}return u(),{root:e,front:a,press(e){let t=(e.x-.5)*240,n=(1-e.y)*372-274;return Math.hypot(t,n)<36?`play`:Math.abs(n)<92&&Math.abs(t)>20?t>0?`next`:`prev`:`play`},step(t,n,r,i,a,l){if(s+=(+!!r-s)*Math.min(1,n*6),e.visible=s>.02,!e.visible)return;let d=Math.tan(tn.degToRad(t.fov/2))*1.35,f=d*t.aspect,p=(i?1:.62)*Math.min(1,f/.38);e.scale.setScalar(e.scale.x+(p-e.scale.x)*Math.min(1,n*7)),c.set(Math.max(0,Math.min(f-.36*p,i?.4:9)),i?-.17:-d+.25,-1.35),c.y-=(1-s)*.9,c.y+=Math.sin(l*1.4)*.006,e.quaternion.copy(t.quaternion),e.position.copy(c).applyQuaternion(t.quaternion).add(t.position),e.rotateX(-.12),e.updateMatrixWorld(!0),o++%5==0&&u(a)}}}(),o.scene.add(Tn.root),c=function(e){let{on:t}=e.home,n={held:null,meal:null,eggs:``,pasta:``,wash:``,plate:!1,boil:0,t:0},r=t=>e.ui.hint(t,6e3),i=(t,n=t)=>e.audio.tone(`sine`,t,n,.16,.12),a=t=>{n.held=t;for(let n of e.heroes)n.hold(t?f4(t):null)},o=()=>{for(let t of e.heroes)Object.assign(t.wear,e.wear),t.dress();e.home.coat.visible=!e.wear.winter,e.home.shoes.visible=!(e.wear.skates||n.held===`skates`),e.dressed?.()},s=t=>{let r=e.home.dish;r.clear(),t&&r.add(f4(`empty`)),fb.includes(t)&&r.add(f4(t,!0)),n.plate=t===`empty`,n.meal=r.children[1]?t:null,t&&e.rest()&&(r.position.x=e.home.table.x+(e.rest()===`seatR`?1:-1)*.62)},c=()=>{n.held===`skates`?(a(null),o()):n.held&&a(null)},l=n=>e.script(async e=>{await e.go(`fridge`),t.fridge=!0,i(420,620),await e.do(`use`,.9),c(),a(n),await e.wait(.3),t.fridge=!1,r(n===`eggs`?`now to the stove`:`she has ${db[n][0]}`)}),u=()=>e.script(async i=>{n.held!==`eggs`&&(await i.go(`fridge`),t.fridge=!0,await i.do(`use`,.8),c(),a(`eggs`),await i.wait(.2),t.fridge=!1),await i.go(`stove`),t.hob|=2,await i.do(`use`,1.1),a(null),n.eggs=`on`,t.egg=.05,e.audio.noise(5200,2.4,.12),r(`the eggs are frying`)}),d=()=>e.script(async e=>{await e.go(`stove`),t.hob|=1,n.pasta=`on`,t.boil=.1,await e.do(`use`,1.2),r(`the water boils, and then the spaghetti goes in`)}),f=o=>e.script(async e=>{await e.go(`stove`),await e.do(`use`,.9),c(),o===`friedEggs`?(t.hob&=1,t.egg=0,n.eggs=``):(t.hob&=2,t.pasta=t.boil=0,n.pasta=``),a(o),i(620,820),r(`breakfast is better at the table`),await e.go(`seatL`)}),p=()=>/^seat/.test(e.rest()??``)&&e.rest(),m=e=>r(e===`milk`||e===`juice`?`nice and cold`:`that was good`),h=()=>{for(let t of[0,1,2])e.audio.tone(`triangle`,300+t*60,220,.09,.08,t*.18)},g=()=>e.script(async t=>{let r=n.meal,i=e.home.dish.children[1],a=i.scale.x;for(let n=1;n<=5;n++){await t.do(`dine`,1.5);let r=a*Math.cbrt(1-n/6);i.scale.setScalar(r),e.audio.tone(`triangle`,320,240,.07,.06)}s(`empty`),h(),m(r)}),_=()=>e.script(async t=>{let r=n.held,i=fb.includes(r);await t.do(e.rest()?`eat`:`use`,i?4.6:2.6),h(),a(i?`empty`:null),m(r)}),v=()=>e.script(async i=>{n.plate&&(s(null),a(`empty`)),await i.go(`tap`),t.tap=!0,e.audio.noise(2600,1.6,.1),await i.do(`use`,1.8),t.tap=!1,a(null),r(`the plate is clean`)}),y=()=>e.script(async e=>{await e.go(`washer`),await e.do(`use`,1),t.dirty=!1,n.wash=`on`,t.wash=1,n.t=9,i(500,700),r(`the machine is washing`)}),b=()=>e.script(async e=>{await e.go(`washer`),await e.do(`use`,1),c(),n.wash=``,a(`clothes`),r(`the clean clothes go upstairs, into the wardrobe`)}),x=()=>e.script(async e=>{await e.go(`wardrobe`),t.wardrobe=!0,await e.do(`use`,1.4),a(null),t.shirts=4,i(620,880),r(`everything is folded and in its place`)}),S=i=>e.script(async s=>{await s.go(`wardrobe`),t.wardrobe=!0,await s.do(`use`,1.1),e.wear.winter=i,!i&&n.held===`skates`&&a(null),!i&&!t.dirty&&!n.wash&&t.shirts>1&&(t.dirty=!0,t.shirts=1),o(),e.audio.star(),r(i?`soft and warm. now the skates`:`back in her usual clothes`)}),C=()=>e.script(async n=>{await n.go(`wardrobe`),t.wardrobe=!0,e.wear.winter||(await n.do(`use`,1),e.wear.winter=!0,o(),e.audio.star(),await n.wait(.5)),await n.do(`use`,.9),c(),a(`skates`),o(),i(700,1e3),r(`she has the skates. off to the lake`)}),w=(e,t,n)=>({label:e,run:t,off:n}),T=()=>n.meal&&p()?[w(db[n.meal][1],g)]:db[n.held]?[w(db[n.held][1],_)]:[],E=()=>[n.eggs===`done`?w(`Put the eggs on a plate`,()=>f(`friedEggs`)):n.eggs?w(`The eggs are frying`,null,!0):w(`Fry eggs`,u),n.pasta===`done`?w(`Serve the spaghetti`,()=>f(`spaghetti`)):n.pasta?w(`The spaghetti is cooking`,null,!0):w(`Cook spaghetti`,d)],D=()=>Object.entries(ub).map(([t,n])=>w(n.title,()=>e.read(t)));return{S:n,carry:a,dress:o,eat:_,dine:g,skates:C,winter:S,fry:u,boil:d,laundry:y,collect:b,store:x,take:l,serve:f,menu(r){let i=n.held;switch(r){case`fridge`:if(i)break;return[w(`Take eggs`,()=>l(`eggs`)),w(`Take the cake`,()=>l(`cake`)),w(`Take milk`,()=>l(`milk`)),w(`Take juice`,()=>l(`juice`))];case`stove`:return E();case`tap`:return[...i===`empty`?[w(`Wash the plate`,v)]:[],w(t.tap?`Turn the tap off`:`Turn the tap on`,()=>{t.tap=!t.tap,e.audio.noise(2600,.6,.08),e.menu()})];case`washer`:return[i===`clothes`?w(`Take them to the wardrobe`,x):n.wash===`done`?w(`Take the clean clothes`,b):n.wash?w(`The machine is washing`,null,!0):t.dirty?w(`Wash the clothes`,y):w(`Everything is clean`,null,!0)];case`wardrobe`:return[...i===`clothes`?[w(`Put the clothes away`,x)]:[],e.wear.winter?w(`Put on her usual clothes`,()=>S(!1)):w(`Put on the fluffy winter clothes`,()=>S(!0)),i===`skates`?w(`Put the skates back`,()=>e.script(async e=>{await e.do(`use`,.8),a(null),o()})):w(`Take the ice skates`,C)];case`seatL`:case`seatR`:return[...T(),...n.plate?[w(`Wash the plate`,v)]:[],w(`Get up`,e.rise)];case`sofa`:return[w(e.audio.music?.playing&&e.audio.on?`Pause the music`:`Play the music`,()=>e.key(`play`)),w(`Next song`,()=>e.key(`next`)),...T(),w(`Get up`,e.rise)];case`chair1`:case`chair2`:return[...T(),...D(),w(`Get up`,e.rise)];case`books`:return D();case`swing`:return[...T(),w(`Get up`,e.rise)];case`bed`:case`vanity`:return[w(`Get up`,e.rise)]}if(i===`skates`)return[w(`Go to the lake`,e.lake)];if(i===`clothes`)return[w(`Put them in the wardrobe`,x)];if(i===`eggs`)return[w(`Fry them`,u),w(`Put them back`,()=>{a(null),e.menu()})];if(i===`empty`)return[w(`Wash the plate`,v)];if(db[i])return[...fb.includes(i)?[w(`Sit at the table`,()=>e.script(e=>e.go(`seatL`)))]:[],...T(),...i===`spaghetti`||i===`friedEggs`?[]:[w(`Put it back`,()=>{a(null),e.menu()})]];let s=[];return(n.eggs===`done`||n.pasta===`done`)&&s.push(...E().filter(e=>!e.off&&/plate|Serve/.test(e.label))),n.wash===`done`&&s.push(w(`Take the clean clothes`,b)),s.length?s:null},step(i,o){if(p()&&!n.meal&&(fb.includes(n.held)||n.held===`empty`)){let t=n.held;s(t),a(null),o&&e.menu()}else if(n.meal&&!p()&&!n.held){let t=n.meal;s(null),a(t),o&&e.menu()}let c=t=>{e.audio.chime(),o&&r(t),e.menu()};n.eggs===`on`&&(t.egg=Math.min(1,t.egg+i/6),t.egg===1&&(n.eggs=`done`,c(`the eggs are ready`))),n.pasta===`on`&&(t.boil<1?t.boil=Math.min(1,t.boil+i/2.5):(t.pasta=Math.min(1,t.pasta+i/7),t.pasta===1&&(n.pasta=`done`,c(`the spaghetti is ready`)))),n.wash===`on`&&(n.t-=i)<0&&(n.wash=`done`,t.wash=0,c(`the washing is done`))}}}({home:o,heroes:[l,u],wear:d,script:me,ui:$,audio:g3,menu:at,rise:en,read:ye,key:_e,rest:()=>P?.act,dressed:()=>s?.sleeves(...d.winter?[`#a9c9f0`,`#ffeef0`]:[`#33205a`,`#8fe6ff`]),lake:()=>me(async e=>{await e.go(`leave`)})}),await tr(o.scene),setTimeout(nr,1500)})(),tr=e=>Promise.race([c8.compileAsync(e,x).catch(()=>{}),new Promise(e=>setTimeout(e,6e3))]);function nr(){s||(s=C6(),s.scene.environment=i,s.scene.environmentIntensity=.34,s.ended=at,c.dress(),tr(s.scene))}let rr=()=>D===`hall`?f.level===2?n8((dn.z1-f.z)/(dn.z1-dn.z0),0,1)*dn.up:f.level===1?o.UP:0:0,ir=(e,t)=>{for(let[n,r,i,a]of e){let e=n-t,o=r-t,s=i+t,c=a+t;if(f.x<=e||f.x>=s||f.z<=o||f.z>=c)continue;let l=[f.x-e,s-f.x,f.z-o,c-f.z],u=l.indexOf(Math.min(...l));u===0?f.x=e:u===1?f.x=s:u===2?f.z=o:f.z=c}},ar=0;function or(e,t){let n=v2(f.x,f.z),r=n8(n,e,t);r!==n&&(f.x=_2.x+(f.x-_2.x)/n*r,f.z=_2.z+(f.z-_2.z)/n*r,d.skates?(f.vx*=.8,f.vz*=.8):_v.value>ar&&(ar=_v.value+9,$.hint(`the ice is slippery. she needs warm clothes and her skates first`),at()))}let sr=[[0,0],[0,0]],cr=new En,lr=new nn,ur=new X,dr=!0,fr=0,pr=0,mr=!1,hr=(e=.14)=>{let t=Math.cos(f.h),n=Math.sin(f.h);[-1,1].forEach((r,i)=>{let o=[f.x+t*e*r,f.z-n*e*r],s=Math.hypot(o[0]-sr[i][0],o[1]-sr[i][1]);s<e*1.6||(s<1.2&&a.cut(sr[i],o),sr[i]=o)})};function gr(e){let t=_v.value+=e,n=V(),r=0,i=0,a=0;n.update(t,e),c?.step(e,!0);for(let t=fe.length-1;t>=0;t--)if((fe[t].t-=e)<=0){let[e]=fe.splice(t,1);e.f()}let p=D===`outside`?[l,u]:[l],g=d.skates&&!P,y=0;if(document.body.classList.toggle(`show`,!!(g&&xe.busy&&xe.program)),g&&xe.busy){let n=xe.step(e);f.y<.02&&hr(n.turning?.06:.12),n.turning&&(fr+=e)>.12&&(fr=0,b(1,.3)),g3.drive(n.turning?6:f.y>.02?0:5),pr=0;for(let r of p)r.root.position.set(f.x,f.y+.14,f.z),r.root.rotation.set(0,f.h,0),r.pose(e,t,n.pose,n.speed);xe.busy||(tt(),at())}else if(P){let[n,r,i,a,s]=P.pose,c=P.act===`swing`?o.sway??0:0;f.x=r,f.z=a,f.y=i,f.vx=f.vz=0;for(let o of p)o.root.position.set(r,i-(n===`lie`?0:.25),a),o.root.rotation.set(n===`lie`?-Math.PI/2:c,s,0,`YXZ`),o.pose(e,t,R??(P.act===`sofa`&&g3.on&&g3.music?.playing?`listen`:n),0);g3.drive(0)}else{let n=+!!st.has(`u`)-!!st.has(`d`)-q.y,o=+!!st.has(`r`)-!!st.has(`l`)+q.x,s=Math.min(1,Math.hypot(n,o));if(!R){if(s>.1)r=(Math.cos(O)*o-Math.sin(O)*n)/Math.hypot(n,o),i=(-Math.sin(O)*o-Math.cos(O)*n)/Math.hypot(n,o),y=o,a=s*(st.has(`run`)?1.45:1),N=null,te&&(sn(),at());else if(N){let[n,o]=N.list[0],s=Math.hypot(n-f.x,o-f.z),c=N.list.length===1;if(s<(g?.8:c?.2:.3)||I>1.2){if(I=0,N.list.shift(),!N.list.length){let n=N;if(N=null,f.vx*=.3,f.vz*=.3,n.then?.(),P||F)return Sr(e,t)}}else r=(n-f.x)/s,i=(o-f.z)/s,a=Math.min(1,c?.25+s*.5:1)}}a&&!L&&(L=!0,D===`outside`&&M>.7&&(M=.45));let c=5.4*a,l=f.x,u=f.z;if(g){a&&(f.vx+=r*12*a*e,f.vz+=i*12*a*e);let t=a?N?1.5:.75:.35;if(f.vx*=Math.exp(-t*e),f.vz*=Math.exp(-t*e),N){let t=Math.hypot(f.vx,f.vz),n=1-Math.exp(-e*3);f.vx+=(r*t-f.vx)*n,f.vz+=(i*t-f.vz)*n}}else{let t=1-Math.exp(-e*11);f.vx+=(r*c-f.vx)*t,f.vz+=(i*c-f.vz)*t}f.x+=f.vx*e,f.z+=f.vz*e,function(e){let t=V(),[n,r,i,a]=t.bounds;if(D===`outside`){if(d.skates)return or(1.05,_2.reach);f.x=n8(f.x,n,i),f.z=n8(f.z,r,a),ir(t.blocks,.25);let e=Math.atan2((f.z-_2.z)/_2.rz,(f.x-_2.x)/_2.rx)-Math.PI/4;return or(0,Math.abs(e)<.24?.95:.86)}if(D===`music`)return f.x=n8(f.x,n,i),f.z=n8(f.z,r,a),ir(t.blocks,.15);if(f.level===2)f.x=n8(f.x,dn.x0+.2,dn.x1),f.z>dn.z1?f.level=0:f.z<dn.z0-.1&&(f.level=1);else{if(f.level===1){if(f.x>dn.x0+.1&&f.z>dn.z0-.1){f.level=2;return}return f.x=n8(f.x,-4.1,i),f.z=n8(f.z,r,-.8+ +(f.x>dn.x0+.1)),ir(t.loft,.12)}f.x=n8(f.x,n,i),f.z=n8(f.z,r,a),f.x>dn.x0-.35&&f.z<dn.z1&&f.z>dn.z0-.7&&(e>=dn.z1-.05&&f.x>dn.x0?f.level=2:e<=dn.z0-.65?f.z=dn.z0-.7:f.x=dn.x0-.35),ir(t.blocks,.16)}}(u);let m=Math.hypot(f.x-l,f.z-u)/Math.max(e,1e-4);N&&(I=m<.4?I+e:0),Math.hypot(f.vx,f.vz)>m+1&&(f.vx=(f.x-l)/e,f.vz=(f.z-u)/e);let h=Math.hypot(f.vx,f.vz);h>.4&&!R&&(f.h+=i8(f.h,g||a?Math.atan2(f.vx,f.vz):f.h)*(1-Math.exp(-e*(g?6:12))));let _=rr();f.vy-=23*e,f.y+=f.vy*e;let v=f.y>_+.12&&f.level!==2;(f.y<=_||f.vy<0&&f.level===2)&&(f.y=_,f.vy=0),pr+=((g?n8(i8(f.h,Math.atan2(f.vx,f.vz))*.5,-.4,.4)*Math.min(1,h/4):0)-pr)*Math.min(1,e*8);let x=R??(v?`jump`:g?`skate`:`walk`),S=g?Math.min(1,h/8):Math.min(1.25,h/5.4);for(let n of p)n.root.position.set(f.x,f.y+(g?.14:.02),f.z),n.root.rotation.set(0,f.h,-pr),n.pose(e,t,x,S);if(g?(hr(),h>3&&(fr+=e*h)>1.2&&(fr=0,b(1,.3)),g3.drive(h)):g3.drive(0),D===`outside`&&!g){let e=et();e!==mr&&(mr=e,at())}}let S=P?.act===`piano`&&B;if(l.root.visible=!S,s)for(let e of s.hands)e.root.visible=S;l.held&&(l.held.visible=!P||P.act===`bench`||!!R||!/^(bed|piano)$/.test(P.act)),Tn&&(Tn.root.visible=!1,D===`hall`&&Tn.step(x,e,P?.act===`sofa`,!1,g3.music,t)),u.root.visible=D===`outside`,m.visible=!P,m.position.set(f.x,rr()+.045,f.z),m.material.opacity=.42/(1+(f.y-rr())*1.4),h.visible&&h.scale.setScalar(1+Math.sin(t*5)*.08),D===`outside`&&(_.forEach((t,n)=>{t.life=Math.max(0,t.life-e*1.7),t.v.y-=7*e,t.p.addScaledVector(t.v,e),t.p.y<.03&&(t.p.y=.03),v.setMatrixAt(n,cr.compose(t.p,lr,ur.setScalar(t.life)))}),v.instanceMatrix.needsUpdate=!0,y&&!g&&(k-=y*e*.7)),Sr(e,t)}let _r=new X,vr=new X,yr=[-7.2,-7.6,12,6.2],br=(e,t,n)=>n<16&&e>yr[0]&&e<yr[2]&&t>yr[1]&&t<yr[3],xr=-99;function Sr(e,t){if(P?.act===`piano`&&B){let e=s.view(x,T/E<.9?2.3:.95);x.up.set(0,1,0),x.lookAt(e),x.setViewOffset(T,E,0,E*.05,T,E),dr=!0;return}D===`outside`&&d.skates&&xe.program&&_v.value-xr>5&&(k=O+i8(O,Math.atan2(f.x-2.5,f.z-.5))*(1-Math.exp(-e*1.4))*4);let n=dr||s8?1:1-Math.exp(-e*5);dr=!1,O+=(k-O)*n,A+=(j-A)*n,ee+=(M-ee)*(s8?1:1-Math.exp(-e*2.6));let r=Math.max(1,1.5/(T/E)),i=(e=>e*e*(3-2*e))(n8((ee-.4)/.6,0,1)),a=V(),o=r>1.5,c;if(D===`outside`)vr.set(r8(f.x,o?2.6:3.6,i),r8(f.y*.5+1.7,o?6:5.4,i),r8(f.z,.5,i)),c=r8(7.5,41*Math.min(r,1.5),ee);else{let[e,t,n]=a.mid;vr.set(r8(f.x,((e,t)=>o?n8(f.x,e,t):null)(e-5,e+5)??e,i),r8(f.y+1.4,t,i),r8(f.z,n,i)),c=r8(6.5,a.wide*Math.min(r,1.22),ee)}_r.lerp(vr,e===0?1:n);let l=s8?0:Math.sin(t*.22)*.04*ee,u=O+l,p=$.open&&T>820?T*.16:0,m=e=>x.position.set(_r.x+Math.sin(u)*Math.cos(A)*e,Math.max(.5,_r.y+Math.sin(A)*e),_r.z+Math.cos(u)*Math.cos(A)*e);if(m(c),D===`outside`){if(ee<.8&&!_t){let e=!1;for(let t=1;t<9;t++){let n=t/9;if(br(r8(f.x,x.position.x,n),r8(f.z,x.position.z,n),r8(1.2,x.position.y,n))){e=!0;break}}e&&!br(f.x,f.z,1)&&(k=O+n8(i8(O,Math.atan2(f.x-1.6,f.z+1.5)),-1,1)*.35)}for(let e=c;br(x.position.x,x.position.z,x.position.y)&&e>2;)m(e-=.5)}else x.position.y=Math.min(x.position.y,D===`hall`?9.6:6.6),ee<.6&&(x.position.x=n8(x.position.x,D===`hall`?-8.2:-7.2,D===`hall`?11.2:7.2));x.lookAt(_r),x.setViewOffset(T,E,p,0,T,E)}let Cr=()=>S.render(),wr=0,Tr=e=>{let t=e-wr;wr=e,gr(n8(t/1e3,0,.05)),Cr(),function(e){if(oe||document.hidden)return;if(ie>0){ie--;return}if(re.push(e),re.length<16)return;let t=re.sort((e,t)=>e-t)[8];re=[],t<24?ae=0:ae&&t>ae*.93||U===5?oe=!0:(ae=t>55?0:t,ce(U+(t>55?2:1)))}(t)};$.init({door:bn,sound:()=>{g3.toggle(),he(),at()}}),$.onRun=t=>{st.clear(),t?c8.setAnimationLoop(null):(g3.music?.hush(!g3.on),wr=performance.now(),ie=12,c8.setAnimationLoop(Tr),e.focus())},$.onClose=()=>e.focus(),Sn(),a.scene.add(l.root,m,h),a.snow.material.uniforms.k.value=E*.9,se(),c8.shadowMap.needsUpdate=!0,gr(.016),dr=!0,Sr(0,0),await tr(a.scene),Cr(),document.body.classList.add(`ready`),wr=performance.now(),c8.setAnimationLoop(Tr),$.hint(o8?`drag on the left to walk, on the right to look around`:`WASD or click to walk, drag to look around the house`,9e3);{let e=location.hash.slice(1);e===`inside`?xn(`hall`):([`projects`,`about`,`hello`].includes(e)||a2.some(t=>t.id===e))&&$.show(e)}setTimeout(er,2500)}():(a8(`#loading`).hidden=!0,a8(`#b-door`).hidden=a8(`#b-sound`).hidden=!0,$.init({}),$.show(`projects`));