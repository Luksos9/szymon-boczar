(()=>{var Oc=0,sl=1,Bc=2;var Ei=1,zc=2,as=3,ci=0,Bt=1,Nn=2,Ci=0,os=1,rl=2,al=3,ol=4,kc=5;var Ri=100,Gc=101,Hc=102,Vc=103,Wc=104,Xc=200,qc=201,Yc=202,Zc=203,ll=204,cl=205,Kc=206,Jc=207,Qc=208,jc=209,$c=210,eh=211,th=212,nh=213,ih=214,Yr=0,Zr=1,Kr=2,Zi=3,Jr=4,Qr=5,jr=6,$r=7,Ca=0,sh=1,rh=2,Fn=0,hl=1,ul=2,dl=3,nr=4,fl=5,pl=6,ml=7;var gl=300,Zn=301,hi=302,ir=303,sr=304,ea=1e3,wn=1001,ta=1002,Et=1003,Ra=1004;var xl=1005;var qt=1006,ah=1007;var Kn=1008;var jt=1009,vl=1010,_l=1011,ls=1012,Pa=1013,yn=1014,ln=1015,$t=1016,Ia=1017,La=1018,Pi=1020,yl=35902,Ml=35899,Sl=1021,bl=1022,cn=1023,En=1026,On=1027,Da=1028,Ua=1029,ui=1030,Na=1031;var Fa=1033,rr=33776,ar=33777,or=33778,lr=33779,Oa=35840,Ba=35841,za=35842,ka=35843,Ga=36196,Ha=37492,Va=37496,Wa=37488,Xa=37489,cr=37490,qa=37491,Ya=37808,Za=37809,Ka=37810,Ja=37811,Qa=37812,ja=37813,$a=37814,eo=37815,to=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,oo=36492,lo=36494,co=36495,ho=36283,uo=36284,hr=36285,fo=36286;var Ts=2300,na=2301,Xr=2302,Yo=2303,Zo=2400,Ko=2401,Jo=2402;var oh=3200;var ur=0,lh=1,Jn="",nn="srgb",Es="srgb-linear",Cs="linear",mt="srgb";var qr=7680;var ch=519,hh=512,uh=513,dh=514,Al=515,fh=516,ph=517,wl=518,Tl=519,mh=35044;var El="300 es",un=2e3,Ki=2001;function du(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fu.Float16Array=Float16Array);function pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){let i=Rs("canvas");return i.style.display="block",i}var nc={},Ji=null;function Cl(...i){let e="THREE."+i.shift();Ji?Ji("log",e,...i):console.log(e,...i)}function xh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=xh(i);let e="THREE."+i.shift();if(Ji)Ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=xh(i);let e="THREE."+i.shift();if(Ji)Ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in nc||(nc[e]=!0,qe(...i))}function vh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _h={[Yr]:Yr,[Kr]:jr,[Jr]:Jr,[Zi]:Qr,[Zr]:Zr,[jr]:Kr,[$r]:$r,[Qr]:Zi},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ic=1234567,Ss=Math.PI/180,Qi=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Rl(i,e){return(i%e+e)%e}function mu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gu(i,e,t){return i!==e?(t-i)/(e-i):0}function bs(i,e,t){return(1-t)*i+t*e}function xu(i,e,t,n){return bs(i,e,1-Math.exp(-t*n))}function vu(i,e=1){return e-Math.abs(Rl(i,e*2)-e)}function _u(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Su(i,e){return i+Math.random()*(e-i)}function bu(i){return i*(.5-Math.random())}function Au(i){i!==void 0&&(ic=i);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wu(i){return i*Ss}function Tu(i){return i*Qi}function Eu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cu(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function dr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ru(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*f,o*h,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bn={DEG2RAD:Ss,RAD2DEG:Qi,generateUUID:Ii,clamp:st,euclideanModulo:Rl,mapLinear:mu,inverseLerp:gu,lerp:bs,damp:xu,pingpong:vu,smoothstep:_u,smootherstep:yu,randInt:Mu,randFloat:Su,randFloatSpread:bu,seededRandom:Au,degToRad:wu,radToDeg:Tu,isPowerOfTwo:Eu,ceilPowerOfTwo:Cu,floorPowerOfTwo:dr,setQuaternionFromProperEuler:Ru,normalize:Mh,denormalize:yh},Fl=class Fl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fl.prototype.isVector2=!0;var be=Fl,Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],v=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==v){let m=l*d+c*f+h*v+u*b;m<0&&(d=-d,f=-f,v=-v,b=-b,m=-m);let g=1-o;if(m<.9995){let T=Math.acos(m),w=Math.sin(T);g=Math.sin(g*T)/w,o=Math.sin(o*T)/w,l=l*g+d*o,c=c*g+f*o,h=h*g+v*o,u=u*g+b*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+v*o,u=u*g+b*o;let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return e[t]=o*v+h*u+l*f-c*d,e[t+1]=l*v+h*d+c*u-o*f,e[t+2]=c*v+h*f+o*d-l*u,e[t+3]=h*v-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ol=class Ol{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ol.prototype.isVector3=!0;var F=Ol,So=new F,sc=new Rn,Bl=class Bl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],b=s[0],m=s[3],g=s[6],T=s[1],w=s[4],M=s[7],C=s[2],A=s[5],p=s[8];return r[0]=a*b+o*T+l*C,r[3]=a*m+o*w+l*A,r[6]=a*g+o*M+l*p,r[1]=c*b+h*T+u*C,r[4]=c*m+h*w+u*A,r[7]=c*g+h*M+u*p,r[2]=d*b+f*T+v*C,r[5]=d*m+f*w+v*A,r[8]=d*g+f*M+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,v=t*u+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bo.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bo.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bl.prototype.isMatrix3=!0;var Je=Bl,bo=new Je,rc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:e,whitePoint:n,transfer:Cs,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ut=Pu();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Rs("canvas")),Di.width=e.width,Di.height=e.height;let s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Iu=0,ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Lu=0,wo=new F,Yt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=qt,a=Kn,o=cn,l=jt,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Ii(),this.name="",this.source=new ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ea:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ea:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=gl;Yt.DEFAULT_ANISOTROPY=1;var zl=class zl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,C=(g+1)/2,A=(h+d)/4,p=(u+b)/4,S=(v+m)/4;return w>M&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=p/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=S/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=S/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-v)*(m-v)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-v)/T,this.y=(u-b)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zl.prototype.isVector4=!0;var St=zl,sa=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ps=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ea=class Ea{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,v,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,v,b,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,v,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=v,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ea().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,v=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+v*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=v+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,v=c*h,b=c*u;t[0]=d+b*o,t[4]=v*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-v,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,v=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,v=o*h,b=o*u;t[0]=l*h,t[4]=v*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,v=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=v*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+v,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,v=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-v,t[2]=v*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Du,e,Uu)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),jn.crossVectors(n,en),jn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),jn.crossVectors(n,en)),jn.normalize(),xr.crossVectors(en,jn),s[0]=jn.x,s[4]=xr.x,s[8]=en.x,s[1]=jn.y,s[5]=xr.y,s[9]=en.y,s[2]=jn.z,s[6]=xr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],b=n[6],m=n[10],g=n[14],T=n[3],w=n[7],M=n[11],C=n[15],A=s[0],p=s[4],S=s[8],N=s[12],R=s[1],U=s[5],B=s[9],D=s[13],G=s[2],q=s[6],j=s[10],z=s[14],$=s[3],Y=s[7],te=s[11],fe=s[15];return r[0]=a*A+o*R+l*G+c*$,r[4]=a*p+o*U+l*q+c*Y,r[8]=a*S+o*B+l*j+c*te,r[12]=a*N+o*D+l*z+c*fe,r[1]=h*A+u*R+d*G+f*$,r[5]=h*p+u*U+d*q+f*Y,r[9]=h*S+u*B+d*j+f*te,r[13]=h*N+u*D+d*z+f*fe,r[2]=v*A+b*R+m*G+g*$,r[6]=v*p+b*U+m*q+g*Y,r[10]=v*S+b*B+m*j+g*te,r[14]=v*N+b*D+m*z+g*fe,r[3]=T*A+w*R+M*G+C*$,r[7]=T*p+w*U+M*q+C*Y,r[11]=T*S+w*B+M*j+C*te,r[15]=T*N+w*D+M*z+C*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],v=e[3],b=e[7],m=e[11],g=e[15],T=l*f-c*d,w=o*f-c*u,M=o*d-l*u,C=a*f-c*h,A=a*d-l*h,p=a*u-o*h;return t*(b*T-m*w+g*M)-n*(v*T-m*C+g*A)+s*(v*w-b*C+g*p)-r*(v*M-b*A+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],v=e[12],b=e[13],m=e[14],g=e[15],T=t*o-n*a,w=t*l-s*a,M=t*c-r*a,C=n*l-s*o,A=n*c-r*o,p=s*c-r*l,S=h*b-u*v,N=h*m-d*v,R=h*g-f*v,U=u*m-d*b,B=u*g-f*b,D=d*g-f*m,G=T*D-w*B+M*U+C*R-A*N+p*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return e[0]=(o*D-l*B+c*U)*q,e[1]=(s*B-n*D-r*U)*q,e[2]=(b*p-m*A+g*C)*q,e[3]=(d*A-u*p-f*C)*q,e[4]=(l*R-a*D-c*N)*q,e[5]=(t*D-s*R+r*N)*q,e[6]=(m*M-v*p-g*w)*q,e[7]=(h*p-d*M+f*w)*q,e[8]=(a*B-o*R+c*S)*q,e[9]=(n*R-t*B-r*S)*q,e[10]=(v*A-b*M+g*T)*q,e[11]=(u*M-h*A-f*T)*q,e[12]=(o*N-a*U-l*S)*q,e[13]=(t*U-n*N+s*S)*q,e[14]=(b*w-v*C-m*T)*q,e[15]=(h*C-u*w+d*T)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,v=r*u,b=a*h,m=a*u,g=o*u,T=l*c,w=l*h,M=l*u,C=n.x,A=n.y,p=n.z;return s[0]=(1-(b+g))*C,s[1]=(f+M)*C,s[2]=(v-w)*C,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(d+g))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(v+w)*p,s[9]=(m-T)*p,s[10]=(1-(d+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),l=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);let c=1/a,h=1/o,u=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),v,b;if(l)v=r/(a-r),b=a*r/(a-r);else if(o===un)v=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ki)v=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),v,b;if(l)v=1/(a-r),b=a/(a-r);else if(o===un)v=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ki)v=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ea.prototype.isMatrix4=!0;var xt=Ea,Ui=new F,pn=new xt,Du=new F(0,0,0),Uu=new F(1,1,1),jn=new F,xr=new F,en=new F,oc=new xt,lc=new Rn,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nu=0,cc=new F,Ni=new Rn,Gn=new xt,vr=new F,ms=new F,Fu=new F,Ou=new Rn,hc=new F(1,0,0),uc=new F(0,1,0),dc=new F(0,0,1),fc={type:"added"},Bu={type:"removed"},Fi={type:"childadded",child:null},To={type:"childremoved",child:null},Eo=!0,Co=!0,Zt=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Pn,n=new Rn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Je}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Eo,this.matrixWorldAutoUpdate=Co,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ms,vr,this.up):Gn.lookAt(vr,ms,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Gn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bu),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,Fu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Co}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Co=e}};Zt.DEFAULT_UP=new F(0,1,0);var dn=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zu={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Rl(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ro(a,r,e+1/3),this.g=Ro(a,r,e),this.b=Ro(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ut.workingToColorSpace(Ht.copy(this),e),Math.round(st(Ht.r*255,0,255))*65536+Math.round(st(Ht.g*255,0,255))*256+Math.round(st(Ht.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=nn){ut.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(pi),mn.s===0&&(mn.h=pi.h),pi.s===0&&(pi.h=mn.h);let n=bs(mn.h,pi.h,t),s=bs(mn.s,pi.s,t),r=bs(mn.l,pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new rt;rt.NAMES=Sh;var yi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gn=new F,Hn=new F,Po=new F,Vn=new F,Oi=new F,Bi=new F,pc=new F,Io=new F,Lo=new F,Do=new F,Uo=new St,No=new St,Fo=new St,Ls=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),Hn.subVectors(n,t),Po.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(Hn),l=gn.dot(Po),c=Hn.dot(Hn),h=Hn.dot(Po),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uo.setScalar(0),No.setScalar(0),Fo.setScalar(0),Uo.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uo,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),Hn.subVectors(e,t),gn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),gn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),Io.subVectors(e,n);let l=Oi.dot(Io),c=Bi.dot(Io);if(l<=0&&c<=0)return t.copy(n);Lo.subVectors(e,s);let h=Oi.dot(Lo),u=Bi.dot(Lo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Oi,a);Do.subVectors(e,r);let f=Oi.dot(Do),v=Bi.dot(Do);if(v>=0&&f<=v)return t.copy(r);let b=f*c-l*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Bi,o);let m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return pc.subVectors(r,s),o=(u-h)/(u-h+(f-v)),t.copy(s).addScaledVector(pc,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gs),yr.subVectors(this.max,gs),zi.subVectors(e.a,gs),ki.subVectors(e.b,gs),Gi.subVectors(e.c,gs),!Oo(ku,zi,ki,Gi,yr)))return!1;$n.subVectors(ki,zi),ei.subVectors(Gi,ki),mi.subVectors(zi,Gi);let t=[0,-$n.z,$n.y,0,-ei.z,ei.y,0,-mi.z,mi.y,$n.z,0,-$n.x,ei.z,0,-ei.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-ei.y,ei.x,0,-mi.y,mi.x,0];return Oo(t,zi,ki,Gi,yr)?(Mr.crossVectors($n,ei),t=[Mr.x,Mr.y,Mr.z],Oo(t,zi,ki,Gi,yr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new F,new F,new F,new F,new F,new F,new F,new F],xn=new F,_r=new In,zi=new F,ki=new F,Gi=new F,$n=new F,ei=new F,mi=new F,gs=new F,yr=new F,Mr=new F,gi=new F,ku=[1,0,0,0,1,0,0,0,1];function Oo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new F,Sr=new be,Gu=0,_n=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?Pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.array)}};var Ds=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hu=new In,xs=new F,Bo=new F,ni=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Bo)),this.expandByPoint(xs.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vu=0,hn=new xt,zo=new Zt,Hi=new F,tn=new In,vs=new In,bn=new F,br=new F,Ar=new F,Ln=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(du(e)?Us:Ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,tn.min),Ar.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(br),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(br.addVectors(tn.min,vs.min),Ar.addVectors(tn.max,vs.max),tn.expandByPoint(br),tn.expandByPoint(Ar)):(tn.expandByPoint(vs.min),tn.expandByPoint(vs.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(e,c),bn.add(Hi)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let h=new F,u=new F,d=new F,f=new be,v=new be,b=new be,m=new F,g=new F;function T(N,R,U){c[N]=c[R]=c[U]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,N),v.fromBufferAttribute(r,R),b.fromBufferAttribute(r,U),u.sub(h),d.sub(h),v.sub(f),b.sub(f);let B=1/(v.x*b.y-b.x*v.y);isFinite(B)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-v.y).multiplyScalar(B),g.copy(d).multiplyScalar(v.x).addScaledVector(u,-b.x).multiplyScalar(B),o[N].add(m),o[R].add(m),o[U].add(m),l[N].add(g),l[R].add(g),l[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,R=w.length;N<R;++N){let U=w[N],B=U.start,D=U.count;for(let G=B,q=Math.min(e.count,B+D);G<q;G+=3)T(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let M=new F,C=new F,A=new F,p=new F;function S(N){A.fromBufferAttribute(s,N),p.copy(A);let R=o[N];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),C.crossVectors(p,R);let B=C.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,B)}for(let N=0,R=n.count;N<R;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let v=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,v=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let g=0;g<h;g++)d[v++]=c[f++]}return new _n(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=new F,Wu=new F,Xu=new Je,vn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ko.subVectors(n,t).cross(Wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xu.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qu=0,Dn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=os,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xn=new F,Go=new F,wr=new F,Tr=new F,aa=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Go.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(Go);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Tr.dot(this.direction),l=-Tr.dot(wr),c=Tr.lengthSq(),h=Math.abs(1-a*a),u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=r*h,u>=0)if(d>=-v)if(d<=v){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Go).addScaledVector(wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,v=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,T=n.y-a.y,w=n.z-a.z,M=Math.abs(l),C=Math.abs(c),A=Math.abs(h),p,S,N,R,U,B,D,G,q,j,z,$;if(M>=C&&M>=A?(N=l,B=u,q=v,$=g,l>=0?(p=c,S=h,R=d,U=f,D=b,G=m,j=T,z=w):(p=h,S=c,R=f,U=d,D=m,G=b,j=w,z=T)):C>=A?(N=c,B=d,q=b,$=T,c>=0?(p=h,S=l,R=f,U=u,D=m,G=v,j=w,z=g):(p=l,S=h,R=u,U=f,D=v,G=m,j=g,z=w)):(N=h,B=f,q=m,$=w,h>=0?(p=l,S=c,R=u,U=d,D=v,G=b,j=g,z=T):(p=c,S=l,R=d,U=u,D=b,G=v,j=T,z=g)),N===0)return null;let Y=p/N,te=S/N,fe=1/N,ce=R-Y*B,Ve=U-te*B,Q=D-Y*q,_e=G-te*q,Ce=j-Y*$,Ne=z-te*$,ye=Ce*_e-Ne*Q,ke=ce*Ne-Ve*Ce,dt=Q*Ve-_e*ce;if(s){if(ye<0||ke<0||dt<0)return null}else if((ye<0||ke<0||dt<0)&&(ye>0||ke>0||dt>0))return null;let Be=ye+ke+dt;if(Be===0)return null;let Ke=fe*(ye*B+ke*q+dt*$);return(Be>0?Ke<0:Ke>0)?null:this.at(Ke/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mc=new xt,xi=new aa,Er=new ni,gc=new F,Cr=new F,Rr=new F,Pr=new F,xc=new F,vc=new F,_c=new F,Ir=new be,Lr=new be,Dr=new be,Ho=new St,Ur=new St,yc=new F,Nr=new F,Pt=class extends Zt{constructor(e=new Ln,t=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ur.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ho.fromBufferAttribute(a[c],t),o?Ur.addScaledVector(Ho,u):Ur.addScaledVector(Ho.sub(n),u))}n.add(Ur)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Er.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Er,gc)===null||xi.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=d.length;v<b;v++){let m=d[v],g=a[m.materialIndex],T=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,C=w;M<C;M+=3){let A=o.getX(M),p=o.getX(M+1),S=o.getX(M+2);s=Fr(this,g,e,n,c,h,u,A,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=v,g=b;m<g;m+=3){let T=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Fr(this,a,e,n,c,h,u,T,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,b=d.length;v<b;v++){let m=d[v],g=a[m.materialIndex],T=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,C=w;M<C;M+=3){let A=M,p=M+1,S=M+2;s=Fr(this,g,e,n,c,h,u,A,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=v,g=b;m<g;m+=3){let T=m,w=m+1,M=m+2;s=Fr(this,a,e,n,c,h,u,T,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yu(i,e,t,n,s,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Cr),i.getVertexAttribute("position",l,Rr),i.getVertexAttribute("position",c,Pr);let h=Yu(i,e,t,n,Cr,Rr,Pr,yc);if(h){let u=new F;Ls.getBarycoord(yc,Cr,Rr,Pr,u),s&&(i.getVertexAttribute("uv",o,Ir),i.getVertexAttribute("uv",l,Lr),i.getVertexAttribute("uv",c,Dr),h.uv=new be().addScaledVector(Ir,u.x).addScaledVector(Lr,u.y).addScaledVector(Dr,u.z)),r&&(i.getVertexAttribute("uv1",o,Ir),i.getVertexAttribute("uv1",l,Lr),i.getVertexAttribute("uv1",c,Dr),h.uv1=new be().addScaledVector(Ir,u.x).addScaledVector(Lr,u.y).addScaledVector(Dr,u.z)),a&&(i.getVertexAttribute("normal",o,xc),i.getVertexAttribute("normal",l,vc),i.getVertexAttribute("normal",c,_c),h.normal=new F().addScaledVector(xc,u.x).addScaledVector(vc,u.y).addScaledVector(_c,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ls.getNormal(Cr,Rr,Pr,d.normal),h.face=d,h.barycoord=u}return h}var Mi=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,h=Et,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends _n{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vi=new xt,Mc=new xt,Or=[],Sc=new In,Zu=new xt,_s=new Pt,ys=new ni,Fs=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Sc.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),ys.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),Mc.multiplyMatrices(n,Vi),_s.matrixWorld=Mc,_s.raycast(e,Or);for(let a=0,o=Or.length;a<o;a++){let l=Or[a];l.instanceId=r,l.object=this,t.push(l)}Or.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(s*this.count),s,this.count,Da,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vi=new ni,Ku=new be(.5,.5),Br=new F,ii=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],v=r[8],b=r[9],m=r[10],g=r[11],T=r[12],w=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,g-v,C-T).normalize(),s[1].setComponents(c+a,f+h,g+v,C+T).normalize(),s[2].setComponents(c+o,f+u,g+b,C+w).normalize(),s[3].setComponents(c-o,f-u,g-b,C-w).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,g-m,C-M).normalize();else if(s[4].setComponents(c-l,f-d,g-m,C-M).normalize(),t===un)s[5].setComponents(c+l,f+d,g+m,C+M).normalize();else if(t===Ki)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);let t=Ku.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new xt,oa=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Si=class extends Yt{constructor(e=[],t=Zn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends Yt{constructor(e,t,n=yn,s,r,a,o=Et,l=Et,c,h=En,u=1){if(h!==En&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bs=class extends Yn{constructor(e,t=yn,n=Zn,s,r,a=Et,o=Et,l,c=En){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zs=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends Ln{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function v(b,m,g,T,w,M,C,A,p,S,N){let R=M/p,U=C/S,B=M/2,D=C/2,G=A/2,q=p+1,j=S+1,z=0,$=0,Y=new F;for(let te=0;te<j;te++){let fe=te*U-D;for(let ce=0;ce<q;ce++){let Ve=ce*R-B;Y[b]=Ve*T,Y[m]=fe*w,Y[g]=G,c.push(Y.x,Y.y,Y.z),Y[b]=0,Y[m]=0,Y[g]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ce/p),u.push(1-te/S),z+=1}}for(let te=0;te<S;te++)for(let fe=0;fe<p;fe++){let ce=d+fe+q*te,Ve=d+fe+q*(te+1),Q=d+(fe+1)+q*(te+1),_e=d+(fe+1)+q*te;l.push(ce,Ve,_e),l.push(Ve,Q,_e),$+=6}o.addGroup(f,$,N),f+=$,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new xt;for(let f=0;f<=e;f++){let v=f/e;s[f]=this.getTangentAt(v,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ts=class extends an{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},la=class extends ts{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Il(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ac=new F,wc=new F,Vo=new Il,Wo=new Il,Xo=new Il,bi=class extends an{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wc.subVectors(s[0],s[1]).add(s[0]),c=wc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ac),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),v<1e-4&&(v=b),m<1e-4&&(m=b),Vo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,b,m),Wo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,b,m),Xo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,b,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vo.calc(l),Wo.calc(l),Xo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Ju(i,e){let t=1-i;return t*t*e}function Qu(i,e){return 2*(1-i)*i*e}function ju(i,e){return i*i*e}function As(i,e,t,n){return Ju(i,e)+Qu(i,t)+ju(i,n)}function $u(i,e){let t=1-i;return t*t*t*e}function ed(i,e){let t=1-i;return 3*t*t*i*e}function td(i,e){return 3*(1-i)*i*i*e}function nd(i,e){return i*i*i*e}function ws(i,e,t,n,s){return $u(i,e)+ed(i,t)+td(i,n)+nd(i,s)}var ks=class extends an{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ws(e,s.x,r.x,a.x,o.x),ws(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends an{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ws(e,s.x,r.x,a.x,o.x),ws(e,s.y,r.y,a.y,o.y),ws(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends an{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends an{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends an{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(As(e,s.x,r.x,a.x),As(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends an{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(As(e,s.x,r.x,a.x),As(e,s.y,r.y,a.y),As(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tc(o,l.x,c.x,h.x,u.x),Tc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:bi,CubicBezierCurve:ks,CubicBezierCurve3:ca,EllipseCurve:ts,LineCurve:Gs,LineCurve3:ha,QuadraticBezierCurve:Hs,QuadraticBezierCurve3:Vs,SplineCurve:Ws}),da=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ua[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Hs(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ks(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ts(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vt=class extends Ai{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ai().fromJSON(s))}return this}};function id(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ld(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],v=i[d+1];f<o&&(o=f),v<l&&(l=v),f>h&&(h=f),v>u&&(u=v)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xs(r,a,t,o,l,c,0),a}function bh(i,e,t,n,s){let r;if(s===_d(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ec(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ec(a/n|0,i[a],i[a+1],r);return r&&ns(r,r.next)&&(Ys(r),r=r.next),r}function wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ns(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rd(i,n,s,r):sd(i)){e.push(l.i,i.i,c.i),Ys(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ad(wi(i),e),Xs(i,e,t,n,s,r,2)):a===2&&od(i,e,t,n,s,r):Xs(wi(i),e,t,n,s,r,1);break}}}function sd(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=f&&Ms(s,o,r,l,a,c,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function rd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),v=Math.min(h,u,d),b=Math.max(o,l,c),m=Math.max(h,u,d),g=Qo(f,v,e,t,n),T=Qo(b,m,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=T;){if(w.x>=f&&w.x<=b&&w.y>=v&&w.y<=m&&w!==s&&w!==a&&Ms(o,h,l,u,c,d,w.x,w.y)&&Tt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=b&&M.y>=v&&M.y<=m&&M!==s&&M!==a&&Ms(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=b&&w.y>=v&&w.y<=m&&w!==s&&w!==a&&Ms(o,h,l,u,c,d,w.x,w.y)&&Tt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=T;){if(M.x>=f&&M.x<=b&&M.y>=v&&M.y<=m&&M!==s&&M!==a&&Ms(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ad(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ns(n,s)&&wh(n,t,t.next,s)&&qs(n,s)&&qs(s,n)&&(e.push(n.i,t.i,s.i),Ys(t),Ys(t.next),t=i=s),t=t.next}while(t!==i);return wi(t)}function od(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gd(a,o)){let l=Th(a,o);a=wi(a,a.next),l=wi(l,l.next),Xs(a,e,t,n,s,r,0),Xs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ld(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=bh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(md(c))}s.sort(cd);for(let r=0;r<s.length;r++)t=hd(s[r],t);return t}function cd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hd(i,e){let t=ud(i,e);if(!t)return e;let n=Th(t,i);return wi(n,n.next),wi(t,t.next)}function ud(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ns(i,t))return t;do{if(ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ah(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);qs(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&dd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function dd(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function fd(i,e,t,n){let s=i;do s.z===0&&(s.z=Qo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pd(s)}function pd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Qo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function md(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ah(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ms(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ah(i,e,t,n,s,r,a,o)}function gd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xd(i,e)&&(qs(i,e)&&qs(e,i)&&vd(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||ns(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ns(i,e){return i.x===e.x&&i.y===e.y}function wh(i,e,t,n){let s=kr(Tt(i,e,t)),r=kr(Tt(i,e,n)),a=kr(Tt(t,n,i)),o=kr(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&zr(i,t,e)||r===0&&zr(i,n,e)||a===0&&zr(t,i,n)||o===0&&zr(t,e,n))}function zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function kr(i){return i>0?1:i<0?-1:0}function xd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function vd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Th(i,e){let t=jo(i.i,i.x,i.y),n=jo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ec(i,e,t,n){let s=jo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _d(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $o=class{static triangulate(e,t,n=2){return id(e,t,n)}},_i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cc(e),Rc(n,e);let a=e.length;t.forEach(Cc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Rc(n,t[l]);let o=$o.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zs=class i extends Ln{constructor(e=new Vt([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:yd,w,M=!1,C,A,p,S;if(g){w=g.getSpacedPoints(h),M=!0,d=!1;let se=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,se),A=new F,p=new F,S=new F}d||(m=0,f=0,v=0,b=0);let N=o.extractPoints(c),R=N.shape,U=N.holes;!_i.isClockWise(R)&&(R=R.reverse());for(let se=0,ve=U.length;se<ve;se++){let pe=U[se];_i.isClockWise(pe)&&(U[se]=pe.reverse())}function D(se){let pe=10000000000000001e-36,Re=se[0];for(let me=1;me<=se.length;me++){let Qe=me%se.length,Ie=se[Qe],Ze=Ie.x-Re.x,je=Ie.y-Re.y,it=Ze*Ze+je*je,P=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Re.x),Math.abs(Re.y)),wt=pe*P*P;if(it<=wt){se.splice(Qe,1),me--;continue}Re=Ie}}D(R),U.forEach(D);let G=U.length,q=R;for(let se=0;se<G;se++){let ve=U[se];R=R.concat(ve)}function j(se,ve,pe){return ve||Xe("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ve,pe)}let z=R.length;function $(se,ve,pe){let Re,me,Qe,Ie=se.x-ve.x,Ze=se.y-ve.y,je=pe.x-se.x,it=pe.y-se.y,P=Ie*Ie+Ze*Ze,wt=Ie*it-Ze*je;if(Math.abs(wt)>Number.EPSILON){let $e=Math.sqrt(P),ct=Math.sqrt(je*je+it*it),ge=ve.x-Ze/$e,gt=ve.y+Ie/$e,Ge=pe.x-it/ct,ne=pe.y+je/ct,y=((Ge-ge)*it-(ne-gt)*je)/(Ie*it-Ze*je);Re=ge+Ie*y-se.x,me=gt+Ze*y-se.y;let x=Re*Re+me*me;if(x<=2)return new be(Re,me);Qe=Math.sqrt(x/2)}else{let $e=!1;Ie>Number.EPSILON?je>Number.EPSILON&&($e=!0):Ie<-Number.EPSILON?je<-Number.EPSILON&&($e=!0):Math.sign(Ze)===Math.sign(it)&&($e=!0),$e?(Re=-Ze,me=Ie,Qe=Math.sqrt(P)):(Re=Ie,me=Ze,Qe=Math.sqrt(P/2))}return new be(Re/Qe,me/Qe)}let Y=[];for(let se=0,ve=q.length,pe=ve-1,Re=se+1;se<ve;se++,pe++,Re++)pe===ve&&(pe=0),Re===ve&&(Re=0),Y[se]=$(q[se],q[pe],q[Re]);let te=[],fe,ce=Y.concat();for(let se=0,ve=G;se<ve;se++){let pe=U[se];fe=[];for(let Re=0,me=pe.length,Qe=me-1,Ie=Re+1;Re<me;Re++,Qe++,Ie++)Qe===me&&(Qe=0),Ie===me&&(Ie=0),fe[Re]=$(pe[Re],pe[Qe],pe[Ie]);te.push(fe),ce=ce.concat(fe)}let Ve;if(m===0)Ve=_i.triangulateShape(q,U);else{let se=[],ve=[];for(let pe=0;pe<m;pe++){let Re=pe/m,me=f*Math.cos(Re*Math.PI/2),Qe=v*Math.sin(Re*Math.PI/2)+b;for(let Ie=0,Ze=q.length;Ie<Ze;Ie++){let je=j(q[Ie],Y[Ie],Qe);ke(je.x,je.y,-me),Re===0&&se.push(je)}for(let Ie=0,Ze=G;Ie<Ze;Ie++){let je=U[Ie];fe=te[Ie];let it=[];for(let P=0,wt=je.length;P<wt;P++){let $e=j(je[P],fe[P],Qe);ke($e.x,$e.y,-me),Re===0&&it.push($e)}Re===0&&ve.push(it)}}Ve=_i.triangulateShape(se,ve)}let Q=Ve.length,_e=v+b;for(let se=0;se<z;se++){let ve=d?j(R[se],ce[se],_e):R[se];M?(p.copy(C.normals[0]).multiplyScalar(ve.x),A.copy(C.binormals[0]).multiplyScalar(ve.y),S.copy(w[0]).add(p).add(A),ke(S.x,S.y,S.z)):ke(ve.x,ve.y,0)}for(let se=1;se<=h;se++)for(let ve=0;ve<z;ve++){let pe=d?j(R[ve],ce[ve],_e):R[ve];M?(p.copy(C.normals[se]).multiplyScalar(pe.x),A.copy(C.binormals[se]).multiplyScalar(pe.y),S.copy(w[se]).add(p).add(A),ke(S.x,S.y,S.z)):ke(pe.x,pe.y,u/h*se)}for(let se=m-1;se>=0;se--){let ve=se/m,pe=f*Math.cos(ve*Math.PI/2),Re=v*Math.sin(ve*Math.PI/2)+b;for(let me=0,Qe=q.length;me<Qe;me++){let Ie=j(q[me],Y[me],Re);ke(Ie.x,Ie.y,u+pe)}for(let me=0,Qe=U.length;me<Qe;me++){let Ie=U[me];fe=te[me];for(let Ze=0,je=Ie.length;Ze<je;Ze++){let it=j(Ie[Ze],fe[Ze],Re);M?ke(it.x,it.y+w[h-1].y,w[h-1].x+pe):ke(it.x,it.y,u+pe)}}}Ce(),Ne();function Ce(){let se=s.length/3;if(d){let ve=0,pe=z*ve;for(let Re=0;Re<Q;Re++){let me=Ve[Re];dt(me[2]+pe,me[1]+pe,me[0]+pe)}ve=h+m*2,pe=z*ve;for(let Re=0;Re<Q;Re++){let me=Ve[Re];dt(me[0]+pe,me[1]+pe,me[2]+pe)}}else{for(let ve=0;ve<Q;ve++){let pe=Ve[ve];dt(pe[2],pe[1],pe[0])}for(let ve=0;ve<Q;ve++){let pe=Ve[ve];dt(pe[0]+z*h,pe[1]+z*h,pe[2]+z*h)}}n.addGroup(se,s.length/3-se,0)}function Ne(){let se=s.length/3,ve=0;ye(q,ve),ve+=q.length;for(let pe=0,Re=U.length;pe<Re;pe++){let me=U[pe];ye(me,ve),ve+=me.length}n.addGroup(se,s.length/3-se,1)}function ye(se,ve){let pe=se.length;for(;--pe>=0;){let Re=pe,me=pe-1;me<0&&(me=se.length-1);for(let Qe=0,Ie=h+m*2;Qe<Ie;Qe++){let Ze=z*Qe,je=z*(Qe+1),it=ve+Re+Ze,P=ve+me+Ze,wt=ve+me+je,$e=ve+Re+je;Be(it,P,wt,$e)}}}function ke(se,ve,pe){l.push(se),l.push(ve),l.push(pe)}function dt(se,ve,pe){Ke(se),Ke(ve),Ke(pe);let Re=s.length/3,me=T.generateTopUV(n,s,Re-3,Re-2,Re-1);at(me[0]),at(me[1]),at(me[2])}function Be(se,ve,pe,Re){Ke(se),Ke(ve),Ke(Re),Ke(ve),Ke(pe),Ke(Re);let me=s.length/3,Qe=T.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);at(Qe[0]),at(Qe[1]),at(Qe[3]),at(Qe[1]),at(Qe[2]),at(Qe[3])}function Ke(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function at(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Md(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ua[s.type]().fromJSON(s)),new i(n,e.options)}},yd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],v=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-u),new be(d,1-v),new be(b,1-g)]:[new be(o,1-l),new be(h,1-u),new be(f,1-v),new be(m,1-g)]}};function Md(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var si=class i extends Ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],v=[],b=[],m=[];for(let g=0;g<h;g++){let T=g*d-a;for(let w=0;w<c;w++){let M=w*u-r;v.push(M,-T,0),b.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let T=0;T<o;T++){let w=T+c*g,M=T+c*(g+1),C=T+1+c*(g+1),A=T+1+c*g;f.push(w,M,A),f.push(M,C,A)}this.setIndex(f),this.setAttribute("position",new Ot(v,3)),this.setAttribute("normal",new Ot(b,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var is=class i extends Ln{constructor(e=new Vs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new be,h=new F,u=[],d=[],f=[],v=[];b(),this.setIndex(v),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function b(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),T(),g()}function m(w){h=e.getPointAt(w/t,h);let M=a.normals[w],C=a.binormals[w];for(let A=0;A<=s;A++){let p=A/s*Math.PI*2,S=Math.sin(p),N=-Math.cos(p);l.x=N*M.x+S*C.x,l.y=N*M.y+S*C.y,l.z=N*M.z+S*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let C=(s+1)*(w-1)+(M-1),A=(s+1)*w+(M-1),p=(s+1)*w+M,S=(s+1)*(w-1)+M;v.push(C,A,S),v.push(A,p,S)}}function T(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ks=class extends Dn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new rt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pc(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Li(i[t]);for(let s in n)e[s]=n[s]}return e}function Pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ll(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Eh={clone:Li,merge:Wt},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fa=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ri=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Js=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ko:r=e,o=2*t-n;break;case Jo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ko:a=e,l=2*n-t;break;case Jo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(n-t)/(s-t),b=v*v,m=b*v,g=-d*m+2*d*b-d*v,T=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*v+1,w=(-1-f)*m+(1.5+f)*b+.5*v,M=f*m-f*b;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+T*a[c+C]+w*a[l+C]+M*a[u+C];return r}},xa=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},va=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_a=class extends ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(n-t)/(s-t),b=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*v;return r}let d=o*2,f=e-1;for(let v=0;v!==o;++v){let b=a[c+v],m=a[l+v],g=f*d+v*2,T=u[g],w=u[g+1],M=e*d+v*2,C=h[M],A=h[M+1],p=Td(n,t,T,C,s);r[v]=Ch(p,b,w,A,m)}return r}};function Ch(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function wd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Td(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ch(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=wd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Gr(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case Xr:t=this.InterpolantFactoryMethodSmooth;break;case Yo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return Xr;case this.InterpolantFactoryMethodBezier:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Gr(this.settings)&&(Ic(this.settings.inTangents,e),Ic(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Gr(this.settings)&&(Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let v=0;v!==n;++v){let b=t[u+v];if(b!==t[d+v]||b!==t[f+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ic(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=na;var oi=class extends on{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ts;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var Ma=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="number";var Sa=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qs=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends on{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Ts;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};ba.prototype.ValueTypeName="vector";var Aa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rh=new Aa,wa=class{constructor(e){this.manager=e!==void 0?e:Rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var qo=new xt,Dc=new F,Uc=new F,$s=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dc),Uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ki||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hr=new F,Vr=new Rn,An=new F,er=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hr,Vr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Hr,Vr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,An.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ti=new F,Nc=new be,Fc=new be,Qt=class extends er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Fc),t.subVectors(Fc,Nc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var el=class extends $s{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new el}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ti=class extends er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tl=class extends $s{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new tl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xi=-90,qi=1,rs=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Xi,qi,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Xi,qi,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Xi,qi,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Xi,qi,e,t);o.layers=this.layers,this.add(o);let l=new Qt(Xi,qi,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Xi,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ta=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dl="\\[\\]\\.:\\/",Ed=new RegExp("["+Dl+"]","g"),Ul="[^"+Dl+"]",Cd="[^"+Dl.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Pd=/(WCOD+)?/.source.replace("WCOD",Cd),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Dd=new RegExp("^"+Rd+Pd+Id+Ld+"$"),Ud=["material","materials","bones","map"],Wr=["__proto__","constructor","prototype"],nl=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ed,"")}static parseTrackName(e){let t=Dd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wr.includes(n)||Wr.includes(t.objectIndex)||Wr.includes(s)||Wr.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=nl;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E0=new Float32Array(1);var kl=class kl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kl.prototype.isMatrix2=!0;var il=kl;function Nl(i,e,t,n){let s=Nd(n);switch(t){case Sl:return i*e;case Da:return i*e/s.components*s.byteLength;case Ua:return i*e/s.components*s.byteLength;case ui:return i*e*2/s.components*s.byteLength;case Na:return i*e*2/s.components*s.byteLength;case bl:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Fa:return i*e*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:case ka:return Math.max(i,16)*Math.max(e,8)/4;case Oa:case za:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Ha:case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case cr:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ho:case uo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hr:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nd(i){switch(i){case jt:case vl:return{byteLength:1,components:1};case ls:case _l:case $t:return{byteLength:2,components:1};case Ia:case La:return{byteLength:2,components:4};case yn:case Pa:case ln:return{byteLength:4,components:1};case yl:case Ml:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Od(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let v=1;v<d.length;v++){let b=d[f],m=d[v];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let v=0,b=d.length;v<b;v++){let m=d[v];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lf=`#define PI 3.141592653589793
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
} // validated`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Pf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,Ff=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Of=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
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
#endif`,$f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Xp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Bd,alphahash_pars_fragment:zd,alphamap_fragment:kd,alphamap_pars_fragment:Gd,alphatest_fragment:Hd,alphatest_pars_fragment:Vd,aomap_fragment:Wd,aomap_pars_fragment:Xd,batching_pars_vertex:qd,batching_vertex:Yd,begin_vertex:Zd,beginnormal_vertex:Kd,bsdfs:Jd,iridescence_fragment:Qd,bumpmap_pars_fragment:jd,clipping_planes_fragment:$d,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:tf,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:rf,color_pars_vertex:af,color_vertex:of,common:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:xf,envmap_pars_fragment:vf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Pf,envmap_vertex:yf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:bf,fog_pars_fragment:Af,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Tf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Cf,lights_pars_begin:Rf,lights_toon_fragment:If,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:Uf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:zf,lightprobes_pars_fragment:kf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Wf,map_fragment:Xf,map_pars_fragment:qf,map_particle_fragment:Yf,map_particle_pars_fragment:Zf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:Qf,morphcolor_vertex:jf,morphnormal_vertex:$f,morphtarget_pars_vertex:ep,morphtarget_vertex:tp,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:xp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Mp,shadowmap_vertex:Sp,shadowmask_pars_fragment:bp,skinbase_vertex:Ap,skinning_pars_vertex:wp,skinning_vertex:Tp,skinnormal_vertex:Ep,specularmap_fragment:Cp,specularmap_pars_fragment:Rp,tonemapping_fragment:Pp,tonemapping_pars_fragment:Ip,transmission_fragment:Lp,transmission_pars_fragment:Dp,uv_pars_fragment:Up,uv_pars_vertex:Np,uv_vertex:Fp,worldpos_vertex:Op,background_vert:Bp,background_frag:zp,backgroundCube_vert:kp,backgroundCube_frag:Gp,cube_vert:Hp,cube_frag:Vp,depth_vert:Wp,depth_frag:Xp,distance_vert:qp,distance_frag:Yp,equirect_vert:Zp,equirect_frag:Kp,linedashed_vert:Jp,linedashed_frag:Qp,meshbasic_vert:jp,meshbasic_frag:$p,meshlambert_vert:em,meshlambert_frag:tm,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:xm},mr=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Si(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Ci});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=qt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},go=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rs(1,10,null),this._boxMesh=new Pt(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zn||e.mapping===hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xo(i,e,t){return new mr(i,{minFilter:Kn,generateMipmaps:e,type:$t,colorSpace:Es,depthBuffer:t})}function us(i,e,t){return new Un({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Bt,blending:Ci,depthTest:!1,depthWrite:!1})}function Ph(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ih(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,Lh=256,_m=512,Vl=class{constructor(e){this._cubeMapGenerator=new go(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dr(6/r),16),vm),o=Math.min(2*a,Lh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xo(a,!1,!1),n.texture.minFilter=qt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ym());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Zn||e.mapping===hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dr(s),Lh),_m);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ym(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ae={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},kn={basic:{uniforms:Wt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Wt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Wt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Wt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Wt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Wt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Wt([Ae.points,Ae.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Wt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Wt([Ae.common,Ae.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Wt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Wt([Ae.sprite,Ae.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Wt([Ae.common,Ae.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Wt([Ae.lights,Ae.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};kn.physical={uniforms:Wt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var po={r:0,b:0,g:0},Mm=new xt,jh=new Je;jh.set(-1,0,0,0,1,0,0,0,1);function Sm(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,v=null;function b(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let p=A.mapping;(p===Zn||p===hi||p===ir||p===sr)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(C):A=e.get(A)}return A}function m(C){let A=C.background,p=f.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(C,p));let S=C.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==S){let N=A.image;if(!(N&&(A.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new Vl(i)),p.renderTarget=v.fromTexture(A,S,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function g(C){let A=!1,p=b(C);p===null?w(a,o):p&&p.isColor&&(w(p,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(C,A){let p=b(A);p&&p.isCubeTexture?(c===void 0&&(c=new Pt(new rn(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Li(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jh),c.material.toneMapped=ut.getTransfer(p.colorSpace)!==mt,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Pt(new si(2,2),new Un({name:"BackgroundMaterial",uniforms:Li(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ut.getTransfer(p.colorSpace)!==mt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function w(C,A){C.getRGB(po,Ll(i)),t.buffers.color.setClear(po.r,po.g,po.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),o=A,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,w(a,o)},render:g,addToRenderList:T,dispose:M}}function bm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,B,D,G,q){let j=!1,z=u(U,G,D,B);r!==z&&(r=z,c(r.object)),j=f(U,G,D,q),j&&v(U,G,D,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(U,B,D,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,B,D,G){let q=G.wireframe===!0,j=n[B.id];j===void 0&&(j={},n[B.id]=j);let z=U.isInstancedMesh===!0?U.id:0,$=j[z];$===void 0&&($={},j[z]=$);let Y=$[D.id];Y===void 0&&(Y={},$[D.id]=Y);let te=Y[q];return te===void 0&&(te=d(l()),Y[q]=te),te}function d(U){let B=[],D=[],G=[];for(let q=0;q<t;q++)B[q]=0,D[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:G,object:U,attributes:{},index:null}}function f(U,B,D,G){let q=r.attributes,j=B.attributes,z=0,$=D.getAttributes();for(let Y in $)if($[Y].location>=0){let fe=q[Y],ce=j[Y];if(ce===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor)),fe===void 0||fe.attribute!==ce||ce&&fe.data!==ce.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function v(U,B,D,G){let q={},j=B.attributes,z=0,$=D.getAttributes();for(let Y in $)if($[Y].location>=0){let fe=j[Y];fe===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor));let ce={};ce.attribute=fe,fe&&fe.data&&(ce.data=fe.data),q[Y]=ce,z++}r.attributes=q,r.attributesNum=z,r.index=G}function b(){let U=r.newAttributes;for(let B=0,D=U.length;B<D;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let D=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;D[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),q[U]!==B&&(i.vertexAttribDivisor(U,B),q[U]=B)}function T(){let U=r.newAttributes,B=r.enabledAttributes;for(let D=0,G=B.length;D<G;D++)B[D]!==U[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function w(U,B,D,G,q,j,z){z===!0?i.vertexAttribIPointer(U,B,D,q,j):i.vertexAttribPointer(U,B,D,G,q,j)}function M(U,B,D,G){b();let q=G.attributes,j=D.getAttributes(),z=B.defaultAttributeValues;for(let $ in j){let Y=j[$];if(Y.location>=0){let te=q[$];if(te===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let fe=te.normalized,ce=te.itemSize,Ve=e.get(te);if(Ve===void 0)continue;let Q=Ve.buffer,_e=Ve.type,Ce=Ve.bytesPerElement,Ne=_e===i.INT||_e===i.UNSIGNED_INT||te.gpuType===Pa;if(te.isInterleavedBufferAttribute){let ye=te.data,ke=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,dt=te.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Be=0;Be<Y.locationSize;Be++)g(Y.location+Be,ye.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Be=0;Be<Y.locationSize;Be++)m(Y.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Be=0;Be<Y.locationSize;Be++)w(Y.location+Be,ce/Y.locationSize,_e,fe,ke*Ce,(dt+ce/Y.locationSize*Be)*Ce,Ne)}else{if(te.isInstancedBufferAttribute){for(let ye=0;ye<Y.locationSize;ye++)g(Y.location+ye,te.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ye=0;ye<Y.locationSize;ye++)m(Y.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ye=0;ye<Y.locationSize;ye++)w(Y.location+ye,ce/Y.locationSize,_e,fe,ce*Ce,ce/Y.locationSize*ye*Ce,Ne)}}else if(z!==void 0){let fe=z[$];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(Y.location,fe);break;case 3:i.vertexAttrib3fv(Y.location,fe);break;case 4:i.vertexAttrib4fv(Y.location,fe);break;default:i.vertexAttrib1fv(Y.location,fe)}}}}T()}function C(){N();for(let U in n){let B=n[U];for(let D in B){let G=B[D];for(let q in G){let j=G[q];for(let z in j)h(j[z].object),delete j[z];delete G[q]}}delete n[U]}}function A(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let D in B){let G=B[D];for(let q in G){let j=G[q];for(let z in j)h(j[z].object),delete j[z];delete G[q]}}delete n[U.id]}function p(U){for(let B in n){let D=n[B];for(let G in D){let q=D[G];if(q[U.id]===void 0)continue;let j=q[U.id];for(let z in j)h(j[z].object),delete j[z];delete q[U.id]}}}function S(U){for(let B in n){let D=n[B],G=U.isInstancedMesh===!0?U.id:0,q=D[G];if(q!==void 0){for(let j in q){let z=q[j];for(let $ in z)h(z[$].object),delete z[$];delete q[j]}delete D[G],Object.keys(D).length===0&&delete n[B]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:T}}function Am(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==cn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==jt&&p!==ln&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:M,maxSamples:C,samples:A}}function Tm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let v=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,w=T*4,M=g.clippingState||null;l.value=M,M=h(v,d,w,f);for(let C=0;C!==w;++C)M[C]=t[C];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,v){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,v!==!0||m===null){let g=f+b*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=f;w!==b;++w,M+=4)a.copy(u[w]).applyMatrix4(T,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Dh=256,Em=3,Cm=20,$h=256,eu=16,Rm=3,Pm=new F,Im=new rt,hs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new go(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Im));let m=new rs(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=v,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dh,dr(e))}_fromTexture(e,t){e.mapping===Zn||e.mapping===hi?this._setSize(e.image.length===0?Dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xo(e,!1,!1),n=Math.log2(e)-Em;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Dm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Rm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/($h*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Um());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Lm(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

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
	`)}function Dm(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eu}},`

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
	`)}function Um(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function Nm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ir||f===sr)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let b=new mr(v.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,v=f===ir||f===sr,b=f===Zn||f===hi;if(v||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new hs(i)),m=v?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let T=d.image;return v&&T&&T.height>0||b&&T&&l(T)?(n===null&&(n=new hs(i)),m=v?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ir?d.mapping=Zn:f===sr&&(d.mapping=hi),d}function l(d){let f=0,v=6;for(let b=0;b<v;b++)d[b]!==void 0&&f++;return f===v}function c(d){let f=d.target;f.removeEventListener("dispose",c);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Fm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function Om(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let b=r.get(v);b&&(e.remove(b),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(v){let b=v.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(v){let b=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let T=b!==null?b.count:m.count-1,w=m.count>=65535?Us:Ds,M=new w(Math.ceil(T/3)*6,1),C=M.array;if(b!==null){let p=b.array;g=b.version;for(let S=0,N=0;S<T;S+=3){let R=p[S+0],U=p[S+1],B=p[S+2];C[N++]=R,C[N++]=U,C[N++]=U,C[N++]=B,C[N++]=B,C[N++]=R}}else{g=m.version;for(let p=0,S=0;p<T;p+=3){let N=p+0,R=p+1,U=p+2;C[S++]=N,C[S++]=R,C[S++]=R,C[S++]=U,C[S++]=U,C[S++]=N}}M.version=g;let A=r.get(v);A&&e.remove(A),r.set(v,M)}function d(v){let b=r.get(v);if(b){let m=v.index;m!==null&&b.version<m.version&&u(v)}else u(v);return r.get(v)}function f(){for(let v in s){let b=s[v].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Bm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function km(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],w=0;f===!0&&(w=1),v===!0&&(w=2),b===!0&&(w=3);let M=o.attributes.position.count*w,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*C*4*u),p=new Ps(A,M,C,u);p.type=ln,p.needsUpdate=!0;let S=w*4;for(let R=0;R<u;R++){let U=m[R],B=g[R],D=T[R],G=M*C*4*R;for(let q=0;q<U.count;q++){let j=q*S;f===!0&&(s.fromBufferAttribute(U,q),A[G+j+0]=s.x,A[G+j+1]=s.y,A[G+j+2]=s.z,A[G+j+3]=0),v===!0&&(s.fromBufferAttribute(B,q),A[G+j+4]=s.x,A[G+j+5]=s.y,A[G+j+6]=s.z,A[G+j+7]=0),b===!0&&(s.fromBufferAttribute(D,q),A[G+j+8]=s.x,A[G+j+9]=s.y,A[G+j+10]=s.z,A[G+j+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new be(M,C)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Hm={[hl]:"LINEAR_TONE_MAPPING",[ul]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[nr]:"ACES_FILMIC_TONE_MAPPING",[pl]:"AGX_TONE_MAPPING",[ml]:"NEUTRAL_TONE_MAPPING",[fl]:"CUSTOM_TONE_MAPPING"};function Vm(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ln;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(h,u),f=new Ti(-1,1,1,-1,0,1),v=null,b=null,m=!1,g,T=null,w=[],M=!1,C=performance.now();this.setSize=function(A,p){a.setSize(A,p),o!==null&&o.setSize(A,p),l!==null&&l.setSize(A,p);for(let S=0;S<w.length;S++){let N=w[S];N.setSize&&N.setSize(A,p)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let p=a.width,S=a.height;w.length>0&&o===null&&(o=new sn(p,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new sn(p,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&w.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Yn(p,S),r===!0&&(c.format=On,c.type=Pi)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(p,S),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(A,p){if(m||A.toneMapping===Fn&&w.length===0)return!1;if(T=p,p!==null){let S=p.width,N=p.height;(a.width!==S||a.height!==N)&&this.setSize(S,N)}return M===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Fn,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=g,m=!0;let p=performance.now(),S=(p-C)/1e3;C=p;let N=a,R=o;for(let U=0;U<w.length;U++){let B=w[U];B.enabled!==!1&&(B.render(A,R,N,S),B.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(v!==A.outputColorSpace||b!==A.toneMapping){v=A.outputColorSpace,b=A.toneMapping,u.defines={},ut.getTransfer(v)===mt&&(u.defines.SRGB_TRANSFER="");let U=Hm[b];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,A.setRenderTarget(T),A.render(d,f),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tu=new Yt,nu=new Yn(1,1),iu=new Bs(1),su=new Ps,ru=new ra,au=new Si,Uh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _o(i,e){let t=Nh[e];t===void 0&&(t=new Int32Array(e),Nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Ut(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Ut(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Ut(t,n)}}function Qm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function yo(i){return i.version===0&&(i.compareFunction=Tl,i.needsUpdate=!0),i}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yo(nu):r=tu,t.setTexture2D(e||r,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ru,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yo(iu):r=au,t.setTextureCube(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||su,s)}function cg(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return $m;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(i,e){i.uniform1fv(this.addr,e)}function ug(i,e){let t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function dg(i,e){let t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function fg(i,e){let t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function pg(i,e){let t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mg(i,e){let t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gg(i,e){let t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xg(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function _g(i,e){i.uniform3iv(this.addr,e)}function yg(i,e){i.uniform4iv(this.addr,e)}function Mg(i,e){i.uniform1uiv(this.addr,e)}function Sg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function Ag(i,e){i.uniform4uiv(this.addr,e)}function wg(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yo(nu):a=tu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tg(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ru,r[a])}function Eg(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yo(iu):a=au;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Cg(i,e,t){let n=this.cache,s=e.length,r=_o(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||su,r[a])}function Rg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Cg}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cg(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rg(t.type)}},ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function zh(i,e){i.seq.push(e),i.map[e.id]=e}function Pg(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),a=Gl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zh(t,c===void 0?new Wl(o,i,e):new Xl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ql(o),zh(t,u)),t=u}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Pg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ig=37297,Lg=0;function Dg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gh=new Je;function Ug(i){ut._getMatrix(Gh,ut.workingColorSpace,i);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Cs:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dg(i.getShaderSource(e),o)}else return r}function Ng(i,e){let t=Ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[hl]:"Linear",[ul]:"Reinhard",[dl]:"Cineon",[nr]:"ACESFilmic",[pl]:"AgX",[ml]:"Neutral",[fl]:"Custom"};function Og(i,e){let t=Fg[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mo=new F;function Bg(){ut.getLuminanceCoefficients(mo);let i=mo.x.toFixed(4),e=mo.y.toFixed(4),t=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function kg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function pr(i){return i!==""}function Vh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(Hg,Vg)}function Vg(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yl(t)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Wg,Xg)}function Xg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var qg={[Ei]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function Yg(i){return qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zg={[hi]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jg={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[sh]:"ENVMAP_BLENDING_MIX",[rh]:"ENVMAP_BLENDING_ADD"};function Qg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[i.combine]||"ENVMAP_BLENDING_NONE"}function jg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kg(t),u=Qg(t),d=zg(t),f=kg(r),v=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pr).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(b=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Fn?Og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Ng("linearToOutputTexel",t.outputColorSpace),Bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),a=Yl(a),a=Vh(a,t),a=Wh(a,t),o=Yl(o),o=Vh(o,t),o=Wh(o,t),a=Xh(a),o=Xh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=g+b+a,w=g+m+o,M=kh(s,s.VERTEX_SHADER,T),C=kh(s,s.FRAGMENT_SHADER,w);s.attachShader(v,M),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(C)||"",G=U.trim(),q=B.trim(),j=D.trim(),z=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,C);else{let Y=Hh(s,M,"vertex"),te=Hh(s,C,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Y+`
`+te)}else G!==""?qe("WebGLProgram: Program Info Log:",G):(q===""||j==="")&&($=!1);$&&(R.diagnostics={runnable:z,programLog:G,vertexShader:{log:q,prefix:b},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(C),p=new cs(s,v),S=Gg(s,v)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(v,Ig)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=C,this}var $g=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kl(e),t.set(e,n)),n}},Kl=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function e0(i){return i===ui||i===cr||i===hr}function t0(i,e,t,n,s,r){let a=new Is,o=new Zl,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,S,N,R,U,B){let D=R.fog,G=U.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||q,j),$=d[p.type],Y=n.precision;p.precision!==null&&(Y=n.getMaxPrecision(p.precision),Y!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fe=te!==void 0?te.length:0,ce=0;G.morphAttributes.position!==void 0&&(ce=1),G.morphAttributes.normal!==void 0&&(ce=2),G.morphAttributes.color!==void 0&&(ce=3);let Ve,Q,_e,Ce;if($){let xe=kn[$];Ve=xe.vertexShader,Q=xe.fragmentShader}else{Ve=p.vertexShader,Q=p.fragmentShader;let xe=o.getVertexShaderStage(p),Pe=o.getFragmentShaderStage(p);o.update(p,xe,Pe),_e=xe.id,Ce=Pe.id}let Ne=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,dt=U.isBatchedMesh===!0,Be=!!p.map,Ke=!!p.matcap,at=!!z,se=at&&z.isPMREMTexture===!0,ve=!!p.aoMap,pe=!!p.lightMap,Re=!!p.bumpMap&&p.wireframe===!1,me=!!p.normalMap,Qe=!!p.displacementMap,Ie=!!p.emissiveMap,Ze=!!p.metalnessMap,je=!!p.roughnessMap,it=p.anisotropy>0,P=p.clearcoat>0,wt=p.diffuseRoughness>0,$e=p.dispersion>0,ct=p.retroreflectivity>0,ge=p.iridescence>0,gt=p.sheen>0,Ge=p.transmission>0,ne=it&&!!p.anisotropyMap,y=P&&!!p.clearcoatMap,x=P&&!!p.clearcoatNormalMap,L=P&&!!p.clearcoatRoughnessMap,J=wt&&!!p.diffuseRoughnessMap,O=ge&&!!p.iridescenceMap,re=ge&&!!p.iridescenceThicknessMap,ee=gt&&!!p.sheenColorMap,V=gt&&!!p.sheenRoughnessMap,K=!!p.specularMap,oe=!!p.specularColorMap,le=!!p.specularIntensityMap,E=Ge&&!!p.transmissionMap,X=Ge&&!!p.thicknessMap,ie=!!p.gradientMap,he=!!p.alphaMap,ue=p.alphaTest>0,de=!!p.alphaHash,ze=!!p.extensions,ae=Fn;p.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ae=i.toneMapping);let We=se?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ee={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:Ve,fragmentShader:Q,defines:p.defines,customVertexShaderID:_e,customFragmentShaderID:Ce,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:dt,batchingColor:dt&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Be,matcap:Ke,envMap:at,envMapMode:at&&z.mapping,envMapPMREM:se,envMapMaxLod:se?We.length-1:null,envMapSize:se?We[0].width:null,aoMap:ve,lightMap:pe,bumpMap:Re,normalMap:me,displacementMap:Qe,emissiveMap:Ie,normalMapObjectSpace:me&&p.normalMapType===lh,normalMapTangentSpace:me&&p.normalMapType===ur,packedNormalMap:me&&p.normalMapType===ur&&e0(p.normalMap.format),metalnessMap:Ze,roughnessMap:je,anisotropy:it,anisotropyMap:ne,clearcoat:P,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:L,diffuseRoughness:wt,diffuseRoughnessMap:J,dispersion:$e,retroreflection:ct,iridescence:ge,iridescenceMap:O,iridescenceThicknessMap:re,sheen:gt,sheenColorMap:ee,sheenRoughnessMap:V,specularMap:K,specularColorMap:oe,specularIntensityMap:le,transmission:Ge,transmissionMap:E,thicknessMap:X,gradientMap:ie,opaque:p.transparent===!1&&p.blending===os&&p.alphaToCoverage===!1,alphaMap:he,alphaTest:ue,alphaHash:de,combine:p.combine,mapUv:Be&&f(p.map.channel),aoMapUv:ve&&f(p.aoMap.channel),lightMapUv:pe&&f(p.lightMap.channel),bumpMapUv:Re&&f(p.bumpMap.channel),normalMapUv:me&&f(p.normalMap.channel),displacementMapUv:Qe&&f(p.displacementMap.channel),emissiveMapUv:Ie&&f(p.emissiveMap.channel),metalnessMapUv:Ze&&f(p.metalnessMap.channel),roughnessMapUv:je&&f(p.roughnessMap.channel),anisotropyMapUv:ne&&f(p.anisotropyMap.channel),clearcoatMapUv:y&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:O&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(p.sheenRoughnessMap.channel),specularMapUv:K&&f(p.specularMap.channel),specularColorMapUv:oe&&f(p.specularColorMap.channel),specularIntensityMapUv:le&&f(p.specularIntensityMap.channel),transmissionMapUv:E&&f(p.transmissionMap.channel),thicknessMapUv:X&&f(p.thicknessMap.channel),alphaMapUv:he&&f(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(me||it),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Be||he),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&me===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Be&&p.map.isVideoTexture===!0&&ut.getTransfer(p.map.colorSpace)===mt,decodeVideoTextureEmissive:Ie&&p.emissiveMap.isVideoTexture===!0&&ut.getTransfer(p.emissiveMap.colorSpace)===mt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Nn,flipSided:p.side===Bt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ze&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&p.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function b(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)S.push(N),S.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(S,p),g(S,p)),S.push(p.customProgramCacheKey),S.join()}function m(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function g(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let S=d[p.type],N;if(S){let R=kn[S];N=Eh.clone(R.uniforms)}else N=p.uniforms;return N}function w(p,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new jg(i,S,p,s),c.push(N),h.set(S,N)),N}function M(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function C(p){o.remove(p)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:T,acquireProgram:w,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:A}}function n0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,v,b,m,g){let T=i[e];return T===void 0?(T={id:d.id,object:d,geometry:f,material:v,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},i[e]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=v,T.materialVariant=a(d),T.groupOrder=b,T.renderOrder=d.renderOrder,T.z=m,T.group=g),e++,T}function l(d,f,v,b,m,g,T){T.reversedDepth===!0&&(m=-m);let w=o(d,f,v,b,m,g);v.transmission>0?n.push(w):v.transparent===!0?s.push(w):t.push(w)}function c(d,f,v,b,m,g){let T=o(d,f,v,b,m,g);v.transmission>0?n.unshift(T):v.transparent===!0?s.unshift(T):t.unshift(T)}function h(d,f){t.length>1&&t.sort(d||i0),n.length>1&&n.sort(f||Yh),s.length>1&&s.sort(f||Yh)}function u(){for(let d=e,f=i.length;d<f;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function s0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zh,i.set(n,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new rt};break;case"SpotLight":t={position:new F,direction:new F,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function a0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o0=0;function l0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c0(i){let e=new r0,t=a0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new xt,a=new xt;function o(c){let h=0,u=0,d=0,f=0,v=0,b=0,m=0,g=0,T=0,w=0,M=0,C=0,A=0,p=0,S=0,N=0;c.sort(l0);for(let U=0,B=c.length;U<B;U++){let D=c[U],G=D.color,q=D.intensity,j=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ui?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*q,u+=G.g*q,d+=G.b*q;else if(D.isSunLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[v]=te,n.sunShadowMap[v]=z;let fe=Y.getViewportCount();for(let ce=0;ce<fe;ce++)n.sunShadowMatrix[b+ce]=Y.getMatrix(ce),n.sunShadowCascade[b+ce]=Y._cascadeData[ce];b+=fe,v++}n.sun[f]=$,f++}else if(D.isDirectionalLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=D.shadow.matrix,C++}n.directional[m]=$,m++}else if(D.isSpotLight){let $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(G).multiplyScalar(q),$.distance=j,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[T]=$;let Y=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,Y.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[T]=Y.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.spotShadow[T]=te,n.spotShadowMap[T]=z,p++}T++}else if(D.isRectAreaLight){let $=e.get(D);$.color.copy(G).multiplyScalar(q),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=$,w++}else if(D.isPointLight){let $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let Y=D.shadow,te=t.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,A++}n.point[g]=$,g++}else if(D.isHemisphereLight){let $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(q),$.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[M]=$,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==T||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==v||R.numDirectionalShadows!==C||R.numPointShadows!==A||R.numSpotShadows!==p||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=T,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=T,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=v,R.numDirectionalShadows=C,R.numPointShadows=A,R.numSpotShadows=p,R.numSpotMaps=S,n.version=o0++)}function l(c,h){let u=0,d=0,f=0,v=0,b=0,m=0,g=h.matrixWorldInverse;for(let T=0,w=c.length;T<w;T++){let M=c[T];if(M.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(M.isSpotLight){let C=n.spot[v];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),v++}else if(M.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Kh(i){let e=new c0(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kh(i),e.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f0=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],p0=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jh=new xt,fr=new F,Hl=new F;function m0(i,e,t){let n=new ii,s=new be,r=new be,a=new St,o=new pa,l=new ma,c={},h=t.maxTextureSize,u={[ci]:Bt,[Bt]:ci,[Nn]:Nn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new Ln;v.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Pt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ei;let g=this.type;this.render=function(A,p,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===zc&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ei);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ci),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=g!==this.type;D&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=A.length;G<q;G++){let j=A[G],z=j.shadow;if(z===void 0){qe("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===as){if(j.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:ui,type:$t,minFilter:qt,magFilter:qt,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new Yn(s.x,s.y,ln),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=En,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Et,z.map.depthTexture.magFilter=Et}else j.isPointLight?(z.map=new mr(s.x),z.map.depthTexture=new Bs(s.x,yn)):(z.map=new sn(s.x,s.y),z.map.depthTexture=new Yn(s.x,s.y,yn)),z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=En,this.type===Ei?(z.map.depthTexture.compareFunction=Y?wl:Al,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Et,z.map.depthTexture.magFilter=Et);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();j.isPointLight!==!0&&z.updateMatrices(j,S);let fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let ce=0;ce<te;ce++){let Ve=z.getCamera(ce);if(j.isPointLight){let Q=z.camera,_e=z.matrix,Ce=j.distance||Q.far;Ce!==Q.far&&(Q.far=Ce,Q.updateProjectionMatrix()),fr.setFromMatrixPosition(j.matrixWorld),Q.position.copy(fr),Hl.copy(Q.position),Hl.add(f0[ce]),Q.up.copy(p0[ce]),Q.lookAt(Hl),Q.updateMatrixWorld(),_e.makeTranslation(-fr.x,-fr.y,-fr.z),Jh.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Jh,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(z.map),i.clear());let Q=z.getViewport(ce);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(a)}n=z.getFrustum(ce),M(p,S,Ve,j,fe,this.type)}z.isPointLightShadow!==!0&&this.type===as&&T(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,R,U)};function T(A,p){let S=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new sn(s.x,s.y,{format:ui,type:$t}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,S,f,b,null)}function w(A,p,S,N){let R=null,U=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)R=U;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let B=R.uuid,D=p.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let q=G[D];q===void 0&&(q=R.clone(),G[D]=q,p.addEventListener("dispose",C)),R=q}if(R.visible=p.visible,R.wireframe=p.wireframe,N===as?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=S}return R}function M(A,p,S,N,R,U){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===as)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let G=e.update(A),q=A.material;if(Array.isArray(q)){let j=G.groups;for(let z=0,$=j.length;z<$;z++){let Y=j[z],te=q[Y.materialIndex];if(te&&te.visible){let fe=w(A,te,N,U);A.onBeforeShadow(i,A,p,S,G,fe,Y),i.renderBufferDirect(S,null,G,fe,A,Y),A.onAfterShadow(i,A,p,S,G,fe,Y)}}}else if(q.visible){let j=w(A,q,N,U);A.onBeforeShadow(i,A,p,S,G,j,null),i.renderBufferDirect(S,null,G,j,A,null),A.onAfterShadow(i,A,p,S,G,j,null)}}let D=A.children;for(let G=0,q=D.length;G<q;G++)M(D[G],p,S,N,R,U)}function C(A){A.target.removeEventListener("dispose",C);for(let S in c){let N=c[S],R=A.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function g0(i,e){function t(){let E=!1,X=new St,ie=null,he=new St(0,0,0,0);return{setMask:function(ue){ie!==ue&&!E&&(i.colorMask(ue,ue,ue,ue),ie=ue)},setLocked:function(ue){E=ue},setClear:function(ue,de,ze,ae,We){We===!0&&(ue*=ae,de*=ae,ze*=ae),X.set(ue,de,ze,ae),he.equals(X)===!1&&(i.clearColor(ue,de,ze,ae),he.copy(X))},reset:function(){E=!1,ie=null,he.set(-1,0,0,0)}}}function n(){let E=!1,X=!1,ie=null,he=null,ue=null;return{setReversed:function(de){if(X!==de){let ze=e.get("EXT_clip_control");de?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),X=de;let ae=ue;ue=null,this.setClear(ae)}},getReversed:function(){return X},setTest:function(de){de?ye(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(de){ie!==de&&!E&&(i.depthMask(de),ie=de)},setFunc:function(de){if(X&&(de=_h[de]),he!==de){switch(de){case Yr:i.depthFunc(i.NEVER);break;case Zr:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Jr:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case jr:i.depthFunc(i.GREATER);break;case $r:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=de}},setLocked:function(de){E=de},setClear:function(de){ue!==de&&(ue=de,X&&(de=1-de),i.clearDepth(de))},reset:function(){E=!1,ie=null,he=null,ue=null,X=!1}}}function s(){let E=!1,X=null,ie=null,he=null,ue=null,de=null,ze=null,ae=null,We=null;return{setTest:function(Ee){E||(Ee?ye(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ee){X!==Ee&&!E&&(i.stencilMask(Ee),X=Ee)},setFunc:function(Ee,xe,Pe){(ie!==Ee||he!==xe||ue!==Pe)&&(i.stencilFunc(Ee,xe,Pe),ie=Ee,he=xe,ue=Pe)},setOp:function(Ee,xe,Pe){(de!==Ee||ze!==xe||ae!==Pe)&&(i.stencilOp(Ee,xe,Pe),de=Ee,ze=xe,ae=Pe)},setLocked:function(Ee){E=Ee},setClear:function(Ee){We!==Ee&&(i.clearStencil(Ee),We=Ee)},reset:function(){E=!1,X=null,ie=null,he=null,ue=null,de=null,ze=null,ae=null,We=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,v=[],b=null,m=!1,g=null,T=null,w=null,M=null,C=null,A=null,p=null,S=new rt(0,0,0),N=0,R=!1,U=null,B=null,D=null,G=null,q=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=$>=2);let te=null,fe={},ce=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Q=new St().fromArray(ce),_e=new St().fromArray(Ve);function Ce(E,X,ie,he){let ue=new Uint8Array(4),de=i.createTexture();i.bindTexture(E,de),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ie;ze++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(X+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return de}let Ne={};Ne[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(Zi),me(!1),Qe(sl),ye(i.CULL_FACE),pe(Ci);function ye(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function ke(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function dt(E,X){return E===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===X&&d[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),d[i.DRAW_FRAMEBUFFER]=X,d[i.READ_FRAMEBUFFER]=X,!0):d[E]===X?!1:(i.bindFramebuffer(E,X),d[E]=X,!0)}function Be(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),d[E]||null}function Ke(E,X){let ie=v,he=!1;if(E){ie=f.get(X),ie===void 0&&(ie=[],f.set(X,ie));let ue=E.textures;if(ie.length!==ue.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let de=0,ze=ue.length;de<ze;de++)ie[de]=i.COLOR_ATTACHMENT0+de;ie.length=ue.length,he=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,he=!0);he&&i.drawBuffers(ie)}function at(E){return b!==E?(i.useProgram(E),b=E,!0):!1}let se={[Ri]:i.FUNC_ADD,[Gc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};se[Vc]=i.MIN,se[Wc]=i.MAX;let ve={[Xc]:i.ZERO,[qc]:i.ONE,[Yc]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[$c]:i.SRC_ALPHA_SATURATE,[Qc]:i.DST_COLOR,[Kc]:i.DST_ALPHA,[Zc]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Jc]:i.ONE_MINUS_DST_ALPHA,[eh]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[nh]:i.CONSTANT_ALPHA,[ih]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(E,X,ie,he,ue,de,ze,ae,We,Ee){if(E===Ci){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(ye(i.BLEND),m=!0),E!==kc){if(E!==g||Ee!==R){if((T!==Ri||C!==Ri)&&(i.blendEquation(i.FUNC_ADD),T=Ri,C=Ri),Ee)switch(E){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",E);break}else switch(E){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",E);break}w=null,M=null,A=null,p=null,S.set(0,0,0),N=0,g=E,R=Ee}return}ue=ue||X,de=de||ie,ze=ze||he,(X!==T||ue!==C)&&(i.blendEquationSeparate(se[X],se[ue]),T=X,C=ue),(ie!==w||he!==M||de!==A||ze!==p)&&(i.blendFuncSeparate(ve[ie],ve[he],ve[de],ve[ze]),w=ie,M=he,A=de,p=ze),(ae.equals(S)===!1||We!==N)&&(i.blendColor(ae.r,ae.g,ae.b,We),S.copy(ae),N=We),g=E,R=!1}function Re(E,X){E.side===Nn?ke(i.CULL_FACE):ye(i.CULL_FACE);let ie=E.side===Bt;X&&(ie=!ie),me(ie),E.blending===os&&E.transparent===!1?pe(Ci):pe(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let he=E.stencilWrite;o.setTest(he),he&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ze(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(E){U!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),U=E)}function Qe(E){E!==Oc?(ye(i.CULL_FACE),E!==B&&(E===sl?i.cullFace(i.BACK):E===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),B=E}function Ie(E){E!==D&&(z&&i.lineWidth(E),D=E)}function Ze(E,X,ie){E?(ye(i.POLYGON_OFFSET_FILL),(G!==X||q!==ie)&&(G=X,q=ie,a.getReversed()&&(X=-X,ie=-ie),i.polygonOffset(X,ie))):ke(i.POLYGON_OFFSET_FILL)}function je(E){E?ye(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function it(E){E===void 0&&(E=i.TEXTURE0+j-1),te!==E&&(i.activeTexture(E),te=E)}function P(E,X,ie){ie===void 0&&(te===null?ie=i.TEXTURE0+j-1:ie=te);let he=fe[ie];he===void 0&&(he={type:void 0,texture:void 0},fe[ie]=he),(he.type!==E||he.texture!==X)&&(te!==ie&&(i.activeTexture(ie),te=ie),i.bindTexture(E,X||Ne[E]),he.type=E,he.texture=X)}function wt(){let E=fe[te];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(E){Xe("WebGLState:",E)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(E){Xe("WebGLState:",E)}}function ge(){try{i.texSubImage2D(...arguments)}catch(E){Xe("WebGLState:",E)}}function gt(){try{i.texSubImage3D(...arguments)}catch(E){Xe("WebGLState:",E)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Xe("WebGLState:",E)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Xe("WebGLState:",E)}}function y(){try{i.texStorage2D(...arguments)}catch(E){Xe("WebGLState:",E)}}function x(){try{i.texStorage3D(...arguments)}catch(E){Xe("WebGLState:",E)}}function L(){try{i.texImage2D(...arguments)}catch(E){Xe("WebGLState:",E)}}function J(){try{i.texImage3D(...arguments)}catch(E){Xe("WebGLState:",E)}}function O(E){return u[E]!==void 0?u[E]:i.getParameter(E)}function re(E,X){u[E]!==X&&(i.pixelStorei(E,X),u[E]=X)}function ee(E){Q.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Q.copy(E))}function V(E){_e.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),_e.copy(E))}function K(E,X){let ie=c.get(X);ie===void 0&&(ie=new WeakMap,c.set(X,ie));let he=ie.get(E);he===void 0&&(he=i.getUniformBlockIndex(X,E.name),i.uniformBlockBinding(X,he,he),ie.set(E,he))}function oe(E,X,ie){let ue=c.get(X).get(E);l[ue]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,ie),l[ue]=ie)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,fe={},d={},l={},f=new WeakMap,v=[],b=null,m=!1,g=null,T=null,w=null,M=null,C=null,A=null,p=null,S=new rt(0,0,0),N=0,R=!1,U=null,B=null,D=null,G=null,q=null,Q.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ke,bindFramebuffer:dt,getBoundFramebuffer:Be,drawBuffers:Ke,useProgram:at,setBlending:pe,setMaterial:Re,setFlipSided:me,setCullFace:Qe,setLineWidth:Ie,setPolygonOffset:Ze,setScissorTest:je,activeTexture:it,bindTexture:P,unbindTexture:wt,compressedTexImage2D:$e,compressedTexImage3D:ct,texImage2D:L,texImage3D:J,pixelStorei:re,getParameter:O,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:y,texStorage3D:x,texSubImage2D:ge,texSubImage3D:gt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:ne,scissor:ee,viewport:V,reset:le}}function x0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u=new Set,d,f=new WeakMap,v=new Set,b=new FinalizationRegistry(y=>v.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return m?new OffscreenCanvas(y,x):Rs("canvas")}function T(y,x,L){let J=1,O=ne(y);if((O.width>L||O.height>L)&&(J=L/Math.max(O.width,O.height)),J<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let re=Math.floor(J*O.width),ee=Math.floor(J*O.height);d===void 0&&(d=g(re,ee));let V=x?g(re,ee):d;return V.width=re,V.height=ee,V.getContext("2d").drawImage(y,0,0,re,ee),qe("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+re+"x"+ee+")."),V}else return"data"in y&&qe("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),y;return y}function w(y){return y.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function M(y){i.generateMipmap(y)}function C(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(y,x,L,J,O,re=!1){if(y!==null){if(i[y]!==void 0)return i[y];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ee;J&&(ee=e.get("EXT_texture_norm16"),ee||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=x;if(x===i.RED&&(L===i.FLOAT&&(V=i.R32F),L===i.HALF_FLOAT&&(V=i.R16F),L===i.UNSIGNED_BYTE&&(V=i.R8),L===i.UNSIGNED_SHORT&&ee&&(V=ee.R16_EXT),L===i.SHORT&&ee&&(V=ee.R16_SNORM_EXT)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.R8UI),L===i.UNSIGNED_SHORT&&(V=i.R16UI),L===i.UNSIGNED_INT&&(V=i.R32UI),L===i.BYTE&&(V=i.R8I),L===i.SHORT&&(V=i.R16I),L===i.INT&&(V=i.R32I)),x===i.RG&&(L===i.FLOAT&&(V=i.RG32F),L===i.HALF_FLOAT&&(V=i.RG16F),L===i.UNSIGNED_BYTE&&(V=i.RG8),L===i.UNSIGNED_SHORT&&ee&&(V=ee.RG16_EXT),L===i.SHORT&&ee&&(V=ee.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.RG8UI),L===i.UNSIGNED_SHORT&&(V=i.RG16UI),L===i.UNSIGNED_INT&&(V=i.RG32UI),L===i.BYTE&&(V=i.RG8I),L===i.SHORT&&(V=i.RG16I),L===i.INT&&(V=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.RGB8UI),L===i.UNSIGNED_SHORT&&(V=i.RGB16UI),L===i.UNSIGNED_INT&&(V=i.RGB32UI),L===i.BYTE&&(V=i.RGB8I),L===i.SHORT&&(V=i.RGB16I),L===i.INT&&(V=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),L===i.UNSIGNED_INT&&(V=i.RGBA32UI),L===i.BYTE&&(V=i.RGBA8I),L===i.SHORT&&(V=i.RGBA16I),L===i.INT&&(V=i.RGBA32I)),x===i.RGB&&(L===i.UNSIGNED_SHORT&&ee&&(V=ee.RGB16_EXT),L===i.SHORT&&ee&&(V=ee.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),x===i.RGBA){let K=re?Cs:ut.getTransfer(O);L===i.FLOAT&&(V=i.RGBA32F),L===i.HALF_FLOAT&&(V=i.RGBA16F),L===i.UNSIGNED_BYTE&&(V=K===mt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&ee&&(V=ee.RGBA16_EXT),L===i.SHORT&&ee&&(V=ee.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function p(y,x){let L;return y?x===null||x===yn||x===Pi?L=i.DEPTH24_STENCIL8:x===ln?L=i.DEPTH32F_STENCIL8:x===ls&&(L=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===yn||x===Pi?L=i.DEPTH_COMPONENT24:x===ln?L=i.DEPTH_COMPONENT32F:x===ls&&(L=i.DEPTH_COMPONENT16),L}function S(y,x){return w(y)===!0||y.isFramebufferTexture&&y.minFilter!==Et&&y.minFilter!==qt?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function N(y){let x=new WeakRef(y);n.get(y).__ref=x,v.add(x),b.register(y,x,x)}function R(y){let x=n.get(y).__ref;x!==void 0&&(v.delete(x),b.unregister(x))}function U(y){D(y.target)}function B(y){G(y.target)}function D(y){y.removeEventListener("dispose",U),R(y),j(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function G(y){y.removeEventListener("dispose",B),R(y),$(y)}function q(){for(let y of v){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?G(x):D(x))}v.clear(),u.clear()}function j(y){let x=n.get(y);if(x.__webglInit===void 0)return;let L=y.source,J=f.get(L);if(J){let O=J[x.__cacheKey];O.usedTimes--,O.usedTimes===0&&z(y),Object.keys(J).length===0&&f.delete(L)}n.remove(y)}function z(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let L=y.source,J=f.get(L);delete J[x.__cacheKey],a.memory.textures--}function $(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let L=y.depthTexture;if(L&&L.renderTarget===y&&D(L),y.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(x.__webglFramebuffer[O]))for(let re=0;re<x.__webglFramebuffer[O].length;re++)i.deleteFramebuffer(x.__webglFramebuffer[O][re]);else i.deleteFramebuffer(x.__webglFramebuffer[O]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[O])}else{if(Array.isArray(x.__webglFramebuffer))for(let O=0;O<x.__webglFramebuffer.length;O++)i.deleteFramebuffer(x.__webglFramebuffer[O]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let O=0;O<x.__webglColorRenderbuffer.length;O++)x.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[O]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let J=y.textures;for(let O=0,re=J.length;O<re;O++){let ee=n.get(J[O]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(J[O])}n.remove(y)}let Y=0;function te(){Y=0}function fe(){return Y}function ce(y){Y=y}function Ve(){let y=Y;return y>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,y}function Q(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function _e(y,x){let L=n.get(y);if(y.isVideoTexture&&gt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&L.__version!==y.version){let J=y.image;if(J===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(L,y,x);return}}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function Ce(y,x){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){pe(L,y,x);return}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function Ne(y,x){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){pe(L,y,x);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function ye(y,x){let L=n.get(y);if(y.version>0&&L.__version!==y.version){Re(L,y,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let ke={[ea]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},dt={[Et]:i.NEAREST,[Ra]:i.NEAREST_MIPMAP_NEAREST,[xl]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[ah]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Be={[hh]:i.NEVER,[Tl]:i.ALWAYS,[uh]:i.LESS,[Al]:i.LEQUAL,[dh]:i.EQUAL,[wl]:i.GEQUAL,[fh]:i.GREATER,[ph]:i.NOTEQUAL};function Ke(y,x){let L=x.magFilter,J=x.minFilter;if(x.type===ln&&x.format!==En&&x.format!==On&&e.has("OES_texture_float_linear")===!1&&((L!==Et||J!==Et&&J!==Ra)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=Et,J=J!==Et&&J!==qt&&x.mipmaps.length>0?Ra:Et),i.texParameteri(y,i.TEXTURE_WRAP_S,ke[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,ke[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,ke[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,dt[L]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,dt[J]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Et||x.minFilter!==xl&&x.minFilter!==Kn||x.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function at(y,x){let L=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",U),N(x));let J=x.source,O=f.get(J);O===void 0&&(O={},f.set(J,O));let re=Q(x);if(re!==y.__cacheKey){O[re]===void 0&&(O[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),O[re].usedTimes++;let ee=O[y.__cacheKey];ee!==void 0&&(O[y.__cacheKey].usedTimes--,ee.usedTimes===0&&z(x)),y.__cacheKey=re,y.__webglTexture=O[re].texture}return L}function se(y,x,L){return Math.floor(Math.floor(y/L)/x)}function ve(y,x,L,J){let re=y.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,L,J,x.data);else{re.sort((le,E)=>le.start-E.start);let ee=0;for(let le=1;le<re.length;le++){let E=re[ee],X=re[le],ie=E.start+E.count,he=se(X.start,x.width,4),ue=se(E.start,x.width,4);X.start<=ie+1&&he===ue&&se(X.start+X.count-1,x.width,4)===he?E.count=Math.max(E.count,X.start+X.count-E.start):(++ee,re[ee]=X)}re.length=ee+1;let V=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let le=0,E=re.length;le<E;le++){let X=re[le],ie=Math.floor(X.start/4),he=Math.ceil(X.count/4),ue=ie%x.width,de=Math.floor(ie/x.width),ze=he,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,ue,de,ze,ae,L,J,x.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function pe(y,x,L){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);let O=at(y,x),re=x.source;t.bindTexture(J,y.__webglTexture,i.TEXTURE0+L);let ee=n.get(re);if(re.version!==ee.__version||O===!0){if(t.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ae=ut.getPrimaries(ut.workingColorSpace),We=x.colorSpace===Jn?null:ut.getPrimaries(x.colorSpace),Ee=x.colorSpace===Jn||ae===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=T(x.image,!1,s.maxTextureSize);K=Ge(x,K);let oe=r.convert(x.format,x.colorSpace),le=r.convert(x.type),E=A(x.internalFormat,oe,le,x.normalized,x.colorSpace,x.isVideoTexture);Ke(J,x);let X,ie=x.mipmaps,he=x.isVideoTexture!==!0,ue=ee.__version===void 0||O===!0,de=re.dataReady,ze=S(x,K);if(x.isDepthTexture)E=p(x.format===On,x.type),ue&&(he?t.texStorage2D(i.TEXTURE_2D,1,E,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,E,K.width,K.height,0,oe,le,null));else if(x.isDataTexture)if(ie.length>0){he&&ue&&t.texStorage2D(i.TEXTURE_2D,ze,E,ie[0].width,ie[0].height);for(let ae=0,We=ie.length;ae<We;ae++)X=ie[ae],he?de&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,oe,le,X.data):t.texImage2D(i.TEXTURE_2D,ae,E,X.width,X.height,0,oe,le,X.data);x.generateMipmaps=!1}else he?(ue&&t.texStorage2D(i.TEXTURE_2D,ze,E,K.width,K.height),de&&ve(x,K,oe,le)):t.texImage2D(i.TEXTURE_2D,0,E,K.width,K.height,0,oe,le,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){he&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,E,ie[0].width,ie[0].height,K.depth);for(let ae=0,We=ie.length;ae<We;ae++)if(X=ie[ae],x.format!==cn)if(oe!==null)if(he){if(de)if(x.layerUpdates.size>0){let Ee=Nl(X.width,X.height,x.format,x.type);for(let xe of x.layerUpdates){let Pe=X.data.subarray(xe*Ee/X.data.BYTES_PER_ELEMENT,(xe+1)*Ee/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,xe,X.width,X.height,1,oe,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,K.depth,oe,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,E,X.width,X.height,K.depth,0,X.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,K.depth,oe,le,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,E,X.width,X.height,K.depth,0,oe,le,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{he&&ue&&t.texStorage2D(i.TEXTURE_2D,ze,E,ie[0].width,ie[0].height);for(let ae=0,We=ie.length;ae<We;ae++)X=ie[ae],x.format!==cn?oe!==null?he?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,E,X.width,X.height,0,X.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?de&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,oe,le,X.data):t.texImage2D(i.TEXTURE_2D,ae,E,X.width,X.height,0,oe,le,X.data)}else if(x.isDataArrayTexture)if(he){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,E,K.width,K.height,K.depth),de)if(x.layerUpdates.size>0){let ae=Nl(K.width,K.height,x.format,x.type);for(let We of x.layerUpdates){let Ee=K.data.subarray(We*ae/K.data.BYTES_PER_ELEMENT,(We+1)*ae/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,K.width,K.height,1,oe,le,Ee)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,le,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,E,K.width,K.height,K.depth,0,oe,le,K.data);else if(x.isData3DTexture)he?(ue&&t.texStorage3D(i.TEXTURE_3D,ze,E,K.width,K.height,K.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,le,K.data)):t.texImage3D(i.TEXTURE_3D,0,E,K.width,K.height,K.depth,0,oe,le,K.data);else if(x.isFramebufferTexture){if(ue)if(he)t.texStorage2D(i.TEXTURE_2D,ze,E,K.width,K.height);else{let ae=K.width,We=K.height;for(let Ee=0;Ee<ze;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,E,ae,We,0,oe,le,null),ae>>=1,We>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ae){ae.appendChild(K),u.add(x),ae.onpaint=Pe=>{let vt=Pe.changedElements;for(let H of u)vt.includes(H.image)&&(H.needsUpdate=!0)},ae.requestPaint();return}let We;try{We=ae.getElementImageDefaultSize(K)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;ae.requestPaint();return}let Ee=Math.ceil(We.width),xe=Math.ceil(We.height);if(Ee===0||xe===0)return;(ue||y.__width!==Ee||y.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Ee,y.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ee,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(he&&ue){let ae=ne(ie[0]);t.texStorage2D(i.TEXTURE_2D,ze,E,ae.width,ae.height)}for(let ae=0,We=ie.length;ae<We;ae++)X=ie[ae],he?de&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,oe,le,X):t.texImage2D(i.TEXTURE_2D,ae,E,oe,le,X);x.generateMipmaps=!1}else if(he){if(ue){let ae=ne(K);t.texStorage2D(i.TEXTURE_2D,ze,E,ae.width,ae.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,le,K)}else t.texImage2D(i.TEXTURE_2D,0,E,oe,le,K);w(x)&&x.mipmapsAutoUpdate===!0&&M(J),ee.__version=re.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Re(y,x,L){if(x.image.length!==6)return;let J=at(y,x),O=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+L);let re=n.get(O);if(O.version!==re.__version||J===!0){t.activeTexture(i.TEXTURE0+L);let ee=ut.getPrimaries(ut.workingColorSpace),V=x.colorSpace===Jn?null:ut.getPrimaries(x.colorSpace),K=x.colorSpace===Jn||ee===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=x.isCompressedTexture||x.image[0].isCompressedTexture,le=x.image[0]&&x.image[0].isDataTexture,E=[];for(let xe=0;xe<6;xe++)!oe&&!le?E[xe]=T(x.image[xe],!0,s.maxCubemapSize):E[xe]=le?x.image[xe].image:x.image[xe],E[xe]=Ge(x,E[xe]);let X=E[0],ie=r.convert(x.format,x.colorSpace),he=r.convert(x.type),ue=A(x.internalFormat,ie,he,x.normalized,x.colorSpace),de=x.isVideoTexture!==!0,ze=re.__version===void 0||J===!0,ae=O.dataReady,We=S(x,X);Ke(i.TEXTURE_CUBE_MAP,x);let Ee;if(x.isDepthTexture){if(ue=p(x.format===On,x.type),ze)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,X.width,X.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,X.width,X.height,0,ie,he,null)}else if(oe){de&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ue,X.width,X.height);for(let xe=0;xe<6;xe++){Ee=E[xe].mipmaps;for(let Pe=0;Pe<Ee.length;Pe++){let vt=Ee[Pe];x.format!==cn?ie!==null?de?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,vt.width,vt.height,ie,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,ue,vt.width,vt.height,0,vt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,vt.width,vt.height,ie,he,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,ue,vt.width,vt.height,0,ie,he,vt.data)}}}else{if(Ee=x.mipmaps,de&&ze){Ee.length>0&&We++;let xe=ne(E[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ue,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(le){de?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,E[xe].width,E[xe].height,ie,he,E[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,E[xe].width,E[xe].height,0,ie,he,E[xe].data);for(let Pe=0;Pe<Ee.length;Pe++){let H=Ee[Pe].image[xe].image;de?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,H.width,H.height,ie,he,H.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,ue,H.width,H.height,0,ie,he,H.data)}}else{de?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,he,E[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,ie,he,E[xe]);for(let Pe=0;Pe<Ee.length;Pe++){let vt=Ee[Pe];de?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,ie,he,vt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,ue,ie,he,vt.image[xe])}}}w(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),re.__version=O.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function me(y,x,L,J,O,re){let ee=r.convert(L.format,L.colorSpace),V=r.convert(L.type),K=A(L.internalFormat,ee,V,L.normalized,L.colorSpace),oe=n.get(x),le=n.get(L);if(le.__renderTarget=x,!oe.__hasExternalTextures){let E=Math.max(1,x.width>>re),X=Math.max(1,x.height>>re);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,re,K,E,X,x.depth,0,ee,V,null):t.texImage2D(O,re,K,E,X,0,ee,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,O,le.__webglTexture,0,ct(x)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,O,le.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(y,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let J=x.depthTexture,O=J&&J.isDepthTexture?J.type:null,re=p(x.stencilBuffer,O),ee=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),re,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,y)}else{let J=x.textures;for(let O=0;O<J.length;O++){let re=J[O],ee=r.convert(re.format,re.colorSpace),V=r.convert(re.type),K=A(re.internalFormat,ee,V,re.normalized,re.colorSpace);ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),K,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(y,x,L){let J=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(x.depthTexture);O.__renderTarget=x;let re=J?x.depthTexture.image[0]:x.depthTexture.image;(!O.__webglTexture||re.width!==x.width||re.height!==x.height)&&(re.width=x.width,re.height=x.height,x.depthTexture.needsUpdate=!0),J?ye(x.depthTexture,0):_e(x.depthTexture,0);let ee=O.__webglTexture,V=ct(x),K=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,oe=x.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===En)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,ee,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,ee,0);else if(x.depthTexture.format===On)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,ee,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(y){let x=n.get(y),L=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let J=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let O=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",O)};J.addEventListener("dispose",O),x.__depthDisposeCallback=O}x.__boundDepthTexture=J}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(L)for(let J=0;J<6;J++)Ie(x.__webglFramebuffer[J],y,J);else y.texture.mipmaps.length>0?Ie(x.__webglFramebuffer[0],y,0):Ie(x.__webglFramebuffer,y,0);else if(L){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),Qe(x.__webglDepthbuffer[J],y,!1);else{let O=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,re)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Qe(x.__webglDepthbuffer,y,!1);else{let O=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(y,x,L){let J=n.get(y);x!==void 0&&me(J.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Ze(y)}function it(y){let x=y.texture,L=n.get(y),J=n.get(x);y.addEventListener("dispose",B),N(y);let O=y.textures,re=y.isWebGLCubeRenderTarget===!0,ee=O.length>1;if(ee||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,a.memory.textures++),re){L.__webglFramebuffer=[];for(let V=0;V<6;V++)if(x.mipmaps.length>0){L.__webglFramebuffer[V]=[];for(let K=0;K<x.mipmaps.length;K++)L.__webglFramebuffer[V][K]=i.createFramebuffer()}else L.__webglFramebuffer[V]=i.createFramebuffer()}else{if(x.mipmaps.length>0){L.__webglFramebuffer=[];for(let V=0;V<x.mipmaps.length;V++)L.__webglFramebuffer[V]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(ee)for(let V=0,K=O.length;V<K;V++){let oe=n.get(O[V]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&ge(y)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let V=0;V<O.length;V++){let K=O[V];L.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[V]);let oe=r.convert(K.format,K.colorSpace),le=r.convert(K.type),E=A(K.internalFormat,oe,le,K.normalized,K.colorSpace,y.isXRRenderTarget===!0),X=ct(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,E,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,L.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(L.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,x);for(let V=0;V<6;V++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)me(L.__webglFramebuffer[V][K],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,K);else me(L.__webglFramebuffer[V],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);w(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let V=0,K=O.length;V<K;V++){let oe=O[V],le=n.get(oe),E=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(E=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,le.__webglTexture),Ke(E,oe),me(L.__webglFramebuffer,y,oe,i.COLOR_ATTACHMENT0+V,E,0),w(oe)&&M(E)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(V=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,J.__webglTexture),Ke(V,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)me(L.__webglFramebuffer[K],y,x,i.COLOR_ATTACHMENT0,V,K);else me(L.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,V,0);w(x)?M(V):x.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Ze(y)}function P(y){let x=y.textures;for(let L=0,J=x.length;L<J;L++){let O=x[L];if(w(O)&&O.mipmapsAutoUpdate===!0){let re=C(y),ee=n.get(O).__webglTexture;t.bindTexture(re,ee),M(re),t.unbindTexture()}}}let wt=[];function $e(y){if(y.samples>0){if(ge(y)===!1){let x=y.textures,L=y.width,J=y.height,O=i.COLOR_BUFFER_BIT,re=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(y),V=x.length>1;if(V)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[oe]);let le=n.get(x[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,L,J,0,0,L,J,O,i.NEAREST),l===!0&&(wt.length=0,wt.push(i.COLOR_ATTACHMENT0+oe),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&wt.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[oe]);let le=n.get(x[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ct(y){return Math.min(s.maxSamples,y.samples)}function ge(y){let x=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function gt(y){let x=a.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function Ge(y,x){let L=y.colorSpace,J=y.format,O=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||L!==Es&&L!==Jn&&(ut.getTransfer(L)===mt?(J!==cn||O!==jt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",L)),x}function ne(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=te,this.getTextureUnits=fe,this.setTextureUnits=ce,this.setTexture2D=_e,this.setTexture2DArray=Ce,this.setTexture3D=Ne,this.setTextureCube=ye,this.rebindTextures=je,this.setupRenderTarget=it,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ge,this.dispose=q}function v0(i,e){function t(n,s=Jn){let r,a=ut.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vl)return i.BYTE;if(n===_l)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===Sl)return i.ALPHA;if(n===bl)return i.RGB;if(n===cn)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===za||n===ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===cr||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Ha)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cr)return r.COMPRESSED_RG11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===Za||n===Ka||n===Ja||n===Qa||n===ja||n===$a||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ho||n===uo||n===hr||n===fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:_0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Cn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null,b=typeof XRWebGLBinding<"u",m=new Jl,g={},T=t.getContextAttributes(),w=null,M=null,C=[],A=[],p=new be,S=null,N=null,R=new Qt;R.viewport=new St;let U=new Qt;U.viewport=new St;let B=[R,U],D=new Ta,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _e=C[Q];return _e===void 0&&(_e=new $i,C[Q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Q){let _e=C[Q];return _e===void 0&&(_e=new $i,C[Q]=_e),_e.getGripSpace()},this.getHand=function(Q){let _e=C[Q];return _e===void 0&&(_e=new $i,C[Q]=_e),_e.getHandSpace()};function j(Q){let _e=A.indexOf(Q.inputSource);if(_e===-1)return;let Ce=C[_e];Ce!==void 0&&(Ce.update(Q.inputSource,Q.frame,c||a),Ce.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<C.length;Q++){let _e=A[Q];_e!==null&&(A[Q]=null,C[Q].disconnect(_e))}G=null,q=null,m.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),N!==null){let Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ne=null,ye=null;T.depth&&(ye=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=T.stencil?On:En,Ne=T.stencil?Pi:yn);let ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new sn(d.textureWidth,d.textureHeight,{format:cn,type:jt,depthTexture:new Yn(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:cn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Q){for(let _e=0;_e<Q.removed.length;_e++){let Ce=Q.removed[_e],Ne=A.indexOf(Ce);Ne>=0&&(A[Ne]=null,C[Ne].disconnect(Ce))}for(let _e=0;_e<Q.added.length;_e++){let Ce=Q.added[_e],Ne=A.indexOf(Ce);if(Ne===-1){for(let ke=0;ke<C.length;ke++)if(ke>=A.length){A.push(Ce),Ne=ke;break}else if(A[ke]===null){A[ke]=Ce,Ne=ke;break}if(Ne===-1)break}let ye=C[Ne];ye&&ye.connect(Ce)}}function Y(Q,_e){_e===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_e.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let _e=Q.near,Ce=Q.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),D.near=U.near=R.near=_e,D.far=U.far=R.far=Ce,(G!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,q=D.far),D.layers.mask=Q.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Ne=Q.parent,ye=D.cameras;Y(D,Ne);for(let ke=0;ke<ye.length;ke++)Y(ye[ke],Ne);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),te(Q,D,Ne)};function te(Q,_e,Ce){Ce===null?Q.matrix.copy(_e.matrixWorld):(Q.matrix.copy(Ce.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_e.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_e.projectionMatrix),Q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Qi*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Q){return g[Q]};let fe=null;function ce(Q,_e){if(h=_e.getViewerPose(c||a),v=_e,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ne=!1;Ce.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let Be=0;Be<Ce.length;Be++){let Ke=Ce[Be],at=null;if(f!==null)at=f.getViewport(Ke);else{let ve=u.getViewSubImage(d,Ke);at=ve.viewport,Be===0&&(e.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(M))}let se=B[Be];se===void 0&&(se=new Qt,se.layers.enable(Be),se.viewport=new St,B[Be]=se),se.matrix.fromArray(Ke.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ke.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(at.x,at.y,at.width,at.height),Be===0&&(D.matrix.copy(se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(se)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Be=u.getDepthInformation(Ce[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(ye&&ye.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<Ce.length;Be++){let Ke=Ce[Be].camera;if(Ke){let at=g[Ke];at||(at=new zs,g[Ke]=at);let se=u.getCameraImage(Ke);at.sourceTexture=se}}}}for(let Ce=0;Ce<C.length;Ce++){let Ne=A[Ce],ye=C[Ce];Ne!==null&&ye!==void 0&&ye.update(Ne,_e,c||a)}fe&&fe(Q,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),v=null}let Ve=new Qh;Ve.setAnimationLoop(ce),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}},M0=new xt,ou=new Je;ou.set(-1,0,0,0,1,0,0,0,1);function S0(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ll(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,T,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=e.get(g),w=T.envMap,M=T.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(M0.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ou),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,T,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,T){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let T=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b0(i,e,t,n){let s={},r={};function a(T,w){let M=w.program;n.uniformBlockBinding(T,M,s[T.id])}function o(T,w){let M=s[T.id];M===void 0&&(v(T),M=l(T),s[T.id]=M,T.addEventListener("dispose",m));let C=w.program;n.updateUBOMapping(T,C);let A=e.render.frame;r[T.id]!==A&&(c(T),r[T.id]=A)}function l(T){let w=i.createBuffer(),M=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(T){let w=s[T.id],M=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,p=M.length;A<p;A++){let S=M[A];if(Array.isArray(S))for(let N=0,R=S.length;N<R;N++)h(S[N],A,N,C);else h(S,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,w,M,C){if(d(T,w,M,C)===!0){let A=T.__offset,p=T.value;if(Array.isArray(p)){let S=0;for(let N=0;N<p.length;N++){let R=p[N],U=b(R,!0);u(R,T.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,T.__data)}}function u(T,w,M){typeof T=="number"||typeof T=="boolean"?w[M]=T:T.isMatrix3?(w[M]=T.elements[0],w[M+1]=T.elements[1],w[M+2]=T.elements[2],w[M+3]=0,w[M+4]=T.elements[3],w[M+5]=T.elements[4],w[M+6]=T.elements[5],w[M+7]=0,w[M+8]=T.elements[6],w[M+9]=T.elements[7],w[M+10]=T.elements[8],w[M+11]=0):ArrayBuffer.isView(T)?w.set(T.subarray(0,w.length-M),M):T.toArray(w,M)}function d(T,w,M,C){let A=T.value,p=w+"_"+M;if(Array.isArray(A)){C[p]===void 0&&(C[p]=[]);let S=C[p],N=!1;for(let R=0;R<A.length;R++)f(A[R],S,R)===!0&&(N=!0);return N}return f(A,C,p)}function f(T,w,M){if(w[M]===void 0)return typeof T=="number"||typeof T=="boolean"?w[M]=T:ArrayBuffer.isView(T)?w[M]=T.slice():w[M]=T.clone(),!0;{let C=w[M];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[M]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(C.equals(T)===!1)return C.copy(T),!0}}return!1}function v(T){let w=T.uniforms,M=0,C=16;for(let p=0,S=w.length;p<S;p++){let N=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,U=N.length;R<U;R++){let B=N[R],D=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(w[p])||Array.isArray(B.value),q=M;for(let z=0,$=D.length;z<$;z++){let Y=D[z],te=b(Y,G),fe=M%C,ce=fe%te.boundary,Ve=fe+ce;M+=ce,Ve!==0&&C-Ve<te.storage&&(M+=C-Ve),z===0&&(q=M),M+=te.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((M-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let A=M%C;return A>0&&(M+=C-A),T.__size=M,T.__cache={},this}function b(T,w){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=16,M.storage=48):T.isMatrix4?(M.boundary=16,M.storage=64):T.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(M.boundary=16,M.storage=T.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",T),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(T){let w=T.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var A0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function w0(){return zn===null&&(zn=new Mi(A0,16,16,ui,$t),zn.name="DFG_LUT",zn.minFilter=qt,zn.magFilter=qt,zn.wrapS=wn,zn.wrapT=wn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var vo=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=jt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let b=f,m=new Set([Fa,Na,Ua]),g=new Set([jt,yn,ls,Pi,Ia,La]),T=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,p=[],S=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,D=null,G=null,q=null;this._outputColorSpace=nn;let j=0,z=0,$=null,Y=-1,te=null,fe=new St,ce=new St,Ve=null,Q=new rt(0),_e=0,Ce=t.width,Ne=t.height,ye=1,ke=null,dt=null,Be=new St(0,0,Ce,Ne),Ke=new St(0,0,Ce,Ne),at=!1,se=new ii,ve=new oa,pe=!1,Re=!1,me=new xt,Qe=new F,Ie=new St,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function it(){return $===null?ye:1}let P=n;function wt(_,I){return t.getContext(_,I)}let $e,ct,ge,gt,Ge,ne,y,x,L,J,O,re,ee,V,K,oe,le,E,X,ie,he,ue,de;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",xe,!1),P===null){let I="webgl2";if(P=wt(I,_),P===null)throw wt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(_){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Xe("WebGLRenderer: "+_.message),_}function ze(){$e=new Fm(P),$e.init(),he=new v0(P,$e),ct=new wm(P,$e,e,he),ge=new g0(P,$e),ct.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),D=P.createFramebuffer(),G=P.createFramebuffer(),q=P.createFramebuffer(),gt=new zm(P),Ge=new n0,ne=new x0(P,$e,ge,Ge,ct,he,gt),y=new Nm(R),x=new Od(P),ue=new bm(P,x),L=new Om(P,x,gt,ue),J=new Gm(P,L,x,ue,gt),E=new km(P,ct,ne),K=new Tm(Ge),O=new t0(R,y,$e,ct,ue,K),re=new S0(R,Ge),ee=new s0,V=new h0($e),le=new Sm(R,y,ge,J,v,l),oe=new m0(R,J,ct),de=new b0(P,gt,ct,ge),X=new Am(P,$e,gt),ie=new Bm(P,$e,gt),gt.programs=O.programs,R.capabilities=ct,R.extensions=$e,R.properties=Ge,R.renderLists=ee,R.shadowMap=oe,R.state=ge,R.info=gt}b!==jt&&(N=new Vm(b,t.width,t.height,o,s,r));let ae=new Ql(R,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=$e.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=$e.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(_){_===void 0||_===ye||(ye=_,this.setSize(Ce,Ne,!1))},this.getSize=function(_){return _.set(Ce,Ne)},this.setSize=function(_,I,Z=!0){if(ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=_,Ne=I,t.width=Math.floor(_*ye),t.height=Math.floor(I*ye),Z===!0&&(t.style.width=_+"px",t.style.height=I+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(Ce*ye,Ne*ye).floor()},this.setDrawingBufferSize=function(_,I,Z){Ce=_,Ne=I,ye=Z,t.width=Math.floor(_*Z),t.height=Math.floor(I*Z),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,I)},this.setEffects=function(_){if(b===jt){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let I=0;I<_.length;I++)if(_[I].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(fe)},this.getViewport=function(_){return _.copy(Be)},this.setViewport=function(_,I,Z,k){_.isVector4?Be.set(_.x,_.y,_.z,_.w):Be.set(_,I,Z,k),ge.viewport(fe.copy(Be).multiplyScalar(it()).round())},this.getScissor=function(_){return _.copy(Ke)},this.setScissor=function(_,I,Z,k){_.isVector4?Ke.set(_.x,_.y,_.z,_.w):Ke.set(_,I,Z,k),ge.scissor(ce.copy(Ke).multiplyScalar(it()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(_){ge.setScissorTest(at=_)},this.setOpaqueSort=function(_){ke=_},this.setTransparentSort=function(_){dt=_},this.getClearColor=function(_){return _.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,Z=!0){let k=0;if(_){let W=!1;if($!==null){let Me=$.texture.format;W=m.has(Me)}if(W){let Me=$.texture.type,De=g.has(Me),Se=le.getClearColor(),Te=le.getClearAlpha(),He=Se.r,Ye=Se.g,ht=Se.b;De?(T[0]=He,T[1]=Ye,T[2]=ht,T[3]=Te,P.clearBufferuiv(P.COLOR,0,T)):(w[0]=He,w[1]=Ye,w[2]=ht,w[3]=Te,P.clearBufferiv(P.COLOR,0,w))}else k|=P.COLOR_BUFFER_BIT}I&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),B=_},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),N!==null&&N.dispose(),le.dispose(),ee.dispose(),V.dispose(),ne.dispose(),Ge.dispose(),y.dispose(),J.dispose(),L.dispose(),ue.dispose(),de.dispose(),O.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Fe),ae.removeEventListener("sessionend",tt),lt.stop()};function We(_){_.preventDefault(),Cl("WebGLRenderer: Context Lost."),U=!0}function Ee(){Cl("WebGLRenderer: Context Restored."),U=!1;let _=gt.autoReset,I=oe.enabled,Z=oe.autoUpdate,k=oe.needsUpdate,W=oe.type;ze(),gt.autoReset=_,oe.enabled=I,oe.autoUpdate=Z,oe.needsUpdate=k,oe.type=W}function xe(_){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Pe(_){let I=_.target;I.removeEventListener("dispose",Pe),vt(I)}function vt(_){H(_),Ge.remove(_)}function H(_){let I=Ge.get(_).programs;I!==void 0&&(I.forEach(function(Z){O.releaseProgram(Z)}),(_.isShaderMaterial||_.isNodeMaterial)&&O.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,Z,k,W,Me){I===null&&(I=Ze);let De=W.isMesh&&W.matrixWorld.determinantAffine()<0,Se=cu(_,I,Z,k,W);ge.setMaterial(k,De);let Te=Z.index,He=1;if(k.wireframe===!0){if(Te=L.getWireframeAttribute(Z),Te===void 0)return;He=2}let Ye=Z.drawRange,ht=Z.attributes.position,Oe=Ye.start*He,ot=(Ye.start+Ye.count)*He;Me!==null&&(Oe=Math.max(Oe,Me.start*He),ot=Math.min(ot,(Me.start+Me.count)*He)),Te!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Te.count)):ht!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,ht.count));let Rt=ot-Oe;if(Rt<0||Rt===1/0)return;ue.setup(W,k,Se,Z,Te);let Mt,yt=X;if(Te!==null&&(Mt=x.get(Te),yt=ie,yt.setIndex(Mt)),W.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*it()),yt.setMode(P.LINES)):yt.setMode(P.TRIANGLES);else if(W.isLine){let zt=k.linewidth;zt===void 0&&(zt=1),ge.setLineWidth(zt*it()),W.isLineSegments?yt.setMode(P.LINES):W.isLineLoop?yt.setMode(P.LINE_LOOP):yt.setMode(P.LINE_STRIP)}else W.isPoints?yt.setMode(P.POINTS):W.isSprite&&yt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if($e.get("WEBGL_multi_draw"))yt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zt=W._multiDrawStarts,Ue=W._multiDrawCounts,Xt=W._multiDrawCount,pt=Te?x.get(Te).bytesPerElement:1,di=Ge.get(k).currentProgram.getUniforms();for(let kt=0;kt<Xt;kt++)di.setValue(P,"_gl_DrawID",kt),yt.render(zt[kt]/pt,Ue[kt])}else if(W.isInstancedMesh)yt.renderInstances(Oe,Rt,W.count);else if(Z.isInstancedBufferGeometry){let zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ue=Math.min(Z.instanceCount,zt);yt.renderInstances(Oe,Rt,Ue)}else yt.render(Oe,Rt)};function we(_,I,Z,k){B!==null&&_.isNodeMaterial&&B.setObject(k,_),pe===!0&&K.setState(_,Z,!1),_.transparent===!0&&_.side===Nn&&_.forceSinglePass===!1?(_.side=Bt,_.needsUpdate=!0,ps(_,I,k),_.side=ci,_.needsUpdate=!0,ps(_,I,k),_.side=Nn):ps(_,I,k)}this.compile=function(_,I,Z=null){Z===null&&(Z=_),B!==null&&B.renderStart(_,I,Z),A=V.get(Z),A.init(I),S.push(A),Z.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),_!==Z&&_.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),Re=this.localClippingEnabled,pe=K.init(this.clippingPlanes,Re),pe===!0&&K.setGlobalState(this.clippingPlanes,I),B!==null&&oe.render(A.state.shadowsArray,Z,I);let k=new Set;return _.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Me=W.material;if(Me)if(Array.isArray(Me))for(let De=0;De<Me.length;De++){let Se=Me[De];we(Se,Z,I,W),k.add(Se)}else we(Me,Z,I,W),k.add(Me)}),A=S.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(_,I,Z=null){let k=this.compile(_,I,Z);return new Promise(W=>{function Me(){if(k.forEach(function(De){let Te=Ge.get(De).currentProgram;(Te===void 0||Te.isReady())&&k.delete(De)}),k.size===0){W(_);return}setTimeout(Me,10)}$e.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Le=null;function _t(_){Le&&Le(_)}function Fe(){lt.stop()}function tt(){lt.start()}let lt=new Qh;lt.setAnimationLoop(_t),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(_){Le=_,ae.setAnimationLoop(_),_===null?lt.stop():lt.start()},ae.addEventListener("sessionstart",Fe),ae.addEventListener("sessionend",tt),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(_,I);let Z=ae.enabled===!0&&ae.isPresenting===!0,k=N!==null&&($===null||Z)&&N.begin(R,$);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,I,$),A=V.get(_,S.length),A.init(I),A.state.textureUnits=ne.getTextureUnits(),S.push(A),me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ve.setFromArrayCamera(I):se.setFromProjectionMatrix(me,un,I.reversedDepth),Re=this.localClippingEnabled,pe=K.init(this.clippingPlanes,Re),C=ee.get(_,p.length),C.init(),p.push(C),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=R.xr.getDepthSensingMesh();De!==null&&et(De,I,-1/0,R.sortObjects)}et(_,I,0,R.sortObjects),C.finish(),B!==null&&B.updateLights(A.state.lightsArray),R.sortObjects===!0&&C.sort(ke,dt),je=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,je&&le.addToRenderList(C,_),this.info.autoReset===!0&&this.info.reset(),pe===!0&&K.beginShadows();let W=A.state.shadowsArray;if(oe.render(W,_,I),pe===!0&&K.endShadows(),(k&&N.hasRenderPass())===!1){let De=C.opaque,Se=C.transmissive;if(A.setupLights(),I.isArrayCamera){let Te=I.cameras;if(Se.length>0)for(let He=0,Ye=Te.length;He<Ye;He++){let ht=Te[He];Mn(De,Se,_,ht)}je&&le.render(_);for(let He=0,Ye=Te.length;He<Ye;He++){let ht=Te[He];Kt(C,_,ht,ht.viewport)}}else Se.length>0&&Mn(De,Se,_,I),je&&le.render(_),Kt(C,_,I)}$!==null&&z===0&&(ne.updateMultisampleRenderTarget($),ne.updateRenderTargetMipmap($)),k&&N.end(R),_.isScene===!0&&_.onAfterRender(R,_,I),ue.resetDefaultState(),Y=-1,te=null,S.pop(),S.length>0?(A=S[S.length-1],ne.setTextureUnits(A.state.textureUnits),pe===!0&&K.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,B!==null&&B.renderEnd()};function et(_,I,Z,k){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)Z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLight)A.pushLight(_),_.castShadow&&A.pushShadow(_);else if(_.isSprite){let De=I.isArrayCamera?ve:se;if(!_.frustumCulled||_.intersectsFrustum(De)){k&&Ie.setFromMatrixPosition(_.matrixWorld).applyMatrix4(me);let Se=J.update(_),Te=_.material;Te.visible&&C.push(_,Se,Te,Z,Ie.z,null,I)}}else if(_.isMesh||_.isLine||_.isPoints){let De=I.isArrayCamera?ve:se;if(!_.frustumCulled||_.intersectsFrustum(De)){let Se=J.update(_),Te=_.material;if(k&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ie.copy(_.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ie.copy(Se.boundingSphere.center)),Ie.applyMatrix4(_.matrixWorld).applyMatrix4(me)),Array.isArray(Te)){let He=Se.groups;for(let Ye=0,ht=He.length;Ye<ht;Ye++){let Oe=He[Ye],ot=Te[Oe.materialIndex];ot&&ot.visible&&C.push(_,Se,ot,Z,Ie.z,Oe,I)}}else Te.visible&&C.push(_,Se,Te,Z,Ie.z,null,I)}}}let Me=_.children;for(let De=0,Se=Me.length;De<Se;De++)et(Me[De],I,Z,k)}function Kt(_,I,Z,k){let{opaque:W,transmissive:Me,transparent:De}=_;A.setupLightsView(Z),pe===!0&&K.setGlobalState(R.clippingPlanes,Z),k&&ge.viewport(fe.copy(k)),W.length>0&&Jt(W,I,Z),Me.length>0&&Jt(Me,I,Z),De.length>0&&Jt(De,I,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Mn(_,I,Z,k){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Oe=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new sn(1,1,{generateMipmaps:!0,type:Oe?$t:jt,minFilter:Kn,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Me=A.state.transmissionRenderTarget[k.id],De=k.viewport||fe;Me.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Te=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Q),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),je&&le.render(Z);let Ye=R.toneMapping;R.toneMapping=Fn;let ht=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),pe===!0&&K.setGlobalState(R.clippingPlanes,k),Jt(_,Z,k),ne.updateMultisampleRenderTarget(Me),ne.updateRenderTargetMipmap(Me),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ot=0,Rt=I.length;ot<Rt;ot++){let Mt=I[ot],{object:yt,geometry:zt,material:Ue,group:Xt}=Mt;if(Ue.side===Nn&&yt.layers.test(k.layers)){let pt=Ue.side;Ue.side=Bt,Ue.needsUpdate=!0,Ct(yt,Z,k,zt,Ue,Xt),Ue.side=pt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(ne.updateMultisampleRenderTarget(Me),ne.updateRenderTargetMipmap(Me))}R.setRenderTarget(Se,Te,He),R.setClearColor(Q,_e),ht!==void 0&&(k.viewport=ht),R.toneMapping=Ye}function Jt(_,I,Z){let k=I.isScene===!0?I.overrideMaterial:null;for(let W=0,Me=_.length;W<Me;W++){let De=_[W],{object:Se,geometry:Te,group:He}=De,Ye=De.material;Ye.allowOverride===!0&&k!==null&&(Ye=k),Se.layers.test(Z.layers)&&Ct(Se,I,Z,Te,Ye,He)}}function Ct(_,I,Z,k,W,Me){B!==null&&W.isNodeMaterial&&B.setObject(_,W),_.onBeforeRender(R,I,Z,k,W,Me),_.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),W.onBeforeRender(R,I,Z,k,_,Me),W.transparent===!0&&W.side===Nn&&W.forceSinglePass===!1?(W.side=Bt,W.needsUpdate=!0,R.renderBufferDirect(Z,I,k,W,_,Me),W.side=ci,W.needsUpdate=!0,R.renderBufferDirect(Z,I,k,W,_,Me),W.side=Nn):R.renderBufferDirect(Z,I,k,W,_,Me),_.onAfterRender(R,I,Z,k,W,Me)}function Nt(_){let I=0;for(let Z of _)Z.texture!==null&&I++;return I}function ps(_,I,Z){I.isScene!==!0&&(I=Ze);let k=Ge.get(_),W=A.state.lights,Me=A.state.shadowsArray,De=W.state.version,Se=O.getParameters(_,W.state,Me,I,Z,A.state.lightProbeGridArray),Te=O.getProgramCacheKey(Se),He=k.programs;k.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;let Ye=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;k.envMap=y.get(_.envMap||k.environment,Ye),k.envMapRotation=k.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,He===void 0&&(_.addEventListener("dispose",Pe),He=new Map,k.programs=He,k.programVariants=new Map);let ht=He.get(Te);if(ht!==void 0){if(k.currentProgram===ht&&k.lightsStateVersion===De)return $l(_,Se),ht}else Se.uniforms=O.getUniforms(_),B!==null&&_.isNodeMaterial&&B.build(_,Z,Se),_.onBeforeCompile(Se,R),ht=O.acquireProgram(Se,Te),He.set(Te,ht),k.uniforms=Se.uniforms;let Oe=k.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Oe.clippingPlanes=K.uniform),$l(_,Se),k.needsLights=uu(_),k.lightsStateVersion=De,k.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.sunLights.value=W.state.sun,Oe.sunLightShadows.value=W.state.sunShadow,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.sunShadowMatrix.value=W.state.sunShadowMatrix,Oe.sunShadowCascade.value=W.state.sunShadowCascade,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),k.numLightProbeGrids=Nt(A.state.lightProbeGridArray),k.currentProgram=ht,k.uniformsList=null,ht}function lu(_,I,Z,k,W){let Me=Ge.get(_),De=Me.currentProgram.id+","+k+","+W,Se=Me.programVariants.get(De);return Se===void 0?(Se=ps(_,I,Z),Me.programVariants.set(De,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=k,Me.toneMapping=W),Se}function jl(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=cs.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function $l(_,I){let Z=Ge.get(_);Z.outputColorSpace=I.outputColorSpace,Z.batching=I.batching,Z.batchingColor=I.batchingColor,Z.instancing=I.instancing,Z.instancingColor=I.instancingColor,Z.instancingMorph=I.instancingMorph,Z.skinning=I.skinning,Z.morphTargets=I.morphTargets,Z.morphNormals=I.morphNormals,Z.morphColors=I.morphColors,Z.morphTargetsCount=I.morphTargetsCount,Z.numClippingPlanes=I.numClippingPlanes,Z.numIntersection=I.numClipIntersection,Z.vertexAlphas=I.vertexAlphas,Z.vertexTangents=I.vertexTangents,Z.toneMapping=I.toneMapping}function cu(_,I,Z,k,W){I.isScene!==!0&&(I=Ze),ne.resetTextureUnits();let Me=I.fog,De=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,Se=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ut.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,He=y.get(k.envMap||De,Te),Ye=k.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Oe=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,Rt=!!Z.morphAttributes.color,Mt=Fn;k.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Mt=R.toneMapping);let yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,zt=yt!==void 0?yt.length:0,Ue=Ge.get(k),Xt=A.state.lights;if(pe===!0&&(Re===!0||_!==te)){let bt=_===te&&k.id===Y;K.setState(k,_,bt)}let pt=!1,di=!1;k.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Xt.state.version||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==He||k.fog===!0&&Ue.fog!==Me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==K.numPlanes||Ue.numIntersection!==K.numIntersection)||Ue.vertexAlphas!==Ye||Ue.vertexTangents!==ht||Ue.morphTargets!==Oe||Ue.morphNormals!==ot||Ue.morphColors!==Rt||Ue.morphTargetsCount!==zt||Ue.numLightProbeGrids!==Nt(A.state.lightProbeGridArray)?pt=!0:(Ue.outputColorSpace!==Se||Ue.toneMapping!==Mt)&&(di=!0):(pt=!0,Ue.__version=k.version);let kt=Ue.currentProgram;(pt===!0||di===!0)&&(kt=di===!0?lu(k,I,W,Se,Mt):ps(k,I,W),B&&k.isNodeMaterial&&B.onUpdateProgram(k,kt,Ue));let gr=!1,Qn=!1,fi=!1,ft=kt.getUniforms(),Ft=Ue.uniforms;if(ge.useProgram(kt.program)&&(gr=!0,Qn=!0,fi=!0),k.id!==Y&&(Y=k.id,Qn=!0),gr||te!==_){ge.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ft.setValue(P,"projectionMatrix",_.projectionMatrix),ft.setValue(P,"viewMatrix",_.matrixWorldInverse);let Lt=ft.map.cameraPosition;Lt!==void 0&&Lt.setValue(P,Qe.setFromMatrixPosition(_.matrixWorld)),ct.logarithmicDepthBuffer&&ft.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ft.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),te!==_&&(te=_,Qn=!0,fi=!0)}if(Ue.needsLights&&(Xt.state.sunShadowMap.length>0&&ft.setValue(P,"sunShadowMap",Xt.state.sunShadowMap,ne),Xt.state.directionalShadowMap.length>0&&ft.setValue(P,"directionalShadowMap",Xt.state.directionalShadowMap,ne),Xt.state.spotShadowMap.length>0&&ft.setValue(P,"spotShadowMap",Xt.state.spotShadowMap,ne),Xt.state.pointShadowMap.length>0&&ft.setValue(P,"pointShadowMap",Xt.state.pointShadowMap,ne)),W.isSkinnedMesh){ft.setOptional(P,W,"bindMatrix"),ft.setOptional(P,W,"bindMatrixInverse");let bt=W.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ft.setValue(P,"boneTexture",bt.boneTexture,ne))}W.isBatchedMesh&&(ft.setOptional(P,W,"batchingTexture"),ft.setValue(P,"batchingTexture",W._matricesTexture,ne),ft.setOptional(P,W,"batchingIdTexture"),ft.setValue(P,"batchingIdTexture",W._indirectTexture,ne),ft.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&ft.setValue(P,"batchingColorTexture",W._colorsTexture,ne));let fn=Z.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&E.update(W,Z,kt),(Qn||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,ft.setValue(P,"receiveShadow",W.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(Ft.envMapIntensity.value=I.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=w0()),Qn){if(ft.setValue(P,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&hu(Ft,fi),Me&&k.fog===!0&&re.refreshFogUniforms(Ft,Me),re.refreshMaterialUniforms(Ft,k,ye,Ne,A.state.transmissionRenderTarget[_.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let bt=M,Lt=0;for(let Sn of A.state.lightProbeGridArray)Sn.texture!==null&&(bt.textures[Lt]=Sn.texture,bt.min[Lt]=Sn.boundingBox.min,bt.max[Lt]=Sn.boundingBox.max,bt.resolution[Lt]=Sn.resolution,bt.intensity[Lt]=Sn.intensity,Lt++);for(let Sn in bt)bt[Sn].length=Lt;Ft.probesSH.value=bt.textures,Ft.probesMin.value=bt.min,Ft.probesMax.value=bt.max,Ft.probesResolution.value=bt.resolution,Ft.probesIntensity.value=bt.intensity}cs.upload(P,jl(Ue),Ft,ne)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(cs.upload(P,jl(Ue),Ft,ne),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ft.setValue(P,"center",W.center),ft.setValue(P,"modelViewMatrix",W.modelViewMatrix),ft.setValue(P,"normalMatrix",W.normalMatrix),ft.setValue(P,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let bt=k.uniformsGroups;for(let Lt=0,Sn=bt.length;Lt<Sn;Lt++){let tc=bt[Lt];de.update(tc,kt),de.bind(tc,kt)}}return kt}function hu(_,I){_.ambientLightColor.needsUpdate=I,_.sunLights.needsUpdate=I,_.sunLightShadows.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function uu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(_,I,Z){let k=Ge.get(_);k.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ge.get(_.texture).__webglTexture=I,Ge.get(_.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let Z=Ge.get(_);Z.__webglFramebuffer=I,Z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(_,I=0,Z=0){$=_,j=I,z=Z;let k=null,W=!1,Me=!1;if(_){let Se=Ge.get(_);if(Se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(P.FRAMEBUFFER,Se.__webglFramebuffer),fe.copy(_.viewport),ce.copy(_.scissor),Ve=_.scissorTest,ge.viewport(fe),ge.scissor(ce),ge.setScissorTest(Ve),Y=-1;return}else if(Se.__webglFramebuffer===void 0)ne.setupRenderTarget(_);else if(Se.__hasExternalTextures)ne.rebindTextures(_,Ge.get(_.texture).__webglTexture,Ge.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ye=_.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&Ge.has(Ye)&&(_.width!==Ye.image.width||_.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(_)}}let Te=_.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Me=!0);let He=Ge.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(He[I])?k=He[I][Z]:k=He[I],W=!0):_.samples>0&&ne.useMultisampledRTT(_)===!1?k=Ge.get(_).__webglMultisampledFramebuffer:Array.isArray(He)?k=He[Z]:k=He,fe.copy(_.viewport),ce.copy(_.scissor),Ve=_.scissorTest}else fe.copy(Be).multiplyScalar(ye).round(),ce.copy(Ke).multiplyScalar(ye).round(),Ve=at;if(Z!==0&&(k=D),ge.bindFramebuffer(P.FRAMEBUFFER,k)&&ge.drawBuffers(_,k),ge.viewport(fe),ge.scissor(ce),ge.setScissorTest(Ve),W){let Se=Ge.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,Se.__webglTexture,Z)}else if(Me){let Se=I;for(let Te=0;Te<_.textures.length;Te++){let He=Ge.get(_.textures[Te]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Te,He.__webglTexture,Z,Se)}}else if(_!==null&&Z!==0){let Se=Ge.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,Z)}Y=-1};function ec(_){let I=Ge.get(_);return(I.__readFormat!==_.format||I.__readType!==_.type)&&(I.__readFormat=_.format,I.__readType=_.type,I.__formatReadable=ct.textureFormatReadable(_.format),I.__typeReadable=ct.textureTypeReadable(_.type)),I}this.readRenderTargetPixels=function(_,I,Z,k,W,Me,De,Se=0){if(!(_&&_.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te){let He=ge.getBoundFramebuffer(P.READ_FRAMEBUFFER);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Te);try{let Ye=_.textures[Se],ht=Ye.format,Oe=Ye.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Se);let ot=ec(Ye);if(ot.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-k&&Z>=0&&Z<=_.height-W&&P.readPixels(I,Z,k,W,he.convert(ht),he.convert(Oe),Me)}finally{ge.bindFramebuffer(P.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(_,I,Z,k,W,Me,De,Se=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te)if(I>=0&&I<=_.width-k&&Z>=0&&Z<=_.height-W){let He=ge.getBoundFramebuffer(P.READ_FRAMEBUFFER);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Te);let Ye=_.textures[Se],ht=Ye.format,Oe=Ye.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Se);let ot=ec(Ye);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Rt),P.bufferData(P.PIXEL_PACK_BUFFER,Me.byteLength,P.STREAM_READ),P.readPixels(I,Z,k,W,he.convert(ht),he.convert(Oe),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(P.READ_FRAMEBUFFER,He);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vh(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Rt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Me),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Rt),P.deleteSync(Mt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,Z=0){let k=Math.pow(2,-Z),W=Math.floor(_.image.width*k),Me=Math.floor(_.image.height*k),De=I!==null?I.x:0,Se=I!==null?I.y:0;ne.setTexture2D(_,0),ge.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,De,Se,W,Me),ge.unbindTexture()},this.copyTextureToTexture=function(_,I,Z=null,k=null,W=0,Me=0){let De,Se,Te,He,Ye,ht,Oe,ot,Rt,Mt=_.isCompressedTexture?_.mipmaps[Me]:_.image;if(Z!==null)De=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,Ye=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let ft=Math.pow(2,-W);De=Math.floor(_.width*ft),Se=Math.floor(_.height*ft),_.isDataArrayTexture?Te=Mt.depth:_.isData3DTexture?Te=Math.floor(Mt.depth*ft):Te=1,He=0,Ye=0,ht=0}k!==null?(Oe=k.x,ot=k.y,Rt=k.z):(Oe=0,ot=0,Rt=0);let yt=he.convert(I.format),zt=he.convert(I.type),Ue;I.isData3DTexture?(ne.setTexture3D(I,0),Ue=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ne.setTexture2DArray(I,0),Ue=P.TEXTURE_2D_ARRAY):(ne.setTexture2D(I,0),Ue=P.TEXTURE_2D),ge.activeTexture(P.TEXTURE0),ge.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ge.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ge.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Xt=ge.getParameter(P.UNPACK_ROW_LENGTH),pt=ge.getParameter(P.UNPACK_IMAGE_HEIGHT),di=ge.getParameter(P.UNPACK_SKIP_PIXELS),kt=ge.getParameter(P.UNPACK_SKIP_ROWS),gr=ge.getParameter(P.UNPACK_SKIP_IMAGES);ge.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,He),ge.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,ht);let Qn=_.isDataArrayTexture||_.isData3DTexture,fi=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let ft=Ge.get(_),Ft=Ge.get(I),fn=Ge.get(ft.__renderTarget),bt=Ge.get(Ft.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Lt=0;Lt<Te;Lt++)Qn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.get(_).__webglTexture,W,ht+Lt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.get(I).__webglTexture,Me,Rt+Lt)),P.blitFramebuffer(He,Ye,He+De,Ye+Se,Oe,ot,Oe+De,ot+Se,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||_.isRenderTargetTexture||Ge.has(_)){let ft=Ge.get(_),Ft=Ge.get(I);ge.bindFramebuffer(P.READ_FRAMEBUFFER,G),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,q);for(let fn=0;fn<Te;fn++)Qn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.__webglTexture,W,ht+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ft.__webglTexture,W),fi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,Me,Rt+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,Me),W!==0?P.blitFramebuffer(He,Ye,He+De,Ye+Se,Oe,ot,Oe+De,ot+Se,P.COLOR_BUFFER_BIT,P.NEAREST):fi?P.copyTexSubImage3D(Ue,Me,Oe,ot,Rt+fn,He,Ye,De,Se):P.copyTexSubImage2D(Ue,Me,Oe,ot,He,Ye,De,Se);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fi?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(Ue,Me,Oe,ot,Rt,De,Se,Te,yt,zt,Mt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,Me,Oe,ot,Rt,Mt.width,Mt.height,Te,yt,Mt.data):P.texSubImage3D(Ue,Me,Oe,ot,Rt,De,Se,Te,yt,zt,Mt):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Me,Oe,ot,De,Se,yt,zt,Mt.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Me,Oe,ot,Mt.width,Mt.height,yt,Mt.data):P.texSubImage2D(P.TEXTURE_2D,Me,Oe,ot,De,Se,yt,zt,Mt);ge.pixelStorei(P.UNPACK_ROW_LENGTH,Xt),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pt),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,di),ge.pixelStorei(P.UNPACK_SKIP_ROWS,kt),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,gr),Me===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Ue),ge.unbindTexture()},this.initRenderTarget=function(_){Ge.get(_).__webglFramebuffer===void 0&&ne.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ne.setTextureCube(_,0):_.isData3DTexture?ne.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ne.setTexture2DArray(_,0):ne.setTexture2D(_,0),ge.unbindTexture()},this.resetState=function(){j=0,z=0,$=null,ge.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Mo=class extends yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new rn;e.deleteAttribute("uv");let t=new ri({side:Bt}),n=new ri,s=new tr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Fs(e,n,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Pt(e,fs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Pt(e,fs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Pt(e,fs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Pt(e,fs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Pt(e,fs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Pt(e,fs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fs(i){return new Js({color:0,emissive:16777215,emissiveIntensity:i})}(async()=>{let i=()=>new Promise(ne=>setTimeout(ne,0)),e=(async()=>{if(!window.DecompressionStream)return null;let ne=Uint8Array.from(atob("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Sl5+6cUXXnhh3Ysvvfb6m6hCRWQuezUQB3SRkpZZUFxaIVJfLK1RXJiblXb4wL4d27du2rgBb/7ldS88/+wzzzwDyj7vvPn6qy+tewF6e2Hdy6++LmYZFG0EpQUhUUCXJ79IaHgIhioAZmSmHtq/B+iK1uNovPzi8889+9RTv33q6Weee4H/+fRTT2F3L732BpOtCNEc+rIhNVBSGjBYlCmGqhI8NGSnJR3YswPohN55+43XXkFalV8/8fhjj4Ou0usvv7juuWee/s2vf/3bp5557oV1r4hH2Iw73i4NC3EkMSW3oIh1LIS+XmFBXmZq4v7d25GQBxhDnn/u2d88+fijjzzy6GOP/+bpV19a9/wzT/3miccff/LXv332OdAaU3w0+AjQA3ZxOCE5J7+Q68IFu1ZBfl5GSsK+nVs3vPfuW2/Q3T71xOOPPvyrXz38yKNP/ual55975tdPPPbwww8/8uhjv37qmefxEd763TvvrYcukNEF4Ch79u47eDgxK6+gWMPYkdxKWtLhXVs3vfv2W6+98tILzz/7218/8civHvrF//7vL3750KOPr3vu2aeeeOyRXz300K8efvSJX6OQ1suvAjLo3fc2bNi4GXrYRoiaA4cSMnPzi4zyfXmgxnFo55YN77z1xisvvfj8s3C3v3rol//7P//zv7/45cOPvvDs0795/NGHH/rlLx/61cOPP/kb1KJ6+bXX33z7HeJ12bQFngE+1fsPHgElt6IinV4rNycrJeHg9s3rkU4IpvLJxx/91S9/8T//Ax386pHnnv7tk4898vBDDz308CN0/8+vA0qdN3739ju4p27cBM8AHCx7DxxOy84t0AT8kE8uI+nwgW2b1tNr9dyzz/zmyccfefihX/7iF7/4xS9/9TCspccfe/SRRx557PEnfvv0M8/B7b/y+htv4f2vV+Z3oH0QKSrQ1QGzs9IT0f7bb77+yssvvfD8c7BaHoP5fQim+Llnnvrtk08+8cQTT/7mqaefReuw7dHobJDWYXz2HTicmpkD38p8iXkAxGXi4QPbN29EwqVXcWd49unfwoJ87LHHHnt83QvPw/XCunW43eG80m3jsO/cuQvgQLRCDx1JzcjO0wGC2XCoSjxycA99E99DcBRunutegD3h2WdffglwTC+/+tpr+AWAm94E33pYM7vl0icg0+EjKRlZrGIkxAcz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"),y=>y.charCodeAt(0));return new Uint8Array(await new Response(new Blob([ne]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())})().catch(()=>null),t=ne=>document.getElementById(ne),n=document.querySelector("canvas"),s=[...document.querySelectorAll("[role=tab]")],r=Math.PI,a=2*r,o=matchMedia("(prefers-reduced-motion: reduce)").matches,l,c=new yi,h=new Ti(-4,4,4,-4,.1,120),u=0,d=!1,f=!1,v=!1,b,m,g=1,T=0,w=0,M=15,C=0,A,p=!1,S=!0,N=0;try{l=new vo({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"default"}),l.setPixelRatio(Math.min(1.6,devicePixelRatio)),l.toneMapping=nr,l.toneMappingExposure=1.04;try{let x=await e,L=[],J=0;for(let re=0;re<6;re++){let ee=256>>re,V=Math.min(ee,96),K=[];for(let oe=0;oe<6;oe++){let le=new Uint16Array(ee*ee*4);for(let E=0,X=0;E<ee;E++)for(let ie=0;ie<ee;ie++){let he=Math.max(0,(ie+.5)*V/ee-.5),ue=Math.max(0,(E+.5)*V/ee-.5),de=he|0,ze=ue|0,ae=Math.min(V-1,de+1),We=Math.min(V-1,ze+1),Ee=J+ze*V,xe=J+We*V,Pe=he-de,vt=ue-ze,H=7e3+Math.round(56*((1-vt)*(x[Ee+de]*(1-Pe)+x[Ee+ae]*Pe)+vt*(x[xe+de]*(1-Pe)+x[xe+ae]*Pe)));le[X++]=H,le[X++]=H,le[X++]=H,le[X++]=15360}J+=V*V,K.push(new Mi(le,ee,ee,cn,$t))}L.push({image:K})}let O=new Si(L.shift().image);O.type=$t,O.generateMipmaps=!1,O.minFilter=Kn,O.mipmaps=L,O.isPMREMTexture=!0,O.needsUpdate=!0,c.environment=O}catch{let x=new hs(l);c.environment=x.fromScene(new Mo,.04).texture,x.dispose()}c.environmentIntensity=1.15,await i(),l.shadowMap.enabled=!0,l.shadowMap.type=Ei;let ne=new ss(16774892,2.1);ne.position.set(4,9,5),ne.castShadow=!0,ne.shadow.mapSize.set(768,768),l.shadowMap.autoUpdate=!1,Object.assign(ne.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:28}),ne.shadow.normalBias=.012,ne.shadow.bias=-2e-4,ne.shadow.radius=4,c.add(ne);let y=new ss(15004415,2.4);y.position.set(-5,5,-4),c.add(y)}catch(ne){console.warn(ne),l=null}let R=(ne,y=.7,x=.28)=>new ri({color:ne,metalness:y,roughness:x}),U=R(16732166,.38,.32),B=R(10924734,.94,.24),D=R(2503746,.78,.28),G=R(13687520,1,.16),q=R(1053980,.55,.31),j=R(11963225,.87,.28),z=[0,1,2].map(()=>new dn);c.add(...z);function $(ne,y=0,x=0,L=0){let J=new dn;return J.position.set(y,x,L),ne.add(J),J}function Y(ne,y,x,L=0,J=0,O=0){let re=new Pt(y,x);return re.position.set(L,J,O),re.castShadow=re.receiveShadow=!0,ne.add(re),re}function te(ne,y,x,L,J=0,O=0){let re=new Ai;if(J)for(let ee=0;ee<=J;ee++){let V=O+ee*a/J;re[ee?"lineTo":"moveTo"](y+L*Math.cos(V),x+L*Math.sin(V))}else re.absarc(y,x,L,0,a,!1);ne.holes.push(re)}function fe(ne,y,x,L,J,O,re,ee=.027){let V=new Zs(y,{depth:x-ee*2,bevelEnabled:!!ee,bevelSize:ee,bevelThickness:ee,bevelSegments:2,curveSegments:22});return V.translate(0,0,-x/2+ee),Y(ne,V,L,J,O,re)}function ce(ne,y,x,L,J,O,re,ee,V=0,K=.014,oe=0){let le=new Vt;if(V)for(let E=0;E<=V;E++)le[E?"lineTo":"moveTo"](y*Math.cos(a*E/V),y*Math.sin(a*E/V));else le.absarc(0,0,y,0,a,!1);return x&&te(le,0,0,x,oe),fe(ne,le,L,J,O,re,ee,K)}function Ve(ne,y,x,L,J,O,re,ee,V=[],K=.05){let oe=y/2,le=x/2,E=.22,X=new Vt;X.moveTo(-oe+E,-le);for(let he of[[oe-E,-le],[oe,-le+E],[oe,le-E],[oe-E,le],[-oe+E,le],[-oe,le-E],[-oe,-le+E]])X.lineTo(...he);for(let he of V)te(X,...he);let ie=fe(ne,X,L,J,O,re,ee,K);return ie.rotation.x=-r/2,ie}function Q(ne,y,x,L){let J=$(ne,y,x,L);return J.rotation.x=-r/2,ce(J,.335,.167,.07,D,0,0,.035),ce(J,.248,.14,.29,B,0,0,.215,0,.015,6),ce(J,.15,0,.02,q,0,0,.31),ce(J,.146,0,.52,D,0,0,-.25),J}let _e=[],Ce=[],Ne=z[0],ye=$(Ne),ke=[];for(let ne of[-1.96,1.96])for(let y of[-1.48,1.48])ke.push([ne,y,.22]),_e.push(Q(Ne,ne,-1.47,y));Ve(ye,5,4,.45,U,0,-1.695,0,ke,.065),Ve(ye,4.76,3.8,.12,D,0,-1.98,0,ke,.025);for(let ne of[-1,1]){let y=new Vt;y.moveTo(-1.48,-1.48),y.lineTo(-1.48,-1.19),y.quadraticCurveTo(-1.09,-1.02,-1.06,.78),y.absarc(0,.78,1.06,r,0,!0),y.quadraticCurveTo(1.09,-1.02,1.48,-1.19),y.lineTo(1.48,-1.48),te(y,0,.78,.708),fe(ye,y,.57,U,0,0,ne*1.14,.065);let x=$(Ne,0,.78,1.14*ne);ce(x,.619,.461,.59,j,0,0,0),ce(x,.77,.46,.115,D,0,0,.34*ne),ce(x,.64,.455,.14,B,0,0,.34*ne),Ce.push(x)}let dt=$(Ne,0,.78,0),Be=new Vt;Be.absarc(0,0,.96,r/2,1.5*r,!1),Be.lineTo(2.08,-.66),Be.absarc(2.08,0,.66,-r/2,r/2,!1),Be.lineTo(0,.96),te(Be,0,0,.52),te(Be,2.08,0,.466),fe(dt,Be,1.42,D,0,0,0,.065),ce(dt,.395,.273,1.56,B,2.08,0,0),ce(dt,.496,.277,.08,j,2.08,0,.77),ce(dt,.496,.277,.08,j,2.08,0,-.77);let Ke=$(Ne,0,.78,0);ce(Ke,.418,0,3.46,G,0,0,-.11),ce(Ke,.57,0,.21,B,0,0,1.66,0,.042),ce(Ke,.405,.229,.075,G,0,0,1.788,0,.012,6),ce(Ke,.24,0,.012,q,0,0,1.778,6,.002);let at=$(Ne,0,.78,-1.69);ce(at,.59,.425,.24,B,0,0,0,6),await i();let se=z[1];function ve(ne,y,x){let L=$(se,y,0,0),J=new Vt,O=ne*.09,re=O*Math.cos(r/9),ee=O-.216,V=O+.18;function K(le,E,X=!1){J[X?"moveTo":"lineTo"](E*Math.cos(le),E*Math.sin(le))}function oe(le){let E=Math.sqrt(Math.max(0,(le/re)**2-1));return r/(2*ne)+Math.tan(r/9)-r/9-E+Math.atan(E)}for(let le=0;le<ne;le++){let E=le*a/ne;K(E-r/ne,ee,!le),K(E-oe(ee)-.007,ee);for(let X=0;X<=7;X++){let ie=Math.max(ee,re)+(V-Math.max(ee,re))*X/7;K(E-oe(ie),ie)}for(let X=7;X>=0;X--){let ie=Math.max(ee,re)+(V-Math.max(ee,re))*X/7;K(E+oe(ie),ie)}K(E+oe(ee)+.007,ee)}if(te(J,0,0,.44),ne>16)for(let le=0;le<6;le++)te(J,1.24*Math.cos(le*r/3),1.24*Math.sin(le*r/3),.395);return fe(L,J,.73,x,0,0,0,.003),ce(L,.651,.406,1,x,0,0,0),ce(L,.38,.23,1.32,D,0,0,0,0,.015,6),ce(L,.52,.39,.066,G,0,0,.544),ce(L,.064,0,.026,ne>16?U:q,0,.54,.508,0,.005),L}let pe=ve(24,-1.08,B),Re=ve(12,2.16,U);await i();let me=z[2],Qe=Ve(me,.36,3.6,2.42,U,1.58,-.16,0,[],.035),Ie=$(me),Ze,je=$(me);je.rotation.x=-r/2,Ie.rotation.x=-r/2,ce(je,.83,.4,.12,D,0,0,.06),ce(je,.69,0,.66,B,0,0,.45,6,.025),ce(je,.35,0,.54,q,0,0,-.27),ce(Ie,1.43,.78,1.22,G,0,0,.61,0,.01,6),ce(Ie,1.43,.51,.28,B,0,0,1.36,0,.01,4),ce(Ie,1.14,.51,.68,G,0,0,1.82,0,.01,4);for(let ne=0;ne<3;ne++)ce(Ie,1.155,.55,.04,D,0,0,1.65+.08*ne,0,.007);for(let ne of[-1.36,1.36])Q(me,-3.16,-1.37,ne);let it=Y(c,new si(60,60),new Ks({opacity:.14}));it.rotation.x=-r/2,it.castShadow=!1;let P=document.createElement("canvas");P.width=P.height=256;let wt=P.getContext("2d"),$e=wt.createRadialGradient(128,128,8,128,128,126);$e.addColorStop(0,"#1b243665"),$e.addColorStop(.6,"#28344635"),$e.addColorStop(1,"#29304000"),wt.fillStyle=$e,wt.fillRect(0,0,256,256);let ct=Y(c,new si(8,6),new es({transparent:!0,map:new Os(P),depthWrite:!1}));ct.rotation.x=-r/2,ct.castShadow=!1;let ge=3,gt;function Ge(ne){ge=ne;let y=()=>{t("poster").src=window.sbStills[ge],t("poster").hidden=!1};if(window.sbStills)return y();gt||(gt=document.createElement("script"),gt.src="sb-stills-v1.js",gt.onload=y,document.head.append(gt))}if(document.documentElement.lang==="en"){let J=function(H,we,Le){let Fe=we+.38,tt=-2.52,lt=-1.52,et=new Vt;et.moveTo(tt,1.9),et.lineTo(tt,lt+Fe),et.absarc(tt+Fe,lt+Fe,Fe,r,r*1.5,!1),et.lineTo(2.55,lt),et.lineTo(2.55,lt+.38),et.lineTo(tt+Fe,lt+.38),et.absarc(tt+Fe,lt+Fe,we,1.5*r,r,!0),et.lineTo(tt+.38,1.9),et.closePath(),fe(H,et,3.8,Le,0,0,0,.012);let Kt=new bi(Array.from({length:22},(Mn,Jt)=>new F(tt+Fe+we*Math.cos(r+r*Jt/42),lt+Fe+we*Math.sin(r+r*Jt/42),1.924)));Y(H,new is(Kt,24,.04,8,!1),U)},re=function(){L[u].forEach((Fe,tt)=>Fe.visible=tt===+O);let H=Fe=>Fe.toFixed(2).replace(".","."),we="",Le="",_t=+t("batch").value;if(u===3&&(Le=x("Rayon int\xE9rieur","Inside radius"),we=(O?"3":"1")+" mm \xB7 "+(O?x("Minimum atteint","Meets minimum"):x("Risque de fissure","Cracking risk"))),u===4&&(Le=x("Axe \xD8 ","Pin \xD8 ")+H(O?19.9:20)+" \xB1 "+H(.05)+" mm",we=x("Jeu diam\xE9tral","Diametral clearance")+"  "+(O?"+":"\u2212")+H(.05)+" \u2026 +"+H(O?.25:.15)+" mm"),u===5){let Fe=40+12*_t,tt=200+8*_t;Le=_t+x(" pi\xE8ces"," brackets")+" \xB7 "+(O?x("Pliage","Bent"):x("Soudage","Welded")),we=x("Soudage ","Weld ")+Fe+" \u20AC  /  "+x("Pliage ","Bend ")+tt+" \u20AC  \xB7  "+x("\xC9galit\xE9 \xE0 40","Break-even at 40")}t("decision").textContent=Le,t("outcome").textContent=we,t("batch").hidden=u!==5,t("action").textContent=u===3?O?"R 1 mm":"R 3 mm":u===4?O?x("Axe initial","Original pin"):x("R\xE9duire l\u2019axe","Reduce pin"):O?x("2 t\xF4les soud\xE9es","2 welded plates"):x("1 t\xF4le pli\xE9e","1 bent plate"),l||(Ge(5+2*(u-3)+Number(O)),t("action").hidden=!1),Pe()},K=function(){if(u!==2||ee===null||V===ee)return;let H=V=ee;Ze&&(me.remove(Ze),Ze.geometry.dispose()),Ze=Ve(me,5.7,3.8,.56,B,-1,-1.65,0,[[H+1,0,.43],[-2.16,1.36,.22],[-2.16,-1.36,.22]],.045)},oe=function(H){M=+H,t("distance").value=H;let we=M-18;t("result").textContent=" \xB7 "+M+" mm  /  "+(we<0?"Interference : "+-we+" mm":we===0?"Zero clearance":"Gap: "+we+" mm"),t("result").style.color=we>0?"#00674d":"#b73500";let Le=1.365-M*.08;Ie.position.x=je.position.x=Le,je.position.y=-1.37,ee=Le,Pe(),le()},le=function(){if(t("action").textContent=u===0?d?"Reassemble":"Explode view":u===1?f?"Pause":"Start":M<19?"Adjust \u2022 23 mm":"Original \u2022 15 mm",t("hud").textContent="0"+(u+1)+" / "+ne[u][0]+"   \u2022   "+(l?"3D":"Preview"),t("wire").textContent=v?"Solid":"Wireframe",u>2){re(),t("question").textContent=ne[u][0],t("desc").textContent="";return}l||(t("distance").hidden=!0,t("desc").textContent=ne[u][2],t("poster").hidden=!1,n.hidden=!0,document.querySelector(".hint").hidden=!0,document.querySelector(".hint").style.display="none",t("wire").hidden=t("reset").hidden=!0,t("action").hidden=u===1,Ge(u===0?Number(d):u===1?2:M>18?4:3))},ie=function(H){l||(n.hidden=!0,t("wire").hidden=t("reset").hidden=!0,document.querySelector(".hint").style.display="none",document.querySelector(".viewer").classList.add("still")),window.sbReady&&(window.sbMode=H),O=!1,t("compare").hidden=H<3,u=H,d=!1,f=H===1&&!o,w=T=0,g=1,v=!1,Pe(),p=!1,N=0,b=[.68,.37,-.58,.65,.79,.65][H],m=[.45,.31,.43,.45,.37,.45][H],C=0,z.forEach((we,Le)=>{we.visible=H===Le,s[Le].setAttribute("aria-selected",String(H===Le))}),t("question").textContent=ne[H][1],t("desc").textContent=ne[H][2],t("meter").hidden=H!==2,H===2&&oe(15),H<2&&(t("question").textContent=ne[H][0],t("desc").textContent=H===0?x("S\xE9parez les pi\xE8ces pour v\xE9rifier l\u2019ordre de d\xE9montage.","Separate the parts to check the removal sequence."):x("Rapport 2:1. Observez les rep\xE8res sur les deux roues.","Ratio 2:1. Follow the markers on the two gears.")),H!==2?(t("introTitle").textContent=ne[H][1],t("introText").textContent=ne[H][2]):(t("introTitle").textContent=E,t("introText").textContent=X),le()},he=function(H,we){p=!0,b-=H*.009,m=Bn.clamp(m+we*.009,-1.48,1.48),Pe(!1)},xe=function(){!We&&ae&&l&&!document.hidden&&(We=requestAnimationFrame(vt))},Pe=function(H=!0){S=!0,H&&(Ee=!0),xe()},vt=function(H){We=0;let we=Math.min(.06,(H-ze)/1e3);if(ze=H,!l||!ae||!ue||!de||document.hidden)return;let Le=u===0&&!p&&!o&&!d&&N<5;if(!S&&!Le&&!f)return;S=!1,N+=we,K();function _t(Ct,Nt){return o||Math.abs(Ct-Nt)<.002?Nt:(Pe(),Ct+(Nt-Ct)*(1-Math.exp(-we*5)))}w=_t(w,+d),C=_t(C,M>18?1:0);let Fe=Bn.smoothstep(w,0,.68),tt=Bn.smoothstep(w,.68,1);Ke.position.z=Fe*5.55,at.position.z=-1.69-1.6*w,Ce.forEach((Ct,Nt)=>Ct.position.z=(Nt?1:-1)*(1.14+1.15*tt)),_e.forEach((Ct,Nt)=>Ct.position.y=-1.47+w*(1.55+Nt%2*.34)),dt.position.y=.78+tt*2.7,dt.rotation.z=.42+(Le?.17*Math.sin(N*r*.4):0),f&&(T+=we*1.52),Re.rotation.z=r/12+T,pe.rotation.z=-T/2,Ie.position.y=1.14-C*2.37;let lt=[-2.045,-2.62,-1.935,-1.54,-2.15,-1.54][u];it.position.y=lt,ct.position.y=lt+.002,ct.visible=it.visible=m>0&&!v,ct.position.x=u===2?-1:0;let et=ue/de,Kt=(u===0?Math.max(6.6,7.65/et)+w*Math.max(3.55,4/et):Math.max(u===1?6.4:7.85,8.35/et))*g;ue<590&&(Kt*=1.08),h.left=-Kt*et/2,h.right=-h.left,h.top=Kt/2,h.bottom=-h.top,h.updateProjectionMatrix();let Mn=new F(u===2?-.89:u===0?.12:0,(ue<590?-.23:-.12)+w*.58+(u===2?.62:0),w*1.4),Jt=b+(Le?.32*(1-N/5)**2:0);h.position.setFromSphericalCoords(30,r/2-m,Jt).add(Mn),h.lookAt(Mn);for(let Ct of[U,B,D,G,q,j])Ct.wireframe=v;(Ee||f||Le||S)&&(l.shadowMap.needsUpdate=!0),Ee=!1,l.render(c,h),t("poster").hidden=!0,(S||f||Le)&&xe()},ne=[["Clevis joint","How does the joint come apart?","Remove the nut and pin, then slide out the link. Rotate the exploded view to see how the bushings line up with the pin."],["Gear pair","Why two speeds?","The orange pinion has 12 teeth and the steel gear has 24. Two turns of the pinion drive one turn in the opposite direction."],["Tool clearance","Will the socket fit?","Move the bolt axis to test a 36 mm socket. Before changing the drawing, check tolerances, the mating part and the path of the tool."]],x=(H,we)=>we;ne.push(["Bend radius","Will this bend work?","For this 2 mm sheet, assume the shop specifies an inside radius of at least 3 mm. I would check the alloy, grain direction and tooling before changing the radius, then check the inside clearance."],["Pin fit","Can every pin slide in?","The bore is 20.05 \xB1 0.05 mm. Compare its smallest size with the largest pin. I also check maximum play against the assembly requirement. The size difference is exaggerated in 3D."],["Part count","Is one part cheaper than two?","Illustrative costs. Welding two plates costs \u20AC12 per bracket plus \u20AC40 setup. Bending one blank costs \u20AC8 per bracket plus \u20AC200 setup. I would check stiffness, tool access and supplier quotes."]);let L=[];for(let H=3;H<6;H++){let we=new dn;z.push(we),c.add(we),L[H]=[$(we),$(we)],L[H].forEach((Le,_t)=>{if(H===3&&J(Le,_t?.57:.19,B),H===4){let Fe=new Vt;Fe.absarc(0,0,2.1,0,a,!1),te(Fe,0,0,1.01);for(let lt=0;lt<6;lt++){let et=a*lt/6;te(Fe,1.6*Math.cos(et),1.6*Math.sin(et),.2)}fe(Le,Fe,1.3,B,0,0,0,.02);let tt=_t?.26:2.13;ce(Le,_t?.9:1.09,0,2.85,U,0,0,tt,0,.026),ce(Le,1.28,0,.27,D,0,0,tt+1.55),ce(Le,.8,.42,.055,G,0,0,tt+1.71)}if(H===5)if(_t)J(Le,.57,B);else{Y(Le,new rn(5.07,.38,3.8),B,.015,-1.33,0),Y(Le,new rn(.38,3.04,3.8),B,-2.33,.38,0);let Fe=new Vt;Fe.moveTo(-2.14,-1.14),Fe.lineTo(-1.83,-1.14),Fe.lineTo(-2.14,-.83),Fe.closePath(),fe(Le,Fe,3.78,U,0,0,0,.008)}})}let O=!1;t("batch").oninput=re;let ee=null,V=null,E=t("introTitle").textContent,X=t("introText").textContent;s.forEach((H,we)=>H.onclick=()=>ie(we)),t("reset").onclick=()=>ie(u),t("wire").onclick=()=>{v=!v,Pe(),le()},t("action").onclick=()=>{if(u>2){O=!O,le();return}u===0?d=!d:u===1?f=!f:oe(M<19?23:15),Pe(),le()},t("distance").oninput=H=>oe(H.target.value),n.onpointerdown=H=>{H.isPrimary&&(n.setPointerCapture(H.pointerId),A=[H.clientX,H.clientY])},n.onpointermove=H=>{H.isPrimary&&A&&(he(H.clientX-A[0],H.clientY-A[1]),A=[H.clientX,H.clientY])},n.onlostpointercapture=n.onpointercancel=n.onpointerup=()=>A=null,n.onkeydown=H=>{let we={ArrowUp:[0,14],ArrowDown:[0,-14],ArrowRight:[14,0],ArrowLeft:[-14,0]}[H.key];we&&(H.preventDefault(),he(...we))},n.addEventListener("wheel",H=>{H.shiftKey&&(H.preventDefault(),g=Bn.clamp(g+Math.sign(H.deltaY)*.08,.7,1.55),Pe(!1))},{passive:!1});let ue,de;new ResizeObserver(()=>{ue=n.clientWidth,de=n.clientHeight,l&&ue&&de&&(l.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(1e6/(ue*de)))),l.setSize(ue,de,!1)),Pe()}).observe(n);let ze=0,ae=!0,We=0,Ee=!0;new IntersectionObserver(H=>{ae=H[0].isIntersecting,ae&&Pe(!1)}).observe(n),document.addEventListener("visibilitychange",()=>Pe(!1)),ie(window.sbMode),u===2&&window.sbDistance&&oe(window.sbDistance),window.sbReady=!0,document.querySelector(".viewer").classList.remove("loading"),window.sbAction&&t(window.sbAction).click(),xe()}else{let J=function(H,we,Le){let Fe=we+.38,tt=-2.52,lt=-1.52,et=new Vt;et.moveTo(tt,1.9),et.lineTo(tt,lt+Fe),et.absarc(tt+Fe,lt+Fe,Fe,r,r*1.5,!1),et.lineTo(2.55,lt),et.lineTo(2.55,lt+.38),et.lineTo(tt+Fe,lt+.38),et.absarc(tt+Fe,lt+Fe,we,1.5*r,r,!0),et.lineTo(tt+.38,1.9),et.closePath(),fe(H,et,3.8,Le,0,0,0,.012);let Kt=new bi(Array.from({length:22},(Mn,Jt)=>new F(tt+Fe+we*Math.cos(r+r*Jt/42),lt+Fe+we*Math.sin(r+r*Jt/42),1.924)));Y(H,new is(Kt,24,.04,8,!1),U)},re=function(){L[u].forEach((Fe,tt)=>Fe.visible=tt===+O);let H=Fe=>Fe.toFixed(2).replace(".",","),we="",Le="",_t=+t("batch").value;if(u===3&&(Le=x("Rayon int\xE9rieur","Inside radius"),we=(O?"3":"1")+" mm \xB7 "+(O?x("Minimum atteint","Meets minimum"):x("Risque de fissure","Cracking risk"))),u===4&&(Le=x("Axe \xD8 ","Pin \xD8 ")+H(O?19.9:20)+" \xB1 "+H(.05)+" mm",we=x("Jeu diam\xE9tral","Diametral clearance")+"  "+(O?"+":"\u2212")+H(.05)+" \u2026 +"+H(O?.25:.15)+" mm"),u===5){let Fe=40+12*_t,tt=200+8*_t;Le=_t+x(" pi\xE8ces"," brackets")+" \xB7 "+(O?x("Pliage","Bent"):x("Soudage","Welded")),we=x("Soudage ","Weld ")+Fe+" \u20AC  /  "+x("Pliage ","Bend ")+tt+" \u20AC  \xB7  "+x("\xC9galit\xE9 \xE0 40","Break-even at 40")}t("decision").textContent=Le,t("outcome").textContent=we,t("batch").hidden=u!==5,t("action").textContent=u===3?O?"R 1 mm":"R 3 mm":u===4?O?x("Axe initial","Original pin"):x("R\xE9duire l\u2019axe","Reduce pin"):O?x("2 t\xF4les soud\xE9es","2 welded plates"):x("1 t\xF4le pli\xE9e","1 bent plate"),l||(Ge(5+2*(u-3)+Number(O)),t("action").hidden=!1),Pe()},K=function(){if(u!==2||ee===null||V===ee)return;let H=V=ee;Ze&&(me.remove(Ze),Ze.geometry.dispose()),Ze=Ve(me,5.7,3.8,.56,B,-1,-1.65,0,[[H+1,0,.43],[-2.16,1.36,.22],[-2.16,-1.36,.22]],.045)},oe=function(H){M=+H,t("distance").value=H;let we=M-18;t("result").textContent=" \xB7 "+M+" mm  /  "+(we<0?"Interf\xE9rence : "+-we+" mm":we===0?"Contact sans jeu":"Jeu : "+we+" mm"),t("result").style.color=we>0?"#00674d":"#b73500";let Le=1.365-M*.08;Ie.position.x=je.position.x=Le,je.position.y=-1.37,ee=Le,Pe(),le()},le=function(){if(t("action").textContent=u===0?d?"R\xE9assembler":"Vue \xE9clat\xE9e":u===1?f?"Pause":"D\xE9marrer":M<19?"Corriger \u2022 23 mm":"Avant \u2022 15 mm",t("hud").textContent="0"+(u+1)+" / "+ne[u][0]+"   \u2022   "+(l?"3D":"Aper\xE7u"),t("wire").textContent=v?"Solide":"Filaire",u>2){re(),t("question").textContent=ne[u][0],t("desc").textContent="";return}l||(t("distance").hidden=!0,t("desc").textContent=["Vue assembl\xE9e et vue \xE9clat\xE9e de la chape avec son axe, ses bagues et sa bielle.","Le pignon de 12 dents tourne deux fois plus vite que la roue de 24 dents, en sens inverse.","Pour une douille de diam\xE8tre 36 mm, comparez les positions \xE0 15 et 23 mm."][u],t("poster").hidden=!1,n.hidden=!0,document.querySelector(".hint").hidden=!0,document.querySelector(".hint").style.display="none",t("wire").hidden=t("reset").hidden=!0,t("action").hidden=u===1,Ge(u===0?Number(d):u===1?2:M>18?4:3))},ie=function(H){l||(n.hidden=!0,t("wire").hidden=t("reset").hidden=!0,document.querySelector(".hint").style.display="none",document.querySelector(".viewer").classList.add("still")),window.sbReady&&(window.sbMode=H),O=!1,t("compare").hidden=H<3,u=H,d=!1,f=H===1&&!o,w=T=0,g=1,v=!1,Pe(),p=!1,N=0,b=[.68,.37,-.58,.65,.79,.65][H],m=[.45,.31,.43,.45,.37,.45][H],C=0,z.forEach((we,Le)=>{we.visible=H===Le,s[Le].setAttribute("aria-selected",String(H===Le))}),t("question").textContent=ne[H][1],t("desc").textContent=ne[H][2],t("meter").hidden=H!==2,H===2&&oe(15),H<2&&(t("question").textContent=ne[H][0],t("desc").textContent=H===0?x("S\xE9parez les pi\xE8ces pour v\xE9rifier l\u2019ordre de d\xE9montage.","Separate the parts to check the removal sequence."):x("Rapport 2:1. Observez les rep\xE8res sur les deux roues.","Ratio 2:1. Follow the markers on the two gears.")),H!==2?(t("introTitle").textContent=ne[H][1],t("introText").textContent=ne[H][2]):(t("introTitle").textContent=E,t("introText").textContent=X),le()},he=function(H,we){p=!0,b-=H*.009,m=Bn.clamp(m+we*.009,-1.48,1.48),Pe(!1)},xe=function(){!We&&ae&&l&&!document.hidden&&(We=requestAnimationFrame(vt))},Pe=function(H=!0){S=!0,H&&(Ee=!0),xe()},vt=function(H){We=0;let we=Math.min(.06,(H-ze)/1e3);if(ze=H,!l||!ae||!ue||!de||document.hidden)return;let Le=u===0&&!p&&!o&&!d&&N<5;if(!S&&!Le&&!f)return;S=!1,N+=we,K();function _t(Ct,Nt){return o||Math.abs(Ct-Nt)<.002?Nt:(Pe(),Ct+(Nt-Ct)*(1-Math.exp(-we*5)))}w=_t(w,+d),C=_t(C,M>18?1:0);let Fe=Bn.smoothstep(w,0,.68),tt=Bn.smoothstep(w,.68,1);Ke.position.z=Fe*5.55,at.position.z=-1.69-1.6*w,Ce.forEach((Ct,Nt)=>Ct.position.z=(Nt?1:-1)*(1.14+1.15*tt)),_e.forEach((Ct,Nt)=>Ct.position.y=-1.47+w*(1.55+Nt%2*.34)),dt.position.y=.78+tt*2.7,dt.rotation.z=.42+(Le?.17*Math.sin(N*r*.4):0),f&&(T+=we*1.52),Re.rotation.z=r/12+T,pe.rotation.z=-T/2,Ie.position.y=1.14-C*2.37;let lt=[-2.045,-2.62,-1.935,-1.54,-2.15,-1.54][u];it.position.y=lt,ct.position.y=lt+.002,ct.visible=it.visible=m>0&&!v,ct.position.x=u===2?-1:0;let et=ue/de,Kt=(u===0?Math.max(6.6,7.65/et)+w*Math.max(3.55,4/et):Math.max(u===1?6.4:7.85,8.35/et))*g;ue<590&&(Kt*=1.08),h.left=-Kt*et/2,h.right=-h.left,h.top=Kt/2,h.bottom=-h.top,h.updateProjectionMatrix();let Mn=new F(u===2?-.89:u===0?.12:0,(ue<590?-.23:-.12)+w*.58+(u===2?.62:0),w*1.4),Jt=b+(Le?.32*(1-N/5)**2:0);h.position.setFromSphericalCoords(30,r/2-m,Jt).add(Mn),h.lookAt(Mn);for(let Ct of[U,B,D,G,q,j])Ct.wireframe=v;(Ee||f||Le||S)&&(l.shadowMap.needsUpdate=!0),Ee=!1,l.render(c,h),t("poster").hidden=!0,(S||f||Le)&&xe()},ne=[["Chape articul\xE9e","Comment d\xE9monter la liaison ?","Retirez l\u2019\xE9crou et l\u2019axe, puis d\xE9gagez la bielle. La vue \xE9clat\xE9e montre les deux bagues entre l\u2019axe et les oreilles de la chape. Faites pivoter le mod\xE8le pour suivre leur alignement."],["Engrenages","Pourquoi deux vitesses ?","Le pignon orange compte 12 dents, la roue en acier en compte 24. Pour deux tours du pignon, la roue fait un tour en sens inverse. Les rep\xE8res sur les moyeux permettent de suivre le mouvement."],["Jeu de montage","La douille passe-t-elle ?","La douille mesure 36 mm de diam\xE8tre. D\xE9placez l\u2019axe de la vis pour tester son passage. Avant de modifier le plan, il faudrait v\xE9rifier les tol\xE9rances, la pi\xE8ce en face et l\u2019acc\xE8s en profondeur."]],x=(H,we)=>H;ne.push(["Rayon de pliage","Ce pli est-il r\xE9alisable ?","Pour cette t\xF4le de 2 mm, supposons que l\u2019atelier impose un rayon int\xE9rieur minimal de 3 mm. Je v\xE9rifie la nuance, le sens de laminage et l\u2019outillage, puis l\u2019espace disponible \xE0 l\u2019int\xE9rieur du pli."],["Ajustement","Tous les axes passent-ils ?","L\u2019al\xE9sage mesure 20,05 \xB1 0,05 mm. Je compare le plus petit al\xE9sage au plus grand axe. Je v\xE9rifie aussi le jeu maximal admissible. Les \xE9carts sont amplifi\xE9s en 3D."],["Co\xFBt de s\xE9rie","Une seule pi\xE8ce co\xFBte-t-elle moins cher ?","Co\xFBts fictifs. Deux t\xF4les soud\xE9es co\xFBtent 12 \u20AC par \xE9querre et 40 \u20AC de pr\xE9paration. Une t\xF4le pli\xE9e co\xFBte 8 \u20AC par \xE9querre et 200 \u20AC de pr\xE9paration. Je v\xE9rifie la rigidit\xE9, l\u2019acc\xE8s des outils et les devis."]);let L=[];for(let H=3;H<6;H++){let we=new dn;z.push(we),c.add(we),L[H]=[$(we),$(we)],L[H].forEach((Le,_t)=>{if(H===3&&J(Le,_t?.57:.19,B),H===4){let Fe=new Vt;Fe.absarc(0,0,2.1,0,a,!1),te(Fe,0,0,1.01);for(let lt=0;lt<6;lt++){let et=a*lt/6;te(Fe,1.6*Math.cos(et),1.6*Math.sin(et),.2)}fe(Le,Fe,1.3,B,0,0,0,.02);let tt=_t?.26:2.13;ce(Le,_t?.9:1.09,0,2.85,U,0,0,tt,0,.026),ce(Le,1.28,0,.27,D,0,0,tt+1.55),ce(Le,.8,.42,.055,G,0,0,tt+1.71)}if(H===5)if(_t)J(Le,.57,B);else{Y(Le,new rn(5.07,.38,3.8),B,.015,-1.33,0),Y(Le,new rn(.38,3.04,3.8),B,-2.33,.38,0);let Fe=new Vt;Fe.moveTo(-2.14,-1.14),Fe.lineTo(-1.83,-1.14),Fe.lineTo(-2.14,-.83),Fe.closePath(),fe(Le,Fe,3.78,U,0,0,0,.008)}})}let O=!1;t("batch").oninput=re;let ee=null,V=null,E=t("introTitle").textContent,X=t("introText").textContent;s.forEach((H,we)=>H.onclick=()=>ie(we)),t("reset").onclick=()=>ie(u),t("wire").onclick=()=>{v=!v,Pe(),le()},t("action").onclick=()=>{if(u>2){O=!O,le();return}u===0?d=!d:u===1?f=!f:oe(M<19?23:15),Pe(),le()},t("distance").oninput=H=>oe(H.target.value),n.onpointerdown=H=>{H.isPrimary&&(n.setPointerCapture(H.pointerId),A=[H.clientX,H.clientY])},n.onpointermove=H=>{H.isPrimary&&A&&(he(H.clientX-A[0],H.clientY-A[1]),A=[H.clientX,H.clientY])},n.onlostpointercapture=n.onpointercancel=n.onpointerup=()=>A=null,n.onkeydown=H=>{let we={ArrowUp:[0,14],ArrowDown:[0,-14],ArrowRight:[14,0],ArrowLeft:[-14,0]}[H.key];we&&(H.preventDefault(),he(...we))},n.addEventListener("wheel",H=>{H.shiftKey&&(H.preventDefault(),g=Bn.clamp(g+Math.sign(H.deltaY)*.08,.7,1.55),Pe(!1))},{passive:!1});let ue,de;new ResizeObserver(()=>{ue=n.clientWidth,de=n.clientHeight,l&&ue&&de&&(l.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(1e6/(ue*de)))),l.setSize(ue,de,!1)),Pe()}).observe(n);let ze=0,ae=!0,We=0,Ee=!0;new IntersectionObserver(H=>{ae=H[0].isIntersecting,ae&&Pe(!1)}).observe(n),document.addEventListener("visibilitychange",()=>Pe(!1)),ie(window.sbMode),u===2&&window.sbDistance&&oe(window.sbDistance),window.sbReady=!0,document.querySelector(".viewer").classList.remove("loading"),window.sbAction&&t(window.sbAction).click(),xe()}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
