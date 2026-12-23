(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ia="174",Bi={ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oh=0,Da=1,rh=2,el=1,nl=2,An=3,Vn=0,Ye=1,Xe=2,Hn=0,zi=1,La=2,Ia=3,Ua=4,ah=5,ni=100,ch=101,lh=102,hh=103,uh=104,dh=200,fh=201,ph=202,mh=203,ur=204,dr=205,gh=206,_h=207,vh=208,xh=209,Mh=210,Sh=211,yh=212,wh=213,Eh=214,fr=0,pr=1,mr=2,Vi=3,gr=4,_r=5,vr=6,xr=7,il=0,bh=1,Th=2,Gn=0,Ah=1,Rh=2,Ch=3,sl=4,Ph=5,Dh=6,Lh=7,ol=300,Wi=301,Xi=302,Mr=303,Sr=304,go=306,ai=1e3,si=1001,yr=1002,fn=1003,Ih=1004,ws=1005,_n=1006,To=1007,oi=1008,Dn=1009,rl=1010,al=1011,ds=1012,sa=1013,ci=1014,Rn=1015,xs=1016,oa=1017,ra=1018,Yi=1020,cl=35902,ll=1021,hl=1022,un=1023,ul=1024,dl=1025,ki=1026,qi=1027,fl=1028,aa=1029,pl=1030,ca=1031,la=1033,to=33776,eo=33777,no=33778,io=33779,wr=35840,Er=35841,br=35842,Tr=35843,Ar=36196,Rr=37492,Cr=37496,Pr=37808,Dr=37809,Lr=37810,Ir=37811,Ur=37812,Nr=37813,Fr=37814,Or=37815,Br=37816,zr=37817,kr=37818,Hr=37819,Gr=37820,Vr=37821,so=36492,Wr=36494,Xr=36495,ml=36283,Yr=36284,qr=36285,Zr=36286,Uh=3200,Nh=3201,gl=0,Fh=1,kn="",ze="srgb",Zi="srgb-linear",ro="linear",he="srgb",xi=7680,Na=519,Oh=512,Bh=513,zh=514,_l=515,kh=516,Hh=517,Gh=518,Vh=519,Fa=35044,Oa="300 es",Cn=2e3,ao=2001;class fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ba=1234567;const Hi=Math.PI/180,fs=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function ha(i,t){return(i%t+t)%t}function Wh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xh(i,t,e){return i!==t?(e-i)/(t-i):0}function as(i,t,e){return(1-e)*i+e*t}function Yh(i,t,e,n){return as(i,t,1-Math.exp(-e*n))}function qh(i,t=1){return t-Math.abs(ha(i,t*2)-t)}function Zh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $h(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jh(i,t){return i+Math.random()*(t-i)}function Jh(i){return i*(.5-Math.random())}function Qh(i){i!==void 0&&(Ba=i);let t=Ba+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tu(i){return i*Hi}function eu(i){return i*fs}function nu(i){return(i&i-1)===0&&i!==0}function iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ou(i,t,e,n,s){const o=Math.cos,r=Math.sin,c=o(e/2),l=r(e/2),h=o((t+n)/2),u=r((t+n)/2),d=o((t-n)/2),f=r((t-n)/2),m=o((n-t)/2),v=r((n-t)/2);switch(s){case"XYX":i.set(c*u,l*d,l*f,c*h);break;case"YZY":i.set(l*f,c*u,l*d,c*h);break;case"ZXZ":i.set(l*d,l*f,c*u,c*h);break;case"XZX":i.set(c*u,l*v,l*m,c*h);break;case"YXY":i.set(l*m,c*u,l*v,c*h);break;case"ZYZ":i.set(l*v,l*m,c*u,c*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const cs={DEG2RAD:Hi,RAD2DEG:fs,generateUUID:pi,clamp:Zt,euclideanModulo:ha,mapLinear:Wh,inverseLerp:Xh,lerp:as,damp:Yh,pingpong:qh,smoothstep:Zh,smootherstep:Kh,randInt:$h,randFloat:jh,randFloatSpread:Jh,seededRandom:Qh,degToRad:tu,radToDeg:eu,isPowerOfTwo:nu,ceilPowerOfTwo:iu,floorPowerOfTwo:su,setQuaternionFromProperEuler:ou,normalize:Oe,denormalize:Ui};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,o,r,c,l,h){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,c,l,h)}set(t,e,n,s,o,r,c,l,h){const u=this.elements;return u[0]=t,u[1]=s,u[2]=c,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],c=n[3],l=n[6],h=n[1],u=n[4],d=n[7],f=n[2],m=n[5],v=n[8],_=s[0],g=s[3],p=s[6],E=s[1],x=s[4],M=s[7],D=s[2],T=s[5],A=s[8];return o[0]=r*_+c*E+l*D,o[3]=r*g+c*x+l*T,o[6]=r*p+c*M+l*A,o[1]=h*_+u*E+d*D,o[4]=h*g+u*x+d*T,o[7]=h*p+u*M+d*A,o[2]=f*_+m*E+v*D,o[5]=f*g+m*x+v*T,o[8]=f*p+m*M+v*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],c=t[5],l=t[6],h=t[7],u=t[8];return e*r*u-e*c*h-n*o*u+n*c*l+s*o*h-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],c=t[5],l=t[6],h=t[7],u=t[8],d=u*r-c*h,f=c*l-u*o,m=h*o-r*l,v=e*d+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=d*_,t[1]=(s*h-u*n)*_,t[2]=(c*n-s*r)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*o-c*e)*_,t[6]=m*_,t[7]=(n*l-h*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,c){const l=Math.cos(o),h=Math.sin(o);return this.set(n*l,n*h,-n*(l*r+h*c)+r+t,-s*h,s*l,-s*(-h*r+l*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ao=new qt;function vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){const i=co("canvas");return i.style.display="block",i}const za={};function ti(i){i in za||(za[i]=!0,console.warn(i))}function au(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function cu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ka=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ha=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hu(){const i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===he&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===he&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?ro:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:ka,fromXYZ:Ha,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:he,toXYZ:ka,fromXYZ:Ha,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const re=hu();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Mi;class uu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=co("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=co("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Pn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let du=0;class ua{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,c=s.length;r<c;r++)s[r].isDataTexture?o.push(Ro(s[r].image)):o.push(Ro(s[r]))}else o=Ro(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fu=0;class ke extends fi{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=si,s=si,o=_n,r=oi,c=un,l=Dn,h=ke.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=pi(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=ol;ke.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,h=l[0],u=l[4],d=l[8],f=l[1],m=l[5],v=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(v+g)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(h+1)/2,M=(m+1)/2,D=(p+1)/2,T=(u+f)/4,A=(d+_)/4,C=(v+g)/4;return x>M&&x>D?x<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(x),s=T/n,o=A/n):M>D?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=T/s,o=C/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=A/o,s=C/o),this.set(n,s,o,e),this}let E=Math.sqrt((g-v)*(g-v)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(g-v)/E,this.y=(d-_)/E,this.z=(f-u)/E,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pu extends fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let c=0;c<r;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ua(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class xl extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mu extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,c){let l=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3];const f=o[r+0],m=o[r+1],v=o[r+2],_=o[r+3];if(c===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(c===1){t[e+0]=f,t[e+1]=m,t[e+2]=v,t[e+3]=_;return}if(d!==_||l!==f||h!==m||u!==v){let g=1-c;const p=l*f+h*m+u*v+d*_,E=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const D=Math.sqrt(x),T=Math.atan2(D,p*E);g=Math.sin(g*T)/D,c=Math.sin(c*T)/D}const M=c*E;if(l=l*g+f*M,h=h*g+m*M,u=u*g+v*M,d=d*g+_*M,g===1-c){const D=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=D,h*=D,u*=D,d*=D}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const c=n[s],l=n[s+1],h=n[s+2],u=n[s+3],d=o[r],f=o[r+1],m=o[r+2],v=o[r+3];return t[e]=c*v+u*d+l*m-h*f,t[e+1]=l*v+u*f+h*d-c*m,t[e+2]=h*v+u*m+c*f-l*d,t[e+3]=u*v-c*d-l*f-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,c=Math.cos,l=Math.sin,h=c(n/2),u=c(s/2),d=c(o/2),f=l(n/2),m=l(s/2),v=l(o/2);switch(r){case"XYZ":this._x=f*u*d+h*m*v,this._y=h*m*d-f*u*v,this._z=h*u*v+f*m*d,this._w=h*u*d-f*m*v;break;case"YXZ":this._x=f*u*d+h*m*v,this._y=h*m*d-f*u*v,this._z=h*u*v-f*m*d,this._w=h*u*d+f*m*v;break;case"ZXY":this._x=f*u*d-h*m*v,this._y=h*m*d+f*u*v,this._z=h*u*v+f*m*d,this._w=h*u*d-f*m*v;break;case"ZYX":this._x=f*u*d-h*m*v,this._y=h*m*d+f*u*v,this._z=h*u*v-f*m*d,this._w=h*u*d+f*m*v;break;case"YZX":this._x=f*u*d+h*m*v,this._y=h*m*d+f*u*v,this._z=h*u*v-f*m*d,this._w=h*u*d-f*m*v;break;case"XZY":this._x=f*u*d-h*m*v,this._y=h*m*d-f*u*v,this._z=h*u*v+f*m*d,this._w=h*u*d+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],c=e[5],l=e[9],h=e[2],u=e[6],d=e[10],f=n+c+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-h)*m,this._z=(r-s)*m}else if(n>c&&n>d){const m=2*Math.sqrt(1+n-c-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+h)/m}else if(c>d){const m=2*Math.sqrt(1+c-n-d);this._w=(o-h)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-c);this._w=(r-s)/m,this._x=(o+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,c=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+r*c+s*h-o*l,this._y=s*u+r*l+o*c-n*h,this._z=o*u+r*h+n*l-s*c,this._w=r*u-n*c-s*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let c=r*t._w+n*t._x+s*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-c*c;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const h=Math.sqrt(l),u=Math.atan2(h,c),d=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ga.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ga.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,c=t.z,l=t.w,h=2*(r*s-c*n),u=2*(c*e-o*s),d=2*(o*n-r*e);return this.x=e+l*h+r*d-c*u,this.y=n+l*u+c*h-o*d,this.z=s+l*d+o*u-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,c=e.y,l=e.z;return this.x=s*l-o*c,this.y=o*r-n*l,this.z=n*c-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Co=new I,Ga=new hi;class Ms{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,c=o.count;r<c;r++)t.isMesh===!0?t.getVertexPosition(r,an):an.fromBufferAttribute(o,r),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),bs.subVectors(this.max,ts),Si.subVectors(t.a,ts),yi.subVectors(t.b,ts),wi.subVectors(t.c,ts),In.subVectors(yi,Si),Un.subVectors(wi,yi),Zn.subVectors(Si,wi);let e=[0,-In.z,In.y,0,-Un.z,Un.y,0,-Zn.z,Zn.y,In.z,0,-In.x,Un.z,0,-Un.x,Zn.z,0,-Zn.x,-In.y,In.x,0,-Un.y,Un.x,0,-Zn.y,Zn.x,0];return!Po(e,Si,yi,wi,bs)||(e=[1,0,0,0,1,0,0,0,1],!Po(e,Si,yi,wi,bs))?!1:(Ts.crossVectors(In,Un),e=[Ts.x,Ts.y,Ts.z],Po(e,Si,yi,wi,bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new I,new I,new I,new I,new I,new I,new I,new I],an=new I,Es=new Ms,Si=new I,yi=new I,wi=new I,In=new I,Un=new I,Zn=new I,ts=new I,bs=new I,Ts=new I,Kn=new I;function Po(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Kn.fromArray(i,o);const c=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),l=t.dot(Kn),h=e.dot(Kn),u=n.dot(Kn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>c)return!1}return!0}const gu=new Ms,es=new I,Do=new I;class _o{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(Do)),this.expandByPoint(es.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new I,Lo=new I,As=new I,Nn=new I,Io=new I,Rs=new I,Uo=new I;class vo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),As.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(Lo);const o=t.distanceTo(e)*.5,r=-this.direction.dot(As),c=Nn.dot(this.direction),l=-Nn.dot(As),h=Nn.lengthSq(),u=Math.abs(1-r*r);let d,f,m,v;if(u>0)if(d=r*l-c,f=r*c-l,v=o*u,d>=0)if(f>=-v)if(f<=v){const _=1/u;d*=_,f*=_,m=d*(d+r*f+2*c)+f*(r*d+f+2*l)+h}else f=o,d=Math.max(0,-(r*f+c)),m=-d*d+f*(f+2*l)+h;else f=-o,d=Math.max(0,-(r*f+c)),m=-d*d+f*(f+2*l)+h;else f<=-v?(d=Math.max(0,-(-r*o+c)),f=d>0?-o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+h):f<=v?(d=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+h):(d=Math.max(0,-(r*o+c)),f=d>0?o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+h);else f=r>0?-o:o,d=Math.max(0,-(r*f+c)),m=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lo).addScaledVector(As,f),m}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),c=n-r,l=n+r;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,c,l;const h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(o=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(o=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(c=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(c=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,o){Io.subVectors(e,t),Rs.subVectors(n,t),Uo.crossVectors(Io,Rs);let r=this.direction.dot(Uo),c;if(r>0){if(s)return null;c=1}else if(r<0)c=-1,r=-r;else return null;Nn.subVectors(this.origin,t);const l=c*this.direction.dot(Rs.crossVectors(Nn,Rs));if(l<0)return null;const h=c*this.direction.dot(Io.cross(Nn));if(h<0||l+h>r)return null;const u=-c*Nn.dot(Uo);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,o,r,c,l,h,u,d,f,m,v,_,g){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,c,l,h,u,d,f,m,v,_,g)}set(t,e,n,s,o,r,c,l,h,u,d,f,m,v,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=c,p[13]=l,p[2]=h,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),o=1/Ei.setFromMatrixColumn(t,1).length(),r=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),c=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*u,m=r*d,v=c*u,_=c*d;e[0]=l*u,e[4]=-l*d,e[8]=h,e[1]=m+v*h,e[5]=f-_*h,e[9]=-c*l,e[2]=_-f*h,e[6]=v+m*h,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,m=l*d,v=h*u,_=h*d;e[0]=f+_*c,e[4]=v*c-m,e[8]=r*h,e[1]=r*d,e[5]=r*u,e[9]=-c,e[2]=m*c-v,e[6]=_+f*c,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,m=l*d,v=h*u,_=h*d;e[0]=f-_*c,e[4]=-r*d,e[8]=v+m*c,e[1]=m+v*c,e[5]=r*u,e[9]=_-f*c,e[2]=-r*h,e[6]=c,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,m=r*d,v=c*u,_=c*d;e[0]=l*u,e[4]=v*h-m,e[8]=f*h+_,e[1]=l*d,e[5]=_*h+f,e[9]=m*h-v,e[2]=-h,e[6]=c*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,m=r*h,v=c*l,_=c*h;e[0]=l*u,e[4]=_-f*d,e[8]=v*d+m,e[1]=d,e[5]=r*u,e[9]=-c*u,e[2]=-h*u,e[6]=m*d+v,e[10]=f-_*d}else if(t.order==="XZY"){const f=r*l,m=r*h,v=c*l,_=c*h;e[0]=l*u,e[4]=-d,e[8]=h*u,e[1]=f*d+_,e[5]=r*u,e[9]=m*d-v,e[2]=v*d-m,e[6]=c*u,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,vu)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Fn.crossVectors(n,Ze),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Fn.crossVectors(n,Ze)),Fn.normalize(),Cs.crossVectors(Ze,Fn),s[0]=Fn.x,s[4]=Cs.x,s[8]=Ze.x,s[1]=Fn.y,s[5]=Cs.y,s[9]=Ze.y,s[2]=Fn.z,s[6]=Cs.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],c=n[4],l=n[8],h=n[12],u=n[1],d=n[5],f=n[9],m=n[13],v=n[2],_=n[6],g=n[10],p=n[14],E=n[3],x=n[7],M=n[11],D=n[15],T=s[0],A=s[4],C=s[8],y=s[12],S=s[1],L=s[5],U=s[9],F=s[13],k=s[2],q=s[6],W=s[10],$=s[14],X=s[3],ut=s[7],gt=s[11],Et=s[15];return o[0]=r*T+c*S+l*k+h*X,o[4]=r*A+c*L+l*q+h*ut,o[8]=r*C+c*U+l*W+h*gt,o[12]=r*y+c*F+l*$+h*Et,o[1]=u*T+d*S+f*k+m*X,o[5]=u*A+d*L+f*q+m*ut,o[9]=u*C+d*U+f*W+m*gt,o[13]=u*y+d*F+f*$+m*Et,o[2]=v*T+_*S+g*k+p*X,o[6]=v*A+_*L+g*q+p*ut,o[10]=v*C+_*U+g*W+p*gt,o[14]=v*y+_*F+g*$+p*Et,o[3]=E*T+x*S+M*k+D*X,o[7]=E*A+x*L+M*q+D*ut,o[11]=E*C+x*U+M*W+D*gt,o[15]=E*y+x*F+M*$+D*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],c=t[5],l=t[9],h=t[13],u=t[2],d=t[6],f=t[10],m=t[14],v=t[3],_=t[7],g=t[11],p=t[15];return v*(+o*l*d-s*h*d-o*c*f+n*h*f+s*c*m-n*l*m)+_*(+e*l*m-e*h*f+o*r*f-s*r*m+s*h*u-o*l*u)+g*(+e*h*d-e*c*m-o*r*d+n*r*m+o*c*u-n*h*u)+p*(-s*c*u-e*l*d+e*c*f+s*r*d-n*r*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],c=t[5],l=t[6],h=t[7],u=t[8],d=t[9],f=t[10],m=t[11],v=t[12],_=t[13],g=t[14],p=t[15],E=d*g*h-_*f*h+_*l*m-c*g*m-d*l*p+c*f*p,x=v*f*h-u*g*h-v*l*m+r*g*m+u*l*p-r*f*p,M=u*_*h-v*d*h+v*c*m-r*_*m-u*c*p+r*d*p,D=v*d*l-u*_*l-v*c*f+r*_*f+u*c*g-r*d*g,T=e*E+n*x+s*M+o*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=E*A,t[1]=(_*f*o-d*g*o-_*s*m+n*g*m+d*s*p-n*f*p)*A,t[2]=(c*g*o-_*l*o+_*s*h-n*g*h-c*s*p+n*l*p)*A,t[3]=(d*l*o-c*f*o-d*s*h+n*f*h+c*s*m-n*l*m)*A,t[4]=x*A,t[5]=(u*g*o-v*f*o+v*s*m-e*g*m-u*s*p+e*f*p)*A,t[6]=(v*l*o-r*g*o-v*s*h+e*g*h+r*s*p-e*l*p)*A,t[7]=(r*f*o-u*l*o+u*s*h-e*f*h-r*s*m+e*l*m)*A,t[8]=M*A,t[9]=(v*d*o-u*_*o-v*n*m+e*_*m+u*n*p-e*d*p)*A,t[10]=(r*_*o-v*c*o+v*n*h-e*_*h-r*n*p+e*c*p)*A,t[11]=(u*c*o-r*d*o-u*n*h+e*d*h+r*n*m-e*c*m)*A,t[12]=D*A,t[13]=(u*_*s-v*d*s+v*n*f-e*_*f-u*n*g+e*d*g)*A,t[14]=(v*c*s-r*_*s-v*n*l+e*_*l+r*n*g-e*c*g)*A,t[15]=(r*d*s-u*c*s+u*n*l-e*d*l-r*n*f+e*c*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,c=t.y,l=t.z,h=o*r,u=o*c;return this.set(h*r+n,h*c-s*l,h*l+s*c,0,h*c+s*l,u*c+n,u*l-s*r,0,h*l-s*c,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,c=e._z,l=e._w,h=o+o,u=r+r,d=c+c,f=o*h,m=o*u,v=o*d,_=r*u,g=r*d,p=c*d,E=l*h,x=l*u,M=l*d,D=n.x,T=n.y,A=n.z;return s[0]=(1-(_+p))*D,s[1]=(m+M)*D,s[2]=(v-x)*D,s[3]=0,s[4]=(m-M)*T,s[5]=(1-(f+p))*T,s[6]=(g+E)*T,s[7]=0,s[8]=(v+x)*A,s[9]=(g-E)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ei.set(s[0],s[1],s[2]).length();const r=Ei.set(s[4],s[5],s[6]).length(),c=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const h=1/o,u=1/r,d=1/c;return cn.elements[0]*=h,cn.elements[1]*=h,cn.elements[2]*=h,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,e.setFromRotationMatrix(cn),n.x=o,n.y=r,n.z=c,this}makePerspective(t,e,n,s,o,r,c=Cn){const l=this.elements,h=2*o/(e-t),u=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,v;if(c===Cn)m=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(c===ao)m=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,c=Cn){const l=this.elements,h=1/(e-t),u=1/(n-s),d=1/(r-o),f=(e+t)*h,m=(n+s)*u;let v,_;if(c===Cn)v=(r+o)*d,_=-2*d;else if(c===ao)v=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new I,cn=new me,_u=new I(0,0,0),vu=new I(1,1,1),Fn=new I,Cs=new I,Ze=new I,Va=new me,Wa=new hi;class pn{constructor(t=0,e=0,n=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],c=s[8],l=s[1],h=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Va.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Va,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wa.setFromEuler(this),this.setFromQuaternion(Wa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class da{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xu=0;const Xa=new I,bi=new hi,En=new me,Ps=new I,ns=new I,Mu=new I,Su=new hi,Ya=new I(1,0,0),qa=new I(0,1,0),Za=new I(0,0,1),Ka={type:"added"},yu={type:"removed"},Ti={type:"childadded",child:null},No={type:"childremoved",child:null};class Pe extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new I,e=new pn,n=new hi,s=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new qt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Ya,t)}rotateY(t){return this.rotateOnAxis(qa,t)}rotateZ(t){return this.rotateOnAxis(Za,t)}translateOnAxis(t,e){return Xa.copy(t).applyQuaternion(this.quaternion),this.position.add(Xa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ya,t)}translateY(t){return this.translateOnAxis(qa,t)}translateZ(t){return this.translateOnAxis(Za,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ps.copy(t):Ps.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ns,Ps,this.up):En.lookAt(Ps,ns,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(En),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ka),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yu),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ka),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const d=l[h];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(o(t.materials,this.material[l]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];s.animations.push(o(t.animations,l))}}if(e){const c=r(t.geometries),l=r(t.materials),h=r(t.textures),u=r(t.images),d=r(t.shapes),f=r(t.skeletons),m=r(t.animations),v=r(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(c){const l=[];for(const h in c){const u=c[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new I(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new I,bn=new I,Fo=new I,Tn=new I,Ai=new I,Ri=new I,$a=new I,Oo=new I,Bo=new I,zo=new I,ko=new de,Ho=new de,Go=new de;class nn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ln.subVectors(s,e),bn.subVectors(n,e),Fo.subVectors(t,e);const r=ln.dot(ln),c=ln.dot(bn),l=ln.dot(Fo),h=bn.dot(bn),u=bn.dot(Fo),d=r*h-c*c;if(d===0)return o.set(0,0,0),null;const f=1/d,m=(h*l-c*u)*f,v=(r*u-c*l)*f;return o.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,o,r,c,l){return this.getBarycoord(t,e,n,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Tn.x),l.addScaledVector(r,Tn.y),l.addScaledVector(c,Tn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return ko.setScalar(0),Ho.setScalar(0),Go.setScalar(0),ko.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Go.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ko,o.x),r.addScaledVector(Ho,o.y),r.addScaledVector(Go,o.z),r}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),bn.subVectors(t,e),ln.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),ln.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,c;Ai.subVectors(s,n),Ri.subVectors(o,n),Oo.subVectors(t,n);const l=Ai.dot(Oo),h=Ri.dot(Oo);if(l<=0&&h<=0)return e.copy(n);Bo.subVectors(t,s);const u=Ai.dot(Bo),d=Ri.dot(Bo);if(u>=0&&d<=u)return e.copy(s);const f=l*d-u*h;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(Ai,r);zo.subVectors(t,o);const m=Ai.dot(zo),v=Ri.dot(zo);if(v>=0&&m<=v)return e.copy(o);const _=m*h-l*v;if(_<=0&&h>=0&&v<=0)return c=h/(h-v),e.copy(n).addScaledVector(Ri,c);const g=u*v-m*d;if(g<=0&&d-u>=0&&m-v>=0)return $a.subVectors(o,s),c=(d-u)/(d-u+(m-v)),e.copy(s).addScaledVector($a,c);const p=1/(g+_+f);return r=_*p,c=f*p,e.copy(n).addScaledVector(Ai,r).addScaledVector(Ri,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=ha(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Vo(r,o,t+1/3),this.g=Vo(r,o,t),this.b=Vo(r,o,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],c=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Ml[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return re.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Zt(Ne.r*255,0,255))*65536+Math.round(Zt(Ne.g*255,0,255))*256+Math.round(Zt(Ne.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,o=Ne.b,r=Math.max(n,s,o),c=Math.min(n,s,o);let l,h;const u=(c+r)/2;if(c===r)l=0,h=0;else{const d=r-c;switch(h=u<=.5?d/(r+c):d/(2-r-c),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=ze){re.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Ds);const n=as(On.h,Ds.h,e),s=as(On.s,Ds.s,e),o=as(On.l,Ds.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Jt;Jt.NAMES=Ml;let wu=0;class $i extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=zi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ur,this.blendDst=dr,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ur&&(n.blendSrc=this.blendSrc),this.blendDst!==dr&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Na&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const c in o){const l=o[c];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mi extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new I,Ls=new lt;let Eu=0;class vn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ls.fromBufferAttribute(this,e),Ls.applyMatrix3(t),this.setXY(e,Ls.x,Ls.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),o=Oe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fa&&(t.usage=this.usage),t}}class Sl extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yl extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bu=0;const en=new me,Wo=new Pe,Ci=new I,Ke=new Ms,is=new Ms,Ce=new I;class Ge extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vl(t)?yl:Sl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new qt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ke.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const c=e[o];is.setFromBufferAttribute(c),this.morphTargetsRelative?(Ce.addVectors(Ke.min,is.min),Ke.expandByPoint(Ce),Ce.addVectors(Ke.max,is.max),Ke.expandByPoint(Ce)):(Ke.expandByPoint(is.min),Ke.expandByPoint(is.max))}Ke.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ce.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let o=0,r=e.length;o<r;o++){const c=e[o],l=this.morphTargetsRelative;for(let h=0,u=c.count;h<u;h++)Ce.fromBufferAttribute(c,h),l&&(Ci.fromBufferAttribute(t,h),Ce.add(Ci)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),c=[],l=[];for(let C=0;C<n.count;C++)c[C]=new I,l[C]=new I;const h=new I,u=new I,d=new I,f=new lt,m=new lt,v=new lt,_=new I,g=new I;function p(C,y,S){h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,y),d.fromBufferAttribute(n,S),f.fromBufferAttribute(o,C),m.fromBufferAttribute(o,y),v.fromBufferAttribute(o,S),u.sub(h),d.sub(h),m.sub(f),v.sub(f);const L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(L),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(L),c[C].add(_),c[y].add(_),c[S].add(_),l[C].add(g),l[y].add(g),l[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,y=E.length;C<y;++C){const S=E[C],L=S.start,U=S.count;for(let F=L,k=L+U;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new I,M=new I,D=new I,T=new I;function A(C){D.fromBufferAttribute(s,C),T.copy(D);const y=c[C];x.copy(y),x.sub(D.multiplyScalar(D.dot(y))).normalize(),M.crossVectors(T,y);const L=M.dot(l[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,y=E.length;C<y;++C){const S=E[C],L=S.start,U=S.count;for(let F=L,k=L+U;F<k;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new I,o=new I,r=new I,c=new I,l=new I,h=new I,u=new I,d=new I;if(t)for(let f=0,m=t.count;f<m;f+=3){const v=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),c.add(u),l.add(u),h.add(u),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(c,l){const h=c.array,u=c.itemSize,d=c.normalized,f=new h.constructor(l.length*u);let m=0,v=0;for(let _=0,g=l.length;_<g;_++){c.isInterleavedBufferAttribute?m=l[_]*c.data.stride+c.offset:m=l[_]*u;for(let p=0;p<u;p++)f[v++]=h[m++]}return new vn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,n=this.index.array,s=this.attributes;for(const c in s){const l=s[c],h=t(l,n);e.setAttribute(c,h)}const o=this.morphAttributes;for(const c in o){const l=[],h=o[c];for(let u=0,d=h.length;u<d;u++){const f=h[u],m=t(f,n);l.push(m)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let c=0,l=r.length;c<l;c++){const h=r[c];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let d=0,f=h.length;d<f;d++){const m=h[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const u=s[h];this.setAttribute(h,u.clone(e))}const o=t.morphAttributes;for(const h in o){const u=[],d=o[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,u=r.length;h<u;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ja=new me,$n=new vo,Is=new _o,Ja=new I,Us=new I,Ns=new I,Fs=new I,Xo=new I,Os=new I,Qa=new I,Bs=new I;class N extends Pe{constructor(t=new Ge,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const c=this.morphTargetInfluences;if(o&&c){Os.set(0,0,0);for(let l=0,h=o.length;l<h;l++){const u=c[l],d=o[l];u!==0&&(Xo.fromBufferAttribute(d,t),r?Os.addScaledVector(Xo,u):Os.addScaledVector(Xo.sub(e),u))}e.add(Os)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(o),$n.copy(t.ray).recast(t.near),!(Is.containsPoint($n.origin)===!1&&($n.intersectSphere(Is,Ja)===null||$n.origin.distanceToSquared(Ja)>(t.far-t.near)**2))&&(ja.copy(o).invert(),$n.copy(t.ray).applyMatrix4(ja),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,c=o.index,l=o.attributes.position,h=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,m=o.drawRange;if(c!==null)if(Array.isArray(r))for(let v=0,_=f.length;v<_;v++){const g=f[v],p=r[g.materialIndex],E=Math.max(g.start,m.start),x=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=E,D=x;M<D;M+=3){const T=c.getX(M),A=c.getX(M+1),C=c.getX(M+2);s=zs(this,p,t,n,h,u,d,T,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=v,p=_;g<p;g+=3){const E=c.getX(g),x=c.getX(g+1),M=c.getX(g+2);s=zs(this,r,t,n,h,u,d,E,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,_=f.length;v<_;v++){const g=f[v],p=r[g.materialIndex],E=Math.max(g.start,m.start),x=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=E,D=x;M<D;M+=3){const T=M,A=M+1,C=M+2;s=zs(this,p,t,n,h,u,d,T,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=v,p=_;g<p;g+=3){const E=g,x=g+1,M=g+2;s=zs(this,r,t,n,h,u,d,E,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Tu(i,t,e,n,s,o,r,c){let l;if(t.side===Ye?l=n.intersectTriangle(r,o,s,!0,c):l=n.intersectTriangle(s,o,r,t.side===Vn,c),l===null)return null;Bs.copy(c),Bs.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Bs);return h<e.near||h>e.far?null:{distance:h,point:Bs.clone(),object:i}}function zs(i,t,e,n,s,o,r,c,l,h){i.getVertexPosition(c,Us),i.getVertexPosition(l,Ns),i.getVertexPosition(h,Fs);const u=Tu(i,t,e,n,Us,Ns,Fs,Qa);if(u){const d=new I;nn.getBarycoord(Qa,Us,Ns,Fs,d),s&&(u.uv=nn.getInterpolatedAttribute(s,c,l,h,d,new lt)),o&&(u.uv1=nn.getInterpolatedAttribute(o,c,l,h,d,new lt)),r&&(u.normal=nn.getInterpolatedAttribute(r,c,l,h,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:c,b:l,c:h,normal:new I,materialIndex:0};nn.getNormal(Us,Ns,Fs,f.normal),u.face=f,u.barycoord=d}return u}class G extends Ge{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const c=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],h=[],u=[],d=[];let f=0,m=0;v("z","y","x",-1,-1,n,e,t,r,o,0),v("z","y","x",1,-1,n,e,-t,r,o,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,o,4),v("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function v(_,g,p,E,x,M,D,T,A,C,y){const S=M/A,L=D/C,U=M/2,F=D/2,k=T/2,q=A+1,W=C+1;let $=0,X=0;const ut=new I;for(let gt=0;gt<W;gt++){const Et=gt*L-F;for(let Ht=0;Ht<q;Ht++){const te=Ht*S-U;ut[_]=te*E,ut[g]=Et*x,ut[p]=k,h.push(ut.x,ut.y,ut.z),ut[_]=0,ut[g]=0,ut[p]=T>0?1:-1,u.push(ut.x,ut.y,ut.z),d.push(Ht/A),d.push(1-gt/C),$+=1}}for(let gt=0;gt<C;gt++)for(let Et=0;Et<A;Et++){const Ht=f+Et+q*gt,te=f+Et+q*(gt+1),j=f+(Et+1)+q*(gt+1),at=f+(Et+1)+q*gt;l.push(Ht,te,at),l.push(te,j,at),X+=6}c.addGroup(m,X,y),m+=X,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new G(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Ki(i[e]);for(const s in n)t[s]=n[s]}return t}function Au(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Ru={clone:Ki,merge:Be};var Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class El extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new I,tc=new lt,ec=new lt;class je extends El{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Hi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,tc,ec),e.subVectors(ec,tc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/h,s*=r.width/l,n*=r.height/h}const c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pi=-90,Di=1;class Du extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(Pi,Di,t,e);s.layers=this.layers,this.add(s);const o=new je(Pi,Di,t,e);o.layers=this.layers,this.add(o);const r=new je(Pi,Di,t,e);r.layers=this.layers,this.add(r);const c=new je(Pi,Di,t,e);c.layers=this.layers,this.add(c);const l=new je(Pi,Di,t,e);l.layers=this.layers,this.add(l);const h=new je(Pi,Di,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,c,l]=e;for(const h of e)this.remove(h);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,c,l,h,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,c),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class bl extends ke{constructor(t,e,n,s,o,r,c,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Wi,super(t,e,n,s,o,r,c,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lu extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new G(5,5,5),o=new Wn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Hn});o.uniforms.tEquirect.value=e;const r=new N(s,o),c=e.minFilter;return e.minFilter===oi&&(e.minFilter=_n),new Du(1,10,this).update(t,r),e.minFilter=c,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Bt extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Iu={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const c=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,v=.005;h.inputState.pinching&&f>m+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=m-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class fa{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new fa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uu extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const qo=new I,Nu=new I,Fu=new qt;class zn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=qo.subVectors(n,e).cross(Nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Fu.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jn=new _o,ks=new I;class pa{constructor(t=new zn,e=new zn,n=new zn,s=new zn,o=new zn,r=new zn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(o),c[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn){const n=this.planes,s=t.elements,o=s[0],r=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],v=s[9],_=s[10],g=s[11],p=s[12],E=s[13],x=s[14],M=s[15];if(n[0].setComponents(l-o,f-h,g-m,M-p).normalize(),n[1].setComponents(l+o,f+h,g+m,M+p).normalize(),n[2].setComponents(l+r,f+u,g+v,M+E).normalize(),n[3].setComponents(l-r,f-u,g-v,M-E).normalize(),n[4].setComponents(l-c,f-d,g-_,M-x).normalize(),e===Cn)n[5].setComponents(l+c,f+d,g+_,M+x).normalize();else if(e===ao)n[5].setComponents(c,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ks.x=s.normal.x>0?t.max.x:t.min.x,ks.y=s.normal.y>0?t.max.y:t.min.y,ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ks)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lo extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ho=new I,uo=new I,nc=new me,ss=new vo,Hs=new _o,Zo=new I,ic=new I;class Ou extends Pe{constructor(t=new Ge,e=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)ho.fromBufferAttribute(e,s-1),uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ho.distanceTo(uo);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(s),Hs.radius+=o,t.ray.intersectsSphere(Hs)===!1)return;nc.copy(s).invert(),ss.copy(t.ray).applyMatrix4(nc);const c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let _=m,g=v-1;_<g;_+=h){const p=u.getX(_),E=u.getX(_+1),x=Gs(this,t,ss,l,p,E,_);x&&e.push(x)}if(this.isLineLoop){const _=u.getX(v-1),g=u.getX(m),p=Gs(this,t,ss,l,_,g,v-1);p&&e.push(p)}}else{const m=Math.max(0,r.start),v=Math.min(f.count,r.start+r.count);for(let _=m,g=v-1;_<g;_+=h){const p=Gs(this,t,ss,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Gs(this,t,ss,l,v-1,m,v-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function Gs(i,t,e,n,s,o,r){const c=i.geometry.attributes.position;if(ho.fromBufferAttribute(c,s),uo.fromBufferAttribute(c,o),e.distanceSqToSegment(ho,uo,Zo,ic)>n)return;Zo.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Zo);if(!(h<t.near||h>t.far))return{distance:h,point:ic.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const sc=new I,oc=new I;class Tl extends Ou{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)sc.fromBufferAttribute(e,s),oc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sc.distanceTo(oc);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class He extends ke{constructor(t,e,n,s,o,r,c,l,h){super(t,e,n,s,o,r,c,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Al extends ke{constructor(t,e,n,s,o,r,c,l,h,u=ki){if(u!==ki&&u!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ki&&(n=ci),n===void 0&&u===qi&&(n=Yi),super(null,s,o,r,c,l,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let c=0,l=o-1,h;for(;c<=l;)if(s=Math.floor(c+(l-c)/2),h=n[s]-r,h<0)c=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const u=n[s],f=n[s+1]-u,m=(r-u)/f;return(s+m)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),c=this.getPoint(o),l=e||(r.isVector2?new lt:new I);return l.copy(c).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],o=[],r=[],c=new I,l=new me;for(let m=0;m<=t;m++){const v=m/t;s[m]=this.getTangentAt(v,new I)}o[0]=new I,r[0]=new I;let h=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),f<=h&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],c),r[0].crossVectors(s[0],o[0]);for(let m=1;m<=t;m++){if(o[m]=o[m-1].clone(),r[m]=r[m-1].clone(),c.crossVectors(s[m-1],s[m]),c.length()>Number.EPSILON){c.normalize();const v=Math.acos(Zt(s[m-1].dot(s[m]),-1,1));o[m].applyMatrix4(l.makeRotationAxis(c,v))}r[m].crossVectors(s[m],o[m])}if(e===!0){let m=Math.acos(Zt(o[0].dot(o[t]),-1,1));m/=t,s[0].dot(c.crossVectors(o[0],o[t]))>0&&(m=-m);for(let v=1;v<=t;v++)o[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ma extends Mn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=c,this.aRotation=l}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const c=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=h-this.aY;l=f*u-m*d+this.aX,h=f*d+m*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Bu extends ma{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ga(){let i=0,t=0,e=0,n=0;function s(o,r,c,l){i=o,t=c,e=-3*o+3*r-2*c-l,n=2*o-2*r+c+l}return{initCatmullRom:function(o,r,c,l,h){s(r,c,h*(c-o),h*(l-r))},initNonuniformCatmullRom:function(o,r,c,l,h,u,d){let f=(r-o)/h-(c-o)/(h+u)+(c-r)/u,m=(c-r)/u-(l-r)/(u+d)+(l-c)/d;f*=u,m*=u,s(r,c,f,m)},calc:function(o){const r=o*o,c=r*o;return i+t*o+e*r+n*c}}}const Vs=new I,Ko=new ga,$o=new ga,jo=new ga;class Kr extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let c=Math.floor(r),l=r-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:l===0&&c===o-1&&(c=o-2,l=1);let h,u;this.closed||c>0?h=s[(c-1)%o]:(Vs.subVectors(s[0],s[1]).add(s[0]),h=Vs);const d=s[c%o],f=s[(c+1)%o];if(this.closed||c+2<o?u=s[(c+2)%o]:(Vs.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(h.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),Ko.initNonuniformCatmullRom(h.x,d.x,f.x,u.x,v,_,g),$o.initNonuniformCatmullRom(h.y,d.y,f.y,u.y,v,_,g),jo.initNonuniformCatmullRom(h.z,d.z,f.z,u.z,v,_,g)}else this.curveType==="catmullrom"&&(Ko.initCatmullRom(h.x,d.x,f.x,u.x,this.tension),$o.initCatmullRom(h.y,d.y,f.y,u.y,this.tension),jo.initCatmullRom(h.z,d.z,f.z,u.z,this.tension));return n.set(Ko.calc(l),$o.calc(l),jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,c=i*i,l=i*c;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*c+o*i+e}function zu(i,t){const e=1-i;return e*e*t}function ku(i,t){return 2*(1-i)*i*t}function Hu(i,t){return i*i*t}function ls(i,t,e,n){return zu(i,t)+ku(i,e)+Hu(i,n)}function Gu(i,t){const e=1-i;return e*e*e*t}function Vu(i,t){const e=1-i;return 3*e*e*i*t}function Wu(i,t){return 3*(1-i)*i*i*t}function Xu(i,t){return i*i*i*t}function hs(i,t,e,n,s){return Gu(i,t)+Vu(i,e)+Wu(i,n)+Xu(i,s)}class Rl extends Mn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,o=this.v1,r=this.v2,c=this.v3;return n.set(hs(t,s.x,o.x,r.x,c.x),hs(t,s.y,o.y,r.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yu extends Mn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,o=this.v1,r=this.v2,c=this.v3;return n.set(hs(t,s.x,o.x,r.x,c.x),hs(t,s.y,o.y,r.y,c.y),hs(t,s.z,o.z,r.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cl extends Mn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends Mn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pl extends Mn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ls(t,s.x,o.x,r.x),ls(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _a extends Mn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ls(t,s.x,o.x,r.x),ls(t,s.y,o.y,r.y),ls(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dl extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),c=o-r,l=s[r===0?r:r-1],h=s[r],u=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(rc(c,l.x,h.x,u.x,d.x),rc(c,l.y,h.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var fo=Object.freeze({__proto__:null,ArcCurve:Bu,CatmullRomCurve3:Kr,CubicBezierCurve:Rl,CubicBezierCurve3:Yu,EllipseCurve:ma,LineCurve:Cl,LineCurve3:qu,QuadraticBezierCurve:Pl,QuadraticBezierCurve3:_a,SplineCurve:Dl});class Zu extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,c=this.curves[o],l=c.getLength(),h=l===0?0:1-r/l;return c.getPointAt(h,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],c=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(c);for(let h=0;h<l.length;h++){const u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new fo[s.type]().fromJSON(s))}return this}}class po extends Zu{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Cl(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Pl(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const c=new Rl(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(o,r));return this.curves.push(c),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Dl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,c,l){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,o,r,c,l),this}absellipse(t,e,n,s,o,r,c,l){const h=new ma(t,e,n,s,o,r,c,l);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fe extends Ge{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:c,thetaLength:l};const h=this;s=Math.floor(s),o=Math.floor(o);const u=[],d=[],f=[],m=[];let v=0;const _=[],g=n/2;let p=0;E(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(m,2));function E(){const M=new I,D=new I;let T=0;const A=(e-t)/n;for(let C=0;C<=o;C++){const y=[],S=C/o,L=S*(e-t)+t;for(let U=0;U<=s;U++){const F=U/s,k=F*l+c,q=Math.sin(k),W=Math.cos(k);D.x=L*q,D.y=-S*n+g,D.z=L*W,d.push(D.x,D.y,D.z),M.set(q,A,W).normalize(),f.push(M.x,M.y,M.z),m.push(F,1-S),y.push(v++)}_.push(y)}for(let C=0;C<s;C++)for(let y=0;y<o;y++){const S=_[y][C],L=_[y+1][C],U=_[y+1][C+1],F=_[y][C+1];(t>0||y!==0)&&(u.push(S,L,F),T+=3),(e>0||y!==o-1)&&(u.push(L,U,F),T+=3)}h.addGroup(p,T,0),p+=T}function x(M){const D=v,T=new lt,A=new I;let C=0;const y=M===!0?t:e,S=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*S,0),f.push(0,S,0),m.push(.5,.5),v++;const L=v;for(let U=0;U<=s;U++){const k=U/s*l+c,q=Math.cos(k),W=Math.sin(k);A.x=y*W,A.y=g*S,A.z=y*q,d.push(A.x,A.y,A.z),f.push(0,S,0),T.x=q*.5+.5,T.y=W*.5*S+.5,m.push(T.x,T.y),v++}for(let U=0;U<s;U++){const F=D+U,k=L+U;M===!0?u.push(k,k+1,F):u.push(k+1,k,F),C+=3}h.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Ws=new I,Xs=new I,Jo=new I,Ys=new nn;class Ku extends Ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(Hi*e),r=t.getIndex(),c=t.getAttribute("position"),l=r?r.count:c.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),f={},m=[];for(let v=0;v<l;v+=3){r?(h[0]=r.getX(v),h[1]=r.getX(v+1),h[2]=r.getX(v+2)):(h[0]=v,h[1]=v+1,h[2]=v+2);const{a:_,b:g,c:p}=Ys;if(_.fromBufferAttribute(c,h[0]),g.fromBufferAttribute(c,h[1]),p.fromBufferAttribute(c,h[2]),Ys.getNormal(Jo),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const x=(E+1)%3,M=d[E],D=d[x],T=Ys[u[E]],A=Ys[u[x]],C=`${M}_${D}`,y=`${D}_${M}`;y in f&&f[y]?(Jo.dot(f[y].normal)<=o&&(m.push(T.x,T.y,T.z),m.push(A.x,A.y,A.z)),f[y]=null):C in f||(f[C]={index0:h[E],index1:h[x],normal:Jo.clone()})}}for(const v in f)if(f[v]){const{index0:_,index1:g}=f[v];Ws.fromBufferAttribute(c,_),Xs.fromBufferAttribute(c,g),m.push(Ws.x,Ws.y,Ws.z),m.push(Xs.x,Xs.y,Xs.z)}this.setAttribute("position",new xe(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ln extends po{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new po().fromJSON(s))}return this}}class $u{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=Ll(t,0,o,n,!0);const c=[];if(!r||r.next===r.prev)return c;let l,h,u,d,f,m,v;if(s&&(r=ed(t,e,r,n)),t.length>80*n){l=u=t[0],h=d=t[1];for(let _=n;_<o;_+=n)f=t[_],m=t[_+1],f<l&&(l=f),m<h&&(h=m),f>u&&(u=f),m>d&&(d=m);v=Math.max(u-l,d-h),v=v!==0?32767/v:0}return ps(r,c,n,l,h,v,0),c}}function Ll(i,t,e,n,s){let o,r;if(s===dd(i,t,e,n)>0)for(o=t;o<e;o+=n)r=ac(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=ac(o,i[o],i[o+1],r);return r&&xo(r,r.next)&&(gs(r),r=r.next),r}function ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xo(e,e.next)||Me(e.prev,e,e.next)===0)){if(gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ps(i,t,e,n,s,o,r){if(!i)return;!r&&o&&rd(i,n,s,o);let c=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,o?Ju(i,n,s,o):ju(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),gs(i),i=h.next,c=h.next;continue}if(i=h,i===c){r?r===1?(i=Qu(ui(i),t,e),ps(i,t,e,n,s,o,2)):r===2&&td(i,t,e,n,s,o):ps(ui(i),t,e,n,s,o,1);break}}}function ju(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,c=t.y,l=e.y,h=n.y,u=s<o?s<r?s:r:o<r?o:r,d=c<l?c<h?c:h:l<h?l:h,f=s>o?s>r?s:r:o>r?o:r,m=c>l?c>h?c:h:l>h?l:h;let v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=d&&v.y<=m&&Fi(s,c,o,l,r,h,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ju(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Me(s,o,r)>=0)return!1;const c=s.x,l=o.x,h=r.x,u=s.y,d=o.y,f=r.y,m=c<l?c<h?c:h:l<h?l:h,v=u<d?u<f?u:f:d<f?d:f,_=c>l?c>h?c:h:l>h?l:h,g=u>d?u>f?u:f:d>f?d:f,p=$r(m,v,t,e,n),E=$r(_,g,t,e,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=p&&M&&M.z<=E;){if(x.x>=m&&x.x<=_&&x.y>=v&&x.y<=g&&x!==s&&x!==r&&Fi(c,u,l,d,h,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=m&&M.x<=_&&M.y>=v&&M.y<=g&&M!==s&&M!==r&&Fi(c,u,l,d,h,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=m&&x.x<=_&&x.y>=v&&x.y<=g&&x!==s&&x!==r&&Fi(c,u,l,d,h,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=E;){if(M.x>=m&&M.x<=_&&M.y>=v&&M.y<=g&&M!==s&&M!==r&&Fi(c,u,l,d,h,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qu(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!xo(s,o)&&Il(s,n,n.next,o)&&ms(s,o)&&ms(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),gs(n),gs(n.next),n=i=o),n=n.next}while(n!==i);return ui(n)}function td(i,t,e,n,s,o){let r=i;do{let c=r.next.next;for(;c!==r.prev;){if(r.i!==c.i&&ld(r,c)){let l=Ul(r,c);r=ui(r,r.next),l=ui(l,l.next),ps(r,t,e,n,s,o,0),ps(l,t,e,n,s,o,0);return}c=c.next}r=r.next}while(r!==i)}function ed(i,t,e,n){const s=[];let o,r,c,l,h;for(o=0,r=t.length;o<r;o++)c=t[o]*n,l=o<r-1?t[o+1]*n:i.length,h=Ll(i,c,l,n,!1),h===h.next&&(h.steiner=!0),s.push(cd(h));for(s.sort(nd),o=0;o<s.length;o++)e=id(s[o],e);return e}function nd(i,t){return i.x-t.x}function id(i,t){const e=sd(i,t);if(!e)return t;const n=Ul(e,i);return ui(n,n.next),ui(e,e.next)}function sd(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;const c=s,l=s.x,h=s.y;let u=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Fi(r<h?o:n,r,l,h,r<h?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),ms(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&od(s,e)))&&(s=e,u=d)),e=e.next;while(e!==c);return s}function od(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function rd(i,t,e,n){let s=i;do s.z===0&&(s.z=$r(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ad(s)}function ad(i){let t,e,n,s,o,r,c,l,h=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,c=0,t=0;t<h&&(c++,n=n.nextZ,!!n);t++);for(l=h;c>0||l>0&&n;)c!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,c--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,h*=2}while(r>1);return i}function $r(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fi(i,t,e,n,s,o,r,c){return(s-r)*(t-c)>=(i-r)*(o-c)&&(i-r)*(n-c)>=(e-r)*(t-c)&&(e-r)*(o-c)>=(s-r)*(n-c)}function ld(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hd(i,t)&&(ms(i,t)&&ms(t,i)&&ud(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||xo(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xo(i,t){return i.x===t.x&&i.y===t.y}function Il(i,t,e,n){const s=Zs(Me(i,t,e)),o=Zs(Me(i,t,n)),r=Zs(Me(e,n,i)),c=Zs(Me(e,n,t));return!!(s!==o&&r!==c||s===0&&qs(i,e,t)||o===0&&qs(i,n,t)||r===0&&qs(e,i,n)||c===0&&qs(e,t,n))}function qs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zs(i){return i>0?1:i<0?-1:0}function hd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Il(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ms(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function ud(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ul(i,t){const e=new jr(i.i,i.x,i.y),n=new jr(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function ac(i,t,e,n){const s=new jr(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jr(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dd(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class us{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return us.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];cc(t),lc(n,t);let r=t.length;e.forEach(cc);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,lc(n,e[l]);const c=$u.triangulate(n,s);for(let l=0;l<c.length;l+=3)o.push(c.slice(l,l+3));return o}}function cc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Je extends Ge{constructor(t=new Ln([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let c=0,l=t.length;c<l;c++){const h=t[c];r(h)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(o,2)),this.computeVertexNormals();function r(c){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:fd;let x,M=!1,D,T,A,C;p&&(x=p.getSpacedPoints(u),M=!0,f=!1,D=p.computeFrenetFrames(u,!1),T=new I,A=new I,C=new I),f||(g=0,m=0,v=0,_=0);const y=c.extractPoints(h);let S=y.shape;const L=y.holes;if(!us.isClockWise(S)){S=S.reverse();for(let it=0,nt=L.length;it<nt;it++){const P=L[it];us.isClockWise(P)&&(L[it]=P.reverse())}}const F=us.triangulateShape(S,L),k=S;for(let it=0,nt=L.length;it<nt;it++){const P=L[it];S=S.concat(P)}function q(it,nt,P){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(nt,P)}const W=S.length,$=F.length;function X(it,nt,P){let Ut,ot,bt;const dt=it.x-nt.x,zt=it.y-nt.y,Mt=P.x-it.x,R=P.y-it.y,w=dt*dt+zt*zt,H=dt*R-zt*Mt;if(Math.abs(H)>Number.EPSILON){const K=Math.sqrt(w),et=Math.sqrt(Mt*Mt+R*R),J=nt.x-zt/K,It=nt.y+dt/K,mt=P.x-R/et,wt=P.y+Mt/et,Qt=((mt-J)*R-(wt-It)*Mt)/(dt*R-zt*Mt);Ut=J+dt*Qt-it.x,ot=It+zt*Qt-it.y;const ct=Ut*Ut+ot*ot;if(ct<=2)return new lt(Ut,ot);bt=Math.sqrt(ct/2)}else{let K=!1;dt>Number.EPSILON?Mt>Number.EPSILON&&(K=!0):dt<-Number.EPSILON?Mt<-Number.EPSILON&&(K=!0):Math.sign(zt)===Math.sign(R)&&(K=!0),K?(Ut=-zt,ot=dt,bt=Math.sqrt(w)):(Ut=dt,ot=zt,bt=Math.sqrt(w/2))}return new lt(Ut/bt,ot/bt)}const ut=[];for(let it=0,nt=k.length,P=nt-1,Ut=it+1;it<nt;it++,P++,Ut++)P===nt&&(P=0),Ut===nt&&(Ut=0),ut[it]=X(k[it],k[P],k[Ut]);const gt=[];let Et,Ht=ut.concat();for(let it=0,nt=L.length;it<nt;it++){const P=L[it];Et=[];for(let Ut=0,ot=P.length,bt=ot-1,dt=Ut+1;Ut<ot;Ut++,bt++,dt++)bt===ot&&(bt=0),dt===ot&&(dt=0),Et[Ut]=X(P[Ut],P[bt],P[dt]);gt.push(Et),Ht=Ht.concat(Et)}for(let it=0;it<g;it++){const nt=it/g,P=m*Math.cos(nt*Math.PI/2),Ut=v*Math.sin(nt*Math.PI/2)+_;for(let ot=0,bt=k.length;ot<bt;ot++){const dt=q(k[ot],ut[ot],Ut);st(dt.x,dt.y,-P)}for(let ot=0,bt=L.length;ot<bt;ot++){const dt=L[ot];Et=gt[ot];for(let zt=0,Mt=dt.length;zt<Mt;zt++){const R=q(dt[zt],Et[zt],Ut);st(R.x,R.y,-P)}}}const te=v+_;for(let it=0;it<W;it++){const nt=f?q(S[it],Ht[it],te):S[it];M?(A.copy(D.normals[0]).multiplyScalar(nt.x),T.copy(D.binormals[0]).multiplyScalar(nt.y),C.copy(x[0]).add(A).add(T),st(C.x,C.y,C.z)):st(nt.x,nt.y,0)}for(let it=1;it<=u;it++)for(let nt=0;nt<W;nt++){const P=f?q(S[nt],Ht[nt],te):S[nt];M?(A.copy(D.normals[it]).multiplyScalar(P.x),T.copy(D.binormals[it]).multiplyScalar(P.y),C.copy(x[it]).add(A).add(T),st(C.x,C.y,C.z)):st(P.x,P.y,d/u*it)}for(let it=g-1;it>=0;it--){const nt=it/g,P=m*Math.cos(nt*Math.PI/2),Ut=v*Math.sin(nt*Math.PI/2)+_;for(let ot=0,bt=k.length;ot<bt;ot++){const dt=q(k[ot],ut[ot],Ut);st(dt.x,dt.y,d+P)}for(let ot=0,bt=L.length;ot<bt;ot++){const dt=L[ot];Et=gt[ot];for(let zt=0,Mt=dt.length;zt<Mt;zt++){const R=q(dt[zt],Et[zt],Ut);M?st(R.x,R.y+x[u-1].y,x[u-1].x+P):st(R.x,R.y,d+P)}}}j(),at();function j(){const it=s.length/3;if(f){let nt=0,P=W*nt;for(let Ut=0;Ut<$;Ut++){const ot=F[Ut];Pt(ot[2]+P,ot[1]+P,ot[0]+P)}nt=u+g*2,P=W*nt;for(let Ut=0;Ut<$;Ut++){const ot=F[Ut];Pt(ot[0]+P,ot[1]+P,ot[2]+P)}}else{for(let nt=0;nt<$;nt++){const P=F[nt];Pt(P[2],P[1],P[0])}for(let nt=0;nt<$;nt++){const P=F[nt];Pt(P[0]+W*u,P[1]+W*u,P[2]+W*u)}}n.addGroup(it,s.length/3-it,0)}function at(){const it=s.length/3;let nt=0;_t(k,nt),nt+=k.length;for(let P=0,Ut=L.length;P<Ut;P++){const ot=L[P];_t(ot,nt),nt+=ot.length}n.addGroup(it,s.length/3-it,1)}function _t(it,nt){let P=it.length;for(;--P>=0;){const Ut=P;let ot=P-1;ot<0&&(ot=it.length-1);for(let bt=0,dt=u+g*2;bt<dt;bt++){const zt=W*bt,Mt=W*(bt+1),R=nt+Ut+zt,w=nt+ot+zt,H=nt+ot+Mt,K=nt+Ut+Mt;jt(R,w,H,K)}}}function st(it,nt,P){l.push(it),l.push(nt),l.push(P)}function Pt(it,nt,P){Lt(it),Lt(nt),Lt(P);const Ut=s.length/3,ot=E.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);ie(ot[0]),ie(ot[1]),ie(ot[2])}function jt(it,nt,P,Ut){Lt(it),Lt(nt),Lt(Ut),Lt(nt),Lt(P),Lt(Ut);const ot=s.length/3,bt=E.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);ie(bt[0]),ie(bt[1]),ie(bt[3]),ie(bt[1]),ie(bt[2]),ie(bt[3])}function Lt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ie(it){o.push(it.x),o.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pd(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const c=e[t.shapes[o]];n.push(c)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fo[s.type]().fromJSON(s)),new Je(n,t.options)}}const fd={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],c=t[n*3],l=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new lt(o,r),new lt(c,l),new lt(h,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],c=t[e*3+1],l=t[e*3+2],h=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[s*3],m=t[s*3+1],v=t[s*3+2],_=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(c-u)<Math.abs(r-h)?[new lt(r,1-l),new lt(h,1-d),new lt(f,1-v),new lt(_,1-p)]:[new lt(c,1-l),new lt(u,1-d),new lt(m,1-v),new lt(g,1-p)]}};function pd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gi extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,c=Math.floor(n),l=Math.floor(s),h=c+1,u=l+1,d=t/c,f=e/l,m=[],v=[],_=[],g=[];for(let p=0;p<u;p++){const E=p*f-r;for(let x=0;x<h;x++){const M=x*d-o;v.push(M,-E,0),_.push(0,0,1),g.push(x/c),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<c;E++){const x=E+h*p,M=E+h*(p+1),D=E+1+h*(p+1),T=E+1+h*p;m.push(x,M,T),m.push(M,D,T)}this.setIndex(m),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.width,t.height,t.widthSegments,t.heightSegments)}}class va extends Ge{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const c=[],l=[],h=[],u=[];let d=t;const f=(e-t)/s,m=new I,v=new lt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=o+g/n*r;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),h.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,u.push(v.x,v.y)}d+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const E=p+g,x=E,M=E+n+1,D=E+n+2,T=E+1;c.push(x,M,T),c.push(M,D,T)}}this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mo extends Ge{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+c,Math.PI);let h=0;const u=[],d=new I,f=new I,m=[],v=[],_=[],g=[];for(let p=0;p<=n;p++){const E=[],x=p/n;let M=0;p===0&&r===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const T=D/e;d.x=-t*Math.cos(s+T*o)*Math.sin(r+x*c),d.y=t*Math.cos(r+x*c),d.z=t*Math.sin(s+T*o)*Math.sin(r+x*c),v.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(T+M,1-x),E.push(h++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){const x=u[p][E+1],M=u[p][E],D=u[p+1][E],T=u[p+1][E+1];(p!==0||r>0)&&m.push(x,M,T),(p!==n-1||l<Math.PI)&&m.push(M,D,T)}this.setIndex(m),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _s extends Ge{constructor(t=new _a(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const c=new I,l=new I,h=new lt;let u=new I;const d=[],f=[],m=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(m,2));function _(){for(let x=0;x<e;x++)g(x);g(o===!1?e:0),E(),p()}function g(x){u=t.getPointAt(x/e,u);const M=r.normals[x],D=r.binormals[x];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,C=Math.sin(A),y=-Math.cos(A);l.x=y*M.x+C*D.x,l.y=y*M.y+C*D.y,l.z=y*M.z+C*D.z,l.normalize(),f.push(l.x,l.y,l.z),c.x=u.x+n*l.x,c.y=u.y+n*l.y,c.z=u.z+n*l.z,d.push(c.x,c.y,c.z)}}function p(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){const D=(s+1)*(x-1)+(M-1),T=(s+1)*x+(M-1),A=(s+1)*x+M,C=(s+1)*(x-1)+M;v.push(D,T,C),v.push(T,A,C)}}function E(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)h.x=x/e,h.y=M/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _s(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ft extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xa extends ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class md extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gd extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ma extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _d extends Ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qo=new me,hc=new I,uc=new I;class Nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dc=new me,os=new I,tr=new I;class vd extends Nl{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),os.setFromMatrixPosition(t.matrixWorld),n.position.copy(os),tr.copy(n.position),tr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(tr),n.updateMatrixWorld(),s.makeTranslation(-os.x,-os.y,-os.z),dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc)}}class xd extends Ma{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Fl extends El{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,c=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,r=o+h*this.view.width,c-=u*this.view.offsetY,l=c-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,c,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Md extends Nl{constructor(){super(new Fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ol extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Md}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sd extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class yd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=fc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function fc(){return performance.now()}const pc=new me;class wd{constructor(t,e,n=0,s=1/0){this.ray=new vo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pc),this}intersectObject(t,e=!0,n=[]){return Jr(t,this,n,e),n.sort(mc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Jr(t[s],this,n,e);return n.sort(mc),n}}function mc(i,t){return i.distance-t.distance}function Jr(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,c=o.length;r<c;r++)Jr(o[r],t,e,!0)}}class gc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ed extends fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function _c(i,t,e,n){const s=bd(n);switch(e){case ll:return i*t;case ul:return i*t;case dl:return i*t*2;case fl:return i*t/s.components*s.byteLength;case aa:return i*t/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case ca:return i*t*2/s.components*s.byteLength;case hl:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case la:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Er:case Tr:return Math.max(i,16)*Math.max(t,8)/4;case wr:case br:return Math.max(i,8)*Math.max(t,8)/2;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Or:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Br:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case so:case Wr:case Xr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case Yr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qr:case Zr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(i){switch(i){case Dn:case rl:return{byteLength:1,components:1};case ds:case al:case xs:return{byteLength:2,components:1};case oa:case ra:return{byteLength:2,components:4};case ci:case sa:case Rn:return{byteLength:4,components:1};case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ia}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ia);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bl(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Td(i){const t=new WeakMap;function e(c,l){const h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){const u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<d.length;m++){const v=d[f],_=d[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){const _=d[m];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function r(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:o,update:r}}var Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Tf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Af=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Up=`#if DEPTH_PACKING == 3200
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Np=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,Jp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,Qp=`#define TOON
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
}`,tm=`#define TOON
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
}`,em=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,rm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Ad,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Pd,alphatest_fragment:Dd,alphatest_pars_fragment:Ld,aomap_fragment:Id,aomap_pars_fragment:Ud,batching_pars_vertex:Nd,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:Bd,bsdfs:zd,iridescence_fragment:kd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:Yd,color_pars_fragment:qd,color_pars_vertex:Zd,color_vertex:Kd,common:$d,cube_uv_reflection_fragment:jd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:tf,emissivemap_fragment:ef,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:of,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:cf,envmap_pars_vertex:lf,envmap_physical_pars_fragment:Mf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:df,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:vf,lights_pars_begin:xf,lights_toon_fragment:Sf,lights_toon_pars_fragment:yf,lights_phong_fragment:wf,lights_phong_pars_fragment:Ef,lights_physical_fragment:bf,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Rf,lights_fragment_end:Cf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:If,map_fragment:Uf,map_pars_fragment:Nf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:zf,morphinstance_vertex:kf,morphcolor_vertex:Hf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:Yf,normal_pars_fragment:qf,normal_pars_vertex:Zf,normal_vertex:Kf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:tp,opaque_fragment:ep,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:op,dithering_pars_fragment:rp,roughnessmap_fragment:ap,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:_p,specularmap_pars_fragment:vp,tonemapping_fragment:xp,tonemapping_pars_fragment:Mp,transmission_fragment:Sp,transmission_pars_fragment:yp,uv_pars_fragment:wp,uv_pars_vertex:Ep,uv_vertex:bp,worldpos_vertex:Tp,background_vert:Ap,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Pp,cube_vert:Dp,cube_frag:Lp,depth_vert:Ip,depth_frag:Up,distanceRGBA_vert:Np,distanceRGBA_frag:Fp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:zp,linedashed_frag:kp,meshbasic_vert:Hp,meshbasic_frag:Gp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:Yp,meshnormal_vert:qp,meshnormal_frag:Zp,meshphong_vert:Kp,meshphong_frag:$p,meshphysical_vert:jp,meshphysical_frag:Jp,meshtoon_vert:Qp,meshtoon_frag:tm,points_vert:em,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:om,sprite_frag:rm},pt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},gn={basic:{uniforms:Be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Be([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Be([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Be([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Be([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Be([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Be([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Be([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Be([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Be([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Be([pt.lights,pt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};gn.physical={uniforms:Be([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Ks={r:0,b:0,g:0},Jn=new pn,am=new me;function cm(i,t,e,n,s,o,r){const c=new Jt(0);let l=o===!0?0:1,h,u,d=null,f=0,m=null;function v(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const D=v(x);D===null?p(c,l):D&&D.isColor&&(p(D,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,M){const D=v(M);D&&(D.isCubeTexture||D.mapping===go)?(u===void 0&&(u=new N(new G(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Ki(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Jn.copy(M.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(Jn)),u.material.toneMapped=re.getTransfer(D.colorSpace)!==he,(d!==D||f!==D.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=D,f=D.version,m=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(h===void 0&&(h=new N(new gi(2,2),new Wn({name:"BackgroundMaterial",uniforms:Ki(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=re.getTransfer(D.colorSpace)!==he,D.matrixAutoUpdate===!0&&D.updateMatrix(),h.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||f!==D.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=D,f=D.version,m=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function p(x,M){x.getRGB(Ks,wl(i)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,M,r)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(x,M=1){c.set(x),l=M,p(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(c,l)},render:_,addToRenderList:g,dispose:E}}function lm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function c(S,L,U,F,k){let q=!1;const W=d(F,U,L);o!==W&&(o=W,h(o.object)),q=m(S,F,U,k),q&&v(S,F,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,M(S,L,U,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function h(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function d(S,L,U){const F=U.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let q=k[L.id];q===void 0&&(q={},k[L.id]=q);let W=q[F];return W===void 0&&(W=f(l()),q[F]=W),W}function f(S){const L=[],U=[],F=[];for(let k=0;k<e;k++)L[k]=0,U[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:F,object:S,attributes:{},index:null}}function m(S,L,U,F){const k=o.attributes,q=L.attributes;let W=0;const $=U.getAttributes();for(const X in $)if($[X].location>=0){const gt=k[X];let Et=q[X];if(Et===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor)),gt===void 0||gt.attribute!==Et||Et&&gt.data!==Et.data)return!0;W++}return o.attributesNum!==W||o.index!==F}function v(S,L,U,F){const k={},q=L.attributes;let W=0;const $=U.getAttributes();for(const X in $)if($[X].location>=0){let gt=q[X];gt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor));const Et={};Et.attribute=gt,gt&&gt.data&&(Et.data=gt.data),k[X]=Et,W++}o.attributes=k,o.attributesNum=W,o.index=F}function _(){const S=o.newAttributes;for(let L=0,U=S.length;L<U;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){const U=o.newAttributes,F=o.enabledAttributes,k=o.attributeDivisors;U[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),k[S]!==L&&(i.vertexAttribDivisor(S,L),k[S]=L)}function E(){const S=o.newAttributes,L=o.enabledAttributes;for(let U=0,F=L.length;U<F;U++)L[U]!==S[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function x(S,L,U,F,k,q,W){W===!0?i.vertexAttribIPointer(S,L,U,k,q):i.vertexAttribPointer(S,L,U,F,k,q)}function M(S,L,U,F){_();const k=F.attributes,q=U.getAttributes(),W=L.defaultAttributeValues;for(const $ in q){const X=q[$];if(X.location>=0){let ut=k[$];if(ut===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ut!==void 0){const gt=ut.normalized,Et=ut.itemSize,Ht=t.get(ut);if(Ht===void 0)continue;const te=Ht.buffer,j=Ht.type,at=Ht.bytesPerElement,_t=j===i.INT||j===i.UNSIGNED_INT||ut.gpuType===sa;if(ut.isInterleavedBufferAttribute){const st=ut.data,Pt=st.stride,jt=ut.offset;if(st.isInstancedInterleavedBuffer){for(let Lt=0;Lt<X.locationSize;Lt++)p(X.location+Lt,st.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Lt=0;Lt<X.locationSize;Lt++)g(X.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Lt=0;Lt<X.locationSize;Lt++)x(X.location+Lt,Et/X.locationSize,j,gt,Pt*at,(jt+Et/X.locationSize*Lt)*at,_t)}else{if(ut.isInstancedBufferAttribute){for(let st=0;st<X.locationSize;st++)p(X.location+st,ut.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let st=0;st<X.locationSize;st++)g(X.location+st);i.bindBuffer(i.ARRAY_BUFFER,te);for(let st=0;st<X.locationSize;st++)x(X.location+st,Et/X.locationSize,j,gt,Et*at,Et/X.locationSize*st*at,_t)}}else if(W!==void 0){const gt=W[$];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(X.location,gt);break;case 3:i.vertexAttrib3fv(X.location,gt);break;case 4:i.vertexAttrib4fv(X.location,gt);break;default:i.vertexAttrib1fv(X.location,gt)}}}}E()}function D(){C();for(const S in n){const L=n[S];for(const U in L){const F=L[U];for(const k in F)u(F[k].object),delete F[k];delete L[U]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const U in L){const F=L[U];for(const k in F)u(F[k].object),delete F[k];delete L[U]}delete n[S.id]}function A(S){for(const L in n){const U=n[L];if(U[S.id]===void 0)continue;const F=U[S.id];for(const k in F)u(F[k].object),delete F[k];delete U[S.id]}}function C(){y(),r=!0,o!==s&&(o=s,h(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function hm(i,t,e){let n;function s(h){n=h}function o(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function r(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),e.update(u,n,d))}function c(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v];e.update(m,n,1)}function l(h,u,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<h.length;v++)r(h[v],u[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,f,0,d);let v=0;for(let _=0;_<d;_++)v+=u[_]*f[_];e.update(v,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function um(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(A){const C=A===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:D,maxSamples:T}}function dm(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new zn,c=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){const v=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||v===null||v.length===0||o&&!g)o?u(null):h();else{const E=o?0:n,x=E*4;let M=p.clippingState||null;l.value=M,M=u(v,f,x,m);for(let D=0;D!==x;++D)M[D]=e[D];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,m,v){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,v!==!0||g===null){const p=m+_*4,E=f.matrixWorldInverse;c.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,M=m;x!==_;++x,M+=4)r.copy(d[x]).applyMatrix4(E,c),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function fm(i){let t=new WeakMap;function e(r,c){return c===Mr?r.mapping=Wi:c===Sr&&(r.mapping=Xi),r}function n(r){if(r&&r.isTexture){const c=r.mapping;if(c===Mr||c===Sr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new Lu(l.height);return h.fromEquirectangularTexture(i,r),t.set(r,h),r.addEventListener("dispose",s),e(h.texture,r.mapping)}else return null}}return r}function s(r){const c=r.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Oi=4,vc=[.125,.215,.35,.446,.526,.582],ii=20,er=new Fl,xc=new Jt;let nr=null,ir=0,sr=0,or=!1;const ei=(1+Math.sqrt(5))/2,Li=1/ei,Mc=[new I(-ei,Li,0),new I(ei,Li,0),new I(-Li,0,ei),new I(Li,0,ei),new I(0,ei,-Li),new I(0,ei,Li),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],pm=new I;class Sc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:c=pm}=o;nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,c),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nr,ir,sr),this._renderer.xr.enabled=or,t.scissorTest=!1,$s(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:xs,format:un,colorSpace:Zi,depthBuffer:!1},s=yc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(o)),this._blurMaterial=gm(o,t,e)}return s}_compileMaterial(t){const e=new N(this._lodPlanes[0],t);this._renderer.compile(e,er)}_sceneToCubeUV(t,e,n,s,o){const l=new je(90,1,e,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(xc),d.toneMapping=Gn,d.autoClear=!1;const v=new mi({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),_=new N(new G,v);let g=!1;const p=t.background;p?p.isColor&&(v.color.copy(p),t.background=null,g=!0):(v.color.copy(xc),g=!0);for(let E=0;E<6;E++){const x=E%3;x===0?(l.up.set(0,h[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[E],o.y,o.z)):x===1?(l.up.set(0,0,h[E]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[E],o.z)):(l.up.set(0,h[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[E]));const M=this._cubeSize;$s(s,x*M,E>2?M:0,M,M),d.setRenderTarget(s),g&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Wi||t.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new N(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;const l=this._cubeSize;$s(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,er)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Mc[(s-o-1)%Mc.length];this._blur(t,o-1,o,r,c)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,c){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new N(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*ii-1),_=o/v,g=isFinite(o)?1+Math.floor(u*_):ii;g>ii&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ii}`);const p=[];let E=0;for(let A=0;A<ii;++A){const C=A/_,y=Math.exp(-C*C/2);p.push(y),A===0?E+=y:A<g&&(E+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=r==="latitudinal",c&&(f.poleAxis.value=c);const{_lodMax:x}=this;f.dTheta.value=v,f.mipInt.value=x-n;const M=this._sizeLods[s],D=3*M*(s>x-Oi?s-x+Oi:0),T=4*(this._cubeSize-M);$s(e,D,T,3*M,2*M),l.setRenderTarget(e),l.render(d,er)}}function mm(i){const t=[],e=[],n=[];let s=i;const o=i-Oi+1+vc.length;for(let r=0;r<o;r++){const c=Math.pow(2,s);e.push(c);let l=1/c;r>i-Oi?l=vc[r-i+Oi-1]:r===0&&(l=0),n.push(l);const h=1/(c-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,v=6,_=3,g=2,p=1,E=new Float32Array(_*v*m),x=new Float32Array(g*v*m),M=new Float32Array(p*v*m);for(let T=0;T<m;T++){const A=T%3*2/3-1,C=T>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];E.set(y,_*v*T),x.set(f,g*v*T);const S=[T,T,T,T,T,T];M.set(S,p*v*T)}const D=new Ge;D.setAttribute("position",new vn(E,_)),D.setAttribute("uv",new vn(x,g)),D.setAttribute("faceIndex",new vn(M,p)),t.push(D),s>Oi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yc(i,t,e){const n=new li(i,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $s(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gm(i,t,e){const n=new Float32Array(ii),s=new I(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function wc(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ec(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Sa(){return`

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
	`}function _m(i){let t=new WeakMap,e=null;function n(c){if(c&&c.isTexture){const l=c.mapping,h=l===Mr||l===Sr,u=l===Wi||l===Xi;if(h||u){let d=t.get(c);const f=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return e===null&&(e=new Sc(i)),d=h?e.fromEquirectangular(c,d):e.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{const m=c.image;return h&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Sc(i)),d=h?e.fromEquirectangular(c):e.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",o),d.texture):null}}}return c}function s(c){let l=0;const h=6;for(let u=0;u<h;u++)c[u]!==void 0&&l++;return l===h}function o(c){const l=c.target;l.removeEventListener("dispose",o);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function vm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ti("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xm(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",r),delete s[f.id];const m=o.get(f);m&&(t.remove(m),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function h(d){const f=[],m=d.index,v=d.attributes.position;let _=0;if(m!==null){const E=m.array;_=m.version;for(let x=0,M=E.length;x<M;x+=3){const D=E[x+0],T=E[x+1],A=E[x+2];f.push(D,T,T,A,A,D)}}else if(v!==void 0){const E=v.array;_=v.version;for(let x=0,M=E.length/3-1;x<M;x+=3){const D=x+0,T=x+1,A=x+2;f.push(D,T,T,A,A,D)}}else return;const g=new(vl(f)?yl:Sl)(f,1);g.version=_;const p=o.get(d);p&&t.remove(p),o.set(d,g)}function u(d){const f=o.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return o.get(d)}return{get:c,update:l,getWireframeAttribute:u}}function Mm(i,t,e){let n;function s(f){n=f}let o,r;function c(f){o=f.type,r=f.bytesPerElement}function l(f,m){i.drawElements(n,m,o,f*r),e.update(m,n,1)}function h(f,m,v){v!==0&&(i.drawElementsInstanced(n,m,o,f*r,v),e.update(m,n,v))}function u(f,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,f,0,v);let g=0;for(let p=0;p<v;p++)g+=m[p];e.update(g,n,1)}function d(f,m,v,_){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)h(f[p]/r,m[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,o,f,0,_,0,v);let p=0;for(let E=0;E<v;E++)p+=m[E]*_[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Sm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,c){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=c*(o/3);break;case i.LINES:e.lines+=c*(o/2);break;case i.LINE_STRIP:e.lines+=c*(o-1);break;case i.LINE_LOOP:e.lines+=c*o;break;case i.POINTS:e.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ym(i,t,e){const n=new WeakMap,s=new de;function o(r,c,l){const h=r.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(c);if(f===void 0||f.count!==d){let S=function(){C.dispose(),n.delete(c),c.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const v=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,p=c.morphAttributes.position||[],E=c.morphAttributes.normal||[],x=c.morphAttributes.color||[];let M=0;v===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let D=c.attributes.position.count*M,T=1;D>t.maxTextureSize&&(T=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const A=new Float32Array(D*T*4*d),C=new xl(A,D,T,d);C.type=Rn,C.needsUpdate=!0;const y=M*4;for(let L=0;L<d;L++){const U=p[L],F=E[L],k=x[L],q=D*T*4*L;for(let W=0;W<U.count;W++){const $=W*y;v===!0&&(s.fromBufferAttribute(U,W),A[q+$+0]=s.x,A[q+$+1]=s.y,A[q+$+2]=s.z,A[q+$+3]=0),_===!0&&(s.fromBufferAttribute(F,W),A[q+$+4]=s.x,A[q+$+5]=s.y,A[q+$+6]=s.z,A[q+$+7]=0),g===!0&&(s.fromBufferAttribute(k,W),A[q+$+8]=s.x,A[q+$+9]=s.y,A[q+$+10]=s.z,A[q+$+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new lt(D,T)},n.set(c,f),c.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let v=0;for(let g=0;g<h.length;g++)v+=h[g];const _=c.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function wm(i,t,e,n){let s=new WeakMap;function o(l){const h=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function r(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}const zl=new ke,bc=new Al(1,1),kl=new xl,Hl=new mu,Gl=new bl,Tc=[],Ac=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Pc=new Float32Array(4);function ji(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Tc[s];if(o===void 0&&(o=new Float32Array(s),Tc[s]=o),t!==0){n.toArray(o,0);for(let r=1,c=0;r!==t;++r)c+=e,i[r].toArray(o,c)}return o}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),Ae(e,n)}}function Cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),Ae(e,n)}}function Pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),Ae(e,n)}}function Dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(bc.compareFunction=_l,o=bc):o=zl,e.setTexture2D(t||o,s)}function km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hl,s)}function Hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gl,s)}function Gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kl,s)}function Vm(i){switch(i){case 5126:return Em;case 35664:return bm;case 35665:return Tm;case 35666:return Am;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Im;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Wm(i,t){i.uniform1fv(this.addr,t)}function Xm(i,t){const e=ji(t,this.size,2);i.uniform2fv(this.addr,e)}function Ym(i,t){const e=ji(t,this.size,3);i.uniform3fv(this.addr,e)}function qm(i,t){const e=ji(t,this.size,4);i.uniform4fv(this.addr,e)}function Zm(i,t){const e=ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Km(i,t){const e=ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $m(i,t){const e=ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jm(i,t){i.uniform1iv(this.addr,t)}function Jm(i,t){i.uniform2iv(this.addr,t)}function Qm(i,t){i.uniform3iv(this.addr,t)}function t0(i,t){i.uniform4iv(this.addr,t)}function e0(i,t){i.uniform1uiv(this.addr,t)}function n0(i,t){i.uniform2uiv(this.addr,t)}function i0(i,t){i.uniform3uiv(this.addr,t)}function s0(i,t){i.uniform4uiv(this.addr,t)}function o0(i,t,e){const n=this.cache,s=t.length,o=So(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||zl,o[r])}function r0(i,t,e){const n=this.cache,s=t.length,o=So(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Hl,o[r])}function a0(i,t,e){const n=this.cache,s=t.length,o=So(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Gl,o[r])}function c0(i,t,e){const n=this.cache,s=t.length,o=So(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||kl,o[r])}function l0(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return Ym;case 35666:return qm;case 35674:return Zm;case 35675:return Km;case 35676:return $m;case 5124:case 35670:return jm;case 35667:case 35671:return Jm;case 35668:case 35672:return Qm;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return c0}}class h0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vm(e.type)}}class u0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l0(e.type)}}class d0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const c=s[o];c.setValue(t,e[c.id],n)}}}const rr=/(\w+)(\])?(\[|\.)?/g;function Dc(i,t){i.seq.push(t),i.map[t.id]=t}function f0(i,t,e){const n=i.name,s=n.length;for(rr.lastIndex=0;;){const o=rr.exec(n),r=rr.lastIndex;let c=o[1];const l=o[2]==="]",h=o[3];if(l&&(c=c|0),h===void 0||h==="["&&r+2===s){Dc(e,h===void 0?new h0(c,i,t):new u0(c,i,t));break}else{let d=e.map[c];d===void 0&&(d=new d0(c),Dc(e,d)),e=d}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);f0(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const c=e[o],l=n[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Lc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const p0=37297;let m0=0;function g0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const c=r+1;n.push(`${c===t?">":" "} ${c}: ${e[r]}`)}return n.join(`
`)}const Ic=new qt;function _0(i){re._getMatrix(Ic,re.workingColorSpace,i);const t=`mat3( ${Ic.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+g0(i.getShaderSource(t),r)}else return s}function v0(i,t){const e=_0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x0(i,t){let e;switch(t){case Ah:e="Linear";break;case Rh:e="Reinhard";break;case Ch:e="Cineon";break;case sl:e="ACESFilmic";break;case Dh:e="AgX";break;case Lh:e="Neutral";break;case Ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const js=new I;function M0(){re.getLuminanceCoefficients(js);const i=js.x.toFixed(4),t=js.y.toFixed(4),e=js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function y0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let c=1;o.type===i.FLOAT_MAT2&&(c=2),o.type===i.FLOAT_MAT3&&(c=3),o.type===i.FLOAT_MAT4&&(c=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:c}}return e}function rs(i){return i!==""}function Nc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qr(i){return i.replace(E0,T0)}const b0=new Map;function T0(i,t){let e=$t[t];if(e===void 0){const n=b0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qr(e)}const A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(A0,R0)}function R0(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Bc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===el?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function P0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:t="ENVMAP_MODE_REFRACTION";break}return t}function L0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case bh:t="ENVMAP_BLENDING_MIX";break;case Th:t="ENVMAP_BLENDING_ADD";break}return t}function I0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,c=e.fragmentShader;const l=C0(e),h=P0(e),u=D0(e),d=L0(e),f=I0(e),m=S0(e),v=y0(o),_=s.createProgram();let g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(rs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(rs).join(`
`),p.length>0&&(p+=`
`)):(g=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),p=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Gn?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,v0("linearToOutputTexel",e.outputColorSpace),M0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),r=Qr(r),r=Nc(r,e),r=Fc(r,e),c=Qr(c),c=Nc(c,e),c=Fc(c,e),r=Oc(r),c=Oc(c),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=E+g+r,M=E+p+c,D=Lc(s,s.VERTEX_SHADER,x),T=Lc(s,s.FRAGMENT_SHADER,M);s.attachShader(_,D),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(D).trim(),k=s.getShaderInfoLog(T).trim();let q=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,T);else{const $=Uc(s,D,"vertex"),X=Uc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+$+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||k==="")&&(W=!1);W&&(L.diagnostics={runnable:q,programLog:U,vertexShader:{log:F,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(D),s.deleteShader(T),C=new oo(s,_),y=w0(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,p0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=T,this}let N0=0;class F0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new O0(t),e.set(t,n)),n}}class O0{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}}function B0(i,t,e,n,s,o,r){const c=new da,l=new F0,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return h.add(y),y===0?"uv":`uv${y}`}function g(y,S,L,U,F){const k=U.fog,q=F.geometry,W=y.isMeshStandardMaterial?U.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),X=$&&$.mapping===go?$.image.height:null,ut=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=gt!==void 0?gt.length:0;let Ht=0;q.morphAttributes.position!==void 0&&(Ht=1),q.morphAttributes.normal!==void 0&&(Ht=2),q.morphAttributes.color!==void 0&&(Ht=3);let te,j,at,_t;if(ut){const le=gn[ut];te=le.vertexShader,j=le.fragmentShader}else te=y.vertexShader,j=y.fragmentShader,l.update(y),at=l.getVertexShaderID(y),_t=l.getFragmentShaderID(y);const st=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),jt=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,ie=!!y.map,it=!!y.matcap,nt=!!$,P=!!y.aoMap,Ut=!!y.lightMap,ot=!!y.bumpMap,bt=!!y.normalMap,dt=!!y.displacementMap,zt=!!y.emissiveMap,Mt=!!y.metalnessMap,R=!!y.roughnessMap,w=y.anisotropy>0,H=y.clearcoat>0,K=y.dispersion>0,et=y.iridescence>0,J=y.sheen>0,It=y.transmission>0,mt=w&&!!y.anisotropyMap,wt=H&&!!y.clearcoatMap,Qt=H&&!!y.clearcoatNormalMap,ct=H&&!!y.clearcoatRoughnessMap,At=et&&!!y.iridescenceMap,Gt=et&&!!y.iridescenceThicknessMap,Vt=J&&!!y.sheenColorMap,Rt=J&&!!y.sheenRoughnessMap,ee=!!y.specularMap,Kt=!!y.specularColorMap,pe=!!y.specularIntensityMap,O=It&&!!y.transmissionMap,vt=It&&!!y.thicknessMap,Z=!!y.gradientMap,Q=!!y.alphaMap,yt=y.alphaTest>0,St=!!y.alphaHash,Yt=!!y.extensions;let Se=Gn;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Ie={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:te,fragmentShader:j,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:jt,instancingColor:jt&&F.instanceColor!==null,instancingMorph:jt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Zi,alphaToCoverage:!!y.alphaToCoverage,map:ie,matcap:it,envMap:nt,envMapMode:nt&&$.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:Ut,bumpMap:ot,normalMap:bt,displacementMap:f&&dt,emissiveMap:zt,normalMapObjectSpace:bt&&y.normalMapType===Fh,normalMapTangentSpace:bt&&y.normalMapType===gl,metalnessMap:Mt,roughnessMap:R,anisotropy:w,anisotropyMap:mt,clearcoat:H,clearcoatMap:wt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ct,dispersion:K,iridescence:et,iridescenceMap:At,iridescenceThicknessMap:Gt,sheen:J,sheenColorMap:Vt,sheenRoughnessMap:Rt,specularMap:ee,specularColorMap:Kt,specularIntensityMap:pe,transmission:It,transmissionMap:O,thicknessMap:vt,gradientMap:Z,opaque:y.transparent===!1&&y.blending===zi&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:yt,alphaHash:St,combine:y.combine,mapUv:ie&&_(y.map.channel),aoMapUv:P&&_(y.aoMap.channel),lightMapUv:Ut&&_(y.lightMap.channel),bumpMapUv:ot&&_(y.bumpMap.channel),normalMapUv:bt&&_(y.normalMap.channel),displacementMapUv:dt&&_(y.displacementMap.channel),emissiveMapUv:zt&&_(y.emissiveMap.channel),metalnessMapUv:Mt&&_(y.metalnessMap.channel),roughnessMapUv:R&&_(y.roughnessMap.channel),anisotropyMapUv:mt&&_(y.anisotropyMap.channel),clearcoatMapUv:wt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(y.sheenRoughnessMap.channel),specularMapUv:ee&&_(y.specularMap.channel),specularColorMapUv:Kt&&_(y.specularColorMap.channel),specularIntensityMapUv:pe&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:vt&&_(y.thicknessMap.channel),alphaMapUv:Q&&_(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(bt||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(ie||Q),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pt,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:ie&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xe,flipSided:y.side===Ye,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ie.vertexUv1s=h.has(1),Ie.vertexUv2s=h.has(2),Ie.vertexUv3s=h.has(3),h.clear(),Ie}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(E(S,y),x(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function E(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),y.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reverseDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.decodeVideoTextureEmissive&&c.enable(20),S.alphaToCoverage&&c.enable(21),y.push(c.mask)}function M(y){const S=v[y.type];let L;if(S){const U=gn[S];L=Ru.clone(U.uniforms)}else L=y.uniforms;return L}function D(y,S){let L;for(let U=0,F=u.length;U<F;U++){const k=u[U];if(k.cacheKey===S){L=k,++L.usedTimes;break}}return L===void 0&&(L=new U0(i,S,y,o),u.push(L)),L}function T(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:D,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:C}}function z0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let c=i.get(r);return c===void 0&&(c={},i.set(r,c)),c}function n(r){i.delete(r)}function s(r,c,l){i.get(r)[c]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function k0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,m,v,_,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:v,renderOrder:d.renderOrder,z:_,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function c(d,f,m,v,_,g){const p=r(d,f,m,v,_,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(d,f,m,v,_,g){const p=r(d,f,m,v,_,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,f){e.length>1&&e.sort(d||k0),n.length>1&&n.sort(f||zc),s.length>1&&s.sort(f||zc)}function u(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:c,unshift:l,finish:u,sort:h}}function H0(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new kc,i.set(n,[r])):s>=o.length?(r=new kc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function G0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Jt};break;case"SpotLight":e={position:new I,direction:new I,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function V0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let W0=0;function X0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y0(i){const t=new G0,e=V0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new I);const s=new I,o=new me,r=new me;function c(h){let u=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,v=0,_=0,g=0,p=0,E=0,x=0,M=0,D=0,T=0,A=0;h.sort(X0);for(let y=0,S=h.length;y<S;y++){const L=h[y],U=L.color,F=L.intensity,k=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=U.r*F,d+=U.g*F,f+=U.b*F;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],F);A++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,X=e.get(L);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=W,m++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(U).multiplyScalar(F),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[_]=W;const $=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,$.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=$.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=q,M++}_++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(U).multiplyScalar(F),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=W,g++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const $=L.shadow,X=e.get(L);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,n.pointShadow[v]=X,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=L.shadow.matrix,x++}n.point[v]=W,v++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(F),W.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==m||C.pointLength!==v||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==E||C.numPointShadows!==x||C.numSpotShadows!==M||C.numSpotMaps!==D||C.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=m,C.pointLength=v,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=E,C.numPointShadows=x,C.numSpotShadows=M,C.numSpotMaps=D,C.numLightProbes=A,n.version=W0++)}function l(h,u){let d=0,f=0,m=0,v=0,_=0;const g=u.matrixWorldInverse;for(let p=0,E=h.length;p<E;p++){const x=h[p];if(x.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(x.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(x.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),r.identity(),o.copy(x.matrixWorld),o.premultiply(g),r.extractRotation(o),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:c,setupView:l,state:n}}function Hc(i){const t=new Y0(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function c(){t.setup(e)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:r}}function q0(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let c;return r===void 0?(c=new Hc(i),t.set(s,[c])):o>=r.length?(c=new Hc(i),r.push(c)):c=r[o],c}function n(){t=new WeakMap}return{get:e,dispose:n}}const Z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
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
}`;function $0(i,t,e){let n=new pa;const s=new lt,o=new lt,r=new de,c=new md({depthPacking:Nh}),l=new gd,h={},u=e.maxTextureSize,d={[Vn]:Ye,[Ye]:Vn,[Xe]:Xe},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Z0,fragmentShader:K0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new Ge;v.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new N(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let p=this.type;this.render=function(T,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Hn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==An&&this.type===An,k=p===An&&this.type!==An;for(let q=0,W=T.length;q<W;q++){const $=T[q],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ut=X.getFrameExtents();if(s.multiply(ut),o.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/ut.x),s.x=o.x*ut.x,X.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/ut.y),s.y=o.y*ut.y,X.mapSize.y=o.y)),X.map===null||F===!0||k===!0){const Et=this.type!==An?{minFilter:fn,magFilter:fn}:{};X.map!==null&&X.map.dispose(),X.map=new li(s.x,s.y,Et),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const gt=X.getViewportCount();for(let Et=0;Et<gt;Et++){const Ht=X.getViewport(Et);r.set(o.x*Ht.x,o.y*Ht.y,o.x*Ht.z,o.y*Ht.w),U.viewport(r),X.updateMatrices($,Et),n=X.getFrustum(),M(A,C,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===An&&E(X,C),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,L)};function E(T,A){const C=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,C,m,_,null)}function x(T,A,C,y){let S=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?l:c,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=S.uuid,F=A.uuid;let k=h[U];k===void 0&&(k={},h[U]=k);let q=k[F];q===void 0&&(q=S.clone(),k[F]=q,A.addEventListener("dispose",D)),S=q}if(S.visible=A.visible,S.wireframe=A.wireframe,y===An?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=C}return S}function M(T,A,C,y,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===An)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const F=t.update(T),k=T.material;if(Array.isArray(k)){const q=F.groups;for(let W=0,$=q.length;W<$;W++){const X=q[W],ut=k[X.materialIndex];if(ut&&ut.visible){const gt=x(T,ut,y,S);T.onBeforeShadow(i,T,A,C,F,gt,X),i.renderBufferDirect(C,null,F,gt,T,X),T.onAfterShadow(i,T,A,C,F,gt,X)}}}else if(k.visible){const q=x(T,k,y,S);T.onBeforeShadow(i,T,A,C,F,q,null),i.renderBufferDirect(C,null,F,q,T,null),T.onAfterShadow(i,T,A,C,F,q,null)}}const U=T.children;for(let F=0,k=U.length;F<k;F++)M(U[F],A,C,y,S)}function D(T){T.target.removeEventListener("dispose",D);for(const C in h){const y=h[C],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const j0={[fr]:pr,[mr]:vr,[gr]:xr,[Vi]:_r,[pr]:fr,[vr]:mr,[xr]:gr,[_r]:Vi};function J0(i,t){function e(){let O=!1;const vt=new de;let Z=null;const Q=new de(0,0,0,0);return{setMask:function(yt){Z!==yt&&!O&&(i.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){O=yt},setClear:function(yt,St,Yt,Se,Ie){Ie===!0&&(yt*=Se,St*=Se,Yt*=Se),vt.set(yt,St,Yt,Se),Q.equals(vt)===!1&&(i.clearColor(yt,St,Yt,Se),Q.copy(vt))},reset:function(){O=!1,Z=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,vt=!1,Z=null,Q=null,yt=null;return{setReversed:function(St){if(vt!==St){const Yt=t.get("EXT_clip_control");vt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const Se=yt;yt=null,this.setClear(Se)}vt=St},getReversed:function(){return vt},setTest:function(St){St?st(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(St){Z!==St&&!O&&(i.depthMask(St),Z=St)},setFunc:function(St){if(vt&&(St=j0[St]),Q!==St){switch(St){case fr:i.depthFunc(i.NEVER);break;case pr:i.depthFunc(i.ALWAYS);break;case mr:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case gr:i.depthFunc(i.EQUAL);break;case _r:i.depthFunc(i.GEQUAL);break;case vr:i.depthFunc(i.GREATER);break;case xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=St}},setLocked:function(St){O=St},setClear:function(St){yt!==St&&(vt&&(St=1-St),i.clearDepth(St),yt=St)},reset:function(){O=!1,Z=null,Q=null,yt=null,vt=!1}}}function s(){let O=!1,vt=null,Z=null,Q=null,yt=null,St=null,Yt=null,Se=null,Ie=null;return{setTest:function(le){O||(le?st(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(le){vt!==le&&!O&&(i.stencilMask(le),vt=le)},setFunc:function(le,on,Sn){(Z!==le||Q!==on||yt!==Sn)&&(i.stencilFunc(le,on,Sn),Z=le,Q=on,yt=Sn)},setOp:function(le,on,Sn){(St!==le||Yt!==on||Se!==Sn)&&(i.stencilOp(le,on,Sn),St=le,Yt=on,Se=Sn)},setLocked:function(le){O=le},setClear:function(le){Ie!==le&&(i.clearStencil(le),Ie=le)},reset:function(){O=!1,vt=null,Z=null,Q=null,yt=null,St=null,Yt=null,Se=null,Ie=null}}}const o=new e,r=new n,c=new s,l=new WeakMap,h=new WeakMap;let u={},d={},f=new WeakMap,m=[],v=null,_=!1,g=null,p=null,E=null,x=null,M=null,D=null,T=null,A=new Jt(0,0,0),C=0,y=!1,S=null,L=null,U=null,F=null,k=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=$>=2);let ut=null,gt={};const Et=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),te=new de().fromArray(Et),j=new de().fromArray(Ht);function at(O,vt,Z,Q){const yt=new Uint8Array(4),St=i.createTexture();i.bindTexture(O,St),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<Z;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(vt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return St}const _t={};_t[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),c.setClear(0),st(i.DEPTH_TEST),r.setFunc(Vi),ot(!1),bt(Da),st(i.CULL_FACE),P(Hn);function st(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Pt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function jt(O,vt){return d[O]!==vt?(i.bindFramebuffer(O,vt),d[O]=vt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=vt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Lt(O,vt){let Z=m,Q=!1;if(O){Z=f.get(vt),Z===void 0&&(Z=[],f.set(vt,Z));const yt=O.textures;if(Z.length!==yt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Yt=yt.length;St<Yt;St++)Z[St]=i.COLOR_ATTACHMENT0+St;Z.length=yt.length,Q=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Z)}function ie(O){return v!==O?(i.useProgram(O),v=O,!0):!1}const it={[ni]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};it[hh]=i.MIN,it[uh]=i.MAX;const nt={[dh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[ur]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[vh]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[dr]:i.ONE_MINUS_SRC_ALPHA,[xh]:i.ONE_MINUS_DST_COLOR,[_h]:i.ONE_MINUS_DST_ALPHA,[Sh]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[wh]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function P(O,vt,Z,Q,yt,St,Yt,Se,Ie,le){if(O===Hn){_===!0&&(Pt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),O!==ah){if(O!==g||le!==y){if((p!==ni||M!==ni)&&(i.blendEquation(i.FUNC_ADD),p=ni,M=ni),le)switch(O){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.ONE,i.ONE);break;case Ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ua:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ua:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,x=null,D=null,T=null,A.set(0,0,0),C=0,g=O,y=le}return}yt=yt||vt,St=St||Z,Yt=Yt||Q,(vt!==p||yt!==M)&&(i.blendEquationSeparate(it[vt],it[yt]),p=vt,M=yt),(Z!==E||Q!==x||St!==D||Yt!==T)&&(i.blendFuncSeparate(nt[Z],nt[Q],nt[St],nt[Yt]),E=Z,x=Q,D=St,T=Yt),(Se.equals(A)===!1||Ie!==C)&&(i.blendColor(Se.r,Se.g,Se.b,Ie),A.copy(Se),C=Ie),g=O,y=!1}function Ut(O,vt){O.side===Xe?Pt(i.CULL_FACE):st(i.CULL_FACE);let Z=O.side===Ye;vt&&(Z=!Z),ot(Z),O.blending===zi&&O.transparent===!1?P(Hn):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const Q=O.stencilWrite;c.setTest(Q),Q&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function bt(O){O!==oh?(st(i.CULL_FACE),O!==L&&(O===Da?i.cullFace(i.BACK):O===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),L=O}function dt(O){O!==U&&(W&&i.lineWidth(O),U=O)}function zt(O,vt,Z){O?(st(i.POLYGON_OFFSET_FILL),(F!==vt||k!==Z)&&(i.polygonOffset(vt,Z),F=vt,k=Z)):Pt(i.POLYGON_OFFSET_FILL)}function Mt(O){O?st(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function R(O){O===void 0&&(O=i.TEXTURE0+q-1),ut!==O&&(i.activeTexture(O),ut=O)}function w(O,vt,Z){Z===void 0&&(ut===null?Z=i.TEXTURE0+q-1:Z=ut);let Q=gt[Z];Q===void 0&&(Q={type:void 0,texture:void 0},gt[Z]=Q),(Q.type!==O||Q.texture!==vt)&&(ut!==Z&&(i.activeTexture(Z),ut=Z),i.bindTexture(O,vt||_t[O]),Q.type=O,Q.texture=vt)}function H(){const O=gt[ut];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(O){te.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function Rt(O){j.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function ee(O,vt){let Z=h.get(vt);Z===void 0&&(Z=new WeakMap,h.set(vt,Z));let Q=Z.get(O);Q===void 0&&(Q=i.getUniformBlockIndex(vt,O.name),Z.set(O,Q))}function Kt(O,vt){const Q=h.get(vt).get(O);l.get(vt)!==Q&&(i.uniformBlockBinding(vt,Q,O.__bindingPointIndex),l.set(vt,Q))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,gt={},d={},f=new WeakMap,m=[],v=null,_=!1,g=null,p=null,E=null,x=null,M=null,D=null,T=null,A=new Jt(0,0,0),C=0,y=!1,S=null,L=null,U=null,F=null,k=null,te.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),c.reset()}return{buffers:{color:o,depth:r,stencil:c},enable:st,disable:Pt,bindFramebuffer:jt,drawBuffers:Lt,useProgram:ie,setBlending:P,setMaterial:Ut,setFlipSided:ot,setCullFace:bt,setLineWidth:dt,setPolygonOffset:zt,setScissorTest:Mt,activeTexture:R,bindTexture:w,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:et,texImage2D:At,texImage3D:Gt,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:Qt,texStorage3D:ct,texSubImage2D:J,texSubImage3D:It,compressedTexSubImage2D:mt,compressedTexSubImage3D:wt,scissor:Vt,viewport:Rt,reset:pe}}function Q0(i,t,e,n,s,o,r){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,w){return m?new OffscreenCanvas(R,w):co("canvas")}function _(R,w,H){let K=1;const et=Mt(R);if((et.width>H||et.height>H)&&(K=H/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(K*et.width),It=Math.floor(K*et.height);d===void 0&&(d=v(J,It));const mt=w?v(J,It):d;return mt.width=J,mt.height=It,mt.getContext("2d").drawImage(R,0,0,J,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+It+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,w,H,K,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=w;if(w===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),w===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),w===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){const It=et?ro:re.getTransfer(K);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=It===he?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(R,w){let H;return R?w===null||w===ci||w===Yi?H=i.DEPTH24_STENCIL8:w===Rn?H=i.DEPTH32F_STENCIL8:w===ds&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ci||w===Yi?H=i.DEPTH_COMPONENT24:w===Rn?H=i.DEPTH_COMPONENT32F:w===ds&&(H=i.DEPTH_COMPONENT16),H}function D(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==fn&&R.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){const w=R.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&u.delete(w)}function A(R){const w=R.target;w.removeEventListener("dispose",A),S(w)}function C(R){const w=n.get(R);if(w.__webglInit===void 0)return;const H=R.source,K=f.get(H);if(K){const et=K[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(R),Object.keys(K).length===0&&f.delete(H)}n.remove(R)}function y(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const H=R.source,K=f.get(H);delete K[w.__cacheKey],r.memory.textures--}function S(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let et=0;et<w.__webglFramebuffer[K].length;et++)i.deleteFramebuffer(w.__webglFramebuffer[K][et]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=R.textures;for(let K=0,et=H.length;K<et;K++){const J=n.get(H[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(H[K])}n.remove(R)}let L=0;function U(){L=0}function F(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function k(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function q(R,w){const H=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,R,w);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function W(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){j(H,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function $(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){j(H,R,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function X(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){at(H,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}const ut={[ai]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},gt={[fn]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},Et={[Oh]:i.NEVER,[Vh]:i.ALWAYS,[Bh]:i.LESS,[_l]:i.LEQUAL,[zh]:i.EQUAL,[Gh]:i.GEQUAL,[kh]:i.GREATER,[Hh]:i.NOTEQUAL};function Ht(R,w){if(w.type===Rn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===To||w.magFilter===ws||w.magFilter===oi||w.minFilter===_n||w.minFilter===To||w.minFilter===ws||w.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ut[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ut[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ut[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,gt[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==ws&&w.minFilter!==oi||w.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function te(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));const K=w.source;let et=f.get(K);et===void 0&&(et={},f.set(K,et));const J=k(w);if(J!==R.__cacheKey){et[J]===void 0&&(et[J]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),et[J].usedTimes++;const It=et[R.__cacheKey];It!==void 0&&(et[R.__cacheKey].usedTimes--,It.usedTimes===0&&y(w)),R.__cacheKey=J,R.__webglTexture=et[J].texture}return H}function j(R,w,H){let K=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=i.TEXTURE_3D);const et=te(R,w),J=w.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+H);const It=n.get(J);if(J.version!==It.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const mt=re.getPrimaries(re.workingColorSpace),wt=w.colorSpace===kn?null:re.getPrimaries(w.colorSpace),Qt=w.colorSpace===kn||mt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ct=_(w.image,!1,s.maxTextureSize);ct=zt(w,ct);const At=o.convert(w.format,w.colorSpace),Gt=o.convert(w.type);let Vt=x(w.internalFormat,At,Gt,w.colorSpace,w.isVideoTexture);Ht(K,w);let Rt;const ee=w.mipmaps,Kt=w.isVideoTexture!==!0,pe=It.__version===void 0||et===!0,O=J.dataReady,vt=D(w,ct);if(w.isDepthTexture)Vt=M(w.format===qi,w.type),pe&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Vt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Vt,ct.width,ct.height,0,At,Gt,null));else if(w.isDataTexture)if(ee.length>0){Kt&&pe&&e.texStorage2D(i.TEXTURE_2D,vt,Vt,ee[0].width,ee[0].height);for(let Z=0,Q=ee.length;Z<Q;Z++)Rt=ee[Z],Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,At,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Rt.width,Rt.height,0,At,Gt,Rt.data);w.generateMipmaps=!1}else Kt?(pe&&e.texStorage2D(i.TEXTURE_2D,vt,Vt,ct.width,ct.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,At,Gt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,ct.width,ct.height,0,At,Gt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Vt,ee[0].width,ee[0].height,ct.depth);for(let Z=0,Q=ee.length;Z<Q;Z++)if(Rt=ee[Z],w.format!==un)if(At!==null)if(Kt){if(O)if(w.layerUpdates.size>0){const yt=_c(Rt.width,Rt.height,w.format,w.type);for(const St of w.layerUpdates){const Yt=Rt.data.subarray(St*yt/Rt.data.BYTES_PER_ELEMENT,(St+1)*yt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,St,Rt.width,Rt.height,1,At,Yt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,ct.depth,At,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Rt.width,Rt.height,ct.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,ct.depth,At,Gt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Rt.width,Rt.height,ct.depth,0,At,Gt,Rt.data)}else{Kt&&pe&&e.texStorage2D(i.TEXTURE_2D,vt,Vt,ee[0].width,ee[0].height);for(let Z=0,Q=ee.length;Z<Q;Z++)Rt=ee[Z],w.format!==un?At!==null?Kt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Vt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,At,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Rt.width,Rt.height,0,At,Gt,Rt.data)}else if(w.isDataArrayTexture)if(Kt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Vt,ct.width,ct.height,ct.depth),O)if(w.layerUpdates.size>0){const Z=_c(ct.width,ct.height,w.format,w.type);for(const Q of w.layerUpdates){const yt=ct.data.subarray(Q*Z/ct.data.BYTES_PER_ELEMENT,(Q+1)*Z/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ct.width,ct.height,1,At,Gt,yt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Gt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,ct.width,ct.height,ct.depth,0,At,Gt,ct.data);else if(w.isData3DTexture)Kt?(pe&&e.texStorage3D(i.TEXTURE_3D,vt,Vt,ct.width,ct.height,ct.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Gt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,ct.width,ct.height,ct.depth,0,At,Gt,ct.data);else if(w.isFramebufferTexture){if(pe)if(Kt)e.texStorage2D(i.TEXTURE_2D,vt,Vt,ct.width,ct.height);else{let Z=ct.width,Q=ct.height;for(let yt=0;yt<vt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Vt,Z,Q,0,At,Gt,null),Z>>=1,Q>>=1}}else if(ee.length>0){if(Kt&&pe){const Z=Mt(ee[0]);e.texStorage2D(i.TEXTURE_2D,vt,Vt,Z.width,Z.height)}for(let Z=0,Q=ee.length;Z<Q;Z++)Rt=ee[Z],Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,At,Gt,Rt):e.texImage2D(i.TEXTURE_2D,Z,Vt,At,Gt,Rt);w.generateMipmaps=!1}else if(Kt){if(pe){const Z=Mt(ct);e.texStorage2D(i.TEXTURE_2D,vt,Vt,Z.width,Z.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Gt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Vt,At,Gt,ct);g(w)&&p(K),It.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function at(R,w,H){if(w.image.length!==6)return;const K=te(R,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const J=n.get(et);if(et.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+H);const It=re.getPrimaries(re.workingColorSpace),mt=w.colorSpace===kn?null:re.getPrimaries(w.colorSpace),wt=w.colorSpace===kn||It===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,At=[];for(let Q=0;Q<6;Q++)!Qt&&!ct?At[Q]=_(w.image[Q],!0,s.maxCubemapSize):At[Q]=ct?w.image[Q].image:w.image[Q],At[Q]=zt(w,At[Q]);const Gt=At[0],Vt=o.convert(w.format,w.colorSpace),Rt=o.convert(w.type),ee=x(w.internalFormat,Vt,Rt,w.colorSpace),Kt=w.isVideoTexture!==!0,pe=J.__version===void 0||K===!0,O=et.dataReady;let vt=D(w,Gt);Ht(i.TEXTURE_CUBE_MAP,w);let Z;if(Qt){Kt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ee,Gt.width,Gt.height);for(let Q=0;Q<6;Q++){Z=At[Q].mipmaps;for(let yt=0;yt<Z.length;yt++){const St=Z[yt];w.format!==un?Vt!==null?Kt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,St.width,St.height,Vt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,ee,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,St.width,St.height,Vt,Rt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,ee,St.width,St.height,0,Vt,Rt,St.data)}}}else{if(Z=w.mipmaps,Kt&&pe){Z.length>0&&vt++;const Q=Mt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ct){Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At[Q].width,At[Q].height,Vt,Rt,At[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,At[Q].width,At[Q].height,0,Vt,Rt,At[Q].data);for(let yt=0;yt<Z.length;yt++){const Yt=Z[yt].image[Q].image;Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,Yt.width,Yt.height,Vt,Rt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,ee,Yt.width,Yt.height,0,Vt,Rt,Yt.data)}}else{Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Vt,Rt,At[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Vt,Rt,At[Q]);for(let yt=0;yt<Z.length;yt++){const St=Z[yt];Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,Vt,Rt,St.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,ee,Vt,Rt,St.image[Q])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function _t(R,w,H,K,et,J){const It=o.convert(H.format,H.colorSpace),mt=o.convert(H.type),wt=x(H.internalFormat,It,mt,H.colorSpace),Qt=n.get(w),ct=n.get(H);if(ct.__renderTarget=w,!Qt.__hasExternalTextures){const At=Math.max(1,w.width>>J),Gt=Math.max(1,w.height>>J);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,J,wt,At,Gt,w.depth,0,It,mt,null):e.texImage2D(et,J,wt,At,Gt,0,It,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),bt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,et,ct.__webglTexture,0,ot(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,et,ct.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const K=w.depthTexture,et=K&&K.isDepthTexture?K.type:null,J=M(w.stencilBuffer,et),It=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=ot(w);bt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,J,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,R)}else{const K=w.textures;for(let et=0;et<K.length;et++){const J=K[et],It=o.convert(J.format,J.colorSpace),mt=o.convert(J.type),wt=x(J.internalFormat,It,mt,J.colorSpace),Qt=ot(w);H&&bt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,wt,w.width,w.height):bt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,wt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);const et=K.__webglTexture,J=ot(w);if(w.depthTexture.format===ki)bt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(w.depthTexture.format===qi)bt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function jt(R){const w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=K}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Pt(w.__webglFramebuffer,R)}else if(H){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=i.createRenderbuffer(),st(w.__webglDepthbuffer[K],R,!1);else{const et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,w,H){const K=n.get(R);w!==void 0&&_t(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&jt(R)}function ie(R){const w=R.texture,H=n.get(R),K=n.get(w);R.addEventListener("dispose",A);const et=R.textures,J=R.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=w.version,r.memory.textures++),J){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let wt=0;wt<w.mipmaps.length;wt++)H.__webglFramebuffer[mt][wt]=i.createFramebuffer()}else H.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)H.__webglFramebuffer[mt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(It)for(let mt=0,wt=et.length;mt<wt;mt++){const Qt=n.get(et[mt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&bt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<et.length;mt++){const wt=et[mt];H.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);const Qt=o.convert(wt.format,wt.colorSpace),ct=o.convert(wt.type),At=x(wt.internalFormat,Qt,ct,wt.colorSpace,R.isXRRenderTarget===!0),Gt=ot(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,At,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),st(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)_t(H.__webglFramebuffer[mt][wt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,wt);else _t(H.__webglFramebuffer[mt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let mt=0,wt=et.length;mt<wt;mt++){const Qt=et[mt],ct=n.get(Qt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Ht(i.TEXTURE_2D,Qt),_t(H.__webglFramebuffer,R,Qt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),g(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),Ht(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)_t(H.__webglFramebuffer[wt],R,w,i.COLOR_ATTACHMENT0,mt,wt);else _t(H.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,mt,0);g(w)&&p(mt),e.unbindTexture()}R.depthBuffer&&jt(R)}function it(R){const w=R.textures;for(let H=0,K=w.length;H<K;H++){const et=w[H];if(g(et)){const J=E(R),It=n.get(et).__webglTexture;e.bindTexture(J,It),p(J),e.unbindTexture()}}}const nt=[],P=[];function Ut(R){if(R.samples>0){if(bt(R)===!1){const w=R.textures,H=R.width,K=R.height;let et=i.COLOR_BUFFER_BIT;const J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(R),mt=w.length>1;if(mt)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[wt]);const Qt=n.get(w[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,et,i.NEAREST),l===!0&&(nt.length=0,P.length=0,nt.push(i.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(nt.push(J),P.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,It.__webglColorRenderbuffer[wt]);const Qt=n.get(w[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ot(R){return Math.min(s.maxSamples,R.samples)}function bt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(R){const w=r.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function zt(R,w){const H=R.colorSpace,K=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Zi&&H!==kn&&(re.getTransfer(H)===he?(K!==un||et!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=Lt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=bt}function tg(i,t){function e(n,s=kn){let o;const r=re.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return i.BYTE;if(n===al)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===sa)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===xs)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===hl)return i.RGB;if(n===un)return i.RGBA;if(n===ul)return i.LUMINANCE;if(n===dl)return i.LUMINANCE_ALPHA;if(n===ki)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===pl)return i.RG;if(n===ca)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===to)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===to)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wr||n===Er||n===br||n===Tr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===wr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Er)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===br)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ar||n===Rr||n===Cr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ar||n===Rr)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Cr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pr||n===Dr||n===Lr||n===Ir||n===Ur||n===Nr||n===Fr||n===Or||n===Br||n===zr||n===kr||n===Hr||n===Gr||n===Vr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Pr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ir)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ur)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Or)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Br)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===Wr||n===Xr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===so)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===Yr||n===qr||n===Zr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===so)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Yr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Wn({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends fi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,c="local-floor",l=1,h=null,u=null,d=null,f=null,m=null,v=null;const _=new ig,g=e.getContextAttributes();let p=null,E=null;const x=[],M=[],D=new lt;let T=null;const A=new je;A.viewport=new de;const C=new je;C.viewport=new de;const y=[A,C],S=new Sd;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let at=x[j];return at===void 0&&(at=new Yo,x[j]=at),at.getTargetRaySpace()},this.getControllerGrip=function(j){let at=x[j];return at===void 0&&(at=new Yo,x[j]=at),at.getGripSpace()},this.getHand=function(j){let at=x[j];return at===void 0&&(at=new Yo,x[j]=at),at.getHandSpace()};function F(j){const at=M.indexOf(j.inputSource);if(at===-1)return;const _t=x[at];_t!==void 0&&(_t.update(j.inputSource,j.frame,h||r),_t.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let j=0;j<x.length;j++){const at=M[j];at!==null&&(M[j]=null,x[j].disconnect(at))}L=null,U=null,_.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,E=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){c=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,st=null,Pt=null;g.depth&&(Pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=g.stencil?qi:ki,st=g.stencil?Yi:ci);const jt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new li(f.textureWidth,f.textureHeight,{format:un,type:Dn,depthTexture:new Al(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new li(m.framebufferWidth,m.framebufferHeight,{format:un,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(c),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(j){for(let at=0;at<j.removed.length;at++){const _t=j.removed[at],st=M.indexOf(_t);st>=0&&(M[st]=null,x[st].disconnect(_t))}for(let at=0;at<j.added.length;at++){const _t=j.added[at];let st=M.indexOf(_t);if(st===-1){for(let jt=0;jt<x.length;jt++)if(jt>=M.length){M.push(_t),st=jt;break}else if(M[jt]===null){M[jt]=_t,st=jt;break}if(st===-1)break}const Pt=x[st];Pt&&Pt.connect(_t)}}const W=new I,$=new I;function X(j,at,_t){W.setFromMatrixPosition(at.matrixWorld),$.setFromMatrixPosition(_t.matrixWorld);const st=W.distanceTo($),Pt=at.projectionMatrix.elements,jt=_t.projectionMatrix.elements,Lt=Pt[14]/(Pt[10]-1),ie=Pt[14]/(Pt[10]+1),it=(Pt[9]+1)/Pt[5],nt=(Pt[9]-1)/Pt[5],P=(Pt[8]-1)/Pt[0],Ut=(jt[8]+1)/jt[0],ot=Lt*P,bt=Lt*Ut,dt=st/(-P+Ut),zt=dt*-P;if(at.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(zt),j.translateZ(dt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pt[10]===-1)j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Mt=Lt+dt,R=ie+dt,w=ot-zt,H=bt+(st-zt),K=it*ie/R*Mt,et=nt*ie/R*Mt;j.projectionMatrix.makePerspective(w,H,K,et,Mt,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ut(j,at){at===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(at.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let at=j.near,_t=j.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),S.near=C.near=A.near=at,S.far=C.far=A.far=_t,(L!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,U=S.far),A.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const st=j.parent,Pt=S.cameras;ut(S,st);for(let jt=0;jt<Pt.length;jt++)ut(Pt[jt],st);Pt.length===2?X(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),gt(j,S,st)};function gt(j,at,_t){_t===null?j.matrix.copy(at.matrixWorld):(j.matrix.copy(_t.matrixWorld),j.matrix.invert(),j.matrix.multiply(at.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Et=null;function Ht(j,at){if(u=at.getViewerPose(h||r),v=at,u!==null){const _t=u.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let st=!1;_t.length!==S.cameras.length&&(S.cameras.length=0,st=!0);for(let Lt=0;Lt<_t.length;Lt++){const ie=_t[Lt];let it=null;if(m!==null)it=m.getViewport(ie);else{const P=d.getViewSubImage(f,ie);it=P.viewport,Lt===0&&(t.setRenderTargetTextures(E,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(E))}let nt=y[Lt];nt===void 0&&(nt=new je,nt.layers.enable(Lt),nt.viewport=new de,y[Lt]=nt),nt.matrix.fromArray(ie.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ie.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(it.x,it.y,it.width,it.height),Lt===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),st===!0&&S.cameras.push(nt)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Lt=d.getDepthInformation(_t[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let _t=0;_t<x.length;_t++){const st=M[_t],Pt=x[_t];st!==null&&Pt!==void 0&&Pt.update(st,at,h||r)}Et&&Et(j,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),v=null}const te=new Bl;te.setAnimationLoop(Ht),this.setAnimationLoop=function(j){Et=j},this.dispose=function(){}}}const Qn=new pn,og=new me;function rg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),d(g,p)):p.isMeshPhongMaterial?(o(g,p),u(g,p)):p.isMeshStandardMaterial?(o(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,M)):p.isMeshMatcapMaterial?(o(g,p),v(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),_(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&c(g,p)):p.isPointsMaterial?l(g,p,E,x):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=t.get(p),x=E.envMap,M=E.envMapRotation;x&&(g.envMap.value=x,Qn.copy(M),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),g.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(Qn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function c(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,t,e,n){let s={},o={},r=[];const c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){const M=x.program;n.uniformBlockBinding(E,M)}function h(E,x){let M=s[E.id];M===void 0&&(v(E),M=u(E),s[E.id]=M,E.addEventListener("dispose",g));const D=x.program;n.updateUBOMapping(E,D);const T=t.render.frame;o[E.id]!==T&&(f(E),o[E.id]=T)}function u(E){const x=d();E.__bindingPointIndex=x;const M=i.createBuffer(),D=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function d(){for(let E=0;E<c;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const x=s[E.id],M=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,A=M.length;T<A;T++){const C=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,S=C.length;y<S;y++){const L=C[y];if(m(L,T,y,D)===!0){const U=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let q=0;q<F.length;q++){const W=F[q],$=_(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,U+k,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,x,M,D){const T=E.value,A=x+"_"+M;if(D[A]===void 0)return typeof T=="number"||typeof T=="boolean"?D[A]=T:D[A]=T.clone(),!0;{const C=D[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return D[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function v(E){const x=E.uniforms;let M=0;const D=16;for(let A=0,C=x.length;A<C;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,L=y.length;S<L;S++){const U=y[S],F=Array.isArray(U.value)?U.value:[U.value];for(let k=0,q=F.length;k<q;k++){const W=F[k],$=_(W),X=M%D,ut=X%$.boundary,gt=X+ut;M+=ut,gt!==0&&D-gt<$.storage&&(M+=D-gt),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=$.storage}}}const T=M%D;return T>0&&(M+=D-T),E.__size=M,E.__cache={},this}function _(E){const x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function g(E){const x=E.target;x.removeEventListener("dispose",g);const M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function p(){for(const E in s)i.deleteBuffer(s[E]);r=[],s={},o={}}return{bind:l,update:h,dispose:p}}class cg{constructor(t={}){const{canvas:e=ru(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const v=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const E=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=Gn,this.toneMappingExposure=1;const M=this;let D=!1,T=0,A=0,C=null,y=-1,S=null;const L=new de,U=new de;let F=null;const k=new Jt(0);let q=0,W=e.width,$=e.height,X=1,ut=null,gt=null;const Et=new de(0,0,W,$),Ht=new de(0,0,W,$);let te=!1;const j=new pa;let at=!1,_t=!1;this.transmissionResolutionScale=1;const st=new me,Pt=new me,jt=new I,Lt=new de,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function nt(){return C===null?X:1}let P=n;function Ut(b,B){return e.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ia}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",St,!1),P===null){const B="webgl2";if(P=Ut(B,b),P===null)throw Ut(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ot,bt,dt,zt,Mt,R,w,H,K,et,J,It,mt,wt,Qt,ct,At,Gt,Vt,Rt,ee,Kt,pe,O;function vt(){ot=new vm(P),ot.init(),Kt=new tg(P,ot),bt=new um(P,ot,t,Kt),dt=new J0(P,ot),bt.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),zt=new Sm(P),Mt=new z0,R=new Q0(P,ot,dt,Mt,bt,Kt,zt),w=new fm(M),H=new _m(M),K=new Td(P),pe=new lm(P,K),et=new xm(P,K,zt,pe),J=new wm(P,et,K,zt),Vt=new ym(P,bt,R),ct=new dm(Mt),It=new B0(M,w,H,ot,bt,pe,ct),mt=new rg(M,Mt),wt=new H0,Qt=new q0(ot),Gt=new cm(M,w,H,dt,J,m,l),At=new $0(M,J,bt),O=new ag(P,zt,bt,dt),Rt=new hm(P,ot,zt),ee=new Mm(P,ot,zt),zt.programs=It.programs,M.capabilities=bt,M.extensions=ot,M.properties=Mt,M.renderLists=wt,M.shadowMap=At,M.state=dt,M.info=zt}vt();const Z=new sg(M,P);this.xr=Z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(W,$,!1))},this.getSize=function(b){return b.set(W,$)},this.setSize=function(b,B,V=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,$=B,e.width=Math.floor(b*X),e.height=Math.floor(B*X),V===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(W*X,$*X).floor()},this.setDrawingBufferSize=function(b,B,V){W=b,$=B,X=V,e.width=Math.floor(b*V),e.height=Math.floor(B*V),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Et)},this.setViewport=function(b,B,V,Y){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,B,V,Y),dt.viewport(L.copy(Et).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,B,V,Y){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,B,V,Y),dt.scissor(U.copy(Ht).multiplyScalar(X).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(b){dt.setScissorTest(te=b)},this.setOpaqueSort=function(b){ut=b},this.setTransparentSort=function(b){gt=b},this.getClearColor=function(b){return b.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,V=!0){let Y=0;if(b){let z=!1;if(C!==null){const rt=C.texture.format;z=rt===la||rt===ca||rt===aa}if(z){const rt=C.texture.type,xt=rt===Dn||rt===ci||rt===ds||rt===Yi||rt===oa||rt===ra,Tt=Gt.getClearColor(),Ct=Gt.getClearAlpha(),Wt=Tt.r,Xt=Tt.g,Ft=Tt.b;xt?(v[0]=Wt,v[1]=Xt,v[2]=Ft,v[3]=Ct,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=Wt,_[1]=Xt,_[2]=Ft,_[3]=Ct,P.clearBufferiv(P.COLOR,0,_))}else Y|=P.COLOR_BUFFER_BIT}B&&(Y|=P.DEPTH_BUFFER_BIT),V&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt.dispose(),wt.dispose(),Qt.dispose(),Mt.dispose(),w.dispose(),H.dispose(),J.dispose(),pe.dispose(),O.dispose(),It.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ea),Z.removeEventListener("sessionend",ba),Yn.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=zt.autoReset,B=At.enabled,V=At.autoUpdate,Y=At.needsUpdate,z=At.type;vt(),zt.autoReset=b,At.enabled=B,At.autoUpdate=V,At.needsUpdate=Y,At.type=z}function St(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Yt(b){const B=b.target;B.removeEventListener("dispose",Yt),Se(B)}function Se(b){Ie(b),Mt.remove(b)}function Ie(b){const B=Mt.get(b).programs;B!==void 0&&(B.forEach(function(V){It.releaseProgram(V)}),b.isShaderMaterial&&It.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,V,Y,z,rt){B===null&&(B=ie);const xt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=Ql(b,B,V,Y,z);dt.setMaterial(Y,xt);let Ct=V.index,Wt=1;if(Y.wireframe===!0){if(Ct=et.getWireframeAttribute(V),Ct===void 0)return;Wt=2}const Xt=V.drawRange,Ft=V.attributes.position;let se=Xt.start*Wt,ae=(Xt.start+Xt.count)*Wt;rt!==null&&(se=Math.max(se,rt.start*Wt),ae=Math.min(ae,(rt.start+rt.count)*Wt)),Ct!==null?(se=Math.max(se,0),ae=Math.min(ae,Ct.count)):Ft!=null&&(se=Math.max(se,0),ae=Math.min(ae,Ft.count));const we=ae-se;if(we<0||we===1/0)return;pe.setup(z,Y,Tt,V,Ct);let ye,oe=Rt;if(Ct!==null&&(ye=K.get(Ct),oe=ee,oe.setIndex(ye)),z.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*nt()),oe.setMode(P.LINES)):oe.setMode(P.TRIANGLES);else if(z.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),dt.setLineWidth(Ot*nt()),z.isLineSegments?oe.setMode(P.LINES):z.isLineLoop?oe.setMode(P.LINE_LOOP):oe.setMode(P.LINE_STRIP)}else z.isPoints?oe.setMode(P.POINTS):z.isSprite&&oe.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ti("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,De=z._multiDrawCounts,ce=z._multiDrawCount,rn=Ct?K.get(Ct).bytesPerElement:1,vi=Mt.get(Y).currentProgram.getUniforms();for(let qe=0;qe<ce;qe++)vi.setValue(P,"_gl_DrawID",qe),oe.render(Ot[qe]/rn,De[qe])}else if(z.isInstancedMesh)oe.renderInstances(se,we,z.count);else if(V.isInstancedBufferGeometry){const Ot=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,De=Math.min(V.instanceCount,Ot);oe.renderInstances(se,we,De)}else oe.render(se,we)};function le(b,B,V){b.transparent===!0&&b.side===Xe&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,ys(b,B,V),b.side=Vn,b.needsUpdate=!0,ys(b,B,V),b.side=Xe):ys(b,B,V)}this.compile=function(b,B,V=null){V===null&&(V=b),p=Qt.get(V),p.init(B),x.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==V&&b.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const Y=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let xt=0;xt<rt.length;xt++){const Tt=rt[xt];le(Tt,V,z),Y.add(Tt)}else le(rt,V,z),Y.add(rt)}),p=x.pop(),Y},this.compileAsync=function(b,B,V=null){const Y=this.compile(b,B,V);return new Promise(z=>{function rt(){if(Y.forEach(function(xt){Mt.get(xt).currentProgram.isReady()&&Y.delete(xt)}),Y.size===0){z(b);return}setTimeout(rt,10)}ot.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let on=null;function Sn(b){on&&on(b)}function Ea(){Yn.stop()}function ba(){Yn.start()}const Yn=new Bl;Yn.setAnimationLoop(Sn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(b){on=b,Z.setAnimationLoop(b),b===null?Yn.stop():Yn.start()},Z.addEventListener("sessionstart",Ea),Z.addEventListener("sessionend",ba),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,B,C),p=Qt.get(b,x.length),p.init(B),x.push(p),Pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(Pt),_t=this.localClippingEnabled,at=ct.init(this.clippingPlanes,_t),g=wt.get(b,E.length),g.init(),E.push(g),Z.enabled===!0&&Z.isPresenting===!0){const rt=M.xr.getDepthSensingMesh();rt!==null&&Eo(rt,B,-1/0,M.sortObjects)}Eo(b,B,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ut,gt),it=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,it&&Gt.addToRenderList(g,b),this.info.render.frame++,at===!0&&ct.beginShadows();const V=p.state.shadowsArray;At.render(V,b,B),at===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,z=g.transmissive;if(p.setupLights(),B.isArrayCamera){const rt=B.cameras;if(z.length>0)for(let xt=0,Tt=rt.length;xt<Tt;xt++){const Ct=rt[xt];Aa(Y,z,b,Ct)}it&&Gt.render(b);for(let xt=0,Tt=rt.length;xt<Tt;xt++){const Ct=rt[xt];Ta(g,b,Ct,Ct.viewport)}}else z.length>0&&Aa(Y,z,b,B),it&&Gt.render(b),Ta(g,b,B);C!==null&&A===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(M,b,B),pe.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],at===!0&&ct.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Eo(b,B,V,Y){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){Y&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pt);const xt=J.update(b),Tt=b.material;Tt.visible&&g.push(b,xt,Tt,V,Lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){const xt=J.update(b),Tt=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Lt.copy(xt.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(Pt)),Array.isArray(Tt)){const Ct=xt.groups;for(let Wt=0,Xt=Ct.length;Wt<Xt;Wt++){const Ft=Ct[Wt],se=Tt[Ft.materialIndex];se&&se.visible&&g.push(b,xt,se,V,Lt.z,Ft)}}else Tt.visible&&g.push(b,xt,Tt,V,Lt.z,null)}}const rt=b.children;for(let xt=0,Tt=rt.length;xt<Tt;xt++)Eo(rt[xt],B,V,Y)}function Ta(b,B,V,Y){const z=b.opaque,rt=b.transmissive,xt=b.transparent;p.setupLightsView(V),at===!0&&ct.setGlobalState(M.clippingPlanes,V),Y&&dt.viewport(L.copy(Y)),z.length>0&&Ss(z,B,V),rt.length>0&&Ss(rt,B,V),xt.length>0&&Ss(xt,B,V),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Aa(b,B,V,Y){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new li(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?xs:Dn,minFilter:oi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const rt=p.state.transmissionRenderTarget[Y.id],xt=Y.viewport||L;rt.setSize(xt.z*M.transmissionResolutionScale,xt.w*M.transmissionResolutionScale);const Tt=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(k),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),it&&Gt.render(V);const Ct=M.toneMapping;M.toneMapping=Gn;const Wt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),at===!0&&ct.setGlobalState(M.clippingPlanes,Y),Ss(b,V,Y),R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ft=0,se=B.length;Ft<se;Ft++){const ae=B[Ft],we=ae.object,ye=ae.geometry,oe=ae.material,Ot=ae.group;if(oe.side===Xe&&we.layers.test(Y.layers)){const De=oe.side;oe.side=Ye,oe.needsUpdate=!0,Ra(we,V,Y,ye,oe,Ot),oe.side=De,oe.needsUpdate=!0,Xt=!0}}Xt===!0&&(R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt))}M.setRenderTarget(Tt),M.setClearColor(k,q),Wt!==void 0&&(Y.viewport=Wt),M.toneMapping=Ct}function Ss(b,B,V){const Y=B.isScene===!0?B.overrideMaterial:null;for(let z=0,rt=b.length;z<rt;z++){const xt=b[z],Tt=xt.object,Ct=xt.geometry,Wt=Y===null?xt.material:Y,Xt=xt.group;Tt.layers.test(V.layers)&&Ra(Tt,B,V,Ct,Wt,Xt)}}function Ra(b,B,V,Y,z,rt){b.onBeforeRender(M,B,V,Y,z,rt),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(M,B,V,Y,b,rt),z.transparent===!0&&z.side===Xe&&z.forceSinglePass===!1?(z.side=Ye,z.needsUpdate=!0,M.renderBufferDirect(V,B,Y,z,b,rt),z.side=Vn,z.needsUpdate=!0,M.renderBufferDirect(V,B,Y,z,b,rt),z.side=Xe):M.renderBufferDirect(V,B,Y,z,b,rt),b.onAfterRender(M,B,V,Y,z,rt)}function ys(b,B,V){B.isScene!==!0&&(B=ie);const Y=Mt.get(b),z=p.state.lights,rt=p.state.shadowsArray,xt=z.state.version,Tt=It.getParameters(b,z.state,rt,B,V),Ct=It.getProgramCacheKey(Tt);let Wt=Y.programs;Y.environment=b.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(b.isMeshStandardMaterial?H:w).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Wt===void 0&&(b.addEventListener("dispose",Yt),Wt=new Map,Y.programs=Wt);let Xt=Wt.get(Ct);if(Xt!==void 0){if(Y.currentProgram===Xt&&Y.lightsStateVersion===xt)return Pa(b,Tt),Xt}else Tt.uniforms=It.getUniforms(b),b.onBeforeCompile(Tt,M),Xt=It.acquireProgram(Tt,Ct),Wt.set(Ct,Xt),Y.uniforms=Tt.uniforms;const Ft=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ft.clippingPlanes=ct.uniform),Pa(b,Tt),Y.needsLights=eh(b),Y.lightsStateVersion=xt,Y.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Xt,Y.uniformsList=null,Xt}function Ca(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=oo.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Pa(b,B){const V=Mt.get(b);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function Ql(b,B,V,Y,z){B.isScene!==!0&&(B=ie),R.resetTextureUnits();const rt=B.fog,xt=Y.isMeshStandardMaterial?B.environment:null,Tt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Zi,Ct=(Y.isMeshStandardMaterial?H:w).get(Y.envMap||xt),Wt=Y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Xt=!!V.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!V.morphAttributes.position,se=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let we=Gn;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=M.toneMapping);const ye=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=ye!==void 0?ye.length:0,Ot=Mt.get(Y),De=p.state.lights;if(at===!0&&(_t===!0||b!==S)){const Fe=b===S&&Y.id===y;ct.setState(Y,b,Fe)}let ce=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==De.state.version||Ot.outputColorSpace!==Tt||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Ct||Y.fog===!0&&Ot.fog!==rt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==Wt||Ot.vertexTangents!==Xt||Ot.morphTargets!==Ft||Ot.morphNormals!==se||Ot.morphColors!==ae||Ot.toneMapping!==we||Ot.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,Ot.__version=Y.version);let rn=Ot.currentProgram;ce===!0&&(rn=ys(Y,B,z));let vi=!1,qe=!1,Qi=!1;const ve=rn.getUniforms(),Qe=Ot.uniforms;if(dt.useProgram(rn.program)&&(vi=!0,qe=!0,Qi=!0),Y.id!==y&&(y=Y.id,qe=!0),vi||S!==b){dt.buffers.depth.getReversed()?(st.copy(b.projectionMatrix),cu(st),lu(st),ve.setValue(P,"projectionMatrix",st)):ve.setValue(P,"projectionMatrix",b.projectionMatrix),ve.setValue(P,"viewMatrix",b.matrixWorldInverse);const Ve=ve.map.cameraPosition;Ve!==void 0&&Ve.setValue(P,jt.setFromMatrixPosition(b.matrixWorld)),bt.logarithmicDepthBuffer&&ve.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,qe=!0,Qi=!0)}if(z.isSkinnedMesh){ve.setOptional(P,z,"bindMatrix"),ve.setOptional(P,z,"bindMatrixInverse");const Fe=z.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ve.setValue(P,"boneTexture",Fe.boneTexture,R))}z.isBatchedMesh&&(ve.setOptional(P,z,"batchingTexture"),ve.setValue(P,"batchingTexture",z._matricesTexture,R),ve.setOptional(P,z,"batchingIdTexture"),ve.setValue(P,"batchingIdTexture",z._indirectTexture,R),ve.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&ve.setValue(P,"batchingColorTexture",z._colorsTexture,R));const tn=V.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Vt.update(z,V,rn),(qe||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,ve.setValue(P,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qe.envMap.value=Ct,Qe.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Qe.envMapIntensity.value=B.environmentIntensity),qe&&(ve.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ot.needsLights&&th(Qe,Qi),rt&&Y.fog===!0&&mt.refreshFogUniforms(Qe,rt),mt.refreshMaterialUniforms(Qe,Y,X,$,p.state.transmissionRenderTarget[b.id]),oo.upload(P,Ca(Ot),Qe,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(oo.upload(P,Ca(Ot),Qe,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(P,"center",z.center),ve.setValue(P,"modelViewMatrix",z.modelViewMatrix),ve.setValue(P,"normalMatrix",z.normalMatrix),ve.setValue(P,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Fe=Y.uniformsGroups;for(let Ve=0,bo=Fe.length;Ve<bo;Ve++){const qn=Fe[Ve];O.update(qn,rn),O.bind(qn,rn)}}return rn}function th(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function eh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,B,V){Mt.get(b.texture).__webglTexture=B,Mt.get(b.depthTexture).__webglTexture=V;const Y=Mt.get(b);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=V===void 0,Y.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,B){const V=Mt.get(b);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};const nh=P.createFramebuffer();this.setRenderTarget=function(b,B=0,V=0){C=b,T=B,A=V;let Y=!0,z=null,rt=!1,xt=!1;if(b){const Ct=Mt.get(b);if(Ct.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Ct.__hasExternalTextures)R.rebindTextures(b,Mt.get(b.texture).__webglTexture,Mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ft=b.depthTexture;if(Ct.__boundDepthTexture!==Ft){if(Ft!==null&&Mt.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const Wt=b.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(xt=!0);const Xt=Mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xt[B])?z=Xt[B][V]:z=Xt[B],rt=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?z=Mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Xt)?z=Xt[V]:z=Xt,L.copy(b.viewport),U.copy(b.scissor),F=b.scissorTest}else L.copy(Et).multiplyScalar(X).floor(),U.copy(Ht).multiplyScalar(X).floor(),F=te;if(V!==0&&(z=nh),dt.bindFramebuffer(P.FRAMEBUFFER,z)&&Y&&dt.drawBuffers(b,z),dt.viewport(L),dt.scissor(U),dt.setScissorTest(F),rt){const Ct=Mt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,V)}else if(xt){const Ct=Mt.get(b.texture),Wt=B;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.__webglTexture,V,Wt)}else if(b!==null&&V!==0){const Ct=Mt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ct.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(b,B,V,Y,z,rt,xt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(Tt=Tt[xt]),Tt){dt.bindFramebuffer(P.FRAMEBUFFER,Tt);try{const Ct=b.texture,Wt=Ct.format,Xt=Ct.type;if(!bt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-Y&&V>=0&&V<=b.height-z&&P.readPixels(B,V,Y,z,Kt.convert(Wt),Kt.convert(Xt),rt)}finally{const Ct=C!==null?Mt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(P.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(b,B,V,Y,z,rt,xt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(Tt=Tt[xt]),Tt){const Ct=b.texture,Wt=Ct.format,Xt=Ct.type;if(!bt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=b.width-Y&&V>=0&&V<=b.height-z){dt.bindFramebuffer(P.FRAMEBUFFER,Tt);const Ft=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.bufferData(P.PIXEL_PACK_BUFFER,rt.byteLength,P.STREAM_READ),P.readPixels(B,V,Y,z,Kt.convert(Wt),Kt.convert(Xt),0);const se=C!==null?Mt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(P.FRAMEBUFFER,se);const ae=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await au(P,ae,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,rt),P.deleteBuffer(Ft),P.deleteSync(ae),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,B=null,V=0){b.isTexture!==!0&&(ti("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1]);const Y=Math.pow(2,-V),z=Math.floor(b.image.width*Y),rt=Math.floor(b.image.height*Y),xt=B!==null?B.x:0,Tt=B!==null?B.y:0;R.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,xt,Tt,z,rt),dt.unbindTexture()};const ih=P.createFramebuffer(),sh=P.createFramebuffer();this.copyTextureToTexture=function(b,B,V=null,Y=null,z=0,rt=null){b.isTexture!==!0&&(ti("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],B=arguments[2],rt=arguments[3]||0,V=null),rt===null&&(z!==0?(ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=z,z=0):rt=0);let xt,Tt,Ct,Wt,Xt,Ft,se,ae,we;const ye=b.isCompressedTexture?b.mipmaps[rt]:b.image;if(V!==null)xt=V.max.x-V.min.x,Tt=V.max.y-V.min.y,Ct=V.isBox3?V.max.z-V.min.z:1,Wt=V.min.x,Xt=V.min.y,Ft=V.isBox3?V.min.z:0;else{const tn=Math.pow(2,-z);xt=Math.floor(ye.width*tn),Tt=Math.floor(ye.height*tn),b.isDataArrayTexture?Ct=ye.depth:b.isData3DTexture?Ct=Math.floor(ye.depth*tn):Ct=1,Wt=0,Xt=0,Ft=0}Y!==null?(se=Y.x,ae=Y.y,we=Y.z):(se=0,ae=0,we=0);const oe=Kt.convert(B.format),Ot=Kt.convert(B.type);let De;B.isData3DTexture?(R.setTexture3D(B,0),De=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),De=P.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),De=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const ce=P.getParameter(P.UNPACK_ROW_LENGTH),rn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),vi=P.getParameter(P.UNPACK_SKIP_PIXELS),qe=P.getParameter(P.UNPACK_SKIP_ROWS),Qi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ft);const ve=b.isDataArrayTexture||b.isData3DTexture,Qe=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const tn=Mt.get(b),Fe=Mt.get(B),Ve=Mt.get(tn.__renderTarget),bo=Mt.get(Fe.__renderTarget);dt.bindFramebuffer(P.READ_FRAMEBUFFER,Ve.__webglFramebuffer),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,bo.__webglFramebuffer);for(let qn=0;qn<Ct;qn++)ve&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(b).__webglTexture,z,Ft+qn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,rt,we+qn)),P.blitFramebuffer(Wt,Xt,xt,Tt,se,ae,xt,Tt,P.DEPTH_BUFFER_BIT,P.NEAREST);dt.bindFramebuffer(P.READ_FRAMEBUFFER,null),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Mt.has(b)){const tn=Mt.get(b),Fe=Mt.get(B);dt.bindFramebuffer(P.READ_FRAMEBUFFER,ih),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,sh);for(let Ve=0;Ve<Ct;Ve++)ve?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,tn.__webglTexture,z,Ft+Ve):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,tn.__webglTexture,z),Qe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Fe.__webglTexture,rt,we+Ve):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Fe.__webglTexture,rt),z!==0?P.blitFramebuffer(Wt,Xt,xt,Tt,se,ae,xt,Tt,P.COLOR_BUFFER_BIT,P.NEAREST):Qe?P.copyTexSubImage3D(De,rt,se,ae,we+Ve,Wt,Xt,xt,Tt):P.copyTexSubImage2D(De,rt,se,ae,Wt,Xt,xt,Tt);dt.bindFramebuffer(P.READ_FRAMEBUFFER,null),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qe?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(De,rt,se,ae,we,xt,Tt,Ct,oe,Ot,ye.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(De,rt,se,ae,we,xt,Tt,Ct,oe,ye.data):P.texSubImage3D(De,rt,se,ae,we,xt,Tt,Ct,oe,Ot,ye):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,rt,se,ae,xt,Tt,oe,Ot,ye.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,rt,se,ae,ye.width,ye.height,oe,ye.data):P.texSubImage2D(P.TEXTURE_2D,rt,se,ae,xt,Tt,oe,Ot,ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,ce),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,vi),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qi),rt===0&&B.generateMipmaps&&P.generateMipmap(De),dt.unbindTexture()},this.copyTextureToTexture3D=function(b,B,V=null,Y=null,z=0){return b.isTexture!==!0&&(ti("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],B=arguments[3],z=arguments[4]||0),ti('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,V,Y,z)},this.initRenderTarget=function(b){Mt.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),dt.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,dt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const Gc={type:"change"},ya={type:"start"},Vl={type:"end"},Js=new vo,Vc=new zn,lg=Math.cos(70*cs.DEG2RAD),be=new I,We=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ar=1e-6;class hg extends Ed{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new hi,this._lastTargetPosition=new I,this._quat=new hi().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gc,this._sphericalDelta=new gc,this._scale=1,this._panOffset=new I,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new I,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dg.bind(this),this._onPointerDown=ug.bind(this),this._onPointerUp=fg.bind(this),this._onContextMenu=Mg.bind(this),this._onMouseWheel=gg.bind(this),this._onKeyDown=_g.bind(this),this._onTouchStart=vg.bind(this),this._onTouchMove=xg.bind(this),this._onMouseDown=pg.bind(this),this._onMouseMove=mg.bind(this),this._interceptControlDown=Sg.bind(this),this._interceptControlUp=yg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gc),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;be.copy(e).sub(this.target),be.applyQuaternion(this._quat),this._spherical.setFromVector3(be),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(be.setFromSpherical(this._spherical),be.applyQuaternion(this._quatInverse),e.copy(this.target).add(be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const c=be.length();r=this._clampDistance(c*this._scale);const l=c-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const h=new I(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(c),this.object.updateMatrixWorld(),r=be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Js.origin.copy(this.object.position),Js.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Js.direction))<lg?this.object.lookAt(this.target):(Vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Js.intersectPlane(Vc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>ar||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ar||this._lastTargetPosition.distanceToSquared(this.target)>ar?(this.dispatchEvent(Gc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){be.setFromMatrixColumn(e,0),be.multiplyScalar(-t),this._panOffset.add(be)}_panUp(t,e){this.screenSpacePanning===!0?be.setFromMatrixColumn(e,1):(be.setFromMatrixColumn(e,0),be.crossVectors(this.object.up,be)),be.multiplyScalar(t),this._panOffset.add(be)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;be.copy(s).sub(this.target);let o=be.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,c=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(r,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ug(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function dg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function fg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vl),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function pg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ue.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(ya)}function mg(i){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function gg(i){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(i.preventDefault(),this.dispatchEvent(ya),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vl))}function _g(i){this.enabled!==!1&&this._handleKeyDown(i)}function vg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ni.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ue.TOUCH_ROTATE;break;case Ni.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ue.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(ya)}function xg(i){switch(this._trackPointer(i),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ue.NONE}}function Mg(i){this.enabled!==!1&&i.preventDefault()}function Sg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const a=.3048,ht={width:54,depth:24,ceilingHeight:10,slabThickness:.75,extWallThickness:.5,intWallThickness:.33,doorHeight:7,eyeHeight:5.5,walkSpeed:4.8,runSpeed:10},Nt={balconyX:6,masterWallX:26,masterSouthZ:18.5,rightSplitZ:12,eastWallX:40,showerZ:6.5},_e={ground:0,first:ht.ceilingHeight+ht.slabThickness},ne={cx:33,cz:18.5,outerRadius:3.5,poleRadius:.35,steps:16,startAngle:0,sweep:Math.PI*2},wg=[{id:"g-north",axis:"x",pos:0,from:0,to:ht.width,thickness:ht.extWallThickness,openings:[{from:29.5,to:36.5,bottom:3.4,top:7.8,kind:"glass"}]},{id:"g-south",axis:"x",pos:ht.depth,from:0,to:ht.width,thickness:ht.extWallThickness,openings:[{from:18,to:24,bottom:0,top:8,kind:"door",double:!0,swing:-1},{from:29.5,to:36.5,bottom:2.8,top:8.2,kind:"glass"}]},{id:"g-west",axis:"z",pos:0,from:0,to:ht.depth,thickness:ht.extWallThickness,openings:[{from:.3,to:ht.depth-.3,bottom:0,top:ht.ceilingHeight,kind:"glass"}]},{id:"g-east",axis:"z",pos:ht.width,from:0,to:ht.depth,thickness:ht.extWallThickness},{id:"g-wash-wall",axis:"z",pos:Nt.eastWallX,from:0,to:ht.depth,thickness:ht.intWallThickness,openings:[{from:11,to:14.5,bottom:0,top:ht.doorHeight,kind:"door",hinge:"from",swing:1}]},{id:"g-wc-north",axis:"x",pos:18.25,from:50,to:ht.width,thickness:ht.intWallThickness},{id:"g-wc-west",axis:"z",pos:50,from:18.25,to:ht.depth,thickness:ht.intWallThickness,openings:[{from:18.7,to:21.1,bottom:0,top:ht.doorHeight,kind:"door",hinge:"from",swing:-1}]}],Eg=[],bg=[{id:"f-north",axis:"x",pos:0,from:Nt.balconyX,to:ht.width,thickness:ht.extWallThickness,openings:[{from:29.5,to:36.5,bottom:2.8,top:8.2,kind:"glass"},{from:44.5,to:49.5,bottom:4.5,top:8.2,kind:"glass"}]},{id:"f-south",axis:"x",pos:ht.depth,from:Nt.masterWallX,to:ht.width,thickness:ht.extWallThickness,openings:[{from:29.5,to:36.5,bottom:2.8,top:8.2,kind:"glass"},{from:44,to:50,bottom:2.8,top:8.2,kind:"glass"}]},{id:"f-master-south",axis:"x",pos:Nt.masterSouthZ,from:Nt.balconyX,to:Nt.masterWallX,thickness:ht.extWallThickness},{id:"f-east",axis:"z",pos:ht.width,from:0,to:ht.depth,thickness:ht.extWallThickness,openings:[{from:2.5,to:7.5,bottom:2.8,top:8.2,kind:"glass"},{from:15,to:21,bottom:2.8,top:8.2,kind:"glass"}]},{id:"f-balcony-wall",axis:"z",pos:Nt.balconyX,from:0,to:Nt.masterSouthZ,thickness:ht.extWallThickness,openings:[{from:.4,to:16.05,bottom:0,top:ht.ceilingHeight-.6,kind:"opening"}]},{id:"f-master-wall",axis:"z",pos:Nt.masterWallX,from:0,to:Nt.masterSouthZ,thickness:ht.intWallThickness,openings:[{from:11.5,to:15,bottom:0,top:ht.doorHeight,kind:"door",hinge:"from",swing:-1}]},{id:"f-landing-west",axis:"z",pos:Nt.masterWallX,from:Nt.masterSouthZ,to:ht.depth,thickness:ht.extWallThickness},{id:"f-right-wall",axis:"z",pos:Nt.eastWallX,from:0,to:ht.depth,thickness:ht.intWallThickness,openings:[{from:7.5,to:11,bottom:0,top:ht.doorHeight,kind:"door",hinge:"from",swing:1},{from:13,to:16.5,bottom:0,top:ht.doorHeight,kind:"door",hinge:"from",swing:1}]},{id:"f-guest-office-split",axis:"x",pos:Nt.rightSplitZ,from:Nt.eastWallX,to:ht.width,thickness:ht.intWallThickness}],Tg=[{label:"Washer",x:40.3,z:21.05,w:2.7,d:2.7,h:2.8},{label:"Dryer",x:43,z:21.05,w:2.7,d:2.7,h:2.8}],Ag=[];function Rg(i,t,e){if(i<0||i>ht.width||t<0||t>ht.depth)return"Outside";if(e==="ground"){if(i>=Nt.eastWallX)return t<Nt.showerZ?"Washroom (Shower)":"Washroom / Laundry";if(i<18)return"Living";if(t<6&&i>=23)return"Kitchen";const o=i-ne.cx,r=t-ne.cz;return Math.hypot(o,r)<=ne.outerRadius?"Spiral stairs":"Dining / Hall"}if(i<Nt.balconyX)return"Balcony";if(i<Nt.masterWallX)return t>=Nt.masterSouthZ?"Front balcony":"Master bedroom";if(i>=Nt.eastWallX)return t<Nt.rightSplitZ?"Guest room":"Office";const n=i-ne.cx,s=t-ne.cz;return Math.hypot(n,s)<=ne.outerRadius?"Spiral stairs":"Landing"}function Wc(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.fillStyle="#8b6240",t.fillRect(0,0,i.width,i.height);for(let n=0;n<i.height;n++){const s=Math.sin(n*.12)*8+Math.sin(n*.03)*14,o=Math.floor(s+(Math.random()-.5)*6),r=Math.min(255,Math.max(0,134+o)),c=Math.min(255,Math.max(0,94+Math.floor(o*.72))),l=Math.min(255,Math.max(0,62+Math.floor(o*.5)));t.fillStyle=`rgb(${r},${c},${l})`,t.fillRect(0,n,i.width,1)}t.fillStyle="rgba(55, 34, 18, 0.22)";for(let n=1;n<4;n++)t.fillRect(0,n*(i.height/4),i.width,1.5);const e=new He(i);return e.colorSpace=ze,e}function Cg(i){const t=new Bt,e=5.2,n=2.6,s=2.5,o=.12,r=new Ln,c=e*a/2,l=n*a/2,h=.06*a;r.moveTo(-c+h,-l),r.lineTo(c-h,-l),r.quadraticCurveTo(c,-l,c,-l+h),r.lineTo(c,l-h),r.quadraticCurveTo(c,l,c-h,l),r.lineTo(-c+h,l),r.quadraticCurveTo(-c,l,-c,l-h),r.lineTo(-c,-l+h),r.quadraticCurveTo(-c,-l,-c+h,-l);const u=new Je(r,{depth:(o-.02)*a,bevelEnabled:!0,bevelThickness:.01*a,bevelSize:.01*a,bevelSegments:2});u.rotateX(-Math.PI/2);const d=new N(u,i.wood);d.position.y=(s-o+.01)*a,d.castShadow=!0,d.receiveShadow=!0,t.add(d);const f=s-o,m=.12,v=.25,_=n-.35;for(const L of[-1,1]){const U=L*(e/2-v);for(const q of[-1,1]){const W=new N(new G(m*a,f*a,m*a),i.darkMetal);W.position.set(U*a,f/2*a,q*(_/2-m/2)*a),W.castShadow=!0,W.receiveShadow=!0,t.add(W)}const F=new N(new G(m*a,.09*a,_*a),i.darkMetal);F.position.set(U*a,.045*a,0),F.castShadow=!0,F.receiveShadow=!0,t.add(F);const k=new N(new G(m*a,.09*a,_*a),i.darkMetal);k.position.set(U*a,(f-.045)*a,0),t.add(k)}const g=e-v*2-m,p=new N(new G(g*a,.22*a,.08*a),i.darkMetal);p.position.set(0,(f-.28)*a,(n/2-.3)*a),p.castShadow=!0,t.add(p);const E=1.25,x=n-.55,M=1.45,D=e/2-v-m/2-E/2-.06,T=f-M/2-.06,A=new N(new G(E*a,M*a,x*a),i.matteDark);A.position.set(D*a,T*a,0),A.castShadow=!0,A.receiveShadow=!0,t.add(A);const C=3,y=.04,S=(M-y*(C+1))/C;for(let L=0;L<C;L++){const U=T-M/2+y+S/2+L*(S+y),F=new N(new G((E-.08)*a,S*a,.04*a),i.woodDark);F.position.set(D*a,U*a,(-x/2-.02)*a),t.add(F);const k=new N(new G(.42*a,.03*a,.05*a),i.brushedMetal);k.position.set(D*a,(U+S*.16)*a,(-x/2-.055)*a),t.add(k)}return t}function Pg(i){const t=new Bt,e=1.55,n=.24;for(let L=0;L<5;L++){const U=L/5*Math.PI*2,F=1.02,k=new N(new G(.11*a,.09*a,F*a),i.brushedMetal);k.position.set(Math.sin(U)*(F/2)*a,(n-.04)*a,Math.cos(U)*(F/2)*a),k.rotation.y=U,k.rotation.x=.08,k.castShadow=!0,t.add(k);const q=new N(new fe(.09*a,.09*a,.12*a,14),i.darkMetal);q.rotation.z=Math.PI/2,q.rotation.y=U,q.position.set(Math.sin(U)*(F-.04)*a,.09*a,Math.cos(U)*(F-.04)*a),q.castShadow=!0,t.add(q)}const s=new N(new fe(.14*a,.16*a,.22*a,18),i.darkMetal);s.position.y=(n+.05)*a,t.add(s);const o=e-.34,r=new N(new fe(.08*a,.1*a,o*a,16),i.darkMetal);r.position.y=(.34+o/2)*a,r.castShadow=!0,t.add(r);const c=new N(new G(.8*a,.18*a,.85*a),i.darkMetal);c.position.set(0,(e-.15)*a,-.05*a),t.add(c);const l=new N(new fe(.02*a,.02*a,.48*a,8),i.darkMetal);l.rotation.z=Math.PI/2,l.position.set(.55*a,(e-.18)*a,.05*a),t.add(l);const h=1.72*a,u=1.62*a,d=.22*a,f=new Ln;f.moveTo(-h/2+d,-u/2),f.lineTo(h/2-d,-u/2),f.quadraticCurveTo(h/2,-u/2,h/2,-u/2+d),f.lineTo(h/2,u/2-d),f.quadraticCurveTo(h/2,u/2,h/2-d,u/2),f.lineTo(-h/2+d,u/2),f.quadraticCurveTo(-h/2,u/2,-h/2,u/2-d),f.lineTo(-h/2,-u/2+d),f.quadraticCurveTo(-h/2,-u/2,-h/2+d,-u/2);const m=new Je(f,{depth:.16*a,bevelEnabled:!0,bevelThickness:.04*a,bevelSize:.04*a,bevelSegments:3});m.rotateX(-Math.PI/2);const v=new N(m,i.fabric);v.position.set(0,(e-.06)*a,.06*a),v.castShadow=!0,v.receiveShadow=!0,t.add(v);for(const L of[-1,1]){const U=L*.96,F=e-.14,k=e+.62,q=k-F,W=new N(new G(.09*a,q*a,.14*a),i.darkMetal);W.position.set(U*a,(F+q/2)*a,-.05*a),W.castShadow=!0,t.add(W);const $=new N(new G(.28*a,.08*a,.14*a),i.darkMetal);$.position.set(L*.82*a,(F+.04)*a,-.05*a),t.add($);const X=new N(new G(.24*a,.07*a,.92*a),i.armPad);X.position.set(U*a,(k+.03)*a,.12*a),X.castShadow=!0,t.add(X)}const _=new N(new G(.28*a,.95*a,.1*a),i.brushedMetal);_.position.set(0,(e+.36)*a,-.82*a),_.rotation.x=-.18,_.castShadow=!0,t.add(_);const g=new N(new G(.28*a,.1*a,.48*a),i.brushedMetal);g.position.set(0,(e-.12)*a,-.62*a),t.add(g);const p=new Bt;p.position.set(0,(e+1.15)*a,-.86*a),p.rotation.x=-.12;const E=1.56,x=1.88,M=.09,D=new N(new G((E-.14)*a,(x-.14)*a,.05*a),i.meshBack);D.castShadow=!0,p.add(D);for(const L of[-1,1]){const U=new N(new G(M*a,x*a,.1*a),i.darkMetal);U.position.x=L*(E/2-M/2)*a,p.add(U)}const T=new N(new G(E*a,M*a,.1*a),i.darkMetal);T.position.y=(x/2-M/2)*a,p.add(T);const A=new N(new G(E*a,M*a,.1*a),i.darkMetal);A.position.y=(-x/2+M/2)*a,p.add(A);const C=new N(new G(1.18*a,.24*a,.11*a),i.armPad);C.position.set(0,-.34*a,-.02*a),p.add(C);const y=new N(new G(.14*a,.34*a,.07*a),i.darkMetal);y.position.set(0,(x/2+.12)*a,-.02*a),p.add(y);const S=new N(new G(.95*a,.42*a,.13*a),i.fabric);return S.position.set(0,(x/2+.42)*a,.05*a),S.rotation.x=.15,S.castShadow=!0,p.add(S),t.add(p),t}function Xc({length:i,depth:t,height:e,bays:n,tiers:s,topIsDesk:o,mats:r}){const c=new Bt,l=.22,h=.14,u=.08,d=.05,f=o?.12:.1,m=new N(new G((i-.06)*a,l*a,(t-h)*a),r.darkMetal);m.position.set(0,l/2*a,-h/2*a),m.castShadow=!0,m.receiveShadow=!0,c.add(m);const v=l,g=e-f-v,p=t-d,E=new N(new G(i*a,g*a,d*a),r.matteDark);E.position.set(0,(v+g/2)*a,(-t/2+d/2)*a),E.receiveShadow=!0,c.add(E);for(let A=0;A<=n;A++){const C=-i/2+u/2+(i-u)*A/n,y=A===0||A===n,S=new N(new G(u*a,g*a,p*a),y?r.matteDark:r.woodDark);S.position.set(C*a,(v+g/2)*a,d/2*a),S.castShadow=!0,S.receiveShadow=!0,c.add(S)}const x=(i-u*(n+1))/n;for(let A=0;A<s;A++){const C=v+u/2+(g-u)*A/s,y=A===0?r.matteDark:r.woodDark,S=A===0?p:p-.04,L=A===0?d/2:d/2-.02;if(A===0){const U=new N(new G(i*a,u*a,S*a),y);U.position.set(0,C*a,L*a),U.castShadow=!0,U.receiveShadow=!0,c.add(U)}else for(let U=0;U<n;U++){const F=-i/2+u+x/2+U*(x+u),k=new N(new G(x*a,u*.85*a,S*a),y);k.position.set(F*a,C*a,L*a),k.castShadow=!0,k.receiveShadow=!0,c.add(k)}}const M=o?.08:.02,D=o?r.woodLong:r.matteDark,T=new N(new G(i*a,f*a,(t+M)*a),D);return T.position.set(0,(e-f/2)*a,M/2*a),T.castShadow=!0,T.receiveShadow=!0,c.add(T),c}function Dg(i){const t=new Bt,e=_e.first,n=Wc(),s=Wc();s.wrapS=ai,s.wrapT=ai,s.repeat.set(2.2,1);const o={wood:new ft({map:n,roughness:.48,metalness:.04}),woodLong:new ft({map:s,roughness:.48,metalness:.04}),woodDark:new ft({color:7031344,roughness:.55,metalness:.04}),matteDark:new ft({color:2764339,roughness:.72,metalness:.15}),darkMetal:new ft({color:2237995,roughness:.42,metalness:.65}),brushedMetal:new ft({color:12502476,roughness:.28,metalness:.85}),fabric:new ft({color:3554114,roughness:.9,metalness:0}),meshBack:new ft({color:2896184,roughness:.85,transparent:!0,opacity:.92}),armPad:new ft({color:2106152,roughness:.65,metalness:.05})},r=Cg(o);r.position.set(47*a,e*a,22.15*a),t.add(r);const c=Pg(o);c.position.set(46.7*a,e*a,19.65*a),c.rotation.y=.22,t.add(c);const l=1.6,h=Xc({length:11.5,depth:l,height:2.72,bays:6,tiers:2,topIsDesk:!0,mats:o});h.position.set((53.75-l/2)*a,e*a,17.95*a),h.rotation.y=-Math.PI/2,t.add(h);const u=1.25,d=Xc({length:7,depth:u,height:8.2,bays:3,tiers:6,topIsDesk:!1,mats:o});return d.position.set((40.165+u/2)*a,e*a,20.25*a),d.rotation.y=Math.PI/2,t.add(d),i.add(t),t}function Lg({width:i,length:t,mats:e}){const n=new Bt,s=.28,o=3.8,r=.85,c=.72,l=.2,h=new N(new G((i+l*2)*a,o*a,s*a),e.headboard);h.position.set(0,o/2*a,s/2*a),h.castShadow=!0,h.receiveShadow=!0,n.add(h);const u=new N(new G((i+l*2+.08)*a,.1*a,(s+.05)*a),e.woodDark);u.position.set(0,(o+.05)*a,s/2*a),n.add(u);const d=i+l*2,f=t-s,m=.3,v=new N(new G((d-.35)*a,m*a,(f-.35)*a),e.darkMetal);v.position.set(0,m/2*a,(s+f/2)*a),v.castShadow=!0,n.add(v);const _=r-m,g=new N(new G(d*a,_*a,f*a),e.wood);g.position.set(0,(m+_/2)*a,(s+f/2)*a),g.castShadow=!0,g.receiveShadow=!0,n.add(g);const p=f-.2,E=new N(new G(i*a,c*a,p*a),e.sheet);E.position.set(0,(r+c/2)*a,(s+p/2)*a),E.castShadow=!0,E.receiveShadow=!0,n.add(E);const x=p*.68,M=new N(new G((i+.16)*a,c*.55*a,x*a),e.duvet);M.position.set(0,(r+c-c*.22)*a,(s+p-x/2+.05)*a),M.castShadow=!0,M.receiveShadow=!0,n.add(M);const D=new N(new G((i+.18)*a,.14*a,.62*a),e.sheet);D.position.set(0,(r+c+.04)*a,(s+p-x+.25)*a),n.add(D);const T=(i-.7)/2,A=1.25;for(const C of[-1,1]){const y=new N(new G(T*a,.36*a,A*a),e.pillow);y.position.set(C*(T/2+.14)*a,(r+c+.16)*a,(s+A/2+.18)*a),y.rotation.x=.08,y.castShadow=!0,n.add(y)}return n}function Ig(i){const t=new Bt,e=1.8,n=1.5,s=1.85,o=.55,r=s-o;for(const u of[-1,1])for(const d of[.18,n-.18]){const f=new N(new fe(.045*a,.032*a,o*a,10),i.darkMetal);f.position.set(u*(e/2-.16)*a,o/2*a,d*a),f.castShadow=!0,t.add(f)}const c=new N(new G(e*a,r*a,n*a),i.wood);c.position.set(0,(o+r/2)*a,n/2*a),c.castShadow=!0,c.receiveShadow=!0,t.add(c);const l=.05,h=(r-l*3)/2;for(let u=0;u<2;u++){const d=o+l+h/2+u*(h+l),f=new N(new G((e-.14)*a,h*a,.04*a),i.woodDark);f.position.set(0,d*a,(n+.02)*a),t.add(f);const m=new N(new G(.45*a,.035*a,.05*a),i.brushedMetal);m.position.set(0,(d+.02)*a,(n+.055)*a),t.add(m)}return t}function Ug(i){const t=new Bt,e=new N(new fe(.2*a,.28*a,.62*a,20),i.lampBase);e.position.y=.31*a,e.castShadow=!0,t.add(e);const n=new N(new fe(.03*a,.035*a,.38*a,12),i.brushedMetal);n.position.y=.78*a,t.add(n);const s=new N(new fe(.36*a,.44*a,.68*a,24,1,!0),i.lampShade);s.position.y=1.18*a,t.add(s);const o=new N(new Mo(.09*a,12,12),i.bulb);o.position.y=1.08*a,t.add(o);const r=new xd(16768944,.45,5.5,2);return r.position.y=1.15*a,t.add(r),t}function Yc(i,{centerX:t,wallZ:e,baseY:n,width:s,length:o,mats:r}){const c=new Bt,l=Lg({width:s,length:o,mats:r});l.position.set(t*a,n*a,e*a),c.add(l);const h=.2,u=1.8,d=1.5,f=1.85,v=s/2+h+.35+u/2;for(const _ of[-1,1]){const g=t+_*v,p=Ig(r);p.position.set(g*a,n*a,e*a),c.add(p);const E=Ug(r);E.position.set(g*a,(n+f)*a,(e+d/2)*a),c.add(E)}i.add(c)}function Ng({width:i,depth:t,height:e,mats:n}){const s=new Bt,o=.25,r=.12,c=.08,l=e-o-c,h=new N(new G((i-.06)*a,o*a,(t-r)*a),n.darkMetal);h.position.set(0,o/2*a,-r/2*a),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const u=new N(new G(i*a,l*a,t*a),n.wood);u.position.set(0,(o+l/2)*a,0),u.castShadow=!0,u.receiveShadow=!0,s.add(u);const d=new N(new G((i+.06)*a,c*a,(t+.06)*a),n.woodDark);d.position.set(0,(e-c/2)*a,.02*a),d.castShadow=!0,d.receiveShadow=!0,s.add(d);const f=.05,m=(i-f*3)/2,v=l-.1,_=o+l/2;for(const g of[-1,1]){const p=g*(m/2+f/2),E=new N(new G(m*a,v*a,.05*a),n.woodDark);E.position.set(p*a,_*a,(t/2+.025)*a),E.castShadow=!0,s.add(E);const x=new N(new G(.04*a,.75*a,.06*a),n.brushedMetal);x.position.set(g*.18*a,(_+.15)*a,(t/2+.08)*a),s.add(x)}return s}function Fg(i){const t=_e.first,e=.25,n={wood:new ft({color:9134656,roughness:.58}),woodDark:new ft({color:7031344,roughness:.62}),headboard:new ft({color:4936025,roughness:.92}),darkMetal:new ft({color:2369582,roughness:.45,metalness:.6}),brushedMetal:new ft({color:12765391,roughness:.28,metalness:.85}),sheet:new ft({color:16052973,roughness:.95}),pillow:new ft({color:16447732,roughness:.95}),duvet:new ft({color:6057594,roughness:.92}),lampBase:new ft({color:14209735,roughness:.65}),lampShade:new ft({color:16182488,emissive:16765586,emissiveIntensity:.35,roughness:.9,side:Xe}),bulb:new mi({color:16773324})},s={...n,duvet:new ft({color:8227454,roughness:.92}),headboard:new ft({color:7170402,roughness:.92})};Yc(i,{centerX:16.04,wallZ:e,baseY:t,width:6.8,length:7,mats:n}),Yc(i,{centerX:46.96,wallZ:e,baseY:t,width:5.5,length:6.8,mats:s});const o=3.5,r=1.8,l=Ng({width:o,depth:r,height:6,mats:s});l.position.set((53.75-r/2)*a,t*a,(11.835-o/2)*a),l.rotation.y=-Math.PI/2,i.add(l)}function cr(i,t,e=20){const n=new Ln,s=t/2,r=Math.max(0,i-t)/2;return n.absarc(r,0,s,-Math.PI/2,Math.PI/2,!1),n.absarc(-r,0,s,Math.PI/2,Math.PI*3/2,!1),n.closePath(),n}function lr({x1:i,z1:t,x2:e,z2:n,height:s,baseY:o,mats:r}){const c=new Bt,l=e-i,h=n-t,u=Math.hypot(l,h),d=Math.atan2(h,l),f=(i+e)/2,m=(t+n)/2,v=new N(new G(u*a,s*a,.05*a),r.glass);v.position.set(0,s/2*a,0),c.add(v);const _=.08,g=new N(new G(u*a,_*a,.1*a),r.frame);g.position.set(0,_/2*a,0),c.add(g);const p=new N(new G(u*a,_*a,.1*a),r.frame);p.position.set(0,(s-_/2)*a,0),c.add(p);for(const E of[-1,1]){const x=new N(new G(_*a,s*a,.1*a),r.frame);x.position.set(E*(u/2-_/2)*a,s/2*a,0),c.add(x)}return c.position.set(f*a,o*a,m*a),c.rotation.y=-d,c}function Og(i){const t=new Bt,e=5.6,n=2.65,s=1.95,o=.18,r=.24,c=cr(e*a,n*a),l=new Je(c,{depth:r*a,bevelEnabled:!1,curveSegments:24});l.rotateX(-Math.PI/2);const h=new N(l,i.ceramic);h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=cr(e*a,n*a),d=cr((e-o*2)*a,(n-o*2)*a);u.holes.push(d);const f=new Je(u,{depth:(s-r-.03)*a,bevelEnabled:!0,bevelThickness:.03*a,bevelSize:.02*a,bevelSegments:2,curveSegments:24});f.rotateX(-Math.PI/2);const m=new N(f,i.ceramic);m.position.y=r*a,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const v=new N(new fe(.11*a,.11*a,.02*a,18),i.chrome);return v.position.set(0,(r+.01)*a,0),t.add(v),t}function Bg(i){const t=new Bt,e=new N(new fe(.2*a,.24*a,.06*a,20),i.chrome);e.position.y=.03*a,t.add(e);const n=2.85,s=new N(new fe(.055*a,.065*a,n*a,16),i.chrome);s.position.y=n/2*a,s.castShadow=!0,t.add(s);const o=new N(new G(.09*a,.07*a,.68*a),i.chrome);o.position.set(0,(n-.06)*a,.34*a),o.castShadow=!0,t.add(o);const r=new N(new fe(.04*a,.04*a,.1*a,12),i.chrome);r.position.set(0,(n-.12)*a,.64*a),t.add(r);const c=new N(new G(.28*a,.04*a,.04*a),i.chrome);return c.position.set(.14*a,(n-.32)*a,0),t.add(c),t}function zg(i){const t=new Bt,e=new N(new fe(.035*a,.035*a,3.8*a,12),i.chrome);e.position.set(0,5.4*a,.14*a),e.castShadow=!0,t.add(e);const n=new N(new fe(.032*a,.032*a,1.35*a,12),i.chrome);n.rotation.x=Math.PI/2,n.position.set(0,7.25*a,.72*a),t.add(n);const s=new N(new G(.95*a,.06*a,.95*a),i.chrome);s.position.set(0,7.12*a,1.32*a),s.castShadow=!0,t.add(s);const o=new N(new G(.45*a,.55*a,.06*a),i.chrome);o.position.set(0,3.55*a,.03*a),t.add(o);const r=new N(new G(.05*a,.24*a,.14*a),i.chrome);return r.position.set(0,3.55*a,.12*a),t.add(r),t}function kg(i){const t=new Bt,e=7,n=1.9,s=2.8,o=.12,r=.35,c=s-r-o,l=new N(new G((e-.1)*a,r*a,(n-.22)*a),i.frame);l.position.set(0,r/2*a,(n-.22)/2*a),l.castShadow=!0,t.add(l);const h=new N(new G(e*a,c*a,(n-.06)*a),i.wood);h.position.set(0,(r+c/2)*a,(n-.06)/2*a),h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=.05,d=n-.04,f=2.1,m=e-f*2-u*4,v=c-.1,_=r+c/2,g=(v-u)/2;for(let at=0;at<2;at++){const _t=r+.05+g/2+at*(g+u),st=new N(new G(m*a,g*a,.05*a),i.woodDark);st.position.set(0,_t*a,d*a),t.add(st);const Pt=new N(new G(.65*a,.04*a,.06*a),i.chrome);Pt.position.set(0,(_t+g*.2)*a,(d+.055)*a),t.add(Pt)}for(const at of[-1,1]){const _t=at*(e/2-f/2-u),st=(f-u)/2;for(const Pt of[-1,1]){const jt=_t+Pt*(st/2+u/2),Lt=new N(new G(st*a,v*a,.05*a),i.woodDark);Lt.position.set(jt*a,_*a,d*a),t.add(Lt);const ie=_t+Pt*.16,it=new N(new G(.04*a,.52*a,.06*a),i.chrome);it.position.set(ie*a,(_+.25)*a,(d+.055)*a),t.add(it)}}const p=new N(new G((e+.06)*a,o*a,(n+.06)*a),i.stone);p.position.set(0,(s-o/2)*a,(n/2+.02)*a),p.castShadow=!0,p.receiveShadow=!0,t.add(p);const E=2.2,x=1.32,M=.42,D=.1,T=n*.54,A=new Ln;A.moveTo(-E/2*a,-x/2*a),A.lineTo(E/2*a,-x/2*a),A.lineTo(E/2*a,x/2*a),A.lineTo(-E/2*a,x/2*a),A.closePath();const C=new po;C.moveTo((-E/2+D)*a,(-x/2+D)*a),C.lineTo((E/2-D)*a,(-x/2+D)*a),C.lineTo((E/2-D)*a,(x/2-D)*a),C.lineTo((-E/2+D)*a,(x/2-D)*a),C.closePath(),A.holes.push(C);const y=new Je(A,{depth:M*a,bevelEnabled:!0,bevelThickness:.02*a,bevelSize:.02*a,bevelSegments:2});y.rotateX(-Math.PI/2);const S=new N(y,i.ceramic);S.position.set(0,s*a,T*a),S.castShadow=!0,S.receiveShadow=!0,t.add(S);const L=new N(new G((E-.1)*a,.06*a,(x-.1)*a),i.ceramic);L.position.set(0,(s+.03)*a,T*a),t.add(L);const U=new N(new fe(.08*a,.08*a,.02*a,16),i.chrome);U.position.set(0,(s+.065)*a,T*a),t.add(U);const F=new N(new fe(.065*a,.075*a,.68*a,16),i.chrome);F.position.set(0,(s+.34)*a,.22*a),F.castShadow=!0,t.add(F);const k=new N(new G(.08*a,.06*a,.52*a),i.chrome);k.position.set(0,(s+.64)*a,.46*a),t.add(k);const q=3.3,W=4,$=q+W/2,X=3.4,ut=.08,gt=new N(new G((X+ut*2)*a,(W+ut*2)*a,.09*a),i.frame);gt.position.set(0,$*a,.045*a),gt.castShadow=!0,t.add(gt);const Et=new N(new G(X*a,W*a,.04*a),i.mirror);Et.position.set(0,$*a,.09*a),t.add(Et);const Ht=1.55,te=.85,j=.25;for(const at of[-1,1]){const _t=at*(X/2+j+Ht/2),st=new N(new G(Ht*a,W*a,te*a),i.wood);st.position.set(_t*a,$*a,te/2*a),st.castShadow=!0,st.receiveShadow=!0,t.add(st);const Pt=new N(new G((Ht-.1)*a,(W-.1)*a,.05*a),i.woodDark);Pt.position.set(_t*a,$*a,(te+.025)*a),t.add(Pt);const jt=new N(new G(.04*a,.65*a,.06*a),i.chrome);jt.position.set((_t-at*(Ht/2-.18))*a,(q+1)*a,(te+.08)*a),t.add(jt)}return t}function Hg(i){const t=new Bt,e=1.35,n=.62,s=1.35,o=1.32,r=new N(new G(e*a,s*a,n*a),i.ceramic);r.position.set(0,(o+s/2)*a,n/2*a),r.castShadow=!0,r.receiveShadow=!0,t.add(r);const c=new N(new G((e+.06)*a,.09*a,(n+.06)*a),i.ceramic);c.position.set(0,(o+s+.045)*a,(n/2+.01)*a),t.add(c);const l=new N(new G(.28*a,.03*a,.12*a),i.chrome);l.position.set(0,(o+s+.1)*a,n/2*a),t.add(l);const h=new N(new G(.95*a,1.15*a,1.55*a),i.ceramic);h.position.set(0,.575*a,.92*a),h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=new fe(.62*a,.48*a,.52*a,20);u.scale(1,1,1.32);const d=new N(u,i.ceramic);d.position.set(0,1.2*a,1.48*a),d.castShadow=!0,t.add(d);const f=new fe(.64*a,.64*a,.08*a,20);f.scale(1,1,1.34);const m=new N(f,i.ceramic);return m.position.set(0,1.48*a,1.48*a),t.add(m),t}function Gg(i){const t=new Bt,e=_e.ground,n=7.5,s=Nt.eastWallX+.165,o=ht.width-.25,r=.25,c=47,l=Nt.showerZ,h={glass:new xa({color:9225950,transparent:!0,opacity:.26,roughness:.08,metalness:0,depthWrite:!1,side:Xe}),frame:new ft({color:2501939,roughness:.4,metalness:.72}),ceramic:new ft({color:16250611,roughness:.22,metalness:.04}),chrome:new ft({color:13226198,roughness:.2,metalness:.9}),drain:new ft({color:7370880,roughness:.35,metalness:.75}),wood:new ft({color:9134656,roughness:.56}),woodDark:new ft({color:7031344,roughness:.6}),stone:new ft({color:15394786,roughness:.32,metalness:.05}),mirror:new ft({color:15003380,roughness:.04,metalness:.96})};t.add(lr({x1:c,z1:r,x2:c,z2:l,height:n,baseY:e,mats:h})),t.add(lr({x1:s,z1:l,x2:44.2,z2:l,height:n,baseY:e,mats:h})),t.add(lr({x1:50,z1:l,x2:o,z2:l,height:n,baseY:e,mats:h}));const u=zg(h);u.position.set(42.8*a,e*a,r*a),t.add(u);const d=new N(new G(3.2*a,.02*a,.26*a),h.drain);d.position.set(43.2*a,(e+.01)*a,.85*a),t.add(d);const f=Og(h);f.position.set(50.5*a,e*a,2.75*a),t.add(f);const m=Bg(h);m.position.set(50.5*a,e*a,1.12*a),t.add(m);const v=kg(h);v.position.set(o*a,e*a,12.75*a),v.rotation.y=-Math.PI/2,t.add(v);const _=Hg(h);return _.position.set(52*a,e*a,(ht.depth-.25)*a),_.rotation.y=Math.PI,t.add(_),i.add(t),t}function Vg(i,t,e){const n=i/2,s=t/2,o=new Ln;return o.moveTo(-n+e,-s),o.lineTo(n-e,-s),o.quadraticCurveTo(n,-s,n,-s+e),o.lineTo(n,s-e),o.quadraticCurveTo(n,s,n-e,s),o.lineTo(-n+e,s),o.quadraticCurveTo(-n,s,-n,s-e),o.lineTo(-n,-s+e),o.quadraticCurveTo(-n,-s,-n+e,-s),o}function hn(i,t,e,n,s,o,r=3){const c=Vg(i*a,e*a,n*a),l=Math.max(.01,t-s*2),h=new Je(c,{depth:l*a,bevelEnabled:s>0,bevelThickness:s*a,bevelSize:s*a,bevelSegments:r});h.rotateX(-Math.PI/2),h.translate(0,-l/2*a,0);const u=new N(h,o);return u.castShadow=!0,u.receiveShadow=!0,u}function Wg(i){const t=new Bt,e=8.8,n=1.5,s=.38,o=1.18,r=.09,c=s+o+r;for(const A of[-e/2+.35,0,e/2-.35])for(const C of[.22,n-.22]){const y=new N(new fe(.045*a,.032*a,s*a,10),i.darkMetal);y.position.set(A*a,s/2*a,C*a),y.castShadow=!0,t.add(y)}const l=new N(new G(e*a,o*a,(n-.06)*a),i.wood);l.position.set(0,(s+o/2)*a,(n-.06)/2*a),l.castShadow=!0,l.receiveShadow=!0,t.add(l);const h=new N(new G((e+.08)*a,r*a,(n+.06)*a),i.woodDark);h.position.set(0,(s+o+r/2)*a,(n/2+.02)*a),h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=.05,d=(e-u*5)/4,f=o-.1,m=n-.03;for(let A=0;A<4;A++){const C=-e/2+u+d/2+A*(d+u);if(A===1||A===2){const S=new N(new G(d*a,f*a,.04*a),i.matteDark);S.position.set(C*a,(s+o/2)*a,(m-.01)*a),t.add(S);const L=new N(new G(d*a,.05*a,.14*a),i.woodDark);L.position.set(C*a,(s+o/2)*a,(m-.04)*a),t.add(L)}else{const S=new N(new G(d*a,f*a,.05*a),i.woodDark);S.position.set(C*a,(s+o/2)*a,m*a),t.add(S);const L=C+(A===0?d/2-.22:-d/2+.22),U=new N(new G(.04*a,.44*a,.06*a),i.brushedMetal);U.position.set(L*a,(s+o/2+.15)*a,(m+.05)*a),t.add(U)}}const v=new N(new G(3.8*a,.22*a,.28*a),i.matteDark);v.position.set(0,(c+.11)*a,.65*a),v.castShadow=!0,t.add(v);const _=6.8,g=3.85,p=.09,E=c+.8+g/2,x=.26,M=new N(new G(1.8*a,1*a,.22*a),i.darkMetal);M.position.set(0,E*a,.11*a),t.add(M);const D=new N(new G(_*a,g*a,p*a),i.darkMetal);D.position.set(0,E*a,x*a),D.castShadow=!0,t.add(D);const T=new N(new G((_-.12)*a,(g-.14)*a,.02*a),i.tvScreen);return T.position.set(0,(E+.01)*a,(x+p/2+.005)*a),t.add(T),t}function Xg(i){const t=new Bt,e=4.8,n=2.8,s=1.35,o=.14,r=hn(e,o,n,.22,.02,i.wood);r.position.y=(s-o/2)*a,t.add(r);const c=.42,l=hn(e-.75,.08,n-.65,.12,.01,i.woodDark);l.position.y=c*a,t.add(l);const h=s-o,u=e/2-.42,d=n/2-.36;for(const f of[-1,1]){for(const v of[-1,1]){const _=new N(new G(.1*a,h*a,.1*a),i.darkMetal);_.position.set(f*u*a,h/2*a,v*d*a),_.castShadow=!0,_.receiveShadow=!0,t.add(_)}const m=new N(new G(.08*a,.08*a,d*2*a),i.darkMetal);m.position.set(f*u*a,(c-.06)*a,0),t.add(m)}return t}function qc({seats:i=3,width:t,mats:e}){const n=new Bt,s=t,o=3.35,r=.42,c=.22,l=r+c,h=.58,u=2.08,d=.64,f=2.6,m=s-h*2,v=i>=3?[-s/2+.38,0,s/2-.38]:[-s/2+.38,s/2-.38];for(const U of v)for(const F of[-o/2+.36,o/2-.36]){const k=new N(new fe(.08*a,.045*a,r*a,14),e.woodDark);k.position.set(U*a,r/2*a,F*a),k.castShadow=!0,n.add(k)}const _=hn(s,c,o,.12,.02,e.woodDark,2);_.position.set(0,(r+c/2)*a,0),n.add(_);const g=.36,p=hn(m+.08,g,o-d+.04,.08,.03,e.sofaFabric,3);p.position.set(0,(l+g/2)*a,-d/2*a),n.add(p);const E=f-l,x=hn(s,E,d,.18,.06,e.sofaFabric,4);x.position.set(0,(l+E/2)*a,(o/2-d/2)*a),n.add(x);const M=u-l;for(const U of[-1,1]){const F=U*(s/2-h/2),k=hn(h,M,o,.14,.06,e.sofaFabric,4);k.position.set(F*a,(l+M/2)*a,0),n.add(k);const q=hn(.28,.65,o-d-.55,.12,.07,e.sofaCushion,3);q.position.set(U*(m/2-.1)*a,(l+g+.62)*a,(-d/2+.1)*a),n.add(q)}const D=.06,T=(m-D*(i+1))/i,A=o-d-.02,C=.64,y=l+g;for(let U=0;U<i;U++){const F=-m/2+D+T/2+U*(T+D),k=hn(T,C,A,.16,.08,e.sofaCushion,4);k.position.set(F*a,(y+C/2)*a,(-d/2-.04)*a),n.add(k);const q=new N(new G((T-.35)*a,.025*a,.04*a),e.sofaFabric);q.position.set(F*a,(y+C-.005)*a,(-d/2-.04)*a),n.add(q)}const S=1.38,L=.62;for(let U=0;U<i;U++){const F=-m/2+D+T/2+U*(T+D),k=hn(T,S,L,.16,.09,e.sofaCushion,4);k.position.set(F*a,(y+C+S/2-.12)*a,(o/2-d-L/2+.06)*a),k.rotation.x=.17,n.add(k)}for(const U of[-1,1]){const F=hn(1.22,.34,1.18,.14,.09,e.throwPillow,3);F.position.set(U*(m/2-.56)*a,(y+C+.5)*a,(o/2-d-.72)*a),F.rotation.set(Math.PI/2-.25,U*-.45,U*.16),n.add(F)}if(i>=3){const U=hn(1.55,.28,.78,.12,.07,e.throwPillowLight,3);U.position.set(0,(y+C+.34)*a,(o/2-d-.62)*a),U.rotation.set(Math.PI/2-.28,.06,0),n.add(U)}return n}function Yg(i){const t=new Bt,e=16.5,n=1.35,s=8.8,o=.25,r=.09,c=6,l=6,h=new N(new G((e-.16)*a,o*a,(n-.16)*a),i.darkMetal);h.position.set(0,o/2*a,0),h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=o,d=s-u-r;for(let m=0;m<=c;m++){const v=-e/2+.06+(e-.12)*m/c,_=m===0||m===c;for(const p of[-1,1]){const E=new N(new G(.08*a,d*a,.08*a),i.darkMetal);E.position.set(v*a,(u+d/2)*a,p*(n/2-.05)*a),E.castShadow=!0,t.add(E)}const g=new N(new G((_?.08:.06)*a,d*a,(n-.14)*a),i.woodDark);g.position.set(v*a,(u+d/2)*a,0),g.castShadow=!0,g.receiveShadow=!0,t.add(g)}const f=new N(new G(e*a,d*a,.05*a),i.matteDark);f.position.set(0,(u+d/2)*a,(n/2-.025)*a),f.receiveShadow=!0,t.add(f);for(let m=0;m<=l;m++){const v=u+r/2+d*m/l,_=m===l,g=new N(new G((_?e+.08:e)*a,(_?.11:r)*a,(_?n+.06:n)*a),i.wood);g.position.set(0,v*a,0),g.castShadow=!0,g.receiveShadow=!0,t.add(g)}return t}function qg(i){const t=new Bt,e=_e.ground,n=9,s={wood:new ft({color:9134656,roughness:.54,metalness:.04}),woodDark:new ft({color:6768173,roughness:.58,metalness:.04}),matteDark:new ft({color:2501424,roughness:.72,metalness:.15}),darkMetal:new ft({color:2106409,roughness:.42,metalness:.68}),brushedMetal:new ft({color:12765391,roughness:.28,metalness:.85}),tvScreen:new ft({color:856085,roughness:.08,metalness:.42}),sofaFabric:new ft({color:6446937,roughness:.94,metalness:0}),sofaCushion:new ft({color:7762539,roughness:.94,metalness:0}),throwPillow:new ft({color:5004648,roughness:.92,metalness:0}),throwPillowLight:new ft({color:14275269,roughness:.92,metalness:0})},o=Wg(s);o.position.set(n*a,e*a,.25*a),t.add(o);const r=Xg(s);r.position.set(9.4*a,e*a,8.2*a),t.add(r);const c=qc({seats:3,width:9.4,mats:s});c.position.set(10*a,e*a,13.15*a),t.add(c);const l=qc({seats:2,width:6.4,mats:s});l.position.set(3.15*a,e*a,7.7*a),l.rotation.y=-Math.PI/2,t.add(l);const h=Yg(s);return h.position.set(n*a,e*a,(23.75-1.35/2)*a),t.add(h),i.add(t),t}function Zc({width:i,depth:t,height:e,mats:n}){const s=new Bt,o=.25,r=.14,c=.1,l=e-o-c,h=new N(new G((i-.1)*a,o*a,(t-r)*a),n.darkMetal);h.position.set(0,o/2*a,(t-r)/2*a),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const u=new N(new G(i*a,l*a,(t-.05)*a),n.wood);u.position.set(0,(o+l/2)*a,(t-.05)/2*a),u.castShadow=!0,u.receiveShadow=!0,s.add(u);const d=new N(new G((i+.06)*a,c*a,(t+.05)*a),n.woodDark);d.position.set(0,(e-c/2)*a,(t/2+.02)*a),d.castShadow=!0,d.receiveShadow=!0,s.add(d);const f=.05,m=3,v=(l-f*(m+1))/m;for(let _=0;_<m;_++){const g=o+f+v/2+_*(v+f),p=new N(new G((i-.14)*a,v*a,.05*a),n.woodDark);p.position.set(0,g*a,(t-.01)*a),s.add(p);const E=new N(new G(.95*a,.04*a,.06*a),n.brushedMetal);E.position.set(0,(g+v*.18)*a,(t+.045)*a),s.add(E)}return s}function Zg({width:i,depth:t,height:e,mats:n}){const s=new Bt,o=.22,r=.18,c=7.55,l=o+c+.05,h=e-r-l,u=new N(new G(i*a,o*a,(t-.18)*a),n.darkMetal);u.position.set(0,o/2*a,(t-.18)/2*a),u.castShadow=!0,u.receiveShadow=!0,s.add(u);const d=e-o-r,f=new N(new G(i*a,d*a,(t-.06)*a),n.closetCarcass);f.position.set(0,(o+d/2)*a,(t-.06)/2*a),f.castShadow=!0,f.receiveShadow=!0,s.add(f);const m=new N(new G(i*a,r*a,t*a),n.closetTrim);m.position.set(0,(e-r/2)*a,t/2*a),m.receiveShadow=!0,s.add(m);const v=10,_=.05,g=(i-_*(v+1))/v,p=t-.025;for(let E=0;E<v;E++){const x=-i/2+_+g/2+E*(g+_),M=E%2===0?1:-1,D=new N(new G(g*a,c*a,.055*a),n.closetDoor);D.position.set(x*a,(o+c/2)*a,p*a),D.castShadow=!0,D.receiveShadow=!0,s.add(D);const T=x+M*(g/2-.16),A=new N(new G(.04*a,2.2*a,.065*a),n.brushedMetal);A.position.set(T*a,4.1*a,(p+.06)*a),s.add(A);const C=new N(new G(g*a,h*a,.055*a),n.closetDoorUpper);C.position.set(x*a,(l+h/2)*a,p*a),C.castShadow=!0,C.receiveShadow=!0,s.add(C);const y=new N(new G(.04*a,.48*a,.065*a),n.brushedMetal);y.position.set(T*a,(l+.42)*a,(p+.06)*a),s.add(y)}return s}function Qs(i,t,e,n){const s=new Bt,o=new N(new G(.06*a,(t-e*2)*a,(i-e*2)*a),n.glass);o.position.y=t/2*a,s.add(o);const r=new N(new G(.14*a,e*a,i*a),n.darkMetal);r.position.y=(t-e/2)*a,s.add(r);const c=new N(new G(.14*a,e*a,i*a),n.darkMetal);c.position.y=e/2*a,s.add(c);for(const l of[-1,1]){const h=new N(new G(.14*a,t*a,e*a),n.darkMetal);h.position.set(0,t/2*a,l*(i/2-e/2)*a),s.add(h)}return s}function Kg({x:i,zStart:t,zEnd:e,height:n,baseY:s,mats:o}){const r=new Bt,c=e-t,l=c/4,h=.14,u=.14,d=new N(new G(.5*a,.08*a,c*a),o.darkMetal);d.position.set(i*a,(s+.04)*a,(t+e)/2*a),r.add(d);const f=new N(new G(.5*a,.14*a,c*a),o.darkMetal);f.position.set(i*a,(s+n-.07)*a,(t+e)/2*a),r.add(f);const m=Qs(l,n-.14,h,o);m.position.set((i-u/2)*a,(s+.06)*a,(t+l/2)*a),r.add(m);const v=Qs(l,n-.14,h,o);v.position.set((i-u/2)*a,(s+.06)*a,(e-l/2)*a),r.add(v);const _=Qs(l+.12,n-.14,h,o),g=t+l*1.5,p=t+l*.52;_.position.set((i+u/2)*a,(s+.06)*a,g*a),r.add(_);const E=Qs(l+.12,n-.14,h,o),x=t+l*2.5,M=e-l*.52;E.position.set((i+u/2)*a,(s+.06)*a,x*a),r.add(E);for(const[T,A]of[[_,1],[E,-1]]){const C=new N(new G(.24*a,1.4*a,.05*a),o.brushedMetal);C.position.set(0,3.6*a,A*(l/2-.25)*a),T.add(C)}const D=[];for(const T of[_,E])T.traverse(A=>{A.isMesh&&(A.userData.action="toggleBalcony",D.push(A))});return{group:r,clickable:D,slideNorth:_,slideSouth:E,northClosedZ:g,northOpenZ:p,southClosedZ:x,southOpenZ:M}}function $g(i,t){const e=new Bt,n=_e.first,s=Nt.balconyX+.25,o=Nt.masterWallX-.165,r=.25,c=Nt.masterSouthZ-.25,l=o-s,h={wood:new ft({color:9134656,roughness:.56}),woodDark:new ft({color:6768173,roughness:.6}),darkMetal:new ft({color:2237995,roughness:.42,metalness:.68}),brushedMetal:new ft({color:12765391,roughness:.26,metalness:.86}),closetCarcass:new ft({color:6047286,roughness:.65}),closetTrim:new ft({color:15131355,roughness:.88}),closetDoor:new ft({color:14867924,roughness:.62}),closetDoorUpper:new ft({color:14275529,roughness:.68}),glass:new xa({color:8963294,transparent:!0,opacity:.24,roughness:.08,metalness:0,depthWrite:!1,side:Xe})},u=3.5,d=1.65,f=3.4,m=Zc({width:u,depth:d,height:f,mats:h});m.position.set(8.27*a,n*a,r*a),e.add(m);const v=Zc({width:u,depth:d,height:f,mats:h});v.position.set(23.81*a,n*a,r*a),e.add(v);const _=2.2,g=Zg({width:l,depth:_,height:ht.ceilingHeight,mats:h});g.position.set((s+o)/2*a,n*a,c*a),g.rotation.y=Math.PI,e.add(g),t.first.push({minX:s,maxX:o,minZ:c-_,maxZ:c});const p=.4,E=16.05,x=(E-p)/4,M=p+x,D=E-x,T=Kg({x:Nt.balconyX,zStart:p,zEnd:E,height:ht.ceilingHeight-.6,baseY:n,mats:h});e.add(T.group);const A={minX:Nt.balconyX-.25,maxX:Nt.balconyX+.25,minZ:M,maxZ:D};t.first.push(A),t.first.push({minX:Nt.balconyX-.25,maxX:Nt.balconyX+.25,minZ:p,maxZ:M}),t.first.push({minX:Nt.balconyX-.25,maxX:Nt.balconyX+.25,minZ:D,maxZ:E}),i.add(e);let C=!1,y=0;return{clickable:T.clickable,get isOpen(){return C},toggleBalcony(){C=!C;const S=t.first.indexOf(A);return C&&S!==-1?t.first.splice(S,1):!C&&S===-1&&t.first.push(A),C},update(S){const L=C?1:0;Math.abs(y-L)<.001?y=L:y=cs.lerp(y,L,Math.min(1,S*6));const U=cs.lerp(T.northClosedZ,T.northOpenZ,y),F=cs.lerp(T.southClosedZ,T.southOpenZ,y);T.slideNorth.position.z=U*a,T.slideSouth.position.z=F*a}}}function jg({width:i,depth:t,height:e,mats:n}){const s=new Bt,o=.24,r=.14,c=.11,l=e-o-c,h=new N(new G((i-.1)*a,o*a,(t-r)*a),n.darkMetal);h.position.set(0,o/2*a,(t-r)/2*a),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const u=new N(new G(i*a,l*a,(t-.05)*a),n.wood);u.position.set(0,(o+l/2)*a,(t-.05)/2*a),u.castShadow=!0,u.receiveShadow=!0,s.add(u);const d=new N(new G((i+.06)*a,c*a,(t+.06)*a),n.woodDark);d.position.set(0,(e-c/2)*a,(t/2+.02)*a),d.castShadow=!0,d.receiveShadow=!0,s.add(d);const f=6,m=.05,v=(i-m*(f+1))/f,_=l-.1,g=o+l/2;for(let p=0;p<f;p++){const E=-i/2+m+v/2+p*(v+m),x=new N(new G(v*a,_*a,.05*a),n.woodDark);x.position.set(E*a,g*a,(t-.01)*a),s.add(x);const M=p%2===0?1:-1,D=E+M*(v/2-.18),T=new N(new G(.04*a,.55*a,.06*a),n.brushedMetal);T.position.set(D*a,(g+.2)*a,(t+.045)*a),s.add(T)}return s}function Jg(i){const t=new Bt,e=new Mo(1.75*a,32,24),n=e.attributes.position,s=new I;for(let c=0;c<n.count;c++){s.fromBufferAttribute(n,c);const l=s.x/(1.75*a),h=s.y/(1.75*a),u=s.z/(1.75*a),d=h<0?1.06-h*.08:1.06-h*.28;let f=s.x*d,m=s.z*(h<0?1.12:.98),v=s.y*.78;h<-.55&&(v=-.55*1.75*a*.78+(h+.55)*.18*a),h>0&&(m-=h*.42*a,u>-.1?v-=h*Math.max(0,u+.1)*.58*a:v+=h*Math.abs(u+.1)*.38*a);const _=Math.sin(Math.atan2(u,l)*5+h*3)*.025*a;f+=l*_,m+=u*_,n.setXYZ(c,f,v,m)}e.computeVertexNormals(),e.computeBoundingBox();const o=e.boundingBox.min.y,r=new N(e,i.beanBag);return r.position.y=-o,r.castShadow=!0,r.receiveShadow=!0,t.add(r),t}function Qg(i){const t=new Bt,e=_e.first,n=(Nt.masterWallX+Nt.eastWallX)/2,s=.25,o={wood:new ft({color:9134656,roughness:.56}),woodDark:new ft({color:6768173,roughness:.6}),darkMetal:new ft({color:2237995,roughness:.42,metalness:.68}),brushedMetal:new ft({color:12765391,roughness:.26,metalness:.86}),beanBag:new ft({color:10116424,roughness:.96,metalness:0})},r=jg({width:13.4,depth:1.65,height:2.7,mats:o});r.position.set(n*a,e*a,s*a),t.add(r);const c=Jg(o);return c.position.set(30.8*a,e*a,4.8*a),c.rotation.y=.55,t.add(c),i.add(t),t}function ta(i,t,e){const n=i/2,s=t/2,o=new Ln;return o.moveTo(-n+e,-s),o.lineTo(n-e,-s),o.quadraticCurveTo(n,-s,n,-s+e),o.lineTo(n,s-e),o.quadraticCurveTo(n,s,n-e,s),o.lineTo(-n+e,s),o.quadraticCurveTo(-n,s,-n,s-e),o.lineTo(-n,-s+e),o.quadraticCurveTo(-n,-s,-n+e,-s),o}function Kc({length:i,depth:t,height:e,doors:n,mats:s,includeBacksplash:o=!0}){const r=new Bt,c=.28,l=.16,h=.12,u=e-c-h,d=new N(new G(i*a,c*a,(t-l)*a),s.darkMetal);d.position.set(0,c/2*a,(t-l)/2*a),d.receiveShadow=!0,r.add(d);const f=new N(new G(i*a,u*a,(t-.06)*a),s.wood);f.position.set(0,(c+u/2)*a,(t-.06)/2*a),f.castShadow=!0,f.receiveShadow=!0,r.add(f);const m=.05,v=(i-m*(n+1))/n,_=u-.1,g=c+u/2;for(let E=0;E<n;E++){const x=-i/2+m+v/2+E*(v+m),M=new N(new G(v*a,_*a,.05*a),s.woodDark);M.position.set(x*a,g*a,(t-.02)*a),r.add(M);const D=new N(new G(.45*a,.035*a,.055*a),s.chrome);D.position.set(x*a,(c+u-.22)*a,(t+.035)*a),r.add(D)}const p=new N(new G((i+.04)*a,h*a,(t+.08)*a),s.stone);if(p.position.set(0,(e-h/2)*a,(t/2+.03)*a),p.castShadow=!0,p.receiveShadow=!0,r.add(p),o){const E=new N(new G(i*a,.35*a,.06*a),s.stone);E.position.set(0,(e+.175)*a,.03*a),r.add(E)}return r}function t_({length:i,depth:t,height:e,doors:n,mats:s}){const o=new Bt,r=new N(new G(i*a,e*a,(t-.05)*a),s.upperCab);r.position.set(0,e/2*a,(t-.05)/2*a),r.castShadow=!0,r.receiveShadow=!0,o.add(r);const c=.05,l=(i-c*(n+1))/n;for(let h=0;h<n;h++){const u=-i/2+c+l/2+h*(l+c),d=new N(new G(l*a,(e-.08)*a,.045*a),s.upperCabDoor);d.position.set(u*a,e/2*a,(t-.01)*a),o.add(d);const f=new N(new G(.42*a,.03*a,.05*a),s.chrome);f.position.set(u*a,.22*a,(t+.035)*a),o.add(f)}return o}function e_(i){const t=new Bt,e=3.1,n=2.55,s=6.3,o=new N(new G(e*a,s*a,(n-.22)*a),i.darkMetal);o.position.set(0,s/2*a,(n-.22)/2*a),o.castShadow=!0,o.receiveShadow=!0,t.add(o);const r=1.95,c=new N(new G((e-.06)*a,r*a,.2*a),i.stainless);c.position.set(0,(r/2+.08)*a,(n-.1)*a),c.castShadow=!0,t.add(c);const l=new N(new G(2.1*a,.06*a,.1*a),i.chrome);l.position.set(0,(r-.12)*a,(n+.07)*a),t.add(l);const h=s-r-.18,u=(e-.12)/2,d=r+.14+h/2;for(const m of[-1,1]){const v=m*(u/2+.03),_=new N(new G(u*a,h*a,.2*a),i.stainless);_.position.set(v*a,d*a,(n-.1)*a),_.castShadow=!0,t.add(_);const g=new N(new G(.06*a,1.9*a,.1*a),i.chrome);g.position.set(m*.18*a,(d-.25)*a,(n+.07)*a),t.add(g)}const f=new N(new G(.58*a,.95*a,.06*a),i.matteDark);return f.position.set(-.82*a,(d-.5)*a,(n-.01)*a),t.add(f),t}function n_(i){const t=new Bt,e=new N(new G(2.7*a,.04*a,1.65*a),i.stainless);e.position.y=.01*a,t.add(e);const n=new N(new G(2.45*a,.05*a,1.38*a),i.sinkInterior);n.position.y=.02*a,t.add(n);const s=new N(new G(.08*a,.06*a,1.38*a),i.stainless);s.position.y=.025*a,t.add(s);for(const l of[-.6,.6]){const h=new N(new fe(.09*a,.09*a,.02*a,14),i.chrome);h.position.set(l*a,.05*a,0),t.add(h)}const o=new N(new fe(.045*a,.055*a,.9*a,14),i.chrome);o.position.set(0,.45*a,-.92*a),o.castShadow=!0,t.add(o);const r=new _a(new I(0,.88*a,-.92*a),new I(0,1.45*a,-.52*a),new I(0,.98*a,-.18*a)),c=new N(new _s(r,20,.038*a,10,!1),i.chrome);return c.castShadow=!0,t.add(c),t}function i_(i){const t=new Bt,e=new N(new G(2.6*a,.05*a,1.8*a),i.glassBlack);e.position.set(0,3.025*a,1.18*a),t.add(e);for(const l of[-.65,.65])for(const h of[.76,1.56]){const u=new N(new va(.22*a,.28*a,24),i.burnerRing);u.rotation.x=-Math.PI/2,u.position.set(l*a,3.055*a,h*a),t.add(u)}const n=new N(new G(2.45*a,2.15*a,.08*a),i.stainless);n.position.set(0,1.55*a,2.31*a),t.add(n);const s=new N(new G(1.95*a,1.35*a,.04*a),i.glassBlack);s.position.set(0,1.42*a,2.35*a),t.add(s);const o=new N(new G(1.8*a,.06*a,.12*a),i.chrome);o.position.set(0,2.26*a,2.41*a),t.add(o);const r=new N(new G(2.9*a,.35*a,1.9*a),i.stainless);r.position.set(0,5.68*a,.95*a),r.castShadow=!0,t.add(r);const c=new N(new G(1*a,4.15*a,.95*a),i.stainless);return c.position.set(0,7.93*a,.48*a),c.castShadow=!0,t.add(c),t}function s_(i){const t=new Bt,e=1.5;for(const c of[-1,1])for(const l of[-1,1]){const h=new N(new fe(.055*a,.036*a,e*a,10),i.darkMetal);h.position.set(c*.62*a,e/2*a,l*.58*a),h.rotation.z=c*-.07,h.rotation.x=l*.07,h.castShadow=!0,t.add(h)}const n=new Je(ta(1.52*a,1.44*a,.18*a),{depth:.14*a,bevelEnabled:!0,bevelThickness:.04*a,bevelSize:.04*a,bevelSegments:2});n.rotateX(-Math.PI/2);const s=new N(n,i.chairFabric);s.position.y=(e-.04)*a,s.castShadow=!0,s.receiveShadow=!0,t.add(s);for(const c of[-1,1]){const l=new N(new fe(.038*a,.045*a,1.1*a,10),i.darkMetal);l.position.set(c*.52*a,(e+.55)*a,-.68*a),l.rotation.x=-.14,l.castShadow=!0,t.add(l)}const o=new Je(ta(1.58*a,.62*a,.14*a),{depth:.08*a,bevelEnabled:!0,bevelThickness:.025*a,bevelSize:.025*a,bevelSegments:2}),r=new N(o,i.wood);return r.position.set(0,(e+1.08)*a,-.78*a),r.rotation.x=-.14,r.castShadow=!0,t.add(r),t}function o_(i){const t=new Bt,e=5.6,n=3.2,s=2.5,o=.14,r=new Je(ta(e*a,n*a,.22*a),{depth:(o-.03)*a,bevelEnabled:!0,bevelThickness:.015*a,bevelSize:.015*a,bevelSegments:2});r.rotateX(-Math.PI/2);const c=new N(r,i.wood);c.position.y=(s-o+.015)*a,c.castShadow=!0,c.receiveShadow=!0,t.add(c);const l=new N(new G((e-1)*a,.18*a,(n-.9)*a),i.darkMetal);l.position.y=(s-o-.09)*a,t.add(l);const h=s-o;for(const d of[-1,1])for(const f of[-1,1]){const m=new N(new fe(.11*a,.065*a,h*a,14),i.woodDark);m.position.set(d*(e/2-.55)*a,h/2*a,f*(n/2-.48)*a),m.rotation.z=d*-.08,m.rotation.x=f*.08,m.castShadow=!0,m.receiveShadow=!0,t.add(m)}const u=[{x:-1.35,z:-1.95,rot:.06},{x:1.35,z:-1.95,rot:-.08},{x:-1.35,z:1.95,rot:Math.PI-.05},{x:1.35,z:1.95,rot:Math.PI+.09}];for(const d of u){const f=s_(i);f.position.set(d.x*a,0,d.z*a),f.rotation.y=d.rot,t.add(f)}return t}function r_(i){const t=new Bt,e=_e.ground,n=.25,s=Nt.eastWallX-.165,o={wood:new ft({color:9134656,roughness:.52,metalness:.04}),woodDark:new ft({color:6768173,roughness:.58,metalness:.04}),stone:new ft({color:15460578,roughness:.3,metalness:.05}),upperCab:new ft({color:14933717,roughness:.7}),upperCabDoor:new ft({color:14275529,roughness:.65}),darkMetal:new ft({color:2237995,roughness:.45,metalness:.65}),matteDark:new ft({color:1974823,roughness:.7}),stainless:new ft({color:13160406,roughness:.28,metalness:.85}),sinkInterior:new ft({color:9344927,roughness:.35,metalness:.8}),chrome:new ft({color:14015456,roughness:.18,metalness:.92}),glassBlack:new ft({color:1185049,roughness:.08,metalness:.55}),burnerRing:new mi({color:5791848,side:Xe}),chairFabric:new ft({color:6121070,roughness:.92})},r=e_(o);r.position.set(24.35*a,e*a,n*a),t.add(r);const c=s-26,l=Kc({length:c,depth:2.3,height:3,doors:6,mats:o});l.position.set((26+c/2)*a,e*a,n*a),t.add(l);const h=i_(o);h.position.set(27.6*a,e*a,n*a),t.add(h);const u=n_(o);u.position.set(33*a,(e+3)*a,(n+1.25)*a),t.add(u);const d=9.8-2.55,f=Kc({length:d,depth:2.3,height:3,doors:3,mats:o});f.position.set(s*a,e*a,(2.55+d/2)*a),f.rotation.y=-Math.PI/2,t.add(f);const m=t_({length:6.8,depth:1.15,height:3,doors:4,mats:o});m.position.set(s*a,(e+4.9)*a,6.2*a),m.rotation.y=-Math.PI/2,t.add(m);const v=o_(o);return v.position.set(29.2*a,e*a,8.4*a),t.add(v),i.add(t),t}function Ji(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function sn(i,t=!0){return i.wrapS=ai,i.wrapT=ai,t&&(i.colorSpace=ze),i.anisotropy=8,i}function a_(){const t=Ji(11),e=document.createElement("canvas"),n=document.createElement("canvas");e.width=n.width=512,e.height=n.height=512;const s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#f2ede4",s.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512);for(let u=0;u<650;u++){const d=t()*512,f=t()*512,m=10+t()*34,v=(t()-.5)*10,_=.04+t()*.05;s.fillStyle=v>0?`rgba(255,252,246,${_})`:`rgba(185,176,162,${_})`,s.beginPath(),s.arc(d,f,m,0,Math.PI*2),s.fill();const g=Math.floor(128+v*3);o.fillStyle=`rgba(${g},${g},${g},0.08)`,o.beginPath(),o.arc(d,f,m*.7,0,Math.PI*2),o.fill()}const r=s.getImageData(0,0,512,512),c=o.getImageData(0,0,512,512);for(let u=0;u<r.data.length;u+=4){const d=(t()-.5)*6;r.data[u]=Math.min(255,Math.max(0,r.data[u]+d)),r.data[u+1]=Math.min(255,Math.max(0,r.data[u+1]+d)),r.data[u+2]=Math.min(255,Math.max(0,r.data[u+2]+d));const f=Math.min(255,Math.max(0,c.data[u]+d*2.2));c.data[u]=c.data[u+1]=c.data[u+2]=f}s.putImageData(r,0,0),o.putImageData(c,0,0);const l=sn(new He(e),!0),h=sn(new He(n),!1);return new ft({map:l,bumpMap:h,bumpScale:.004,roughness:.92,metalness:0})}function c_(){const t=Ji(29),e=document.createElement("canvas"),n=document.createElement("canvas");e.width=n.width=512,e.height=n.height=512;const s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#d8d0c3",s.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512);for(let u=0;u<512;u+=64)s.fillStyle=u%128===0?"rgba(255,250,242,0.06)":"rgba(130,120,108,0.05)",s.fillRect(0,u,512,64);for(let u=0;u<1200;u++){const d=t()*512,f=t()*512,m=4+t()*20,v=t()>.5;s.fillStyle=v?"rgba(246,241,232,0.07)":"rgba(128,118,105,0.08)",s.beginPath(),s.arc(d,f,m,0,Math.PI*2),s.fill();const _=v?165:92;o.fillStyle=`rgba(${_},${_},${_},0.12)`,o.beginPath(),o.arc(d,f,m*.5,0,Math.PI*2),o.fill()}const r=s.getImageData(0,0,512,512),c=o.getImageData(0,0,512,512);for(let u=0;u<r.data.length;u+=4){const d=(t()-.5)*14;r.data[u]=Math.min(255,Math.max(0,r.data[u]+d)),r.data[u+1]=Math.min(255,Math.max(0,r.data[u+1]+d)),r.data[u+2]=Math.min(255,Math.max(0,r.data[u+2]+d));const f=Math.min(255,Math.max(0,c.data[u]+d*3));c.data[u]=c.data[u+1]=c.data[u+2]=f}s.putImageData(r,0,0),o.putImageData(c,0,0),s.strokeStyle="rgba(110,102,92,0.2)",s.lineWidth=2,o.strokeStyle="rgba(40,40,40,0.45)",o.lineWidth=2;for(let u=0;u<512;u+=256)s.beginPath(),s.moveTo(0,u+1),s.lineTo(512,u+1),s.stroke(),o.beginPath(),o.moveTo(0,u+1),o.lineTo(512,u+1),o.stroke();const l=sn(new He(e),!0),h=sn(new He(n),!1);return new ft({map:l,bumpMap:h,bumpScale:.012,roughness:.94,metalness:0})}function l_(){const t=Ji(73),e=document.createElement("canvas"),n=document.createElement("canvas"),s=document.createElement("canvas");e.width=n.width=s.width=1024,e.height=n.height=s.height=1024;const o=e.getContext("2d"),r=n.getContext("2d"),c=s.getContext("2d"),l=12,h=1024/l;o.fillStyle="#9c7550",o.fillRect(0,0,1024,1024),r.fillStyle="#b4b4b4",r.fillRect(0,0,1024,1024),c.fillStyle="#7e7e7e",c.fillRect(0,0,1024,1024);for(let m=0;m<l;m++){const v=m*h,_=2,g=m*317%1024,p=[];for(let x=0;x<_;x++){const M=(g+x*(1024/_))%1024;p.push({xStart:M,len:1024/_})}const E=(x,M,D)=>{const T=176+D,A=136+Math.floor(D*.8),C=96+Math.floor(D*.62);o.fillStyle=`rgb(${T},${A},${C})`,o.fillRect(x,v,M,h);const y=Math.floor(110+(t()-.5)*32);c.fillStyle=`rgb(${y},${y},${y})`,c.fillRect(x,v,M,h);const S=46;for(let L=0;L<S;L++){const U=v+t()*h,F=t()>.35,k=.04+t()*.09;o.strokeStyle=F?`rgba(74,48,26,${k})`:`rgba(222,190,148,${k*.85})`,o.lineWidth=.8+t()*1.8,o.beginPath(),o.moveTo(x,U);const q=1.5+t()*4,W=.008+t()*.015,$=t()*Math.PI*2;for(let ut=x+32;ut<=x+M;ut+=32)o.lineTo(ut,U+Math.sin(ut*W+$)*q);o.stroke();const X=F?150:196;r.strokeStyle=`rgba(${X},${X},${X},0.12)`,r.lineWidth=1,r.beginPath(),r.moveTo(x,U),r.lineTo(x+M,U+Math.sin($)*2),r.stroke()}o.fillStyle="rgba(58,38,22,0.52)",o.fillRect(x,v,2,h),r.fillStyle="#383838",r.fillRect(x,v,3,h)};for(const x of p){const M=Math.floor((t()-.5)*34);if(x.xStart+x.len<=1024)E(x.xStart,x.len,M);else{const D=1024-x.xStart;E(x.xStart,D,M),E(0,x.len-D,M)}}o.fillStyle="rgba(54,35,20,0.48)",o.fillRect(0,v,1024,2.5),o.fillStyle="rgba(230,202,165,0.16)",o.fillRect(0,v+2.5,1024,1.5),r.fillStyle="#303030",r.fillRect(0,v,1024,3),c.fillStyle="#cfcfcf",c.fillRect(0,v,1024,3)}const u=sn(new He(e),!0),d=sn(new He(n),!1),f=sn(new He(s),!1);return{map:u,bumpMap:d,roughnessMap:f}}function h_(){const t=Ji(101),e=document.createElement("canvas"),n=document.createElement("canvas");e.width=n.width=512,e.height=n.height=512;const s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#b4b8b9",s.fillRect(0,0,512,512),o.fillStyle="#404040",o.fillRect(0,0,512,512);const r=2,c=512/r,l=5;for(let h=0;h<r;h++)for(let u=0;u<r;u++){const d=Math.floor((t()-.5)*14);s.fillStyle=`rgb(${214+d},${222+d},${224+d})`,s.fillRect(u*c+l/2,h*c+l/2,c-l,c-l),o.fillStyle="#c8c8c8",o.fillRect(u*c+l/2,h*c+l/2,c-l,c-l);for(let f=0;f<180;f++){const m=u*c+l+t()*(c-l*2),v=h*c+l+t()*(c-l*2),_=1+t()*5;s.fillStyle=t()>.5?"rgba(255,255,255,0.08)":"rgba(130,145,150,0.08)",s.beginPath(),s.arc(m,v,_,0,Math.PI*2),s.fill()}}return{map:sn(new He(e),!0),bumpMap:sn(new He(n),!1)}}function u_(){const t=Ji(211),e=document.createElement("canvas"),n=document.createElement("canvas");e.width=n.width=512,e.height=n.height=512;const s=e.getContext("2d"),o=n.getContext("2d"),r=8,c=512/r;s.fillStyle="#3b2e23",s.fillRect(0,0,512,512),o.fillStyle="#202020",o.fillRect(0,0,512,512);for(let l=0;l<r;l++){const h=l*c+4,u=c-8,d=Math.floor((t()-.5)*20);s.fillStyle=`rgb(${138+d},${108+Math.floor(d*.8)},${80+Math.floor(d*.6)})`,s.fillRect(0,h,512,u),o.fillStyle="#c4c4c4",o.fillRect(0,h,512,u);for(let f=0;f<16;f++)s.fillStyle=t()>.4?"rgba(60,40,22,0.12)":"rgba(200,170,135,0.08)",s.fillRect(0,h+t()*u,512,1.5)}return{map:sn(new He(e),!0),bumpMap:sn(new He(n),!1)}}function d_(){const t=Ji(307),e=document.createElement("canvas");e.width=e.height=512;const n=e.getContext("2d");n.fillStyle="#a8b89b",n.fillRect(0,0,512,512);for(let o=0;o<4500;o++){const r=t()*512,c=t()*512,l=t()>.45;n.fillStyle=l?"rgba(190,206,174,0.22)":"rgba(116,136,102,0.22)",n.fillRect(r,c,2+t()*3,2+t()*6)}const s=sn(new He(e),!0);return s.repeat.set(22,22),new ft({map:s,roughness:.98,metalness:0})}function $c(i,t,e,n,s=8){const o=i.attributes.position,r=i.attributes.normal,c=i.attributes.uv;for(let l=0;l<o.count;l++){const h=Math.abs(r.getX(l)),u=Math.abs(r.getY(l)),d=o.getX(l)/.3048,f=o.getY(l)/.3048,m=o.getZ(l)/.3048;let v=0,_=0;u>.5?(v=(d+t/2)/s,_=(m+n/2)/s):h>.5?(v=(m+n/2)/s,_=(f+e/2)/s):(v=(d+t/2)/s,_=(f+e/2)/s),c.setXY(l,v,_)}c.needsUpdate=!0}function f_(){const i=a_(),t=c_(),e=l_(),n=h_(),s=u_();return{wallInterior:i,wallExterior:t,woodFloorTex:e,makeWoodFloorMat:(l=1,h=1)=>{const u=e.map.clone(),d=e.bumpMap.clone(),f=e.roughnessMap.clone();return u.needsUpdate=d.needsUpdate=f.needsUpdate=!0,u.repeat.set(l,h),d.repeat.set(l,h),f.repeat.set(l,h),new ft({map:u,bumpMap:d,bumpScale:.008,roughnessMap:f,roughness:.72,metalness:.02})},makeTileMat:(l=1,h=1)=>{const u=n.map.clone(),d=n.bumpMap.clone();return u.needsUpdate=d.needsUpdate=!0,u.repeat.set(l,h),d.repeat.set(l,h),new ft({map:u,bumpMap:d,bumpScale:.008,roughness:.65,metalness:.03})},makeDeckMat:(l=1,h=1)=>{const u=s.map.clone(),d=s.bumpMap.clone();return u.needsUpdate=d.needsUpdate=!0,u.repeat.set(l,h),d.repeat.set(l,h),new ft({map:u,bumpMap:d,bumpScale:.015,roughness:.85,metalness:0})},grass:d_(),baseboard:new ft({color:6047284,roughness:.58,metalness:.04}),doorFrame:new ft({color:4535592,roughness:.55,metalness:.05}),fascia:new ft({color:2962490,roughness:.55,metalness:.35}),roofTop:new ft({color:13157306,roughness:.96}),ceiling:new ft({color:16184302,roughness:.95})}}function $e(i,t,e,n,s,o,r=7.5){const c=document.createElement("canvas");c.width=512,c.height=256;const l=c.getContext("2d"),h=16,u=28,d=c.width-h*2,f=c.height-h*2;l.fillStyle="rgba(20, 32, 40, 0.72)",l.beginPath(),l.moveTo(h+u,h),l.lineTo(h+d-u,h),l.quadraticCurveTo(h+d,h,h+d,h+u),l.lineTo(h+d,h+f-u),l.quadraticCurveTo(h+d,h+f,h+d-u,h+f),l.lineTo(h+u,h+f),l.quadraticCurveTo(h,h+f,h,h+f-u),l.lineTo(h,h+u),l.quadraticCurveTo(h,h,h+u,h),l.closePath(),l.fill(),l.strokeStyle="rgba(255, 255, 255, 0.35)",l.lineWidth=4,l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle="#f8f5ef",l.font="bold 42px system-ui, -apple-system, sans-serif",l.fillText(i,c.width/2,74),l.fillStyle="#ffd59a",l.font="bold 50px system-ui, -apple-system, sans-serif",l.fillText(t,c.width/2,138),e&&(l.fillStyle="rgba(235, 240, 244, 0.85)",l.font="600 30px system-ui, -apple-system, sans-serif",l.fillText(e,c.width/2,194));const m=new He(c);m.colorSpace=ze,m.anisotropy=4;const v=new mi({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),_=new N(new gi(r*a,r/2*a),v);return _.rotation.x=-Math.PI/2,_.position.set(n*a,s*a,o*a),_}function Ii(i,t,e,n,s,o,r=2044992){const c=[new I(t*a,o*a,(n+s)/2*a),new I(e*a,o*a,(n+s)/2*a),new I((t+e)/2*a,o*a,n*a),new I((t+e)/2*a,o*a,s*a)],l=new Ge().setFromPoints(c),h=new lo({color:r,transparent:!0,opacity:.42});i.add(new Tl(l,h))}function p_(i,t){const e=new Bt,n=new Bt,s=_e.ground+.04,o=_e.first+.06;return e.add($e("Living / Kitchen / Dining","39.6 × 23.5 ft","930 sq ft clear",20,s,18,9)),Ii(e,.35,39.75,.35,23.65,s-.01),e.add($e("Living Zone","18 × 23.5 ft","423 sq ft",9.2,s,19.2,6.2)),e.add($e("Kitchen / Dining","21.8 × 23.5 ft","512 sq ft",29.2,s,12.6,6.4)),e.add($e("Washroom (Full)","13.6 × 23.5 ft","319 sq ft clear",46.8,s,12.6,6.2)),Ii(e,40.25,53.65,.35,23.65,s-.01),e.add($e("Shower","6.8 × 6.3 ft","43 sq ft",43.6,s,3.8,4.4)),e.add($e("Bathtub","6.8 × 6.3 ft","42 sq ft",50.4,s,5.1,4.4)),e.add($e("WC","3.6 × 5.3 ft","19 sq ft",52,s,20.6,3.1)),n.add($e("Master Bedroom","19.6 × 18.0 ft","353 sq ft clear",16,o,11.8,7.6)),Ii(n,6.35,25.75,.35,18.15,o-.01),n.add($e("Side Balcony","6 × 24 ft","144 sq ft",3,o,11.5,4.8)),n.add($e("Front Balcony","20 × 5.5 ft","110 sq ft",16,o,21.25,6.2)),n.add($e("Open Hall / Landing","13.7 × 23.5 ft","321 sq ft clear",33,o,10.2,6.8)),Ii(n,26.25,39.75,.35,23.65,o-.01),n.add($e("Guest Room","13.6 × 11.6 ft","157 sq ft clear",47,o,9.2,6.4)),Ii(n,40.25,53.65,.35,11.75,o-.01),n.add($e("Office","13.6 × 11.6 ft","157 sq ft clear",47,o,16.2,6.4)),Ii(n,40.25,53.65,12.25,23.65,o-.01),e.visible=!1,n.visible=!1,i.add(e),t.add(n),{setVisible(r){e.visible=r,n.visible=r}}}const ge=f_(),Dt={wall:ge.wallInterior,wallExt:ge.wallExterior,wallEdge:new lo({color:9275778,transparent:!0,opacity:.25}),floorGround:ge.makeWoodFloorMat(40/8,24/8),floorWet:ge.makeTileMat(14/4,24/4),floorFirst:(()=>{const i=1/(8*a);return ge.makeWoodFloorMat(i,i)})(),floorBalconySide:ge.makeDeckMat(6/4,24/4),floorBalconyFront:ge.makeDeckMat(20/4,5.5/4),slabEdge:ge.wallExterior,glass:new xa({color:8173782,transparent:!0,opacity:.26,roughness:.08,metalness:0,depthWrite:!1,side:Xe}),frame:new ft({color:2896697,roughness:.45,metalness:.55}),doorLeaf:new ft({color:12163704,roughness:.65}),block:new ft({color:14273459,roughness:.85}),blockEdge:new lo({color:9404520,transparent:!0,opacity:.45}),stairTread:new ft({color:11700062,roughness:.55}),yard:ge.grass,roof:ge.roofTop,ruler:new mi({color:12730671})},Wl={"g-north":["-z"],"g-south":["+z"],"g-west":["-x"],"g-east":["+x"],"f-north":["-z"],"f-south":["+z"],"f-master-south":["+z"],"f-east":["+x"],"f-balcony-wall":["-x"],"f-landing-west":["-x"]};function m_(i){const t=Wl[i];return t?[t.includes("+x")?Dt.wallExt:Dt.wall,t.includes("-x")?Dt.wallExt:Dt.wall,Dt.wallExt,Dt.wall,t.includes("+z")?Dt.wallExt:Dt.wall,t.includes("-z")?Dt.wallExt:Dt.wall]:Dt.wall}function kt(i,t,e,n,s,o,r,c,l=Dt.wallEdge){const h=new G(t*a,e*a,n*a),u=new N(h,c);u.position.set(s*a,o*a,r*a);const d=c===Dt.glass;if(u.castShadow=!d,u.receiveShadow=!d,i.add(u),l){const f=new Ku(h),m=new Tl(f,l);u.add(m)}return u}function ri(i,t,e,n,s,o){i[t].push({minX:e,maxX:n,minZ:s,maxZ:o})}function jc(i,t,e,n,s){const o=ht.ceilingHeight,r=s.thickness,c=[...s.openings||[]].sort((_,g)=>_.from-g.from),l=m_(s.id),h=Wl[s.id]||[],u=.38,d=.06,f=(_,g)=>{const p=g-_;if(p<=.05)return;const E=(_+g)/2,x=n+u/2;s.axis==="x"?(h.includes("+z")||kt(i,p,u,d,E,x,s.pos+r/2+d/2,ge.baseboard,null),h.includes("-z")||kt(i,p,u,d,E,x,s.pos-r/2-d/2,ge.baseboard,null)):(h.includes("+x")||kt(i,d,u,p,s.pos+r/2+d/2,x,E,ge.baseboard,null),h.includes("-x")||kt(i,d,u,p,s.pos-r/2-d/2,x,E,ge.baseboard,null))},m=(_,g,p,E,x)=>{const M=g-_,D=E-p;if(M<=.001||D<=.001)return;const T=(_+g)/2,A=n+(p+E)/2;if(s.axis==="x"){const C=new G(M*a,D*a,r*a);$c(C,M,D,r,8);const y=new N(C,l);y.position.set(T*a,A*a,s.pos*a),y.castShadow=!0,y.receiveShadow=!0,i.add(y),x&&ri(t,e,_,g,s.pos-r/2,s.pos+r/2)}else{const C=new G(r*a,D*a,M*a);$c(C,r,D,M,8);const y=new N(C,l);y.position.set(s.pos*a,A*a,T*a),y.castShadow=!0,y.receiveShadow=!0,i.add(y),x&&ri(t,e,s.pos-r/2,s.pos+r/2,_,g)}p<=.01&&f(_,g)};let v=s.from;for(const _ of c){_.from>v&&m(v,_.from,0,o,!0);const g=_.to-_.from,p=(_.from+_.to)/2;if(_.bottom>0&&m(_.from,_.to,0,_.bottom,!0),_.top<o&&m(_.from,_.to,_.top,o,!1),_.kind==="glass"){const E=_.top-_.bottom,x=n+(_.bottom+_.top)/2,M=.08;if(s.axis==="x")kt(i,g,E,M,p,x,s.pos,Dt.glass,null),kt(i,g,.14,.26,p,n+_.bottom+.07,s.pos,Dt.frame,null),kt(i,g,.14,.26,p,n+_.top-.07,s.pos,Dt.frame,null),kt(i,.14,E,.24,_.from+.07,x,s.pos,Dt.frame,null),kt(i,.14,E,.24,_.to-.07,x,s.pos,Dt.frame,null),g>=4.5&&kt(i,.12,E,.2,p,x,s.pos,Dt.frame,null),_.bottom>.5&&kt(i,g+.25,.1,r+.28,p,n+_.bottom-.02,s.pos,Dt.slabEdge,Dt.wallEdge),ri(t,e,_.from,_.to,s.pos-r/2,s.pos+r/2);else{if(kt(i,M,E,g,s.pos,x,p,Dt.glass,null),kt(i,.26,.14,g,s.pos,n+_.bottom+.07,p,Dt.frame,null),kt(i,.26,.14,g,s.pos,n+_.top-.07,p,Dt.frame,null),kt(i,.24,E,.14,s.pos,x,_.from+.07,Dt.frame,null),kt(i,.24,E,.14,s.pos,x,_.to-.07,Dt.frame,null),g>8){const D=Math.round(g/5.8);for(let T=1;T<D;T++){const A=_.from+g*T/D;kt(i,.16,E,.14,s.pos,x,A,Dt.frame,null)}}else g>=4.5&&kt(i,.2,E,.12,s.pos,x,p,Dt.frame,null);_.bottom>.5&&kt(i,r+.28,.1,g+.25,s.pos,n+_.bottom-.02,p,Dt.slabEdge,Dt.wallEdge),ri(t,e,s.pos-r/2,s.pos+r/2,_.from,_.to)}}else if(_.kind==="door"){const x=r+.14;s.axis==="x"?(kt(i,.14,_.top,x,_.from+.14/2,n+_.top/2,s.pos,ge.doorFrame,null),kt(i,.14,_.top,x,_.to-.14/2,n+_.top/2,s.pos,ge.doorFrame,null),kt(i,g,.14,x,p,n+_.top-.14/2,s.pos,ge.doorFrame,null)):(kt(i,x,_.top,.14,s.pos,n+_.top/2,_.from+.14/2,ge.doorFrame,null),kt(i,x,_.top,.14,s.pos,n+_.top/2,_.to-.14/2,ge.doorFrame,null),kt(i,x,.14,g,s.pos,n+_.top-.14/2,p,ge.doorFrame,null));const M=.14,D=_.top-.08,T=_.swing||1,A=n+D/2;if(_.double){const C=g/2-.08;for(const y of[_.from,_.to])s.axis==="x"?kt(i,M,D,C,y,A,s.pos+T*C/2,Dt.doorLeaf,null):kt(i,C,D,M,s.pos+T*C/2,A,y,Dt.doorLeaf,null)}else{const C=g-.15,y=_.hinge==="to"?_.to:_.from;s.axis==="x"?kt(i,M,D,C,y,A,s.pos+T*C/2,Dt.doorLeaf,null):kt(i,C,D,M,s.pos+T*C/2,A,y,Dt.doorLeaf,null)}}v=_.to}v<s.to&&m(v,s.to,0,o,!0)}function g_(i,t,e,n,s){const o=new Ln;o.moveTo(0,0),o.lineTo(ht.width*a,0),o.lineTo(ht.width*a,-24*a),o.lineTo(0,-24*a),o.closePath();const r=new po;r.absarc(ne.cx*a,-18.5*a,s*a,0,Math.PI*2,!1),o.holes.push(r);const c=new Je(o,{depth:e*a,bevelEnabled:!1,curveSegments:48});c.rotateX(-Math.PI/2);const l=new N(c,[n,Dt.slabEdge]);return l.position.y=t*a,l.receiveShadow=!0,l.castShadow=!0,i.add(l),l}function __(i){const t=_e.first,e=t/ne.steps,n=ne.sweep/ne.steps,s=.14,o=t+3.5,r=new fe(ne.poleRadius*a,ne.poleRadius*a,o*a,24),c=new N(r,Dt.frame);c.position.set(ne.cx*a,o/2*a,ne.cz*a),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const l=[];for(let T=0;T<ne.steps;T++){const A=ne.startAngle+T*n,C=A+n*1.04,y=(T+1)*e,S=ne.poleRadius*a,L=ne.outerRadius*a,U=new Ln;U.moveTo(Math.cos(A)*S,-Math.sin(A)*S),U.lineTo(Math.cos(A)*L,-Math.sin(A)*L),U.absarc(0,0,L,-A,-C,!0),U.lineTo(Math.cos(C)*S,-Math.sin(C)*S),U.absarc(0,0,S,-C,-A,!1);const F=new Je(U,{depth:s*a,bevelEnabled:!1,curveSegments:8});F.rotateX(-Math.PI/2);const k=new N(F,Dt.stairTread);k.position.set(ne.cx*a,(y-s)*a,ne.cz*a),k.castShadow=!0,k.receiveShadow=!0,i.add(k);const q=A+n*.5,W=ne.cx+Math.cos(q)*(ne.outerRadius-.12),$=ne.cz+Math.sin(q)*(ne.outerRadius-.12),X=3;kt(i,.08,X,.08,W,y+X/2,$,Dt.frame,null),l.push(new I(W*a,(y+X)*a,$*a))}const h=new Kr(l),u=new _s(h,64,.06*a,8,!1),d=new N(u,Dt.frame);i.add(d);const f=_e.first,m=(ne.outerRadius+.08)*a,v=3.2,_=0,g=Math.PI*2/ne.steps*1.6,p=Math.PI*2-(g-_),E=[],x=36;for(let T=0;T<=x;T++){const A=g+p*T/x,C=ne.cx*a+Math.cos(A)*m,y=ne.cz*a+Math.sin(A)*m;E.push(new I(C,(f+v)*a,y)),T%6===0&&kt(i,.08,v,.08,C/a,f+v/2,y/a,Dt.frame,null)}const M=new Kr(E),D=new N(new _s(M,48,.06*a,8,!1),Dt.frame);i.add(D)}function v_(i){const t=_e.first,e=3.3,n=3.1,s=Nt.balconyX,o=Nt.masterWallX,r=ht.depth;kt(i,.1,n,r,.05,t+n/2,r/2,Dt.glass,null),kt(i,.16,.12,r,.05,t+e,r/2,Dt.frame,null),kt(i,s,n,.1,s/2,t+n/2,.05,Dt.glass,null),kt(i,s,.12,.16,s/2,t+e,.05,Dt.frame,null),kt(i,o,n,.1,o/2,t+n/2,r-.05,Dt.glass,null),kt(i,o,.12,.16,o/2,t+e,r-.05,Dt.frame,null)}function x_(i){const e=ht.depth+3.5;kt(i,10,.06,.25,20,.03,e,Dt.ruler,null),kt(i,.18,.08,1,15,.04,e,Dt.ruler,null),kt(i,.18,.08,1,25,.04,e,Dt.ruler,null);const n=document.createElement("canvas");n.width=256,n.height=64;const s=n.getContext("2d");s.fillStyle="#c2412f",s.font="bold 40px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("10 ft",128,32);const o=new He(n),r=new N(new gi(3.2*a,.8*a),new mi({map:o,transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(20*a,.05*a,(e+1.1)*a),i.add(r)}function M_(i){const t=new Bt,e=new Bt,n=new Bt,s=new Bt,o=new Bt,r={ground:[],first:[]},c=ht.width/2,l=ht.depth/2,h=new gi(180*a,180*a),u=new N(h,Dt.yard);u.rotation.x=-Math.PI/2,u.position.set(c*a,-.05*a,l*a),u.receiveShadow=!0,i.add(u),x_(i);const d=Nt.eastWallX,f=ht.width-Nt.eastWallX;kt(t,d,.2,ht.depth,d/2,-.1,l,Dt.floorGround,null),kt(t,f,.2,ht.depth,Nt.eastWallX+f/2,-.1,l,Dt.floorWet,null);for(const T of wg)jc(t,r,"ground",_e.ground,T);for(const T of Eg){const A=T.x2-T.x1,C=T.z2-T.z1,y=Math.hypot(A,C),S=Math.atan2(C,A),L=new N(new G(y*a,T.height*a,.06*a),Dt.glass);L.position.set((T.x1+T.x2)/2*a,T.height/2*a,(T.z1+T.z2)/2*a),L.rotation.y=-S,t.add(L)}__(t);for(const T of Tg)kt(s,T.w,T.h,T.d,T.x+T.w/2,T.h/2,T.z+T.d/2,Dt.block,Dt.blockEdge);t.add(s),g_(e,ht.ceilingHeight,ht.slabThickness,Dt.floorFirst,ne.outerRadius),kt(e,Nt.balconyX,.04,ht.depth,Nt.balconyX/2,_e.first+.02,l,Dt.floorBalconySide,null);const m=Nt.masterWallX-Nt.balconyX,v=ht.depth-Nt.masterSouthZ;kt(e,m,.04,v,Nt.balconyX+m/2,_e.first+.02,Nt.masterSouthZ+v/2,Dt.floorBalconyFront,null);for(const T of bg)jc(e,r,"first",_e.first,T);v_(e),ri(r,"first",-.4,.1,0,ht.depth),ri(r,"first",0,Nt.balconyX,-.4,.1),ri(r,"first",0,Nt.masterWallX,ht.depth-.1,ht.depth+.4);for(const T of Ag)kt(o,T.w,T.h,T.d,T.x+T.w/2,_e.first+T.h/2,T.z+T.d/2,Dt.block,Dt.blockEdge);e.add(o),qg(t),r_(t),Gg(t),Dg(e),Fg(e),Qg(e);const _=$g(e,r),g=p_(t,e),p=_e.first+ht.ceilingHeight+.25,E=[ge.fascia,ge.fascia,Dt.roof,ge.ceiling,ge.fascia,ge.fascia],x=Nt.masterWallX-Nt.balconyX+.4,M=Nt.masterSouthZ+.8;kt(n,x,.55,M,Nt.balconyX-.4+x/2,p,-.4+M/2,E,null);const D=ht.width-Nt.masterWallX+.4;return kt(n,D,.55,ht.depth+.8,Nt.masterWallX+D/2,p,l,E,null),i.add(t),i.add(e),i.add(n),{groundGroup:t,firstGroup:e,roofGroup:n,groundBlocksGroup:s,firstBlocksGroup:o,colliders:r,master:_,roomDims:g}}const _i=new Uu;_i.background=new Jt(15134194);_i.fog=new fa(15134194,35,95);const Xn=new je(58,window.innerWidth/window.innerHeight,.08,200),Re=new cg({antialias:!0});Re.setSize(window.innerWidth,window.innerHeight);Re.setPixelRatio(Math.min(window.devicePixelRatio,2));Re.shadowMap.enabled=!0;Re.shadowMap.type=nl;Re.toneMapping=sl;Re.toneMappingExposure=1;document.body.appendChild(Re.domElement);const S_=new _d(16251903,13353653,1.05);_i.add(S_);const mn=new Ol(16774888,1.15);mn.position.set(-14,24,18);mn.castShadow=!0;mn.shadow.mapSize.set(2048,2048);mn.shadow.camera.near=2;mn.shadow.camera.far=70;const yo=22;mn.shadow.camera.left=-yo;mn.shadow.camera.right=yo;mn.shadow.camera.top=yo;mn.shadow.camera.bottom=-yo;mn.shadow.bias=-5e-4;_i.add(mn);const Xl=new Ol(14477554,.35);Xl.position.set(26,16,-10);_i.add(Xl);const Le=M_(_i),dn=new hg(Xn,Re.domElement);dn.enableDamping=!0;dn.dampingFactor=.08;dn.target.set(ht.width/2*a,4*a,ht.depth/2*a);dn.maxPolarAngle=Math.PI*.49;dn.enabled=!1;const tt={mode:"walk",layer:"all",showBlocks:!0,showDims:!1,floor:"ground",posFt:new I(20,_e.ground+ht.eyeHeight,20.8),yaw:.3,pitch:-.04,keys:new Set,dragging:!1,dragMoved:!1,lastX:0,lastY:0},Jc=new wd,hr=new lt;function wo(){Xn.position.set(tt.posFt.x*a,tt.posFt.y*a,tt.posFt.z*a);const i=new pn(tt.pitch,tt.yaw,0,"YXZ");Xn.quaternion.setFromEuler(i)}function di(){tt.mode==="walk"?(Le.groundGroup.visible=!0,Le.firstGroup.visible=!0,Le.roofGroup.visible=!0):(Le.groundGroup.visible=tt.layer==="all"||tt.layer==="ground",Le.firstGroup.visible=tt.layer==="all"||tt.layer==="first",Le.roofGroup.visible=!1),Le.groundBlocksGroup.visible=tt.showBlocks,Le.firstBlocksGroup.visible=tt.showBlocks,Le.roomDims.setVisible(tt.showDims)}function vs(i){if(tt.mode=i,i==="orbit"){document.pointerLockElement===Re.domElement&&document.exitPointerLock(),dn.enabled=!0;const t=tt.layer==="first"?_e.first:2;dn.target.set(ht.width/2*a,t*a,ht.depth/2*a),Xn.position.set(ht.width/2*a,26*a,35*a),dn.update()}else dn.enabled=!1,wo();di(),xn()}function wa(i){if(tt.layer=i,tt.mode==="orbit"){const t=i==="first"?_e.first:2;dn.target.set(ht.width/2*a,t*a,ht.depth/2*a),di()}else i==="ground"&&mo("ground"),i==="first"&&mo("first");xn()}function mo(i){tt.floor=i,i==="ground"?(tt.posFt.set(20,_e.ground+ht.eyeHeight,20.8),tt.yaw=.3,tt.pitch=-.04):(tt.posFt.set(27.8,_e.first+ht.eyeHeight,18.5),tt.yaw=-.3,tt.pitch=-.05),tt.mode!=="walk"?vs("walk"):wo()}function y_(i,t,e){let s=i,o=t;const r=Le.colliders[e]||[];for(let c=0;c<2;c++)for(const l of r){const h=Math.max(l.minX,Math.min(s,l.maxX)),u=Math.max(l.minZ,Math.min(o,l.maxZ)),d=s-h,f=o-u,m=d*d+f*f;if(m<.75*.75){const v=Math.sqrt(m);if(v>1e-4){const _=.75-v;s+=d/v*_,o+=f/v*_}else{const _=Math.abs(s-l.minX),g=Math.abs(l.maxX-s),p=Math.abs(o-l.minZ),E=Math.abs(l.maxZ-o),x=Math.min(_,g,p,E);x===_?s=l.minX-.75:x===g?s=l.maxX+.75:x===p?o=l.minZ-.75:o=l.maxZ+.75}}}return{x:s,z:o}}Re.domElement.addEventListener("dblclick",()=>{var i,t;tt.mode==="walk"&&((t=(i=Re.domElement).requestPointerLock)==null||t.call(i))});Re.domElement.addEventListener("mousedown",i=>{tt.dragMoved=!1,tt.mode==="walk"&&document.pointerLockElement!==Re.domElement&&(tt.dragging=!0,tt.lastX=i.clientX,tt.lastY=i.clientY)});window.addEventListener("mouseup",()=>{tt.dragging=!1});Re.domElement.addEventListener("click",i=>{if(tt.dragMoved||document.pointerLockElement===Re.domElement)return;hr.x=i.clientX/window.innerWidth*2-1,hr.y=-(i.clientY/window.innerHeight)*2+1,Jc.setFromCamera(hr,Xn),Jc.intersectObjects(Le.master.clickable,!1).length>0&&(Le.master.toggleBalcony(),xn())});window.addEventListener("mousemove",i=>{if(tt.mode!=="walk")return;const t=.0024;if(document.pointerLockElement===Re.domElement)tt.yaw-=i.movementX*t,tt.pitch=Math.max(-1.35,Math.min(1.35,tt.pitch-i.movementY*t));else if(tt.dragging){const e=i.clientX-tt.lastX,n=i.clientY-tt.lastY;Math.hypot(e,n)>2&&(tt.dragMoved=!0),tt.lastX=i.clientX,tt.lastY=i.clientY,tt.yaw+=e*t*1.4,tt.pitch=Math.max(-1.35,Math.min(1.35,tt.pitch+n*t*1.4))}});window.addEventListener("keydown",i=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),tt.keys.add(i.code),i.code==="KeyV"&&vs(tt.mode==="walk"?"orbit":"walk"),i.code==="KeyW"&&tt.mode==="orbit"&&vs("walk"),i.code==="Digit1"&&mo("ground"),i.code==="Digit2"&&mo("first"),i.code==="KeyB"&&(tt.showBlocks=!tt.showBlocks,di(),xn()),i.code==="KeyG"&&(Le.master.toggleBalcony(),xn()),i.code==="KeyM"&&(tt.showDims=!tt.showDims,di(),xn())});window.addEventListener("keyup",i=>{tt.keys.delete(i.code)});const Qc=document.getElementById("hud"),tl=document.getElementById("info"),Yl=document.getElementById("btn-walk"),ql=document.getElementById("btn-orbit"),ea=document.getElementById("btn-all"),Zl=document.getElementById("btn-ground"),Kl=document.getElementById("btn-first"),$l=document.getElementById("btn-blocks"),na=document.getElementById("btn-balcony"),jl=document.getElementById("btn-dims");Yl.onclick=()=>vs("walk");ql.onclick=()=>vs("orbit");ea.onclick=()=>wa("all");Zl.onclick=()=>wa("ground");Kl.onclick=()=>wa("first");$l.onclick=()=>{tt.showBlocks=!tt.showBlocks,di(),xn()};na.onclick=()=>{Le.master.toggleBalcony(),xn()};jl.onclick=()=>{tt.showDims=!tt.showDims,di(),xn()};function xn(){Yl.classList.toggle("active",tt.mode==="walk"),ql.classList.toggle("active",tt.mode==="orbit"),ea.classList.toggle("active",tt.mode==="orbit"&&tt.layer==="all"),Zl.classList.toggle("active",tt.layer==="ground"||tt.mode==="walk"&&tt.floor==="ground"),Kl.classList.toggle("active",tt.layer==="first"||tt.mode==="walk"&&tt.floor==="first"),$l.classList.toggle("active",tt.showBlocks),na.classList.toggle("active",Le.master.isOpen),na.textContent=Le.master.isOpen?"Close balcony (G)":"Open balcony (G)",jl.classList.toggle("active",tt.showDims),ea.style.display=tt.mode==="orbit"?"":"none",Qc&&(Qc.dataset.mode=tt.mode)}wo();di();xn();window.addEventListener("resize",()=>{Xn.aspect=window.innerWidth/window.innerHeight,Xn.updateProjectionMatrix(),Re.setSize(window.innerWidth,window.innerHeight),Re.setPixelRatio(Math.min(window.devicePixelRatio,2))});const w_=new yd;function Jl(){requestAnimationFrame(Jl);const i=Math.min(w_.getDelta(),.05);if(Le.master.update(i),tt.mode==="walk"){let t=0,e=0;if((tt.keys.has("KeyW")||tt.keys.has("ArrowUp"))&&(t+=1),(tt.keys.has("KeyS")||tt.keys.has("ArrowDown"))&&(t-=1),(tt.keys.has("KeyD")||tt.keys.has("ArrowRight"))&&(e+=1),(tt.keys.has("KeyA")||tt.keys.has("ArrowLeft"))&&(e-=1),t!==0||e!==0){const r=Math.hypot(t,e);t/=r,e/=r;const c=tt.keys.has("ShiftLeft")||tt.keys.has("ShiftRight")?ht.runSpeed:ht.walkSpeed,l=-Math.sin(tt.yaw),h=-Math.cos(tt.yaw),u=Math.cos(tt.yaw),d=-Math.sin(tt.yaw),f=tt.posFt.x+(l*t+u*e)*c*i,m=tt.posFt.z+(h*t+d*e)*c*i,v=y_(f,m,tt.floor);tt.posFt.x=v.x,tt.posFt.z=v.z;const _=tt.posFt.x-ne.cx,g=tt.posFt.z-ne.cz,p=Math.hypot(_,g),E=ne.poleRadius+.55;p<E&&p>1e-4&&(tt.posFt.x=ne.cx+_/p*E,tt.posFt.z=ne.cz+g/p*E)}const n=tt.floor==="first"?_e.first:_e.ground;tt.posFt.y=cs.lerp(tt.posFt.y,n+ht.eyeHeight,.25),wo();const s=Rg(tt.posFt.x,tt.posFt.z,tt.floor),o=tt.floor==="ground"?"Ground":"1st floor";tl.textContent=`${o} · ${s} · (${tt.posFt.x.toFixed(1)}, ${tt.posFt.z.toFixed(1)}) ft`}else dn.update(),tl.textContent=`Orbit · ${ht.width} × ${ht.depth} ft · Ceiling ${ht.ceilingHeight} ft`;Re.render(_i,Xn)}Jl();
