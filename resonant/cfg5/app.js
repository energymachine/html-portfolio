(()=>{var Yp=0,Hh=1,Zp=2,Ws=1,Jp=2,Ka=3,Mr=0,ti=1,Gi=2,na=0,$a=1,Wh=2,Xh=3,jh=4,Kp=5,oa=100,$p=101,Qp=102,ef=103,tf=104,rf=200,af=201,sf=202,nf=203,qh=204,Yh=205,of=206,lf=207,hf=208,cf=209,uf=210,df=211,pf=212,ff=213,mf=214,fo=0,mo=1,go=2,Qa=3,vo=4,_o=5,xo=6,Mo=7,So=0,gf=1,vf=2,Hi=0,Zh=1,Jh=2,Kh=3,$h=4,Qh=5,ec=6,tc=7,ic=300,la=301,es=302,yo=303,Eo=304,ts=1e3,yi=1001,ar=1002,Wt=1003,_f=1004,Xs=1005,hi=1006,bo=1007,Sr=1008,mi=1009,rc=1010,ac=1011,is=1012,wo=1013,Wi=1014,Ci=1015,Xi=1016,To=1017,Ao=1018,ha=1020,sc=35902,nc=35899,oc=1021,lc=1022,ji=1023,yr=1026,Er=1027,Ro=1028,Co=1029,Ir=1030,Lo=1031,Po=1033,js=33776,qs=33777,Ys=33778,Zs=33779,No=35840,Do=35841,Io=35842,Uo=35843,Oo=36196,Fo=37492,Bo=37496,zo=37488,ko=37489,Js=37490,Vo=37491,Go=37808,Ho=37809,Wo=37810,Xo=37811,jo=37812,qo=37813,Yo=37814,Zo=37815,Jo=37816,Ko=37817,$o=37818,Qo=37819,el=37820,tl=37821,il=36492,rl=36494,al=36495,sl=36283,nl=36284,Ks=36285,ol=36286,$s=2300,ll=2301,hl=2302,hc=2303,cc=2400,uc=2401,dc=2402,xf=3200,Qs=0,Mf=1,sr="",ii="srgb",en="srgb-linear",tn="linear",ct="srgb",cl=7680,Sf=519,yf=512,Ef=513,bf=514,pc=515,wf=516,Tf=517,fc=518,mc=519,Af=35044,gc="300 es",Li=2e3,rs=2001;function Rf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Cf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function as(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Lf(){let e=as("canvas");return e.style.display="block",e}var vc={},ca=null;function _c(...e){let t="THREE."+e.shift();ca?ca("log",t,...e):console.log(t,...e)}function xc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Be(...e){e=xc(e);let t="THREE."+e.shift();if(ca)ca("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ve(...e){e=xc(e);let t="THREE."+e.shift();if(ca)ca("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ua(...e){let t=e.join(" ");t in vc||(vc[t]=!0,Be(...e))}function Pf(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var Nf={[fo]:fo,[go]:xo,[vo]:vo,[Qa]:_o,[mo]:mo,[xo]:go,[Mo]:Mo,[_o]:Qa},Ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mc=1234567,da=Math.PI/180,ss=180/Math.PI;function Or(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[i&63|128]+Kt[i>>8&255]+"-"+Kt[i>>16&255]+Kt[i>>24&255]+Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]).toLowerCase()}function Ke(e,t,i){return Math.max(t,Math.min(i,e))}function ul(e,t){return(e%t+t)%t}function Df(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function If(e,t,i){return e!==t?(i-e)/(t-e):0}function ns(e,t,i){return(1-i)*e+i*t}function Uf(e,t,i,r){return ns(e,t,1-Math.exp(-i*r))}function Of(e,t=1){return t-Math.abs(ul(e,t*2)-t)}function Ff(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Bf(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function zf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function kf(e,t){return e+Math.random()*(t-e)}function Vf(e){return e*(.5-Math.random())}function Gf(e){e!==void 0&&(Mc=e);let t=Mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hf(e){return e*da}function Wf(e){return e*ss}function Xf(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function jf(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Sc(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function qf(e,t,i,r,a){let s=Math.cos,n=Math.sin,o=s(i/2),l=n(i/2),h=s((t+r)/2),c=n((t+r)/2),d=s((t-r)/2),u=n((t-r)/2),m=s((r-t)/2),g=n((r-t)/2);switch(a){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*g,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*g,o*h);break;case"ZYZ":e.set(l*g,l*m,o*c,o*h);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function dl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yc(e,t){if(t.constructor===Float32Array)return e;let i=dl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Ec(e,t){if(t.constructor===Float32Array)return e;let i=dl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var ri={DEG2RAD:da,RAD2DEG:ss,generateUUID:Or,clamp:Ke,euclideanModulo:ul,mapLinear:Df,inverseLerp:If,lerp:ns,damp:Uf,pingpong:Of,smoothstep:Ff,smootherstep:Bf,randInt:zf,randFloat:kf,randFloatSpread:Vf,seededRandom:Gf,degToRad:Hf,radToDeg:Wf,isPowerOfTwo:Xf,ceilPowerOfTwo:jf,floorPowerOfTwo:Sc,setQuaternionFromProperEuler:qf,normalize:Ec,denormalize:yc},bc=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ke(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),s=this.x-t.x,n=this.y-t.y;return this.x=s*r-n*a+t.x,this.y=s*a+n*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bc.prototype.isVector2=!0;var ue=bc,Pi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,n){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[s+0],u=a[s+1],m=a[s+2],g=a[s+3];if(c!==g||o!==d||l!==u||h!==m){let _=o*d+l*u+h*m+c*g;_<0&&(d=-d,u=-u,m=-m,g=-g,_=-_);let p=1-n;if(_<.9995){let f=Math.acos(_),y=Math.sin(f);p=Math.sin(p*f)/y,n=Math.sin(n*f)/y,o=o*p+d*n,l=l*p+u*n,h=h*p+m*n,c=c*p+g*n}else{o=o*p+d*n,l=l*p+u*n,h=h*p+m*n,c=c*p+g*n;let f=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=f,l*=f,h*=f,c*=f}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let n=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[s],d=a[s+1],u=a[s+2],m=a[s+3];return e[t]=n*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-n*u,e[t+2]=l*m+h*u+n*d-o*c,e[t+3]=h*m-n*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(i/2),h=n(r/2),c=n(a/2),d=o(i/2),u=o(r/2),m=o(a/2);switch(s){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+n+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(s-r)*u}else if(i>n&&i>c){let u=2*Math.sqrt(1+i-n-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+s)/u,this._z=(a+l)/u}else if(n>c){let u=2*Math.sqrt(1+n-i-c);this._w=(a-l)/u,this._x=(r+s)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-n);this._w=(s-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+s*n+r*l-a*o,this._y=r*h+s*o+a*n-i*l,this._z=a*h+s*l+i*o-r*n,this._w=s*h-i*n-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=this.dot(e);n<0&&(i=-i,r=-r,a=-a,s=-s,n=-n);let o=1-t;if(n<.9995){let l=Math.acos(n),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wc=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Tc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[3]*r+s[6]*a,this.y=s[1]*i+s[4]*r+s[7]*a,this.z=s[2]*i+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=t.elements,n=1/(s[3]*i+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*i+s[4]*r+s[8]*a+s[12])*n,this.y=(s[1]*i+s[5]*r+s[9]*a+s[13])*n,this.z=(s[2]*i+s[6]*r+s[10]*a+s[14])*n,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,s=t.x,n=t.y,o=t.z,l=t.w,h=2*(n*a-o*r),c=2*(o*i-s*a),d=2*(s*r-n*i);return this.x=i+l*h+n*d-o*c,this.y=r+l*c+o*h-s*d,this.z=a+l*d+s*c-n*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a,this.y=s[1]*i+s[5]*r+s[9]*a,this.z=s[2]*i+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this.z=Ke(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this.z=Ke(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,s=t.z,n=i.x,o=i.y,l=i.z;return this.x=a*l-s*o,this.y=s*n-r*l,this.z=r*o-a*n,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ke(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wc.prototype.isVector3=!0;var U=wc,pl=new U,Tc=new Pi,Ac=class{constructor(t,i,r,a,s,n,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h)}set(t,i,r,a,s,n,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=s,c[5]=l,c[6]=r,c[7]=n,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[3],l=r[6],h=r[1],c=r[4],d=r[7],u=r[2],m=r[5],g=r[8],_=a[0],p=a[3],f=a[6],y=a[1],b=a[4],S=a[7],T=a[2],A=a[5],v=a[8];return s[0]=n*_+o*y+l*T,s[3]=n*p+o*b+l*A,s[6]=n*f+o*S+l*v,s[1]=h*_+c*y+d*T,s[4]=h*p+c*b+d*A,s[7]=h*f+c*S+d*v,s[2]=u*_+m*y+g*T,s[5]=u*p+m*b+g*A,s[8]=u*f+m*S+g*v,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*n*c-i*o*h-r*s*c+r*o*l+a*s*h-a*n*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*n-o*h,u=o*l-c*s,m=h*s-n*l,g=i*d+r*u+a*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(a*h-c*r)*_,t[2]=(o*r-a*n)*_,t[3]=u*_,t[4]=(c*i-a*l)*_,t[5]=(a*s-o*i)*_,t[6]=m*_,t[7]=(r*l-h*i)*_,t[8]=(n*i-r*s)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,s,n,o){let l=Math.cos(s),h=Math.sin(s);return this.set(r*l,r*h,-r*(l*n+h*o)+n+t,-a*h,a*l,-a*(-h*n+l*o)+o+i,0,0,1),this}scale(t,i){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(t,i)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-t)),this}translate(t,i){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var Xe=Ac,fl=new Xe,Rc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){let e={enabled:!0,workingColorSpace:en,spaces:{},convert:function(a,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===ct&&(a.r=nr(a.r),a.g=nr(a.g),a.b=nr(a.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ct&&(a.r=pa(a.r),a.g=pa(a.g),a.b=pa(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===sr?tn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,n){return a.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[en]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:r,transfer:ct,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),e}var rt=Yf();function nr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function pa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var fa,Zf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fa===void 0&&(fa=as("canvas")),fa.width=e.width,fa.height=e.height;let r=fa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=as("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=nr(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nr(t[i]/255)*255):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jf=0,ml=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,n=r.length;s<n;s++)r[s].isDataTexture?a.push(gl(r[s].image)):a.push(gl(r[s]))}else a=gl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function gl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Zf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Kf=0,vl=new U,gi=class uo extends Ur{constructor(t=uo.DEFAULT_IMAGE,i=uo.DEFAULT_MAPPING,r=yi,a=yi,s=hi,n=Sr,o=ji,l=mi,h=uo.DEFAULT_ANISOTROPY,c=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Or(),this.name="",this.source=new ml(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=n,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Be(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Be(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null,gi.DEFAULT_MAPPING=ic,gi.DEFAULT_ANISOTROPY=1;var Lc=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=this.w,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a+n[12]*s,this.y=n[1]*i+n[5]*r+n[9]*a+n[13]*s,this.z=n[2]*i+n[6]*r+n[10]*a+n[14]*s,this.w=n[3]*i+n[7]*r+n[11]*a+n[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,s,n=t.elements,o=n[0],l=n[4],h=n[8],c=n[1],d=n[5],u=n[9],m=n[2],g=n[6],_=n[10];if(Math.abs(l-c)<.01&&Math.abs(h-m)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,y=(d+1)/2,b=(_+1)/2,S=(l+c)/4,T=(h+m)/4,A=(u+g)/4;return f>y&&f>b?f<.01?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(f),a=S/r,s=T/r):y>b?y<.01?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),r=S/a,s=A/a):b<.01?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(b),r=T/s,a=A/s),this.set(r,a,s,i),this}let p=Math.sqrt((g-u)*(g-u)+(h-m)*(h-m)+(c-l)*(c-l));return Math.abs(p)<.001&&(p=1),this.x=(g-u)/p,this.y=(h-m)/p,this.z=(c-l)/p,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ke(this.x,t.x,i.x),this.y=Ke(this.y,t.y,i.y),this.z=Ke(this.z,t.z,i.z),this.w=Ke(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ke(this.x,t,i),this.y=Ke(this.y,t,i),this.z=Ke(this.z,t,i),this.w=Ke(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ke(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var Mt=Lc,$f=class extends Ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new gi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ml(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends $f{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pc=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qf=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nc=class Fp{constructor(t,i,r,a,s,n,o,l,h,c,d,u,m,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h,c,d,u,m,g,_,p)}set(t,i,r,a,s,n,o,l,h,c,d,u,m,g,_,p){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=s,f[5]=n,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fp().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/ma.setFromMatrixColumn(t,0).length(),s=1/ma.setFromMatrixColumn(t,1).length(),n=1/ma.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*n,i[9]=r[9]*n,i[10]=r[10]*n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,n=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=n*c,m=n*d,g=o*c,_=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=m+g*h,i[5]=u-_*h,i[9]=-o*l,i[2]=_-u*h,i[6]=g+m*h,i[10]=n*l}else if(t.order==="YXZ"){let u=l*c,m=l*d,g=h*c,_=h*d;i[0]=u+_*o,i[4]=g*o-m,i[8]=n*h,i[1]=n*d,i[5]=n*c,i[9]=-o,i[2]=m*o-g,i[6]=_+u*o,i[10]=n*l}else if(t.order==="ZXY"){let u=l*c,m=l*d,g=h*c,_=h*d;i[0]=u-_*o,i[4]=-n*d,i[8]=g+m*o,i[1]=m+g*o,i[5]=n*c,i[9]=_-u*o,i[2]=-n*h,i[6]=o,i[10]=n*l}else if(t.order==="ZYX"){let u=n*c,m=n*d,g=o*c,_=o*d;i[0]=l*c,i[4]=g*h-m,i[8]=u*h+_,i[1]=l*d,i[5]=_*h+u,i[9]=m*h-g,i[2]=-h,i[6]=o*l,i[10]=n*l}else if(t.order==="YZX"){let u=n*l,m=n*h,g=o*l,_=o*h;i[0]=l*c,i[4]=_-u*d,i[8]=g*d+m,i[1]=d,i[5]=n*c,i[9]=-o*c,i[2]=-h*c,i[6]=m*d+g,i[10]=u-_*d}else if(t.order==="XZY"){let u=n*l,m=n*h,g=o*l,_=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+_,i[5]=n*c,i[9]=m*d-g,i[2]=g*d-m,i[6]=o*c,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,tm)}lookAt(t,i,r){let a=this.elements;return vi.subVectors(t,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),br.crossVectors(r,vi),br.lengthSq()===0&&(Math.abs(r.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),br.crossVectors(r,vi)),br.normalize(),rn.crossVectors(vi,br),a[0]=br.x,a[4]=rn.x,a[8]=vi.x,a[1]=br.y,a[5]=rn.y,a[9]=vi.y,a[2]=br.z,a[6]=rn.z,a[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],m=r[13],g=r[2],_=r[6],p=r[10],f=r[14],y=r[3],b=r[7],S=r[11],T=r[15],A=a[0],v=a[4],E=a[8],N=a[12],k=a[1],C=a[5],G=a[9],K=a[13],L=a[2],H=a[6],J=a[10],V=a[14],pe=a[3],j=a[7],q=a[11],ie=a[15];return s[0]=n*A+o*k+l*L+h*pe,s[4]=n*v+o*C+l*H+h*j,s[8]=n*E+o*G+l*J+h*q,s[12]=n*N+o*K+l*V+h*ie,s[1]=c*A+d*k+u*L+m*pe,s[5]=c*v+d*C+u*H+m*j,s[9]=c*E+d*G+u*J+m*q,s[13]=c*N+d*K+u*V+m*ie,s[2]=g*A+_*k+p*L+f*pe,s[6]=g*v+_*C+p*H+f*j,s[10]=g*E+_*G+p*J+f*q,s[14]=g*N+_*K+p*V+f*ie,s[3]=y*A+b*k+S*L+T*pe,s[7]=y*v+b*C+S*H+T*j,s[11]=y*E+b*G+S*J+T*q,s[15]=y*N+b*K+S*V+T*ie,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],n=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],m=t[14],g=t[3],_=t[7],p=t[11],f=t[15],y=l*m-h*u,b=o*m-h*d,S=o*u-l*d,T=n*m-h*c,A=n*u-l*c,v=n*d-o*c;return i*(_*y-p*b+f*S)-r*(g*y-p*T+f*A)+a*(g*b-_*T+f*v)-s*(g*S-_*A+p*v)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(n*c-o*h)-r*(s*c-o*l)+a*(s*h-n*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],m=t[11],g=t[12],_=t[13],p=t[14],f=t[15],y=i*o-r*n,b=i*l-a*n,S=i*h-s*n,T=r*l-a*o,A=r*h-s*o,v=a*h-s*l,E=c*_-d*g,N=c*p-u*g,k=c*f-m*g,C=d*p-u*_,G=d*f-m*_,K=u*f-m*p,L=y*K-b*G+S*C+T*k-A*N+v*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/L;return t[0]=(o*K-l*G+h*C)*H,t[1]=(a*G-r*K-s*C)*H,t[2]=(_*v-p*A+f*T)*H,t[3]=(u*A-d*v-m*T)*H,t[4]=(l*k-n*K-h*N)*H,t[5]=(i*K-a*k+s*N)*H,t[6]=(p*S-g*v-f*b)*H,t[7]=(c*v-u*S+m*b)*H,t[8]=(n*G-o*k+h*E)*H,t[9]=(r*k-i*G-s*E)*H,t[10]=(g*A-_*S+f*y)*H,t[11]=(d*S-c*A-m*y)*H,t[12]=(o*N-n*C-l*E)*H,t[13]=(i*C-r*N+a*E)*H,t[14]=(_*b-g*T-p*y)*H,t[15]=(c*T-d*b+u*y)*H,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x,o=t.y,l=t.z,h=s*n,c=s*o;return this.set(h*n+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*n,0,h*l-a*o,c*l+a*n,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,n){return this.set(1,r,s,0,t,1,n,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,n=i._y,o=i._z,l=i._w,h=s+s,c=n+n,d=o+o,u=s*h,m=s*c,g=s*d,_=n*c,p=n*d,f=o*d,y=l*h,b=l*c,S=l*d,T=r.x,A=r.y,v=r.z;return a[0]=(1-(_+f))*T,a[1]=(m+S)*T,a[2]=(g-b)*T,a[3]=0,a[4]=(m-S)*A,a[5]=(1-(u+f))*A,a[6]=(p+y)*A,a[7]=0,a[8]=(g+b)*v,a[9]=(p-y)*v,a[10]=(1-(u+_))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let n=ma.set(a[0],a[1],a[2]).length(),o=ma.set(a[4],a[5],a[6]).length(),l=ma.set(a[8],a[9],a[10]).length();s<0&&(n=-n),Ni.copy(this);let h=1/n,c=1/o,d=1/l;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=c,Ni.elements[5]*=c,Ni.elements[6]*=c,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,i.setFromRotationMatrix(Ni),r.x=n,r.y=o,r.z=l,this}makePerspective(t,i,r,a,s,n,o=Li,l=!1){let h=this.elements,c=2*s/(i-t),d=2*s/(r-a),u=(i+t)/(i-t),m=(r+a)/(r-a),g,_;if(l)g=s/(n-s),_=n*s/(n-s);else if(o===Li)g=-(n+s)/(n-s),_=-2*n*s/(n-s);else if(o===rs)g=-n/(n-s),_=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,s,n,o=Li,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),m=-(r+a)/(r-a),g,_;if(l)g=1/(n-s),_=n/(n-s);else if(o===Li)g=-2/(n-s),_=-(n+s)/(n-s);else if(o===rs)g=-1/(n-s),_=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};Nc.prototype.isMatrix4=!0;var dt=Nc,ma=new U,Ni=new dt,em=new U(0,0,0),tm=new U(1,1,1),br=new U,rn=new U,vi=new U,Dc=new dt,Ic=new Pi,qi=class Bp{constructor(t=0,i=0,r=0,a=Bp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],n=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-n,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,h));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ke(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var Uc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},im=0,Oc=new U,ga=new Pi,or=new dt,an=new U,os=new U,rm=new U,am=new Pi,Fc=new U(1,0,0),Bc=new U(0,1,0),zc=new U(0,0,1),kc={type:"added"},sm={type:"removed"},va={type:"childadded",child:null},_l={type:"childremoved",child:null},ci=class po extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=po.DEFAULT_UP.clone();let t=new U,i=new qi,r=new Pi,a=new U(1,1,1);function s(){r.setFromEuler(i,!1)}function n(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new dt},normalMatrix:{value:new Xe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=po.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=po.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ga.setFromAxisAngle(t,i),this.quaternion.multiply(ga),this}rotateOnWorldAxis(t,i){return ga.setFromAxisAngle(t,i),this.quaternion.premultiply(ga),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,i){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?an.copy(t):an.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(os,an,this.up):or.lookAt(an,os,this.up),this.quaternion.setFromRotationMatrix(or),a&&(or.extractRotation(a.matrixWorld),ga.setFromRotationMatrix(or),this.quaternion.premultiply(ga.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kc),va.child=t,this.dispatchEvent(va),va.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(sm),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),or.multiply(t.parent.matrixWorld)),t.applyMatrix4(or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kc),va.child=t,this.dispatchEvent(va),va.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(t.animations,l))}}if(i){let o=n(t.geometries),l=n(t.materials),h=n(t.textures),c=n(t.images),d=n(t.shapes),u=n(t.skeletons),m=n(t.animations),g=n(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),m.length>0&&(r.animations=m),g.length>0&&(r.nodes=g)}return r.object=a,r;function n(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ci.DEFAULT_UP=new U(0,1,0),ci.DEFAULT_MATRIX_AUTO_UPDATE=!0,ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},xl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,i),p=this._getHandJoint(l,g);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},sn={h:0,s:0,l:0};function Ml(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=ul(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ml(s,a,e+1/3),this.g=Ml(s,a,e),this.b=Ml(s,a,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=ii){function i(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],n=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){let i=Vc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return rt.workingToColorSpace($t.copy(this),e),Math.round(Ke($t.r*255,0,255))*65536+Math.round(Ke($t.g*255,0,255))*256+Math.round(Ke($t.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace($t.copy(this),t);let i=$t.r,r=$t.g,a=$t.b,s=Math.max(i,r,a),n=Math.min(i,r,a),o,l,h=(n+s)/2;if(n===s)o=0,l=0;else{let c=s-n;switch(l=h<=.5?c/(s+n):c/(2-s-n),s){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=ii){rt.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,r=$t.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(sn);let i=ns(wr.h,sn.h,t),r=ns(wr.s,sn.s,t),a=ns(wr.l,sn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Ze;Ze.NAMES=Vc;var Gc=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new U,lr=new U,Sl=new U,hr=new U,_a=new U,xa=new U,Hc=new U,yl=new U,El=new U,bl=new U,wl=new Mt,Tl=new Mt,Al=new Mt,Ma=class Za{constructor(t=new U,i=new U,r=new U){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Di.subVectors(t,i),a.cross(Di);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){Di.subVectors(a,i),lr.subVectors(r,i),Sl.subVectors(t,i);let n=Di.dot(Di),o=Di.dot(lr),l=Di.dot(Sl),h=lr.dot(lr),c=lr.dot(Sl),d=n*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,m=(h*l-o*c)*u,g=(n*c-o*l)*u;return s.set(1-m-g,g,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(t,i,r,a,s,n,o,l){return this.getBarycoord(t,i,r,a,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(n,hr.y),l.addScaledVector(o,hr.z),l)}static getInterpolatedAttribute(t,i,r,a,s,n){return wl.setScalar(0),Tl.setScalar(0),Al.setScalar(0),wl.fromBufferAttribute(t,i),Tl.fromBufferAttribute(t,r),Al.fromBufferAttribute(t,a),n.setScalar(0),n.addScaledVector(wl,s.x),n.addScaledVector(Tl,s.y),n.addScaledVector(Al,s.z),n}static isFrontFacing(t,i,r,a){return Di.subVectors(r,i),lr.subVectors(t,i),Di.cross(lr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Di.cross(lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Za.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Za.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return Za.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return Za.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Za.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,n,o;_a.subVectors(a,r),xa.subVectors(s,r),yl.subVectors(t,r);let l=_a.dot(yl),h=xa.dot(yl);if(l<=0&&h<=0)return i.copy(r);El.subVectors(t,a);let c=_a.dot(El),d=xa.dot(El);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return n=l/(l-c),i.copy(r).addScaledVector(_a,n);bl.subVectors(t,s);let m=_a.dot(bl),g=xa.dot(bl);if(g>=0&&m<=g)return i.copy(s);let _=m*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(xa,o);let p=c*g-m*d;if(p<=0&&d-c>=0&&m-g>=0)return Hc.subVectors(s,a),o=(d-c)/(d-c+(m-g)),i.copy(a).addScaledVector(Hc,o);let f=1/(p+_+u);return n=_*f,o=u*f,i.copy(r).addScaledVector(_a,n).addScaledVector(xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=a.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Ii):Ii.fromBufferAttribute(a,s),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nn.copy(i.boundingBox)),nn.applyMatrix4(e.matrixWorld),this.union(nn)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),on.subVectors(this.max,ls),Sa.subVectors(e.a,ls),ya.subVectors(e.b,ls),Ea.subVectors(e.c,ls),Tr.subVectors(ya,Sa),Ar.subVectors(Ea,ya),Br.subVectors(Sa,Ea);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Br.z,Br.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Br.z,0,-Br.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Br.y,Br.x,0];return!Rl(t,Sa,ya,Ea,on)||(t=[1,0,0,0,1,0,0,0,1],!Rl(t,Sa,ya,Ea,on))?!1:(ln.crossVectors(Tr,Ar),t=[ln.x,ln.y,ln.z],Rl(t,Sa,ya,Ea,on))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new U,new U,new U,new U,new U,new U,new U,new U],Ii=new U,nn=new Fr,Sa=new U,ya=new U,Ea=new U,Tr=new U,Ar=new U,Br=new U,ls=new U,on=new U,ln=new U,zr=new U;function Rl(e,t,i,r,a){for(let s=0,n=e.length-3;s<=n;s+=3){zr.fromArray(e,s);let o=a.x*Math.abs(zr.x)+a.y*Math.abs(zr.y)+a.z*Math.abs(zr.z),l=t.dot(zr),h=i.dot(zr),c=r.dot(zr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Dt=new U,hn=new ue,om=0,Xt=class extends Ur{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Af,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXY(t,hn.x,hn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ec(e,this.array)}},Wc=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Xc=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},It=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},lm=new Fr,hs=new U,Cl=new U,ba=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);let t=hs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(hs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Cl)),this.expandByPoint(hs.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hm=0,bi=new dt,Ll=new ci,wa=new U,_i=new Fr,cs=new Fr,Vt=new U,jt=class zp extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?Xc:Wc)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new Xe().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,i,r){return bi.makeTranslation(t,i,r),this.applyMatrix4(bi),this}scale(t,i,r){return bi.makeScale(t,i,r),this.applyMatrix4(bi),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let n=t[a];r.push(n.x,n.y,n.z||0)}this.setAttribute("position",new It(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let r=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),i)for(let s=0,n=i.length;s<n;s++){let o=i[s];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(_i.min,cs.min),_i.expandByPoint(Vt),Vt.addVectors(_i.max,cs.max),_i.expandByPoint(Vt)):(_i.expandByPoint(cs.min),_i.expandByPoint(cs.max))}_i.getCenter(r);let a=0;for(let s=0,n=t.count;s<n;s++)Vt.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(Vt));if(i)for(let s=0,n=i.length;s<n;s++){let o=i[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Vt.fromBufferAttribute(o,h),l&&(wa.fromBufferAttribute(t,h),Vt.add(wa)),a=Math.max(a,r.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==r.count)&&(n=new Xt(new Float32Array(4*r.count),4),this.setAttribute("tangent",n));let o=[],l=[],h=new Uint8Array(r.count);for(let N=0;N<r.count;N++)o[N]=new U,l[N]=new U;let c=new U,d=new U,u=new U,m=new ue,g=new ue,_=new ue,p=new U,f=new U;function y(N,k,C){h[N]=h[k]=h[C]=1,c.fromBufferAttribute(r,N),d.fromBufferAttribute(r,k),u.fromBufferAttribute(r,C),m.fromBufferAttribute(s,N),g.fromBufferAttribute(s,k),_.fromBufferAttribute(s,C),d.sub(c),u.sub(c),g.sub(m),_.sub(m);let G=1/(g.x*_.y-_.x*g.y);isFinite(G)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(G),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(G),o[N].add(p),o[k].add(p),o[C].add(p),l[N].add(f),l[k].add(f),l[C].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,k=b.length;N<k;++N){let C=b[N],G=C.start,K=C.count;for(let L=G,H=G+K;L<H;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new U,T=new U,A=new U,v=new U;function E(N){A.fromBufferAttribute(a,N),v.copy(A);let k=o[N];S.copy(k),S.sub(A.multiplyScalar(A.dot(k))).normalize(),T.crossVectors(v,k);let C=T.dot(l[N])<0?-1:1;n.setXYZW(N,S.x,S.y,S.z,C)}for(let N=0,k=r.count;N<k;++N)h[N]&&E(N);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Xt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,m=r.count;u<m;u++)r.setXYZ(u,0,0,0);let a=new U,s=new U,n=new U,o=new U,l=new U,h=new U,c=new U,d=new U;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);a.fromBufferAttribute(i,g),s.fromBufferAttribute(i,_),n.fromBufferAttribute(i,p),c.subVectors(n,s),d.subVectors(a,s),c.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,p),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,m=i.count;u<m;u+=3)a.fromBufferAttribute(i,u+0),s.fromBufferAttribute(i,u+1),n.fromBufferAttribute(i,u+2),c.subVectors(n,s),d.subVectors(a,s),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Vt.fromBufferAttribute(t,i),Vt.normalize(),t.setXYZ(i,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*c;for(let f=0;f<c;f++)u[g++]=h[m++]}return new Xt(u,c,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new zp,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],m=t(u,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let h=n[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let m=h[d];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let s=t.morphAttributes;for(let h in s){let c=[],d=s[h];for(let u=0,m=d.length;u<m;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let h=0,c=n.length;h<c;h++){let d=n[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new U,cm=new U,um=new Xe,Rr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pl.subVectors(i,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Pl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||um.getNormalMatrix(e),r=this.coplanarPoint(Pl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dm=0,kr=class extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=$a,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Yh,this.blendEquation=oa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let n in a){let o=a[n];delete o.metadata,s.push(o)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ur=new U,Nl=new U,cn=new U,un=new U,jc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Nl.copy(e).add(t).multiplyScalar(.5),cn.copy(t).sub(e).normalize(),un.copy(this.origin).sub(Nl);let a=e.distanceTo(t)*.5,s=-this.direction.dot(cn),n=un.dot(this.direction),o=-un.dot(cn),l=un.lengthSq(),h=Math.abs(1-s*s),c,d,u,m;if(h>0)if(c=s*o-n,d=s*n-o,m=a*h,c>=0)if(d>=-m)if(d<=m){let g=1/h;c*=g,d*=g,u=c*(c+s*d+2*n)+d*(s*c+d+2*o)+l}else d=a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;else d<=-m?(c=Math.max(0,-(-s*a+n)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=m?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(s*a+n)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=s>0?-a:a,c=Math.max(0,-(s*d+n)),u=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Nl).addScaledVector(cn,d),u}intersectSphere(e,t){if(e.radius<0)return null;ur.subVectors(e.center,this.origin);let i=ur.dot(this.direction),r=ur.dot(ur)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),n=i-s,o=i+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,n,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(n=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(n=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||n>r)||((n>i||i!==i)&&(i=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,n=this.direction,o=n.x,l=n.y,h=n.z,c=e.x-s.x,d=e.y-s.y,u=e.z-s.z,m=t.x-s.x,g=t.y-s.y,_=t.z-s.z,p=i.x-s.x,f=i.y-s.y,y=i.z-s.z,b=Math.abs(o),S=Math.abs(l),T=Math.abs(h),A,v,E,N,k,C,G,K,L,H,J,V;if(b>=S&&b>=T?(E=o,C=c,L=m,V=p,o>=0?(A=l,v=h,N=d,k=u,G=g,K=_,H=f,J=y):(A=h,v=l,N=u,k=d,G=_,K=g,H=y,J=f)):S>=T?(E=l,C=d,L=g,V=f,l>=0?(A=h,v=o,N=u,k=c,G=_,K=m,H=y,J=p):(A=o,v=h,N=c,k=u,G=m,K=_,H=p,J=y)):(E=h,C=u,L=_,V=y,h>=0?(A=o,v=l,N=c,k=d,G=m,K=g,H=p,J=f):(A=l,v=o,N=d,k=c,G=g,K=m,H=f,J=p)),E===0)return null;let pe=A/E,j=v/E,q=1/E,ie=N-pe*C,Le=k-j*C,Y=G-pe*L,re=K-j*L,Ae=H-pe*V,De=J-j*V,Oe=Ae*re-De*Y,he=ie*De-Le*Ae,qe=Y*Le-re*ie;if(r){if(Oe<0||he<0||qe<0)return null}else if((Oe<0||he<0||qe<0)&&(Oe>0||he>0||qe>0))return null;let st=Oe+he+qe;if(st===0)return null;let Ce=q*(Oe*C+he*L+qe*V);return(st>0?Ce<0:Ce>0)?null:this.at(Ce/st,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dl=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qc=new dt,Vr=new jc,dn=new ba,Yc=new U,pn=new U,fn=new U,mn=new U,Il=new U,gn=new U,Zc=new U,vn=new U,Ct=class extends ci{constructor(e=new jt,t=new Dl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let n=this.morphTargetInfluences;if(a&&n){gn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=n[o],c=a[o];h!==0&&(Il.fromBufferAttribute(c,e),s?gn.addScaledVector(Il,h):gn.addScaledVector(Il.sub(t),h))}t.add(gn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dn.copy(i.boundingSphere),dn.applyMatrix4(a),Vr.copy(e.ray).recast(e.near),!(dn.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(dn,Yc)===null||Vr.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(a).invert(),Vr.copy(e.ray).applyMatrix4(qc),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,n=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(n!==null)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let _=d[m],p=s[_.materialIndex],f=Math.max(_.start,u.start),y=Math.min(n.count,Math.min(_.start+_.count,u.start+u.count));for(let b=f,S=y;b<S;b+=3){let T=n.getX(b),A=n.getX(b+1),v=n.getX(b+2);r=_n(this,p,e,i,l,h,c,T,A,v),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),g=Math.min(n.count,u.start+u.count);for(let _=m,p=g;_<p;_+=3){let f=n.getX(_),y=n.getX(_+1),b=n.getX(_+2);r=_n(this,s,e,i,l,h,c,f,y,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let _=d[m],p=s[_.materialIndex],f=Math.max(_.start,u.start),y=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=f,S=y;b<S;b+=3){let T=b,A=b+1,v=b+2;r=_n(this,p,e,i,l,h,c,T,A,v),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let _=m,p=g;_<p;_+=3){let f=_,y=_+1,b=_+2;r=_n(this,s,e,i,l,h,c,f,y,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function pm(e,t,i,r,a,s,n,o){let l;if(t.side===ti?l=r.intersectTriangle(n,s,a,!0,o):l=r.intersectTriangle(a,s,n,t.side===Mr,o),l===null)return null;vn.copy(o),vn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(vn);return h<i.near||h>i.far?null:{distance:h,point:vn.clone(),object:e}}function _n(e,t,i,r,a,s,n,o,l,h){e.getVertexPosition(o,pn),e.getVertexPosition(l,fn),e.getVertexPosition(h,mn);let c=pm(e,t,i,r,pn,fn,mn,Zc);if(c){let d=new U;Ma.getBarycoord(Zc,pn,fn,mn,d),a&&(c.uv=Ma.getInterpolatedAttribute(a,o,l,h,d,new ue)),s&&(c.uv1=Ma.getInterpolatedAttribute(s,o,l,h,d,new ue)),n&&(c.normal=Ma.getInterpolatedAttribute(n,o,l,h,d,new U),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new U,materialIndex:0};Ma.getNormal(pn,fn,mn,u.normal),c.face=u,c.barycoord=d}return c}var Jc=class extends gi{constructor(e=null,t=1,i=1,r,a,s,n,o,l=Wt,h=Wt,c,d){super(null,s,n,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kc=class extends Xt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ta=new dt,$c=new dt,xn=[],Qc=new Fr,fm=new dt,us=new Ct,ds=new ba,mm=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ta),Qc.copy(e.boundingBox).applyMatrix4(Ta),this.boundingBox.union(Qc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ba),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ta),ds.copy(e.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let n=0;n<i.length;n++)i[n]=r[s+n]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(i),e.ray.intersectsSphere(ds)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ta),$c.multiplyMatrices(i,Ta),us.matrixWorld=$c,us.raycast(e,xn);for(let s=0,n=xn.length;s<n;s++){let o=xn[s];o.instanceId=a,o.object=this,t.push(o)}xn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jc(new Float32Array(r*this.count),r,this.count,Ro,Ci));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let n=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=n,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new ba,gm=new ue(.5,.5),Mn=new U,ps=class{constructor(e=new Rr,t=new Rr,i=new Rr,r=new Rr,a=new Rr,s=new Rr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(i),n[3].copy(r),n[4].copy(a),n[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,a=e.elements,s=a[0],n=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],m=a[8],g=a[9],_=a[10],p=a[11],f=a[12],y=a[13],b=a[14],S=a[15];if(r[0].setComponents(l-s,u-h,p-m,S-f).normalize(),r[1].setComponents(l+s,u+h,p+m,S+f).normalize(),r[2].setComponents(l+n,u+c,p+g,S+y).normalize(),r[3].setComponents(l-n,u-c,p-g,S-y).normalize(),i)r[4].setComponents(o,d,_,b).normalize(),r[5].setComponents(l-o,u-d,p-_,S-b).normalize();else if(r[4].setComponents(l-o,u-d,p-_,S-b).normalize(),t===Li)r[5].setComponents(l+o,u+d,p+_,S+b).normalize();else if(t===rs)r[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=gm.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Mn.x=r.normal.x>0?e.max.x:e.min.x,Mn.y=r.normal.y>0?e.max.y:e.min.y,Mn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new dt,vm=class kp{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];eu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new ps),r[a].setFromProjectionMatrix(eu,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new ps),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new kp().copy(this)}},tu=class extends kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sn=new U,yn=new U,iu=new dt,fs=new jc,En=new ba,Ul=new U,ru=new U,_m=class extends ci{constructor(e=new jt,t=new tu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r-1),yn.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Sn.distanceTo(yn);e.setAttribute("lineDistance",new It(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),En.copy(i.boundingSphere),En.applyMatrix4(r),En.radius+=a,e.ray.intersectsSphere(En)===!1)return;iu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(iu);let n=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=n*n,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let d=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);for(let m=d,g=u-1;m<g;m+=l){let _=h.getX(m),p=h.getX(m+1),f=bn(this,e,fs,o,_,p,m);f&&t.push(f)}if(this.isLineLoop){let m=h.getX(u-1),g=h.getX(d),_=bn(this,e,fs,o,m,g,u-1);_&&t.push(_)}}else{let d=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let m=d,g=u-1;m<g;m+=l){let _=bn(this,e,fs,o,m,m+1,m);_&&t.push(_)}if(this.isLineLoop){let m=bn(this,e,fs,o,u-1,d,u-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function bn(e,t,i,r,a,s,n){let o=e.geometry.attributes.position;if(Sn.fromBufferAttribute(o,a),yn.fromBufferAttribute(o,s),i.distanceSqToSegment(Sn,yn,Ul,ru)>r)return;Ul.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Ul);if(!(l<t.near||l>t.far))return{distance:l,point:ru.clone().applyMatrix4(e.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:e}}var au=new U,su=new U,xm=class extends _m{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)au.fromBufferAttribute(t,r),su.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+au.distanceTo(su);e.setAttribute("lineDistance",new It(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nu=class extends gi{constructor(e=[],t=la,i,r,a,s,n,o,l,h){super(e,t,i,r,a,s,n,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mm=class extends gi{constructor(e,t,i,r,a,s,n,o,l){super(e,t,i,r,a,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Aa=class extends gi{constructor(e,t,i=Wi,r,a,s,n=Wt,o=Wt,l,h=yr,c=1){if(h!==yr&&h!==Er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,s,n,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ou=class extends Aa{constructor(e,t=Wi,i=la,r,a,s=Wt,n=Wt,o,l=yr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,n,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lu=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ms=class Vp extends jt{constructor(t=1,i=1,r=1,a=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:n};let o=this;a=Math.floor(a),s=Math.floor(s),n=Math.floor(n);let l=[],h=[],c=[],d=[],u=0,m=0;g("z","y","x",-1,-1,r,i,t,n,s,0),g("z","y","x",1,-1,r,i,-t,n,s,1),g("x","z","y",1,1,t,r,i,a,n,2),g("x","z","y",1,-1,t,r,-i,a,n,3),g("x","y","z",1,-1,t,i,r,a,s,4),g("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(d,2));function g(_,p,f,y,b,S,T,A,v,E,N){let k=S/v,C=T/E,G=S/2,K=T/2,L=A/2,H=v+1,J=E+1,V=0,pe=0,j=new U;for(let q=0;q<J;q++){let ie=q*C-K;for(let Le=0;Le<H;Le++){let Y=Le*k-G;j[_]=Y*y,j[p]=ie*b,j[f]=L,h.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[f]=A>0?1:-1,c.push(j.x,j.y,j.z),d.push(Le/v),d.push(1-q/E),V+=1}}for(let q=0;q<E;q++)for(let ie=0;ie<v;ie++){let Le=u+ie+H*q,Y=u+ie+H*(q+1),re=u+(ie+1)+H*(q+1),Ae=u+(ie+1)+H*q;l.push(Le,Y,Ae),l.push(Y,re,Ae),pe+=6}o.addGroup(m,pe,N),m+=pe,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sm=class Gp extends jt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],n=[],o=[],l=[],h=new U,c=new ue;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let m=r+d/i*a;h.x=t*Math.cos(m),h.y=t*Math.sin(m),n.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(n[u]/t+1)/2,c.y=(n[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new It(n,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gp(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=new U,Tn=new U,Ol=new U,An=new Ma,ym=class extends jt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(da*t),a=e.getIndex(),s=e.getAttribute("position"),n=a?a.count:s.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c=new Map,d=[];for(let u=0;u<n;u+=3){a?(o[0]=a.getX(u),o[1]=a.getX(u+1),o[2]=a.getX(u+2)):(o[0]=u,o[1]=u+1,o[2]=u+2);let{a:m,b:g,c:_}=An;if(m.fromBufferAttribute(s,o[0]),g.fromBufferAttribute(s,o[1]),_.fromBufferAttribute(s,o[2]),An.getNormal(Ol),h[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let p=0;p<3;p++){let f=(p+1)%3,y=h[p],b=h[f],S=An[l[p]],T=An[l[f]],A=`${y}_${b}`,v=`${b}_${y}`,E=c.get(v);E?(Ol.dot(E.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),c.set(v,null)):c.has(A)||c.set(A,{index0:o[p],index1:o[f],normal:Ol.clone()})}}for(let u of c.values())if(u){let{index0:m,index1:g}=u;wn.fromBufferAttribute(s,m),Tn.fromBufferAttribute(s,g),d.push(wn.x,wn.y,wn.z),d.push(Tn.x,Tn.y,Tn.z)}this.setAttribute("position",new It(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let n=0,o=a-1,l;for(;n<=o;)if(r=Math.floor(n+(o-n)/2),l=i[r]-s,l<0)n=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===s)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(s-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),n=t||(a.isVector2?new ue:new U);return n.copy(s).sub(a).normalize(),n}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,r=[],a=[],s=[],n=new U,o=new dt;for(let u=0;u<=e;u++){let m=u/e;r[u]=this.getTangentAt(m,new U)}a[0]=new U,s[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),n.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],n),s[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),s[u]=s[u-1].clone(),n.crossVectors(r[u-1],r[u]),n.length()>Number.EPSILON){n.normalize();let m=Math.acos(Ke(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(n,m))}s[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(Ke(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(n.crossVectors(a[0],a[e]))>0&&(u=-u);for(let m=1;m<=e;m++)a[m].applyMatrix4(o.makeRotationAxis(r[m],u*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fl=class extends Zi{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new ue){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let n=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Em=class extends Fl{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let e=0,t=0,i=0,r=0;function a(s,n,o,l){e=s,t=o,i=-3*s+3*n-2*o-l,r=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,h){a(n,o,h*(o-s),h*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,h,c,d){let u=(n-s)/h-(o-s)/(h+c)+(o-n)/c,m=(o-n)/c-(l-n)/(c+d)+(l-o)/d;u*=c,m*=c,a(n,o,u,m)},calc:function(s){let n=s*s,o=n*s;return e+t*s+i*n+r*o}}}var hu=new U,cu=new U,zl=new Bl,kl=new Bl,Vl=new Bl,bm=class extends Zi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/a)+1)*a:o===0&&n===a-1&&(n=a-2,o=1);let l,h;this.closed||n>0?l=r[(n-1)%a]:(cu.subVectors(r[0],r[1]).add(r[0]),l=cu);let c=r[n%a],d=r[(n+1)%a];if(this.closed||n+2<a?h=r[(n+2)%a]:(hu.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=hu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(c),u),g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),m<1e-4&&(m=g),_<1e-4&&(_=g),zl.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,m,g,_),kl.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,m,g,_),Vl.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,m,g,_)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),kl.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),Vl.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(zl.calc(o),kl.calc(o),Vl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uu(e,t,i,r,a){let s=(r-t)*.5,n=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+s+n)*l+(-3*i+3*r-2*s-n)*o+s*e+i}function wm(e,t){let i=1-e;return i*i*t}function Tm(e,t){return 2*(1-e)*e*t}function Am(e,t){return e*e*t}function gs(e,t,i,r){return wm(e,t)+Tm(e,i)+Am(e,r)}function Rm(e,t){let i=1-e;return i*i*i*t}function Cm(e,t){let i=1-e;return 3*i*i*e*t}function Lm(e,t){return 3*(1-e)*e*e*t}function Pm(e,t){return e*e*e*t}function vs(e,t,i,r,a){return Rm(e,t)+Cm(e,i)+Lm(e,r)+Pm(e,a)}var du=class extends Zi{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(vs(e,r.x,a.x,s.x,n.x),vs(e,r.y,a.y,s.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nm=class extends Zi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(vs(e,r.x,a.x,s.x,n.x),vs(e,r.y,a.y,s.y,n.y),vs(e,r.z,a.z,s.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pu=class extends Zi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dm=class extends Zi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends Zi{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(gs(e,r.x,a.x,s.x),gs(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Im=class extends Zi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(gs(e,r.x,a.x,s.x),gs(e,r.y,a.y,s.y),gs(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),n=a-s,o=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],c=r[s>r.length-3?r.length-1:s+2];return i.set(uu(n,o.x,l.x,h.x,c.x),uu(n,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Em,CatmullRomCurve3:bm,CubicBezierCurve:du,CubicBezierCurve3:Nm,EllipseCurve:Fl,LineCurve:pu,LineCurve3:Dm,QuadraticBezierCurve:fu,QuadraticBezierCurve3:Im,SplineCurve:mu}),Um=class extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,n=this.curves[a],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Gl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},gu=class extends Um{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new pu(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new fu(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let n=new du(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(a,s));return this.curves.push(n),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new mu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,n,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,n,o),this}absellipse(e,t,i,r,a,s,n,o){let l=new Fl(e,t,i,r,a,s,n,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rn=class extends gu{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new gu().fromJSON(r))}return this}};function Om(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=vu(e,0,a,i,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,h;if(r&&(s=Vm(e,t,s,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let u=i;u<a;u+=i){let m=e[u],g=e[u+1];m<o&&(o=m),g<l&&(l=g),m>c&&(c=m),g>d&&(d=g)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return _s(s,n,i,o,l,h,0),n}function vu(e,t,i,r,a){let s;if(a===$m(e,t,i,r)>0)for(let n=t;n<i;n+=r)s=Su(n/r|0,e[n],e[n+1],s);else for(let n=i-r;n>=t;n-=r)s=Su(n/r|0,e[n],e[n+1],s);return s&&Ra(s,s.next)&&(Ss(s),s=s.next),s}function Hr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Ra(i,i.next)||wt(i.prev,i,i.next)===0)){if(Ss(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function _s(e,t,i,r,a,s,n){if(!e)return;!n&&s&&jm(e,r,a,s);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(s?Bm(e,r,a,s):Fm(e)){t.push(l.i,e.i,h.i),Ss(e),e=h.next,o=h.next;continue}if(e=h,e===o){n?n===1?(e=zm(Hr(e),t),_s(e,t,i,r,a,s,2)):n===2&&km(e,t,i,r,a,s):_s(Hr(e),t,i,r,a,s,1);break}}}function Fm(e){let t=e.prev,i=e,r=e.next;if(wt(t,i,r)>=0)return!1;let a=t.x,s=i.x,n=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,s,n),d=Math.min(o,l,h),u=Math.max(a,s,n),m=Math.max(o,l,h),g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=u&&g.y>=d&&g.y<=m&&xs(a,o,s,l,n,h,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bm(e,t,i,r){let a=e.prev,s=e,n=e.next;if(wt(a,s,n)>=0)return!1;let o=a.x,l=s.x,h=n.x,c=a.y,d=s.y,u=n.y,m=Math.min(o,l,h),g=Math.min(c,d,u),_=Math.max(o,l,h),p=Math.max(c,d,u),f=Hl(m,g,t,i,r),y=Hl(_,p,t,i,r),b=e.prevZ,S=e.nextZ;for(;b&&b.z>=f&&S&&S.z<=y;){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=p&&b!==a&&b!==n&&xs(o,c,l,d,h,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=m&&S.x<=_&&S.y>=g&&S.y<=p&&S!==a&&S!==n&&xs(o,c,l,d,h,u,S.x,S.y)&&wt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=f;){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=p&&b!==a&&b!==n&&xs(o,c,l,d,h,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=y;){if(S.x>=m&&S.x<=_&&S.y>=g&&S.y<=p&&S!==a&&S!==n&&xs(o,c,l,d,h,u,S.x,S.y)&&wt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zm(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Ra(r,a)&&xu(r,i,i.next,a)&&Ms(r,a)&&Ms(a,r)&&(t.push(r.i,i.i,a.i),Ss(i),Ss(i.next),i=e=a),i=i.next}while(i!==e);return Hr(i)}function km(e,t,i,r,a,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&Zm(n,o)){let l=Mu(n,o);n=Hr(n,n.next),l=Hr(l,l.next),_s(n,t,i,r,a,s,0),_s(l,t,i,r,a,s,0);return}o=o.next}n=n.next}while(n!==e)}function Vm(e,t,i,r){let a=[];for(let s=0,n=t.length;s<n;s++){let o=t[s]*r,l=s<n-1?t[s+1]*r:e.length,h=vu(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(Ym(h))}a.sort(Gm);for(let s=0;s<a.length;s++)i=Hm(a[s],i);return i}function Gm(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function Hm(e,t){let i=Wm(e,t);if(!i)return t;let r=Mu(i,e);return Hr(r,r.next),Hr(i,i.next)}function Wm(e,t){let i=t,r=e.x,a=e.y,s=-1/0,n;if(Ra(e,i))return i;do{if(Ra(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>s&&(s=d,n=i.x<i.next.x?i:i.next,d===r))return n}i=i.next}while(i!==t);if(!n)return null;let o=n,l=n.x,h=n.y,c=1/0;i=n;do{if(r>=i.x&&i.x>=l&&r!==i.x&&_u(a<h?r:s,a,l,h,a<h?s:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);Ms(i,e)&&(d<c||d===c&&(i.x>n.x||i.x===n.x&&Xm(n,i)))&&(n=i,c=d)}i=i.next}while(i!==o);return n}function Xm(e,t){return wt(e.prev,e,t.prev)<0&&wt(t.next,e,e.next)<0}function jm(e,t,i,r){let a=e;do a.z===0&&(a.z=Hl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,qm(a)}function qm(e){let t,i=1;do{let r=e,a;e=null;let s=null;for(t=0;r;){t++;let n=r,o=0;for(let h=0;h<i&&(o++,n=n.nextZ,!!n);h++);let l=i;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||r.z<=n.z)?(a=r,r=r.nextZ,o--):(a=n,n=n.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;r=n}s.nextZ=null,i*=2}while(t>1);return e}function Hl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ym(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function _u(e,t,i,r,a,s,n,o){return(a-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(r-o)>=(i-n)*(t-o)&&(i-n)*(s-o)>=(a-n)*(r-o)}function xs(e,t,i,r,a,s,n,o){return!(e===n&&t===o)&&_u(e,t,i,r,a,s,n,o)}function Zm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Jm(e,t)&&(Ms(e,t)&&Ms(t,e)&&Km(e,t)&&(wt(e.prev,e,t.prev)||wt(e,t.prev,t))||Ra(e,t)&&wt(e.prev,e,e.next)>0&&wt(t.prev,t,t.next)>0)}function wt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Ra(e,t){return e.x===t.x&&e.y===t.y}function xu(e,t,i,r){let a=Ln(wt(e,t,i)),s=Ln(wt(e,t,r)),n=Ln(wt(i,r,e)),o=Ln(wt(i,r,t));return!!(a!==s&&n!==o||a===0&&Cn(e,i,t)||s===0&&Cn(e,r,t)||n===0&&Cn(i,e,r)||o===0&&Cn(i,t,r))}function Cn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Ln(e){return e>0?1:e<0?-1:0}function Jm(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&xu(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Ms(e,t){return wt(e.prev,e,e.next)<0?wt(e,t,e.next)>=0&&wt(e,e.prev,t)>=0:wt(e,t,e.prev)<0||wt(e,e.next,t)<0}function Km(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Mu(e,t){let i=Wl(e.i,e.x,e.y),r=Wl(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function Su(e,t,i,r){let a=Wl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Ss(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Wl(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $m(e,t,i,r){let a=0;for(let s=t,n=i-r;s<i;s+=r)a+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return a}var Qm=class{static triangulate(e,t,i=2){return Om(e,t,i)}},Wr=class Hp{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Hp.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];yu(t),Eu(r,t);let n=t.length;i.forEach(yu);for(let l=0;l<i.length;l++)a.push(n),n+=i[l].length,Eu(r,i[l]);let o=Qm.triangulate(r,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function yu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Eu(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var eg=class Wp extends jt{constructor(t=new Rn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];n(h)}this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(s,2)),this.computeVertexNormals();function n(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:m-.1,_=i.bevelOffset!==void 0?i.bevelOffset:0,p=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:tg,b,S=!1,T,A,v,E;if(f){b=f.getSpacedPoints(c),S=!0,u=!1;let ae=f.isCatmullRomCurve3?f.closed:!1;T=f.computeFrenetFrames(c,ae),A=new U,v=new U,E=new U}u||(p=0,m=0,g=0,_=0);let N=o.extractPoints(h),k=N.shape,C=N.holes;if(!Wr.isClockWise(k)){k=k.reverse();for(let ae=0,de=C.length;ae<de;ae++){let le=C[ae];Wr.isClockWise(le)&&(C[ae]=le.reverse())}}function G(ae){let de=10000000000000001e-36,le=ae[0];for(let be=1;be<=ae.length;be++){let we=be%ae.length,Ne=ae[we],Fe=Ne.x-le.x,et=Ne.y-le.y,it=Fe*Fe+et*et,lt=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(le.x),Math.abs(le.y)),D=de*lt*lt;if(it<=D){ae.splice(we,1),be--;continue}le=Ne}}G(k),C.forEach(G);let K=C.length,L=k;for(let ae=0;ae<K;ae++){let de=C[ae];k=k.concat(de)}function H(ae,de,le){return de||Ve("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(de,le)}let J=k.length;function V(ae,de,le){let be,we,Ne,Fe=ae.x-de.x,et=ae.y-de.y,it=le.x-ae.x,lt=le.y-ae.y,D=Fe*Fe+et*et,Zt=Fe*lt-et*it;if(Math.abs(Zt)>Number.EPSILON){let Ye=Math.sqrt(D),Nt=Math.sqrt(it*it+lt*lt),fe=de.x-et/Ye,ut=de.y+Fe/Ye,ze=le.x-lt/Nt,Ge=le.y+it/Nt,kt=((ze-fe)*lt-(Ge-ut)*it)/(Fe*lt-et*it);be=fe+Fe*kt-ae.x,we=ut+et*kt-ae.y;let w=be*be+we*we;if(w<=2)return new ue(be,we);Ne=Math.sqrt(w/2)}else{let Ye=!1;Fe>Number.EPSILON?it>Number.EPSILON&&(Ye=!0):Fe<-Number.EPSILON?it<-Number.EPSILON&&(Ye=!0):Math.sign(et)===Math.sign(lt)&&(Ye=!0),Ye?(be=-et,we=Fe,Ne=Math.sqrt(D)):(be=Fe,we=et,Ne=Math.sqrt(D/2))}return new ue(be/Ne,we/Ne)}let pe=[];for(let ae=0,de=L.length,le=de-1,be=ae+1;ae<de;ae++,le++,be++)le===de&&(le=0),be===de&&(be=0),pe[ae]=V(L[ae],L[le],L[be]);let j=[],q,ie=pe.concat();for(let ae=0,de=K;ae<de;ae++){let le=C[ae];q=[];for(let be=0,we=le.length,Ne=we-1,Fe=be+1;be<we;be++,Ne++,Fe++)Ne===we&&(Ne=0),Fe===we&&(Fe=0),q[be]=V(le[be],le[Ne],le[Fe]);j.push(q),ie=ie.concat(q)}let Le;if(p===0)Le=Wr.triangulateShape(L,C);else{let ae=[],de=[];for(let le=0;le<p;le++){let be=le/p,we=m*Math.cos(be*Math.PI/2),Ne=g*Math.sin(be*Math.PI/2)+_;for(let Fe=0,et=L.length;Fe<et;Fe++){let it=H(L[Fe],pe[Fe],Ne);he(it.x,it.y,-we),be===0&&ae.push(it)}for(let Fe=0,et=K;Fe<et;Fe++){let it=C[Fe];q=j[Fe];let lt=[];for(let D=0,Zt=it.length;D<Zt;D++){let Ye=H(it[D],q[D],Ne);he(Ye.x,Ye.y,-we),be===0&&lt.push(Ye)}be===0&&de.push(lt)}}Le=Wr.triangulateShape(ae,de)}let Y=Le.length,re=g+_;for(let ae=0;ae<J;ae++){let de=u?H(k[ae],ie[ae],re):k[ae];S?(v.copy(T.normals[0]).multiplyScalar(de.x),A.copy(T.binormals[0]).multiplyScalar(de.y),E.copy(b[0]).add(v).add(A),he(E.x,E.y,E.z)):he(de.x,de.y,0)}for(let ae=1;ae<=c;ae++)for(let de=0;de<J;de++){let le=u?H(k[de],ie[de],re):k[de];S?(v.copy(T.normals[ae]).multiplyScalar(le.x),A.copy(T.binormals[ae]).multiplyScalar(le.y),E.copy(b[ae]).add(v).add(A),he(E.x,E.y,E.z)):he(le.x,le.y,d/c*ae)}for(let ae=p-1;ae>=0;ae--){let de=ae/p,le=m*Math.cos(de*Math.PI/2),be=g*Math.sin(de*Math.PI/2)+_;for(let we=0,Ne=L.length;we<Ne;we++){let Fe=H(L[we],pe[we],be);he(Fe.x,Fe.y,d+le)}for(let we=0,Ne=C.length;we<Ne;we++){let Fe=C[we];q=j[we];for(let et=0,it=Fe.length;et<it;et++){let lt=H(Fe[et],q[et],be);S?he(lt.x,lt.y+b[c-1].y,b[c-1].x+le):he(lt.x,lt.y,d+le)}}}Ae(),De();function Ae(){let ae=a.length/3;if(u){let de=0,le=J*de;for(let be=0;be<Y;be++){let we=Le[be];qe(we[2]+le,we[1]+le,we[0]+le)}de=c+p*2,le=J*de;for(let be=0;be<Y;be++){let we=Le[be];qe(we[0]+le,we[1]+le,we[2]+le)}}else{for(let de=0;de<Y;de++){let le=Le[de];qe(le[2],le[1],le[0])}for(let de=0;de<Y;de++){let le=Le[de];qe(le[0]+J*c,le[1]+J*c,le[2]+J*c)}}r.addGroup(ae,a.length/3-ae,0)}function De(){let ae=a.length/3,de=0;Oe(L,de),de+=L.length;for(let le=0,be=C.length;le<be;le++){let we=C[le];Oe(we,de),de+=we.length}r.addGroup(ae,a.length/3-ae,1)}function Oe(ae,de){let le=ae.length;for(;--le>=0;){let be=le,we=le-1;we<0&&(we=ae.length-1);for(let Ne=0,Fe=c+p*2;Ne<Fe;Ne++){let et=J*Ne,it=J*(Ne+1),lt=de+be+et,D=de+we+et,Zt=de+we+it,Ye=de+be+it;st(lt,D,Zt,Ye)}}}function he(ae,de,le){l.push(ae),l.push(de),l.push(le)}function qe(ae,de,le){Ce(ae),Ce(de),Ce(le);let be=a.length/3,we=y.generateTopUV(r,a,be-3,be-2,be-1);pt(we[0]),pt(we[1]),pt(we[2])}function st(ae,de,le,be){Ce(ae),Ce(de),Ce(be),Ce(de),Ce(le),Ce(be);let we=a.length/3,Ne=y.generateSideWallUV(r,a,we-6,we-3,we-2,we-1);pt(Ne[0]),pt(Ne[1]),pt(Ne[3]),pt(Ne[1]),pt(Ne[2]),pt(Ne[3])}function Ce(ae){a.push(l[ae*3+0]),a.push(l[ae*3+1]),a.push(l[ae*3+2])}function pt(ae){s.push(ae.x),s.push(ae.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return ig(i,r,t)}static fromJSON(t,i){let r=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=i[t.shapes[s]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Gl[a.type]().fromJSON(a)),new Wp(r,t.options)}},tg={generateTopUV:function(e,t,i,r,a){let s=t[i*3],n=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new ue(s,n),new ue(o,l),new ue(h,c)]},generateSideWallUV:function(e,t,i,r,a,s){let n=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],u=t[a*3],m=t[a*3+1],g=t[a*3+2],_=t[s*3],p=t[s*3+1],f=t[s*3+2];return Math.abs(o-c)<Math.abs(n-h)?[new ue(n,1-l),new ue(h,1-d),new ue(u,1-g),new ue(_,1-f)]:[new ue(o,1-l),new ue(c,1-d),new ue(m,1-g),new ue(p,1-f)]}};function ig(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Pn=class Xp extends jt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,n=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=i/l,m=[],g=[],_=[],p=[];for(let f=0;f<c;f++){let y=f*u-n;for(let b=0;b<h;b++){let S=b*d-s;g.push(S,-y,0),_.push(0,0,1),p.push(b/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let b=y+h*f,S=y+h*(f+1),T=y+1+h*(f+1),A=y+1+h*f;m.push(b,S,A),m.push(S,T,A)}this.setIndex(m),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xp(t.width,t.height,t.widthSegments,t.heightSegments)}},bu=class jp extends jt{constructor(t=new Rn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],s=[],n=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(s,3)),this.setAttribute("uv",new It(n,2));function h(c){let d=a.length/3,u=c.extractPoints(i),m=u.shape,g=u.holes;Wr.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,f=g.length;p<f;p++){let y=g[p];Wr.isClockWise(y)===!0&&(g[p]=y.reverse())}let _=Wr.triangulateShape(m,g);for(let p=0,f=g.length;p<f;p++){let y=g[p];m=m.concat(y)}for(let p=0,f=m.length;p<f;p++){let y=m[p];a.push(y.x,y.y,0),s.push(0,0,1),n.push(y.x,y.y)}for(let p=0,f=_.length;p<f;p++){let y=_[p],b=y[0]+d,S=y[1]+d,T=y[2]+d;r.push(b,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return rg(i,t)}static fromJSON(t,i){let r=[];for(let a=0,s=t.shapes.length;a<s;a++){let n=i[t.shapes[a]];r.push(n)}return new jp(r,t.curveSegments)}};function rg(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}function Ca(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(wu(a))a.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(wu(a[0])){let s=[];for(let n=0,o=a.length;n<o;n++)s[n]=a[n].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ai(e){let t={};for(let i=0;i<e.length;i++){let r=Ca(e[i]);for(let a in r)t[a]=r[a]}return t}function wu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ag(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Tu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rt.workingColorSpace}var sg={clone:Ca,merge:ai},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dr=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ca(e.uniforms),this.uniformsGroups=ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lg=class extends dr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ua('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ua('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hg=class extends kr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Au=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cg=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function In(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ys=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let n=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===n)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let n=t[1];e<n&&(i=2,a=n);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let n=i+s>>>1;e<t[n]?s=n:i=n+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ug=class extends ys{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,n=r[a],o=r[s];if(n===void 0)switch(this.getSettings_().endingStart){case uc:a=e,n=2*t-i;break;case dc:a=r.length-2,n=t+r[a]-r[a+1];break;default:a=e,n=i}if(o===void 0)switch(this.getSettings_().endingEnd){case uc:s=e,o=2*i-t;break;case dc:s=1,o=i+r[1]-r[0];break;default:s=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-t)/(r-t),g=m*m,_=g*m,p=-d*_+2*d*g-d*m,f=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-u)*_+(1.5+u)*g+.5*m,b=u*_-u*g;for(let S=0;S!==n;++S)a[S]=p*s[h+S]+f*s[l+S]+y*s[o+S]+b*s[c+S];return a}},dg=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==n;++d)a[d]=s[l+d]*c+s[o+d]*h;return a}},pg=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fg=class extends ys{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this.inTangents,c=this.outTangents;if(!h||!c){let m=(i-t)/(r-t),g=1-m;for(let _=0;_!==n;++_)a[_]=s[l+_]*g+s[o+_]*m;return a}let d=n*2,u=e-1;for(let m=0;m!==n;++m){let g=s[l+m],_=s[o+m],p=u*d+m*2,f=c[p],y=c[p+1],b=e*d+m*2,S=h[b],T=h[b+1],A=gg(i,t,f,S,r);a[m]=Ru(A,g,y,T,_)}return a}};function Ru(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function mg(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function gg(e,t,i,r,a){let s=(e-t)/(a-t);for(let n=0;n<8;n++){let o=Ru(s,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=mg(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ji=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),In(e.settings)&&(i.settings={inTangents:La(e.settings.inTangents,Array),outTangents:La(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ug(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;In(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;In(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let n=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==a;n++){let o=i[n];if(typeof o=="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){Ve("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(r!==void 0&&Cf(r))for(let n=0,o=r.length;n!==o;++n){let l=r[n];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===hl,a=e.length-1,s=1;for(let n=1;n<a;++n){let o=!1,l=e[n],h=e[n+1];if(l!==h&&(n!==1||l!==e[0]))if(r)o=!0;else{let c=n*i,d=c-i,u=c+i;for(let m=0;m!==i;++m){let g=t[c+m];if(g!==t[d+m]||g!==t[u+m]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let c=n*i,d=s*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++s}}if(a>0){e[s]=e[a];for(let n=a*i,o=s*i,l=0;l!==i;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,In(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Cu(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Lu(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Ji.prototype.ValueTypeName="",Ji.prototype.TimeBufferType=Float32Array,Ji.prototype.ValueBufferType=Float32Array,Ji.prototype.DefaultInterpolation=ll;var Es=class extends Ji{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool",Es.prototype.ValueBufferType=Array,Es.prototype.DefaultInterpolation=$s,Es.prototype.InterpolantFactoryMethodLinear=void 0,Es.prototype.InterpolantFactoryMethodSmooth=void 0;var vg=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}};vg.prototype.ValueTypeName="color";var _g=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}};_g.prototype.ValueTypeName="number";var xg=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(i-t)/(r-t),l=e*n;for(let h=l+n;l!==h;l+=4)Pi.slerpFlat(a,0,s,l-n,s,l,o);return a}},Pu=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new xg(this.times,this.values,this.getValueSize(),e)}};Pu.prototype.ValueTypeName="quaternion",Pu.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Ji{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="string",bs.prototype.ValueBufferType=Array,bs.prototype.DefaultInterpolation=$s,bs.prototype.InterpolantFactoryMethodLinear=void 0,bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mg=class extends Ji{constructor(e,t,i,r){super(e,t,i,r)}};Mg.prototype.ValueTypeName="vector";var Xl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Nu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Nu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Nu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Du=class{constructor(e,t,i){let r=this,a=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){n++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,n),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,n),s===n&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sg=new Du,jl=class{constructor(e){this.manager=e!==void 0?e:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new WeakMap,yg=class extends jl{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Xl.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let c=Pa.get(s);c===void 0&&(c=[],Pa.set(s,c)),c.push({onLoad:t,onError:r})}return s}let n=as("img");function o(){h(),t&&t(this);let c=Pa.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];u.onLoad&&u.onLoad(this)}Pa.delete(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),Xl.remove(`image:${e}`);let d=Pa.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(c)}Pa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){n.removeEventListener("load",o,!1),n.removeEventListener("error",l,!1)}return n.addEventListener("load",o,!1),n.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(n.crossOrigin=this.crossOrigin),Xl.add(`image:${e}`,n),a.manager.itemStart(e),n.fetchPriority=this.priority,n.src=e,n}},Eg=class extends jl{constructor(e){super(e)}load(e,t,i,r){let a=new gi,s=new yg(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(n){a.image=n,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Iu=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ql=new dt,Uu=new U,Ou=new U,Fu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,n=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===rs||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,.5,.5,0,0,0,1),t.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Un=new U,On=new Pi,Ki=new U,Bu=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Un,On,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Un,On,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Un,On,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Un,On,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cr=new U,zu=new ue,ku=new ue,wi=class extends Bu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,zu,ku),t.subVectors(ku,zu)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*i/l,r*=s.width/o,i*=s.height/l}let n=this.filmOffset;n!==0&&(a+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bg=class extends Fu{constructor(){super(new wi(90,1,.5,500)),this.isPointLightShadow=!0}},wg=class extends Iu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yl=class extends Bu{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,n-=h*this.view.offsetY,o=n-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tg=class extends Fu{constructor(){super(new Yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zl=class extends Iu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new Tg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Na=-90,Da=1,Jl=class extends ci{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wi(Na,Da,e,t);r.layers=this.layers,this.add(r);let a=new wi(Na,Da,e,t);a.layers=this.layers,this.add(a);let s=new wi(Na,Da,e,t);s.layers=this.layers,this.add(s);let n=new wi(Na,Da,e,t);n.layers=this.layers,this.add(n);let o=new wi(Na,Da,e,t);o.layers=this.layers,this.add(o);let l=new wi(Na,Da,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,n,o]=t;for(let l of t)this.remove(l);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,n,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ag=class extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Kl="\\[\\]\\.:\\/",Rg=new RegExp("["+Kl+"]","g"),$l="[^"+Kl+"]",Cg="[^"+Kl.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",$l),Pg=/(WCOD+)?/.source.replace("WCOD",Cg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),Ig=new RegExp("^"+Lg+Pg+Ng+Dg+"$"),Ug=["material","materials","bones","map"],Og=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class Ja{constructor(t,i,r){this.path=i,this.parsedPath=r||Ja.parseTrackName(i),this.node=Ja.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Ja.Composite(t,i,r):new Ja(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let i=Ig.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);Ug.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=Ja.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let n=t[a];if(n===void 0){let h=i.nodeName;Ve("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Og,Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1),Vu=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let s=this.elements;return s[0]=t,s[2]=i,s[1]=r,s[3]=a,this}};Vu.prototype.isMatrix2=!0;var G1=Vu;function Gu(e,t,i,r){let a=Fg(r);switch(i){case oc:return e*t;case Ro:return e*t/a.components*a.byteLength;case Co:return e*t/a.components*a.byteLength;case Ir:return e*t*2/a.components*a.byteLength;case Lo:return e*t*2/a.components*a.byteLength;case lc:return e*t*3/a.components*a.byteLength;case ji:return e*t*4/a.components*a.byteLength;case Po:return e*t*4/a.components*a.byteLength;case js:case qs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ys:case Zs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Do:case Uo:return Math.max(e,16)*Math.max(t,8)/4;case No:case Io:return Math.max(e,8)*Math.max(t,8)/2;case Oo:case Fo:case zo:case ko:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Js:case Vo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case il:case rl:case al:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sl:case nl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ks:case ol:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Fg(e){switch(e){case mi:case rc:return{byteLength:1,components:1};case is:case ac:case Xi:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Wi:case wo:case Ci:return{byteLength:4,components:1};case sc:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hu(){let e=null,t=!1,i=null,r=null;function a(s,n){r=e.requestAnimationFrame(a),i(s,n)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function Bg(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,h){let c=l.array,d=l.updateRanges;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){let g=d[u],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){let _=d[m];e.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function n(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:s,update:n}}var zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,L0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform float backgroundBlurriness;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,jv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,u_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:zg,alphahash_pars_fragment:kg,alphamap_fragment:Vg,alphamap_pars_fragment:Gg,alphatest_fragment:Hg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:jg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:Kg,iridescence_fragment:$g,bumpmap_pars_fragment:Qg,clipping_planes_fragment:e0,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:s0,color_pars_vertex:n0,color_vertex:o0,common:l0,defaultnormal_vertex:h0,displacementmap_pars_vertex:c0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:p0,colorspace_fragment:f0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:v0,envmap_pars_fragment:_0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:L0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:y0,fog_fragment:E0,fog_pars_fragment:b0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:P0,lights_toon_pars_fragment:N0,lights_phong_fragment:D0,lights_phong_pars_fragment:I0,lights_physical_fragment:U0,lights_physical_pars_fragment:O0,lights_fragment_begin:F0,lights_fragment_maps:B0,lights_fragment_end:z0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:j0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:K0,morphcolor_vertex:$0,morphnormal_vertex:Q0,morphtarget_pars_vertex:ev,morphtarget_vertex:tv,normal_fragment_begin:iv,normal_fragment_maps:rv,normal_pars_fragment:av,normal_pars_vertex:sv,normal_vertex:nv,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:uv,opaque_fragment:dv,packing:pv,premultiplied_alpha_fragment:fv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:vv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:Sv,shadowmap_vertex:yv,shadowmask_pars_fragment:Ev,skinbase_vertex:bv,skinning_pars_vertex:wv,skinning_vertex:Tv,skinnormal_vertex:Av,specularmap_fragment:Rv,specularmap_pars_fragment:Cv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Pv,transmission_fragment:Nv,transmission_pars_fragment:Dv,uv_pars_fragment:Iv,uv_pars_vertex:Uv,uv_vertex:Ov,worldpos_vertex:Fv,background_vert:Bv,background_frag:zv,backgroundCube_vert:kv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Hv,depth_vert:Wv,depth_frag:Xv,distance_vert:jv,distance_frag:qv,equirect_vert:Yv,equirect_frag:Zv,linedashed_vert:Jv,linedashed_frag:Kv,meshbasic_vert:$v,meshbasic_frag:Qv,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:i_,meshmatcap_frag:r_,meshnormal_vert:a_,meshnormal_frag:s_,meshphong_vert:n_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:h_,meshtoon_vert:c_,meshtoon_frag:u_,points_vert:d_,points_frag:p_,shadow_vert:f_,shadow_frag:m_,sprite_vert:g_,sprite_frag:v_},Se={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},$i={basic:{uniforms:ai([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ai([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ai([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ai([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ai([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ai([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ai([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ai([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ai([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ai([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ai([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:ai([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:ai([Se.lights,Se.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};$i.physical={uniforms:ai([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Fn={r:0,b:0,g:0},__=new dt,Wu=new Xe;Wu.set(-1,0,0,0,1,0,0,0,1);function x_(e,t,i,r,a,s){let n=new Ze(0),o=a===!0?0:1,l,h,c=null,d=0,u=null;function m(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let S=y.backgroundBlurriness>0;b=t.get(b,S)}return b}function g(y){let b=!1,S=m(y);S===null?p(n,o):S&&S.isColor&&(p(S,1),b=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(y,b){let S=m(b);S&&S.isCubeTexture?(h===void 0&&(h=new Ct(new ms(1,1,1),new dr({name:"BackgroundCubeMaterial",uniforms:Ca($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wu),h.material.toneMapped=rt.getTransfer(S.colorSpace)!==ct,(c!==S||d!==S.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=S,d=S.version,u=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ct(new Pn(2,2),new dr({name:"BackgroundMaterial",uniforms:Ca($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=rt.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||d!==S.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=S,d=S.version,u=e.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(Fn,Tu(e)),i.buffers.color.setClear(Fn.r,Fn.g,Fn.b,b,s)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return n},setClearColor:function(y,b=1){n.set(y),o=b,p(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(n,o)},render:g,addToRenderList:_,dispose:f}}function M_(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),s=a,n=!1;function o(C,G,K,L,H){let J=!1,V=d(C,L,K,G);s!==V&&(s=V,h(s.object)),J=m(C,L,K,H),J&&g(C,L,K,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(J||n)&&(n=!1,S(C,G,K,L),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function h(C){return e.bindVertexArray(C)}function c(C){return e.deleteVertexArray(C)}function d(C,G,K,L){let H=L.wireframe===!0,J=r[G.id];J===void 0&&(J={},r[G.id]=J);let V=C.isInstancedMesh===!0?C.id:0,pe=J[V];pe===void 0&&(pe={},J[V]=pe);let j=pe[K.id];j===void 0&&(j={},pe[K.id]=j);let q=j[H];return q===void 0&&(q=u(l()),j[H]=q),q}function u(C){let G=[],K=[],L=[];for(let H=0;H<i;H++)G[H]=0,K[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:K,attributeDivisors:L,object:C,attributes:{},index:null}}function m(C,G,K,L){let H=s.attributes,J=G.attributes,V=0,pe=K.getAttributes();for(let j in pe)if(pe[j].location>=0){let q=H[j],ie=J[j];if(ie===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor)),q===void 0||q.attribute!==ie||ie&&q.data!==ie.data)return!0;V++}return s.attributesNum!==V||s.index!==L}function g(C,G,K,L){let H={},J=G.attributes,V=0,pe=K.getAttributes();for(let j in pe)if(pe[j].location>=0){let q=J[j];q===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let ie={};ie.attribute=q,q&&q.data&&(ie.data=q.data),H[j]=ie,V++}s.attributes=H,s.attributesNum=V,s.index=L}function _(){let C=s.newAttributes;for(let G=0,K=C.length;G<K;G++)C[G]=0}function p(C){f(C,0)}function f(C,G){let K=s.newAttributes,L=s.enabledAttributes,H=s.attributeDivisors;K[C]=1,L[C]===0&&(e.enableVertexAttribArray(C),L[C]=1),H[C]!==G&&(e.vertexAttribDivisor(C,G),H[C]=G)}function y(){let C=s.newAttributes,G=s.enabledAttributes;for(let K=0,L=G.length;K<L;K++)G[K]!==C[K]&&(e.disableVertexAttribArray(K),G[K]=0)}function b(C,G,K,L,H,J,V){V===!0?e.vertexAttribIPointer(C,G,K,H,J):e.vertexAttribPointer(C,G,K,L,H,J)}function S(C,G,K,L){_();let H=L.attributes,J=K.getAttributes(),V=G.defaultAttributeValues;for(let pe in J){let j=J[pe];if(j.location>=0){let q=H[pe];if(q===void 0&&(pe==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),pe==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let ie=q.normalized,Le=q.itemSize,Y=t.get(q);if(Y===void 0)continue;let re=Y.buffer,Ae=Y.type,De=Y.bytesPerElement,Oe=Ae===e.INT||Ae===e.UNSIGNED_INT||q.gpuType===wo;if(q.isInterleavedBufferAttribute){let he=q.data,qe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,st=q.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<j.locationSize;Ce++)f(j.location+Ce,he.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)p(j.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ce=0;Ce<j.locationSize;Ce++)b(j.location+Ce,Le/j.locationSize,Ae,ie,qe*De,(st+Le/j.locationSize*Ce)*De,Oe)}else{if(q.isInstancedBufferAttribute){for(let he=0;he<j.locationSize;he++)f(j.location+he,q.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let he=0;he<j.locationSize;he++)p(j.location+he);e.bindBuffer(e.ARRAY_BUFFER,re);for(let he=0;he<j.locationSize;he++)b(j.location+he,Le/j.locationSize,Ae,ie,Le*De,Le/j.locationSize*he*De,Oe)}}else if(V!==void 0){let ie=V[pe];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(j.location,ie);break;case 3:e.vertexAttrib3fv(j.location,ie);break;case 4:e.vertexAttrib4fv(j.location,ie);break;default:e.vertexAttrib1fv(j.location,ie)}}}}y()}function T(){N();for(let C in r){let G=r[C];for(let K in G){let L=G[K];for(let H in L){let J=L[H];for(let V in J)c(J[V].object),delete J[V];delete L[H]}}delete r[C]}}function A(C){if(r[C.id]===void 0)return;let G=r[C.id];for(let K in G){let L=G[K];for(let H in L){let J=L[H];for(let V in J)c(J[V].object),delete J[V];delete L[H]}}delete r[C.id]}function v(C){for(let G in r){let K=r[G];for(let L in K){let H=K[L];if(H[C.id]===void 0)continue;let J=H[C.id];for(let V in J)c(J[V].object),delete J[V];delete H[C.id]}}}function E(C){for(let G in r){let K=r[G],L=C.isInstancedMesh===!0?C.id:0,H=K[L];if(H!==void 0){for(let J in H){let V=H[J];for(let pe in V)c(V[pe].object),delete V[pe];delete H[J]}delete K[L],Object.keys(K).length===0&&delete r[G]}}}function N(){k(),n=!0,s!==a&&(s=a,h(s.object))}function k(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:N,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function S_(e,t,i){let r;function a(l){r=l}function s(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function n(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=s,this.renderInstances=n,this.renderMultiDraw=o}function y_(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function n(v){return!(v!==ji&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===Xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==mi&&v!==Ci&&!E&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(Be("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:A}}function E_(e){let t=this,i=null,r=0,a=!1,s=!1,n=new Rr,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||r!==0||a;return a=u,r=d.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,f=e.get(d);if(!a||g===null||g.length===0||s&&!p)s?c(null):h();else{let y=s?0:r,b=y*4,S=f.clippingState||null;l.value=S,S=c(g,u,b,m);for(let T=0;T!==b;++T)S[T]=i[T];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,m,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let f=m+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,S=m;b!==_;++b,S+=4)n.copy(d[b]).applyMatrix4(y,o),n.normal.toArray(p,S),p[S+3]=n.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Ql=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new nu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ms(5,5,5),a=new dr({name:"CubemapFromEquirect",uniforms:Ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:na});a.uniforms.tEquirect.value=t;let s=new Ct(r,a),n=t.minFilter;return t.minFilter===Sr&&(t.minFilter=hi),new Jl(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Xu=256,b_=3,w_=20,ju=256,qu=16,T_=3,A_=new U,R_=new Ze,eh=class qp{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jl(1,10,null),this._boxMesh=new Ct(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:n=256,position:o=A_}=s,l=this._renderer;this._setSize(n);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(R_));let p=new Jl(r,a,c);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=g,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Xu,Sc(t))}_fromTexture(t,i){t.mapping===la||t.mapping===es?this._setSize(t.image.length===0?Xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Yu(t,!1,!1),r=Math.log2(t)-b_;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Yu(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,s=this._cubeCamera;a.material=r,s.renderTarget=t,s.activeMipmapLevel=i;let n=t.width>>i;t.viewport.set(0,0,n,n),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===la||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=L_());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/qu);for(let n=0;n<=r;n++){let o=qp.lodToRoughness(n,r);if(n>r-T_)s.roughness.value=o,this._renderCube(t,n,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(ju*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,n,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=P_());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(s,0,r)}};function Yu(e,t,i){return new Ql(e,{minFilter:Sr,generateMipmaps:t,type:Xi,colorSpace:en,depthBuffer:i})}function ws(e,t,i){return new dr({name:e,uniforms:t,vertexShader:Je.cube_vert,fragmentShader:i,side:ti,blending:na,depthTest:!1,depthWrite:!1})}function C_(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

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
	`)}function L_(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qu}},`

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
	`)}function P_(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function Zu(){return ws("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(){return ws("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function N_(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,m=!1){return u==null?null:m?n(u):s(u)}function s(u){if(u&&u.isTexture){let m=u.mapping;if(m===yo||m===Eo)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ql(g.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",h),o(_.texture,u.mapping)}else return null}}return u}function n(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===yo||m===Eo,_=m===la||m===es;if(g||_){let p=i.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new eh(e)),p=g?r.fromEquirectangular(u,p):r.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,i.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(r===null&&(r=new eh(e)),p=g?r.fromEquirectangular(u):r.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,i.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function o(u,m){return m===yo?u.mapping=la:m===Eo&&(u.mapping=es),u}function l(u){let m=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&m++;return m===g}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=i.get(m);g!==void 0&&(i.delete(m),g.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function D_(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&ua("WebGLRenderer: "+r+" extension not supported."),a}}}function I_(e,t,i,r){let a={},s=new WeakMap,n=new FinalizationRegistry(g=>delete a[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete a[g.id],n.unregister(g);let _=s.get(g);_&&(t.remove(_),s.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function h(g,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),n.register(_,_.id,_),i.memory.geometries++),_}function c(g){let _=g.attributes;for(let p in _)t.update(_[p],e.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,f=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?Xc:Wc,S=new b(Math.ceil(y/3)*6,1),T=S.array;if(_!==null){let v=_.array;f=_.version;for(let E=0,N=0;E<y;E+=3){let k=v[E+0],C=v[E+1],G=v[E+2];T[N++]=k,T[N++]=C,T[N++]=C,T[N++]=G,T[N++]=G,T[N++]=k}}else{f=p.version;for(let v=0,E=0;v<y;v+=3){let N=v+0,k=v+1,C=v+2;T[E++]=N,T[E++]=k,T[E++]=k,T[E++]=C,T[E++]=C,T[E++]=N}}S.version=f;let A=s.get(g);A&&t.remove(A),s.set(g,S)}function u(g){let _=s.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return s.get(g)}function m(){for(let g in a){let _=a[g].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:m}}function U_(e,t,i){let r;function a(d){r=d}let s,n;function o(d){s=d.type,n=d.bytesPerElement}function l(d,u){e.drawElements(r,u,s,d*n),i.update(u,r,1)}function h(d,u,m){m!==0&&(e.drawElementsInstanced(r,u,s,d*n,m),i.update(u,r,m))}function c(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,s,d,0,m);let g=0;for(let _=0;_<m;_++)g+=u[_];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function O_(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,n,o){switch(i.calls++,n){case e.TRIANGLES:i.triangles+=o*(s/3);break;case e.LINES:i.lines+=o*(s/2);break;case e.LINE_STRIP:i.lines+=o*(s-1);break;case e.LINE_LOOP:i.lines+=o*s;break;case e.POINTS:i.points+=o*s;break;default:Ve("WebGLInfo: Unknown draw mode:",n);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function F_(e,t,i){let r=new WeakMap,a=new Mt;function s(n,o,l){let h=n.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==d){let m=function(){E.dispose(),r.delete(o),o.removeEventListener("dispose",m)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;g===!0&&(S=1),_===!0&&(S=2),p===!0&&(S=3);let T=o.attributes.position.count*S,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let v=new Float32Array(T*A*4*d),E=new Pc(v,T,A,d);E.type=Ci,E.needsUpdate=!0;let N=S*4;for(let k=0;k<d;k++){let C=f[k],G=y[k],K=b[k],L=T*A*4*k;for(let H=0;H<C.count;H++){let J=H*N;g===!0&&(a.fromBufferAttribute(C,H),v[L+J+0]=a.x,v[L+J+1]=a.y,v[L+J+2]=a.z,v[L+J+3]=0),_===!0&&(a.fromBufferAttribute(G,H),v[L+J+4]=a.x,v[L+J+5]=a.y,v[L+J+6]=a.z,v[L+J+7]=0),p===!0&&(a.fromBufferAttribute(K,H),v[L+J+8]=a.x,v[L+J+9]=a.y,v[L+J+10]=a.z,v[L+J+11]=K.itemSize===4?a.w:1)}}u={count:d,texture:E,size:new ue(T,A)},r.set(o,u),o.addEventListener("dispose",m)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",n.morphTexture,i);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:s}}function B_(e,t,i,r,a){let s=new WeakMap;function n(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return u}function o(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:o}}var z_={[Zh]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[$h]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[tc]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};function k_(e,t,i,r,a,s){let n=new Ei(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new jt;c.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new It([0,2,0,0,2,0],2));let d=new lg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ct(c,d),m=new Yl(-1,1,1,-1,0,1),g=null,_=null,p=!1,f,y=null,b=[],S=!1;this.setSize=function(T,A){n.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let v=0;v<b.length;v++){let E=b[v];E.setSize&&E.setSize(T,A)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let A=n.width,v=n.height;b.length>0&&o===null&&(o=new Ei(A,v,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new Ei(A,v,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));let E=a===!0&&b.some(N=>N.needsDepthTexture===!0);E!==(n.depthTexture!==null)&&(E===!0&&h===null&&(h=new Aa(A,v),s===!0&&(h.format=Er,h.type=ha)),n.dispose(),n.depthTexture=E?h:null,n.resolveDepthBuffer=E,n.storeMultisampledDepthBuffer=E);for(let N=0;N<b.length;N++){let k=b[N];k.setSize&&k.setSize(A,v),E&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(T,A){if(p||T.toneMapping===Hi&&b.length===0)return!1;if(y=A,A!==null){let v=A.width,E=A.height;(n.width!==v||n.height!==E)&&this.setSize(v,E)}return S===!1&&T.setRenderTarget(n),f=T.toneMapping,T.toneMapping=Hi,!0},this.hasRenderPass=function(){return S},this.end=function(T,A){T.toneMapping=f,p=!0;let v=n,E=o;for(let N=0;N<b.length;N++){let k=b[N];k.enabled!==!1&&(k.render(T,E,v,A),k.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,d.defines={},rt.getTransfer(g)===ct&&(d.defines.SRGB_TRANSFER="");let N=z_[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Ku=new gi,$u=new Aa(1,1),Qu=new ou(1),ed=new Pc,td=new Qf,id=new nu,rd=[],ad=[],sd=new Float32Array(16),nd=new Float32Array(9),od=new Float32Array(4);function Ia(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=rd[a];if(s===void 0&&(s=new Float32Array(a),rd[a]=s),t!==0){r.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=i,e[n].toArray(s,o)}return s}function Ot(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ft(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Bn(e,t){let i=ad[t];i===void 0&&(i=new Int32Array(t),ad[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function V_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function G_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2fv(this.addr,t),Ft(i,t)}}function H_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ot(i,t))return;e.uniform3fv(this.addr,t),Ft(i,t)}}function W_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4fv(this.addr,t),Ft(i,t)}}function X_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ft(i,t)}else{if(Ot(i,r))return;od.set(r),e.uniformMatrix2fv(this.addr,!1,od),Ft(i,r)}}function j_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ft(i,t)}else{if(Ot(i,r))return;nd.set(r),e.uniformMatrix3fv(this.addr,!1,nd),Ft(i,r)}}function q_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ft(i,t)}else{if(Ot(i,r))return;sd.set(r),e.uniformMatrix4fv(this.addr,!1,sd),Ft(i,r)}}function Y_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Z_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2iv(this.addr,t),Ft(i,t)}}function J_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ot(i,t))return;e.uniform3iv(this.addr,t),Ft(i,t)}}function K_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4iv(this.addr,t),Ft(i,t)}}function $_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Q_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2uiv(this.addr,t),Ft(i,t)}}function ex(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ot(i,t))return;e.uniform3uiv(this.addr,t),Ft(i,t)}}function tx(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4uiv(this.addr,t),Ft(i,t)}}function zn(e){return e.version===0&&(e.compareFunction=mc,e.needsUpdate=!0),e}function ix(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=zn($u):s=Ku,i.setTexture2D(t||s,a)}function rx(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||td,a)}function ax(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=zn(Qu):s=id,i.setTextureCube(t||s,a)}function sx(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||ed,a)}function nx(e){switch(e){case 5126:return V_;case 35664:return G_;case 35665:return H_;case 35666:return W_;case 35674:return X_;case 35675:return j_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return K_;case 5125:return $_;case 36294:return Q_;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(e,t){e.uniform1fv(this.addr,t)}function lx(e,t){let i=Ia(t,this.size,2);e.uniform2fv(this.addr,i)}function hx(e,t){let i=Ia(t,this.size,3);e.uniform3fv(this.addr,i)}function cx(e,t){let i=Ia(t,this.size,4);e.uniform4fv(this.addr,i)}function ux(e,t){let i=Ia(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function dx(e,t){let i=Ia(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function px(e,t){let i=Ia(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function fx(e,t){e.uniform1iv(this.addr,t)}function mx(e,t){e.uniform2iv(this.addr,t)}function gx(e,t){e.uniform3iv(this.addr,t)}function vx(e,t){e.uniform4iv(this.addr,t)}function _x(e,t){e.uniform1uiv(this.addr,t)}function xx(e,t){e.uniform2uiv(this.addr,t)}function Mx(e,t){e.uniform3uiv(this.addr,t)}function Sx(e,t){e.uniform4uiv(this.addr,t)}function yx(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),Ft(r,s));let n;this.type===e.SAMPLER_2D_SHADOW?n=zn($u):n=Ku;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||n,s[o])}function Ex(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),Ft(r,s));for(let n=0;n!==a;++n)i.setTexture3D(t[n]||td,s[n])}function bx(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),Ft(r,s));let n;this.type===e.SAMPLER_CUBE_SHADOW?n=zn(Qu):n=id;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||n,s[o])}function wx(e,t,i){let r=this.cache,a=t.length,s=Bn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),Ft(r,s));for(let n=0;n!==a;++n)i.setTexture2DArray(t[n]||ed,s[n])}function Tx(e){switch(e){case 5126:return ox;case 35664:return lx;case 35665:return hx;case 35666:return cx;case 35674:return ux;case 35675:return dx;case 35676:return px;case 5124:case 35670:return fx;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return vx;case 5125:return _x;case 36294:return xx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}var Ax=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}},Rx=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},Cx=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let n=r[a];n.setValue(e,t[n.id],i)}}},th=/(\w+)(\])?(\[|\.)?/g;function ld(e,t){e.seq.push(t),e.map[t.id]=t}function Lx(e,t,i){let r=e.name,a=r.length;for(th.lastIndex=0;;){let s=th.exec(r),n=th.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&n+2===a){ld(i,h===void 0?new Ax(o,e,t):new Rx(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Cx(o),ld(i,c)),i=c}}}var kn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let n=e.getActiveUniform(t,s),o=e.getUniformLocation(t,n.name);Lx(n,o,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let n=t[a],o=i[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function hd(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Px=37297,Nx=0;function Dx(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let n=a;n<s;n++){let o=n+1;r.push(`${o===t?">":" "} ${o}: ${i[n]}`)}return r.join(`
`)}var cd=new Xe;function Ix(e){rt._getMatrix(cd,rt.workingColorSpace,e);let t=`mat3( ${cd.elements.map(i=>i.toFixed(4))} )`;switch(rt.getTransfer(e)){case tn:return[t,"LinearTransferOETF"];case ct:return[t,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ud(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let n=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+Dx(e.getShaderSource(t),n)}else return a}function Ux(e,t){let i=Ix(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[Zh]:"Linear",[Jh]:"Reinhard",[Kh]:"Cineon",[$h]:"ACESFilmic",[ec]:"AgX",[tc]:"Neutral",[Qh]:"Custom"};function Fx(e,t){let i=Ox[t];return i===void 0?(Be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Vn=new U;function Bx(){rt.getLuminanceCoefficients(Vn);let e=Vn.x.toFixed(4),t=Vn.y.toFixed(4),i=Vn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function kx(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Vx(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),i[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return i}function Ts(e){return e!==""}function dd(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(e){return e.replace(Gx,Hx)}function Hx(e,t){let i=Je[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(i)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(e){return e.replace(Wx,Xx)}function Xx(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function md(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var jx={[Ws]:"SHADOWMAP_TYPE_PCF",[Ka]:"SHADOWMAP_TYPE_VSM"};function qx(e){return jx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yx={[es]:"ENVMAP_MODE_REFRACTION"};function Zx(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Yx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[So]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function Kx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[e.combine]||"ENVMAP_BLENDING_NONE"}function $x(e,t,i,r){let a=e.getContext(),s=i.defines,n=i.vertexShader,o=i.fragmentShader,l=qx(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Zx(i),d=Kx(i),u=zx(i),m=kx(s),g=a.createProgram(),_,p,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Ts).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(_=[md(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[md(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Hi?"#define TONE_MAPPING":"",i.toneMapping!==Hi?Je.tonemapping_pars_fragment:"",i.toneMapping!==Hi?Fx("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ux("linearToOutputTexel",i.outputColorSpace),Bx(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ts).join(`
`)),n=ih(n),n=dd(n,i),n=pd(n,i),o=ih(o),o=dd(o,i),o=pd(o,i),n=fd(n),o=fd(o),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",i.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+_+n,b=f+p+o,S=hd(a,a.VERTEX_SHADER,y),T=hd(a,a.FRAGMENT_SHADER,b);a.attachShader(g,S),a.attachShader(g,T),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function A(k){if(e.debug.checkShaderErrors){let C=a.getProgramInfoLog(g)||"",G=a.getShaderInfoLog(S)||"",K=a.getShaderInfoLog(T)||"",L=C.trim(),H=G.trim(),J=K.trim(),V=!0,pe=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,S,T);else{let j=ud(a,S,"vertex"),q=ud(a,T,"fragment");Ve("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+L+`
`+j+`
`+q)}else L!==""?Be("WebGLProgram: Program Info Log:",L):(H===""||J==="")&&(pe=!1);pe&&(k.diagnostics={runnable:V,programLog:L,vertexShader:{log:H,prefix:_},fragmentShader:{log:J,prefix:p}})}a.deleteShader(S),a.deleteShader(T),v=new kn(a,g),E=Vx(a,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let N=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(g,Px)),N},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var Qx=0,eM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tM(e),t.set(e,i)),i}},tM=class{constructor(e){this.id=Qx++,this.code=e,this.usedTimes=0}};function iM(e){return e===Ir||e===Js||e===Ks}function rM(e,t,i,r,a,s){let n=new Uc,o=new eM,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,E,N,k,C,G){let K=k.fog,L=C.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?k.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||H,J),pe=u[v.type],j=r.precision;v.precision!==null&&(j=r.getMaxPrecision(v.precision),j!==v.precision&&Be("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=q!==void 0?q.length:0,Le=0;L.morphAttributes.position!==void 0&&(Le=1),L.morphAttributes.normal!==void 0&&(Le=2),L.morphAttributes.color!==void 0&&(Le=3);let Y,re,Ae,De;if(pe){let Te=$i[pe];Y=Te.vertexShader,re=Te.fragmentShader}else{Y=v.vertexShader,re=v.fragmentShader;let Te=o.getVertexShaderStage(v),Et=o.getFragmentShaderStage(v);o.update(v,Te,Et),Ae=Te.id,De=Et.id}let Oe=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),qe=C.isInstancedMesh===!0,st=C.isBatchedMesh===!0,Ce=!!v.map,pt=!!v.matcap,ae=!!V,de=ae&&V.isPMREMTexture===!0,le=!!v.aoMap,be=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,Ne=!!v.normalMap,Fe=!!v.displacementMap,et=!!v.emissiveMap,it=!!v.metalnessMap,lt=!!v.roughnessMap,D=v.anisotropy>0,Zt=v.clearcoat>0,Ye=v.diffuseRoughness>0,Nt=v.dispersion>0,fe=v.retroreflectivity>0,ut=v.iridescence>0,ze=v.sheen>0,Ge=v.transmission>0,kt=D&&!!v.anisotropyMap,w=Zt&&!!v.clearcoatMap,x=Zt&&!!v.clearcoatNormalMap,F=Zt&&!!v.clearcoatRoughnessMap,ee=Ye&&!!v.diffuseRoughnessMap,Z=ut&&!!v.iridescenceMap,_e=ut&&!!v.iridescenceThicknessMap,me=ze&&!!v.sheenColorMap,I=ze&&!!v.sheenRoughnessMap,$=!!v.specularMap,ye=!!v.specularColorMap,R=!!v.specularIntensityMap,X=Ge&&!!v.transmissionMap,Q=Ge&&!!v.thicknessMap,se=!!v.gradientMap,xe=!!v.alphaMap,ge=v.alphaTest>0,Ie=!!v.alphaHash,te=!!v.extensions,We=Hi;v.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(We=e.toneMapping);let ke=de?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,at={shaderID:pe,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:re,defines:v.defines,customVertexShaderID:Ae,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:st,batchingColor:st&&C._colorsTexture!==null,instancing:qe,instancingColor:qe&&C.instanceColor!==null,instancingMorph:qe&&C.morphTexture!==null,outputColorSpace:Oe===null?e.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:pt,envMap:ae,envMapMode:ae&&V.mapping,envMapPMREM:de,envMapMaxLod:de?ke.length-1:null,envMapSize:de?ke[0].width:null,aoMap:le,lightMap:be,bumpMap:we,normalMap:Ne,displacementMap:Fe,emissiveMap:et,normalMapObjectSpace:Ne&&v.normalMapType===Mf,normalMapTangentSpace:Ne&&v.normalMapType===Qs,packedNormalMap:Ne&&v.normalMapType===Qs&&iM(v.normalMap.format),metalnessMap:it,roughnessMap:lt,anisotropy:D,anisotropyMap:kt,clearcoat:Zt,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Ye,diffuseRoughnessMap:ee,dispersion:Nt,retroreflection:fe,iridescence:ut,iridescenceMap:Z,iridescenceThicknessMap:_e,sheen:ze,sheenColorMap:me,sheenRoughnessMap:I,specularMap:$,specularColorMap:ye,specularIntensityMap:R,transmission:Ge,transmissionMap:X,thicknessMap:Q,gradientMap:se,opaque:v.transparent===!1&&v.blending===$a&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:ge,alphaHash:Ie,combine:v.combine,mapUv:Ce&&m(v.map.channel),aoMapUv:le&&m(v.aoMap.channel),lightMapUv:be&&m(v.lightMap.channel),bumpMapUv:we&&m(v.bumpMap.channel),normalMapUv:Ne&&m(v.normalMap.channel),displacementMapUv:Fe&&m(v.displacementMap.channel),emissiveMapUv:et&&m(v.emissiveMap.channel),metalnessMapUv:it&&m(v.metalnessMap.channel),roughnessMapUv:lt&&m(v.roughnessMap.channel),anisotropyMapUv:kt&&m(v.anisotropyMap.channel),clearcoatMapUv:w&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:I&&m(v.sheenRoughnessMap.channel),specularMapUv:$&&m(v.specularMap.channel),specularColorMapUv:ye&&m(v.specularColorMap.channel),specularIntensityMapUv:R&&m(v.specularIntensityMap.channel),transmissionMapUv:X&&m(v.transmissionMap.channel),thicknessMapUv:Q&&m(v.thicknessMap.channel),alphaMapUv:xe&&m(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ne||D),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ce||xe),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ne===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Le,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:G.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:We,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&rt.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:et&&v.emissiveMap.isVideoTexture===!0&&rt.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Gi,flipSided:v.side===ti,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function _(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)E.push(N),E.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(p(E,v),f(E,v),E.push(e.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function f(v,E){n.disableAll(),E.instancing&&n.enable(0),E.instancingColor&&n.enable(1),E.instancingMorph&&n.enable(2),E.matcap&&n.enable(3),E.envMap&&n.enable(4),E.normalMapObjectSpace&&n.enable(5),E.normalMapTangentSpace&&n.enable(6),E.clearcoat&&n.enable(7),E.iridescence&&n.enable(8),E.alphaTest&&n.enable(9),E.vertexColors&&n.enable(10),E.vertexAlphas&&n.enable(11),E.vertexUv1s&&n.enable(12),E.vertexUv2s&&n.enable(13),E.vertexUv3s&&n.enable(14),E.vertexTangents&&n.enable(15),E.anisotropy&&n.enable(16),E.alphaHash&&n.enable(17),E.batching&&n.enable(18),E.dispersion&&n.enable(19),E.retroreflection&&n.enable(24),E.diffuseRoughness&&n.enable(25),E.batchingColor&&n.enable(20),E.gradientMap&&n.enable(21),E.packedNormalMap&&n.enable(22),E.vertexNormals&&n.enable(23),v.push(n.mask),n.disableAll(),E.fog&&n.enable(0),E.useFog&&n.enable(1),E.flatShading&&n.enable(2),E.logarithmicDepthBuffer&&n.enable(3),E.reversedDepthBuffer&&n.enable(4),E.skinning&&n.enable(5),E.morphTargets&&n.enable(6),E.morphNormals&&n.enable(7),E.morphColors&&n.enable(8),E.premultipliedAlpha&&n.enable(9),E.shadowMapEnabled&&n.enable(10),E.doubleSided&&n.enable(11),E.flipSided&&n.enable(12),E.useDepthPacking&&n.enable(13),E.dithering&&n.enable(14),E.transmission&&n.enable(15),E.sheen&&n.enable(16),E.opaque&&n.enable(17),E.pointsUvs&&n.enable(18),E.decodeVideoTexture&&n.enable(19),E.decodeVideoTextureEmissive&&n.enable(20),E.alphaToCoverage&&n.enable(21),E.numLightProbeGrids>0&&n.enable(22),E.hasPositionAttribute&&n.enable(23),v.push(n.mask)}function y(v){let E=u[v.type],N;if(E){let k=$i[E];N=sg.clone(k.uniforms)}else N=v.uniforms;return N}function b(v,E){let N=c.get(E);return N!==void 0?++N.usedTimes:(N=new $x(e,E,v,a),h.push(N),c.set(E,N)),N}function S(v){if(--v.usedTimes===0){let E=h.indexOf(v);h[E]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function aM(){let e=new WeakMap;function t(n){return e.has(n)}function i(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function r(n){e.delete(n)}function a(n,o,l){e.get(n)[o]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function sM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function gd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function vd(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function n(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,_,p,f){let y=e[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:g,materialVariant:n(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:f},e[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=g,y.materialVariant=n(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=f),t++,y}function l(u,m,g,_,p,f,y){y.reversedDepth===!0&&(p=-p);let b=o(u,m,g,_,p,f);g.transmission>0?r.push(b):g.transparent===!0?a.push(b):i.push(b)}function h(u,m,g,_,p,f){let y=o(u,m,g,_,p,f);g.transmission>0?r.unshift(y):g.transparent===!0?a.unshift(y):i.unshift(y)}function c(u,m){i.length>1&&i.sort(u||sM),r.length>1&&r.sort(m||gd),a.length>1&&a.sort(m||gd)}function d(){for(let u=t,m=e.length;u<m;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:h,finish:d,sort:c}}function nM(){let e=new WeakMap;function t(r,a){let s=e.get(r),n;return s===void 0?(n=new vd,e.set(r,[n])):a>=s.length?(n=new vd,s.push(n)):n=s[a],n}function i(){e=new WeakMap}return{get:t,dispose:i}}function oM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new U,color:new Ze};break;case"SpotLight":i={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":i={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=i,i}}}function lM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var hM=0;function cM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function uM(e){let t=new oM,i=lM(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new U);let a=new U,s=new dt,n=new dt;function o(h){let c=0,d=0,u=0;for(let G=0;G<9;G++)r.probe[G].set(0,0,0);let m=0,g=0,_=0,p=0,f=0,y=0,b=0,S=0,T=0,A=0,v=0,E=0,N=0,k=0;h.sort(cM);for(let G=0,K=h.length;G<K;G++){let L=h[G],H=L.color,J=L.intensity,V=L.distance,pe=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ir?pe=L.shadow.map.texture:pe=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=H.r*J,d+=H.g*J,u+=H.b*J;else if(L.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(L.sh.coefficients[j],J);k++}else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,ie=i.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[g]=ie,r.sunShadowMap[g]=pe;let Le=q.getViewportCount();for(let Y=0;Y<Le;Y++)r.sunShadowMatrix[_+Y]=q.getMatrix(Y),r.sunShadowCascade[_+Y]=q._cascadeData[Y];_+=Le,g++}r.sun[m]=j,m++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,ie=i.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,r.directionalShadow[p]=ie,r.directionalShadowMap[p]=pe,r.directionalShadowMatrix[p]=L.shadow.matrix,T++}r.directional[p]=j,p++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(H).multiplyScalar(J),j.distance=V,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,r.spot[y]=j;let q=L.shadow;if(L.map&&(r.spotLightMap[E]=L.map,E++,q.updateMatrices(L),L.castShadow&&N++),r.spotLightMatrix[y]=q.matrix,L.castShadow){let ie=i.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,r.spotShadow[y]=ie,r.spotShadowMap[y]=pe,v++}y++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(H).multiplyScalar(J),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),r.rectArea[b]=j,b++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let q=L.shadow,ie=i.get(L);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,r.pointShadow[f]=ie,r.pointShadowMap[f]=pe,r.pointShadowMatrix[f]=L.shadow.matrix,A++}r.point[f]=j,f++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(J),j.groundColor.copy(L.groundColor).multiplyScalar(J),r.hemi[S]=j,S++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Se.LTC_FLOAT_1,r.rectAreaLTC2=Se.LTC_FLOAT_2):(r.rectAreaLTC1=Se.LTC_HALF_1,r.rectAreaLTC2=Se.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let C=r.hash;(C.sunLength!==m||C.directionalLength!==p||C.pointLength!==f||C.spotLength!==y||C.rectAreaLength!==b||C.hemiLength!==S||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==A||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==k)&&(r.sun.length=m,r.directional.length=p,r.spot.length=y,r.rectArea.length=b,r.point.length=f,r.hemi.length=S,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=A,r.pointShadowMap.length=A,r.pointShadowMatrix.length=A,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+E-N,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=k,C.sunLength=m,C.directionalLength=p,C.pointLength=f,C.spotLength=y,C.rectAreaLength=b,C.hemiLength=S,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=A,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=k,r.version=hM++)}function l(h,c){let d=0,u=0,m=0,g=0,_=0,p=0,f=c.matrixWorldInverse;for(let y=0,b=h.length;y<b;y++){let S=h[y];if(S.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),d++}else if(S.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),u++}else if(S.isSpotLight){let T=r.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),n.identity(),s.copy(S.matrixWorld),s.premultiply(f),n.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(n),T.halfHeight.applyMatrix4(n),_++}else if(S.isPointLight){let T=r.point[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let T=r.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:r}}function _d(e){let t=new uM(e),i=[],r=[],a=[];function s(d){c.camera=d,i.length=0,r.length=0,a.length=0}function n(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:n,pushShadow:o}}function dM(e){let t=new WeakMap;function i(a,s=0){let n=t.get(a),o;return n===void 0?(o=new _d(e),t.set(a,[o])):s>=n.length?(o=new _d(e),n.push(o)):o=n[s],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,mM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],gM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],xd=new dt,As=new U,rh=new U;function vM(e,t,i){let r=new ps,a=new ue,s=new ue,n=new Mt,o=new Au,l=new cg,h={},c=i.maxTextureSize,d={[Mr]:ti,[ti]:Mr,[Gi]:Gi},u=new dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:pM,fragmentShader:fM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let f=this.type;this.render=function(A,v,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Jp&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let N=e.getRenderTarget(),k=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),G=e.state;G.setBlending(na),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let K=f!==this.type;K&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=A.length;L<H;L++){let J=A[L],V=J.shadow;if(V===void 0){Be("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let pe=V.getFrameExtents();a.multiply(pe),s.copy(V.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/pe.x),a.x=s.x*pe.x,V.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/pe.y),a.y=s.y*pe.y,V.mapSize.y=s.y));let j=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||K===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ka){if(J.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ei(a.x,a.y,{format:Ir,type:Xi,minFilter:hi,magFilter:hi,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Aa(a.x,a.y,Ci),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=yr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt}else J.isPointLight?(V.map=new Ql(a.x),V.map.depthTexture=new ou(a.x,Wi)):(V.map=new Ei(a.x,a.y),V.map.depthTexture=new Aa(a.x,a.y,Wi)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=yr,this.type===Ws?(V.map.depthTexture.compareFunction=j?fc:pc,V.map.depthTexture.minFilter=hi,V.map.depthTexture.magFilter=hi):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);let q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,E);let ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let Le=0;Le<q;Le++){let Y=V.getCamera(Le);if(J.isPointLight){let re=V.camera,Ae=V.matrix,De=J.distance||re.far;De!==re.far&&(re.far=De,re.updateProjectionMatrix()),As.setFromMatrixPosition(J.matrixWorld),re.position.copy(As),rh.copy(re.position),rh.add(mM[Le]),re.up.copy(gM[Le]),re.lookAt(rh),re.updateMatrixWorld(),Ae.makeTranslation(-As.x,-As.y,-As.z),xd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),V._frustum.setFromProjectionMatrix(xd,re.coordinateSystem,re.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Le),e.clear();else{Le===0&&(e.setRenderTarget(V.map),e.clear());let re=V.getViewport(Le);n.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),G.viewport(n)}r=V.getFrustum(Le),S(v,E,Y,J,ie,this.type)}V.isPointLightShadow!==!0&&this.type===Ka&&y(V,E),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(N,k,C)};function y(A,v){let E=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ei(a.x,a.y,{format:Ir,type:Xi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,E,u,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,E,m,_,null)}function b(A,v,E,N){let k=null,C=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)k=C;else if(k=E.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=k.uuid,K=v.uuid,L=h[G];L===void 0&&(L={},h[G]=L);let H=L[K];H===void 0&&(H=k.clone(),L[K]=H,v.addEventListener("dispose",T)),k=H}if(k.visible=v.visible,k.wireframe=v.wireframe,N===Ka?k.side=v.shadowSide!==null?v.shadowSide:v.side:k.side=v.shadowSide!==null?v.shadowSide:d[v.side],k.alphaMap=v.alphaMap,k.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,k.map=v.map,k.clipShadows=v.clipShadows,k.clippingPlanes=v.clippingPlanes,k.clipIntersection=v.clipIntersection,k.displacementMap=v.displacementMap,k.displacementScale=v.displacementScale,k.displacementBias=v.displacementBias,k.wireframeLinewidth=v.wireframeLinewidth,k.linewidth=v.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let G=e.properties.get(k);G.light=E}return k}function S(A,v,E,N,k,C){if(A.visible===!1)return;if(A.layers.test(k)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===Ka)&&(!A.frustumCulled||A.intersectsFrustum(r))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let K=t.update(A),L=A.material;if(Array.isArray(L)){let H=K.groups;for(let J=0,V=H.length;J<V;J++){let pe=H[J],j=L[pe.materialIndex];if(j&&j.visible){let q=b(A,j,N,C);A.onBeforeShadow(e,A,v,E,K,q,pe),e.renderBufferDirect(E,null,K,q,A,pe),A.onAfterShadow(e,A,v,E,K,q,pe)}}}else if(L.visible){let H=b(A,L,N,C);A.onBeforeShadow(e,A,v,E,K,H,null),e.renderBufferDirect(E,null,K,H,A,null),A.onAfterShadow(e,A,v,E,K,H,null)}}let G=A.children;for(let K=0,L=G.length;K<L;K++)S(G[K],v,E,N,k,C)}function T(A){A.target.removeEventListener("dispose",T);for(let v in h){let E=h[v],N=A.target.uuid;N in E&&(E[N].dispose(),delete E[N])}}}function _M(e,t){function i(){let R=!1,X=new Mt,Q=null,se=new Mt(0,0,0,0);return{setMask:function(xe){Q!==xe&&!R&&(e.colorMask(xe,xe,xe,xe),Q=xe)},setLocked:function(xe){R=xe},setClear:function(xe,ge,Ie,te,We){We===!0&&(xe*=te,ge*=te,Ie*=te),X.set(xe,ge,Ie,te),se.equals(X)===!1&&(e.clearColor(xe,ge,Ie,te),se.copy(X))},reset:function(){R=!1,Q=null,se.set(-1,0,0,0)}}}function r(){let R=!1,X=!1,Q=null,se=null,xe=null;return{setReversed:function(ge){if(X!==ge){let Ie=t.get("EXT_clip_control");ge?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),X=ge;let te=xe;xe=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(ge){ge?he(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(ge){Q!==ge&&!R&&(e.depthMask(ge),Q=ge)},setFunc:function(ge){if(X&&(ge=Nf[ge]),se!==ge){switch(ge){case fo:e.depthFunc(e.NEVER);break;case mo:e.depthFunc(e.ALWAYS);break;case go:e.depthFunc(e.LESS);break;case Qa:e.depthFunc(e.LEQUAL);break;case vo:e.depthFunc(e.EQUAL);break;case _o:e.depthFunc(e.GEQUAL);break;case xo:e.depthFunc(e.GREATER);break;case Mo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}se=ge}},setLocked:function(ge){R=ge},setClear:function(ge){xe!==ge&&(xe=ge,X&&(ge=1-ge),e.clearDepth(ge))},reset:function(){R=!1,Q=null,se=null,xe=null,X=!1}}}function a(){let R=!1,X=null,Q=null,se=null,xe=null,ge=null,Ie=null,te=null,We=null;return{setTest:function(ke){R||(ke?he(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(ke){X!==ke&&!R&&(e.stencilMask(ke),X=ke)},setFunc:function(ke,at,Te){(Q!==ke||se!==at||xe!==Te)&&(e.stencilFunc(ke,at,Te),Q=ke,se=at,xe=Te)},setOp:function(ke,at,Te){(ge!==ke||Ie!==at||te!==Te)&&(e.stencilOp(ke,at,Te),ge=ke,Ie=at,te=Te)},setLocked:function(ke){R=ke},setClear:function(ke){We!==ke&&(e.clearStencil(ke),We=ke)},reset:function(){R=!1,X=null,Q=null,se=null,xe=null,ge=null,Ie=null,te=null,We=null}}}let s=new i,n=new r,o=new a,l={},h=new WeakMap,c={},d={},u={},m=new WeakMap,g=[],_=null,p=!1,f=null,y=null,b=null,S=null,T=null,A=null,v=null,E=new Ze(0,0,0),N=0,k=!1,C=null,G=null,K=null,L=null,H=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,pe=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=pe>=1):j.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=pe>=2);let q=null,ie={},Le=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),re=new Mt().fromArray(Le),Ae=new Mt().fromArray(Y);function De(R,X,Q,se){let xe=new Uint8Array(4),ge=e.createTexture();e.bindTexture(R,ge),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<Q;Ie++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(X,0,e.RGBA,1,1,se,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(X+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return ge}let Oe={};Oe[e.TEXTURE_2D]=De(e.TEXTURE_2D,e.TEXTURE_2D,1),Oe[e.TEXTURE_CUBE_MAP]=De(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[e.TEXTURE_2D_ARRAY]=De(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Oe[e.TEXTURE_3D]=De(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),o.setClear(0),he(e.DEPTH_TEST),n.setFunc(Qa),we(!1),Ne(Hh),he(e.CULL_FACE),le(na);function he(R){c[R]!==!0&&(e.enable(R),c[R]=!0)}function qe(R){c[R]!==!1&&(e.disable(R),c[R]=!1)}function st(R,X){return u[R]!==X?(e.bindFramebuffer(R,X),u[R]=X,R===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=X),R===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=X),!0):!1}function Ce(R,X){let Q=g,se=!1;if(R){Q=m.get(X),Q===void 0&&(Q=[],m.set(X,Q));let xe=R.textures;if(Q.length!==xe.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let ge=0,Ie=xe.length;ge<Ie;ge++)Q[ge]=e.COLOR_ATTACHMENT0+ge;Q.length=xe.length,se=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,se=!0);se&&e.drawBuffers(Q)}function pt(R){return _!==R?(e.useProgram(R),_=R,!0):!1}let ae={[oa]:e.FUNC_ADD,[$p]:e.FUNC_SUBTRACT,[Qp]:e.FUNC_REVERSE_SUBTRACT};ae[ef]=e.MIN,ae[tf]=e.MAX;let de={[rf]:e.ZERO,[af]:e.ONE,[sf]:e.SRC_COLOR,[qh]:e.SRC_ALPHA,[uf]:e.SRC_ALPHA_SATURATE,[hf]:e.DST_COLOR,[of]:e.DST_ALPHA,[nf]:e.ONE_MINUS_SRC_COLOR,[Yh]:e.ONE_MINUS_SRC_ALPHA,[cf]:e.ONE_MINUS_DST_COLOR,[lf]:e.ONE_MINUS_DST_ALPHA,[df]:e.CONSTANT_COLOR,[pf]:e.ONE_MINUS_CONSTANT_COLOR,[ff]:e.CONSTANT_ALPHA,[mf]:e.ONE_MINUS_CONSTANT_ALPHA};function le(R,X,Q,se,xe,ge,Ie,te,We,ke){if(R===na){p===!0&&(qe(e.BLEND),p=!1);return}if(p===!1&&(he(e.BLEND),p=!0),R!==Kp){if(R!==f||ke!==k){if((y!==oa||T!==oa)&&(e.blendEquation(e.FUNC_ADD),y=oa,T=oa),ke)switch(R){case $a:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wh:e.blendFunc(e.ONE,e.ONE);break;case Xh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case jh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",R);break}else switch(R){case $a:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Xh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",R);break}b=null,S=null,A=null,v=null,E.set(0,0,0),N=0,f=R,k=ke}return}xe=xe||X,ge=ge||Q,Ie=Ie||se,(X!==y||xe!==T)&&(e.blendEquationSeparate(ae[X],ae[xe]),y=X,T=xe),(Q!==b||se!==S||ge!==A||Ie!==v)&&(e.blendFuncSeparate(de[Q],de[se],de[ge],de[Ie]),b=Q,S=se,A=ge,v=Ie),(te.equals(E)===!1||We!==N)&&(e.blendColor(te.r,te.g,te.b,We),E.copy(te),N=We),f=R,k=!1}function be(R,X){R.side===Gi?qe(e.CULL_FACE):he(e.CULL_FACE);let Q=R.side===ti;X&&(Q=!Q),we(Q),R.blending===$a&&R.transparent===!1?le(na):le(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),n.setFunc(R.depthFunc),n.setTest(R.depthTest),n.setMask(R.depthWrite),s.setMask(R.colorWrite);let se=R.stencilWrite;o.setTest(se),se&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),et(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(R){C!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),C=R)}function Ne(R){R!==Yp?(he(e.CULL_FACE),R!==G&&(R===Hh?e.cullFace(e.BACK):R===Zp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),G=R}function Fe(R){R!==K&&(V&&e.lineWidth(R),K=R)}function et(R,X,Q){R?(he(e.POLYGON_OFFSET_FILL),(L!==X||H!==Q)&&(L=X,H=Q,n.getReversed()&&(X=-X,Q=-Q),e.polygonOffset(X,Q))):qe(e.POLYGON_OFFSET_FILL)}function it(R){R?he(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function lt(R){R===void 0&&(R=e.TEXTURE0+J-1),q!==R&&(e.activeTexture(R),q=R)}function D(R,X,Q){Q===void 0&&(q===null?Q=e.TEXTURE0+J-1:Q=q);let se=ie[Q];se===void 0&&(se={type:void 0,texture:void 0},ie[Q]=se),(se.type!==R||se.texture!==X)&&(q!==Q&&(e.activeTexture(Q),q=Q),e.bindTexture(R,X||Oe[R]),se.type=R,se.texture=X)}function Zt(){let R=ie[q];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ye(){try{e.compressedTexImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function Nt(){try{e.compressedTexImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function fe(){try{e.texSubImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function ut(){try{e.texSubImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function ze(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function Ge(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function kt(){try{e.texStorage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function w(){try{e.texStorage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function x(){try{e.texImage2D(...arguments)}catch(R){Ve("WebGLState:",R)}}function F(){try{e.texImage3D(...arguments)}catch(R){Ve("WebGLState:",R)}}function ee(R){return d[R]!==void 0?d[R]:e.getParameter(R)}function Z(R,X){d[R]!==X&&(e.pixelStorei(R,X),d[R]=X)}function _e(R){re.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),re.copy(R))}function me(R){Ae.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),Ae.copy(R))}function I(R,X){let Q=h.get(X);Q===void 0&&(Q=new WeakMap,h.set(X,Q));let se=Q.get(R);se===void 0&&(se=e.getUniformBlockIndex(X,R.name),e.uniformBlockBinding(X,se,se),Q.set(R,se))}function $(R,X,Q){let se=h.get(X).get(R);l[se]!==Q&&(e.bindBufferBase(e.UNIFORM_BUFFER,se,Q),l[se]=Q)}function ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},q=null,ie={},u={},l={},m=new WeakMap,g=[],_=null,p=!1,f=null,y=null,b=null,S=null,T=null,A=null,v=null,E=new Ze(0,0,0),N=0,k=!1,C=null,G=null,K=null,L=null,H=null,re.set(0,0,e.canvas.width,e.canvas.height),Ae.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),o.reset()}return{buffers:{color:s,depth:n,stencil:o},enable:he,disable:qe,bindFramebuffer:st,drawBuffers:Ce,useProgram:pt,setBlending:le,setMaterial:be,setFlipSided:we,setCullFace:Ne,setLineWidth:Fe,setPolygonOffset:et,setScissorTest:it,activeTexture:lt,bindTexture:D,unbindTexture:Zt,compressedTexImage2D:Ye,compressedTexImage3D:Nt,texImage2D:x,texImage3D:F,pixelStorei:Z,getParameter:ee,updateUBOMapping:I,uniformBlockBinding:$,texStorage2D:kt,texStorage3D:w,texSubImage2D:fe,texSubImage3D:ut,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ge,scissor:_e,viewport:me,reset:ye}}function xM(e,t,i,r,a,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,c=new WeakMap,d=new Set,u,m=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,x){return p?new OffscreenCanvas(w,x):as("canvas")}function y(w,x,F){let ee=1,Z=kt(w);if((Z.width>F||Z.height>F)&&(ee=F/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let _e=Math.floor(ee*Z.width),me=Math.floor(ee*Z.height);u===void 0&&(u=f(_e,me));let I=x?f(_e,me):u;return I.width=_e,I.height=me,I.getContext("2d").drawImage(w,0,0,_e,me),Be("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+_e+"x"+me+")."),I}else return"data"in w&&Be("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function b(w){return w.generateMipmaps}function S(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,x,F,ee,Z,_e=!1){if(w!==null){if(e[w]!==void 0)return e[w];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let me;ee&&(me=t.get("EXT_texture_norm16"),me||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=x;if(x===e.RED&&(F===e.FLOAT&&(I=e.R32F),F===e.HALF_FLOAT&&(I=e.R16F),F===e.UNSIGNED_BYTE&&(I=e.R8),F===e.UNSIGNED_SHORT&&me&&(I=me.R16_EXT),F===e.SHORT&&me&&(I=me.R16_SNORM_EXT)),x===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(I=e.R8UI),F===e.UNSIGNED_SHORT&&(I=e.R16UI),F===e.UNSIGNED_INT&&(I=e.R32UI),F===e.BYTE&&(I=e.R8I),F===e.SHORT&&(I=e.R16I),F===e.INT&&(I=e.R32I)),x===e.RG&&(F===e.FLOAT&&(I=e.RG32F),F===e.HALF_FLOAT&&(I=e.RG16F),F===e.UNSIGNED_BYTE&&(I=e.RG8),F===e.UNSIGNED_SHORT&&me&&(I=me.RG16_EXT),F===e.SHORT&&me&&(I=me.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(I=e.RG8UI),F===e.UNSIGNED_SHORT&&(I=e.RG16UI),F===e.UNSIGNED_INT&&(I=e.RG32UI),F===e.BYTE&&(I=e.RG8I),F===e.SHORT&&(I=e.RG16I),F===e.INT&&(I=e.RG32I)),x===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(I=e.RGB8UI),F===e.UNSIGNED_SHORT&&(I=e.RGB16UI),F===e.UNSIGNED_INT&&(I=e.RGB32UI),F===e.BYTE&&(I=e.RGB8I),F===e.SHORT&&(I=e.RGB16I),F===e.INT&&(I=e.RGB32I)),x===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(I=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(I=e.RGBA16UI),F===e.UNSIGNED_INT&&(I=e.RGBA32UI),F===e.BYTE&&(I=e.RGBA8I),F===e.SHORT&&(I=e.RGBA16I),F===e.INT&&(I=e.RGBA32I)),x===e.RGB&&(F===e.UNSIGNED_SHORT&&me&&(I=me.RGB16_EXT),F===e.SHORT&&me&&(I=me.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(I=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(I=e.R11F_G11F_B10F)),x===e.RGBA){let $=_e?tn:rt.getTransfer(Z);F===e.FLOAT&&(I=e.RGBA32F),F===e.HALF_FLOAT&&(I=e.RGBA16F),F===e.UNSIGNED_BYTE&&(I=$===ct?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&me&&(I=me.RGBA16_EXT),F===e.SHORT&&me&&(I=me.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(I=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(I=e.RGB5_A1)}return(I===e.R16F||I===e.R32F||I===e.RG16F||I===e.RG32F||I===e.RGBA16F||I===e.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function v(w,x){let F;return w?x===null||x===Wi||x===ha?F=e.DEPTH24_STENCIL8:x===Ci?F=e.DEPTH32F_STENCIL8:x===is&&(F=e.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Wi||x===ha?F=e.DEPTH_COMPONENT24:x===Ci?F=e.DEPTH_COMPONENT32F:x===is&&(F=e.DEPTH_COMPONENT16),F}function E(w,x){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==Wt&&w.minFilter!==hi?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function N(w){let x=new WeakRef(w);r.get(w).__ref=x,g.add(x),_.register(w,x,x)}function k(w){let x=r.get(w).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function C(w){K(w.target)}function G(w){L(w.target)}function K(w){w.removeEventListener("dispose",C),k(w),J(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&d.delete(w)}function L(w){w.removeEventListener("dispose",G),k(w),pe(w)}function H(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?L(x):K(x))}g.clear(),d.clear()}function J(w){let x=r.get(w);if(x.__webglInit===void 0)return;let F=w.source,ee=m.get(F);if(ee){let Z=ee[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&V(w),Object.keys(ee).length===0&&m.delete(F)}r.remove(w)}function V(w){let x=r.get(w);e.deleteTexture(x.__webglTexture);let F=w.source,ee=m.get(F);delete ee[x.__cacheKey],n.memory.textures--}function pe(w){let x=r.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&K(F),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let _e=0;_e<x.__webglFramebuffer[Z].length;_e++)e.deleteFramebuffer(x.__webglFramebuffer[Z][_e]);else e.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)e.deleteFramebuffer(x.__webglFramebuffer[Z]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ee=w.textures;for(let Z=0,_e=ee.length;Z<_e;Z++){let me=r.get(ee[Z]);me.__webglTexture&&(e.deleteTexture(me.__webglTexture),n.memory.textures--),r.remove(ee[Z])}r.remove(w)}let j=0;function q(){j=0}function ie(){return j}function Le(w){j=w}function Y(){let w=j;return w>=a.maxTextures&&Be("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,w}function re(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Ae(w,x){let F=r.get(w);if(w.isVideoTexture&&ze(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let ee=w.image;if(ee===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{be(F,w,x);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+x)}function De(w,x){let F=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){be(F,w,x);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+x)}function Oe(w,x){let F=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){be(F,w,x);return}i.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+x)}function he(w,x){let F=r.get(w);if(w.version>0&&F.__version!==w.version){we(F,w,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+x)}let qe={[ts]:e.REPEAT,[yi]:e.CLAMP_TO_EDGE,[ar]:e.MIRRORED_REPEAT},st={[Wt]:e.NEAREST,[_f]:e.NEAREST_MIPMAP_NEAREST,[Xs]:e.NEAREST_MIPMAP_LINEAR,[hi]:e.LINEAR,[bo]:e.LINEAR_MIPMAP_NEAREST,[Sr]:e.LINEAR_MIPMAP_LINEAR},Ce={[yf]:e.NEVER,[mc]:e.ALWAYS,[Ef]:e.LESS,[pc]:e.LEQUAL,[bf]:e.EQUAL,[fc]:e.GEQUAL,[wf]:e.GREATER,[Tf]:e.NOTEQUAL};function pt(w,x){if(x.type===Ci&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===hi||x.magFilter===bo||x.magFilter===Xs||x.magFilter===Sr||x.minFilter===hi||x.minFilter===bo||x.minFilter===Xs||x.minFilter===Sr)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,qe[x.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,qe[x.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,qe[x.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,st[x.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,st[x.minFilter]),x.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Wt||x.minFilter!==Xs&&x.minFilter!==Sr||x.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function ae(w,x){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",C),N(x));let ee=x.source,Z=m.get(ee);Z===void 0&&(Z={},m.set(ee,Z));let _e=re(x);if(_e!==w.__cacheKey){Z[_e]===void 0&&(Z[_e]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,F=!0),Z[_e].usedTimes++;let me=Z[w.__cacheKey];me!==void 0&&(Z[w.__cacheKey].usedTimes--,me.usedTimes===0&&V(x)),w.__cacheKey=_e,w.__webglTexture=Z[_e].texture}return F}function de(w,x,F){return Math.floor(Math.floor(w/F)/x)}function le(w,x,F,ee){let Z=w.updateRanges;if(Z.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,F,ee,x.data);else{Z.sort((ye,R)=>ye.start-R.start);let _e=0;for(let ye=1;ye<Z.length;ye++){let R=Z[_e],X=Z[ye],Q=R.start+R.count,se=de(X.start,x.width,4),xe=de(R.start,x.width,4);X.start<=Q+1&&se===xe&&de(X.start+X.count-1,x.width,4)===se?R.count=Math.max(R.count,X.start+X.count-R.start):(++_e,Z[_e]=X)}Z.length=_e+1;let me=i.getParameter(e.UNPACK_ROW_LENGTH),I=i.getParameter(e.UNPACK_SKIP_PIXELS),$=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let ye=0,R=Z.length;ye<R;ye++){let X=Z[ye],Q=Math.floor(X.start/4),se=Math.ceil(X.count/4),xe=Q%x.width,ge=Math.floor(Q/x.width),Ie=se;i.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),i.pixelStorei(e.UNPACK_SKIP_ROWS,ge),i.texSubImage2D(e.TEXTURE_2D,0,xe,ge,Ie,1,F,ee,x.data)}w.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,me),i.pixelStorei(e.UNPACK_SKIP_PIXELS,I),i.pixelStorei(e.UNPACK_SKIP_ROWS,$)}}function be(w,x,F){let ee=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ee=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ee=e.TEXTURE_3D);let Z=ae(w,x),_e=x.source;i.bindTexture(ee,w.__webglTexture,e.TEXTURE0+F);let me=r.get(_e);if(_e.version!==me.__version||Z===!0){if(i.activeTexture(e.TEXTURE0+F),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){let te=rt.getPrimaries(rt.workingColorSpace),We=x.colorSpace===sr?null:rt.getPrimaries(x.colorSpace),ke=x.colorSpace===sr||te===We?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let I=y(x.image,!1,a.maxTextureSize);I=Ge(x,I);let $=s.convert(x.format,x.colorSpace),ye=s.convert(x.type),R=A(x.internalFormat,$,ye,x.normalized,x.colorSpace,x.isVideoTexture);pt(ee,x);let X,Q=x.mipmaps,se=x.isVideoTexture!==!0,xe=me.__version===void 0||Z===!0,ge=_e.dataReady,Ie=E(x,I);if(x.isDepthTexture)R=v(x.format===Er,x.type),xe&&(se?i.texStorage2D(e.TEXTURE_2D,1,R,I.width,I.height):i.texImage2D(e.TEXTURE_2D,0,R,I.width,I.height,0,$,ye,null));else if(x.isDataTexture)if(Q.length>0){se&&xe&&i.texStorage2D(e.TEXTURE_2D,Ie,R,Q[0].width,Q[0].height);for(let te=0,We=Q.length;te<We;te++)X=Q[te],se?ge&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,X.width,X.height,$,ye,X.data):i.texImage2D(e.TEXTURE_2D,te,R,X.width,X.height,0,$,ye,X.data);x.generateMipmaps=!1}else se?(xe&&i.texStorage2D(e.TEXTURE_2D,Ie,R,I.width,I.height),ge&&le(x,I,$,ye)):i.texImage2D(e.TEXTURE_2D,0,R,I.width,I.height,0,$,ye,I.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){se&&xe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,R,Q[0].width,Q[0].height,I.depth);for(let te=0,We=Q.length;te<We;te++)if(X=Q[te],x.format!==ji)if($!==null)if(se){if(ge)if(x.layerUpdates.size>0){let ke=Gu(X.width,X.height,x.format,x.type);for(let at of x.layerUpdates){let Te=X.data.subarray(at*ke/X.data.BYTES_PER_ELEMENT,(at+1)*ke/X.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,at,X.width,X.height,1,$,Te)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,I.depth,$,X.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,R,X.width,X.height,I.depth,0,X.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ge&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,I.depth,$,ye,X.data):i.texImage3D(e.TEXTURE_2D_ARRAY,te,R,X.width,X.height,I.depth,0,$,ye,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{se&&xe&&i.texStorage2D(e.TEXTURE_2D,Ie,R,Q[0].width,Q[0].height);for(let te=0,We=Q.length;te<We;te++)X=Q[te],x.format!==ji?$!==null?se?ge&&i.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,X.width,X.height,$,X.data):i.compressedTexImage2D(e.TEXTURE_2D,te,R,X.width,X.height,0,X.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ge&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,X.width,X.height,$,ye,X.data):i.texImage2D(e.TEXTURE_2D,te,R,X.width,X.height,0,$,ye,X.data)}else if(x.isDataArrayTexture)if(se){if(xe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,R,I.width,I.height,I.depth),ge)if(x.layerUpdates.size>0){let te=Gu(I.width,I.height,x.format,x.type);for(let We of x.layerUpdates){let ke=I.data.subarray(We*te/I.data.BYTES_PER_ELEMENT,(We+1)*te/I.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,We,I.width,I.height,1,$,ye,ke)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,$,ye,I.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,R,I.width,I.height,I.depth,0,$,ye,I.data);else if(x.isData3DTexture)se?(xe&&i.texStorage3D(e.TEXTURE_3D,Ie,R,I.width,I.height,I.depth),ge&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,$,ye,I.data)):i.texImage3D(e.TEXTURE_3D,0,R,I.width,I.height,I.depth,0,$,ye,I.data);else if(x.isFramebufferTexture){if(xe)if(se)i.texStorage2D(e.TEXTURE_2D,Ie,R,I.width,I.height);else{let te=I.width,We=I.height;for(let ke=0;ke<Ie;ke++)i.texImage2D(e.TEXTURE_2D,ke,R,te,We,0,$,ye,null),te>>=1,We>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let te=e.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),I.parentNode!==te){te.appendChild(I),d.add(x),te.onpaint=We=>{let ke=We.changedElements;for(let at of d)ke.includes(at.image)&&(at.needsUpdate=!0)},te.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,I);else{let We=e.RGBA,ke=e.RGBA,at=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,We,ke,at,I)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Q.length>0){if(se&&xe){let te=kt(Q[0]);i.texStorage2D(e.TEXTURE_2D,Ie,R,te.width,te.height)}for(let te=0,We=Q.length;te<We;te++)X=Q[te],se?ge&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,$,ye,X):i.texImage2D(e.TEXTURE_2D,te,R,$,ye,X);x.generateMipmaps=!1}else if(se){if(xe){let te=kt(I);i.texStorage2D(e.TEXTURE_2D,Ie,R,te.width,te.height)}ge&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,$,ye,I)}else i.texImage2D(e.TEXTURE_2D,0,R,$,ye,I);b(x)&&x.mipmapsAutoUpdate===!0&&S(ee),me.__version=_e.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function we(w,x,F){if(x.image.length!==6)return;let ee=ae(w,x),Z=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+F);let _e=r.get(Z);if(Z.version!==_e.__version||ee===!0){i.activeTexture(e.TEXTURE0+F);let me=rt.getPrimaries(rt.workingColorSpace),I=x.colorSpace===sr?null:rt.getPrimaries(x.colorSpace),$=x.colorSpace===sr||me===I?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,X=[];for(let Te=0;Te<6;Te++)!ye&&!R?X[Te]=y(x.image[Te],!0,a.maxCubemapSize):X[Te]=R?x.image[Te].image:x.image[Te],X[Te]=Ge(x,X[Te]);let Q=X[0],se=s.convert(x.format,x.colorSpace),xe=s.convert(x.type),ge=A(x.internalFormat,se,xe,x.normalized,x.colorSpace),Ie=x.isVideoTexture!==!0,te=_e.__version===void 0||ee===!0,We=Z.dataReady,ke=E(x,Q);pt(e.TEXTURE_CUBE_MAP,x);let at;if(x.isDepthTexture){if(ge=v(x.format===Er,x.type),te)if(Ie)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ge,Q.width,Q.height);else for(let Te=0;Te<6;Te++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ge,Q.width,Q.height,0,se,xe,null)}else if(ye){Ie&&te&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ke,ge,Q.width,Q.height);for(let Te=0;Te<6;Te++){at=X[Te].mipmaps;for(let Et=0;Et<at.length;Et++){let bt=at[Et];x.format!==ji?se!==null?Ie?We&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et,0,0,bt.width,bt.height,se,bt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et,ge,bt.width,bt.height,0,bt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et,0,0,bt.width,bt.height,se,xe,bt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et,ge,bt.width,bt.height,0,se,xe,bt.data)}}}else{if(at=x.mipmaps,Ie&&te){at.length>0&&ke++;let Te=kt(X[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ke,ge,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(R){Ie?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,X[Te].width,X[Te].height,se,xe,X[Te].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ge,X[Te].width,X[Te].height,0,se,xe,X[Te].data);for(let Et=0;Et<at.length;Et++){let bt=at[Et].image[Te].image;Ie?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et+1,0,0,bt.width,bt.height,se,xe,bt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et+1,ge,bt.width,bt.height,0,se,xe,bt.data)}}else{Ie?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se,xe,X[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ge,se,xe,X[Te]);for(let Et=0;Et<at.length;Et++){let bt=at[Et];Ie?We&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et+1,0,0,se,xe,bt.image[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Et+1,ge,se,xe,bt.image[Te])}}}b(x)&&x.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),_e.__version=Z.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ne(w,x,F,ee,Z,_e){let me=s.convert(F.format,F.colorSpace),I=s.convert(F.type),$=A(F.internalFormat,me,I,F.normalized,F.colorSpace),ye=r.get(x),R=r.get(F);if(R.__renderTarget=x,!ye.__hasExternalTextures){let X=Math.max(1,x.width>>_e),Q=Math.max(1,x.height>>_e);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?i.texImage3D(Z,_e,$,X,Q,x.depth,0,me,I,null):i.texImage2D(Z,_e,$,X,Q,0,me,I,null)}i.bindFramebuffer(e.FRAMEBUFFER,w),ut(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Z,R.__webglTexture,0,fe(x)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ee,Z,R.__webglTexture,_e),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(w,x,F){if(e.bindRenderbuffer(e.RENDERBUFFER,w),x.depthBuffer){let ee=x.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,_e=v(x.stencilBuffer,Z),me=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(x),_e,x.width,x.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(x),_e,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,_e,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,me,e.RENDERBUFFER,w)}else{let ee=x.textures;for(let Z=0;Z<ee.length;Z++){let _e=ee[Z],me=s.convert(_e.format,_e.colorSpace),I=s.convert(_e.type),$=A(_e.internalFormat,me,I,_e.normalized,_e.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(x),$,x.width,x.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(x),$,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,$,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(w,x,F){let ee=x.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=r.get(x.depthTexture);Z.__renderTarget=x;let _e=ee?x.depthTexture.image[0]:x.depthTexture.image;(!Z.__webglTexture||_e.width!==x.width||_e.height!==x.height)&&(_e.width=x.width,_e.height=x.height,x.depthTexture.needsUpdate=!0),ee?he(x.depthTexture,0):Ae(x.depthTexture,0);let me=Z.__webglTexture,I=fe(x),$=ee?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,ye=x.depthTexture.format===Er?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===yr)ut(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,$,me,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,ye,$,me,0);else if(x.depthTexture.format===Er)ut(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,$,me,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,ye,$,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(w){let x=r.get(w),F=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ee=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ee){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=ee}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let ee=0;ee<6;ee++)et(x.__webglFramebuffer[ee],w,ee);else w.texture.mipmaps.length>0?et(x.__webglFramebuffer[0],w,0):et(x.__webglFramebuffer,w,0);else if(F){x.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ee]),x.__webglDepthbuffer[ee]===void 0)x.__webglDepthbuffer[ee]=e.createRenderbuffer(),Fe(x.__webglDepthbuffer[ee],w,!1);else{let Z=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=x.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,_e),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,_e)}}else if(w.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Fe(x.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,Z)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function lt(w,x,F){let ee=r.get(w);x!==void 0&&Ne(ee.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&it(w)}function D(w){let x=w.texture,F=r.get(w),ee=r.get(x);w.addEventListener("dispose",G),N(w);let Z=w.textures,_e=w.isWebGLCubeRenderTarget===!0,me=Z.length>1;if(me||(ee.__webglTexture===void 0&&(ee.__webglTexture=e.createTexture()),ee.__version=x.version,n.memory.textures++),_e){F.__webglFramebuffer=[];for(let I=0;I<6;I++)if(x.mipmaps.length>0){F.__webglFramebuffer[I]=[];for(let $=0;$<x.mipmaps.length;$++)F.__webglFramebuffer[I][$]=e.createFramebuffer()}else F.__webglFramebuffer[I]=e.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let I=0;I<x.mipmaps.length;I++)F.__webglFramebuffer[I]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(me)for(let I=0,$=Z.length;I<$;I++){let ye=r.get(Z[I]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),n.memory.textures++)}if(w.samples>0&&ut(w)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let I=0;I<Z.length;I++){let $=Z[I];F.__webglColorRenderbuffer[I]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[I]);let ye=s.convert($.format,$.colorSpace),R=s.convert($.type),X=A($.internalFormat,ye,R,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),Q=fe(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,X,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+I,e.RENDERBUFFER,F.__webglColorRenderbuffer[I])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),Fe(F.__webglDepthRenderbuffer,w,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_e){i.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),pt(e.TEXTURE_CUBE_MAP,x);for(let I=0;I<6;I++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)Ne(F.__webglFramebuffer[I][$],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,$);else Ne(F.__webglFramebuffer[I],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);b(x)?S(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}else if(me){for(let I=0,$=Z.length;I<$;I++){let ye=Z[I],R=r.get(ye),X=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(X=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(X,R.__webglTexture),pt(X,ye),Ne(F.__webglFramebuffer,w,ye,e.COLOR_ATTACHMENT0+I,X,0),b(ye)&&S(X)}i.unbindTexture()}else{let I=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(I,ee.__webglTexture),pt(I,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)Ne(F.__webglFramebuffer[$],w,x,e.COLOR_ATTACHMENT0,I,$);else Ne(F.__webglFramebuffer,w,x,e.COLOR_ATTACHMENT0,I,0);b(x)?S(I):x.mipmaps.length>0&&e.texParameteri(I,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}w.depthBuffer&&it(w)}function Zt(w){let x=w.textures;for(let F=0,ee=x.length;F<ee;F++){let Z=x[F];if(b(Z)&&Z.mipmapsAutoUpdate===!0){let _e=T(w),me=r.get(Z).__webglTexture;i.bindTexture(_e,me),S(_e),i.unbindTexture()}}}let Ye=[];function Nt(w){if(w.samples>0){if(ut(w)===!1){let x=w.textures,F=w.width,ee=w.height,Z=e.COLOR_BUFFER_BIT,_e=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=r.get(w),I=x.length>1;if(I)for(let $=0;$<x.length;$++)i.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let $=0;$<x.length;$++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),I){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,me.__webglColorRenderbuffer[$]);let ye=r.get(x[$]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ye,0)}e.blitFramebuffer(0,0,F,ee,0,0,F,ee,Z,e.NEAREST),l===!0&&(Ye.length=0,Ye.push(e.COLOR_ATTACHMENT0+$),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ye.push(_e),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ye))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),I)for(let $=0;$<x.length;$++){i.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,me.__webglColorRenderbuffer[$]);let ye=r.get(x[$]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,ye,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function fe(w){return Math.min(a.maxSamples,w.samples)}function ut(w){let x=r.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ze(w){let x=n.render.frame;c.get(w)!==x&&(c.set(w,x),w.update())}function Ge(w,x){let F=w.colorSpace,ee=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==en&&F!==sr&&(rt.getTransfer(F)===ct?(ee!==ji||Z!==mi)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",F)),x}function kt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=q,this.getTextureUnits=ie,this.setTextureUnits=Le,this.setTexture2D=Ae,this.setTexture2DArray=De,this.setTexture3D=Oe,this.setTextureCube=he,this.rebindTextures=lt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=ut,this.dispose=H}function MM(e,t){function i(r,a=sr){let s,n=rt.getTransfer(a);if(r===mi)return e.UNSIGNED_BYTE;if(r===To)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Ao)return e.UNSIGNED_SHORT_5_5_5_1;if(r===sc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===nc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===rc)return e.BYTE;if(r===ac)return e.SHORT;if(r===is)return e.UNSIGNED_SHORT;if(r===wo)return e.INT;if(r===Wi)return e.UNSIGNED_INT;if(r===Ci)return e.FLOAT;if(r===Xi)return e.HALF_FLOAT;if(r===oc)return e.ALPHA;if(r===lc)return e.RGB;if(r===ji)return e.RGBA;if(r===yr)return e.DEPTH_COMPONENT;if(r===Er)return e.DEPTH_STENCIL;if(r===Ro)return e.RED;if(r===Co)return e.RED_INTEGER;if(r===Ir)return e.RG;if(r===Lo)return e.RG_INTEGER;if(r===Po)return e.RGBA_INTEGER;if(r===js||r===qs||r===Ys||r===Zs)if(n===ct)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ys)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===No||r===Do||r===Io||r===Uo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===No)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Do)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Io)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Oo||r===Fo||r===Bo||r===zo||r===ko||r===Js||r===Vo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Oo||r===Fo)return n===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Bo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===zo)return s.COMPRESSED_R11_EAC;if(r===ko)return s.COMPRESSED_SIGNED_R11_EAC;if(r===Js)return s.COMPRESSED_RG11_EAC;if(r===Vo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Go||r===Ho||r===Wo||r===Xo||r===jo||r===qo||r===Yo||r===Zo||r===Jo||r===Ko||r===$o||r===Qo||r===el||r===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===Go)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ho)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===jo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Jo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ko)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$o)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Qo)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===el)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===tl)return n===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===il||r===rl||r===al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===il)return n===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===sl||r===nl||r===Ks||r===ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===sl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ks)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ha?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`,EM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dr({vertexShader:SM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bM=class extends Ur{constructor(e,t){super();let i=this,r=null,a=1,s=null,n="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,g=typeof XRWebGLBinding<"u",_=new EM,p={},f=t.getContextAttributes(),y=null,b=null,S=[],T=[],A=new ue,v=null,E=null,N=new wi;N.viewport=new Mt;let k=new wi;k.viewport=new Mt;let C=[N,k],G=new Ag,K=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=S[Y];return re===void 0&&(re=new xl,S[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=S[Y];return re===void 0&&(re=new xl,S[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=S[Y];return re===void 0&&(re=new xl,S[Y]=re),re.getHandSpace()};function H(Y){let re=T.indexOf(Y.inputSource);if(re===-1)return;let Ae=S[re];Ae!==void 0&&(Ae.update(Y.inputSource,Y.frame,l||s),Ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function J(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let re=T[Y];re!==null&&(T[Y]=null,S[Y].disconnect(re))}K=null,L=null,_.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(y),u=null,d=null,c=null,r=null,b=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){n=Y,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",J),r.addEventListener("inputsourceschange",V),f.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ae=null,De=null;f.depth&&(De=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=f.stencil?Er:yr,Ae=f.stencil?ha:Wi);let Oe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ei(d.textureWidth,d.textureHeight,{format:ji,type:mi,depthTexture:new Aa(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Ei(u.framebufferWidth,u.framebufferHeight,{format:ji,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await r.requestReferenceSpace(n),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(Y){for(let re=0;re<Y.removed.length;re++){let Ae=Y.removed[re],De=T.indexOf(Ae);De>=0&&(T[De]=null,S[De].disconnect(Ae))}for(let re=0;re<Y.added.length;re++){let Ae=Y.added[re],De=T.indexOf(Ae);if(De===-1){for(let he=0;he<S.length;he++)if(he>=T.length){T.push(Ae),De=he;break}else if(T[he]===null){T[he]=Ae,De=he;break}if(De===-1)break}let Oe=S[De];Oe&&Oe.connect(Ae)}}function pe(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let re=Y.near,Ae=Y.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(Ae=_.depthFar)),G.near=k.near=N.near=re,G.far=k.far=N.far=Ae,(K!==G.near||L!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),K=G.near,L=G.far),G.layers.mask=Y.layers.mask|6,N.layers.mask=G.layers.mask&-5,k.layers.mask=G.layers.mask&-3;let De=Y.parent,Oe=G.cameras;pe(G,De);for(let he=0;he<Oe.length;he++)pe(Oe[he],De);G.projectionMatrix.copy(N.projectionMatrix),G.projectionMatrixInverse.copy(N.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,G,De)};function j(Y,re,Ae){Ae===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(Ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ss*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(G)},this.getCameraTexture=function(Y){return p[Y]};let q=null;function ie(Y,re){if(h=re.getViewerPose(l||s),m=re,h!==null){let Ae=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let De=!1;Ae.length!==G.cameras.length&&(G.cameras.length=0,De=!0);for(let he=0;he<Ae.length;he++){let qe=Ae[he],st=null;if(u!==null)st=u.getViewport(qe);else{let pt=c.getViewSubImage(d,qe);st=pt.viewport,he===0&&(e.setRenderTargetTextures(b,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(b))}let Ce=C[he];Ce===void 0&&(Ce=new wi,Ce.layers.enable(he),Ce.viewport=new Mt,C[he]=Ce),Ce.matrix.fromArray(qe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(qe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(st.x,st.y,st.width,st.height),he===0&&(G.matrix.copy(Ce.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),De===!0&&G.cameras.push(Ce)}let Oe=r.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){c=i.getBinding();let he=c.getDepthInformation(Ae[0]);he&&he.isValid&&he.texture&&_.init(he,r.renderState)}if(Oe&&Oe.includes("camera-access")&&g){e.state.unbindTexture(),c=i.getBinding();for(let he=0;he<Ae.length;he++){let qe=Ae[he].camera;if(qe){let st=p[qe];st||(st=new lu,p[qe]=st);let Ce=c.getCameraImage(qe);st.sourceTexture=Ce}}}}for(let Ae=0;Ae<S.length;Ae++){let De=T[Ae],Oe=S[Ae];De!==null&&Oe!==void 0&&Oe.update(De,re,l||s)}q&&q(Y,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}let Le=new Hu;Le.setAnimationLoop(ie),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},wM=new dt,Md=new Xe;Md.set(-1,0,0,0,1,0,0,0,1);function TM(e,t){function i(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function r(p,f){f.color.getRGB(p.fogColor.value,Tu(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function a(p,f,y,b,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(p,f):f.isMeshLambertMaterial?(s(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(p,f),d(p,f)):f.isMeshPhongMaterial?(s(p,f),c(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,S)):f.isMeshMatcapMaterial?(s(p,f),g(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),_(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(n(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,b):f.isSpriteMaterial?h(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,i(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,i(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===ti&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,i(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===ti&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,i(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,i(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),b=y.envMap,S=y.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Md),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,p.aoMapTransform))}function n(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,i(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=b*.5,f.map&&(p.map.value=f.map,i(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,i(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,i(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ti&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function AM(e,t,i,r){let a={},s={};function n(y,b){let S=b.program;r.uniformBlockBinding(y,S,a[y.id])}function o(y,b){let S=a[y.id];S===void 0&&(g(y),S=l(y),a[y.id]=S,y.addEventListener("dispose",p));let T=b.program;r.updateUBOMapping(y,T);let A=t.render.frame;s[y.id]!==A&&(h(y),s[y.id]=A)}function l(y){let b=e.createBuffer(),S=y.__size,T=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,S,T),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function h(y){let b=a[y.id],S=y.uniforms,T=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let A=0,v=S.length;A<v;A++){let E=S[A];if(Array.isArray(E))for(let N=0,k=E.length;N<k;N++)c(E[N],A,N,T);else c(E,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(y,b,S,T){if(u(y,b,S,T)===!0){let A=y.__offset,v=y.value;if(Array.isArray(v)){let E=0;for(let N=0;N<v.length;N++){let k=v[N],C=_(k,!0);d(k,y.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,y.__data)}}function d(y,b,S){typeof y=="number"||typeof y=="boolean"?b[S]=y:y.isMatrix3?(b[S]=y.elements[0],b[S+1]=y.elements[1],b[S+2]=y.elements[2],b[S+3]=0,b[S+4]=y.elements[3],b[S+5]=y.elements[4],b[S+6]=y.elements[5],b[S+7]=0,b[S+8]=y.elements[6],b[S+9]=y.elements[7],b[S+10]=y.elements[8],b[S+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-S),S):y.toArray(b,S)}function u(y,b,S,T){let A=y.value,v=b+"_"+S;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);let E=T[v],N=!1;for(let k=0;k<A.length;k++)m(A[k],E,k)===!0&&(N=!0);return N}return m(A,T,v)}function m(y,b,S){if(b[S]===void 0)return typeof y=="number"||typeof y=="boolean"?b[S]=y:ArrayBuffer.isView(y)?b[S]=y.slice():b[S]=y.clone(),!0;{let T=b[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let b=y.uniforms,S=0,T=16;for(let v=0,E=b.length;v<E;v++){let N=Array.isArray(b[v])?b[v]:[b[v]];for(let k=0,C=N.length;k<C;k++){let G=N[k],K=Array.isArray(G.value)?G.value:[G.value],L=Array.isArray(b[v])||Array.isArray(G.value),H=S;for(let V=0,pe=K.length;V<pe;V++){let j=K[V],q=_(j,L),ie=S%T,Le=ie%q.boundary,Y=ie+Le;S+=Le,Y!==0&&T-Y<q.storage&&(S+=T-Y),V===0&&(H=S),S+=q.storage}let J=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new J((S-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}let A=S%T;return A>0&&(S+=T-A),y.__size=S,y.__cache={},this}function _(y,b){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let b=y.target;b.removeEventListener("dispose",p),e.deleteBuffer(a[b.id]),delete a[b.id],delete s[b.id]}function f(){for(let y in a)e.deleteBuffer(a[y]);a={},s={}}return{bind:n,update:o,dispose:f}}var RM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function CM(){return Qi===null&&(Qi=new Jc(RM,16,16,Ir,Xi),Qi.name="DFG_LUT",Qi.minFilter=hi,Qi.magFilter=hi,Qi.wrapS=yi,Qi.wrapT=yi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var LM=class{constructor(e={}){let{canvas:t=Lf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=mi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let g=u,_=new Set([Po,Lo,Co]),p=new Set([mi,Wi,is,ha,To,Ao]),f=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,T=null,A=[],v=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,k=!1,C=null,G=null,K=null,L=null;this._outputColorSpace=ii;let H=0,J=0,V=null,pe=-1,j=null,q=new Mt,ie=new Mt,Le=null,Y=new Ze(0),re=0,Ae=t.width,De=t.height,Oe=1,he=null,qe=null,st=new Mt(0,0,Ae,De),Ce=new Mt(0,0,Ae,De),pt=!1,ae=new ps,de=new vm,le=!1,be=!1,we=new dt,Ne=new U,Fe=new Mt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function lt(){return V===null?Oe:1}let D=i;function Zt(M,P){return t.getContext(M,P)}let Ye,Nt,fe,ut,ze,Ge,kt,w,x,F,ee,Z,_e,me,I,$,ye,R,X,Q,se,xe,ge;try{let M={alpha:!0,depth:r,stencil:a,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",at,!1),D===null){let P="webgl2";if(D=Zt(P,M),D===null)throw Zt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(M){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",at,!1),Ve("WebGLRenderer: "+M.message),M}function Ie(){Ye=new D_(D),Ye.init(),se=new MM(D,Ye),Nt=new y_(D,Ye,e,se),fe=new _M(D,Ye),Nt.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),G=D.createFramebuffer(),K=D.createFramebuffer(),L=D.createFramebuffer(),ut=new O_(D),ze=new aM,Ge=new xM(D,Ye,fe,ze,Nt,se,ut),kt=new N_(N),w=new Bg(D),xe=new M_(D,w),x=new I_(D,w,ut,xe),F=new B_(D,x,w,xe,ut),R=new F_(D,Nt,Ge),I=new E_(ze),ee=new rM(N,kt,Ye,Nt,xe,I),Z=new TM(N,ze),_e=new nM,me=new dM(Ye),ye=new x_(N,kt,fe,F,m,o),$=new vM(N,F,Nt),ge=new AM(D,ut,Nt,fe),X=new S_(D,Ye,ut),Q=new U_(D,Ye,ut),ut.programs=ee.programs,N.capabilities=Nt,N.extensions=Ye,N.properties=ze,N.renderLists=_e,N.shadowMap=$,N.state=fe,N.info=ut}g!==mi&&(E=new k_(g,t.width,t.height,n,r,a));let te=new bM(N,D);this.xr=te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=Ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(M){M!==void 0&&(Oe=M,this.setSize(Ae,De,!1))},this.getSize=function(M){return M.set(Ae,De)},this.setSize=function(M,P,W=!0){if(te.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=M,De=P,t.width=Math.floor(M*Oe),t.height=Math.floor(P*Oe),W===!0&&(t.style.width=M+"px",t.style.height=P+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(Ae*Oe,De*Oe).floor()},this.setDrawingBufferSize=function(M,P,W){Ae=M,De=P,Oe=W,t.width=Math.floor(M*W),t.height=Math.floor(P*W),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(g===mi){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(q)},this.getViewport=function(M){return M.copy(st)},this.setViewport=function(M,P,W,B){M.isVector4?st.set(M.x,M.y,M.z,M.w):st.set(M,P,W,B),fe.viewport(q.copy(st).multiplyScalar(lt()).round())},this.getScissor=function(M){return M.copy(Ce)},this.setScissor=function(M,P,W,B){M.isVector4?Ce.set(M.x,M.y,M.z,M.w):Ce.set(M,P,W,B),fe.scissor(ie.copy(Ce).multiplyScalar(lt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(M){fe.setScissorTest(pt=M)},this.setOpaqueSort=function(M){he=M},this.setTransparentSort=function(M){qe=M},this.getClearColor=function(M){return M.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,W=!0){let B=0;if(M){let O=!1;if(V!==null){let ce=V.texture.format;O=_.has(ce)}if(O){let ce=V.texture.type,Me=p.has(ce),ve=ye.getClearColor(),Ee=ye.getClearAlpha(),Ue=ve.r,tt=ve.g,nt=ve.b;Me?(f[0]=Ue,f[1]=tt,f[2]=nt,f[3]=Ee,D.clearBufferuiv(D.COLOR,0,f)):(y[0]=Ue,y[1]=tt,y[2]=nt,y[3]=Ee,D.clearBufferiv(D.COLOR,0,y))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),C=M},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",at,!1),ye.dispose(),_e.dispose(),me.dispose(),Ge.dispose(),ze.dispose(),kt.dispose(),F.dispose(),x.dispose(),xe.dispose(),ge.dispose(),ee.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ap),te.removeEventListener("sessionend",Rp),ia.stop()};function We(M){M.preventDefault(),_c("WebGLRenderer: Context Lost."),k=!0}function ke(){_c("WebGLRenderer: Context Restored."),k=!1;let M=ut.autoReset,P=$.enabled,W=$.autoUpdate,B=$.needsUpdate,O=$.type;Ie(),ut.autoReset=M,$.enabled=P,$.autoUpdate=W,$.needsUpdate=B,$.type=O}function at(M){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Te(M){let P=M.target;P.removeEventListener("dispose",Te),Et(P)}function Et(M){bt(M),ze.remove(M)}function bt(M){let P=ze.get(M).programs;P!==void 0&&(P.forEach(function(W){ee.releaseProgram(W)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,W,B,O,ce){P===null&&(P=et);let Me=O.isMesh&&O.matrixWorld.determinantAffine()<0,ve=B1(M,P,W,B,O);fe.setMaterial(B,Me);let Ee=W.index,Ue=1;if(B.wireframe===!0){if(Ee=x.getWireframeAttribute(W),Ee===void 0)return;Ue=2}let tt=W.drawRange,nt=W.attributes.position,Re=tt.start*Ue,ht=(tt.start+tt.count)*Ue;ce!==null&&(Re=Math.max(Re,ce.start*Ue),ht=Math.min(ht,(ce.start+ce.count)*Ue)),Ee!==null?(Re=Math.max(Re,0),ht=Math.min(ht,Ee.count)):nt!=null&&(Re=Math.max(Re,0),ht=Math.min(ht,nt.count));let Ut=ht-Re;if(Ut<0||Ut===1/0)return;xe.setup(O,B,ve,W,Ee);let ft,gt=X;if(Ee!==null&&(ft=w.get(Ee),gt=Q,gt.setIndex(ft)),O.isMesh)B.wireframe===!0?(fe.setLineWidth(B.wireframeLinewidth*lt()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(O.isLine){let Rt=B.linewidth;Rt===void 0&&(Rt=1),fe.setLineWidth(Rt*lt()),O.isLineSegments?gt.setMode(D.LINES):O.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else O.isPoints?gt.setMode(D.POINTS):O.isSprite&&gt.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))gt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Rt=O._multiDrawStarts,Pe=O._multiDrawCounts,oi=O._multiDrawCount,ra=Ee?w.get(Ee).bytesPerElement:1,aa=ze.get(B).currentProgram.getUniforms();for(let ei=0;ei<oi;ei++)aa.setValue(D,"_gl_DrawID",ei),gt.render(Rt[ei]/ra,Pe[ei])}else if(O.isInstancedMesh)gt.renderInstances(Re,Ut,O.count);else if(W.isInstancedBufferGeometry){let Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,Rt);gt.renderInstances(Re,Ut,Pe)}else gt.render(Re,Ut)};function Tp(M,P,W,B){C!==null&&M.isNodeMaterial&&C.setObject(B,M),le===!0&&I.setState(M,W,!1),M.transparent===!0&&M.side===Gi&&M.forceSinglePass===!1?(M.side=ti,M.needsUpdate=!0,Hs(M,P,B),M.side=Mr,M.needsUpdate=!0,Hs(M,P,B),M.side=Gi):Hs(M,P,B)}this.compile=function(M,P,W=null){W===null&&(W=M),C!==null&&C.renderStart(M,P,W),T=me.get(W),T.init(P),v.push(T),W.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),M!==W&&M.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),be=this.localClippingEnabled,le=I.init(this.clippingPlanes,be),le===!0&&I.setGlobalState(this.clippingPlanes,P),C!==null&&$.render(T.state.shadowsArray,W,P);let B=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ce=O.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){let ve=ce[Me];Tp(ve,W,P,O),B.add(ve)}else Tp(ce,W,P,O),B.add(ce)}),T=v.pop(),C!==null&&C.renderEnd(),B},this.compileAsync=function(M,P,W=null){let B=this.compile(M,P,W);return new Promise(O=>{function ce(){if(B.forEach(function(Me){let ve=ze.get(Me).currentProgram;(ve===void 0||ve.isReady())&&B.delete(Me)}),B.size===0){O(M);return}setTimeout(ce,10)}Ye.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Vh=null;function O1(M){Vh&&Vh(M)}function Ap(){ia.stop()}function Rp(){ia.start()}let ia=new Hu;ia.setAnimationLoop(O1),typeof self<"u"&&ia.setContext(self),this.setAnimationLoop=function(M){Vh=M,te.setAnimationLoop(M),M===null?ia.stop():ia.start()},te.addEventListener("sessionstart",Ap),te.addEventListener("sessionend",Rp),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;C!==null&&C.renderStart(M,P);let W=te.enabled===!0&&te.isPresenting===!0,B=E!==null&&(V===null||W)&&E.begin(N,V);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),M.isScene===!0&&M.onBeforeRender(N,M,P,V),T=me.get(M,v.length),T.init(P),T.state.textureUnits=Ge.getTextureUnits(),v.push(T),we.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?de.setFromArrayCamera(P):ae.setFromProjectionMatrix(we,Li,P.reversedDepth),be=this.localClippingEnabled,le=I.init(this.clippingPlanes,be),S=_e.get(M,A.length),S.init(),A.push(S),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ce=N.xr.getDepthSensingMesh();ce!==null&&Gh(ce,P,-1/0,N.sortObjects)}Gh(M,P,0,N.sortObjects),S.finish(),C!==null&&C.updateLights(T.state.lightsArray),N.sortObjects===!0&&S.sort(he,qe),it=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,it&&ye.addToRenderList(S,M),this.info.autoReset===!0&&this.info.reset(),le===!0&&I.beginShadows();let O=T.state.shadowsArray;if($.render(O,M,P),le===!0&&I.endShadows(),(B&&E.hasRenderPass())===!1){let ce=S.opaque,Me=S.transmissive;if(T.setupLights(),P.isArrayCamera){let ve=P.cameras;if(Me.length>0)for(let Ee=0,Ue=ve.length;Ee<Ue;Ee++){let tt=ve[Ee];Lp(ce,Me,M,tt)}it&&ye.render(M);for(let Ee=0,Ue=ve.length;Ee<Ue;Ee++){let tt=ve[Ee];Cp(S,M,tt,tt.viewport)}}else Me.length>0&&Lp(ce,Me,M,P),it&&ye.render(M),Cp(S,M,P)}V!==null&&J===0&&(Ge.updateMultisampleRenderTarget(V),Ge.updateRenderTargetMipmap(V)),B&&E.end(N),M.isScene===!0&&M.onAfterRender(N,M,P),xe.resetDefaultState(),pe=-1,j=null,v.pop(),v.length>0?(T=v[v.length-1],Ge.setTextureUnits(T.state.textureUnits),le===!0&&I.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,C!==null&&C.renderEnd()};function Gh(M,P,W,B){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let ce=P.isArrayCamera?de:ae;if(!M.frustumCulled||M.intersectsFrustum(ce)){B&&Fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let Me=F.update(M),ve=M.material;ve.visible&&S.push(M,Me,ve,W,Fe.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let ce=P.isArrayCamera?de:ae;if(!M.frustumCulled||M.intersectsFrustum(ce)){let Me=F.update(M),ve=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Fe.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Fe.copy(Me.boundingSphere.center)),Fe.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(ve)){let Ee=Me.groups;for(let Ue=0,tt=Ee.length;Ue<tt;Ue++){let nt=Ee[Ue],Re=ve[nt.materialIndex];Re&&Re.visible&&S.push(M,Me,Re,W,Fe.z,nt,P)}}else ve.visible&&S.push(M,Me,ve,W,Fe.z,null,P)}}}let O=M.children;for(let ce=0,Me=O.length;ce<Me;ce++)Gh(O[ce],P,W,B)}function Cp(M,P,W,B){let{opaque:O,transmissive:ce,transparent:Me}=M;T.setupLightsView(W),le===!0&&I.setGlobalState(N.clippingPlanes,W),B&&fe.viewport(q.copy(B)),O.length>0&&ho(O,P,W),ce.length>0&&ho(ce,P,W),Me.length>0&&ho(Me,P,W),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Lp(M,P,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let nt=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new Ei(1,1,{generateMipmaps:!0,type:nt?Xi:mi,minFilter:Sr,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let O=T.state.transmissionRenderTarget[B.id],ce=B.viewport||q;O.setSize(ce.z*N.transmissionResolutionScale,ce.w*N.transmissionResolutionScale);let Me=N.getRenderTarget(),ve=N.getActiveCubeFace(),Ee=N.getActiveMipmapLevel();N.setRenderTarget(O),N.getClearColor(Y),re=N.getClearAlpha(),re<1&&N.setClearColor(16777215,.5),N.clear(),it&&ye.render(W);let Ue=N.toneMapping;N.toneMapping=Hi;let tt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),le===!0&&I.setGlobalState(N.clippingPlanes,B),ho(M,W,B),Ge.updateMultisampleRenderTarget(O),Ge.updateRenderTargetMipmap(O),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Re=0,ht=P.length;Re<ht;Re++){let Ut=P[Re],{object:ft,geometry:gt,material:Rt,group:Pe}=Ut;if(Rt.side===Gi&&ft.layers.test(B.layers)){let oi=Rt.side;Rt.side=ti,Rt.needsUpdate=!0,Pp(ft,W,B,gt,Rt,Pe),Rt.side=oi,Rt.needsUpdate=!0,nt=!0}}nt===!0&&(Ge.updateMultisampleRenderTarget(O),Ge.updateRenderTargetMipmap(O))}N.setRenderTarget(Me,ve,Ee),N.setClearColor(Y,re),tt!==void 0&&(B.viewport=tt),N.toneMapping=Ue}function ho(M,P,W){let B=P.isScene===!0?P.overrideMaterial:null;for(let O=0,ce=M.length;O<ce;O++){let Me=M[O],{object:ve,geometry:Ee,group:Ue}=Me,tt=Me.material;tt.allowOverride===!0&&B!==null&&(tt=B),ve.layers.test(W.layers)&&Pp(ve,P,W,Ee,tt,Ue)}}function Pp(M,P,W,B,O,ce){C!==null&&O.isNodeMaterial&&C.setObject(M,O),M.onBeforeRender(N,P,W,B,O,ce),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(N,P,W,B,M,ce),O.transparent===!0&&O.side===Gi&&O.forceSinglePass===!1?(O.side=ti,O.needsUpdate=!0,N.renderBufferDirect(W,P,B,O,M,ce),O.side=Mr,O.needsUpdate=!0,N.renderBufferDirect(W,P,B,O,M,ce),O.side=Gi):N.renderBufferDirect(W,P,B,O,M,ce),M.onAfterRender(N,P,W,B,O,ce)}function Np(M){let P=0;for(let W of M)W.texture!==null&&P++;return P}function Hs(M,P,W){P.isScene!==!0&&(P=et);let B=ze.get(M),O=T.state.lights,ce=T.state.shadowsArray,Me=O.state.version,ve=ee.getParameters(M,O.state,ce,P,W,T.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(ve),Ue=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let tt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=kt.get(M.envMap||B.environment,tt),B.envMapRotation=B.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",Te),Ue=new Map,B.programs=Ue,B.programVariants=new Map);let nt=Ue.get(Ee);if(nt!==void 0){if(B.currentProgram===nt&&B.lightsStateVersion===Me)return Ip(M,ve),nt}else ve.uniforms=ee.getUniforms(M),C!==null&&M.isNodeMaterial&&C.build(M,W,ve),M.onBeforeCompile(ve,N),nt=ee.acquireProgram(ve,Ee),Ue.set(Ee,nt),B.uniforms=ve.uniforms;let Re=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=I.uniform),Ip(M,ve),B.needsLights=k1(M),B.lightsStateVersion=Me,B.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.lightProbe.value=O.state.probe,Re.sunLights.value=O.state.sun,Re.sunLightShadows.value=O.state.sunShadow,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.sunShadowMatrix.value=O.state.sunShadowMatrix,Re.sunShadowCascade.value=O.state.sunShadowCascade,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),B.numLightProbeGrids=Np(T.state.lightProbeGridArray),B.currentProgram=nt,B.uniformsList=null,nt}function F1(M,P,W,B,O){let ce=ze.get(M),Me=ce.currentProgram.id+","+B+","+O,ve=ce.programVariants.get(Me);return ve===void 0?(ve=Hs(M,P,W),ce.programVariants.set(Me,ve)):(ce.currentProgram=ve,ce.uniformsList=null,ce.outputColorSpace=B,ce.toneMapping=O),ve}function Dp(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=kn.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function Ip(M,P){let W=ze.get(M);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function B1(M,P,W,B,O){P.isScene!==!0&&(P=et),Ge.resetTextureUnits();let ce=P.fog,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,ve=V===null?N.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:rt.workingColorSpace,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ue=kt.get(B.envMap||Me,Ee),tt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,nt=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Re=!!W.morphAttributes.position,ht=!!W.morphAttributes.normal,Ut=!!W.morphAttributes.color,ft=Hi;B.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ft=N.toneMapping);let gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Rt=gt!==void 0?gt.length:0,Pe=ze.get(B),oi=T.state.lights;if(le===!0&&(be===!0||M!==j)){let xt=M===j&&B.id===pe;I.setState(B,M,xt)}let ra=!1,aa=!1;B.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==oi.state.version||O.isBatchedMesh&&Pe.batching===!1||!O.isBatchedMesh&&Pe.batching===!0||O.isBatchedMesh&&Pe.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Pe.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Pe.instancing===!1||!O.isInstancedMesh&&Pe.instancing===!0||O.isSkinnedMesh&&Pe.skinning===!1||!O.isSkinnedMesh&&Pe.skinning===!0||O.isInstancedMesh&&Pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pe.instancingMorph===!1&&O.morphTexture!==null||Pe.envMap!==Ue||B.fog===!0&&Pe.fog!==ce||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==I.numPlanes||Pe.numIntersection!==I.numIntersection)||Pe.vertexAlphas!==tt||Pe.vertexTangents!==nt||Pe.morphTargets!==Re||Pe.morphNormals!==ht||Pe.morphColors!==Ut||Pe.morphTargetsCount!==Rt||Pe.numLightProbeGrids!==Np(T.state.lightProbeGridArray)?ra=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==ft)&&(aa=!0):(ra=!0,Pe.__version=B.version);let ei=Pe.currentProgram;(ra===!0||aa===!0)&&(ei=aa===!0?F1(B,P,O,ve,ft):Hs(B,P,O),C&&B.isNodeMaterial&&C.onUpdateProgram(B,ei,Pe));let co=!1,Dr=!1,sa=!1,ot=ei.getUniforms(),Jt=Pe.uniforms;if(fe.useProgram(ei.program)&&(co=!0,Dr=!0,sa=!0),B.id!==pe&&(pe=B.id,Dr=!0),co||j!==M){fe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(D,"projectionMatrix",M.projectionMatrix),ot.setValue(D,"viewMatrix",M.matrixWorldInverse);let xt=ot.map.cameraPosition;xt!==void 0&&xt.setValue(D,Ne.setFromMatrixPosition(M.matrixWorld)),Nt.logarithmicDepthBuffer&&ot.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ot.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,Dr=!0,sa=!0)}if(Pe.needsLights&&(oi.state.sunShadowMap.length>0&&ot.setValue(D,"sunShadowMap",oi.state.sunShadowMap,Ge),oi.state.directionalShadowMap.length>0&&ot.setValue(D,"directionalShadowMap",oi.state.directionalShadowMap,Ge),oi.state.spotShadowMap.length>0&&ot.setValue(D,"spotShadowMap",oi.state.spotShadowMap,Ge),oi.state.pointShadowMap.length>0&&ot.setValue(D,"pointShadowMap",oi.state.pointShadowMap,Ge)),O.isSkinnedMesh){ot.setOptional(D,O,"bindMatrix"),ot.setOptional(D,O,"bindMatrixInverse");let xt=O.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),ot.setValue(D,"boneTexture",xt.boneTexture,Ge))}O.isBatchedMesh&&(ot.setOptional(D,O,"batchingTexture"),ot.setValue(D,"batchingTexture",O._matricesTexture,Ge),ot.setOptional(D,O,"batchingIdTexture"),ot.setValue(D,"batchingIdTexture",O._indirectTexture,Ge),ot.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&ot.setValue(D,"batchingColorTexture",O._colorsTexture,Ge));let Vi=W.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&R.update(O,W,ei),(Dr||Pe.receiveShadow!==O.receiveShadow)&&(Pe.receiveShadow=O.receiveShadow,ot.setValue(D,"receiveShadow",O.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Jt.envMapIntensity.value=P.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=CM()),Dr){if(ot.setValue(D,"toneMappingExposure",N.toneMappingExposure),Pe.needsLights&&z1(Jt,sa),ce&&B.fog===!0&&Z.refreshFogUniforms(Jt,ce),Z.refreshMaterialUniforms(Jt,B,Oe,De,T.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let xt=b,li=0;for(let xr of T.state.lightProbeGridArray)xr.texture!==null&&(xt.textures[li]=xr.texture,xt.min[li]=xr.boundingBox.min,xt.max[li]=xr.boundingBox.max,xt.resolution[li]=xr.resolution,li++);for(let xr in xt)xt[xr].length=li;Jt.probesSH.value=xt.textures,Jt.probesMin.value=xt.min,Jt.probesMax.value=xt.max,Jt.probesResolution.value=xt.resolution}kn.upload(D,Dp(Pe),Jt,Ge)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(kn.upload(D,Dp(Pe),Jt,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ot.setValue(D,"center",O.center),ot.setValue(D,"modelViewMatrix",O.modelViewMatrix),ot.setValue(D,"normalMatrix",O.normalMatrix),ot.setValue(D,"modelMatrix",O.matrixWorld),B.uniformsGroups!==void 0){let xt=B.uniformsGroups;for(let li=0,xr=xt.length;li<xr;li++){let Op=xt[li];ge.update(Op,ei),ge.bind(Op,ei)}}return ei}function z1(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function k1(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,P,W){let B=ze.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ze.get(M.texture).__webglTexture=P,ze.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let W=ze.get(M);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,W=0){V=M,H=P,J=W;let B=null,O=!1,ce=!1;if(M){let Me=ze.get(M);if(Me.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(D.FRAMEBUFFER,Me.__webglFramebuffer),q.copy(M.viewport),ie.copy(M.scissor),Le=M.scissorTest,fe.viewport(q),fe.scissor(ie),fe.setScissorTest(Le),pe=-1;return}else if(Me.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(Me.__hasExternalTextures)Ge.rebindTextures(M,ze.get(M.texture).__webglTexture,ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ue=M.depthTexture;if(Me.__boundDepthTexture!==Ue){if(Ue!==null&&ze.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ce=!0);let Ee=ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ee[P])?B=Ee[P][W]:B=Ee[P],O=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?B=ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Ee)?B=Ee[W]:B=Ee,q.copy(M.viewport),ie.copy(M.scissor),Le=M.scissorTest}else q.copy(st).multiplyScalar(Oe).floor(),ie.copy(Ce).multiplyScalar(Oe).floor(),Le=pt;if(W!==0&&(B=G),fe.bindFramebuffer(D.FRAMEBUFFER,B)&&fe.drawBuffers(M,B),fe.viewport(q),fe.scissor(ie),fe.setScissorTest(Le),O){let Me=ze.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,Me.__webglTexture,W)}else if(ce){let Me=P;for(let ve=0;ve<M.textures.length;ve++){let Ee=ze.get(M.textures[ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ve,Ee.__webglTexture,W,Me)}}else if(M!==null&&W!==0){let Me=ze.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,W)}pe=-1};function Up(M){let P=ze.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=Nt.textureFormatReadable(M.format),P.__typeReadable=Nt.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,W,B,O,ce,Me,ve=0){if(!(M&&M.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){fe.bindFramebuffer(D.FRAMEBUFFER,Ee);try{let Ue=M.textures[ve],tt=Ue.format,nt=Ue.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let Re=Up(Ue);if(Re.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-B&&W>=0&&W<=M.height-O&&D.readPixels(P,W,B,O,se.convert(tt),se.convert(nt),ce)}finally{let Ue=V!==null?ze.get(V).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(M,P,W,B,O,ce,Me,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(P>=0&&P<=M.width-B&&W>=0&&W<=M.height-O){fe.bindFramebuffer(D.FRAMEBUFFER,Ee);let Ue=M.textures[ve],tt=Ue.format,nt=Ue.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let Re=Up(Ue);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),D.readPixels(P,W,B,O,se.convert(tt),se.convert(nt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Ut=V!==null?ze.get(V).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,Ut);let ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Pf(D,ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ht),D.deleteSync(ft),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,W=0){let B=Math.pow(2,-W),O=Math.floor(M.image.width*B),ce=Math.floor(M.image.height*B),Me=P!==null?P.x:0,ve=P!==null?P.y:0;Ge.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Me,ve,O,ce),fe.unbindTexture()},this.copyTextureToTexture=function(M,P,W=null,B=null,O=0,ce=0){let Me,ve,Ee,Ue,tt,nt,Re,ht,Ut,ft=M.isCompressedTexture?M.mipmaps[ce]:M.image;if(W!==null)Me=W.max.x-W.min.x,ve=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,tt=W.min.y,nt=W.isBox3?W.min.z:0;else{let ot=Math.pow(2,-O);Me=Math.floor(ft.width*ot),ve=Math.floor(ft.height*ot),M.isDataArrayTexture?Ee=ft.depth:M.isData3DTexture?Ee=Math.floor(ft.depth*ot):Ee=1,Ue=0,tt=0,nt=0}B!==null?(Re=B.x,ht=B.y,Ut=B.z):(Re=0,ht=0,Ut=0);let gt=se.convert(P.format),Rt=se.convert(P.type),Pe;P.isData3DTexture?(Ge.setTexture3D(P,0),Pe=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ge.setTexture2DArray(P,0),Pe=D.TEXTURE_2D_ARRAY):(Ge.setTexture2D(P,0),Pe=D.TEXTURE_2D),fe.activeTexture(D.TEXTURE0),fe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),fe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),fe.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let oi=fe.getParameter(D.UNPACK_ROW_LENGTH),ra=fe.getParameter(D.UNPACK_IMAGE_HEIGHT),aa=fe.getParameter(D.UNPACK_SKIP_PIXELS),ei=fe.getParameter(D.UNPACK_SKIP_ROWS),co=fe.getParameter(D.UNPACK_SKIP_IMAGES);fe.pixelStorei(D.UNPACK_ROW_LENGTH,ft.width),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft.height),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),fe.pixelStorei(D.UNPACK_SKIP_ROWS,tt),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,nt);let Dr=M.isDataArrayTexture||M.isData3DTexture,sa=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let ot=ze.get(M),Jt=ze.get(P),Vi=ze.get(ot.__renderTarget),xt=ze.get(Jt.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Vi.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let li=0;li<Ee;li++)Dr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(M).__webglTexture,O,nt+li),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(P).__webglTexture,ce,Ut+li)),D.blitFramebuffer(Ue,tt,Ue+Me,tt+ve,Re,ht,Re+Me,ht+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||ze.has(M)){let ot=ze.get(M),Jt=ze.get(P);fe.bindFramebuffer(D.READ_FRAMEBUFFER,K),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,L);for(let Vi=0;Vi<Ee;Vi++)Dr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.__webglTexture,O,nt+Vi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ot.__webglTexture,O),sa?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,ce,Ut+Vi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,ce),O!==0?D.blitFramebuffer(Ue,tt,Ue+Me,tt+ve,Re,ht,Re+Me,ht+ve,D.COLOR_BUFFER_BIT,D.NEAREST):sa?D.copyTexSubImage3D(Pe,ce,Re,ht,Ut+Vi,Ue,tt,Me,ve):D.copyTexSubImage2D(Pe,ce,Re,ht,Ue,tt,Me,ve);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else sa?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Pe,ce,Re,ht,Ut,Me,ve,Ee,gt,Rt,ft.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Pe,ce,Re,ht,Ut,Me,ve,Ee,gt,ft.data):D.texSubImage3D(Pe,ce,Re,ht,Ut,Me,ve,Ee,gt,Rt,ft):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ce,Re,ht,Me,ve,gt,Rt,ft.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ce,Re,ht,ft.width,ft.height,gt,ft.data):D.texSubImage2D(D.TEXTURE_2D,ce,Re,ht,Me,ve,gt,Rt,ft);fe.pixelStorei(D.UNPACK_ROW_LENGTH,oi),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ra),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,aa),fe.pixelStorei(D.UNPACK_SKIP_ROWS,ei),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,co),ce===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Pe),fe.unbindTexture()},this.initRenderTarget=function(M){ze.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){H=0,J=0,V=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},PM=class extends Gc{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ms;e.deleteAttribute("uv");let t=new Nn({side:ti}),i=new Nn,r=new wg(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let a=new Ct(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let s=new mm(e,i,6),n=new ci;n.position.set(-10.906,2.009,1.846),n.rotation.set(0,-.195,0),n.scale.set(2.328,7.905,4.651),n.updateMatrix(),s.setMatrixAt(0,n.matrix),n.position.set(-5.607,-.754,-.758),n.rotation.set(0,.994,0),n.scale.set(1.97,1.534,3.955),n.updateMatrix(),s.setMatrixAt(1,n.matrix),n.position.set(6.167,.857,7.803),n.rotation.set(0,.561,0),n.scale.set(3.927,6.285,3.687),n.updateMatrix(),s.setMatrixAt(2,n.matrix),n.position.set(-2.017,.018,6.124),n.rotation.set(0,.333,0),n.scale.set(2.002,4.566,2.064),n.updateMatrix(),s.setMatrixAt(3,n.matrix),n.position.set(2.291,-.756,-2.621),n.rotation.set(0,-.286,0),n.scale.set(1.546,1.552,1.496),n.updateMatrix(),s.setMatrixAt(4,n.matrix),n.position.set(-2.193,-.369,-5.547),n.rotation.set(0,.516,0),n.scale.set(3.875,3.487,2.986),n.updateMatrix(),s.setMatrixAt(5,n.matrix),this.add(s);let o=new Ct(e,Ua(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let l=new Ct(e,Ua(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ct(e,Ua(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let c=new Ct(e,Ua(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let d=new Ct(e,Ua(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Ct(e,Ua(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ua(e){return new hg({color:0,emissive:16777215,emissiveIntensity:e})}var NM={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},DM={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`},vt={face:{x0:-80,x1:80,y0:0,y1:265},handle:{x0:-20,x1:20,y0:-1,y1:104},butt:{x0:-18.6,x1:18.6,z0:-13.6,z1:13.6},edge:{len:60,h:6},label:[-3.7,3.7,14.375,59.375],labelPen:[-3.7,3.7,8.9,53.9],flag:[-4.775,4.775,21,30.55],center:new U(0,129,0)},Sd="S02026001",oe={currency:"\u20AC",models:{"OPUS 1":{k:"opus1",tex:"opus1",cls:"OFF\u2212",col:"#fddd10",size:"M",price:189,body:52,layup:[["Limba",.5,"face"],["Limba 90\xB0",.5,"cross"],["Abachi",3.4,"core"]]},PALIS:{k:"palis",tex:"palis",cls:"OFF",col:"#f68712",size:"M",price:169,body:50,layup:[["Rosewood",.4,"face"],["Spruce 90\xB0",.65,"cross"],["Abachi",3.75,"core"]]},"WAVE C":{k:"wavec",tex:"wavec",cls:"OFF+",col:"#ed1d24",size:"M",price:179,body:53.5,layup:[["Koto",.56,"face"],["Carbon 3K",.2,"carbon"],["Abachi 90\xB0",.55,"cross"],["Kiri",2.9,"core"]]},"PULSE C":{k:"pulsec",tex:"pulsec",cls:"OFF+",col:"#ed1d24",size:"M",price:199,body:54,layup:[["Spruce",.8,"face"],["Carbon 3K",.2,"carbon"],["Kiri 90\xB0",1,"cross"],["Kiri",2,"core"]]},"ARION IN":{k:"arionin",tex:"opus1",cls:"OFF",col:"#f68712",size:"M",price:209,body:53,layup:[["Limba",.65,"face"],["Limba 90\xB0",.5,"cross"],["Polyarylate-Carbon",.3,"alc"],["Kiri",3,"core"]]},"ARION OUT":{k:"arionout",tex:"opus1",cls:"OFF",col:"#f68712",size:"M",price:209,body:53,layup:[["Limba",.65,"face"],["Polyarylate-Carbon",.3,"alc"],["Limba 90\xB0",.5,"cross"],["Kiri",3,"core"]]},"ZERION IN":{k:"zerionin",tex:"opus1",cls:"OFF",col:"#f68712",size:"M",price:219,body:53.5,layup:[["Limba",.65,"face"],["Limba 90\xB0",.5,"cross"],["PBO-Carbon",.3,"zlc"],["Kiri",3,"core"]]},"ZERION OUT":{k:"zerionout",tex:"opus1",cls:"OFF",col:"#f68712",size:"M",price:219,body:53.5,layup:[["Limba",.65,"face"],["PBO-Carbon",.3,"zlc"],["Limba 90\xB0",.5,"cross"],["Kiri",3,"core"]]}},shapes:{Flared:{k:"flared"},Straight:{k:"straight"},Anatomic:{k:"anatomic"},Penhold:{k:"penhold"}},woods:{padauk:{n:"Padauk",d:"Pterocarpus soyauxii \xB7 warm red, deepens when oiled",rho:.75},walnut:{n:"European walnut",d:"Juglans regia \xB7 warm brown, calm grain",rho:.64},oak:{n:"European oak",d:"Quercus robur \xB7 open pores, lively grain",rho:.72},cherry:{n:"European cherry",d:"Prunus avium \xB7 honey tone, darkens with time",rho:.6},pearwood:{n:"Pearwood",d:"Pyrus communis \xB7 fine, even, rosy",rho:.7},plumwood:{n:"Plumwood",d:"Prunus domestica \xB7 deep red-brown with streaks",rho:.8},zebrano:{n:"Zebrano",d:"Microberlinia brazzavillensis \xB7 bold dark stripes",rho:.74},hornbeam:{n:"Hornbeam",d:"Carpinus betulus \xB7 pale and very hard \xB7 also as veneer",rho:.79,veneer:!0},maple:{n:"Curly maple",d:"Acer \xB7 pale with flame figure \xB7 also as veneer",rho:.65,veneer:!0},boxwood:{n:"Boxwood",d:"Buxus \xB7 yellow, dense, silky \xB7 also as veneer",rho:.91,veneer:!0},saraifo:{n:"SaRaiFo",d:"Black \xB7 also as veneer",rho:.8,veneer:!0},ebony:{n:"Ebony",d:"Diospyros \xB7 deep black, very dense \xB7 also as veneer",rho:1.34,veneer:!0,stripeOnly:!0}},caps:{hornbeam:{n:"Hornbeam",rho:.79},padauk:{n:"Padauk",rho:.75},ebony:{n:"Ebony",rho:1.05},bowwood:{n:"Boxwood",rho:.85}},designs:{},inlay:{extra:["ebony"],price:0,warn:"Even with the same wood type, the joint may be visible due to grain differences."},core:{solid:{name:"Solid",sub:"heavy \xB7 MAX",price:0,w:"MAX"},medium:{name:"Partly hollow",sub:"medium \xB7 MED",price:12,w:"MED"},light:{name:"Max hollow",sub:"light \xB7 MIN",price:18,w:"MIN"}},finish:{untreated:{name:"Untreated",price:0,w:0},oiled:{name:"Oiled",price:6,w:.4}},flag:{price:8,w:.2},label:{price:12,w:.5},engr:{price:15,w:0},flags:{f00:"Switzerland",f01:"RESONANT white",f02:"RESONANT black",f03:"Egypt",f04:"Afghanistan",f05:"Albania",f06:"Algeria",f07:"Andorra",f08:"Argentina",f09:"Armenia",f10:"Azerbaijan",f11:"Australia",f12:"Bangladesh",f13:"Belarus",f14:"Belgium",f15:"Bosnia & Herzegovina",f16:"Brazil",f17:"Bulgaria",f18:"China",f19:"Denmark",f20:"Germany",f21:"Ecuador",f22:"Estonia",f23:"Finland",f24:"France",f25:"Georgia",f26:"Greece",f27:"India",f28:"Iraq",f29:"Iran",f30:"Ireland",f31:"Iceland",f32:"Italy",f33:"Japan",f34:"Canada",f35:"Colombia",f36:"Kosovo",f37:"Croatia",f38:"Latvia",f39:"Lebanon",f40:"Liechtenstein",f41:"Lithuania",f42:"Luxembourg",f43:"Malta",f44:"Marshall Islands",f45:"Moldova",f46:"Monaco",f47:"Montenegro",f48:"New Zealand",f49:"Netherlands",f50:"North Macedonia",f51:"Norway",f52:"Austria",f53:"Pakistan",f54:"Philippines",f55:"Poland",f56:"Portugal",f57:"Romania",f58:"Russia",f59:"San Marino",f60:"Sweden",f61:"Serbia",f62:"Slovakia",f63:"Slovenia",f64:"Spain",f65:"Sri Lanka",f66:"South Africa",f67:"South Korea",f68:"Syria",f69:"Thailand",f70:"Tunisia",f71:"Turkey",f72:"Czech Republic",f73:"Ukraine",f74:"Uruguay",f75:"Vatican City",f76:"United Kingdom",f77:"United States",f78:"Vietnam",f79:"Cyprus"},rules:[]};for(let[e,t]of Object.entries(oe.woods))t.stripeOnly||(oe.designs[e]={name:t.n,sub:t.d.replace(" \xB7 also as veneer",""),price:0,stripes:[[e,40]]});oe.designs.custom={name:"Custom stripes",sub:"Starts from SaRaiFo with three hornbeam veneers \xB7 choose wood and width of every stripe",price:0,stripes:null};var yd=()=>[...new Set([...Object.keys(oe.woods),...oe.inlay.extra])],Ed=e=>(oe.woods[e]||oe.caps[e]||{n:e}).n,IM=e=>oe.caps[e]?`tex/sw_cap_${e}.jpg`:`tex/sw_${e}.jpg`,ah=[["saraifo",17],["hornbeam",1],["saraifo",1.5],["hornbeam",1],["saraifo",1.5],["hornbeam",1],["saraifo",17]],z={model:"OPUS 1",shape:"Flared",design:"saraifo",core:"light",finish:"oiled",label:!0,flag:!0,flagC:"f00",engr:"",cap:"ebony",inlay:"saraifo",custom:ah.map(e=>[...e])},UM=JSON.parse(JSON.stringify(z)),Rs=null,sh=null,pr=null;function bd(e){let t=oe.models[e].layup,i=t.slice(0,-1);return[...i.map((r,a)=>[...r,a===0?"F":""]),t[t.length-1],...i.slice().reverse().map((r,a,s)=>[...r,a===s.length-1?"B":""])]}function OM(e){return bd(e).reduce((t,i)=>t+i[1],0)}var si=document.getElementById("c"),qt=document.getElementById("stage"),$e=new LM({canvas:si,antialias:!0,alpha:!0,powerPreference:"high-performance"}),FM=matchMedia("(pointer:coarse)").matches;$e.setPixelRatio(Math.min(devicePixelRatio,FM?1.75:2)),$e.outputColorSpace=ii,$e.toneMapping=Hi,$e.setClearColor(0,0);var Yt=new Gc,BM=new eh($e);Yt.environment=BM.fromScene(new PM,.03).texture,Yt.environmentIntensity=.42;var Qe=new wi(28,1,10,5e3),Gn=new Zl(16777215,.9);Gn.position.set(-260,420,520),Yt.add(Gn);var Hn=new Zl(15791359,.3);Hn.position.set(380,120,-420),Yt.add(Hn);var nh=new Zl(16774894,0);nh.position.set(80,-500,300),Yt.add(nh);var Wn=new Yi,Bt=new Yi,fr=new Yi,Xr=new Yi;fr.position.copy(vt.center).multiplyScalar(-1),Xr.position.copy(fr.position),Bt.add(fr,Xr),Wn.add(Bt),Yt.add(Wn);var Xn=new Du,zM=new Eg(Xn),wd=$e.capabilities.getMaxAnisotropy(),oh={};function ui(e,{srgb:t=!0,wrap:i=yi,wrapT:r}={}){let a=e+i+(r??"");if(oh[a])return oh[a];let s=zM.load(e,()=>{s.userData.ready=!0,(s.userData.wait||[]).forEach(n=>n()),s.userData.wait=null,mt()});return s.colorSpace=t?ii:sr,s.wrapS=i,s.wrapT=r??i,s.anisotropy=Math.min(8,wd),oh[a]=s}var Td=new Map;function jr(e,t,i){if(Td.set(e,t),!t||!t.isTexture||t.userData.ready||t.isCanvasTexture){i(t);return}(t.userData.wait||(t.userData.wait=[])).push(()=>{Td.get(e)===t&&(i(t),Ri=!0,mt())})}function lh(e,t,i,r,a){e.repeat.set(1/(i-t),1/(a-r)),e.offset.set(-t/(i-t),-r/(a-r))}var Ad=`
#define WOOD_F0 0.0022
// handle footprint half-width along the handle (from your Fusion file, every 4 mm) and the handle top
uniform float uFoot[27]; uniform float uHTop;
float hwFoot(float y){
  float f = clamp(y / 4.0, 0.0, 25.999); int i = int(floor(f));
  return mix(uFoot[i], uFoot[i + 1], f - float(i));
}
// soft contact occlusion on the blade face around the handle (handle is 10 mm proud of the face)
float faceAO(vec3 p){
  if (p.y > uHTop + 10.0) return 1.0;
  float d = max(abs(p.x) - hwFoot(min(p.y, uHTop + 1.9)), p.y - uHTop);
  return 1.0 - 0.38 * exp(-max(d, 0.0) / 2.2);
}
#define WOOD_F90 0.1
varying vec3 vOP; varying vec3 vON;
uniform float uOil;
vec3 oilGrade(vec3 c, float k){
  vec3 o = pow(max(c,0.0), vec3(1.12)) * vec3(1.13,0.95,0.90);
  float l = dot(o, vec3(0.2126,0.7152,0.0722));
  o = mix(vec3(l), o, 1.16);
  return mix(c, max(o,0.0), k);
}
vec3 pnArb(vec3 sp, vec3 sn, vec2 dH, float fd){
  vec3 sx = normalize(dFdx(sp)); vec3 sy = normalize(dFdy(sp));
  vec3 r1 = cross(sy, sn); vec3 r2 = cross(sn, sx);
  float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dH.x * r1 + dH.y * r2);
  return normalize(abs(det) * sn - g);
}`,jn={uFoot:{value:new Float32Array(27).fill(15)},uHTop:{value:102}};function Rd(e){Object.assign(e.uniforms,jn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP; varying vec3 vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP = position; vON = normal;`)}function hh(e=0){let t={uTop:{value:null},uBox:{value:new Mt(vt.handle.x0,vt.handle.x1,vt.handle.y0,vt.handle.y1)},uDec:{value:null},uDecBox:{value:new Mt},uDecOn:{value:0},uOil:{value:0},uBump:{value:e?.5:.9},uMode:{value:e},uHalf:{value:15},uSideL:{value:null},uSideR:{value:null},uInlay:{value:null},uInlayOn:{value:0},uInlayCap:{value:0},uTr:{value:0},uTrTop:{value:102},uTrL:{value:kd}},i=new Dn({roughness:.62,clearcoat:.001,clearcoatRoughness:.32});return i.userData.u=t,i.onBeforeCompile=r=>{Object.assign(r.uniforms,t),Rd(r),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSideNV;
// smooth transition into the blade (assembled only): the shell thickness above the blade face (|z| > 3 mm) runs out over the top uTrL mm
uniform float uTr; uniform float uTrTop; uniform float uTrL;
float trS(float y, out float ds){
  float t = clamp((uTrTop - y) / uTrL, 0.0, 1.0);
  float sm = t * t * (3.0 - 2.0 * t);
  // the tip dips just under the blade face: a clean intersection instead of two surfaces fighting at the same depth
  ds = (t > 0.0 && t < 1.0) ? -1.12 * 6.0 * t * (1.0 - t) / uTrL * uTr : 0.0;
  return mix(1.0, -0.12 + 1.12 * sm, uTr);
}
vec3 trPos(vec3 p){
  float w = abs(p.z) - 3.0;
  if (uTr < 0.001) return p;
  // the shell's inner face lies on the blade face: near the tip, tuck it just inside the blade so it cannot flicker through
  if (abs(w) < 0.02) { float d0; float s0 = trS(p.y, d0); p.z = sign(p.z) * (3.0 - 0.2 * clamp(1.0 - s0, 0.0, 1.0)); return p; }
  if (w <= 0.0) return p;
  float ds; float s = trS(p.y, ds);
  p.z = sign(p.z) * (3.0 + w * s);
  return p;
}
vec3 trNrm(vec3 p, vec3 n){
  float w = abs(p.z) - 3.0;
  if (uTr < 0.001 || w <= 0.0) return n;
  float ds; float s = trS(p.y, ds);
  return normalize(vec3(s * n.x, s * n.y - w * ds * n.z * sign(p.z), n.z));
}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal = trNrm(position, objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSideNV = normalMatrix * vec3(normal.xy, 0.0);
transformed = trPos(position);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${Ad}
uniform sampler2D uTop; uniform vec4 uBox; uniform sampler2D uDec; uniform vec4 uDecBox; uniform float uDecOn;
uniform float uBump; uniform int uMode; uniform float uHalf; uniform sampler2D uSideL; uniform sampler2D uSideR; uniform sampler2D uInlay; uniform float uInlayOn; uniform float uInlayCap; varying vec3 vSideNV; float inlK = 0.0;`).replace("#include <map_fragment>",`
  vec3 nO = normalize(vON);
  vec2 uT, uS;
  if (uMode == 0) {
    uT = vec2((vOP.x-uBox.x)/(uBox.y-uBox.x), (vOP.y-uBox.z)/(uBox.w-uBox.z));
    // sides: u runs across the side (z), 40 mm photo width, same millimetre scale as the faces
    uS = vec2((vOP.z + 20.0) / 40.0, uT.y);
  } else {
    uT = vec2(vOP.x/22.0 + 0.5, vOP.y/4.6 + 0.08);
    uS = vec2(vOP.z/22.0 + 0.5, vOP.y/4.6 + 0.08);
  }
  float wT = pow(abs(nO.z), 3.0) + pow(abs(nO.y), 3.0);
  float wS = pow(abs(nO.x), 3.0);
  float ws = max(wT + wS, 1e-4); wT /= ws; wS /= ws;
  vec4 sideC = uMode == 0 ? (vOP.x < 0.0 ? texture2D(uSideL, uS) : texture2D(uSideR, uS)) : texture2D(uTop, uS);
  vec4 tc = texture2D(uTop, uT) * wT + sideC * wS;
  float decA = 0.0;
  if (uDecOn > 0.5) {
    vec2 dv = (vOP.xy - uDecBox.xz) / (uDecBox.yw - uDecBox.xz);
    vec4 d = texture2D(uDec, clamp(dv, 0.0, 1.0));
    float inside = step(0.0, dv.x) * step(dv.x, 1.0) * step(0.0, dv.y) * step(dv.y, 1.0);
    decA = d.a * inside * smoothstep(0.45, 0.75, nO.z * sign(vOP.z));   // outer surface only: the inside of the shell shows plain wood
    tc.rgb = mix(tc.rgb, d.rgb, decA);
  }
  // 1 mm wooden inlay where the two shells meet on the sides of the handle (z = 0)
  if (uMode == 0 && uInlayOn > 0.5) {
    // one continuous strip across both shells: test the horizontal part of the normal (the joint edge normals lean towards z)
    vec2 hn = normalize(nO.xy + vec2(1e-5, 0.0));
    inlK = (1.0 - smoothstep(0.44, 0.56, abs(vOP.z))) * smoothstep(0.3, 0.55, abs(hn.x));
    vec3 ic = uInlayCap > 0.5 ? texture2D(uInlay, vec2(vOP.y / 22.0, 0.5 + vOP.z / 4.6)).rgb   // end-cap photo: grain along the strip
                              : texture2D(uInlay, vec2(0.5 + vOP.z / 40.0, uT.y)).rgb;
    tc.rgb = mix(tc.rgb, ic, inlK);
  }
  tc.rgb = oilGrade(tc.rgb, uOil * (1.0 - decA) * (uMode == 1 ? 0.45 : 1.0));
  // contact occlusion where the scale meets the blade face (concave corner at the top of the handle)
  float az = abs(vOP.z) - 3.0;
  tc.rgb *= 1.0 - (0.10 + 0.22 * smoothstep(uHTop - 20.0, uHTop - 6.0, vOP.y)) * exp(-max(az, 0.0) / 0.8) * (uMode == 0 ? 1.0 : 0.4) * (1.0 - inlK);
  float hgt = dot(tc.rgb, vec3(0.33));
  diffuseColor *= tc;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, 0.13, decA);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
  material.specularColor = mix(vec3(WOOD_F0), vec3(0.03), decA); material.specularF90 = mix(WOOD_F90, 1.0, decA);
  material.specularColorBlended = material.specularColor;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = pnArb(-vViewPosition, normal, vec2(dFdx(hgt), dFdy(hgt)) * uBump * (1.0 - decA) * (1.0 - inlK), faceDirection);
  if (inlK > 0.0) normal = normalize(mix(normal, normalize(vSideNV) * faceDirection, inlK));   // flat, flush strip`)},i.customProgramCacheKey=()=>"handle"+e,i}function qr(e,{grade:t=!0,bump:i=0,engrave:r=!1,grain:a=!1}={}){let s={uOil:{value:0},uOilK:{value:1},uFaceAO:{value:0},uBumpS:{value:i},uEng:{value:null},uEngBox:{value:new Mt(0,1,0,1)},uEngOn:{value:0},uEdgeX:{value:null}},n=new Dn(Object.assign({roughness:.6,clearcoat:.001,clearcoatRoughness:.35},e));return n.userData.u=s,n.onBeforeCompile=o=>{Object.assign(o.uniforms,s),Rd(o);let l=!!e.roughnessMap;o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Ad}
uniform float uBumpS; uniform sampler2D uEng; uniform vec4 uEngBox; uniform float uEngOn; uniform float uFaceAO; uniform float uOilK; uniform sampler2D uEdgeX;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
  if (metalnessFactor < 0.5) { material.specularColor = mix(vec3(0.045), vec3(WOOD_F0), woodK); material.specularF90 = mix(1.0, WOOD_F90, woodK);
    material.specularColorBlended = mix(material.specularColor, diffuseColor.rgb, metalnessFactor); }`).replace("#include <map_fragment>",`#include <map_fragment>
  ${a?`{ // fibre direction: where the edge runs across the grain (normal along the blade) the fibre ends show
    float wx = smoothstep(0.35, 0.85, abs(normalize(vON).y));
    diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(uEdgeX, vMapUv).rgb * diffuse, wx); }`:""}
  float woodK = 1.0; float engA = 0.0;
  ${l?"woodK = step(0.45, texture2D(roughnessMap, vRoughnessMapUv).g);":""}
  ${t?"diffuseColor.rgb = oilGrade(diffuseColor.rgb, uOil * uOilK * woodK);":""}
  ${r?`if (uEngOn > 0.5) {
    vec2 ev = (vOP.xy - uEngBox.xz) / (uEngBox.yw - uEngBox.xz);
    if (all(greaterThan(ev, vec2(0.0))) && all(lessThan(ev, vec2(1.0)))) {
      engA = texture2D(uEng, ev).a;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.30, 0.24, 0.22), engA);
    }
  }`:""}
  if (uFaceAO > 0.001) diffuseColor.rgb *= mix(1.0, faceAO(vOP), uFaceAO);
  float hgt = dot(diffuseColor.rgb, vec3(0.33)) - engA * 0.25;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = pnArb(-vViewPosition, normal, vec2(dFdx(hgt), dFdy(hgt)) * (uBumpS * woodK + engA * 1.6), faceDirection);`)},n.customProgramCacheKey=()=>"uv"+(t?1:0)+(e.roughnessMap?"r":"")+(r?"e":"")+(a?"g":""),n}var kM=e=>{let t=ui(e);return lh(t,vt.face.x0,vt.face.x1,vt.face.y0,vt.face.y1),t},Oa=(e,t,i)=>kM(`tex/b_${oe.models[e].tex}_${t==="Penhold"?"pen":"std"}_${i}.webp`),VM=Oa("PALIS","Flared","f"),GM=Oa("PALIS","Flared","b"),Cd=e=>({map:e,roughness:.56}),Yr=qr(Cd(VM),{grade:!1,bump:.7,engrave:!0}),Cs=qr(Cd(GM),{grade:!1,bump:.7});Yr.userData.u.uFaceAO.value=1,Cs.userData.u.uFaceAO.value=1;var ch={};function qn(e,t=""){let i=t+oe.models[e].k;if(ch[i])return ch[i];let r=ui(`tex/edge${t}_${oe.models[e].k}.jpg`,{wrap:ar,wrapT:yi});return r.repeat.set(1/vt.edge.len,1/vt.edge.h),r.offset.set(0,.5),ch[i]=r}var HM=qn("PALIS"),Ls=qr({map:HM,roughness:.72},{grade:!1,bump:.6,grain:!0});Ls.userData.u.uEdgeX.value=qn("PALIS","x");var WM=ui("tex/butt_rm.png",{srgb:!1});lh(WM,vt.butt.x0,vt.butt.x1,vt.butt.z0,vt.butt.z1);var XM=e=>{let t=ui(e);return lh(t,vt.butt.x0,vt.butt.x1,vt.butt.z0,vt.butt.z1),t},jM=ui("tex/medallion.png"),Ld=ui("tex/medallion_rm.png",{srgb:!1}),Pd=qr({map:jM,roughnessMap:Ld,metalnessMap:Ld,roughness:1,metalness:1,clearcoat:.25,clearcoatRoughness:.08},{bump:.4}),Nd=e=>XM(`tex/cap_${e}.jpg`),Ps=qr({map:Nd("hornbeam"),roughness:.6,clearcoat:.001},{bump:.6}),xi=hh(0),Mi=hh(0),Fa=hh(1),uh=e=>ui(`tex/capside_${e}.jpg`,{wrap:ar});Fa.userData.u.uTop.value=uh("hornbeam");var Dd=ui("tex/maple_side.jpg",{wrap:ts});Dd.repeat.set(1/22,1/4.6);var dh=qr({map:Dd,roughness:.62},{bump:.5});function ph(e){let t=new Mm(e);return t.colorSpace=ii,t.anisotropy=8,t}var qM=[xi,Mi,Fa,Ps,dh],Id=20,fh=800,Yn=2100;function mh(e){return new Promise((t,i)=>{let r=new Image;r.onload=()=>t(r),r.onerror=i,r.src=e})}function mr(e){return e.design==="custom"?e.custom:oe.designs[e.design].stripes}var Ns={},Ud={};function gh(e){return e.finish==="oiled"?"o":"u"}function YM(e,t){return e.every(i=>Ns[i+t+"f"]&&Ns[i+t+"b"])}function Od(e,t){let i=[];for(let r of new Set(e))for(let a of["f","b"]){let s=r+t+a;Ns[s]||i.push(Ud[s]||(Ud[s]=mh(`tex/w_${r}_${t}${a}.jpg`).then(n=>Ns[s]=n)))}return Promise.all(i)}var Zr={};async function ZM(){await Promise.all(Object.keys(oe.woods).map(e=>mh(`tex/sw_${e}.jpg`).then(t=>Zr[e]=t))),await Od(mr(z).map(e=>e[0]),gh(z))}function JM(e,t,i,r){let a=e.getContext("2d"),s=-t.reduce((o,l)=>o+l[1],0)/2,n=[];t.forEach(([o,l],h)=>{let c=s,d=s+l;s=d,h===0&&(c=-20),h===t.length-1&&(d=20);let u=Math.round((c+20)*Id),m=Math.round((d+20)*Id),g=u,_=Math.max(1,m-u),p=Ns[o+r+i],f=Math.min(fh-_,Math.max(0,(u+h*137)%fh));a.drawImage(p,f,0,_,Yn,g,0,_,Yn),h&&n.push(u)}),a.fillStyle="rgba(20,10,6,0.35)",n.forEach(o=>a.fillRect(o-.5,0,1,Yn))}function KM(e){let t=document.createElement("canvas");t.width=t.height=160;let i=t.getContext("2d"),r=-e.reduce((s,n)=>s+n[1],0)/2,a=160/28;return e.forEach(([s,n],o)=>{let l=r,h=r+n;r=h,o===0&&(l=-20),o===e.length-1&&(h=20);let c=Math.max(0,(l+14)*a),d=Math.min(160,(h+14)*a);d>c&&Zr[s]&&i.drawImage(Zr[s],c/160*Zr[s].width,0,(d-c)/160*Zr[s].width,Zr[s].height,c,0,d-c,160)}),t.toDataURL("image/jpeg",.85)}var $M=new Dn({color:15327186,roughness:.2,clearcoat:.8,transparent:!0,opacity:.24,depthWrite:!1,side:Mr}),QM=new tu({color:2760987,transparent:!0,opacity:.55}),e1=new Dn({color:14182942,emissive:5906176,emissiveIntensity:.6,roughness:.45,clearcoat:.4,side:Gi,transparent:!0,opacity:.92});function t1(e){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d");i.drawImage(e,0,0,256,256);let r=i.createRadialGradient(96,84,6,128,128,122);return r.addColorStop(0,"rgba(255,255,255,.38)"),r.addColorStop(.32,"rgba(255,255,255,.05)"),r.addColorStop(.86,"rgba(0,0,0,.04)"),r.addColorStop(1,"rgba(0,0,0,.25)"),i.globalCompositeOperation="source-atop",i.fillStyle=r,i.fillRect(0,0,256,256),i.globalCompositeOperation="source-over",t}var vh={},_h={};function i1(e){if(vh[e])return vh[e];let t=document.createElement("canvas");t.width=t.height=256;let i=ph(t);return vh[e]=i,mh(`tex/flags/${e}.png`).then(r=>{let a=t1(r);t.getContext("2d").drawImage(a,0,0),i.needsUpdate=!0,mt()}),i}function r1(e){let t=oe.models[e].k;if(_h[t])return _h[t];let i=ui(`tex/sticker_${t}.png`);return i.anisotropy=wd,_h[t]=i}var Ba=new Map;function a1(e){let t=e||"";if(Ba.has(t))return Ba.get(t);let i=document.createElement("canvas");i.width=2400,i.height=256,s1(e,i);let r=ph(i);return Ba.set(t,r),Ba.size>24&&Ba.delete(Ba.keys().next().value),r}var Zn=2400/70;function Fd(e){let t=pr.g;return[...e].reduce((i,r)=>i+(t[r]||t[r.toUpperCase()]||t[" "]).w,0)}var Jn=3;function s1(e,t){let i=t.getContext("2d");if(i.clearRect(0,0,t.width,t.height),!pr)return;let r=Jn/pr.above*Zn,a=t.height/2+Jn/2*Zn;i.strokeStyle="#000",i.lineWidth=.3*Zn,i.lineCap="round",i.lineJoin="round";let s=Sd+(e?"  "+e:""),n=t.width-.3*Zn-Fd(s)*r;for(let o of s){let l=pr.g[o]||pr.g[o.toUpperCase()]||pr.g[" "];i.beginPath();for(let h of l.p)h.forEach(([c,d],u)=>(u?i.lineTo:i.moveTo).call(i,n+c*r,a-d*r));i.stroke(),n+=l.w*r}}var n1=12,He={},za=[],Bd=null,Ds={},Jr=null;function zd(e,t){let i=new Ct(new jt,t);return i.name=e,fr.add(i),He[e]=i,i}function ka(e,t,i,r,a){let s=[];for(let o=0;o<i.length;o+=3)r(o)&&s.push(i[o],i[o+1],i[o+2]);let n=new jt;return n.setAttribute("position",new Xt(e,3)),n.setAttribute("normal",new Xt(t,3)),a&&n.setAttribute("uv",new Xt(a,2)),n.setIndex(s),n.computeBoundingSphere(),n}var kd=14;function Vd(e,t,i){let r=Array.from(e.P),a=Array.from(e.N),s=Array.from(e.I),n=-1e9;for(let h=1;h<r.length;h+=3)n=Math.max(n,r[h]);let o=n-t;for(let h=0;h<12;h++){let c=new Map,d=(g,_)=>{let p=g<_?g+"_"+_:_+"_"+g;if(c.has(p))return;let f=r[g*3],y=r[g*3+1],b=r[g*3+2],S=r[_*3],T=r[_*3+1],A=r[_*3+2];if(Math.max(y,T)<o||Math.hypot(f-S,y-T,b-A)<=i)return;let v=r.length/3;r.push((f+S)/2,(y+T)/2,(b+A)/2);let E=a[g*3]+a[_*3],N=a[g*3+1]+a[_*3+1],k=a[g*3+2]+a[_*3+2],C=Math.hypot(E,N,k)||1;a.push(E/C,N/C,k/C),c.set(p,v)};for(let g=0;g<s.length;g+=3){let _=s[g],p=s[g+1],f=s[g+2];d(_,p),d(p,f),d(f,_)}if(!c.size)break;let u=(g,_)=>c.get(g<_?g+"_"+_:_+"_"+g),m=[];for(let g=0;g<s.length;g+=3){let _=[s[g],s[g+1],s[g+2]],p=[u(_[0],_[1]),u(_[1],_[2]),u(_[2],_[0])],f=p.filter(E=>E!==void 0).length;if(!f){m.push(_[0],_[1],_[2]);continue}if(f===3){m.push(_[0],p[0],p[2],p[0],_[1],p[1],p[2],p[1],_[2],p[0],p[1],p[2]);continue}let y=f===1?p.findIndex(E=>E!==void 0):p[0]===void 0?1:p[1]===void 0?2:0,b=_[y],S=_[(y+1)%3],T=_[(y+2)%3],A=p[y],v=p[(y+1)%3];f===1?m.push(b,A,T,A,S,T):m.push(b,A,T,A,S,v,A,v,T)}s=m}let l=r.length/3;return{P:new Float32Array(r),N:new Float32Array(a),I:l>65535?new Uint32Array(s):new Uint16Array(s),n:l}}async function xh(e){let t=oe.shapes[e].k;return Ds[t]?Ds[t]:Ds[t]=(async()=>{let i=Bd[t],r=Rs[t],[a,s]=await Promise.all([fetch("geo/"+i.file).then(p=>p.arrayBuffer()),fetch(`geo/${t}_cav.bin`).then(p=>p.arrayBuffer())]),n={};for(let[p,f]of Object.entries(i.parts)){let y=new Int16Array(a,f.p,f.n*3),b=new Int8Array(a,f.nm,f.n*3),S=new Float32Array(f.n*3),T=new Float32Array(f.n*3);for(let A=0;A<f.n*3;A++)S[A]=y[A]/100,T[A]=b[A]/127;n[p]={P:S,N:T,I:f.it==="u16"?new Uint16Array(a,f.ix,f.i):new Uint32Array(a,f.ix,f.i),n:f.n}}{let p=i.parts.bottom.bbox[1][1];for(let f of Object.keys(n))if(/^h[12]_/.test(f)){let y=n[f].P;for(let b=1;b<y.length;b+=3)y[b]<p&&(y[b]=p)}}for(let p of Object.keys(n))/^h[12]_/.test(p)&&(n[p]=Vd(Vd(n[p],kd+2,.9),4.5,.25));for(let p of Object.keys(n))if(/^h[12]_/.test(p)){let f=n[p].P,y=p[1]==="1"?-1:1;for(let b=2;b<f.length;b+=3)Math.abs(f[b])<.03&&(f[b]=y*.08)}let o=(p,f,y)=>{let b=p.I;return(p.N[b[f]*3+y]+p.N[b[f+1]*3+y]+p.N[b[f+2]*3+y])/3},l={meta:r,W:{}};for(let p of["MIN","MED","MAX"]){let f=n["blade_"+p],y=f.n,b=new Float32Array(y*2),S=new Float32Array(y*2);for(let A=0;A<y;A++){let v=f.P[A*3],E=f.P[A*3+1],N=f.P[A*3+2];b[A*2]=v,b[A*2+1]=E,S[A*2]=Math.atan2(v,E-130)*92,S[A*2+1]=N}let T={bladeFront:ka(f.P,f.N,f.I,A=>o(f,A,2)>.55,b),bladeBack:ka(f.P,f.N,f.I,A=>o(f,A,2)<-.55,b),bladeEdge:ka(f.P,f.N,f.I,A=>Math.abs(o(f,A,2))<=.55,S)};for(let[A,v]of[["h1","shellFront"],["h2","shellBack"]]){let E=n[`${A}_${p}`];T[v]=ka(E.P,E.N,E.I,()=>!0);let N=r.cav[`${A}_${p}`];if(N){let k=new Uint32Array(s,N[0],N[1]),C=new jt;C.setAttribute("position",new Xt(E.P,3)),C.setAttribute("normal",new Xt(E.N,3)),C.setIndex(new Xt(k,1)),T[v+"Cav"]=C}}{let A=r.cav["blade_"+p];if(A&&A[1]){let v=new jt;v.setAttribute("position",new Xt(f.P,3)),v.setAttribute("normal",new Xt(f.N,3)),v.setIndex(new Xt(new Uint32Array(s,A[0],A[1]),1)),T.bladeCav=v}}l.W[p]=T}let h=n.bottom,c=new Float32Array(h.n*2);for(let p=0;p<h.n;p++)c[p*2]=h.P[p*3],c[p*2+1]=h.P[p*3+2];l.butt=ka(h.P,h.N,h.I,p=>o(h,p,1)<-.6,c),l.capSide=ka(h.P,h.N,h.I,p=>o(h,p,1)>=-.6);{let p=0,f=1e9;for(let A=0;A<h.n;A++){let v=h.P[A*3],E=h.P[A*3+1],N=h.P[A*3+2],k=Math.hypot(v,N);Math.abs(h.N[A*3+1])<.3&&k<10&&E>.5&&(p=Math.max(p,k)),k<10.5&&h.N[A*3+1]<-.6&&(f=Math.min(f,E))}let y=p||7.67,b=new Sm(y+.02,96);b.rotateX(Math.PI/2),b.translate(0,(f<1e8?f:0)-.01,0);let S=b.attributes.uv,T=b.attributes.position;for(let A=0;A<T.count;A++)S.setXY(A,T.getX(A)/(2*y)+.5,T.getZ(A)/(2*y)+.5);l.medal=b}let d=n.blade_MAX,u=new Array(720).fill(null);for(let p=0;p<d.n;p++){if(d.P[p*3+2]<2.9)continue;let f=d.P[p*3],y=d.P[p*3+1],b=Math.atan2(f,y-130),S=Math.hypot(f,y-130),T=Math.min(719,Math.floor((b+Math.PI)/(2*Math.PI)*720));(!u[T]||u[T][2]<S)&&(u[T]=[f,y,S])}l.outline=u.filter(Boolean).map(([p,f])=>[p,f]);let m=0,g=0,_=n.h1_MAX;for(let p=0;p<_.n;p++){let f=_.P[p*3+1];m=Math.max(m,Math.abs(_.P[p*3])),Math.abs(f-37)<3&&(g=Math.max(g,_.P[p*3+2]))}return l.half=m,l.zTop=g,Ds[t].done=l,l})()}function o1(){for(let e of["bladeFront","bladeBack","bladeEdge","shellFront","shellBack","butt","capSide","medal"])zd(e,Ls);He.medal.material=Pd,He.bladeFront.material=Yr,He.bladeBack.material=Cs,He.bladeEdge.material=Ls,He.butt.material=Ps,He.shellFront.material=xi,He.shellBack.material=Mi,He.capSide.material=Fa;for(let e of["cavF","cavB","cavBl"]){let t=zd(e,e1);t.visible=!1,t.renderOrder=2}}var Gd="";async function Hd(e){let t=await xh(e.shape);Jr=t;let i=oe.core[e.core].w,r=t.W[i];for(let a of["bladeFront","bladeBack","bladeEdge","shellFront","shellBack"])He[a].geometry=r[a];He.cavF.geometry=r.shellFrontCav||new jt,He.cavB.geometry=r.shellBackCav||new jt,He.cavBl.geometry=r.bladeCav||new jt,He.butt.geometry=t.butt,He.capSide.geometry=t.capSide,He.medal.geometry=t.medal,Gd!==e.shape&&(Gd=e.shape,za=t.outline,jn.uFoot.value.set(t.meta.foot),jn.uHTop.value=t.meta.top,xi.userData.u.uHalf.value=Mi.userData.u.uHalf.value=t.half,Ah(),l1(),ta.forEach(a=>{a.z&&(a.p[2]=a.z*t.zTop),a.pen&&(a.p[1]=e.shape==="Penhold"?a.pen:a.std)})),Ri=!0,mt()}var gr=null;function l1(){gr&&(fr.remove(gr),gr=null);let e={};{let o=He.shellFront.geometry.attributes.position;for(let l=0;l<o.count;l++){let h=o.getZ(l);if(Math.abs(h-3)>.3)continue;let c=Math.round(o.getY(l));e[c]=Math.max(e[c]||0,Math.abs(o.getX(l)))}}let t=Object.keys(e).map(Number).sort((o,l)=>o-l);if(t.length<3)return;let i=t.map(o=>new ue(e[o]+.4,o)).concat(t.slice().reverse().map(o=>new ue(-e[o]-.4,o))),r=new Rn(i);new bu(r).translate(0,0,3);let a=new bu(r);a.translate(0,0,-3);let s=a.index.array;for(let o=0;o<s.length;o+=3){let l=s[o+1];s[o+1]=s[o+2],s[o+2]=l}let n=a.attributes.normal;for(let o=0;o<n.count;o++)n.setZ(o,-1);gr=new Yi;for(let o of["shellFront","shellBack","butt","capSide"])gr.add(new xm(new ym(He[o].geometry,35),QM));gr.visible=Gt,fr.add(gr)}function h1(){let e=[];for(let t of oe.rules)t.test(z)&&(e.push(t.why),z[t.field]=t.fallback);return e}function Mh(e){let t=mr(e),i=Jr?Jr.half:15,r=-t.reduce((s,n)=>s+n[1],0)/2,a=0;return t.forEach(([s,n],o)=>{let l=r,h=r+n;r=h,o===0&&(l=-i),o===t.length-1&&(h=i),a+=Math.max(0,Math.min(h,i)-Math.max(l,-i))*oe.woods[s].rho}),a/(2*i)}function c1(e){return Rs[oe.shapes[e.shape].k].vol[oe.core[e.core].w]}function u1(e){return Rs[oe.shapes[e.shape].k].vol.cap}function d1(e){let t=[];return mr(e).forEach(([i])=>{let r=oe.woods[i].n.replace(" veneer","");t.includes(r)||t.push(r)}),t.join(" \xB7 ")}var Ti={_about:"RESONANT configurator data. Edited in admin.html. Prices in CHF, densities in kg/m3, volumes in mm3, weights in g.",currency:"CHF",basePrice:{"OPUS 1":189,PALIS:169,"WAVE C":179,"PULSE C":199,"ARION IN":209,"ARION OUT":209,"ZERION IN":219,"ZERION OUT":219},surcharge:{individual:50,stripes:30,stripesPremium:50,stripesPremiumWoods:["boxwood","ebony"]},handleTiers:[{name:"Standard",price:0,woods:["saraifo","cherry","hornbeam","oak"]},{name:"Selection",price:20,woods:["walnut","maple","pearwood","plumwood","zebrano","padauk"]},{name:"Premium",price:50,woods:["boxwood"]}],optionPrice:{core:{solid:0,medium:0,light:0},finish:{untreated:0,oiled:0},label:0,flag:0,engraving:0,inlay:0},stock:{design:"saraifo",core:"light",finish:"oiled",label:!0,flag:!0,flagC:"f00",engr:"",cap:"ebony",inlay:"saraifo"},density:{handle:{boxwood:1033.2,saraifo:998.7,padauk:800.2,hornbeam:754.7,oak:716.4,plumwood:702.9,zebrano:681.4,pearwood:675.1,walnut:578.1,maple:527.9,cherry:512},cap:{ebony:1337.3,bowwood:1033.2,padauk:800.2,hornbeam:754.7}},weight:{handleVolume:{Flared:{MIN:12801.1,MED:16186.3,MAX:20395.6},Straight:{MIN:11985.2,MED:16090.3,MAX:19113.9},Anatomic:{MIN:12546.8,MED:17117.3,MAX:20069.2},Penhold:{MIN:9523.4,MED:12846,MAX:16307.2}},buttVolume:{Flared:2735.5,Straight:1847.3,Anatomic:2539.4,Penhold:2186.3},blade:{"OPUS 1":{Flared:{MIN:62.61,MED:64.43,MAX:66.01},Straight:{MIN:62.51,MED:64.76,MAX:66.12},Anatomic:{MIN:62.51,MED:64.76,MAX:65.91},Penhold:{MIN:62.5,MED:64.22,MAX:65.03}},PALIS:{Flared:{MIN:62.51,MED:64.33,MAX:65.9},Straight:{MIN:62.41,MED:64.66,MAX:66.02},Anatomic:{MIN:62.41,MED:64.66,MAX:65.81},Penhold:{MIN:62.4,MED:64.12,MAX:64.93}},"WAVE C":{Flared:{MIN:69.34,MED:71.36,MAX:73.11},Straight:{MIN:69.23,MED:71.73,MAX:73.24},Anatomic:{MIN:69.23,MED:71.72,MAX:73},Penhold:{MIN:69.22,MED:71.13,MAX:72.02}},"PULSE C":{Flared:{MIN:62.1,MED:63.91,MAX:65.47},Straight:{MIN:62,MED:64.24,MAX:65.59},Anatomic:{MIN:62.01,MED:64.24,MAX:65.38},Penhold:{MIN:62,MED:63.71,MAX:64.5}},"ARION IN":{Flared:{MIN:65.88,MED:67.79,MAX:69.45},Straight:{MIN:65.77,MED:68.14,MAX:69.58},Anatomic:{MIN:65.77,MED:68.14,MAX:69.35},Penhold:{MIN:65.76,MED:67.58,MAX:68.42}},"ARION OUT":{Flared:{MIN:67.42,MED:69.38,MAX:71.08},Straight:{MIN:67.31,MED:69.74,MAX:71.2},Anatomic:{MIN:67.31,MED:69.73,MAX:70.97},Penhold:{MIN:67.3,MED:69.16,MAX:70.02}},"ZERION IN":{Flared:{MIN:69.61,MED:71.63,MAX:73.39},Straight:{MIN:69.5,MED:72,MAX:73.52},Anatomic:{MIN:69.5,MED:72,MAX:73.28},Penhold:{MIN:69.49,MED:71.4,MAX:72.3}},"ZERION OUT":{Flared:{MIN:69.84,MED:71.87,MAX:73.63},Straight:{MIN:69.73,MED:72.25,MAX:73.76},Anatomic:{MIN:69.73,MED:72.24,MAX:73.52},Penhold:{MIN:69.72,MED:71.64,MAX:72.54}}},label:2.2,flag:0,finishOil:0}};function p1(e){Ti=e,oe.currency=(e.currency||"CHF")+" ";for(let[i,r]of Object.entries(oe.models))e.basePrice[i]!=null&&(r.price=+e.basePrice[i]);for(let[i,r]of Object.entries(oe.woods)){let a=e.density.handle[i]||r.stripeOnly&&e.density.cap[i];a&&(r.rho=a/1e3)}for(let[i,r]of Object.entries(oe.caps))e.density.cap[i]&&(r.rho=e.density.cap[i]/1e3);let t=e.optionPrice||{};for(let[i,r]of Object.entries(oe.core))r.price=+((t.core||{})[i]||0);for(let[i,r]of Object.entries(oe.finish))r.price=+((t.finish||{})[i]||0);oe.label.price=+(t.label||0),oe.flag.price=+(t.flag||0),oe.engr.price=+(t.engraving||0),oe.inlay.price=+(t.inlay||0),oe.label.w=+(e.weight.label||0),oe.flag.w=+(e.weight.flag||0),oe.finish.oiled.w=+(e.weight.finishOil||0);for(let[i,r]of Object.entries(oe.designs))r.price=i==="custom"?+e.surcharge.stripes:+jd(i).price;for(let[i,r]of Object.entries(e.woodText||{})){let a=oe.woods[i],s=oe.caps[i==="boxwood"?"bowwood":i];if(r){if(a){let n=a.n,o=a.d;r.n&&(a.n=r.n),r.d&&(a.d=r.d);let l=oe.designs[i];l&&(l.name=a.n,l.sub=a.d.replace(" \xB7 also as veneer","")),window.RSN_ADD&&(r.nDe&&window.RSN_ADD(a.n,r.nDe),r.dDe&&(window.RSN_ADD(a.d,r.dDe),window.RSN_ADD(a.d.replace(" \xB7 also as veneer",""),r.dDe)))}s&&r.n&&(s.n=r.n,window.RSN_ADD&&r.nDe&&window.RSN_ADD(r.n,r.nDe))}}}var Sh=e=>oe.core[e.core].w;function yh(e){return 2*+Ti.weight.handleVolume[e.shape][Sh(e)]}function Wd(e){let t=Ti.weight,i=t.bladeModel&&t.bladeModel[e.model];return i&&+i.volume>0&&+i.density>0?(+i.volume-+(((t.bladeCavity||{})[e.shape]||{})[Sh(e)]||0))*+i.density:+t.blade[e.model][e.shape][Sh(e)]}function Xd(e){return+Ti.weight.buttVolume[e.shape]*oe.caps[e.cap].rho*1e3/1e6}function jd(e){return(Ti.handleTiers||[]).find(t=>t.woods.includes(e))||{name:"",price:0}}function f1(e){let t=Ti.stock||{};if(e.design==="custom")return!0;for(let i of["design","core","finish","cap","inlay"])if(t[i]!=null&&e[i]!==t[i])return!0;return!!(!!e.label!=!!t.label||!!e.flag!=!!t.flag||e.flag&&t.flagC&&e.flagC!==t.flagC||(e.engr||"")!==(t.engr||""))}function m1(){let e=oe.models[z.model],t=oe.designs[z.design],i=oe.core[z.core],r=oe.finish[z.finish],a=c1(z),s=Mh(z),n=u1(z),o=[],l=yh(z),h=0,c="";if(z.design==="custom"){let u=Ti.surcharge.stripesPremiumWoods||[],m=mr(z).some(([g])=>u.includes(g));h=m?+Ti.surcharge.stripesPremium:+Ti.surcharge.stripes,c=m?"custom stripes with premium wood":"custom stripes"}else{let u=jd(z.design);h=+u.price,c=u.name?u.name+" wood":""}o.push({n:`${z.model} \xB7 ${e.cls} \xB7 size ${e.size}`,p:e.price,w:Wd(z),info:"blade"}),o.push({n:`Handle: ${z.shape} \xB7 ${t.name}`,p:h,w:l*s*1e3/1e6,info:`${c?c+" \xB7 ":""}${d1(z)} \xB7 ${(l/1e3).toFixed(1)} cm\xB3 \xD7 ${s.toFixed(2)} g/cm\xB3`}),o.push({n:`Inside: ${i.name}`,p:i.price,w:0,info:i.sub});let d=oe.caps[z.cap];return o.push({n:`End cap: ${d.n} with medallion`,p:0,w:Xd(z),info:`${(+Ti.weight.buttVolume[z.shape]/1e3).toFixed(2)} cm\xB3 \xD7 ${d.rho.toFixed(2)} g/cm\xB3`}),o.push({n:`Inlay between the shells: ${Ed(z.inlay)}`,p:oe.inlay.price,w:0,info:"1 mm wood strip"}),o.push({n:`Finish: ${r.name}`,p:r.price,w:r.w}),z.label&&o.push({n:`Model label (${z.model} \xB7 ${e.cls})`,p:oe.label.price,w:oe.label.w}),z.flag&&o.push({n:`Flag: ${oe.flags[z.flagC]}`,p:oe.flag.price,w:oe.flag.w}),z.engr&&o.push({n:`Engraving \u201C${z.engr}\u201D`,p:oe.engr.price,w:0}),f1(z)&&o.push({n:"Individual manufacturing",p:+Ti.surcharge.individual,w:0,info:"your blade differs from the stock configuration"}),o}var Kr=e=>oe.currency+e.toLocaleString("de-CH");function Is(){let e=m1();return{L:e,P:e.reduce((t,i)=>t+i.p,0),W:e.reduce((t,i)=>t+i.w,0)}}function g1(e){let t={...z};Object.assign(z,e);let i=Is();return Object.assign(z,t),i}function Va(e){let t=Rs[oe.shapes[e.shape].k],i=oe.core[e.core].w,r=Wd(e),a=yh(e)*Mh(e)*1e3/1e6,s=Xd(e),n=(e.label?oe.label.w:0)+(e.flag?oe.flag.w:0);return(r*t.cg.blade+a*t.cg[i]+s*2+n*35)/(r+a+s+n)}var v1=()=>Va({...z,design:"saraifo",core:"solid",label:!0,flag:!0,finish:"untreated"}),$r=!1,Ai=null,qd=0,di=0,Kn=!1;function Us(e){let t=0;for(let[i,r]of za)Math.abs(r-e)<2&&(t=Math.max(t,Math.abs(i)));return t||20}function _1(){let e=new ms(1,.7,7.4);Ai=new Ct(e,new Dl({color:14836491,transparent:!0,opacity:.95,toneMapped:!1})),Ai.visible=!1,Ai.renderOrder=3,fr.add(Ai)}function x1(e){qd=e,di||(di=e),mt()}function Ga(e){Kn=e,document.querySelector("#balTag")?.classList.toggle("on",e),mt()}function M1(e){if(!Ai)return!1;let t=di;return di+=(qd-di)*Math.min(1,e/160),Ai.position.set(0,di,0),Ai.scale.x=Us(di)*2+1.2,Ai.visible=Kn&&_t<.01,Math.abs(t-di)>.01}var Gt=!1,Eh=!1,Ui=new Map;function Yd(e){let t=mr(e),i=gh(e),r=i+JSON.stringify(t);if(Ui.has(r))return Ui.get(r);if(!YM(t.map(s=>s[0]),i))return Od(t.map(s=>s[0]),i).then(()=>{$n(z),mt()}),Ui.get("last")||null;let a={};for(let s of["f","b"]){let n=document.createElement("canvas");n.width=fh,n.height=Yn,JM(n,t,s,i),a[s]=ph(n),a[s].wrapS=a[s].wrapT=yi}if(Ui.set(r,a),Ui.set("last",a),Ui.size>8){let s=[...Ui.keys()].find(o=>o!=="last"&&Ui.get(o)!==a),n=Ui.get(s);Ui.delete(s),[...Ui.values()].includes(n)||(n.f.dispose(),n.b.dispose())}return a}var Zd={};function bh(e,t){let i=e+t;return Zd[i]||(Zd[i]=ui(`tex/w_${e}_${t}f.jpg`))}function $n(e){let t=Yd(e),i=mr(e),r=gh(e),a=e.inlay||"hornbeam",s=!!oe.caps[a];[["sideL","uSideL",bh(i[0][0],r)],["sideR","uSideR",bh(i[i.length-1][0],r)],["inlay","uInlay",s?uh(a):bh(a,r)]].forEach(([_,p,f])=>jr(_,f,y=>{xi.userData.u[p].value=y,Mi.userData.u[p].value=y,p==="uInlay"&&(xi.userData.u.uInlayCap.value=Mi.userData.u.uInlayCap.value=s?1:0)}));let n=!1;try{n=_t>.001||Si>.001}catch{}xi.userData.u.uInlayOn.value=Mi.userData.u.uInlayOn.value=n?0:1,t&&(xi.userData.u.uTop.value=t.f,Mi.userData.u.uTop.value=t.f),jr("edge",qn(e.model),_=>{Ls.map=_}),jr("edgeX",qn(e.model,"x"),_=>{Ls.userData.u.uEdgeX.value=_}),jr("butt",Nd(e.cap),_=>{Ps.map=_}),jr("capSide",uh(e.cap),_=>{Fa.userData.u.uTop.value=_}),jr("faceF",Oa(e.model,e.shape,"f"),_=>{Yr.map=_}),jr("faceB",Oa(e.model,e.shape,"b"),_=>{Cs.map=_});let o=xi.userData.u,l=Mi.userData.u,h=e.shape==="Penhold",c=[...h?vt.labelPen:vt.label];o.uDec.value=r1(e.model),o.uDecBox.value.set(...c),o.uDecOn.value=e.label?1:0;let d=[...vt.flag];h&&(d[2]-=5,d[3]-=5),l.uDec.value=i1(e.flagC),l.uDecBox.value.set(...d),l.uDecOn.value=e.flag?1:0;let u=e.finish==="oiled"?1:0;for(let _ of qM)_.userData.u.uOil.value=0,_.clearcoat=u?.22:.001;xi.roughness=Mi.roughness=u?.42:.6,Fa.roughness=dh.roughness=u?.45:.62,Ps.userData.u.uOilK.value=.4,dh.userData.u.uOilK.value=.45;let m=Yr.userData.u,g=sh?sh[oe.models[e.model].tex][h?"pen":"std"].front.serial:{x_mm:14.5,y_mm:117.5,w_mm:22.8};m.uEng.value=a1(e.engr),m.uEngOn.value=1,pr&&(Jn=.86*g.w_mm/Fd(Sd)*pr.above),Jd(),x1(Va(e))}function Jd(){if(!Jr||!za.length)return;let e=Jr.meta.top+10+Jn/2,t=Us(e)-20;Yr.userData.u.uEngBox.value.set(t+.3-70,t+.3,e-3.75,e+3.75);try{let i=ta.find(r=>r.id==="serial");i&&(i.p=[t-12,e,3])}catch{}mt()}function Qt(e={}){let t=h1();$n(z),Hd(z).then(()=>{if(At?At.model!==z.model||At.shape!==z.shape:Lt>0||_t>0){let i=Lt>0||_t>0;Ah(),i&&(to(),io(0),mt())}Jd(),pi(Gt),_p([],{quiet:!0})}),pi(Gt),Ri=!0,mt(),_p(t,e),$d()}function pi(e){e&&Lt>0&&(Lt=0,document.querySelector('[data-view="layers"]')?.classList.remove("on")),Gt=e;let t=e&&z.core!=="solid";if(!He.cavF)return;let i={shellFront:xi,shellBack:Mi,butt:Ps,capSide:Fa,medal:Pd};for(let[a,s]of Object.entries(i))He[a].material=e?$M:s;gr&&(gr.visible=e);let r=!1;try{r=Si>.3&&z.core!=="solid"}catch{}Eh=t,He.cavF.visible=He.cavB.visible=He.cavBl.visible=t&&_t<.001||r,document.querySelector('[data-view="xray"]')?.classList.toggle("on",e);{let a=document.querySelector("#xLegend");a&&(a.hidden=!e,a.querySelector("#xlSolid").hidden=z.core!=="solid")}Ri=!0,mt()}var Ha=Object.fromEntries(Object.entries(oe.models).map(([e,t])=>[e,t.k])),Kd={padauk:"p",walnut:"n",oak:"o",cherry:"c",pearwood:"e",plumwood:"u",zebrano:"z",hornbeam:"h",maple:"m",boxwood:"b",saraifo:"s",ebony:"y"};function Os(){let e=[...new TextEncoder().encode(z.engr)].map(r=>r.toString(16).padStart(2,"0")).join(""),t="k"+z.cap,i=z.design==="custom"?"c"+z.custom.map(([r,a])=>Kd[r]+Math.round(a*10)).join("x"):"c";return["cfg",Ha[z.model],z.shape.toLowerCase(),z.design,z.core,z.finish,z.label?"l1":"l0",z.flag?"f"+z.flagC:"f0","e"+e,i,t,"i"+z.inlay].join("-")}function $d(){try{history.replaceState(null,"",location.pathname+location.search+"#"+Os())}catch{}try{window.top!==window&&window.top.history.replaceState(null,"",window.top.location.pathname+window.top.location.search+"#"+Os())}catch{}}function S1(){let e=location.href;try{window.top!==window&&(e=window.top.location.href)}catch{}return e.split("#")[0]+"#"+Os()}function Qd(){let e=(location.hash||"").slice(1).split("-");if(e[0]!=="cfg"||e.length<9)return;let t=Object.entries(Ha).find(([,r])=>r===e[1]);t&&(z.model=t[0]);let i=Object.keys(oe.shapes).find(r=>r.toLowerCase()===e[2]);i&&(z.shape=i),oe.designs[e[3]]&&(z.design=e[3]),oe.core[e[4]]&&(z.core=e[4]),oe.finish[e[5]]&&(z.finish=e[5]),z.label=e[6]==="l1",z.flag=e[7]!=="f0",z.flag&&oe.flags[e[7].slice(1)]&&(z.flagC=e[7].slice(1));try{let r=e[8].slice(1);z.engr=new TextDecoder().decode(new Uint8Array((r.match(/../g)||[]).map(a=>parseInt(a,16)))).slice(0,12)}catch{z.engr=""}if(e[10]&&oe.caps[e[10].slice(1)]&&(z.cap=e[10].slice(1)),e[11]&&yd().includes(e[11].slice(1))&&(z.inlay=e[11].slice(1)),e[9]&&e[9].length>1){let r=Object.fromEntries(Object.entries(Kd).map(([s,n])=>[n,s])),a=e[9].slice(1).split("x").map(s=>[r[s[0]],Math.min(40,(+s.slice(1)||0)/10)]).filter(([s,n])=>s&&n>0);a.length>=2&&(z.custom=a.slice(0,9),Ih())}return!0}var ni={w:420,h:420,cam:330,blur:2.8,dark:1.2,opacity:.5},Fs=new Ei(512,512),wh=new Ei(512,512);Fs.texture.generateMipmaps=wh.texture.generateMipmaps=!1;var Bs=new Yi;Bs.position.y=-152,Yt.add(Bs);var er=new Ct(new Pn(ni.w,ni.h).rotateX(Math.PI/2),new Dl({map:Fs.texture,opacity:ni.opacity,transparent:!0,depthWrite:!1,toneMapped:!1}));er.scale.y=-1,er.renderOrder=-1,Bs.add(er);var Lr=new Ct(new Pn(ni.w,ni.h).rotateX(Math.PI/2));Lr.visible=!1,Bs.add(Lr);var zs=new Yl(-ni.w/2,ni.w/2,ni.h/2,-ni.h/2,0,ni.cam);zs.rotation.x=Math.PI/2,Bs.add(zs);var Wa=new Au;Wa.userData.dark={value:ni.dark},Wa.onBeforeCompile=e=>{e.uniforms.darkness=Wa.userData.dark,e.fragmentShader=`uniform float darkness;
`+e.fragmentShader.replace("gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );","gl_FragColor = vec4( vec3( 0.07,0.05,0.04 ), pow(1.0 - fragCoordZ, 1.6) * darkness );")},Wa.depthTest=Wa.depthWrite=!1;var Qn=new dr(NM);Qn.depthTest=!1;var eo=new dr(DM);eo.depthTest=!1;function ep(e){Lr.visible=!0,Lr.material=Qn,Qn.uniforms.tDiffuse.value=Fs.texture,Qn.uniforms.h.value=e/256,$e.setRenderTarget(wh),$e.render(Lr,zs),Lr.material=eo,eo.uniforms.tDiffuse.value=wh.texture,eo.uniforms.v.value=e/256,$e.setRenderTarget(Fs),$e.render(Lr,zs),Lr.visible=!1}var Ri=!0;function y1(){er.visible=!1,Gn.visible=Hn.visible=!1,Yt.overrideMaterial=Wa;let e=$e.getClearAlpha();$e.setClearAlpha(0),$e.setRenderTarget(Fs),$e.clear(),$e.render(Yt,zs),Yt.overrideMaterial=null,ep(ni.blur),ep(ni.blur*.4),$e.setRenderTarget(null),$e.setClearAlpha(e),er.visible=!0,Gn.visible=Hn.visible=!0,Ri=!1}var At=null,_t=0,Lt=0,Th=900,tp=document.getElementById("labs");function Ah(){if(At){for(let e of At.plies)Xr.remove(e),e.geometry.dispose();At.labels.forEach(e=>e.remove()),At=null}}function to(){At={plies:[],labels:[]};let e=Oa(z.model,z.shape,"f"),t=Oa(z.model,z.shape,"b"),i=new Rn(za.map(([c,d])=>new ue(c,d))),r={faceF:e,faceB:t},a=(c,d)=>{let u=c.replace(" 90\xB0","").toLowerCase().replace(/[ -]/g,"_"),m=ui(`tex/ply_${u}.jpg`+(d?"#x":""),{wrap:/carbon/.test(u)?ts:ar});return m.repeat.set(1/80,1/120),d&&(m.center.set(.5,.5),m.rotation=Math.PI/2),m},s=(c,d)=>{let u=c.replace(" 90\xB0",""),m=u.toLowerCase().replace(/[ -]/g,"_"),g=ui(`tex/edw_${m}_l.jpg`,{wrap:ar}),_=ui(`tex/edw_${m}_e.jpg`,{wrap:ar}),p=d==="cross",f=qr({map:p?_:g,roughness:.85},{grade:!1,bump:.4,grain:!0});return f.userData.u.uEdgeX.value=p?g:_,f},n=bd(z.model),o=OM(z.model),l=6/o,h=3;At.model=z.model,At.shape=z.shape,n.map(([c,d,u,m])=>({n:c,t:d.toFixed(2)+" mm",mm:d,kind:u,tex:u==="face"?m==="B"?"faceB":"faceF":u})).forEach((c,d)=>{let u=c.mm*l,m=new eg(i,{depth:u,bevelEnabled:!1,curveSegments:1}),g=c.kind==="face"?r[c.tex]:a(c.n,c.kind==="cross"),_;c.tex==="faceF"||c.tex==="faceB"?_=c.tex==="faceF"?Yr:Cs:_=new Nn({map:g,roughness:.8});{let b=m.attributes.position,S=m.attributes.normal,T=m.attributes.uv;for(let A=0;A<b.count;A++)Math.abs(S.getZ(A))<.5&&T.setXY(A,Math.atan2(b.getX(A),b.getY(A)-130)*92/30,b.getZ(A)/3.75)}let p=s(c.n,c.kind),f=new Ct(m,[_,p]);h-=u,f.userData.z0=h,f.userData.i=d,f.position.z=f.userData.z0,Xr.add(f),At.plies.push(f);let y=document.createElement("div");y.className="lab",y.innerHTML=`<i>${d+1}</i><b>${c.n}</b>`,tp.appendChild(y),At.labels.push(y)}),Xr.visible=!1}function tr(e){za.length&&(e&&Gt&&pi(!1),At&&(At.model!==z.model||At.shape!==z.shape)&&Ah(),At||to(),Lt=e?1:0,mt(),document.querySelector('[data-view="layers"]')?.classList.toggle("on",e))}function io(e){if(!At){if(!(_t>0||Lt>0)||!za)return!1;to()}let t=_t;_t+=Math.sign(Lt-_t)*Math.min(Math.abs(Lt-_t),e/Th);let i=ks(_t),r=_t>.03,a=o=>ks(ri.clamp(_t*1.4-o*.065,0,1));Yr.userData.u.uFaceAO.value=Cs.userData.u.uFaceAO.value=1-ri.smoothstep(_t,0,.3),Xr.visible=r,xi.userData.u.uInlayOn.value=Mi.userData.u.uInlayOn.value=r||Si>.001?0:1;for(let o of["bladeFront","bladeBack","bladeEdge","cavF","cavB","cavBl"])He[o]&&(He[o].visible=o.startsWith("cav")?Eh&&!r||Si>.3&&z.core!=="solid":!r);let s=At.plies.length;At.plies.forEach((o,l)=>{let h=l-(s-1)/2,c=a(l);o.position.z=o.userData.z0-h*24*c,o.position.x=h*9*c});let n=ks(ri.clamp(_t*1.15,0,1));if(Si<.001){for(let o of["shellFront","cavF"])He[o]&&He[o].position.set(0,0,112*n);for(let o of["shellBack","cavB"])He[o]&&He[o].position.set(0,0,-112*n)}return He.butt&&(He.butt.visible=He.capSide.visible=He.medal.visible=!r),tp.classList.toggle("on",i>.85&&Lt===1),t!==_t}function E1(){if(!At||_t<.85||Lt!==1)return;let e=si.getBoundingClientRect(),t=-1e9;At.plies.forEach((i,r)=>{let a=new U(58+i.position.x,236,i.position.z+3);a.applyMatrix4(Xr.matrixWorld).project(Qe);let s=(1-a.y)/2*e.height;s=Math.max(s,t+27),t=s,At.labels[r].style.transform=`translate(${(a.x+1)/2*e.width}px, ${s}px)`})}var je={dist:600,pan:new ue,fz:0},Oi={x:0,y:0},fi={x:0,y:0},Pt=null,Pr=performance.now(),Nr=!0,Fi=!1;function mt(){Nr=!0}var Bi=new Map,Qr=null;si.addEventListener("pointerdown",e=>{si.setPointerCapture(e.pointerId),Bi.set(e.pointerId,{x:e.clientX,y:e.clientY,btn:e.button,shift:e.shiftKey}),Pt=null,Pr=performance.now(),fi.x=fi.y=0,ro(),Fi&&(Fi=!1,document.querySelector('[data-view="spin"]')?.classList.remove("on")),_r(),document.getElementById("hotCard")?.classList.remove("on"),Bi.size===2&&(Qr=rp())}),si.addEventListener("pointermove",e=>{let t=Bi.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Pr=performance.now(),Bi.size===1)t.btn===2||t.shift?np(i,r):(ap(i,r),fi.x=i,fi.y=r);else if(Bi.size===2&&Qr){let a=rp();op(a.cx,a.cy,Qr.d/a.d),np(a.cx-Qr.cx,a.cy-Qr.cy),Qr=a}});var ip=e=>{Bi.delete(e.pointerId),Bi.size<2&&(Qr=null)};si.addEventListener("pointerup",ip),si.addEventListener("pointercancel",ip),si.addEventListener("contextmenu",e=>e.preventDefault()),si.addEventListener("wheel",e=>{e.preventDefault(),Pt=null,Pr=performance.now(),op(e.clientX,e.clientY,Math.exp(e.deltaY*(e.deltaMode?.05:.0015)))},{passive:!1}),si.addEventListener("dblclick",()=>zi("front"));function rp(){let[e,t]=[...Bi.values()];return{d:Math.hypot(e.x-t.x,e.y-t.y),cx:(e.x+t.x)/2,cy:(e.y+t.y)/2}}var Xa=new Pi,Rh=new U;function ap(e,t){Xa.setFromAxisAngle(Rh.set(0,1,0),e*.0065),Bt.quaternion.premultiply(Xa),Xa.setFromAxisAngle(Rh.set(1,0,0),t*.0065),Bt.quaternion.premultiply(Xa),Ri=!0,mt()}function Ch(e,t){let i=e??qt.clientWidth,r=t??qt.clientHeight,a=Math.tan(ri.degToRad(Qe.fov/2)),s=330/780/(2*a*Math.max(1,r-Oi.y)/(r+Oi.y)),n=200/780/(2*a*Math.max(1,i-Oi.x)/(r+Oi.y));return Math.max(.85,s,n)}function sp(){return 2*(je.dist*Ch()-je.fz)*Math.tan(ri.degToRad(Qe.fov/2))/(qt.clientHeight+Oi.y)}function np(e,t){let i=sp();je.pan.x+=e*i,je.pan.y-=t*i,je.pan.clampLength(0,300),mt()}function op(e,t,i){let r=si.getBoundingClientRect(),a=sp(),s=(e-r.left-(r.width-Oi.x)/2)*a,n=-(t-r.top-(r.height-Oi.y)/2)*a,o=je.dist-je.fz,l=ri.clamp(o*i,32,1300),h=l/o;je.pan.x=s+(je.pan.x-s)*h,je.pan.y=n+(je.pan.y-n)*h,je.dist=je.fz+l,mt()}var Ht=(e,t,i)=>new Pi().setFromEuler(new qi(e,t,i,"YXZ")),vr={hero:{q:Ht(0,-Math.PI/4,0),d:760,f:[0,0,0],yaw:-Math.PI/4},front:{q:Ht(0,0,0),d:760,f:[0,0,0],yaw:0},back:{q:Ht(0,-Math.PI,0),d:760,f:[0,0,0],yaw:-Math.PI},edge:{q:Ht(0,-Math.PI/2,0),d:760,f:[0,0,0],yaw:-Math.PI/2},handle:{q:Ht(-.38,-.8,.22),d:300,f:[0,-84,0]},inlay:{q:Ht(-.22,-1.3,.12),d:230,f:[0,-80,0]},butt:{q:new Pi().setFromEuler(new qi(-Math.PI/2+.42,.36,0,"XYZ")),d:120,f:[0,-129,0]},engr:{q:Ht(-.12,-.18,0),d:150,f:[15,-16,0]},flag:{q:Ht(-.25,Math.PI+.45,.1),d:210,f:[0,-100,0]},label:{q:Ht(-.3,-.45,.12),d:230,f:[0,-92,0]},xray:{q:Ht(-.15,-.35,.05),d:300,f:[0,-86,0]},xrayView:{q:Ht(-.15,-.35,.05),d:300,f:[0,-86,0]},hollow:{q:Ht(-.2,-1.05,0),d:430,f:[0,-88,0]},balance:{q:Ht(-.1,-.3,.04),d:700,f:[0,-10,0]},layers:{q:Ht(-.28,-1,.06),d:1e3,f:[0,0,0]}},Si=0,ir=0;function ja(e){e&&(Lt>0&&tr(!1),Gt&&pi(!1),zt&&ea(!1)),ir=e?1:0,document.body.classList.toggle("apart",e),mt()}function b1(e){if(Si===ir)return!1;Si+=Math.sign(ir-Si)*Math.min(Math.abs(ir-Si),e/750);let t=ks(Si);He.shellFront.position.z=He.cavF.position.z=46*t,He.shellBack.position.z=He.cavB.position.z=-46*t;for(let r of["butt","capSide","medal"])He[r].position.y=-30*t;let i=Si>.3&&z.core!=="solid";return He.cavF.visible=He.cavB.visible=He.cavBl.visible=i||Eh&&_t<.001,xi.userData.u.uInlayOn.value=Mi.userData.u.uInlayOn.value=Si>.001?0:1,!0}function zi(e){if(e==="layers"){if(Gt&&Lt<1&&pi(!1),ir>0&&Lt<1&&ja(!1),tr(Lt<1),Lt<1){let i=vr.front;qa(i.q,i.d,i.f,950,i.yaw),ro();return}}else if(e==="xray"){if(!Gt&&Lt>0&&tr(!1),!Gt&&ir>0&&ja(!1),pi(!Gt),!Gt)return}else if(e==="ab"){ea(!zt);return}else if(e==="tour"){St?_r():Nh();return}else if(e==="spin"){Fi=!Fi,document.querySelector('[data-view="spin"]').classList.toggle("on",Fi),Pr=0;return}else Lt>0&&tr(!1);e==="hollow"?ja(!0):ir>0&&e!=="xray"&&ja(!1);let t=vr[e];t&&(Fi&&(Fi=!1,document.querySelector('[data-view="spin"]')?.classList.remove("on")),qa(t.q,t.d,t.f,950,t.yaw),ro(),document.querySelector(`.views [data-view="${e}"]`)?.classList.add("on"))}function qa(e,t,i,r=950,a){let s=e.clone(),n=new U(...i).applyQuaternion(s),o,l;if(a!==void 0){let h=new qi().setFromQuaternion(Bt.quaternion,"YXZ");if(Math.abs(h.x)<.06&&Math.abs(h.z)<.06){for(o=h.y;o>.05;)o-=2*Math.PI;for(;o<-Math.PI-.05;)o+=2*Math.PI;l=a}}Pt={y0:o,y1:l,t0:performance.now(),dur:r,q0:Bt.quaternion.clone(),q1:s,d0:je.dist,d1:t+n.z,p0:je.pan.clone(),p1:new ue(-n.x,-n.y),z0:je.fz,z1:n.z},fi.x=fi.y=0,Pr=performance.now(),mt()}function w1(e,t=[0,1,0],i=[-.22,.32,0]){let r=new U(...e).normalize(),a=new U(...t);Math.abs(a.dot(r))>.95&&(a=new U(0,0,1));let s=new U().crossVectors(a,r).normalize(),n=new U().crossVectors(r,s),o=new dt().makeBasis(s,n,r);return new Pi().setFromRotationMatrix(o).invert().premultiply(Ht(i[0],i[1],i[2]))}function ro(){document.querySelectorAll(".views button").forEach(e=>{["layers","xray","spin","ab"].includes(e.dataset.view)||e.classList.remove("on")})}var ks=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;function lp(){let e=qt.clientWidth,t=qt.clientHeight,i=$e.getPixelRatio();(si.width!==Math.round(e*i)||si.height!==Math.round(t*i))&&$e.setSize(e,t,!1);let r=innerWidth<860,a=0,s=r?Math.round(t*.06):60;(a!==Oi.x||s!==Oi.y||Qe.userData.w!==e||Qe.userData.h!==t)&&(Oi.x=a,Oi.y=s,Qe.userData.w=e,Qe.userData.h=t,Qe.aspect=(e+a)/(t+s),Qe.setViewOffset(e+a,t+s,a,s,e,t),Qe.updateProjectionMatrix(),mt())}var hp=performance.now();function cp(e){requestAnimationFrame(cp);let t=Math.min(400,e-hp),i=Math.min(50,t);if(hp=e,lp(),Pt){let n=Math.min(1,(e-Pt.t0)/Pt.dur),o=ks(n);Pt.y1!==void 0?Bt.quaternion.copy(Ht(0,ri.lerp(Pt.y0,Pt.y1,o),0)):Bt.quaternion.slerpQuaternions(Pt.q0,Pt.q1,o),je.dist=ri.lerp(Pt.d0,Pt.d1,o),je.pan.lerpVectors(Pt.p0,Pt.p1,o),je.fz=ri.lerp(Pt.z0,Pt.z1,o),Ri=!0,Nr=!0,n>=1&&(Pt=null)}else Bi.size===0&&(Math.abs(fi.x)>.05||Math.abs(fi.y)>.05)?(ap(fi.x,fi.y),fi.x*=.93,fi.y*=.93):Fi&&Bi.size===0&&e-Pr>1200&&(Xa.setFromAxisAngle(Rh.set(0,1,0),.006),Bt.quaternion.premultiply(Xa),Ri=!0,Nr=!0);if(io(t)&&(Ri=!0,Nr=!0),b1(t)&&(Ri=!0,Nr=!0),M1(i)&&(Nr=!0),!Nr)return;{let n=(1-ri.smoothstep(_t,0,.12))*(1-ri.smoothstep(Si,0,.25));for(let o of[xi,Mi])o.userData.u.uTr.value=n,o.userData.u.uTrTop.value=jn.uHTop.value}Wn.position.set(je.pan.x,je.pan.y,0);let r=.15,a=je.dist*Ch();Qe.position.set(0,Math.sin(r)*a,Math.cos(r)*a),Qe.lookAt(0,0,0);let s=new U(0,-1,0).applyQuaternion(Bt.quaternion);nh.intensity=ri.clamp(-s.y,0,1)*0+ri.clamp(s.z,0,1)*.35,er.material.opacity=ni.opacity*ri.smoothstep(je.dist,160,380)*(1-.6*_t),Ri&&er.material.opacity>.01&&y1(),zt?A1():$e.render(Yt,Qe),E1(),C1(),L1(),Nr=!1}var zt=null;function T1(){let e=qt.clientWidth,t=qt.clientHeight;return e<t*.9?[{x:0,y:t/2,w:e,h:t/2},{x:0,y:0,w:e,h:t/2}]:[{x:0,y:0,w:e/2,h:t},{x:e/2,y:0,w:e/2,h:t}]}function A1(){let e=T1(),t=qt.clientHeight;$e.setScissorTest(!0),[zt.A,z].forEach((i,r)=>{let a=e[r];$n(i),up(i),Ai&&(Ai.position.y=Va(i),Ai.scale.x=Us(Va(i))*2+1.2),Qe.clearViewOffset(),Qe.aspect=a.w/a.h,Qe.updateProjectionMatrix();let s=je.dist*Ch(a.w,a.h);Qe.position.set(0,Math.sin(.15)*s,Math.cos(.15)*s),Qe.lookAt(0,0,0),$e.setViewport(a.x,a.y,a.w,a.h),$e.setScissor(a.x,a.y,a.w,a.h),$e.render(Yt,Qe)}),$e.setScissorTest(!1),$e.setViewport(0,0,qt.clientWidth,t),$n(z),up(z),Qe.userData.w=-1}function up(e){let t=Ds[oe.shapes[e.shape].k];if(!t||!t.done)return;let i=t.done.W[oe.core[e.core].w];for(let r of["bladeFront","bladeBack","bladeEdge","shellFront","shellBack"])He[r].geometry=i[r];He.butt.geometry=t.done.butt,He.capSide.geometry=t.done.capSide,He.medal.geometry=t.done.medal}function dp(e){let t=g1(e);return`<b>${oe.designs[e.design].name}</b><span>${e.model} \xB7 ${e.shape} \xB7 ${oe.core[e.core].name} \xB7 ${e.finish}</span><em>${Kr(t.P)} \xB7 ${Math.round(t.W)} g \xB7 balance ${Math.round(Va(e))} mm</em>`}function ea(e){e&&!zt?(Gt&&pi(!1),tr(!1),_t=0,io(0),_r(),document.getElementById("hotCard")?.classList.remove("on"),zt={A:{...z,custom:z.custom.map(t=>[...t])}},Qt({quiet:!0}),zi("hero"),ki("A/B compare: A (left) stays as it is. Every change you make now goes to B (right). Then choose \u201CKeep A\u201D or \u201CKeep B\u201D.")):!e&&zt&&(zt=null,Qe.userData.w=-1,Qt({quiet:!0})),document.body.classList.toggle("ab",!!zt),document.querySelector('[data-view="ab"]')?.classList.toggle("on",!!zt),pp(),mt()}function pp(){if(!zt)return;let e=document.querySelector("#abA"),t=document.querySelector("#abB");e.innerHTML="<i>A</i><div>"+dp(zt.A)+'<button data-keep="A">Keep A</button></div>',t.innerHTML="<i>B</i><div>"+dp(z)+'<button data-keep="B">Keep B</button></div>';let i=qt.clientWidth<qt.clientHeight*.9;document.body.classList.toggle("ab-vert",i)}var ta=[{id:"medal",p:[0,0,0],n:[0,-1,0],up:[0,0,1],d:150,t:"RESONANT medallion",x:"Set flush into the end cap. Choose the wood of the end cap in step 2."},{id:"serial",p:[15,117.5,3],n:[0,0,1],d:215,t:"Serial number & engraving",x:"Every blade is laser-engraved with its own serial number. In step 4 you can add your name on the same line."},{id:"plies",p:[-74.5,172,0],n:[-1,0,0],up:[0,1,0],d:125,t:"Ply construction",x:"All plies of the blade show around the edge. Open \u201CLayers\u201D to see each ply and its material."},{id:"flare",p:[0,93,9.6],n:[0,.5,.86],d:185,t:"Handle shape",x:"Flared, Straight, Anatomic or Penhold: choose the shape that fits your grip."},{id:"label",p:[0,37,13.05],z:1,std:37,pen:31.4,n:[0,0,1],d:205,t:"Model sticker",x:"The blade name and its speed class, on the front of the handle.",when:e=>e.label},{id:"stripes",p:[0,64,13.05],z:1,n:[0,0,1],d:190,t:"Wood stripes",x:"With custom stripes you choose the wood and the width of every stripe.",when:e=>mr(e).length>1},{id:"flag",p:[.6,25.7,-13.05],z:-1,std:25.7,pen:20.7,n:[0,0,-1],d:175,t:"Flag badge",x:"On the back of the handle: the RESONANT badge or the flag of your country.",when:e=>e.flag},{id:"balance",p:[60,0,3],n:[0,0,1],d:520,t:"Balance point",x:"Calculated from the construction of blade and handle and the wood densities. A hollow handle or a different wood moves it.",bal:!0}],fp=document.getElementById("hots"),Lh=!1,mp={};ta.forEach((e,t)=>{let i=document.createElement("button");i.className="hot",i.innerHTML=`<i>${t+1}</i><span>${e.t}</span>`,i.addEventListener("click",r=>{r.stopPropagation(),_r(),ao(e)}),fp.appendChild(i),mp[e.id]=i});var rr=new U,gp=new U;function R1(e){return e.bal?[Us(di)+2,di,3]:e.p}function C1(){let e=Lh&&!zt&&_t<.01&&!Pt;if(fp.classList.toggle("on",e),!e)return;let t=si.getBoundingClientRect(),i=0;for(let r of ta){let a=mp[r.id];if(!(r.when&&!r.when(z))){i++;let o=a.firstChild;o&&o.textContent!==String(i)&&(o.textContent=String(i))}if(r.when&&!r.when(z)||r.bal&&!Kn||St&&St.list[St.i]!==r){a.hidden=!0;continue}rr.set(...R1(r)).applyMatrix4(fr.matrixWorld),gp.set(...r.n).applyQuaternion(Bt.quaternion);let s=Qe.position.clone().sub(rr).normalize(),n=gp.dot(s);rr.project(Qe),a.hidden=n<.18||Math.abs(rr.x)>.96||Math.abs(rr.y)>.96,a.style.transform=`translate(${(rr.x+1)/2*t.width}px, ${(1-rr.y)/2*t.height}px)`}}function ao(e){if(Lt>0&&tr(!1),Ga(!!e.bal||$r),e.bal)qa(Ht(-.12,-.25,0),560,[0,di-129,0]);else{let i=e.p;qa(w1(e.n,e.up),e.d,[i[0]-vt.center.x,i[1]-vt.center.y,i[2]-vt.center.z],1100)}let t=document.getElementById("hotCard");t.querySelector("b").textContent=e.t,t.querySelector("p").textContent=e.x,St||(t.querySelector("small").textContent="DETAIL"),t.classList.add("on"),ro()}var St=null;function Ph(e){if(!St)return;clearTimeout(St.t),St.i=(St.i+e+St.list.length)%St.list.length;let t=St.list[St.i];ao(t),document.querySelector("#hotCard small").textContent=`GUIDED TOUR \xB7 ${St.i+1} / ${St.list.length}`,St.t=setTimeout(()=>St&&St.i===St.list.length-1?(_r(),zi("front")):Ph(1),6e3)}function Nh(){let e=ta.filter(i=>!i.when||i.when(z));zt&&ea(!1),Lt>0&&tr(!1),Gt&&pi(!1),Fi&&(Fi=!1,document.querySelector('[data-view="spin"]')?.classList.remove("on")),St={list:e,i:-1,t:0},Lh=!0,document.body.classList.add("touring");let t=document.getElementById("tourBtn");t&&(t.lastChild.textContent="Stop tour"),Ph(1)}function _r(){if(!St)return;clearTimeout(St.t),St=null,Lh=!1,document.body.classList.remove("touring"),Ga($r);let e=document.getElementById("tourBtn");e&&(e.lastChild.textContent="Guided tour")}function L1(){let e=document.getElementById("balTag");if(!e)return;let t=Kn&&!zt&&_t<.01;if(e.classList.toggle("on",t),!t||!Ai)return;let i=si.getBoundingClientRect();rr.set(-Us(di)-3,di,0).applyMatrix4(fr.matrixWorld).project(Qe),e.style.transform=`translate(${(rr.x+1)/2*i.width}px, ${(1-rr.y)/2*i.height}px)`,e.querySelector("b").textContent=Math.round(di)+" mm"}function Dh({w:e,h:t,cam:i,bg:r=null,scale:a=1,keepView:s=!1,ss:n=1,raw:o=!1,noShadow:l=!1}){let h=Yt.background,c=$e.getPixelRatio(),d=new ue;$e.getSize(d);let u=er.visible;Yt.background=r?new Ze(r):null,(i||l)&&(er.visible=!1);let m=$e.getContext().getParameter($e.getContext().MAX_VIEWPORT_DIMS);for(;n>1&&(e*a*n>m[0]||t*a*n>m[1]);)n--;$e.setPixelRatio(a*n),$e.setSize(e,t,!1);let g=i||Qe;!i&&!s&&(Qe.aspect=e/t,Qe.clearViewOffset(),Qe.updateProjectionMatrix()),$e.render(Yt,g);let _;if(o){let p=document.createElement("canvas");p.width=Math.round(e*a*n),p.height=Math.round(t*a*n),p.getContext("2d").drawImage($e.domElement,0,0),_=p}else if(n>1){let p=document.createElement("canvas");p.width=Math.round(e*a),p.height=Math.round(t*a);let f=p.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high",f.drawImage($e.domElement,0,0,p.width,p.height),_=p.toDataURL("image/png")}else _=$e.domElement.toDataURL("image/png");return Yt.background=h,er.visible=u,$e.setPixelRatio(c),$e.setSize(d.x,d.y,!1),Qe.userData.w=-1,lp(),mt(),_}var ne=e=>document.querySelector(e),vp=0;function ki(e){let t=ne("#toast");t.textContent=e,t.classList.add("on"),clearTimeout(vp),vp=setTimeout(()=>t.classList.remove("on"),4200)}function _p(e=[],t={}){let{L:i,P:r,W:a}=Is();ne("#ttl").textContent=`${z.model} ${z.shape}`;let s=oe.models[z.model];ne("#mNote").innerHTML="",ne("#mNote").style.display="none",document.querySelectorAll("[data-k]").forEach(p=>p.setAttribute("aria-pressed",String(z[p.dataset.k])===p.dataset.v)),document.querySelectorAll('[data-k="core"]').forEach(p=>{let f=oe.rules.find(y=>y.field==="core"&&y.test({...z,core:p.dataset.v}));p.classList.toggle("off",!!f),p.title=f?f.why:""}),ne("#tLabel").checked=z.label,ne("#tFlag").checked=z.flag,ne("#sFlag").value=z.flagC,ne("#tEng").value!==z.engr&&(ne("#tEng").value=z.engr),ne("#vPrice").textContent=Kr(r),ne("#vW").textContent=Math.round(a)+" g",ne("#bd").innerHTML=i.map(p=>`<tr><td>${p.n}</td><td>${p.w?p.w.toFixed(1)+" g":""}</td><td>${p.p?"+"+Kr(p.p):"incl."}</td></tr>`).join("")+`<tr class="tot"><td>Total</td><td>${Math.round(a)} g \xB15</td><td>${Kr(r)}</td></tr>`,ne("#s1v").textContent=z.model,ne("#s2v").textContent=oe.designs[z.design].name.split(" \xB7 ")[0]+", "+z.finish,ne("#s3v").textContent=oe.core[z.core].name;let n=[];z.label&&n.push("label"),z.flag&&n.push("flag"),z.engr&&n.push("engraving"),ne("#s4v").textContent=n.join(" + ")||"none";let o=Va(z),l=v1(),h=o-l;ne("#vBal").textContent=Math.round(o)+" mm";let c=h>1.5?"more head-heavy":h<-1.5?"more handle-heavy":"standard balance";ne("#balFeel").textContent=Math.abs(h)<.5?"standard balance":`${c} (${h>0?"+":"\u2212"}${Math.abs(h).toFixed(1)} mm)`,ne("#balDot").style.left=`${50+ri.clamp(h/12,-1,1)*46}%`;let d=yh(z)/1e3,u=Mh(z),m=[...new Set(mr(z).map(p=>p[0]))];ne("#woodInfo").innerHTML=m.map(p=>{let f=oe.woods[p];return`<div class="w"><img class="sw" src="tex/sw_${p}.jpg" alt=""><div><b>${f.n}</b><small>${f.d} \xB7 \u2248${f.rho.toFixed(2)} g/cm\xB3</small></div></div>`}).join("")+`<div class="w"><img class="sw" src="tex/sw_cap_${z.cap}.jpg" alt=""><div><b>End cap: ${oe.caps[z.cap].n}</b><small>With the RESONANT medallion flush in its recess</small></div></div>`,Mp();{let p=ne("#sInlay");if(p){p.options.length||(p.innerHTML=yd().map(T=>`<option value="${T}">${Ed(T)}</option>`).join("")),p.value=z.inlay;let f=mr(z),y=[f[0][0],f[f.length-1][0]].includes(z.inlay),b=ne("#inlayWarn");b.hidden=!y,b.textContent=oe.inlay.warn;let S=ne("#inlaySw");S&&(S.src=IM(z.inlay))}}let g=ne("#wm");g&&(g.textContent=z.model);let _=document.querySelector(".crumb b");_&&(_.textContent=z.model),pp(),e.length&&!t.quiet&&ki(e[0])}var xp={};function Mp(){let e=ne("#designs");if(!e||!Zr.saraifo)return;e.dataset.built||(e.dataset.built="1",e.innerHTML=Object.entries(oe.designs).map(([c,d])=>`<button class="design" data-design="${c}"><img alt=""><span><b>${d.name}</b><small>${d.sub}${d.price?" \xB7 +"+Kr(d.price):""}</small></span></button>`).join(""),e.querySelectorAll("[data-design]").forEach(c=>c.addEventListener("click",()=>{z.design=c.dataset.design,Qt()}))),e.querySelectorAll("[data-design]").forEach(c=>{let d=c.dataset.design,u=oe.designs[d],m=d==="custom"?z.custom:u.stripes,g=JSON.stringify(m),_=c.querySelector("img");_.dataset.k!==g&&(_.dataset.k=g,_.src=xp[g]||(xp[g]=KM(m))),c.setAttribute("aria-pressed",String(z.design===d))});let t=ne("#stripeEd");if(t.hidden=z.design!=="custom",t.hidden)return;Ih();let i=z.custom,r=i.length,a=yp(),s=ne("#ssym").checked,n=Jr?2*Jr.meta.foot[10]:27.5,o=Math.max(0,(n-a)/2),l=(c,d,u)=>Object.entries(oe.woods).map(([m,g])=>{let _=d>0&&i[d-1][0]===m||d<r-1&&i[d+1][0]===m;return`<option value="${m}"${m===c?" selected":""}${_&&m!==c?" disabled":""}>${g.n}</option>`}).join(""),h=i.map(([c,d],u)=>{let m=u===0||u===r-1,g=Vs(c);if(m)return`<div class="srow outer" data-i="${u}"><select data-f="w"${s&&u===r-1?" disabled":""}>${l(c,u,!0)}</select><span class="auto">${u===0?"Outer left":"Outer right"} \xB7 fills to the edge</span><output>\u2248${o.toFixed(1)} mm</output><i></i></div>`;let _=r-1-u,p=s&&_!==u,f=a-d-(p?i[_][1]:0),y=Math.min(g.max,Math.floor((yt.innerMax-f)/(p?2:1)/yt.step+1e-6)*yt.step);return`<div class="srow" data-i="${u}"><select data-f="w">${l(c,u)}</select><input type="range" data-f="mm" min="${g.min}" max="${Math.max(g.min,y)}" step="${yt.step}" value="${d}"><output>${(+d).toFixed(1)} mm</output><button data-f="x" title="Remove stripe">\xD7</button></div>`}).join("");so?ne("#srows").querySelectorAll(".srow.outer output").forEach(c=>c.textContent=`\u2248${o.toFixed(1)} mm`):t.dataset.rows!==h&&(t.dataset.rows=h,ne("#srows").innerHTML=h),ne("#stot").textContent=`inner ${a.toFixed(1)} / ${yt.innerMax} mm`}var yt={innerMax:15,innerCount:7,min:1,step:.5,max:12},Sp=e=>Math.round(e/yt.step)*yt.step;function Vs(){return{min:yt.min,max:yt.max}}var so=!1;function yp(){return z.custom.slice(1,-1).reduce((e,t)=>e+t[1],0)}function Ih(){let e=z.custom.map(a=>[...a]);e.length<2&&(e=ah.map(a=>[...a]));let t=e.slice(1,-1).slice(0,yt.innerCount).map(([a,s])=>{let n=Vs(a);return[a,Math.min(n.max,Math.max(n.min,Sp(+s)))]}),i=t.reduce((a,s)=>a+s[1],0);for(;i>yt.innerMax+1e-6&&t.length;){let a=t.reduce((o,l,h)=>l[1]>t[o][1]?h:o,0),s=Vs(t[a][0]),n=Math.min(Math.ceil((i-yt.innerMax)/yt.step)*yt.step,t[a][1]-s.min);n<=0?t.splice(a,1):t[a][1]=t[a][1]-n,i=t.reduce((o,l)=>o+l[1],0)}e=[e[0],...t,e[e.length-1]];for(let a=1;a<e.length-1;){if(e[a][0]===e[a-1][0]){a>1&&(e[a-1][1]+=e[a][1]),e.splice(a,1);continue}if(a===e.length-2&&e[a][0]===e[a+1][0]){e.splice(a,1);continue}a++}let r=(40-e.slice(1,-1).reduce((a,s)=>a+s[1],0))/2;e[0][1]=r,e[e.length-1][1]=r,z.custom=e.map(([a,s])=>[a,+(+s).toFixed(2)])}var Ep=0;function Ya(e){e(z.custom),ne("#ssym").checked&&P1(),Ih(),clearTimeout(Ep),Ep=setTimeout(()=>Qt({quiet:!0}),60)}function P1(){let e=z.custom,t=e.length,i=e.slice(0,Math.ceil(t/2));z.custom=i.concat(i.slice(0,Math.floor(t/2)).reverse().map(r=>[...r]))}function no(e){document.querySelectorAll("#steps button").forEach(t=>t.setAttribute("aria-selected",+t.dataset.s===e)),document.querySelectorAll(".step").forEach(t=>t.classList.toggle("on",+t.dataset.s===e)),ne(".abody").scrollTop=0,e!==3&&Gt&&pi(!1),Ga($r),e===3?(Gt&&pi(!1),ir===0&&(Uh={q:Bt.quaternion.clone(),d:je.dist,p:je.pan.clone(),z:je.fz,v:document.querySelector(".views .on")?.dataset.view||""}),zi("hollow")):ir>0&&(ja(!1),N1())}var Uh=null;function N1(){let e=Uh;if(Uh=null,!e)return zi("front");Pt={t0:performance.now(),dur:950,q0:Bt.quaternion.clone(),q1:e.q,d0:je.dist,d1:e.d,p0:je.pan.clone(),p1:e.p,z0:je.fz,z1:e.z},fi.x=fi.y=0,Pr=performance.now(),document.querySelectorAll(".views [data-view]").forEach(t=>t.classList.toggle("on",!!e.v&&t.dataset.view===e.v)),mt()}document.querySelectorAll("#steps button").forEach(e=>e.addEventListener("click",()=>(no(+e.dataset.s),Gs("expanded")))),document.querySelectorAll("[data-step]").forEach(e=>e.addEventListener("click",()=>no(+e.dataset.step)));function Gs(e){if(!matchMedia("(max-width:860px)").matches)return;let t=document.body.classList;t.toggle("expanded",e==="expanded"),t.toggle("collapsed",e==="collapsed"),Qe.userData.w=-1}qt.addEventListener("pointerdown",e=>!e.target.closest("button")&&document.body.classList.contains("expanded")&&Gs("normal")),document.querySelector(".sum")?.addEventListener("click",e=>{matchMedia("(max-width:860px)").matches&&e.target.id!=="bdBtn"&&ne("#bdBtn").click()}),document.querySelectorAll("[data-k]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.k,i=e.dataset.v;if(e.classList.contains("off")){ki(e.title+" (rule set in the admin)");return}let r=Math.round(Is().W);z[t]=i,Qt();let a=Math.round(Is().W);t==="core"&&ki(`${oe.core[i].name}: estimated weight ${r} g \u2192 ${a} g (\xB15 g).`)})),ne("#sInlay")?.addEventListener("change",e=>{z.inlay=e.target.value,Qt()}),ne("#tLabel").addEventListener("change",e=>{z.label=e.target.checked,Qt()}),ne("#tFlag").addEventListener("change",e=>{z.flag=e.target.checked,Qt()}),ne("#sFlag").innerHTML=Object.entries(oe.flags).sort(([e,t],[i,r])=>r.startsWith("RESONANT")-t.startsWith("RESONANT")||(t.startsWith("RESONANT")?e.localeCompare(i):t.localeCompare(r,"en"))).map(([e,t])=>`<option value="${e}">${t}</option>`).join(""),ne("#sFlag").addEventListener("change",e=>{z.flagC=e.target.value,z.flag=!0,Qt()}),ne("#tEng").addEventListener("input",e=>{let t=e.target.value.replace(/[^A-Za-z0-9 .\-&']/g,"").slice(0,n1);e.target.value=t,z.engr=t,Qt()}),ne("#srows").addEventListener("input",e=>{let t=e.target.closest(".srow");if(!t||e.target.dataset.f!=="mm")return;let i=+t.dataset.i,r=Sp(+e.target.value);{let a=ne("#ssym").checked,s=z.custom.length-1-i,n=a&&s!==i,o=z.custom.slice(1,-1).reduce((h,c,d)=>d+1===i||n&&d+1===s?h:h+c[1],0),l=Math.floor((yt.innerMax-o)/(n?2:1)/yt.step+1e-6)*yt.step;r=Math.max(yt.min,Math.min(r,yt.max,l)),+e.target.value!==r&&(e.target.value=r)}if(so=!0,t.querySelector("output").textContent=r.toFixed(1)+" mm",ne("#ssym").checked){let a=ne("#srows").querySelector(`.srow[data-i="${z.custom.length-1-i}"]`);a&&a!==t&&(a.querySelector("input").value=r,a.querySelector("output").textContent=r.toFixed(1)+" mm")}Ya(a=>{a[i][1]=r,ne("#ssym").checked&&(a[a.length-1-i][1]=r)})});var Oh=()=>{so&&(so=!1,Mp())};ne("#srows").addEventListener("change",e=>{e.target.dataset.f==="mm"&&Oh()}),window.addEventListener("pointerup",Oh),window.addEventListener("touchend",Oh),ne("#srows").addEventListener("change",e=>{let t=e.target.closest(".srow");if(!t||e.target.dataset.f!=="w")return;let i=+t.dataset.i,r=e.target.value;Ya(a=>{let s=n=>{a[n][0]=r;let o=Vs(r);n>0&&n<a.length-1&&(a[n][1]=Math.min(o.max,Math.max(o.min,a[n][1])))};s(i),ne("#ssym").checked&&s(a.length-1-i)})}),ne("#srows").addEventListener("click",e=>{let t=e.target.closest('[data-f="x"]');if(!t)return;let i=+t.closest(".srow").dataset.i;Ya(r=>{if(ne("#ssym").checked){let a=r.length-1-i;r.splice(Math.max(i,a),1),i!==a&&r.splice(Math.min(i,a),1)}else r.splice(i,1)})}),ne("#sadd").addEventListener("click",()=>{let e=ne("#ssym").checked,t=z.custom.length-2,i=e&&z.custom.length%2===1?2:1;if(t+i>yt.innerCount)return ki(`At most ${yt.innerCount} inner stripes`);if(yp()+i*yt.min>yt.innerMax)return ki(`Inner stripes are limited to ${yt.innerMax} mm in total`);Ya(r=>{let a=Math.floor(r.length/2),s=i===2?[r[a-1][0],r[a][0],r[a+1][0]]:[r[a-1][0],r[a][0]],n=h=>!s.includes(h),o=Object.keys(oe.woods).find(h=>n(h)&&oe.woods[h].veneer)||Object.keys(oe.woods).find(n),l=Vs(o).min;i===2?(r.splice(a+1,0,[o,l]),r.splice(a,0,[o,l])):r.splice(a,0,[o,l])})}),ne("#ssym").addEventListener("change",()=>Ya(()=>{})),ne("#sreset")?.addEventListener("click",()=>{ne("#ssym").checked=!0,Ya(e=>{e.splice(0,e.length,...ah.map(t=>[...t]))}),ki("Stripes reset to the basic design")}),document.querySelectorAll(".views button").forEach(e=>e.addEventListener("click",()=>zi(e.dataset.view))),document.addEventListener("click",e=>{let t=e.target.closest("[data-go]");t&&(e.preventDefault(),zi(t.dataset.go))}),ne("#bdBtn").addEventListener("click",()=>{let e=ne("#bdBox").classList.toggle("on");ne("#bdBtn").textContent=e?"Hide":"Details"});function Fh(e){ne(e).classList.add("on")}document.querySelectorAll(".modal").forEach(e=>e.addEventListener("click",t=>{(t.target===e||t.target.closest("[data-close]"))&&e.classList.remove("on")})),addEventListener("keydown",e=>{e.key==="Escape"&&document.querySelectorAll(".modal.on").forEach(t=>t.classList.remove("on"))}),ne("#cart").addEventListener("click",()=>{let{L:e,P:t,W:i}=Is(),r={q:Bt.quaternion.clone(),d:je.dist,p:je.pan.clone(),fz:je.fz,x:Gt};Gt&&pi(!1),tr(!1),_t=0,io(0),Bt.quaternion.copy(vr.front.q),je.dist=820,je.pan.set(0,0),je.fz=0,Wn.position.set(0,0,0);let a=je.dist;Qe.position.set(0,Math.sin(.15)*a,Math.cos(.15)*a),Qe.lookAt(0,0,0),ne("#cImg").src=Dh({w:900,h:900,bg:15986923,scale:1}),Bt.quaternion.copy(r.q),je.dist=r.d,je.pan.copy(r.p),je.fz=r.fz,r.x&&pi(!0),mt(),ne("#cTbl").innerHTML=e.map(o=>`<tr><td>${o.n}</td><td>${o.p?Kr(o.p):"\u2013"}</td></tr>`).join("")+`<tr class="tot"><td>Total \xB7 est. ${Math.round(i)} g \xB15 g</td><td>${Kr(t)}</td></tr>`;let s=new URLSearchParams(location.search).get("cart");if(s){let o=ne("#cart");if(o.disabled)return;o.disabled=!0,o.textContent="Adding\u2026";let l=new Image;l.onload=()=>{let h=document.createElement("canvas");h.width=h.height=600,h.getContext("2d").drawImage(l,0,0,600,600);let c=document.createElement("form");c.method="post",c.action=s,c.target="_top",c.style.display="none";let d=(u,m)=>{let g=document.createElement("input");g.type="hidden",g.name=u,g.value=m,c.appendChild(g)};d("resonant_add","1"),d("code",Os()),d("weight",Math.round(i)),d("lines",JSON.stringify(e.map(u=>[(window.RSN_T||String)(u.n),u.p]))),d("img",h.toDataURL("image/jpeg",.86)),document.body.appendChild(c),c.submit()},l.onerror=()=>{o.disabled=!1,o.textContent="Add to cart",ki("Could not add to cart \u2013 please try again")},l.src=ne("#cImg").src;return}let n={product_id:"resonant-blade-"+Ha[z.model],quantity:1,resonant_config:{code:Os(),...z,engr:z.engr||null},client_price_chf:t,client_weight_g:Math.round(i),note:"Server recomputes price & weight from admin data and rejects mismatches"};ne("#cJson").textContent=JSON.stringify(n,null,2),Fh("#mCart")}),ne("#share").addEventListener("click",async()=>{$d();let e=S1();try{await navigator.clipboard.writeText(e),ne("#share").textContent="Copied"}catch{ne("#share").textContent="See code"}ne("#shareCode").textContent=e,Fh("#mShare"),setTimeout(()=>ne("#share").textContent="Share",1600)}),addEventListener("pageshow",()=>{let e=ne("#cart");e&&(e.disabled=!1,e.textContent="Add to cart")}),ne("#loadCode").addEventListener("click",()=>{let e=ne("#codeIn").value.trim();if(e.includes("#")&&(e=e.slice(e.indexOf("#")+1)),!e.startsWith("cfg-"))return ki("Paste a shared link or a code that starts with cfg-");location.hash=e,Qd(),Qt(),ki("Configuration restored")});var oo="studio",Bh="view";function D1(e,t,i){let r=400,a=()=>(Qe.aspect=e/t,Qe.clearViewOffset(),Qe.updateProjectionMatrix());a();let s=Dh({w:r,h:Math.round(r*t/e),bg:16711935,scale:1,keepView:!0,ss:1,raw:!0,noShadow:!0}),n=s.getContext("2d").getImageData(0,0,s.width,s.height).data,o=1e9,l=1e9,h=-1,c=-1;for(let g=0;g<s.height;g++)for(let _=0;_<s.width;_++)(p=>255-n[p]+n[p+1]+255-n[p+2]>90)((g*s.width+_)*4)&&(_<o&&(o=_),_>h&&(h=_),g<l&&(l=g),g>c&&(c=g));a();let d=Dh({w:e,h:t,bg:i,scale:2.2,keepView:!0,ss:1,raw:!0}),u=document.createElement("canvas");u.width=e*2,u.height=t*2;let m=u.getContext("2d");if(i!==null&&(m.fillStyle="#"+i.toString(16).padStart(6,"0"),m.fillRect(0,0,u.width,u.height)),h>o&&c>l){let g=s.width,_=s.height,p=Math.max((h-o+1)/g,(c-l+1)/_)/.78,f=((o+h+1)/2/g-p/2)*d.width,y=((l+c+1)/2/_-p/2)*d.height;m.imageSmoothingEnabled=!0,m.imageSmoothingQuality="high",m.drawImage(d,f,y,p*d.width,p*d.height,0,0,u.width,u.height)}else m.drawImage(d,0,0,u.width,u.height);return Qe.userData.w=-1,mt(),u.toDataURL("image/png")}function zh(){let e=oo==="transparent"?null:oo==="white"?16777215:15723493,t=1600,i=1600;if(Bh==="view"){let r=qt.clientWidth,a=qt.clientHeight;r>=a?i=Math.round(1600*a/r):t=Math.round(1600*r/a)}ne("#pImg").src=D1(t,i,e),ne("#pSize").textContent=`${t*2} \xD7 ${i*2} px`,ne("#pImg").style.background=oo==="transparent"?"repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 0 0/20px 20px":""}ne("#png").addEventListener("click",()=>{zh(),Fh("#mPng")}),document.querySelectorAll("[data-bg]").forEach(e=>e.addEventListener("click",()=>{oo=e.dataset.bg,document.querySelectorAll("[data-bg]").forEach(t=>t.setAttribute("aria-pressed",t===e)),zh()})),document.querySelectorAll("[data-fmt]").forEach(e=>e.addEventListener("click",()=>{Bh=e.dataset.fmt,document.querySelectorAll("[data-fmt]").forEach(t=>t.setAttribute("aria-pressed",t===e)),zh()})),ne("#dl").addEventListener("click",()=>{let e=document.createElement("a");e.href=ne("#pImg").src,e.download=`resonant-${Ha[z.model]}-${z.design}-${Bh}.png`,e.click()});function lo(e){e&&Gs("normal"),document.body.classList.toggle("pfs",e),Qe.userData.w=-1;try{window.parent!==window&&window.parent.postMessage({resonantFs:e},"*")}catch{}}function I1(){let e=document.querySelector(".views .on")?.dataset.view;zi(["front","hero","edge","back"].includes(e)?e:"front")}ne("#fs").addEventListener("click",()=>{if(document.body.classList.contains("pfs"))return lo(!1);if(document.fullscreenElement)return void document.exitFullscreen().catch(()=>{});Gs("normal"),I1();let e=qt.requestFullscreen||qt.webkitRequestFullscreen;if(e&&document.fullscreenEnabled!==!1)try{let t=e.call(qt);t&&t.catch&&t.catch(()=>lo(!0));return}catch{}lo(!0)}),addEventListener("keydown",e=>e.key==="Escape"&&document.body.classList.contains("pfs")&&lo(!1)),document.querySelectorAll("[data-page]").forEach(e=>e.addEventListener("click",()=>{document.querySelectorAll("[data-page]").forEach(t=>t.setAttribute("aria-current",t===e?"page":"false")),document.body.classList.toggle("show-proposal",e.dataset.page==="proposal")})),ne("#sheetToggle")?.addEventListener("click",()=>{let e=document.body.classList;Gs(e.contains("expanded")?"normal":e.contains("collapsed")?"expanded":"collapsed")}),addEventListener("keydown",e=>{if(e.target.tagName==="INPUT")return;let t={1:"front",2:"back",3:"edge",4:"handle",5:"butt",6:"layers",7:"xray",0:"front"};t[e.key]&&zi(t[e.key]),e.key==="h"&&(z.design=z.design==="padauk"?"saraifo":"padauk",Qt())}),document.querySelectorAll("[data-bgm]").forEach(e=>e.addEventListener("click",()=>{document.body.dataset.bg=e.dataset.bgm,document.querySelectorAll("[data-bgm]").forEach(t=>t.setAttribute("aria-pressed",t===e)),ni.opacity=e.dataset.bgm==="night"?.75:.5,Ri=!0,mt()})),ne("#tourBtn").addEventListener("click",()=>St?_r():Nh()),ne("#hotCard .x2").addEventListener("click",()=>{_r(),ne("#hotCard").classList.remove("on")}),document.querySelectorAll("#hotCard [data-t]").forEach(e=>e.addEventListener("click",t=>{t.stopPropagation(),Ph(+e.dataset.t)})),ne("#balShow").addEventListener("change",e=>{$r=e.target.checked,Ga($r),$r&&ao(ta.find(t=>t.bal))}),ne("#abExit")?.addEventListener("click",()=>ea(!1)),document.addEventListener("click",e=>{let t=e.target.closest("[data-keep]");if(!(!t||!zt))if(t.dataset.keep==="A"){let i=zt.A;zt=null,Object.assign(z,i),document.body.classList.remove("ab"),document.querySelector('[data-view="ab"]')?.classList.remove("on"),Qe.userData.w=-1,Qt(),mt()}else ea(!1)});function U1(){zt&&ea(!1),_r(),document.getElementById("hotCard")?.classList.remove("on"),$r=!1,ne("#balShow")&&(ne("#balShow").checked=!1),Ga(!1),ir>0&&ja(!1),Lt>0&&tr(!1),Gt&&pi(!1),Object.assign(z,JSON.parse(JSON.stringify(UM))),ne("#ssym").checked=!0,Qt(),no(1),zi("front"),ki("Back to the initial configuration.")}ne("#resetBtn")?.addEventListener("click",U1);var kh=0,bp=0;Xn.onProgress=(e,t,i)=>{kh=t,bp=i,ne("#bar").style.width=`${Math.round(t/i*100)}%`},Xn.onError=()=>{kh++};var wp=()=>new Promise(e=>{kh>=bp?e():Xn.onLoad=e});(async()=>(await(async()=>{let e=null;try{/[?&]preview=1/.test(location.search)&&(e=JSON.parse(localStorage.getItem("resonantAdminPreview")||"null"))}catch{}if(!e)try{e=await fetch(new URLSearchParams(location.search).get("cfg")||window.RESONANT_CFG_URL||"config.json",{cache:"no-store"}).then(t=>t.ok?t.json():null)}catch{}p1(e&&e.weight&&e.basePrice?e:Ti)})(),Qd()||(()=>{let e=new URLSearchParams(location.search),t=(e.get("model")||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=(e.get("shape")||"").toLowerCase(),r=Object.keys(Ha).find(s=>Ha[s]===t),a=Object.keys(oe.shapes).find(s=>s.toLowerCase()===i);r&&(z.model=r),a&&(z.shape=a)})(),[Bd,Rs,sh,pr]=await Promise.all(["geo/geo.json","geo/meta.json","tex/blades.json","tex/cdm_nc.json"].map(e=>fetch(e).then(t=>t.json()))),o1(),await Promise.all([ZM(),xh(z.shape)]),Qt({quiet:!0}),await Hd(z),Bt.quaternion.copy(vr.front.q),je.dist=1e3,await wp(),setTimeout(()=>Object.keys(oe.shapes).forEach(e=>xh(e)),4500),["tex/ply_cream.jpg","tex/ply_cross.jpg","tex/ply_core.jpg"].forEach(e=>ui(e,{wrap:ar})),await wp(),$e.compile(Yt,Qe),_1(),document.body.classList.add("ready"),to(),_t=1,Lt=0,Th=1600,Bt.quaternion.copy(vr.layers.q),je.dist=vr.layers.d,document.body.classList.add("intro"),setTimeout(()=>qa(vr.front.q,vr.front.d,vr.front.f,1900),250),setTimeout(()=>{Th=900,document.body.classList.remove("intro"),mt(),!Pt&&!Bi.size&&(Fi=!0,Pr=performance.now(),document.querySelector('[data-view="spin"]')?.classList.add("on"))},2300),window.__ready=!0))(),requestAnimationFrame(cp),window.__cfg={focusHot:ao,HOTS:ta,handleTexFor:Yd,animTo:qa,E:Ht,setAB:ea,startTour:Nh,stopTour:_r,showBalance:Ga,C:z,applyConfig:Qt,goView:zi,setXray:pi,setExploded:tr,goStep:no,view:je,model:Bt}})();/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
