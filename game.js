var w0=Object.defineProperty;var T0=(i,t)=>{for(var e in t)w0(i,e,{get:t[e],enumerable:!0})};var Bd=0,yh=1,Od=2;var _h=1,$a=2,fi=3,Ni=0,Ke=1,pe=2,ii=0,Ms=1,pi=2,Mh=3,bh=4,kd=5,ts=100,zd=101,Hd=102,Gd=103,Vd=104,Wd=200,Xd=201,qd=202,Yd=203,_a=204,Ma=205,$d=206,Zd=207,Jd=208,Kd=209,Qd=210,jd=211,tf=212,ef=213,nf=214,Za=0,Ja=1,Ka=2,bs=3,Qa=4,ja=5,tl=6,el=7,nl=0,sf=1,rf=2,Oi=0,il=1,sl=2,rl=3,ki=4,ol=5,al=6,ll=7,ah="attached",of="detached",Eh=300,Ps=301,Is=302,cl=303,hl=304,Po=306,Mn=1e3,hi=1001,ba=1002,bn=1003,af=1004;var Io=1005;var ni=1006,ul=1007;var mi=1008;var si=1009,Sh=1010,wh=1011,yr=1012,dl=1013,os=1014,Xn=1015,xn=1016,fl=1017,pl=1018,_r=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,On=1023,lr=1026,Mr=1027,ml=1028,gl=1029,Ph=1030,xl=1031;var vl=1033,Lo=33776,Do=33777,No=33778,Uo=33779,yl=35840,_l=35841,Ml=35842,bl=35843,El=36196,Sl=37492,wl=37496,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Bl=37819,Ol=37820,kl=37821,zl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Xl=36285,ql=36286;var to=2300,Ea=2301,ya=2302,lh=2400,ch=2401,hh=2402;var lf=3200,cf=3201;var Yl=0,hf=1,zi="",ve="srgb",Es="srgb-linear",eo="linear",ye="srgb";var ys=7680;var uh=519,uf=512,df=513,ff=514,Ih=515,pf=516,mf=517,gf=518,xf=519,dh=35044;var Lh="300 es",ei=2e3,no=2001;var Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,Sa=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function A0(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function Vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==p){let g=1-a,m=l*d+c*f+u*p+h*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let S=Math.sqrt(y),b=Math.atan2(S,m*_);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S}let v=a*_;if(l=l*g+d*v,c=c*g+f*v,u=u*g+p*v,h=h*g+x*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new L,rd=new en,ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],S=s[2],b=s[5],T=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*g+a*y+l*b,r[6]=o*m+a*v+l*T,r[1]=c*x+u*_+h*S,r[4]=c*g+u*y+h*b,r[7]=c*m+u*v+h*T,r[2]=d*x+f*_+p*S,r[5]=d*g+f*y+p*b,r[8]=d*m+f*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new ne;function Dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=io("canvas");return i.style.display="block",i}var od={};function cr(i){i in od||(od[i]=!0,console.warn(i))}function yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:ad,fromXYZ:ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:ad,fromXYZ:ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),i}var ce=R0();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=io("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},C0=0,hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var P0=0,Fc=new L,on=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=ni,o=mi,a=On,l=si,c=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ls(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Eh;on.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,S=(m+1)/2,b=(u+d)/4,T=(h+x)/4,P=(p+g)/4;return y>v&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=T/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=P/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new on(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),Ko.subVectors(this.max,Wr),Zs.subVectors(t.a,Wr),Js.subVectors(t.b,Wr),Ks.subVectors(t.c,Wr),Yi.subVectors(Js,Zs),$i.subVectors(Ks,Js),ms.subVectors(Zs,Ks);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-ms.z,ms.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,ms.z,0,-ms.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-ms.y,ms.x,0];return!Bc(e,Zs,Js,Ks,Ko)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,Zs,Js,Ks,Ko))?!1:(Qo.crossVectors(Yi,$i),e=[Qo.x,Qo.y,Qo.z],Bc(e,Zs,Js,Ks,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Jo=new Dn,Zs=new L,Js=new L,Ks=new L,Yi=new L,$i=new L,ms=new L,Wr=new L,Ko=new L,Qo=new L,gs=new L;function Bc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var I0=new Dn,Xr=new L,Oc=new L,ui=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):I0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Oc)),this.expandByPoint(Xr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ci=new L,kc=new L,jo=new L,Zi=new L,zc=new L,ta=new L,Hc=new L,ro=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=Zi.dot(this.direction),l=-Zi.dot(jo),c=Zi.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kc).addScaledVector(jo,d),f}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){zc.subVectors(e,t),ta.subVectors(n,t),Hc.crossVectors(zc,ta);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);let l=a*this.direction.dot(ta.crossVectors(Zi,ta));if(l<0)return null;let c=a*this.direction.dot(zc.cross(Zi));if(c<0||l+c>o)return null;let u=-a*Zi.dot(Hc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(L0,t,D0)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ji.crossVectors(n,In),Ji.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ji.crossVectors(n,In)),Ji.normalize(),ea.crossVectors(In,Ji),s[0]=Ji.x,s[4]=ea.x,s[8]=In.x,s[1]=Ji.y,s[5]=ea.y,s[9]=In.y,s[2]=Ji.z,s[6]=ea.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],S=n[15],b=s[0],T=s[4],P=s[8],M=s[12],E=s[1],C=s[5],N=s[9],B=s[13],Y=s[2],O=s[6],$=s[10],lt=s[14],q=s[3],gt=s[7],xt=s[11],Et=s[15];return r[0]=o*b+a*E+l*Y+c*q,r[4]=o*T+a*C+l*O+c*gt,r[8]=o*P+a*N+l*$+c*xt,r[12]=o*M+a*B+l*lt+c*Et,r[1]=u*b+h*E+d*Y+f*q,r[5]=u*T+h*C+d*O+f*gt,r[9]=u*P+h*N+d*$+f*xt,r[13]=u*M+h*B+d*lt+f*Et,r[2]=p*b+x*E+g*Y+m*q,r[6]=p*T+x*C+g*O+m*gt,r[10]=p*P+x*N+g*$+m*xt,r[14]=p*M+x*B+g*lt+m*Et,r[3]=_*b+y*E+v*Y+S*q,r[7]=_*T+y*C+v*O+S*gt,r[11]=_*P+y*N+v*$+S*xt,r[15]=_*M+y*B+v*lt+S*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=h*g*c-x*d*c+x*l*f-a*g*f-h*l*m+a*d*m,y=p*d*c-u*g*c-p*l*f+o*g*f+u*l*m-o*d*m,v=u*x*c-p*h*c+p*a*f-o*x*f-u*a*m+o*h*m,S=p*h*l-u*x*l-p*a*d+o*x*d+u*a*g-o*h*g,b=e*_+n*y+s*v+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=_*T,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*m-n*d*m)*T,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*T,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*T,t[4]=y*T,t[5]=(u*g*r-p*d*r+p*s*f-e*g*f-u*s*m+e*d*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*T,t[8]=v*T,t[9]=(p*h*r-u*x*r-p*n*f+e*x*f+u*n*m-e*h*m)*T,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*T,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*T,t[12]=S*T,t[13]=(u*x*s-p*h*s+p*n*d-e*x*d-u*n*g+e*h*g)*T,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,_=l*c,y=l*u,v=l*h,S=n.x,b=n.y,T=n.z;return s[0]=(1-(x+m))*S,s[1]=(f+v)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+y)*T,s[9]=(g-_)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let c=1/r,u=1/o,h=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ei)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===no)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ei)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===no)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new L,jn=new Kt,L0=new L(0,0,0),D0=new L(1,1,1),Ji=new L,ea=new L,In=new L,cd=new Kt,hd=new en,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hd.setFromEuler(this),this.setFromQuaternion(hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},N0=0,ud=new L,js=new en,Pi=new Kt,na=new L,qr=new L,U0=new L,F0=new en,dd=new L(1,0,0),fd=new L(0,1,0),pd=new L(0,0,1),md={type:"added"},B0={type:"removed"},tr={type:"childadded",child:null},Gc={type:"childremoved",child:null},Ce=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new nn,n=new en,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ne}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(fd,t)}rotateZ(t){return this.rotateOnAxis(pd,t)}translateOnAxis(t,e){return ud.copy(t).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(fd,t)}translateZ(t){return this.translateOnAxis(pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(qr,na,this.up):Pi.lookAt(na,qr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Pi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(md),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),Gc.child=t,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(md),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,U0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,F0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new L(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new L,Ii=new L,Vc=new L,Li=new L,er=new L,nr=new L,gd=new L,Wc=new L,Xc=new L,qc=new L,Yc=new he,$c=new he,Zc=new he,ji=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ii.subVectors(n,e),Vc.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ii),l=ti.dot(Vc),c=Ii.dot(Ii),u=Ii.dot(Vc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yc.setScalar(0),$c.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ii.subVectors(t,e),ti.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ti.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),Wc.subVectors(t,n);let l=er.dot(Wc),c=nr.dot(Wc);if(l<=0&&c<=0)return e.copy(n);Xc.subVectors(t,s);let u=er.dot(Xc),h=nr.dot(Xc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(er,o);qc.subVectors(t,r);let f=er.dot(qc),p=nr.dot(qc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(nr,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return gd.subVectors(r,s),a=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(gd,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=A0(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jc(o,r,t+1/3),this.g=Jc(o,r,t),this.b=Jc(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return ce.workingToColorSpace(cn.copy(this),t),Math.round(oe(cn.r*255,0,255))*65536+Math.round(oe(cn.g*255,0,255))*256+Math.round(oe(cn.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=ve){ce.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(ia);let n=Lc(Ki.h,ia.h,e),s=Lc(Ki.s,ia.s,e),r=Lc(Ki.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new It;It.NAMES=_f;var O0=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Ms,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=Ma,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new L,sa=new at,k0=0,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dh&&(t.usage=this.usage),t}};var Ss=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ao=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},z0=0,Gn=new Kt,Kc=new Ce,ir=new L,Ln=new Dn,Yr=new Dn,tn=new L,ge=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dh(t)?ao:Ss)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Ln.min,Yr.min),Ln.expandByPoint(tn),tn.addVectors(Ln.max,Yr.max),Ln.expandByPoint(tn)):(Ln.expandByPoint(Yr.min),Ln.expandByPoint(Yr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),tn.add(ir)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let c=new L,u=new L,h=new L,d=new at,f=new at,p=new at,x=new L,g=new L;function m(P,M,E){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,E),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(C),a[P].add(x),a[M].add(x),a[E].add(x),l[P].add(g),l[M].add(g),l[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,M=_.length;P<M;++P){let E=_[P],C=E.start,N=E.count;for(let B=C,Y=C+N;B<Y;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new L,v=new L,S=new L,b=new L;function T(P){S.fromBufferAttribute(s,P),b.copy(S);let M=a[P];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(b,M);let C=v.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,M=_.length;P<M;++P){let E=_[P],C=E.start,N=E.count;for(let B=C,Y=C+N;B<Y;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Ze(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new Kt,xs=new ro,ra=new ui,vd=new L,oa=new L,aa=new L,la=new L,Qc=new L,ca=new L,yd=new L,ha=new L,G=class extends Ce{constructor(t=new ge,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Qc.fromBufferAttribute(h,t),o?ca.addScaledVector(Qc,u):ca.addScaledVector(Qc.sub(e),u))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(ra.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ra,vd)===null||xs.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(xd.copy(r).invert(),xs.copy(t.ray).applyMatrix4(xd),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let b=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=ua(this,m,t,n,c,u,h,b,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=ua(this,o,t,n,c,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let b=v,T=v+1,P=v+2;s=ua(this,m,t,n,c,u,h,b,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;s=ua(this,o,t,n,c,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function H0(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,oa),i.getVertexPosition(l,aa),i.getVertexPosition(c,la);let u=H0(i,t,e,n,oa,aa,la,yd);if(u){let h=new L;ji.getBarycoord(yd,oa,aa,la,h),s&&(u.uv=ji.getInterpolatedAttribute(s,a,l,c,h,new at)),r&&(u.uv1=ji.getInterpolatedAttribute(r,a,l,c,h,new at)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};ji.getNormal(oa,aa,la,d.normal),u.face=d,u.barycoord=h}return u}var Me=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function p(x,g,m,_,y,v,S,b,T,P,M){let E=v/T,C=S/P,N=v/2,B=S/2,Y=b/2,O=T+1,$=P+1,lt=0,q=0,gt=new L;for(let xt=0;xt<$;xt++){let Et=xt*C-B;for(let Bt=0;Bt<O;Bt++){let Zt=Bt*E-N;gt[x]=Zt*_,gt[g]=Et*y,gt[m]=Y,c.push(gt.x,gt.y,gt.z),gt[x]=0,gt[g]=0,gt[m]=b>0?1:-1,u.push(gt.x,gt.y,gt.z),h.push(Bt/T),h.push(1-xt/P),lt+=1}}for(let xt=0;xt<P;xt++)for(let Et=0;Et<T;Et++){let Bt=d+Et+O*xt,Zt=d+Et+O*(xt+1),H=d+(Et+1)+O*(xt+1),tt=d+(Et+1)+O*xt;l.push(Bt,Zt,tt),l.push(Zt,H,tt),q+=6}a.addGroup(f,q,M),f+=q,d+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function G0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Hi={clone:Ds,merge:dn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lo=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new L,_d=new at,Md=new at,We=class extends lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,_d,Md),e.subVectors(Md,_d)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,Ra=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new We(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new We(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new We(sr,rr,t,e);a.layers=this.layers,this.add(a);let l=new We(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new We(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},co=class extends on{constructor(t=[],e=Ps,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ca=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ii});r.uniforms.tEquirect.value=e;let o=new G(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=ni),new Ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rt=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},X0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var di=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var bd=new L,Ed=new he,Sd=new he,q0=new L,wd=new Kt,da=new L,jc=new ui,Td=new Kt,th=new ro,ho=class extends G{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jc.copy(this.boundingSphere),jc.applyMatrix4(s),t.ray.intersectsSphere(jc)!==!1&&(Td.copy(s).invert(),th.copy(t.ray).applyMatrix4(Td),!(this.boundingBox!==null&&th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,th)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===of?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ed.fromBufferAttribute(s.attributes.skinIndex,t),Sd.fromBufferAttribute(s.attributes.skinWeight,t),bd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Sd.getComponent(r);if(o!==0){let a=Ed.getComponent(r);wd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(q0.copy(bd).applyMatrix4(wd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},dr=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=bn,u=bn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ad=new Kt,Y0=new Kt,fo=class i{constructor(t=[],e=[]){this.uuid=Ls(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Y0;Ad.multiplyMatrices(a,e[r]),Ad.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new uo(e,t,t,On,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new dr),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},fr=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new Kt,Rd=new Kt,fa=[],Cd=new Dn,$0=new Kt,$r=new G,Zr=new ui,hn=class extends G{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Cd.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Zr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Rd.multiplyMatrices(n,or),$r.matrixWorld=Rd,$r.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){let l=fa[o];l.instanceId=r,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,ml,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eh=new L,Z0=new L,J0=new ne,Vn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eh.subVectors(n,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(eh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||J0.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new ui,K0=new at(.5,.5),pa=new L,pr=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,m-p,S-_).normalize(),s[1].setComponents(c+o,f+u,m+p,S+_).normalize(),s[2].setComponents(c+a,f+h,m+x,S+y).normalize(),s[3].setComponents(c-a,f-h,m-x,S-y).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,S-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,S-v).normalize(),e===ei)s[5].setComponents(c+l,f+d,m+g,S+v).normalize();else if(e===no)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=K0.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nn=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends on{constructor(t,e,n=os,s,r,o,a=bn,l=bn,c,u=lr,h=1){if(u!==lr&&u!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mo=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class i extends ge{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,p=n*2+r,x=s+1,g=new L,m=new L;for(let _=0;_<=p;_++){let y=0,v=0,S=0,b=0;if(_<=n){let M=_/n,E=M*Math.PI/2;v=-u-t*Math.cos(E),S=t*Math.sin(E),b=-t*Math.cos(E),y=M*h}else if(_<=n+r){let M=(_-n)/r;v=-u+M*e,S=t,b=0,y=h+M*d}else{let M=(_-n-r)/n,E=M*Math.PI/2;v=u+t*Math.sin(E),S=t*Math.cos(E),b=t*Math.sin(E),y=h+d+M*h}let T=Math.max(0,Math.min(1,y/f)),P=0;_===0?P=.5/s:_===p&&(P=-.5/s);for(let M=0;M<=s;M++){let E=M/s,C=E*Math.PI*2,N=Math.sin(C),B=Math.cos(C);m.x=-S*B,m.y=v,m.z=S*N,a.push(m.x,m.y,m.z),g.set(-S*B,b,S*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+P,T)}if(_>0){let M=(_-1)*x;for(let E=0;E<s;E++){let C=M+E,N=M+E+1,B=_*x+E,Y=_*x+E+1;o.push(C,N,B),o.push(N,Y,B)}}}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},es=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,u=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function _(){let v=new L,S=new L,b=0,T=(e-t)/n;for(let P=0;P<=r;P++){let M=[],E=P/r,C=E*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,Y=B*l+a,O=Math.sin(Y),$=Math.cos(Y);S.x=C*O,S.y=-E*n+g,S.z=C*$,h.push(S.x,S.y,S.z),v.set(O,T,$).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-E),M.push(p++)}x.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let E=x[M][P],C=x[M+1][P],N=x[M+1][P+1],B=x[M][P+1];(t>0||M!==0)&&(u.push(E,C,B),b+=3),(e>0||M!==r-1)&&(u.push(C,N,B),b+=3)}c.addGroup(m,b,0),m+=b}function y(v){let S=p,b=new at,T=new L,P=0,M=v===!0?t:e,E=v===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let Y=N/s*l+a,O=Math.cos(Y),$=Math.sin(Y);T.x=M*$,T.y=g*E,T.z=M*O,h.push(T.x,T.y,T.z),d.push(0,E,0),b.x=O*.5+.5,b.y=$*.5*E+.5,f.push(b.x,b.y),p++}for(let N=0;N<s;N++){let B=S+N,Y=C+N;v===!0?u.push(Y,Y+1,B):u.push(Y+1,Y,B),P+=3}c.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Kt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ma=new L,nh=new Uh,ih=new Uh,sh=new Uh,En=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ma.subVectors(s[0],s[1]).add(s[0]),c=ma);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),nh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),ih.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),sh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ih.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),sh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Q0(i,t){let e=1-i;return e*e*t}function j0(i,t){return 2*(1-i)*i*t}function tm(i,t){return i*i*t}function Qr(i,t,e,n){return Q0(i,t)+j0(i,e)+tm(i,n)}function em(i,t){let e=1-i;return e*e*e*t}function nm(i,t){let e=1-i;return 3*e*e*i*t}function im(i,t){return 3*(1-i)*i*i*t}function sm(i,t){return i*i*i*t}function jr(i,t,e,n,s){return em(i,t)+nm(i,e)+im(i,n)+sm(i,s)}var go=class extends Fn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends Fn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y),jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Fn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends Fn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Fn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Fn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y),Qr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Pd(a,l.x,c.x,u.x,h.x),Pd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:En,CubicBezierCurve:go,CubicBezierCurve3:Ia,EllipseCurve:mr,LineCurve:xo,LineCurve3:La,QuadraticBezierCurve:vo,QuadraticBezierCurve3:yo,SplineCurve:_o}),Na=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Da[s.type]().fromJSON(s))}return this}},Mo=class extends Na{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vo(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new go(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new mr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends Mo{constructor(t){super(t),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mo().fromJSON(s))}return this}};function rm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hm(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function Mf(i,t,e,n,s){let r;if(s===Mm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Id(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Id(o/n|0,i[o],i[o+1],r);return r&&xr(r,r.next)&&(So(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||ke(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?am(i,n,s,r):om(i)){t.push(l.i,i.i,c.i),So(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lm(ws(i),t),bo(i,t,e,n,s,r,2)):o===2&&cm(i,t,e,n,s,r):bo(ws(i),t,e,n,s,r,1);break}}}function om(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Kr(s,a,r,l,o,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function am(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),m=fh(f,p,t,e,n),_=fh(x,g,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Kr(a,u,l,h,c,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Kr(a,u,l,h,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Kr(a,u,l,h,c,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Kr(a,u,l,h,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xr(n,s)&&Ef(n,e,e.next,s)&&Eo(n,s)&&Eo(s,n)&&(t.push(n.i,e.i,s.i),So(e),So(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function cm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vm(o,a)){let l=Sf(o,a);o=ws(o,o.next),l=ws(l,l.next),bo(o,t,e,n,s,r,0),bo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Mf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xm(c))}s.sort(um);for(let r=0;r<s.length;r++)e=dm(s[r],e);return e}function um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dm(i,t){let e=fm(i,t);if(!e)return t;let n=Sf(e,i);return ws(n,n.next),ws(e,e.next)}function fm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(xr(i,e))return e;do{if(xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Eo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&pm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function pm(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function mm(i,t,e,n){let s=i;do s.z===0&&(s.z=fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gm(s)}function gm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Kr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bf(i,t,e,n,s,r,o,a)}function vm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ym(i,t)&&(Eo(i,t)&&Eo(t,i)&&_m(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||xr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xr(i,t){return i.x===t.x&&i.y===t.y}function Ef(i,t,e,n){let s=xa(ke(i,t,e)),r=xa(ke(i,t,n)),o=xa(ke(e,n,i)),a=xa(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&ga(i,e,t)||r===0&&ga(i,n,t)||o===0&&ga(e,i,n)||a===0&&ga(e,t,n))}function ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xa(i){return i>0?1:i<0?-1:0}function ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Eo(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function _m(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sf(i,t){let e=ph(i.i,i.x,i.y),n=ph(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Id(i,t,e,n){let s=ph(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function So(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mh=class{static triangulate(t,e,n=2){return rm(t,e,n)}},_s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ld(t),Dd(n,t);let o=t.length;e.forEach(Ld);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Dd(n,e[l]);let a=mh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ld(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wo=class i extends ge{constructor(t=new gr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:bm,y,v=!1,S,b,T,P;m&&(y=m.getSpacedPoints(u),v=!0,d=!1,S=m.computeFrenetFrames(u,!1),b=new L,T=new L,P=new L),d||(g=0,f=0,p=0,x=0);let M=a.extractPoints(c),E=M.shape,C=M.holes;if(!_s.isClockWise(E)){E=E.reverse();for(let Z=0,st=C.length;Z<st;Z++){let j=C[Z];_s.isClockWise(j)&&(C[Z]=j.reverse())}}function B(Z){let j=10000000000000001e-36,Q=Z[0];for(let dt=1;dt<=Z.length;dt++){let pt=dt%Z.length,ut=Z[pt],Dt=ut.x-Q.x,Vt=ut.y-Q.y,I=Dt*Dt+Vt*Vt,w=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(Q.x),Math.abs(Q.y)),W=j*w*w;if(I<=W){Z.splice(pt,1),dt--;continue}Q=ut}}B(E),C.forEach(B);let Y=C.length,O=E;for(let Z=0;Z<Y;Z++){let st=C[Z];E=E.concat(st)}function $(Z,st,j){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(st,j)}let lt=E.length;function q(Z,st,j){let Q,dt,pt,ut=Z.x-st.x,Dt=Z.y-st.y,Vt=j.x-Z.x,I=j.y-Z.y,w=ut*ut+Dt*Dt,W=ut*I-Dt*Vt;if(Math.abs(W)>Number.EPSILON){let rt=Math.sqrt(w),mt=Math.sqrt(Vt*Vt+I*I),ot=st.x-Dt/rt,Gt=st.y+ut/rt,bt=j.x-I/mt,kt=j.y+Vt/mt,zt=((bt-ot)*I-(kt-Gt)*Vt)/(ut*I-Dt*Vt);Q=ot+ut*zt-Z.x,dt=Gt+Dt*zt-Z.y;let vt=Q*Q+dt*dt;if(vt<=2)return new at(Q,dt);pt=Math.sqrt(vt/2)}else{let rt=!1;ut>Number.EPSILON?Vt>Number.EPSILON&&(rt=!0):ut<-Number.EPSILON?Vt<-Number.EPSILON&&(rt=!0):Math.sign(Dt)===Math.sign(I)&&(rt=!0),rt?(Q=-Dt,dt=ut,pt=Math.sqrt(w)):(Q=ut,dt=Dt,pt=Math.sqrt(w/2))}return new at(Q/pt,dt/pt)}let gt=[];for(let Z=0,st=O.length,j=st-1,Q=Z+1;Z<st;Z++,j++,Q++)j===st&&(j=0),Q===st&&(Q=0),gt[Z]=q(O[Z],O[j],O[Q]);let xt=[],Et,Bt=gt.concat();for(let Z=0,st=Y;Z<st;Z++){let j=C[Z];Et=[];for(let Q=0,dt=j.length,pt=dt-1,ut=Q+1;Q<dt;Q++,pt++,ut++)pt===dt&&(pt=0),ut===dt&&(ut=0),Et[Q]=q(j[Q],j[pt],j[ut]);xt.push(Et),Bt=Bt.concat(Et)}let Zt;if(g===0)Zt=_s.triangulateShape(O,C);else{let Z=[],st=[];for(let j=0;j<g;j++){let Q=j/g,dt=f*Math.cos(Q*Math.PI/2),pt=p*Math.sin(Q*Math.PI/2)+x;for(let ut=0,Dt=O.length;ut<Dt;ut++){let Vt=$(O[ut],gt[ut],pt);J(Vt.x,Vt.y,-dt),Q===0&&Z.push(Vt)}for(let ut=0,Dt=Y;ut<Dt;ut++){let Vt=C[ut];Et=xt[ut];let I=[];for(let w=0,W=Vt.length;w<W;w++){let rt=$(Vt[w],Et[w],pt);J(rt.x,rt.y,-dt),Q===0&&I.push(rt)}Q===0&&st.push(I)}}Zt=_s.triangulateShape(Z,st)}let H=Zt.length,tt=p+x;for(let Z=0;Z<lt;Z++){let st=d?$(E[Z],Bt[Z],tt):E[Z];v?(T.copy(S.normals[0]).multiplyScalar(st.x),b.copy(S.binormals[0]).multiplyScalar(st.y),P.copy(y[0]).add(T).add(b),J(P.x,P.y,P.z)):J(st.x,st.y,0)}for(let Z=1;Z<=u;Z++)for(let st=0;st<lt;st++){let j=d?$(E[st],Bt[st],tt):E[st];v?(T.copy(S.normals[Z]).multiplyScalar(j.x),b.copy(S.binormals[Z]).multiplyScalar(j.y),P.copy(y[Z]).add(T).add(b),J(P.x,P.y,P.z)):J(j.x,j.y,h/u*Z)}for(let Z=g-1;Z>=0;Z--){let st=Z/g,j=f*Math.cos(st*Math.PI/2),Q=p*Math.sin(st*Math.PI/2)+x;for(let dt=0,pt=O.length;dt<pt;dt++){let ut=$(O[dt],gt[dt],Q);J(ut.x,ut.y,h+j)}for(let dt=0,pt=C.length;dt<pt;dt++){let ut=C[dt];Et=xt[dt];for(let Dt=0,Vt=ut.length;Dt<Vt;Dt++){let I=$(ut[Dt],Et[Dt],Q);v?J(I.x,I.y+y[u-1].y,y[u-1].x+j):J(I.x,I.y,h+j)}}}U(),k();function U(){let Z=s.length/3;if(d){let st=0,j=lt*st;for(let Q=0;Q<H;Q++){let dt=Zt[Q];X(dt[2]+j,dt[1]+j,dt[0]+j)}st=u+g*2,j=lt*st;for(let Q=0;Q<H;Q++){let dt=Zt[Q];X(dt[0]+j,dt[1]+j,dt[2]+j)}}else{for(let st=0;st<H;st++){let j=Zt[st];X(j[2],j[1],j[0])}for(let st=0;st<H;st++){let j=Zt[st];X(j[0]+lt*u,j[1]+lt*u,j[2]+lt*u)}}n.addGroup(Z,s.length/3-Z,0)}function k(){let Z=s.length/3,st=0;D(O,st),st+=O.length;for(let j=0,Q=C.length;j<Q;j++){let dt=C[j];D(dt,st),st+=dt.length}n.addGroup(Z,s.length/3-Z,1)}function D(Z,st){let j=Z.length;for(;--j>=0;){let Q=j,dt=j-1;dt<0&&(dt=Z.length-1);for(let pt=0,ut=u+g*2;pt<ut;pt++){let Dt=lt*pt,Vt=lt*(pt+1),I=st+Q+Dt,w=st+dt+Dt,W=st+dt+Vt,rt=st+Q+Vt;et(I,w,W,rt)}}}function J(Z,st,j){l.push(Z),l.push(st),l.push(j)}function X(Z,st,j){ct(Z),ct(st),ct(j);let Q=s.length/3,dt=_.generateTopUV(n,s,Q-3,Q-2,Q-1);R(dt[0]),R(dt[1]),R(dt[2])}function et(Z,st,j,Q){ct(Z),ct(st),ct(Q),ct(st),ct(j),ct(Q);let dt=s.length/3,pt=_.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);R(pt[0]),R(pt[1]),R(pt[3]),R(pt[1]),R(pt[2]),R(pt[3])}function ct(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function R(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Em(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,t.options)}},bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-h),new at(d,1-p),new at(x,1-m)]:[new at(a,1-l),new at(u,1-h),new at(f,1-p),new at(g,1-m)]}};function Em(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bi=class i extends ge{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new L,d=new at,f=new L,p=new L,x=new L,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let y=n+_*u*s,v=Math.sin(y),S=Math.cos(y);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*S,o.push(h.x,h.y,h.z),d.x=_/e,d.y=b/(t.length-1),a.push(d.x,d.y);let T=l[3*b+0]*v,P=l[3*b+1],M=l[3*b+0]*S;c.push(T,P,M)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,S=v,b=v+t.length,T=v+t.length+1,P=v+1;r.push(S,b,P),r.push(T,P,b)}this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(a,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Te=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*d-o;for(let y=0;y<c;y++){let v=y*h-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),S=_+1+c*(m+1),b=_+1+c*m;f.push(y,v,b),f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ts=class i extends ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new L,p=new at;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,y=_,v=_+n+1,S=_+n+2,b=_+1;a.push(y,v,b),a.push(v,S,b)}}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var de=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let b=S/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-y),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=u[m][_+1],v=u[m][_],S=u[m+1][_],b=u[m+1][_+1];(m!==0||o>0)&&f.push(y,v,b),(m!==n-1||l<Math.PI)&&f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gn=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Wn=class i extends ge{constructor(t=new yo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new at,u=new L,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),m()}function g(y){u=t.getPointAt(y/e,u);let v=o.normals[y],S=o.binormals[y];for(let b=0;b<=s;b++){let T=b/s*Math.PI*2,P=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+P*S.x,l.y=M*v.y+P*S.y,l.z=M*v.z+P*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let S=(s+1)*(y-1)+(v-1),b=(s+1)*y+(v-1),T=(s+1)*y+v,P=(s+1)*(y-1)+v;p.push(S,b,P),p.push(b,T,P)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var To=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},un=class extends jt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ao=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ua=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function va(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=t,a=2*e-n;break;case hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:o=t,l=2*n-e;break;case hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let S=0;S!==a;++S)r[S]=m*o[u+S]+_*o[c+S]+y*o[l+S]+v*o[h+S];return r}},Oa=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ka=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ea;var ns=class extends Bn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=to;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="color";var Ha=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var Ga=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Bn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=to;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wf=new Wa,Xa=class{constructor(t){this.manager=t!==void 0?t:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ss=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rh=new Kt,Nd=new L,Ud=new L,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fd=new Kt,Jr=new L,oh=new L,gh=class extends qa{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jr),oh.copy(n.position),oh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(oh),n.updateMatrixWorld(),s.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Fd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fd,n.coordinateSystem,n.reversedDepth)}},Rs=class extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Cs=class extends lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xh=class extends qa{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ya=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Co=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Fh="\\[\\]\\.:\\/",wm=new RegExp("["+Fh+"]","g"),Bh="[^"+Fh+"]",Tm="[^"+Fh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Im=new RegExp("^"+Am+Rm+Cm+Pm+"$"),Lm=["material","materials","bones","map"],vh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=vh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);function Oh(i,t,e,n){let s=Dm(n);switch(e){case Rh:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case Ph:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:case bl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case El:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case si:case Sh:return{byteLength:1,components:1};case yr:case wh:case xn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case os:case dl:case Xn:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zm(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,kg=`struct PhysicalMaterial {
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
}`,zg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,h1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,f1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,v1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Hm,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:$m,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:Km,beginnormal_vertex:Qm,bsdfs:jm,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:hg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:dg,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:vg,envmap_fragment:yg,envmap_common_pars_fragment:_g,envmap_pars_fragment:Mg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Dg,envmap_vertex:Eg,fog_vertex:Sg,fog_pars_vertex:wg,fog_fragment:Tg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Lg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Ug,lights_phong_fragment:Fg,lights_phong_pars_fragment:Bg,lights_physical_fragment:Og,lights_physical_pars_fragment:kg,lights_fragment_begin:zg,lights_fragment_maps:Hg,lights_fragment_end:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:qg,map_fragment:Yg,map_pars_fragment:$g,map_particle_fragment:Zg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:jg,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:vx,dithering_pars_fragment:yx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Sx,shadowmask_pars_fragment:wx,skinbase_vertex:Tx,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Nx,transmission_pars_fragment:Ux,uv_pars_fragment:Fx,uv_pars_vertex:Bx,uv_vertex:Ox,worldpos_vertex:kx,background_vert:zx,background_frag:Hx,backgroundCube_vert:Gx,backgroundCube_frag:Vx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:$x,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:Kx,linedashed_vert:Qx,linedashed_frag:jx,meshbasic_vert:t1,meshbasic_frag:e1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:o1,meshnormal_frag:a1,meshphong_vert:l1,meshphong_frag:c1,meshphysical_vert:h1,meshphysical_frag:u1,meshtoon_vert:d1,meshtoon_frag:f1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:x1,sprite_vert:v1,sprite_frag:y1},wt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},gi={basic:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:dn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:dn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:dn([wt.points,wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:dn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:dn([wt.common,wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:dn([wt.sprite,wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:dn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:dn([wt.lights,wt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};gi.physical={uniforms:dn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var $l={r:0,b:0,g:0},Ns=new nn,_1=new Kt;function M1(i,t,e,n,s,r,o){let a=new It(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,S=p(y);S===null?m(a,l):S&&S.isColor&&(m(S,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let S=p(v);S&&(S.isCubeTexture||S.mapping===Po)?(u===void 0&&(u=new G(new Me(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Ds(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ns.copy(v.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Ns)),u.material.toneMapped=ce.getTransfer(S.colorSpace)!==ye,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new G(new Te(2,2),new Ge({name:"BackgroundMaterial",uniforms:Ds(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(S.colorSpace)!==ye,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB($l,Nh(i)),n.buffers.color.setClear($l.r,$l.g,$l.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g,dispose:_}}function b1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,C,N,B,Y){let O=!1,$=h(B,N,C);r!==$&&(r=$,c(r.object)),O=f(E,B,N,Y),O&&p(E,B,N,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(E,C,N,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,C,N){let B=N.wireframe===!0,Y=n[E.id];Y===void 0&&(Y={},n[E.id]=Y);let O=Y[C.id];O===void 0&&(O={},Y[C.id]=O);let $=O[B];return $===void 0&&($=d(l()),O[B]=$),$}function d(E){let C=[],N=[],B=[];for(let Y=0;Y<e;Y++)C[Y]=0,N[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:B,object:E,attributes:{},index:null}}function f(E,C,N,B){let Y=r.attributes,O=C.attributes,$=0,lt=N.getAttributes();for(let q in lt)if(lt[q].location>=0){let xt=Y[q],Et=O[q];if(Et===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(Et=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(Et=E.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function p(E,C,N,B){let Y={},O=C.attributes,$=0,lt=N.getAttributes();for(let q in lt)if(lt[q].location>=0){let xt=O[q];xt===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor));let Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),Y[q]=Et,$++}r.attributes=Y,r.attributesNum=$,r.index=B}function x(){let E=r.newAttributes;for(let C=0,N=E.length;C<N;C++)E[C]=0}function g(E){m(E,0)}function m(E,C){let N=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;N[E]=1,B[E]===0&&(i.enableVertexAttribArray(E),B[E]=1),Y[E]!==C&&(i.vertexAttribDivisor(E,C),Y[E]=C)}function _(){let E=r.newAttributes,C=r.enabledAttributes;for(let N=0,B=C.length;N<B;N++)C[N]!==E[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function y(E,C,N,B,Y,O,$){$===!0?i.vertexAttribIPointer(E,C,N,Y,O):i.vertexAttribPointer(E,C,N,B,Y,O)}function v(E,C,N,B){x();let Y=B.attributes,O=N.getAttributes(),$=C.defaultAttributeValues;for(let lt in O){let q=O[lt];if(q.location>=0){let gt=Y[lt];if(gt===void 0&&(lt==="instanceMatrix"&&E.instanceMatrix&&(gt=E.instanceMatrix),lt==="instanceColor"&&E.instanceColor&&(gt=E.instanceColor)),gt!==void 0){let xt=gt.normalized,Et=gt.itemSize,Bt=t.get(gt);if(Bt===void 0)continue;let Zt=Bt.buffer,H=Bt.type,tt=Bt.bytesPerElement,U=H===i.INT||H===i.UNSIGNED_INT||gt.gpuType===dl;if(gt.isInterleavedBufferAttribute){let k=gt.data,D=k.stride,J=gt.offset;if(k.isInstancedInterleavedBuffer){for(let X=0;X<q.locationSize;X++)m(q.location+X,k.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<q.locationSize;X++)g(q.location+X);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let X=0;X<q.locationSize;X++)y(q.location+X,Et/q.locationSize,H,xt,D*tt,(J+Et/q.locationSize*X)*tt,U)}else{if(gt.isInstancedBufferAttribute){for(let k=0;k<q.locationSize;k++)m(q.location+k,gt.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let k=0;k<q.locationSize;k++)g(q.location+k);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let k=0;k<q.locationSize;k++)y(q.location+k,Et/q.locationSize,H,xt,Et*tt,Et/q.locationSize*k*tt,U)}}else if($!==void 0){let xt=$[lt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}_()}function S(){P();for(let E in n){let C=n[E];for(let N in C){let B=C[N];for(let Y in B)u(B[Y].object),delete B[Y];delete C[N]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let C=n[E.id];for(let N in C){let B=C[N];for(let Y in B)u(B[Y].object),delete B[Y];delete C[N]}delete n[E.id]}function T(E){for(let C in n){let N=n[C];if(N[E.id]===void 0)continue;let B=N[E.id];for(let Y in B)u(B[Y].object),delete B[Y];delete N[E.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function E1(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function S1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==On&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Xn&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:b}}function w1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,y=_*4,v=m.clippingState||null;l.value=v,v=u(p,d,y,f);for(let S=0;S!==y;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function T1(i){let t=new WeakMap;function e(o,a){return a===cl?o.mapping=Ps:a===hl&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===hl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ca(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Er=4,Tf=[.125,.215,.35,.446,.526,.582],Bs=20,kh=new Cs,Af=new It,zh=null,Hh=0,Gh=0,Vh=!1,Fs=(1+Math.sqrt(5))/2,br=1/Fs,Rf=[new L(-Fs,br,0),new L(Fs,br,0),new L(-br,0,Fs),new L(br,0,Fs),new L(0,Fs,-br),new L(0,Fs,br),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],A1=new L,wr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=A1}=r;zh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zh,Hh,Gh),this._renderer.xr.enabled=Vh,t.scissorTest=!1,Zl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:xn,format:On,colorSpace:Es,depthBuffer:!1},s=Cf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R1(r)),this._blurMaterial=C1(r,t,e)}return s}_compileMaterial(t){let e=new G(this._lodPlanes[0],t);this._renderer.compile(e,kh)}_sceneToCubeUV(t,e,n,s,r){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Af),h.toneMapping=Oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new mn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new G(new Me,x),m=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(Af),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let S=this._cubeSize;Zl(s,v*S,y>2?S:0,S,S),h.setRenderTarget(s),m&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new G(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Zl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,kh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rf[(s-r-1)%Rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new G(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bs-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):Bs;g>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bs}`);let m=[],_=0;for(let T=0;T<Bs;++T){let P=T/x,M=Math.exp(-P*P/2);m.push(M),T===0?_+=M:T<g&&(_+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let v=this._sizeLods[s],S=3*v*(s>y-Er?s-y+Er:0),b=4*(this._cubeSize-v);Zl(e,S,b,3*v,2*v),l.setRenderTarget(e),l.render(h,kh)}};function R1(i){let t=[],e=[],n=[],s=i,r=i-Er+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Er?l=Tf[o-i+Er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),y=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let b=0;b<f;b++){let T=b%3*2/3-1,P=b>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];_.set(M,x*p*b),y.set(d,g*p*b);let E=[b,b,b,b,b,b];v.set(E,m*p*b)}let S=new ge;S.setAttribute("position",new Ze(_,x)),S.setAttribute("uv",new Ze(y,g)),S.setAttribute("faceIndex",new Ze(v,m)),t.push(S),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cf(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C1(i,t,e){let n=new Float32Array(Bs),s=new L(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Pf(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function If(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function P1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cl||l===hl,u=l===Ps||l===Is;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wr(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new wr(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L1(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,p=h.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let S=_[y+0],b=_[y+1],T=_[y+2];d.push(S,b,b,T,T,S)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let S=y+0,b=y+1,T=y+2;d.push(S,b,b,T,T,S)}}else return;let g=new(Dh(d)?ao:Ss)(d,1);g.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function D1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function N1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,t,e){let n=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*h),T=new so(b,v,S,h);T.type=Xn,T.needsUpdate=!0;let P=y*4;for(let E=0;E<h;E++){let C=g[E],N=m[E],B=_[E],Y=v*S*4*E;for(let O=0;O<C.count;O++){let $=O*P;f===!0&&(s.fromBufferAttribute(C,O),b[Y+$+0]=s.x,b[Y+$+1]=s.y,b[Y+$+2]=s.z,b[Y+$+3]=0),p===!0&&(s.fromBufferAttribute(N,O),b[Y+$+4]=s.x,b[Y+$+5]=s.y,b[Y+$+6]=s.z,b[Y+$+7]=0),x===!0&&(s.fromBufferAttribute(B,O),b[Y+$+8]=s.x,b[Y+$+9]=s.y,b[Y+$+10]=s.z,b[Y+$+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new at(v,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Jf=new on,Lf=new po(1,1),Kf=new so,Qf=new Aa,jf=new co,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Bf=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kl(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),je(e,n)}}function G1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),je(e,n)}}function V1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),je(e,n)}}function W1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function $1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lf.compareFunction=Ih,r=Lf):r=Jf,e.setTexture2D(t||r,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qf,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jf,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kf,s)}function nv(i){switch(i){case 5126:return B1;case 35664:return O1;case 35665:return k1;case 35666:return z1;case 35674:return H1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return $1;case 36294:return Z1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}function iv(i,t){i.uniform1fv(this.addr,t)}function sv(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function rv(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function ov(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function av(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lv(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cv(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hv(i,t){i.uniform1iv(this.addr,t)}function uv(i,t){i.uniform2iv(this.addr,t)}function dv(i,t){i.uniform3iv(this.addr,t)}function fv(i,t){i.uniform4iv(this.addr,t)}function pv(i,t){i.uniform1uiv(this.addr,t)}function mv(i,t){i.uniform2uiv(this.addr,t)}function gv(i,t){i.uniform3uiv(this.addr,t)}function xv(i,t){i.uniform4uiv(this.addr,t)}function vv(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jf,r[o])}function yv(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function _v(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jf,r[o])}function Mv(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kf,r[o])}function bv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return Mv}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nv(e.type)}},qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bv(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function Ev(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),o=Wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(e,c===void 0?new Xh(a,i,t):new qh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Yh(a),Of(e,h)),e=h}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ev(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sv=37297,wv=0;function Tv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zf=new ne;function Av(i){ce._getMatrix(zf,ce.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Tv(i.getShaderSource(t),a)}else return r}function Rv(i,t){let e=Av(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cv(i,t){let e;switch(t){case il:e="Linear";break;case sl:e="Reinhard";break;case rl:e="Cineon";break;case ki:e="ACESFilmic";break;case al:e="AgX";break;case ll:e="Neutral";break;case ol:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new L;function Pv(){ce.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Lv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(Nv,Fv)}var Uv=new Map;function Fv(i,t){let e=ie[t];if(e===void 0){let n=Uv.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $h(e)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(Bv,Ov)}function Ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function kv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$a?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function zv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function Gv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nl:t="ENVMAP_BLENDING_MULTIPLY";break;case sf:t="ENVMAP_BLENDING_MIX";break;case rf:t="ENVMAP_BLENDING_ADD";break}return t}function Vv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kv(e),c=zv(e),u=Hv(e),h=Gv(e),d=Vv(e),f=Iv(e),p=Lv(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fo).join(`
`),m.length>0&&(m+=`
`)):(g=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),m=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Rv("linearToOutputTexel",e.outputColorSpace),Pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=$h(o),o=Gf(o,e),o=Vf(o,e),a=$h(a),a=Gf(a,e),a=Vf(a,e),o=Wf(o),a=Wf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,S=kf(s,s.VERTEX_SHADER,y),b=kf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(S)||"",Y=s.getShaderInfoLog(b)||"",O=N.trim(),$=B.trim(),lt=Y.trim(),q=!0,gt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{let xt=Hf(s,S,"vertex"),Et=Hf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+xt+`
`+Et)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):($===""||lt==="")&&(gt=!1);gt&&(C.diagnostics={runnable:q,programLog:O,vertexShader:{log:$,prefix:g},fragmentShader:{log:lt,prefix:m}})}s.deleteShader(S),s.deleteShader(b),P=new Sr(s,x),M=Dv(s,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Sv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var Xv=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jh(t),e.set(t,n)),n}},Jh=class{constructor(t){this.id=Xv++,this.code=t,this.usedTimes=0}};function qv(i,t,e,n,s,r,o){let a=new oo,l=new Zh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,E,C,N,B){let Y=N.fog,O=B.geometry,$=M.isMeshStandardMaterial?N.environment:null,lt=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),q=lt&&lt.mapping===Po?lt.image.height:null,gt=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Et=xt!==void 0?xt.length:0,Bt=0;O.morphAttributes.position!==void 0&&(Bt=1),O.morphAttributes.normal!==void 0&&(Bt=2),O.morphAttributes.color!==void 0&&(Bt=3);let Zt,H,tt,U;if(gt){let _e=gi[gt];Zt=_e.vertexShader,H=_e.fragmentShader}else Zt=M.vertexShader,H=M.fragmentShader,l.update(M),tt=l.getVertexShaderID(M),U=l.getFragmentShaderID(M);let k=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),J=B.isInstancedMesh===!0,X=B.isBatchedMesh===!0,et=!!M.map,ct=!!M.matcap,R=!!lt,Z=!!M.aoMap,st=!!M.lightMap,j=!!M.bumpMap,Q=!!M.normalMap,dt=!!M.displacementMap,pt=!!M.emissiveMap,ut=!!M.metalnessMap,Dt=!!M.roughnessMap,Vt=M.anisotropy>0,I=M.clearcoat>0,w=M.dispersion>0,W=M.iridescence>0,rt=M.sheen>0,mt=M.transmission>0,ot=Vt&&!!M.anisotropyMap,Gt=I&&!!M.clearcoatMap,bt=I&&!!M.clearcoatNormalMap,kt=I&&!!M.clearcoatRoughnessMap,zt=W&&!!M.iridescenceMap,vt=W&&!!M.iridescenceThicknessMap,Ct=rt&&!!M.sheenColorMap,Jt=rt&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,Tt=!!M.specularColorMap,se=!!M.specularIntensityMap,F=mt&&!!M.transmissionMap,Mt=mt&&!!M.thicknessMap,St=!!M.gradientMap,Nt=!!M.alphaMap,yt=M.alphaTest>0,ft=!!M.alphaHash,Ht=!!M.extensions,te=Oi;M.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(te=i.toneMapping);let Re={shaderID:gt,shaderType:M.type,shaderName:M.name,vertexShader:Zt,fragmentShader:H,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:U,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:X,batchingColor:X&&B._colorsTexture!==null,instancing:J,instancingColor:J&&B.instanceColor!==null,instancingMorph:J&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Es,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:ct,envMap:R,envMapMode:R&&lt.mapping,envMapCubeUVHeight:q,aoMap:Z,lightMap:st,bumpMap:j,normalMap:Q,displacementMap:d&&dt,emissiveMap:pt,normalMapObjectSpace:Q&&M.normalMapType===hf,normalMapTangentSpace:Q&&M.normalMapType===Yl,metalnessMap:ut,roughnessMap:Dt,anisotropy:Vt,anisotropyMap:ot,clearcoat:I,clearcoatMap:Gt,clearcoatNormalMap:bt,clearcoatRoughnessMap:kt,dispersion:w,iridescence:W,iridescenceMap:zt,iridescenceThicknessMap:vt,sheen:rt,sheenColorMap:Ct,sheenRoughnessMap:Jt,specularMap:Wt,specularColorMap:Tt,specularIntensityMap:se,transmission:mt,transmissionMap:F,thicknessMap:Mt,gradientMap:St,opaque:M.transparent===!1&&M.blending===Ms&&M.alphaToCoverage===!1,alphaMap:Nt,alphaTest:yt,alphaHash:ft,combine:M.combine,mapUv:et&&x(M.map.channel),aoMapUv:Z&&x(M.aoMap.channel),lightMapUv:st&&x(M.lightMap.channel),bumpMapUv:j&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:dt&&x(M.displacementMap.channel),emissiveMapUv:pt&&x(M.emissiveMap.channel),metalnessMapUv:ut&&x(M.metalnessMap.channel),roughnessMapUv:Dt&&x(M.roughnessMap.channel),anisotropyMapUv:ot&&x(M.anisotropyMap.channel),clearcoatMapUv:Gt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:bt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(M.sheenRoughnessMap.channel),specularMapUv:Wt&&x(M.specularMap.channel),specularColorMapUv:Tt&&x(M.specularColorMap.channel),specularIntensityMapUv:se&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:Mt&&x(M.thicknessMap.channel),alphaMapUv:Nt&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Q||Vt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(et||Nt),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:D,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:pt&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pe,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&M.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)E.push(C),E.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(_(E,M),y(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function _(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let E=p[M.type],C;if(E){let N=gi[E];C=Hi.clone(N.uniforms)}else C=M.uniforms;return C}function S(M,E){let C;for(let N=0,B=u.length;N<B;N++){let Y=u[N];if(Y.cacheKey===E){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new Wv(i,E,M,r),u.push(C)),C}function b(M){if(--M.usedTimes===0){let E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:P}}function Yv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,p,x,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),t++,m}function a(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||$v),n.length>1&&n.sort(d||qf),s.length>1&&s.sort(d||qf)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Zv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yf,i.set(n,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new It};break;case"SpotLight":e={position:new L,direction:new L,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Kv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qv=0;function jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ty(i){let t=new Jv,e=Kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Kt,o=new Kt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,S=0,b=0,T=0;c.sort(jv);for(let M=0,E=c.length;M<E;M++){let C=c[M],N=C.color,B=C.intensity,Y=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=N.r*B,h+=N.g*B,d+=N.b*B;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],B);T++}else if(C.isDirectionalLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let lt=C.shadow,q=e.get(C);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=$,f++}else if(C.isSpotLight){let $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(N).multiplyScalar(B),$.distance=Y,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[x]=$;let lt=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,lt.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=lt.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=O,v++}x++}else if(C.isRectAreaLight){let $=t.get(C);$.color.copy(N).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=$,g++}else if(C.isPointLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let lt=C.shadow,q=e.get(C);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,q.shadowCameraNear=lt.camera.near,q.shadowCameraFar=lt.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,y++}n.point[p]=$,p++}else if(C.isHemisphereLight){let $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(B),$.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[m]=$,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==S||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,P.directionalLength=f,P.pointLength=p,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=S,P.numLightProbes=T,n.version=Qv++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function $f(i){let t=new ty(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ey(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $f(i),t.set(s,[a])):r>=o.length?(a=new $f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`;function sy(i,t,e){let n=new pr,s=new at,r=new at,o=new he,a=new Ua({depthPacking:cf}),l=new Fa,c={},u=e.maxTextureSize,h={[Ni]:Ke,[Ke]:Ni,[pe]:pe},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ge;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new G(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let m=this.type;this.render=function(b,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ii),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==fi&&this.type===fi,Y=m===fi&&this.type!==fi;for(let O=0,$=b.length;O<$;O++){let lt=b[O],q=lt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let gt=q.getFrameExtents();if(s.multiply(gt),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/gt.x),s.x=r.x*gt.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/gt.y),s.y=r.y*gt.y,q.mapSize.y=r.y)),q.map===null||B===!0||Y===!0){let Et=this.type!==fi?{minFilter:bn,magFilter:bn}:{};q.map!==null&&q.map.dispose(),q.map=new Je(s.x,s.y,Et),q.map.texture.name=lt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let xt=q.getViewportCount();for(let Et=0;Et<xt;Et++){let Bt=q.getViewport(Et);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),N.viewport(o),q.updateMatrices(lt,Et),n=q.getFrustum(),v(T,P,q.camera,lt,this.type)}q.isPointLightShadow!==!0&&this.type===fi&&_(q,P),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,E,C)};function _(b,T){let P=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Je(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,P,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,P,f,x,null)}function y(b,T,P,M){let E=null,C=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=E.uuid,B=T.uuid,Y=c[N];Y===void 0&&(Y={},c[N]=Y);let O=Y[B];O===void 0&&(O=E.clone(),Y[B]=O,T.addEventListener("dispose",S)),E=O}if(E.visible=T.visible,E.wireframe=T.wireframe,M===fi?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:h[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=P}return E}function v(b,T,P,M,E){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===fi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let B=t.update(b),Y=b.material;if(Array.isArray(Y)){let O=B.groups;for(let $=0,lt=O.length;$<lt;$++){let q=O[$],gt=Y[q.materialIndex];if(gt&&gt.visible){let xt=y(b,gt,M,E);b.onBeforeShadow(i,b,T,P,B,xt,q),i.renderBufferDirect(P,null,B,xt,b,q),b.onAfterShadow(i,b,T,P,B,xt,q)}}}else if(Y.visible){let O=y(b,Y,M,E);b.onBeforeShadow(i,b,T,P,B,O,null),i.renderBufferDirect(P,null,B,O,b,null),b.onAfterShadow(i,b,T,P,B,O,null)}}let N=b.children;for(let B=0,Y=N.length;B<Y;B++)v(N[B],T,P,M,E)}function S(b){b.target.removeEventListener("dispose",S);for(let P in c){let M=c[P],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var ry={[Za]:Ja,[Ka]:tl,[Qa]:el,[bs]:ja,[Ja]:Za,[tl]:Ka,[el]:Qa,[ja]:bs};function oy(i,t){function e(){let F=!1,Mt=new he,St=null,Nt=new he(0,0,0,0);return{setMask:function(yt){St!==yt&&!F&&(i.colorMask(yt,yt,yt,yt),St=yt)},setLocked:function(yt){F=yt},setClear:function(yt,ft,Ht,te,Re){Re===!0&&(yt*=te,ft*=te,Ht*=te),Mt.set(yt,ft,Ht,te),Nt.equals(Mt)===!1&&(i.clearColor(yt,ft,Ht,te),Nt.copy(Mt))},reset:function(){F=!1,St=null,Nt.set(-1,0,0,0)}}}function n(){let F=!1,Mt=!1,St=null,Nt=null,yt=null;return{setReversed:function(ft){if(Mt!==ft){let Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Mt=ft;let te=yt;yt=null,this.setClear(te)}},getReversed:function(){return Mt},setTest:function(ft){ft?k(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(ft){St!==ft&&!F&&(i.depthMask(ft),St=ft)},setFunc:function(ft){if(Mt&&(ft=ry[ft]),Nt!==ft){switch(ft){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=ft}},setLocked:function(ft){F=ft},setClear:function(ft){yt!==ft&&(Mt&&(ft=1-ft),i.clearDepth(ft),yt=ft)},reset:function(){F=!1,St=null,Nt=null,yt=null,Mt=!1}}}function s(){let F=!1,Mt=null,St=null,Nt=null,yt=null,ft=null,Ht=null,te=null,Re=null;return{setTest:function(_e){F||(_e?k(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(_e){Mt!==_e&&!F&&(i.stencilMask(_e),Mt=_e)},setFunc:function(_e,Ai,ci){(St!==_e||Nt!==Ai||yt!==ci)&&(i.stencilFunc(_e,Ai,ci),St=_e,Nt=Ai,yt=ci)},setOp:function(_e,Ai,ci){(ft!==_e||Ht!==Ai||te!==ci)&&(i.stencilOp(_e,Ai,ci),ft=_e,Ht=Ai,te=ci)},setLocked:function(_e){F=_e},setClear:function(_e){Re!==_e&&(i.clearStencil(_e),Re=_e)},reset:function(){F=!1,Mt=null,St=null,Nt=null,yt=null,ft=null,Ht=null,te=null,Re=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,S=null,b=null,T=new It(0,0,0),P=0,M=!1,E=null,C=null,N=null,B=null,Y=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,lt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=lt>=1):q.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=lt>=2);let gt=null,xt={},Et=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Zt=new he().fromArray(Et),H=new he().fromArray(Bt);function tt(F,Mt,St,Nt){let yt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(F,ft),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<St;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Mt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return ft}let U={};U[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(bs),j(!1),Q(yh),k(i.CULL_FACE),Z(ii);function k(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function D(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function J(F,Mt){return h[F]!==Mt?(i.bindFramebuffer(F,Mt),h[F]=Mt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Mt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function X(F,Mt){let St=f,Nt=!1;if(F){St=d.get(Mt),St===void 0&&(St=[],d.set(Mt,St));let yt=F.textures;if(St.length!==yt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ht=yt.length;ft<Ht;ft++)St[ft]=i.COLOR_ATTACHMENT0+ft;St.length=yt.length,Nt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(St)}function et(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let ct={[ts]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};ct[Gd]=i.MIN,ct[Vd]=i.MAX;let R={[Wd]:i.ZERO,[Xd]:i.ONE,[qd]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[$d]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[ef]:i.CONSTANT_ALPHA,[nf]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(F,Mt,St,Nt,yt,ft,Ht,te,Re,_e){if(F===ii){x===!0&&(D(i.BLEND),x=!1);return}if(x===!1&&(k(i.BLEND),x=!0),F!==kd){if(F!==g||_e!==M){if((m!==ts||v!==ts)&&(i.blendEquation(i.FUNC_ADD),m=ts,v=ts),_e)switch(F){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,S=null,b=null,T.set(0,0,0),P=0,g=F,M=_e}return}yt=yt||Mt,ft=ft||St,Ht=Ht||Nt,(Mt!==m||yt!==v)&&(i.blendEquationSeparate(ct[Mt],ct[yt]),m=Mt,v=yt),(St!==_||Nt!==y||ft!==S||Ht!==b)&&(i.blendFuncSeparate(R[St],R[Nt],R[ft],R[Ht]),_=St,y=Nt,S=ft,b=Ht),(te.equals(T)===!1||Re!==P)&&(i.blendColor(te.r,te.g,te.b,Re),T.copy(te),P=Re),g=F,M=!1}function st(F,Mt){F.side===pe?D(i.CULL_FACE):k(i.CULL_FACE);let St=F.side===Ke;Mt&&(St=!St),j(St),F.blending===Ms&&F.transparent===!1?Z(ii):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Nt=F.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function Q(F){F!==Bd?(k(i.CULL_FACE),F!==C&&(F===yh?i.cullFace(i.BACK):F===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),C=F}function dt(F){F!==N&&($&&i.lineWidth(F),N=F)}function pt(F,Mt,St){F?(k(i.POLYGON_OFFSET_FILL),(B!==Mt||Y!==St)&&(i.polygonOffset(Mt,St),B=Mt,Y=St)):D(i.POLYGON_OFFSET_FILL)}function ut(F){F?k(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function Dt(F){F===void 0&&(F=i.TEXTURE0+O-1),gt!==F&&(i.activeTexture(F),gt=F)}function Vt(F,Mt,St){St===void 0&&(gt===null?St=i.TEXTURE0+O-1:St=gt);let Nt=xt[St];Nt===void 0&&(Nt={type:void 0,texture:void 0},xt[St]=Nt),(Nt.type!==F||Nt.texture!==Mt)&&(gt!==St&&(i.activeTexture(St),gt=St),i.bindTexture(F,Mt||U[F]),Nt.type=F,Nt.texture=Mt)}function I(){let F=xt[gt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(F){Zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function Jt(F){H.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),H.copy(F))}function Wt(F,Mt){let St=c.get(Mt);St===void 0&&(St=new WeakMap,c.set(Mt,St));let Nt=St.get(F);Nt===void 0&&(Nt=i.getUniformBlockIndex(Mt,F.name),St.set(F,Nt))}function Tt(F,Mt){let Nt=c.get(Mt).get(F);l.get(Mt)!==Nt&&(i.uniformBlockBinding(Mt,Nt,F.__bindingPointIndex),l.set(Mt,Nt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},gt=null,xt={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,S=null,b=null,T=new It(0,0,0),P=0,M=!1,E=null,C=null,N=null,B=null,Y=null,Zt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:D,bindFramebuffer:J,drawBuffers:X,useProgram:et,setBlending:Z,setMaterial:st,setFlipSided:j,setCullFace:Q,setLineWidth:dt,setPolygonOffset:pt,setScissorTest:ut,activeTexture:Dt,bindTexture:Vt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:zt,texImage3D:vt,updateUBOMapping:Wt,uniformBlockBinding:Tt,texStorage2D:bt,texStorage3D:kt,texSubImage2D:rt,texSubImage3D:mt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Gt,scissor:Ct,viewport:Jt,reset:se}}function ay(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return f?new OffscreenCanvas(I,w):io("canvas")}function x(I,w,W){let rt=1,mt=Vt(I);if((mt.width>W||mt.height>W)&&(rt=W/Math.max(mt.width,mt.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(rt*mt.width),Gt=Math.floor(rt*mt.height);h===void 0&&(h=p(ot,Gt));let bt=w?p(ot,Gt):h;return bt.width=ot,bt.height=Gt,bt.getContext("2d").drawImage(I,0,0,ot,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ot+"x"+Gt+")."),bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,w,W,rt,mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=w;if(w===i.RED&&(W===i.FLOAT&&(ot=i.R32F),W===i.HALF_FLOAT&&(ot=i.R16F),W===i.UNSIGNED_BYTE&&(ot=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.R8UI),W===i.UNSIGNED_SHORT&&(ot=i.R16UI),W===i.UNSIGNED_INT&&(ot=i.R32UI),W===i.BYTE&&(ot=i.R8I),W===i.SHORT&&(ot=i.R16I),W===i.INT&&(ot=i.R32I)),w===i.RG&&(W===i.FLOAT&&(ot=i.RG32F),W===i.HALF_FLOAT&&(ot=i.RG16F),W===i.UNSIGNED_BYTE&&(ot=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RG8UI),W===i.UNSIGNED_SHORT&&(ot=i.RG16UI),W===i.UNSIGNED_INT&&(ot=i.RG32UI),W===i.BYTE&&(ot=i.RG8I),W===i.SHORT&&(ot=i.RG16I),W===i.INT&&(ot=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),W===i.UNSIGNED_INT&&(ot=i.RGB32UI),W===i.BYTE&&(ot=i.RGB8I),W===i.SHORT&&(ot=i.RGB16I),W===i.INT&&(ot=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),W===i.UNSIGNED_INT&&(ot=i.RGBA32UI),W===i.BYTE&&(ot=i.RGBA8I),W===i.SHORT&&(ot=i.RGBA16I),W===i.INT&&(ot=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),w===i.RGBA){let Gt=mt?eo:ce.getTransfer(rt);W===i.FLOAT&&(ot=i.RGBA32F),W===i.HALF_FLOAT&&(ot=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ot=Gt===ye?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(I,w){let W;return I?w===null||w===os||w===_r?W=i.DEPTH24_STENCIL8:w===Xn?W=i.DEPTH32F_STENCIL8:w===yr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===os||w===_r?W=i.DEPTH_COMPONENT24:w===Xn?W=i.DEPTH_COMPONENT32F:w===yr&&(W=i.DEPTH_COMPONENT16),W}function S(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==ni?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function b(I){let w=I.target;w.removeEventListener("dispose",b),P(w),w.isVideoTexture&&u.delete(w)}function T(I){let w=I.target;w.removeEventListener("dispose",T),E(w)}function P(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,rt=d.get(W);if(rt){let mt=rt[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&M(I),Object.keys(rt).length===0&&d.delete(W)}n.remove(I)}function M(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let W=I.source,rt=d.get(W);delete rt[w.__cacheKey],o.memory.textures--}function E(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let mt=0;mt<w.__webglFramebuffer[rt].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[rt][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[rt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let rt=0,mt=W.length;rt<mt;rt++){let ot=n.get(W[rt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(W[rt])}n.remove(I)}let C=0;function N(){C=0}function B(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function Y(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function O(I,w){let W=n.get(I);if(I.isVideoTexture&&ut(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let rt=I.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(W,I,w);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function $(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){U(W,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function lt(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){U(W,I,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function q(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){k(W,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let gt={[Mn]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},xt={[bn]:i.NEAREST,[af]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Et={[uf]:i.NEVER,[xf]:i.ALWAYS,[df]:i.LESS,[Ih]:i.LEQUAL,[ff]:i.EQUAL,[gf]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function Bt(I,w){if(w.type===Xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ni||w.magFilter===ul||w.magFilter===Io||w.magFilter===mi||w.minFilter===ni||w.minFilter===ul||w.minFilter===Io||w.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,gt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,gt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,gt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xt[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xt[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==Io&&w.minFilter!==mi||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",b));let rt=w.source,mt=d.get(rt);mt===void 0&&(mt={},d.set(rt,mt));let ot=Y(w);if(ot!==I.__cacheKey){mt[ot]===void 0&&(mt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),mt[ot].usedTimes++;let Gt=mt[I.__cacheKey];Gt!==void 0&&(mt[I.__cacheKey].usedTimes--,Gt.usedTimes===0&&M(w)),I.__cacheKey=ot,I.__webglTexture=mt[ot].texture}return W}function H(I,w,W){return Math.floor(Math.floor(I/W)/w)}function tt(I,w,W,rt){let ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,rt,w.data);else{ot.sort((vt,Ct)=>vt.start-Ct.start);let Gt=0;for(let vt=1;vt<ot.length;vt++){let Ct=ot[Gt],Jt=ot[vt],Wt=Ct.start+Ct.count,Tt=H(Jt.start,w.width,4),se=H(Ct.start,w.width,4);Jt.start<=Wt+1&&Tt===se&&H(Jt.start+Jt.count-1,w.width,4)===Tt?Ct.count=Math.max(Ct.count,Jt.start+Jt.count-Ct.start):(++Gt,ot[Gt]=Jt)}ot.length=Gt+1;let bt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let vt=0,Ct=ot.length;vt<Ct;vt++){let Jt=ot[vt],Wt=Math.floor(Jt.start/4),Tt=Math.ceil(Jt.count/4),se=Wt%w.width,F=Math.floor(Wt/w.width),Mt=Tt,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,se,F,Mt,St,W,rt,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function U(I,w,W){let rt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=i.TEXTURE_3D);let mt=Zt(I,w),ot=w.source;e.bindTexture(rt,I.__webglTexture,i.TEXTURE0+W);let Gt=n.get(ot);if(ot.version!==Gt.__version||mt===!0){e.activeTexture(i.TEXTURE0+W);let bt=ce.getPrimaries(ce.workingColorSpace),kt=w.colorSpace===zi?null:ce.getPrimaries(w.colorSpace),zt=w.colorSpace===zi||bt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let vt=x(w.image,!1,s.maxTextureSize);vt=Dt(w,vt);let Ct=r.convert(w.format,w.colorSpace),Jt=r.convert(w.type),Wt=y(w.internalFormat,Ct,Jt,w.colorSpace,w.isVideoTexture);Bt(rt,w);let Tt,se=w.mipmaps,F=w.isVideoTexture!==!0,Mt=Gt.__version===void 0||mt===!0,St=ot.dataReady,Nt=S(w,vt);if(w.isDepthTexture)Wt=v(w.format===Mr,w.type),Mt&&(F?e.texStorage2D(i.TEXTURE_2D,1,Wt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,vt.width,vt.height,0,Ct,Jt,null));else if(w.isDataTexture)if(se.length>0){F&&Mt&&e.texStorage2D(i.TEXTURE_2D,Nt,Wt,se[0].width,se[0].height);for(let yt=0,ft=se.length;yt<ft;yt++)Tt=se[yt],F?St&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,yt,Wt,Tt.width,Tt.height,0,Ct,Jt,Tt.data);w.generateMipmaps=!1}else F?(Mt&&e.texStorage2D(i.TEXTURE_2D,Nt,Wt,vt.width,vt.height),St&&tt(w,vt,Ct,Jt)):e.texImage2D(i.TEXTURE_2D,0,Wt,vt.width,vt.height,0,Ct,Jt,vt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Wt,se[0].width,se[0].height,vt.depth);for(let yt=0,ft=se.length;yt<ft;yt++)if(Tt=se[yt],w.format!==On)if(Ct!==null)if(F){if(St)if(w.layerUpdates.size>0){let Ht=Oh(Tt.width,Tt.height,w.format,w.type);for(let te of w.layerUpdates){let Re=Tt.data.subarray(te*Ht/Tt.data.BYTES_PER_ELEMENT,(te+1)*Ht/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,te,Tt.width,Tt.height,1,Ct,Re)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Tt.width,Tt.height,vt.depth,Ct,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Wt,Tt.width,Tt.height,vt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Tt.width,Tt.height,vt.depth,Ct,Jt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Wt,Tt.width,Tt.height,vt.depth,0,Ct,Jt,Tt.data)}else{F&&Mt&&e.texStorage2D(i.TEXTURE_2D,Nt,Wt,se[0].width,se[0].height);for(let yt=0,ft=se.length;yt<ft;yt++)Tt=se[yt],w.format!==On?Ct!==null?F?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?St&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,yt,Wt,Tt.width,Tt.height,0,Ct,Jt,Tt.data)}else if(w.isDataArrayTexture)if(F){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Wt,vt.width,vt.height,vt.depth),St)if(w.layerUpdates.size>0){let yt=Oh(vt.width,vt.height,w.format,w.type);for(let ft of w.layerUpdates){let Ht=vt.data.subarray(ft*yt/vt.data.BYTES_PER_ELEMENT,(ft+1)*yt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,vt.width,vt.height,1,Ct,Jt,Ht)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ct,Jt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,vt.width,vt.height,vt.depth,0,Ct,Jt,vt.data);else if(w.isData3DTexture)F?(Mt&&e.texStorage3D(i.TEXTURE_3D,Nt,Wt,vt.width,vt.height,vt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ct,Jt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,vt.width,vt.height,vt.depth,0,Ct,Jt,vt.data);else if(w.isFramebufferTexture){if(Mt)if(F)e.texStorage2D(i.TEXTURE_2D,Nt,Wt,vt.width,vt.height);else{let yt=vt.width,ft=vt.height;for(let Ht=0;Ht<Nt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Wt,yt,ft,0,Ct,Jt,null),yt>>=1,ft>>=1}}else if(se.length>0){if(F&&Mt){let yt=Vt(se[0]);e.texStorage2D(i.TEXTURE_2D,Nt,Wt,yt.width,yt.height)}for(let yt=0,ft=se.length;yt<ft;yt++)Tt=se[yt],F?St&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ct,Jt,Tt):e.texImage2D(i.TEXTURE_2D,yt,Wt,Ct,Jt,Tt);w.generateMipmaps=!1}else if(F){if(Mt){let yt=Vt(vt);e.texStorage2D(i.TEXTURE_2D,Nt,Wt,yt.width,yt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Jt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ct,Jt,vt);g(w)&&m(rt),Gt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function k(I,w,W){if(w.image.length!==6)return;let rt=Zt(I,w),mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let ot=n.get(mt);if(mt.version!==ot.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let Gt=ce.getPrimaries(ce.workingColorSpace),bt=w.colorSpace===zi?null:ce.getPrimaries(w.colorSpace),kt=w.colorSpace===zi||Gt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let zt=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let ft=0;ft<6;ft++)!zt&&!vt?Ct[ft]=x(w.image[ft],!0,s.maxCubemapSize):Ct[ft]=vt?w.image[ft].image:w.image[ft],Ct[ft]=Dt(w,Ct[ft]);let Jt=Ct[0],Wt=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),se=y(w.internalFormat,Wt,Tt,w.colorSpace),F=w.isVideoTexture!==!0,Mt=ot.__version===void 0||rt===!0,St=mt.dataReady,Nt=S(w,Jt);Bt(i.TEXTURE_CUBE_MAP,w);let yt;if(zt){F&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,se,Jt.width,Jt.height);for(let ft=0;ft<6;ft++){yt=Ct[ft].mipmaps;for(let Ht=0;Ht<yt.length;Ht++){let te=yt[Ht];w.format!==On?Wt!==null?F?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,te.width,te.height,Wt,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,se,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,te.width,te.height,Wt,Tt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,se,te.width,te.height,0,Wt,Tt,te.data)}}}else{if(yt=w.mipmaps,F&&Mt){yt.length>0&&Nt++;let ft=Vt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,se,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(vt){F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ct[ft].width,Ct[ft].height,Wt,Tt,Ct[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,se,Ct[ft].width,Ct[ft].height,0,Wt,Tt,Ct[ft].data);for(let Ht=0;Ht<yt.length;Ht++){let Re=yt[Ht].image[ft].image;F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,Re.width,Re.height,Wt,Tt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,se,Re.width,Re.height,0,Wt,Tt,Re.data)}}else{F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Wt,Tt,Ct[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,se,Wt,Tt,Ct[ft]);for(let Ht=0;Ht<yt.length;Ht++){let te=yt[Ht];F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,Wt,Tt,te.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,se,Wt,Tt,te.image[ft])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),ot.__version=mt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function D(I,w,W,rt,mt,ot){let Gt=r.convert(W.format,W.colorSpace),bt=r.convert(W.type),kt=y(W.internalFormat,Gt,bt,W.colorSpace),zt=n.get(w),vt=n.get(W);if(vt.__renderTarget=w,!zt.__hasExternalTextures){let Ct=Math.max(1,w.width>>ot),Jt=Math.max(1,w.height>>ot);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ot,kt,Ct,Jt,w.depth,0,Gt,bt,null):e.texImage2D(mt,ot,kt,Ct,Jt,0,Gt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,mt,vt.__webglTexture,0,dt(w)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,mt,vt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(I,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let rt=w.depthTexture,mt=rt&&rt.isDepthTexture?rt.type:null,ot=v(w.stencilBuffer,mt),Gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=dt(w);pt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,ot,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,I)}else{let rt=w.textures;for(let mt=0;mt<rt.length;mt++){let ot=rt[mt],Gt=r.convert(ot.format,ot.colorSpace),bt=r.convert(ot.type),kt=y(ot.internalFormat,Gt,bt,ot.colorSpace),zt=dt(w);W&&pt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,kt,w.width,w.height):pt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,kt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,kt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(w.depthTexture);rt.__renderTarget=w,(!rt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let mt=rt.__webglTexture,ot=dt(w);if(w.depthTexture.format===lr)pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(w.depthTexture.format===Mr)pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function et(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",mt)};rt.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=rt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let rt=I.texture.mipmaps;rt&&rt.length>0?X(w.__webglFramebuffer[0],I):X(w.__webglFramebuffer,I)}else if(W){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=i.createRenderbuffer(),J(w.__webglDepthbuffer[rt],I,!1);else{let mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ot)}}else{let rt=I.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),J(w.__webglDepthbuffer,I,!1);else{let mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ot)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(I,w,W){let rt=n.get(I);w!==void 0&&D(rt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&et(I)}function R(I){let w=I.texture,W=n.get(I),rt=n.get(w);I.addEventListener("dispose",T);let mt=I.textures,ot=I.isWebGLCubeRenderTarget===!0,Gt=mt.length>1;if(Gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=w.version,o.memory.textures++),ot){W.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[bt]=[];for(let kt=0;kt<w.mipmaps.length;kt++)W.__webglFramebuffer[bt][kt]=i.createFramebuffer()}else W.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let bt=0;bt<w.mipmaps.length;bt++)W.__webglFramebuffer[bt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let bt=0,kt=mt.length;bt<kt;bt++){let zt=n.get(mt[bt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&pt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let bt=0;bt<mt.length;bt++){let kt=mt[bt];W.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[bt]);let zt=r.convert(kt.format,kt.colorSpace),vt=r.convert(kt.type),Ct=y(kt.internalFormat,zt,vt,kt.colorSpace,I.isXRRenderTarget===!0),Jt=dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,W.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),J(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,w);for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0)for(let kt=0;kt<w.mipmaps.length;kt++)D(W.__webglFramebuffer[bt][kt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt);else D(W.__webglFramebuffer[bt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let bt=0,kt=mt.length;bt<kt;bt++){let zt=mt[bt],vt=n.get(zt),Ct=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,vt.__webglTexture),Bt(Ct,zt),D(W.__webglFramebuffer,I,zt,i.COLOR_ATTACHMENT0+bt,Ct,0),g(zt)&&m(Ct)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,rt.__webglTexture),Bt(bt,w),w.mipmaps&&w.mipmaps.length>0)for(let kt=0;kt<w.mipmaps.length;kt++)D(W.__webglFramebuffer[kt],I,w,i.COLOR_ATTACHMENT0,bt,kt);else D(W.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,bt,0);g(w)&&m(bt),e.unbindTexture()}I.depthBuffer&&et(I)}function Z(I){let w=I.textures;for(let W=0,rt=w.length;W<rt;W++){let mt=w[W];if(g(mt)){let ot=_(I),Gt=n.get(mt).__webglTexture;e.bindTexture(ot,Gt),m(ot),e.unbindTexture()}}}let st=[],j=[];function Q(I){if(I.samples>0){if(pt(I)===!1){let w=I.textures,W=I.width,rt=I.height,mt=i.COLOR_BUFFER_BIT,ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(I),bt=w.length>1;if(bt)for(let zt=0;zt<w.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);let kt=I.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let zt=0;zt<w.length;zt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);let vt=n.get(w[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,mt,i.NEAREST),l===!0&&(st.length=0,j.length=0,st.push(i.COLOR_ATTACHMENT0+zt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push(ot),j.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let zt=0;zt<w.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);let vt=n.get(w[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function dt(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Dt(I,w){let W=I.colorSpace,rt=I.format,mt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Es&&W!==zi&&(ce.getTransfer(W)===ye?(rt!==On||mt!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=$,this.setTexture3D=lt,this.setTextureCube=q,this.rebindTextures=ct,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=D,this.useMultisampledRTT=pt}function ly(i,t){function e(n,s=zi){let r,o=ce.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===wh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===On)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Ph)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Uo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===_l||n===Ml||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Sl||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Sl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Bl||n===Ol||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Hl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:cy,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new G(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Kh,m={},_=e.getContextAttributes(),y=null,v=null,S=[],b=[],T=new at,P=null,M=new We;M.viewport=new he;let E=new We;E.viewport=new he;let C=[M,E],N=new Ya,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let k=S[U];return k===void 0&&(k=new ur,S[U]=k),k.getTargetRaySpace()},this.getControllerGrip=function(U){let k=S[U];return k===void 0&&(k=new ur,S[U]=k),k.getGripSpace()},this.getHand=function(U){let k=S[U];return k===void 0&&(k=new ur,S[U]=k),k.getHandSpace()};function O(U){let k=b.indexOf(U.inputSource);if(k===-1)return;let D=S[k];D!==void 0&&(D.update(U.inputSource,U.frame,c||o),D.dispatchEvent({type:U.type,data:U.inputSource}))}function $(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",lt);for(let U=0;U<S.length;U++){let k=b[U];k!==null&&(b[U]=null,S[U].disconnect(k))}B=null,Y=null,g.reset();for(let U in m)delete m[U];t.setRenderTarget(y),f=null,d=null,h=null,s=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",$),s.addEventListener("inputsourceschange",lt),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,J=null,X=null;_.depth&&(X=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=_.stencil?Mr:lr,J=_.stencil?_r:os);let et={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Je(d.textureWidth,d.textureHeight,{format:On,type:si,depthTexture:new po(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let D={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Je(f.framebufferWidth,f.framebufferHeight,{format:On,type:si,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function lt(U){for(let k=0;k<U.removed.length;k++){let D=U.removed[k],J=b.indexOf(D);J>=0&&(b[J]=null,S[J].disconnect(D))}for(let k=0;k<U.added.length;k++){let D=U.added[k],J=b.indexOf(D);if(J===-1){for(let et=0;et<S.length;et++)if(et>=b.length){b.push(D),J=et;break}else if(b[et]===null){b[et]=D,J=et;break}if(J===-1)break}let X=S[J];X&&X.connect(D)}}let q=new L,gt=new L;function xt(U,k,D){q.setFromMatrixPosition(k.matrixWorld),gt.setFromMatrixPosition(D.matrixWorld);let J=q.distanceTo(gt),X=k.projectionMatrix.elements,et=D.projectionMatrix.elements,ct=X[14]/(X[10]-1),R=X[14]/(X[10]+1),Z=(X[9]+1)/X[5],st=(X[9]-1)/X[5],j=(X[8]-1)/X[0],Q=(et[8]+1)/et[0],dt=ct*j,pt=ct*Q,ut=J/(-j+Q),Dt=ut*-j;if(k.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Dt),U.translateZ(ut),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),X[10]===-1)U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Vt=ct+ut,I=R+ut,w=dt-Dt,W=pt+(J-Dt),rt=Z*R/I*Vt,mt=st*R/I*Vt;U.projectionMatrix.makePerspective(w,W,rt,mt,Vt,I),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Et(U,k){k===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(k.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let k=U.near,D=U.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(D=g.depthFar)),N.near=E.near=M.near=k,N.far=E.far=M.far=D,(B!==N.near||Y!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,Y=N.far),N.layers.mask=U.layers.mask|6,M.layers.mask=N.layers.mask&3,E.layers.mask=N.layers.mask&5;let J=U.parent,X=N.cameras;Et(N,J);for(let et=0;et<X.length;et++)Et(X[et],J);X.length===2?xt(N,M,E):N.projectionMatrix.copy(M.projectionMatrix),Bt(U,N,J)};function Bt(U,k,D){D===null?U.matrix.copy(k.matrixWorld):(U.matrix.copy(D.matrixWorld),U.matrix.invert(),U.matrix.multiply(k.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Sa*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(U){return m[U]};let Zt=null;function H(U,k){if(u=k.getViewerPose(c||o),p=k,u!==null){let D=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let J=!1;D.length!==N.cameras.length&&(N.cameras.length=0,J=!0);for(let R=0;R<D.length;R++){let Z=D[R],st=null;if(f!==null)st=f.getViewport(Z);else{let Q=h.getViewSubImage(d,Z);st=Q.viewport,R===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let j=C[R];j===void 0&&(j=new We,j.layers.enable(R),j.viewport=new he,C[R]=j),j.matrix.fromArray(Z.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Z.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(st.x,st.y,st.width,st.height),R===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),J===!0&&N.cameras.push(j)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let R=h.getDepthInformation(D[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(X&&X.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let R=0;R<D.length;R++){let Z=D[R].camera;if(Z){let st=m[Z];st||(st=new mo,m[Z]=st);let j=h.getCameraImage(Z);st.sourceTexture=j}}}}for(let D=0;D<S.length;D++){let J=b[D],X=S[D];J!==null&&X!==void 0&&X.update(J,k,c||o)}Zt&&Zt(U,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),p=null}let tt=new Zf;tt.setAnimationLoop(H),this.setAnimationLoop=function(U){Zt=U},this.dispose=function(){}}},Us=new nn,uy=new Kt;function dy(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ke&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ke&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(Us)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(p(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",g));let S=y.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function u(_){let y=h();_.__bindingPointIndex=y;let v=i.createBuffer(),S=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,T=v.length;b<T;b++){let P=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,E=P.length;M<E;M++){let C=P[M];if(f(C,b,M,S)===!0){let N=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],Y=0;for(let O=0;O<B.length;O++){let $=B[O],lt=x($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,N+Y,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,Y),Y+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,v,S){let b=_.value,T=y+"_"+v;if(S[T]===void 0)return typeof b=="number"||typeof b=="boolean"?S[T]=b:S[T]=b.clone(),!0;{let P=S[T];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return S[T]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let T=0,P=y.length;T<P;T++){let M=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,C=M.length;E<C;E++){let N=M[E],B=Array.isArray(N.value)?N.value:[N.value];for(let Y=0,O=B.length;Y<O;Y++){let $=B[Y],lt=x($),q=v%S,gt=q%lt.boundary,xt=q+gt;v+=gt,xt!==0&&S-xt<lt.storage&&(v+=S-xt),N.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=lt.storage}}}let b=v%S;return b>0&&(v+=S-b),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Os=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=ve;let b=0,T=0,P=null,M=-1,E=null,C=new he,N=new he,B=null,Y=new It(0),O=0,$=e.width,lt=e.height,q=1,gt=null,xt=null,Et=new he(0,0,$,lt),Bt=new he(0,0,$,lt),Zt=!1,H=new pr,tt=!1,U=!1,k=new Kt,D=new L,J=new he,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ct(){return P===null?q:1}let R=n;function Z(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),R===null){let z="webgl2";if(R=Z(z,A),R===null)throw Z(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let st,j,Q,dt,pt,ut,Dt,Vt,I,w,W,rt,mt,ot,Gt,bt,kt,zt,vt,Ct,Jt,Wt,Tt,se;function F(){st=new I1(R),st.init(),Wt=new ly(R,st),j=new S1(R,st,t,Wt),Q=new oy(R,st),j.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),dt=new N1(R),pt=new Yv,ut=new ay(R,st,Q,pt,j,Wt,dt),Dt=new T1(v),Vt=new P1(v),I=new zm(R),Tt=new b1(R,I),w=new L1(R,I,dt,Tt),W=new F1(R,w,I,dt),vt=new U1(R,j,ut),bt=new w1(pt),rt=new qv(v,Dt,Vt,st,j,Tt,bt),mt=new dy(v,pt),ot=new Zv,Gt=new ey(st),zt=new M1(v,Dt,Vt,Q,W,f,l),kt=new sy(v,W,j),se=new fy(R,dt,j,Q),Ct=new E1(R,st,dt),Jt=new D1(R,st,dt),dt.programs=rt.programs,v.capabilities=j,v.extensions=st,v.properties=pt,v.renderLists=ot,v.shadowMap=kt,v.state=Q,v.info=dt}F();let Mt=new Qh(v,R);this.xr=Mt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize($,lt,!1))},this.getSize=function(A){return A.set($,lt)},this.setSize=function(A,z,nt=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,lt=z,e.width=Math.floor(A*q),e.height=Math.floor(z*q),nt===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set($*q,lt*q).floor()},this.setDrawingBufferSize=function(A,z,nt){$=A,lt=z,q=nt,e.width=Math.floor(A*nt),e.height=Math.floor(z*nt),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,z,nt,it){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,z,nt,it),Q.viewport(C.copy(Et).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(Bt)},this.setScissor=function(A,z,nt,it){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,z,nt,it),Q.scissor(N.copy(Bt).multiplyScalar(q).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){Q.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){gt=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,nt=!0){let it=0;if(A){let V=!1;if(P!==null){let _t=P.texture.format;V=_t===vl||_t===xl||_t===gl}if(V){let _t=P.texture.type,At=_t===si||_t===os||_t===yr||_t===_r||_t===fl||_t===pl,Ot=zt.getClearColor(),Lt=zt.getClearAlpha(),$t=Ot.r,Qt=Ot.g,qt=Ot.b;At?(p[0]=$t,p[1]=Qt,p[2]=qt,p[3]=Lt,R.clearBufferuiv(R.COLOR,0,p)):(x[0]=$t,x[1]=Qt,x[2]=qt,x[3]=Lt,R.clearBufferiv(R.COLOR,0,x))}else it|=R.COLOR_BUFFER_BIT}z&&(it|=R.DEPTH_BUFFER_BIT),nt&&(it|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt.dispose(),ot.dispose(),Gt.dispose(),pt.dispose(),Dt.dispose(),Vt.dispose(),W.dispose(),Tt.dispose(),se.dispose(),rt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",ci),Mt.removeEventListener("sessionend",ju),fs.stop()};function St(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=dt.autoReset,z=kt.enabled,nt=kt.autoUpdate,it=kt.needsUpdate,V=kt.type;F(),dt.autoReset=A,kt.enabled=z,kt.autoUpdate=nt,kt.needsUpdate=it,kt.type=V}function yt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let z=A.target;z.removeEventListener("dispose",ft),Ht(z)}function Ht(A){te(A),pt.remove(A)}function te(A){let z=pt.get(A).programs;z!==void 0&&(z.forEach(function(nt){rt.releaseProgram(nt)}),A.isShaderMaterial&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,nt,it,V,_t){z===null&&(z=X);let At=V.isMesh&&V.matrixWorld.determinant()<0,Ot=y0(A,z,nt,it,V);Q.setMaterial(it,At);let Lt=nt.index,$t=1;if(it.wireframe===!0){if(Lt=w.getWireframeAttribute(nt),Lt===void 0)return;$t=2}let Qt=nt.drawRange,qt=nt.attributes.position,le=Qt.start*$t,be=(Qt.start+Qt.count)*$t;_t!==null&&(le=Math.max(le,_t.start*$t),be=Math.min(be,(_t.start+_t.count)*$t)),Lt!==null?(le=Math.max(le,0),be=Math.min(be,Lt.count)):qt!=null&&(le=Math.max(le,0),be=Math.min(be,qt.count));let He=be-le;if(He<0||He===1/0)return;Tt.setup(V,it,Ot,nt,Lt);let Ie,we=Ct;if(Lt!==null&&(Ie=I.get(Lt),we=Jt,we.setIndex(Ie)),V.isMesh)it.wireframe===!0?(Q.setLineWidth(it.wireframeLinewidth*ct()),we.setMode(R.LINES)):we.setMode(R.TRIANGLES);else if(V.isLine){let Yt=it.linewidth;Yt===void 0&&(Yt=1),Q.setLineWidth(Yt*ct()),V.isLineSegments?we.setMode(R.LINES):V.isLineLoop?we.setMode(R.LINE_LOOP):we.setMode(R.LINE_STRIP)}else V.isPoints?we.setMode(R.POINTS):V.isSprite&&we.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Yt=V._multiDrawStarts,Be=V._multiDrawCounts,me=V._multiDrawCount,Cn=Lt?I.get(Lt).bytesPerElement:1,Ys=pt.get(it).currentProgram.getUniforms();for(let Pn=0;Pn<me;Pn++)Ys.setValue(R,"_gl_DrawID",Pn),we.render(Yt[Pn]/Cn,Be[Pn])}else if(V.isInstancedMesh)we.renderInstances(le,He,V.count);else if(nt.isInstancedBufferGeometry){let Yt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Be=Math.min(nt.instanceCount,Yt);we.renderInstances(le,He,Be)}else we.render(le,He)};function Re(A,z,nt){A.transparent===!0&&A.side===pe&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,Zo(A,z,nt),A.side=Ni,A.needsUpdate=!0,Zo(A,z,nt),A.side=pe):Zo(A,z,nt)}this.compile=function(A,z,nt=null){nt===null&&(nt=A),m=Gt.get(nt),m.init(z),y.push(m),nt.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),A!==nt&&A.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let it=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){let Ot=_t[At];Re(Ot,nt,V),it.add(Ot)}else Re(_t,nt,V),it.add(_t)}),m=y.pop(),it},this.compileAsync=function(A,z,nt=null){let it=this.compile(A,z,nt);return new Promise(V=>{function _t(){if(it.forEach(function(At){pt.get(At).currentProgram.isReady()&&it.delete(At)}),it.size===0){V(A);return}setTimeout(_t,10)}st.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let _e=null;function Ai(A){_e&&_e(A)}function ci(){fs.stop()}function ju(){fs.start()}let fs=new Zf;fs.setAnimationLoop(Ai),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(A){_e=A,Mt.setAnimationLoop(A),A===null?fs.stop():fs.start()},Mt.addEventListener("sessionstart",ci),Mt.addEventListener("sessionend",ju),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(z),z=Mt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,P),m=Gt.get(A,y.length),m.init(z),y.push(m),k.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H.setFromProjectionMatrix(k,ei,z.reversedDepth),U=this.localClippingEnabled,tt=bt.init(this.clippingPlanes,U),g=ot.get(A,_.length),g.init(),_.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){let _t=v.xr.getDepthSensingMesh();_t!==null&&Cc(_t,z,-1/0,v.sortObjects)}Cc(A,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(gt,xt),et=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,et&&zt.addToRenderList(g,A),this.info.render.frame++,tt===!0&&bt.beginShadows();let nt=m.state.shadowsArray;kt.render(nt,A,z),tt===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,V=g.transmissive;if(m.setupLights(),z.isArrayCamera){let _t=z.cameras;if(V.length>0)for(let At=0,Ot=_t.length;At<Ot;At++){let Lt=_t[At];ed(it,V,A,Lt)}et&&zt.render(A);for(let At=0,Ot=_t.length;At<Ot;At++){let Lt=_t[At];td(g,A,Lt,Lt.viewport)}}else V.length>0&&ed(it,V,A,z),et&&zt.render(A),td(g,A,z);P!==null&&T===0&&(ut.updateMultisampleRenderTarget(P),ut.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,z),Tt.resetDefaultState(),M=-1,E=null,y.pop(),y.length>0?(m=y[y.length-1],tt===!0&&bt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Cc(A,z,nt,it){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||H.intersectsSprite(A)){it&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4(k);let At=W.update(A),Ot=A.material;Ot.visible&&g.push(A,At,Ot,nt,J.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||H.intersectsObject(A))){let At=W.update(A),Ot=A.material;if(it&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),J.copy(At.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4(k)),Array.isArray(Ot)){let Lt=At.groups;for(let $t=0,Qt=Lt.length;$t<Qt;$t++){let qt=Lt[$t],le=Ot[qt.materialIndex];le&&le.visible&&g.push(A,At,le,nt,J.z,qt)}}else Ot.visible&&g.push(A,At,Ot,nt,J.z,null)}}let _t=A.children;for(let At=0,Ot=_t.length;At<Ot;At++)Cc(_t[At],z,nt,it)}function td(A,z,nt,it){let V=A.opaque,_t=A.transmissive,At=A.transparent;m.setupLightsView(nt),tt===!0&&bt.setGlobalState(v.clippingPlanes,nt),it&&Q.viewport(C.copy(it)),V.length>0&&$o(V,z,nt),_t.length>0&&$o(_t,z,nt),At.length>0&&$o(At,z,nt),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function ed(A,z,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[it.id]===void 0&&(m.state.transmissionRenderTarget[it.id]=new Je(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?xn:si,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let _t=m.state.transmissionRenderTarget[it.id],At=it.viewport||C;_t.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);let Ot=v.getRenderTarget(),Lt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(_t),v.getClearColor(Y),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),et&&zt.render(nt);let Qt=v.toneMapping;v.toneMapping=Oi;let qt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),m.setupLightsView(it),tt===!0&&bt.setGlobalState(v.clippingPlanes,it),$o(A,nt,it),ut.updateMultisampleRenderTarget(_t),ut.updateRenderTargetMipmap(_t),st.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let be=0,He=z.length;be<He;be++){let Ie=z[be],we=Ie.object,Yt=Ie.geometry,Be=Ie.material,me=Ie.group;if(Be.side===pe&&we.layers.test(it.layers)){let Cn=Be.side;Be.side=Ke,Be.needsUpdate=!0,nd(we,nt,it,Yt,Be,me),Be.side=Cn,Be.needsUpdate=!0,le=!0}}le===!0&&(ut.updateMultisampleRenderTarget(_t),ut.updateRenderTargetMipmap(_t))}v.setRenderTarget(Ot,Lt,$t),v.setClearColor(Y,O),qt!==void 0&&(it.viewport=qt),v.toneMapping=Qt}function $o(A,z,nt){let it=z.isScene===!0?z.overrideMaterial:null;for(let V=0,_t=A.length;V<_t;V++){let At=A[V],Ot=At.object,Lt=At.geometry,$t=At.group,Qt=At.material;Qt.allowOverride===!0&&it!==null&&(Qt=it),Ot.layers.test(nt.layers)&&nd(Ot,z,nt,Lt,Qt,$t)}}function nd(A,z,nt,it,V,_t){A.onBeforeRender(v,z,nt,it,V,_t),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(v,z,nt,it,A,_t),V.transparent===!0&&V.side===pe&&V.forceSinglePass===!1?(V.side=Ke,V.needsUpdate=!0,v.renderBufferDirect(nt,z,it,V,A,_t),V.side=Ni,V.needsUpdate=!0,v.renderBufferDirect(nt,z,it,V,A,_t),V.side=pe):v.renderBufferDirect(nt,z,it,V,A,_t),A.onAfterRender(v,z,nt,it,V,_t)}function Zo(A,z,nt){z.isScene!==!0&&(z=X);let it=pt.get(A),V=m.state.lights,_t=m.state.shadowsArray,At=V.state.version,Ot=rt.getParameters(A,V.state,_t,z,nt),Lt=rt.getProgramCacheKey(Ot),$t=it.programs;it.environment=A.isMeshStandardMaterial?z.environment:null,it.fog=z.fog,it.envMap=(A.isMeshStandardMaterial?Vt:Dt).get(A.envMap||it.environment),it.envMapRotation=it.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",ft),$t=new Map,it.programs=$t);let Qt=$t.get(Lt);if(Qt!==void 0){if(it.currentProgram===Qt&&it.lightsStateVersion===At)return sd(A,Ot),Qt}else Ot.uniforms=rt.getUniforms(A),A.onBeforeCompile(Ot,v),Qt=rt.acquireProgram(Ot,Lt),$t.set(Lt,Qt),it.uniforms=Ot.uniforms;let qt=it.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qt.clippingPlanes=bt.uniform),sd(A,Ot),it.needsLights=M0(A),it.lightsStateVersion=At,it.needsLights&&(qt.ambientLightColor.value=V.state.ambient,qt.lightProbe.value=V.state.probe,qt.directionalLights.value=V.state.directional,qt.directionalLightShadows.value=V.state.directionalShadow,qt.spotLights.value=V.state.spot,qt.spotLightShadows.value=V.state.spotShadow,qt.rectAreaLights.value=V.state.rectArea,qt.ltc_1.value=V.state.rectAreaLTC1,qt.ltc_2.value=V.state.rectAreaLTC2,qt.pointLights.value=V.state.point,qt.pointLightShadows.value=V.state.pointShadow,qt.hemisphereLights.value=V.state.hemi,qt.directionalShadowMap.value=V.state.directionalShadowMap,qt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,qt.spotShadowMap.value=V.state.spotShadowMap,qt.spotLightMatrix.value=V.state.spotLightMatrix,qt.spotLightMap.value=V.state.spotLightMap,qt.pointShadowMap.value=V.state.pointShadowMap,qt.pointShadowMatrix.value=V.state.pointShadowMatrix),it.currentProgram=Qt,it.uniformsList=null,Qt}function id(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Sr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function sd(A,z){let nt=pt.get(A);nt.outputColorSpace=z.outputColorSpace,nt.batching=z.batching,nt.batchingColor=z.batchingColor,nt.instancing=z.instancing,nt.instancingColor=z.instancingColor,nt.instancingMorph=z.instancingMorph,nt.skinning=z.skinning,nt.morphTargets=z.morphTargets,nt.morphNormals=z.morphNormals,nt.morphColors=z.morphColors,nt.morphTargetsCount=z.morphTargetsCount,nt.numClippingPlanes=z.numClippingPlanes,nt.numIntersection=z.numClipIntersection,nt.vertexAlphas=z.vertexAlphas,nt.vertexTangents=z.vertexTangents,nt.toneMapping=z.toneMapping}function y0(A,z,nt,it,V){z.isScene!==!0&&(z=X),ut.resetTextureUnits();let _t=z.fog,At=it.isMeshStandardMaterial?z.environment:null,Ot=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Es,Lt=(it.isMeshStandardMaterial?Vt:Dt).get(it.envMap||At),$t=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Qt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),qt=!!nt.morphAttributes.position,le=!!nt.morphAttributes.normal,be=!!nt.morphAttributes.color,He=Oi;it.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(He=v.toneMapping);let Ie=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,we=Ie!==void 0?Ie.length:0,Yt=pt.get(it),Be=m.state.lights;if(tt===!0&&(U===!0||A!==E)){let pn=A===E&&it.id===M;bt.setState(it,A,pn)}let me=!1;it.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Be.state.version||Yt.outputColorSpace!==Ot||V.isBatchedMesh&&Yt.batching===!1||!V.isBatchedMesh&&Yt.batching===!0||V.isBatchedMesh&&Yt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Yt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Yt.instancing===!1||!V.isInstancedMesh&&Yt.instancing===!0||V.isSkinnedMesh&&Yt.skinning===!1||!V.isSkinnedMesh&&Yt.skinning===!0||V.isInstancedMesh&&Yt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Yt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Yt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Yt.instancingMorph===!1&&V.morphTexture!==null||Yt.envMap!==Lt||it.fog===!0&&Yt.fog!==_t||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==bt.numPlanes||Yt.numIntersection!==bt.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==Qt||Yt.morphTargets!==qt||Yt.morphNormals!==le||Yt.morphColors!==be||Yt.toneMapping!==He||Yt.morphTargetsCount!==we)&&(me=!0):(me=!0,Yt.__version=it.version);let Cn=Yt.currentProgram;me===!0&&(Cn=Zo(it,z,V));let Ys=!1,Pn=!1,Gr=!1,Oe=Cn.getUniforms(),zn=Yt.uniforms;if(Q.useProgram(Cn.program)&&(Ys=!0,Pn=!0,Gr=!0),it.id!==M&&(M=it.id,Pn=!0),Ys||E!==A){Q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Oe.setValue(R,"projectionMatrix",A.projectionMatrix),Oe.setValue(R,"viewMatrix",A.matrixWorldInverse);let yn=Oe.map.cameraPosition;yn!==void 0&&yn.setValue(R,D.setFromMatrixPosition(A.matrixWorld)),j.logarithmicDepthBuffer&&Oe.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Oe.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,Pn=!0,Gr=!0)}if(V.isSkinnedMesh){Oe.setOptional(R,V,"bindMatrix"),Oe.setOptional(R,V,"bindMatrixInverse");let pn=V.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Oe.setValue(R,"boneTexture",pn.boneTexture,ut))}V.isBatchedMesh&&(Oe.setOptional(R,V,"batchingTexture"),Oe.setValue(R,"batchingTexture",V._matricesTexture,ut),Oe.setOptional(R,V,"batchingIdTexture"),Oe.setValue(R,"batchingIdTexture",V._indirectTexture,ut),Oe.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Oe.setValue(R,"batchingColorTexture",V._colorsTexture,ut));let Hn=nt.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&vt.update(V,nt,Cn),(Pn||Yt.receiveShadow!==V.receiveShadow)&&(Yt.receiveShadow=V.receiveShadow,Oe.setValue(R,"receiveShadow",V.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(zn.envMap.value=Lt,zn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&z.environment!==null&&(zn.envMapIntensity.value=z.environmentIntensity),Pn&&(Oe.setValue(R,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&_0(zn,Gr),_t&&it.fog===!0&&mt.refreshFogUniforms(zn,_t),mt.refreshMaterialUniforms(zn,it,q,lt,m.state.transmissionRenderTarget[A.id]),Sr.upload(R,id(Yt),zn,ut)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Sr.upload(R,id(Yt),zn,ut),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Oe.setValue(R,"center",V.center),Oe.setValue(R,"modelViewMatrix",V.modelViewMatrix),Oe.setValue(R,"normalMatrix",V.normalMatrix),Oe.setValue(R,"modelMatrix",V.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let pn=it.uniformsGroups;for(let yn=0,Pc=pn.length;yn<Pc;yn++){let ps=pn[yn];se.update(ps,Cn),se.bind(ps,Cn)}}return Cn}function _0(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function M0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,z,nt){let it=pt.get(A);it.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),pt.get(A.texture).__webglTexture=z,pt.get(A.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let nt=pt.get(A);nt.__webglFramebuffer=z,nt.__useDefaultFramebuffer=z===void 0};let b0=R.createFramebuffer();this.setRenderTarget=function(A,z=0,nt=0){P=A,b=z,T=nt;let it=!0,V=null,_t=!1,At=!1;if(A){let Lt=pt.get(A);if(Lt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(R.FRAMEBUFFER,null),it=!1;else if(Lt.__webglFramebuffer===void 0)ut.setupRenderTarget(A);else if(Lt.__hasExternalTextures)ut.rebindTextures(A,pt.get(A.texture).__webglTexture,pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qt=A.depthTexture;if(Lt.__boundDepthTexture!==qt){if(qt!==null&&pt.has(qt)&&(A.width!==qt.image.width||A.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(A)}}let $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);let Qt=pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[z])?V=Qt[z][nt]:V=Qt[z],_t=!0):A.samples>0&&ut.useMultisampledRTT(A)===!1?V=pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?V=Qt[nt]:V=Qt,C.copy(A.viewport),N.copy(A.scissor),B=A.scissorTest}else C.copy(Et).multiplyScalar(q).floor(),N.copy(Bt).multiplyScalar(q).floor(),B=Zt;if(nt!==0&&(V=b0),Q.bindFramebuffer(R.FRAMEBUFFER,V)&&it&&Q.drawBuffers(A,V),Q.viewport(C),Q.scissor(N),Q.setScissorTest(B),_t){let Lt=pt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,nt)}else if(At){let Lt=z;for(let $t=0;$t<A.textures.length;$t++){let Qt=pt.get(A.textures[$t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+$t,Qt.__webglTexture,nt,Lt)}}else if(A!==null&&nt!==0){let Lt=pt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Lt.__webglTexture,nt)}M=-1},this.readRenderTargetPixels=function(A,z,nt,it,V,_t,At,Ot=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){Q.bindFramebuffer(R.FRAMEBUFFER,Lt);try{let $t=A.textures[Ot],Qt=$t.format,qt=$t.type;if(!j.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-it&&nt>=0&&nt<=A.height-V&&(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ot),R.readPixels(z,nt,it,V,Wt.convert(Qt),Wt.convert(qt),_t))}finally{let $t=P!==null?pt.get(P).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,z,nt,it,V,_t,At,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(z>=0&&z<=A.width-it&&nt>=0&&nt<=A.height-V){Q.bindFramebuffer(R.FRAMEBUFFER,Lt);let $t=A.textures[Ot],Qt=$t.format,qt=$t.type;if(!j.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,le),R.bufferData(R.PIXEL_PACK_BUFFER,_t.byteLength,R.STREAM_READ),A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ot),R.readPixels(z,nt,it,V,Wt.convert(Qt),Wt.convert(qt),0);let be=P!==null?pt.get(P).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,be);let He=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await yf(R,He,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,le),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_t),R.deleteBuffer(le),R.deleteSync(He),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,nt=0){let it=Math.pow(2,-nt),V=Math.floor(A.image.width*it),_t=Math.floor(A.image.height*it),At=z!==null?z.x:0,Ot=z!==null?z.y:0;ut.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,nt,0,0,At,Ot,V,_t),Q.unbindTexture()};let E0=R.createFramebuffer(),S0=R.createFramebuffer();this.copyTextureToTexture=function(A,z,nt=null,it=null,V=0,_t=null){_t===null&&(V!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=V,V=0):_t=0);let At,Ot,Lt,$t,Qt,qt,le,be,He,Ie=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(nt!==null)At=nt.max.x-nt.min.x,Ot=nt.max.y-nt.min.y,Lt=nt.isBox3?nt.max.z-nt.min.z:1,$t=nt.min.x,Qt=nt.min.y,qt=nt.isBox3?nt.min.z:0;else{let Hn=Math.pow(2,-V);At=Math.floor(Ie.width*Hn),Ot=Math.floor(Ie.height*Hn),A.isDataArrayTexture?Lt=Ie.depth:A.isData3DTexture?Lt=Math.floor(Ie.depth*Hn):Lt=1,$t=0,Qt=0,qt=0}it!==null?(le=it.x,be=it.y,He=it.z):(le=0,be=0,He=0);let we=Wt.convert(z.format),Yt=Wt.convert(z.type),Be;z.isData3DTexture?(ut.setTexture3D(z,0),Be=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ut.setTexture2DArray(z,0),Be=R.TEXTURE_2D_ARRAY):(ut.setTexture2D(z,0),Be=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);let me=R.getParameter(R.UNPACK_ROW_LENGTH),Cn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ys=R.getParameter(R.UNPACK_SKIP_PIXELS),Pn=R.getParameter(R.UNPACK_SKIP_ROWS),Gr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ie.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ie.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$t),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,qt);let Oe=A.isDataArrayTexture||A.isData3DTexture,zn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Hn=pt.get(A),pn=pt.get(z),yn=pt.get(Hn.__renderTarget),Pc=pt.get(pn.__renderTarget);Q.bindFramebuffer(R.READ_FRAMEBUFFER,yn.__webglFramebuffer),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,Pc.__webglFramebuffer);for(let ps=0;ps<Lt;ps++)Oe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pt.get(A).__webglTexture,V,qt+ps),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pt.get(z).__webglTexture,_t,He+ps)),R.blitFramebuffer($t,Qt,At,Ot,le,be,At,Ot,R.DEPTH_BUFFER_BIT,R.NEAREST);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||pt.has(A)){let Hn=pt.get(A),pn=pt.get(z);Q.bindFramebuffer(R.READ_FRAMEBUFFER,E0),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,S0);for(let yn=0;yn<Lt;yn++)Oe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Hn.__webglTexture,V,qt+yn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Hn.__webglTexture,V),zn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pn.__webglTexture,_t,He+yn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,pn.__webglTexture,_t),V!==0?R.blitFramebuffer($t,Qt,At,Ot,le,be,At,Ot,R.COLOR_BUFFER_BIT,R.NEAREST):zn?R.copyTexSubImage3D(Be,_t,le,be,He+yn,$t,Qt,At,Ot):R.copyTexSubImage2D(Be,_t,le,be,$t,Qt,At,Ot);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else zn?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Be,_t,le,be,He,At,Ot,Lt,we,Yt,Ie.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Be,_t,le,be,He,At,Ot,Lt,we,Ie.data):R.texSubImage3D(Be,_t,le,be,He,At,Ot,Lt,we,Yt,Ie):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,_t,le,be,At,Ot,we,Yt,Ie.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,_t,le,be,Ie.width,Ie.height,we,Ie.data):R.texSubImage2D(R.TEXTURE_2D,_t,le,be,At,Ot,we,Yt,Ie);R.pixelStorei(R.UNPACK_ROW_LENGTH,me),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Cn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ys),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Gr),_t===0&&z.generateMipmaps&&R.generateMipmap(Be),Q.unbindTexture()},this.initRenderTarget=function(A){pt.get(A).__webglFramebuffer===void 0&&ut.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ut.setTextureCube(A,0):A.isData3DTexture?ut.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ut.setTexture2DArray(A,0):ut.setTexture2D(A,0),Q.unbindTexture()},this.resetState=function(){b=0,T=0,P=null,Q.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function ks(i,t){let e=[];for(let n=0;n<t;n++){let s=[];for(let r=0;r<i;r++)s.push(r===0||n===0||r===i-1||n===t-1?"W":"#");e.push(s)}return e}function Xt(i,t,e,n,s,r){for(let o=e;o<=s;o++)for(let a=t;a<=n;a++)i[o][a]=r}function zs(i,t){for(let[e,n,s]of t)i[s][n]=e}function py(){let i=ks(34,26);return Xt(i,1,15,13,24,"."),Xt(i,5,4,7,14,"."),Xt(i,5,1,32,3,"."),Xt(i,22,5,32,13,";"),Xt(i,10,5,19,13,","),Xt(i,25,9,27,11,"G"),zs(i,[["D",25,4],["D",26,4],["d",14,4],["d",15,4],["S",6,22],["Q",9,17],["Q",10,17],["Q",11,17],["B",2,19],["B",2,22],["P",1,15],["P",13,15],["P",13,24],["C",11,21],["C",11,22],["C",11,23],["n",10,18],["N",14,2],["N",24,2],["n",6,10],["Y",18,3],["T",31,3],["I",7,5],["P",32,1],["H",20,1],["X",29,9],["M",32,6],["M",32,12],["n",30,11],["b",11,6],["b",11,10],["b",18,6],["b",18,10],["n",13,8],["V",12,13],["N",4,18]]),{id:1,title:"The Skier",patient:"Sven",age:34,feature:"cast",story:"Skied straight into a ski-lift pylon. His leg cast is the size of a canoe.",dest:"X-Ray",floors:[{grid:i,labels:[[25.5,4,"X-Ray","Radiology"],[14.5,4,"Ward 3",""],[6,15,"Main corridor",""]]}],start:{x:6,z:22,h:0,floor:0},goalFloor:0,gags:[],skin:[.98,.83,.74],hint:!0}}function my(){let i=ks(46,32);return Xt(i,1,22,10,30,","),Xt(i,12,1,14,30,"."),Xt(i,12,1,44,3,"."),Xt(i,12,14,44,16,"."),Xt(i,42,1,44,30,"."),Xt(i,12,28,44,30,"."),Xt(i,16,5,26,12,","),Xt(i,30,18,40,26,";"),Xt(i,16,18,27,26,","),Xt(i,34,21,36,23,"G"),zs(i,[["d",11,25],["d",11,26],["D",12,9],["D",13,9],["D",14,9],["D",28,14],["D",28,15],["D",28,16],["D",30,1],["D",30,2],["D",30,3],["d",20,13],["d",21,13],["d",22,13],["D",34,17],["D",35,17],["d",20,17],["d",21,17],["d",21,27],["d",22,27],["S",5,26],["b",2,23],["b",2,28],["b",8,23],["n",4,23],["I",3,25],["P",10,30],["A",21,6],["c",18,8],["c",19,8],["c",23,8],["c",24,8],["c",18,10],["c",19,10],["c",23,10],["c",24,10],["g",17,9],["g",25,9],["g",18,11],["g",24,11],["g",20,6],["g",22,6],["P",16,5],["P",26,5],["k",18,20],["k",22,20],["k",25,20],["k",18,24],["k",22,24],["k",25,23],["n",19,21],["n",23,23],["N",20,22],["V",27,18],["N",13,20],["N",13,6],["N",18,15],["N",25,15],["N",33,15],["N",40,15],["n",31,14],["Y",24,16],["T",38,16],["H",16,14],["P",44,14],["N",30,29],["N",43,20],["K",36,2],["P",12,1],["I",41,14],["E",38,22],["M",40,18],["M",40,26],["n",37,24],["B",26,16],["B",32,14]]),{id:2,title:"The Hot Dog Champion",patient:"Barry",age:51,feature:"belly",story:"Won the county hot-dog contest. Then the belly won. It wobbles with every bump.",dest:"Endoscopy",floors:[{grid:i,labels:[[13,9,"West wing",""],[21,13,"Chapel","wedding today"],[34.5,17,"Endoscopy","Gastro"],[21,17,"Canteen",""],[11,25.5,"Ward 5",""],[28,15,"Clinics",""],[30,2,"North wing",""]]}],start:{x:5,z:26,h:90,floor:0},goalFloor:0,gags:[{x:21,z:15,floor:0}],skin:[.95,.78,.68]}}function gy(){let i=ks(40,28),t=ks(40,28);return Xt(i,3,24,36,26,"."),Xt(i,18,20,20,23,"."),Xt(i,14,16,24,19,"."),Xt(i,18,12,20,14,"L"),Xt(i,3,12,15,21,","),Xt(i,23,8,36,13,","),Xt(i,25,15,36,22,";"),zs(i,[["l",18,15],["l",19,15],["l",20,15],["d",16,20],["d",17,20],["d",9,22],["d",10,22],["d",9,23],["d",10,23],["d",30,23],["d",31,23],["d",25,18],["d",25,19],["S",34,25],["C",5,13],["C",6,13],["C",7,13],["C",5,16],["C",6,16],["C",7,16],["C",11,13],["C",12,13],["n",6,14],["n",12,17],["Q",13,20],["b",27,16],["b",31,16],["b",35,16],["n",29,19],["I",28,17],["M",36,21],["B",14,18],["B",24,18],["P",14,16],["P",24,16],["n",22,17],["V",24,19],["N",26,25],["N",12,25],["Y",22,24],["H",5,26],["T",36,24],["P",3,24],["N",19,21],["I",33,26]]),Xt(t,18,12,20,14,"L"),Xt(t,14,7,24,10,"."),Xt(t,18,4,20,6,"."),Xt(t,2,1,37,3,"."),Xt(t,3,5,12,12,";"),Xt(t,5,7,7,9,"G"),Xt(t,26,5,37,12,","),Xt(t,26,15,37,25,","),Xt(t,2,15,15,25,","),zs(t,[["l",18,11],["l",19,11],["l",20,11],["D",6,4],["D",7,4],["D",30,4],["D",31,4],["D",12,1],["D",12,2],["D",12,3],["E",9,8],["M",3,11],["M",12,6],["n",10,10],["b",4,11],["b",28,6],["b",33,6],["n",30,9],["I",34,9],["P",37,1],["B",14,9],["B",24,9],["P",14,7],["P",24,7],["n",16,8],["N",22,2],["N",8,2],["N",30,2],["T",2,3],["K",16,3],["Y",15,1],["H",26,3]]),{id:3,title:"The Beehive",patient:"Rosa",age:78,feature:"hair",story:"Fainted at her hair appointment. The beehive is a metre tall and it is not coming down.",dest:"Cardiology",floors:[{grid:i,labels:[[19,15,"Lifts","all floors"],[16.5,20,"Outpatients",""],[30.5,23,"A&E","emergency"],[25,18.5,"Bays 1\u20136",""]]},{grid:t,labels:[[19,11,"Floor 2",""],[6.5,4,"Cardiology","heart centre"],[30.5,4,"Maternity",""],[12,2,"West wing",""]]}],start:{x:34,z:25,h:270,floor:0},goalFloor:1,gags:[],skin:[.96,.82,.74],lift:{x0:18,z0:12,x1:20,z1:14,doors:[{floor:0,side:"S"},{floor:1,side:"N"}]}}}function xy(){let i=ks(48,30);return Xt(i,1,1,40,3,"."),Xt(i,38,1,40,14,"."),Xt(i,8,12,40,14,"."),Xt(i,18,8,28,18,","),Xt(i,8,12,10,27,"."),Xt(i,8,25,46,27,"."),Xt(i,36,17,46,23,";"),Xt(i,40,19,42,21,"G"),Xt(i,12,17,16,23,","),Xt(i,30,4,36,10,";"),Xt(i,2,5,16,10,","),zs(i,[["S",3,2],["D",20,1],["D",20,2],["D",20,3],["D",38,8],["D",39,8],["D",40,8],["D",22,25],["D",22,26],["D",22,27],["D",40,24],["D",41,24],["d",33,3],["d",34,3],["d",9,4],["d",10,4],["d",11,17],["d",11,18],["k",20,9],["k",24,9],["k",27,10],["k",20,17],["k",24,17],["k",27,16],["n",21,10],["n",25,16],["N",23,11],["N",21,16],["N",26,13],["V",28,8],["V",18,18],["P",18,8],["P",28,18],["N",10,2],["N",28,2],["N",34,2],["Y",15,2],["Y",39,11],["K",24,3],["H",36,1],["T",30,14],["N",34,13],["N",13,13],["Y",9,20],["N",9,16],["N",15,26],["N",28,26],["N",36,26],["K",32,25],["I",44,25],["P",46,25],["n",42,26],["E",44,20],["M",46,18],["n",38,22],["I",38,18],["b",4,6],["b",8,6],["b",12,6],["n",6,8],["M",32,5],["n",33,8],["P",1,1],["B",6,3]]),{id:4,title:"The DIY Thumb",patient:"Hank",age:45,feature:"thumb",story:"Missed the nail. Hit the thumb. The thumb is now the size of a pineapple and it throbs.",dest:"Hand Surgery",floors:[{grid:i,labels:[[20,2,"East wing",""],[39,8,"Canteen","this way"],[22,26,"Surgery",""],[40.5,24,"Hand Surgery","plastics"],[33.5,3,"Pharmacy",""],[9.5,4,"Ward 7",""]]}],start:{x:3,z:2,h:90,floor:0},goalFloor:0,gags:[{x:23,z:13,floor:0}],skin:[.88,.7,.58]}}function vy(){let i=ks(52,28),t=ks(52,28);return Xt(i,2,8,18,26,"."),Xt(i,19,14,32,16,"."),Xt(i,34,14,36,16,"L"),Xt(i,20,18,31,25,","),Xt(i,22,4,32,11,";"),zs(i,[["l",33,14],["l",33,15],["l",33,16],["S",9,24],["Q",12,18],["Q",13,18],["Q",14,18],["n",13,17],["P",2,8],["P",18,8],["P",2,26],["P",18,26],["B",3,12],["B",3,16],["B",3,20],["B",17,22],["V",18,12],["N",6,14],["N",10,10],["N",15,22],["n",5,20],["n",12,13],["n",16,11],["H",7,18],["I",15,15],["N",24,15],["N",29,15],["Y",21,16],["d",25,17],["d",26,17],["d",27,13],["d",28,13],["C",22,20],["C",23,20],["C",24,20],["n",28,22],["b",24,6],["b",29,6],["n",26,9]]),Xt(t,37,14,48,16,"."),Xt(t,34,14,36,16,"L"),Xt(t,46,1,48,16,"."),Xt(t,14,1,48,3,"."),Xt(t,18,5,38,12,","),Xt(t,27,7,29,9,"G"),Xt(t,2,5,13,12,","),Xt(t,37,18,50,25,","),zs(t,[["l",37,14],["l",37,15],["l",37,16],["D",46,8],["D",47,8],["D",48,8],["D",27,4],["D",28,4],["D",29,4],["D",14,1],["D",14,2],["D",14,3],["A",28,6],["c",22,8],["c",23,8],["c",24,8],["c",32,8],["c",33,8],["c",34,8],["c",22,10],["c",23,10],["c",24,10],["c",32,10],["c",33,10],["c",34,10],["g",21,9],["g",25,9],["g",31,9],["g",35,9],["g",22,11],["g",34,11],["g",26,6],["g",30,6],["g",19,6],["g",37,6],["P",18,5],["P",38,5],["P",18,12],["P",38,12],["N",42,15],["N",47,5],["N",40,2],["N",32,2],["N",22,2],["Y",44,14],["T",48,12],["K",36,3],["H",47,1],["n",40,16],["d",42,17],["d",43,17],["b",39,20],["b",44,20],["n",46,23],["I",40,23]]),{id:5,title:"The Groom",patient:"Kevin",age:29,feature:"nose",story:"Broke his nose at his own stag do. The wedding starts in two minutes, upstairs in the hospital chapel.",dest:"Chapel",floors:[{grid:i,labels:[[33,15,"Lifts","chapel floor 2"],[26.5,17,"Clinic",""],[27.5,13,"Imaging",""]]},{grid:t,labels:[[37,15,"Floor 2",""],[47,8,"North wing",""],[28,4,"Chapel","wedding 12:00"],[14,2,"West wing",""],[42.5,17,"Ward 9",""]]}],start:{x:9,z:24,h:0,floor:0},goalFloor:1,gags:[{x:47,z:10,floor:1}],skin:[.92,.76,.64],lift:{x0:34,z0:14,x1:36,z1:16,doors:[{floor:0,side:"W"},{floor:1,side:"E"}]}}}var Gi=[py(),my(),gy(),xy(),vy()],Sn=i=>i==="#"||i==="W",tp=new Set([".",",",";","D","d","L","l","S","G"]);function tu(i,t,e){let n=i[e][t];if(n==="."||n===","||n===";")return n;if(n==="G")return";";if(n==="L")return"L";let s={".":0,",":0,";":0};for(let a=1;a<=2;a++)for(let l=-a;l<=a;l++)for(let c=-a;c<=a;c++){let u=i[e+l]?.[t+c];u in s?s[u]++:u==="G"&&s[";"]++}let r=".",o=-1;for(let a in s)s[a]>o&&(o=s[a],r=a);return r}function De(i=1){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Bo=new Uint8Array(512);{let i=De(1337),t=[...Array(256).keys()];for(let e=255;e>0;e--){let n=i()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Bo[e]=t[e&255]}var Ql=i=>i*i*(3-2*i);function yy(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=(f,p)=>Bo[Bo[f&255]+p&255]/255,a=Ql(s),l=Ql(r),c=o(e,n),u=o(e+1,n),h=o(e,n+1),d=o(e+1,n+1);return c+(u-c)*a+(h-c)*l+(c-u-h+d)*a*l}function rn(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=x=>(x%e+e)%e,l=(x,g)=>Bo[Bo[a(x)]+a(g)&255]/255,c=Ql(r),u=Ql(o),h=l(n,s),d=l(n+1,s),f=l(n,s+1),p=l(n+1,s+1);return h+(d-h)*c+(f-h)*u+(h-d-f+p)*c*u}function ri(i,t,e=4,n=0){let s=0,r=.5,o=1,a=0;for(let l=0;l<e;l++)s+=r*(n?rn(i*o,t*o,n*o):yy(i*o,t*o)),a+=r,r*=.5,o*=2;return s/a}var xe=(i,t,e)=>i<t?t:i>e?e:i,_y=(i,t,e)=>i+(t-i)*e,wn=(i,t,e,n)=>_y(i,t,1-Math.exp(-e*n)),vi=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var yi=typeof document<"u",ip=8;function sp(i){ip=i}function qn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function as(i,t=!0,e=!0){let n=new Nn(i);return t&&(n.colorSpace=ve),e&&(n.wrapS=n.wrapT=Mn),n.anisotropy=ip,n.generateMipmaps=!0,n.minFilter=mi,n}function Yn(){let i=new on;return i.wrapS=i.wrapT=Mn,i}function $n(i,t,e,n=2){if(!yi)return{map:Yn(),normalMap:Yn(),roughnessMap:Yn()};let s=qn(i,t),r=qn(i,t),o=qn(i,t),a=s.getContext("2d").createImageData(i,t),l=r.getContext("2d").createImageData(i,t),c=o.getContext("2d").createImageData(i,t),u=new Float32Array(i*t);for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=e(d/i,h/t,d,h),p=h*i+d;a.data[p*4]=f[0],a.data[p*4+1]=f[1],a.data[p*4+2]=f[2],a.data[p*4+3]=255,u[p]=f[3];let x=xe(f[4],0,1)*255;c.data[p*4]=x,c.data[p*4+1]=x,c.data[p*4+2]=x,c.data[p*4+3]=255}for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=u[h*i+(d-1+i)%i],p=u[h*i+(d+1)%i],x=u[(h-1+t)%t*i+d],g=u[(h+1)%t*i+d],m=(f-p)*n,_=(x-g)*n,y=1,v=Math.hypot(m,_,y),S=(h*i+d)*4;l.data[S]=(m/v*.5+.5)*255,l.data[S+1]=(_/v*.5+.5)*255,l.data[S+2]=(y/v*.5+.5)*255,l.data[S+3]=255}return s.getContext("2d").putImageData(a,0,0),r.getContext("2d").putImageData(l,0,0),o.getContext("2d").putImageData(c,0,0),{map:as(s),normalMap:as(r,!1),roughnessMap:as(o,!1)}}function jl(i=[214,222,214],t=3){let e=De(t),n=768,s=4,r=new Map,o=[];for(let u=0;u<2600;u++)o.push([e()*n,e()*n,.6+e()*1.8,e()]);let a=new Float32Array(n*n);for(let[u,h,d,f]of o){let p=Math.floor(u-d),x=Math.ceil(u+d),g=Math.floor(h-d),m=Math.ceil(h+d);for(let _=g;_<=m;_++)for(let y=p;y<=x;y++)Math.hypot(y-u,_-h)<d&&(a[(_+n)%n*n+(y+n)%n]=f<.55?-1:f<.85?1:2)}let l=[];for(let u=0;u<s*s;u++)l.push((e()-.5)*7);let c=n/s;return $n(n,n,(u,h,d,f)=>{let p=Math.floor(d/c),x=Math.floor(f/c),g=d-p*c,m=f-x*c,y=Math.min(g,m,c-1-g,c-1-m)<1.2?1:0,v=ri(u*6,h*6,4,6),S=rn(u*40,h*40,40),b=i[0]+l[x*s+p]+(v-.5)*14+(S-.5)*5,T=b,P=i[1]+(b-i[0]),M=i[2]+(b-i[0]),E=a[f*n+d];E===-1?(T-=55,P-=50,M-=48):E===1?(T+=22,P+=24,M+=24):E===2&&(T-=20,P+=5,M+=18);let C=1,N=.16+v*.12+(rn(u*3,h*3,3)>.62?.12:0);return y&&(T*=.72,P*=.74,M*=.74,C=.2,N=.7),[xe(T,0,255),xe(P,0,255),xe(M,0,255),C,N]},3)}function rp(i=5){let t=De(i),e=768,n=12,s=e/n,r=[],o=[];for(let a=0;a<n;a++)r.push(t()*e),o.push((t()-.5)*26);return $n(e,e,(a,l,c,u)=>{let h=Math.floor(u/s),d=u-h*s,f=(c+r[h])%e,p=Math.floor(f/(e/2)),x=f%(e/2),g=ri(a*2+p*3.1,l*60+h,4),m=Math.sin(g*18+x*.01)*.5+.5,_=168+o[h]+(p?10:-6)+m*18-g*20,y=_,v=_*.74,S=_*.52,b=1,T=.32+g*.15;return(d<1.3||x<1.3)&&(y*=.55,v*=.55,S*=.55,b=.3,T=.8),[y,v,S,b,T]},2)}function Oo(i=[126,186,176],t=[238,234,224],e=7){let n=De(e),s=512,r=683,o=[];for(let a=0;a<26;a++)o.push([n()*s,r*(.7+n()*.25),6+n()*40,1+n()*3,n()]);return $n(s,r,(a,l,c,u)=>{let h=(1-l)*3.2,d=ri(a*8,l*10,4,8),f=rn(a*120,l*160,120),p,x=.62+f*.15,g=.5+f*.15;h<.12?(p=[70,84,82],x=.35,g=.6):h<1.02?(p=i.slice(),x=.45+f*.1,h>.99&&(p=p.map(T=>T*.8))):h<1.06?(p=[250,248,240],x=.3,g=.8):p=t.slice();let m=(d-.5)*10,_=p[0]+m,y=p[1]+m,v=p[2]+m;for(let[T,P,M,E,C]of o){let N=Math.abs(c-T),B=Math.abs(u-P);if(N<M&&B<E){let Y=(1-N/M)*.35*(C>.5?1:.5);_-=60*Y,y-=60*Y,v-=55*Y}}let S=Math.min(1,h/.25)*.15+.85,b=Math.min(1,(3.2-h)/.3)*.12+.88;return[_*S*b,y*S*b,v*S*b,g,x]},1.5)}function op(i=9){return $n(512,512,(n,s,r,o)=>{let a=r%256,l=o%256,c=Math.min(a,l,255-a,255-l),u=rn(n*90,s*90,90),d=236+(ri(n*4,s*4,3,4)-.5)*8-(u<.22?30:0),f=u<.22?.4:.7,p=.9;return c<3&&(d=205,f=.2,p=.4),[d,d,d-3,f,p]},2)}function ap(i=[168,198,224]){return $n(256,256,(e,n,s,r)=>{let o=s%16-8,a=r%16-8,l=Math.max(Math.abs(o),Math.abs(a)),c=Math.sin(s*1.6)*Math.sin(r*1.6)*.5+.5,u=l<4?.15:1,h=rn(e*16,n*16,16),d=.78+u*.2+c*.06+(h-.5)*.08;return[i[0]*d,i[1]*d,i[2]*d,u*.7+c*.3,.95]},3)}function lp(){return $n(512,512,(e,n)=>{let s=rn(e*150,n*150,150),r=rn(e*230+7,n*230+3,230),o=Math.pow(Math.max(0,s-.62)/.38,2)+.6*Math.pow(Math.max(0,r-.7)/.3,2),a=rn(e*400+11,n*400,400),l=ri(e*6,n*6,4,6),c=ri(e*14+5,n*14+9,3,14),u=Math.max(0,rn(e*60+3,n*60+1,60)-.82)*4,h=250-o*10-u*14+(l-.5)*6,d=244-o*16-(c-.45)*30-u*26+(l-.5)*8,f=240-o*16-(c-.45)*26-u*32+(l-.5)*8;return[h,d,f,-o*.9+a*.18+l*.25,.8+o*.2-(l-.5)*.12]},1.6)}function cp(){return $n(256,256*2,(t,e)=>{let n=ri(t*3,e*40,4),s=Math.sin(n*20)*.5+.5,r=150+s*25-n*30;return[r,r*.72,r*.5,s,.45]},1)}function hp(){return $n(256,256,(t,e)=>{let n=ri(t*10,e*10,4,10),s=rn(t*64,e*64,64);return[70+n*40+s*20,120+n*50+s*25,50+n*20,s,.9]},2)}function up(i,{bg:t="#14507a",fg:e="#ffffff",arrow:n="",w:s=1024,h:r=256,accent:o="#f2c230"}={}){if(!yi)return{tex:Yn(),aspect:s/r};let a=qn(s,r),l=a.getContext("2d");l.fillStyle=t,l.fillRect(0,0,s,r),l.fillStyle=o,l.fillRect(0,r-r*.07,s,r*.07),l.fillStyle=e,l.textBaseline="middle";let c=Array.isArray(i)?i:[i],u=n?r*.62:0,h=r*.18;n==="left"&&(ep(l,h,r/2,u,-1),h+=u+r*.1);let d=c.length>1?r*.34:r*.48;return l.font=`600 ${d}px "Inter Tight", "Helvetica Neue", Arial, sans-serif`,c.forEach((p,x)=>{l.globalAlpha=x?.82:1,l.font=`${x?500:650} ${x?d*.7:d}px "Inter Tight", Arial, sans-serif`,l.fillText(p,h,r/2+(c.length>1?x?d*.62:-d*.42:0))}),l.globalAlpha=1,n==="right"&&ep(l,s-r*.18-u,r/2,u,1),n==="up"&&My(l,s-r*.18-u,r/2,u),{tex:as(a,!0,!1),aspect:s/r}}function ep(i,t,e,n,s){i.save(),i.translate(t+n/2,e),i.scale(s,1),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}function My(i,t,e,n){i.save(),i.translate(t+n/2,e),i.rotate(-Math.PI/2),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}var np=[["Wash your hands","for 20 seconds","#e9f2f7","#1f6f8b","hands"],["Walk, don\u2019t run","corridors are shared","#fff3d6","#c2571a","walk"],["Stay hydrated","water is free on every floor","#e7f6ec","#2c8a4b","drop"],["Smile","it\u2019s good for your heart","#fde8ea","#c23b52","heart"],["Visiting hours","10:00 \u2013 20:00","#eef0fa","#3b4aa8","clock"]];function dp(i){if(!yi)return Yn();let[t,e,n,s,r]=np[i%np.length],o=qn(256,360),a=o.getContext("2d");if(a.fillStyle="#fafafa",a.fillRect(0,0,256,360),a.fillStyle=n,a.fillRect(10,10,236,340),a.fillStyle=s,a.strokeStyle=s,a.lineWidth=10,a.lineCap="round",a.save(),a.translate(128,130),r==="heart")a.beginPath(),a.moveTo(0,40),a.bezierCurveTo(-90,-20,-40,-90,0,-40),a.bezierCurveTo(40,-90,90,-20,0,40),a.fill();else if(r==="drop")a.beginPath(),a.moveTo(0,-70),a.quadraticCurveTo(55,0,45,25),a.arc(0,25,45,0,Math.PI),a.quadraticCurveTo(-55,0,0,-70),a.fill();else if(r==="clock")a.beginPath(),a.arc(0,0,60,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,0),a.lineTo(0,-40),a.moveTo(0,0),a.lineTo(28,10),a.stroke();else if(r==="walk")a.beginPath(),a.arc(0,-60,14,0,7),a.fill(),a.beginPath(),a.moveTo(0,-40),a.lineTo(-6,10),a.lineTo(-30,60),a.moveTo(-6,10),a.lineTo(22,60),a.moveTo(-3,-30),a.lineTo(-35,-5),a.moveTo(-3,-30),a.lineTo(30,-10),a.stroke();else{for(let l=-1;l<=1;l+=2)a.beginPath(),a.ellipse(l*30,0,26,50,l*.3,0,7),a.fill();a.fillStyle="#9fd3e8";for(let l=0;l<6;l++)a.beginPath(),a.arc(-60+l*24,-70+l%2*14,7,0,7),a.fill()}return a.restore(),a.fillStyle=s,a.textAlign="center",a.font='700 30px "Inter Tight", Arial',a.fillText(t,128,262),a.globalAlpha=.75,a.font='500 18px "Inter Tight", Arial',a.fillText(e,128,296),as(o,!0,!1)}function fp(){if(!yi)return Yn();let i=qn(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.5,"rgba(0,0,0,0.25)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),as(i,!1,!1)}function pp(){if(!yi)return Yn();let i=qn(64,80),t=i.getContext("2d");t.fillStyle="#fbfbf7",t.fillRect(0,0,64,80),t.fillStyle="#9aa3ad";for(let e=0;e<9;e++)t.fillRect(8,10+e*7,30+e*13%18,2);return t.fillStyle="#2a6fb0",t.fillRect(8,4,24,3),as(i,!0,!1)}function mp(){if(!yi)return Yn();let i=qn(16,16),t=i.getContext("2d");return t.fillStyle="#fff",t.fillRect(0,0,16,16),as(i,!0,!1)}function eu(i,t){let e=i*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177|0,((e^e>>>16)>>>0)/4294967295}function tc(i,{print:t=null,printCol:e=[40,70,120],grain:n=1,seed:s=1}={}){return $n(256,256,(o,a,l,c)=>{let u=l&1^c&1?1:0,h=eu(l+s*31,c)*.5+u*.5,d=rn(o*64,a*8,64)*.5+rn(o*8,a*64,8)*.5,f=ri(o*4,a*4,3,4),p=.93+(h-.5)*.06*n+(d-.5)*.05+(f-.5)*.06,x=i;if(t==="gown"){let g=l%32,m=c%32,_=(c/32|0)%2*16,y=Math.abs((l+_)%32-16),v=Math.abs(m-16),S=y+v;if(S<5){let b=S<3?1:.5;x=[i[0]+(e[0]-i[0])*b,i[1]+(e[1]-i[1])*b,i[2]+(e[2]-i[2])*b]}g===0&&m===0&&(x=x.map(b=>b*.9))}return[x[0]*p,x[1]*p,x[2]*p,h*.35+d*.25+f*.4,.88+(h-.5)*.08]},.9)}function gp(i=3){return $n(512,128,(n,s,r,o)=>{let a=rn(n*180,s*3,180),l=rn(n*60,s*2,60),c=eu(r,7),u=.72+a*.3+l*.18+(c-.5)*.12;return[255*Math.min(1,u),255*Math.min(1,u),255*Math.min(1,u),a*.6+l*.4,.42+(1-a)*.25]},2.2)}function xp(i){if(!yi)return Yn();let t=128,e=qn(t,t),n=e.getContext("2d"),s="#"+i.toString(16).padStart(6,"0"),r=De(i),o=t/2,a=t*.26,l=n.createRadialGradient(o,o,a*1.05,o,o,t*.5);l.addColorStop(0,"#f7f4ef"),l.addColorStop(.6,"#f1e9e3"),l.addColorStop(1,"#e9dbd5"),n.fillStyle=l,n.fillRect(0,0,t,t);for(let h=0;h<14;h++){let d=r()*6.283;n.strokeStyle="rgba(200,90,90,0.18)",n.lineWidth=.7,n.beginPath(),n.moveTo(o+Math.cos(d)*t*.5,o+Math.sin(d)*t*.5),n.quadraticCurveTo(o+Math.cos(d+.2)*a*1.8,o+Math.sin(d+.2)*a*1.8,o+Math.cos(d)*a*1.25,o+Math.sin(d)*a*1.25),n.stroke()}n.fillStyle=s,n.beginPath(),n.arc(o,o,a,0,7),n.fill();for(let h=0;h<160;h++){let d=r()*6.283;n.strokeStyle=`rgba(${r()<.5?"255,240,210":"0,0,0"},${.1+r()*.15})`,n.lineWidth=1,n.beginPath(),n.moveTo(o+Math.cos(d)*a*.35,o+Math.sin(d)*a*.35),n.lineTo(o+Math.cos(d)*a*.95,o+Math.sin(d)*a*.95),n.stroke()}let c=n.createRadialGradient(o,o,a*.75,o,o,a*1.05);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.7,"rgba(10,10,10,0.55)"),c.addColorStop(1,"rgba(244,241,236,0)"),n.fillStyle=c,n.beginPath(),n.arc(o,o,a*1.05,0,7),n.fill(),n.fillStyle="#080808",n.beginPath(),n.arc(o,o,a*.36,0,7),n.fill();let u=new Nn(e);return u.colorSpace=ve,u}function vp(){return $n(256,256,(t,e,n,s)=>{let r=rn(t*32,e*128,32),o=eu(n,s),a=.9+r*.08+(o-.5)*.04;return[246*a,238*a,224*a,r*.8+o*.2,.95]},1.2)}function nu(i=1,t=.28){if(!yi)return Yn();let e=256,n=qn(e,e),s=n.getContext("2d"),r=De(i*17+3);for(let a=0;a<260;a++){let l=r()*6.283,c=Math.sqrt(r())*e*.42,u=e/2+Math.cos(l)*c,h=e/2+Math.sin(l)*c,d=10+r()*12,f=d*.45,p=r()*6.283,x=22+r()*26+(1-c/(e*.42))*-8;s.save(),s.translate(u,h),s.rotate(p),s.fillStyle=`hsl(${(t+(r()-.5)*.05)*360},${45+r()*20}%,${x}%)`,s.beginPath(),s.moveTo(0,-d),s.quadraticCurveTo(f,0,0,d),s.quadraticCurveTo(-f,0,0,-d),s.fill(),s.restore()}let o=new Nn(n);return o.colorSpace=ve,o.generateMipmaps=!0,o}function yp(){return $n(128,256,(e,n)=>{let s=ri(e*6,n*1.5,4,6),r=rn(e*24,n*4,24),o=.55+s*.35+r*.15;return[110*o,92*o,76*o,s*.5+r*.5,.95]},3)}function _p(i=11){if(!yi)return Yn();let t=128,e=512,n=qn(t,e),s=n.getContext("2d"),r=De(i);s.clearRect(0,0,t,e);for(let c=0;c<260;c++){let u=r()*t,h=e*(.45+r()*.55),d=(r()-.5)*6,f=150+r()*105,p=.6+r()*1.3;s.strokeStyle=`rgba(${f},${f},${f},${.55+r()*.45})`,s.lineWidth=p,s.beginPath();for(let x=0;x<=24;x++){let g=x/24,m=g*h,_=u+Math.sin(g*3+c)*d*g;x?s.lineTo(_,m):s.moveTo(_,m)}s.stroke()}let o=s.getImageData(0,0,t,e),a=o.data;for(let c=0;c<e;c++){let u=c/e,h=u<.8?1:Math.max(0,1-(u-.8)/.2);for(let d=0;d<t;d++)a[(c*t+d)*4+3]*=h}s.putImageData(o,0,0);let l=new Nn(n);return l.colorSpace=ve,l.wrapS=Mn,l.anisotropy=4,l.flipY=!1,l}function iu(i=5){if(!yi)return Yn();let t=512,e=128,n=qn(t,e),s=n.getContext("2d"),r=De(i);for(let a=0;a<1700;a++){let l=Math.pow(r(),.75),c=l*t,u=1-l*.6;if(r()>u)continue;let h=.8-l*.4,d=e*(.5+(r()-.5)*h),f=l<.15?-1.35+r()*.45:-.28-r()*.22+l*.25,p=14+r()*20,x=150+r()*105;s.strokeStyle=`rgba(${x},${x},${x},${.45+r()*.55})`,s.lineWidth=.9+r()*1.2,s.lineCap="round",s.beginPath(),s.moveTo(c,d),s.quadraticCurveTo(c+Math.cos(f)*p*.6,d+Math.sin(f)*p*.6,c+Math.cos(f)*p,d+Math.sin(f)*p+3),s.stroke()}let o=new Nn(n);return o.colorSpace=ve,o.flipY=!1,o.anisotropy=4,o}var by=ie.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`float nlRaw = dot( geometryNormal, directLight.direction );
	vec3 wrapW = vec3( 0.3, 0.17, 0.14 );
	vec3 wrapped = clamp( ( vec3( nlRaw ) + wrapW ) / ( 1.0 + wrapW ), 0.0, 1.0 );
	reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseColor );`);function Mp(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_physical_pars_fragment>",by)},i.customProgramCacheKey=()=>"skin-sss",i}function bp(i=()=>{}){let t={},e=y=>new jt(y),n=jl([212,220,210],3);i("floors"),t.vinyl=e({...n,roughness:1,metalness:0,normalScale:new at(.6,.6)});let s=jl([200,214,222],11);t.clinical=e({...s,roughness:1,normalScale:new at(.5,.5)});let r=rp(5);i("wood"),t.woodFloor=e({...r,roughness:1,normalScale:new at(.7,.7)});let o=jl([92,96,100],21);t.liftFloor=e({...o,roughness:1,metalness:.2}),t.wallSets=[Oo([126,186,176],[240,236,226],7),Oo([150,182,214],[238,238,232],8),Oo([232,196,140],[244,238,226],9),Oo([196,176,210],[242,238,232],10)].map(y=>e({...y,roughness:1,normalScale:new at(.4,.4)})),i("walls"),t.wall=t.wallSets[0];let a=op();t.ceiling=e({...a,roughness:1}),t.panel=e({color:16777215,emissive:16774888,emissiveIntensity:2.2,roughness:.4}),t.panelFrame=e({color:14672870,roughness:.4,metalness:.6}),t.steel=e({color:12173510,roughness:.32,metalness:.9}),t.chrome=e({color:15659765,roughness:.12,metalness:1}),t.darkSteel=e({color:4870744,roughness:.45,metalness:.8}),t.liftSteel=e({color:14278371,roughness:.3,metalness:.55}),t.white=e({color:15921902,roughness:.45}),t.offWhite=e({color:15000282,roughness:.55}),t.rubber=e({color:1908513,roughness:.85}),t.greyPlastic=e({color:9147547,roughness:.5}),t.bluePlastic=e({color:3108789,roughness:.4}),t.yellow=e({color:16106776,roughness:.4}),t.red=e({color:13120043,roughness:.45}),t.green=e({color:3116891,roughness:.5}),t.terracotta=e({color:12084287,roughness:.8}),t.soil=e({color:3877405,roughness:1}),t.leaf=new jt({color:4164154,roughness:.55,side:pe}),t.leafDark=new jt({color:2845491,roughness:.6,side:pe});let l=cp();t.doorWood=e({...l,roughness:1}),t.woodDark=e({color:7031343,roughness:.5}),t.woodLight=e({color:11831902,roughness:.45}),t.rail=e({color:12884588,roughness:.35}),t.glass=new jt({color:14216437,roughness:.04,metalness:0,transparent:!0,opacity:.16,envMapIntensity:2,depthWrite:!1}),t.doorGlass=new jt({color:13624556,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1}),t.mattress=e({color:2908038,roughness:.6});let c=ap();t.blanket=e({...c,roughness:1,normalScale:new at(1.2,1.2)});let u=tc([244,244,240],{seed:4});t.sheet=e({...u,roughness:1});let h=tc([176,206,222],{print:"gown",printCol:[52,84,130]});t.gown=e({...h,roughness:1,side:pe,normalScale:new at(.5,.5)}),t.pillow=e({...u,roughness:1,color:16777215});let d=tc([255,255,255]);t.fabric=y=>e({...d,map:d.map,color:new It().setRGB(y[0]/255,y[1]/255,y[2]/255,ve),roughness:1,side:pe,normalScale:new at(.6,.6)});let f=lp();t.skinNormal=f.normalMap,t.skin=y=>Mp(new un({color:new It().setRGB(y[0],y[1],y[2],ve),roughness:.58,map:f.map,roughnessMap:f.roughnessMap,normalMap:f.normalMap,normalScale:new at(.3,.3),sheen:.5,sheenRoughness:.6,sheenColor:new It(.9,.35,.3),clearcoat:.08,clearcoatRoughness:.5}));let p=gp();t.hair=y=>new un({color:y,map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,roughness:.75,sheen:.6,sheenRoughness:.35,sheenColor:new It(y).lerp(new It(16777215),.35),side:pe});let x=new Map,g=y=>{let v=y.clone();return v.repeat.set(4.6,2.3),v.needsUpdate=!0,v},m={map:g(f.map),normalMap:g(f.normalMap),roughnessMap:g(f.roughnessMap)};t.skinHead=y=>{if(!x.has(y)){let v=Mp(y.clone());v.vertexColors=!0,Object.assign(v,m),v.normalScale=new at(.2,.2),x.set(y,v)}return x.get(y)};let _=new Map;return t.irisMat=y=>{if(!_.has(y)){let v=xp(y);v.wrapS=v.wrapT=hi,v.repeat.set(3.13,1.57),v.offset.set(.5-.5*3.13,.5-.5*1.57),_.set(y,new un({map:v,color:15130844,roughness:.25,clearcoat:1,clearcoatRoughness:.03}))}return _.get(y)},t.lash=e({color:3022873,roughness:.7,side:pe}),t.leather=e({color:2760988,roughness:.38,metalness:.05}),t.lens=new un({color:16777215,roughness:.02,transmission:0,transparent:!0,opacity:.12,depthWrite:!1}),t.eyeWhite=e({color:16184302,roughness:.15}),t.iris=y=>e({color:y,roughness:.1}),t.pupil=e({color:328965,roughness:.05}),t.lip=e({color:11690330,roughness:.45}),t.cast=e({color:15986662,roughness:.85}),t.bandage=e({...vp(),roughness:1,normalScale:new at(.8,.8)}),t.grass=e({...hp(),roughness:1}),t.blob=new mn({map:fp(),transparent:!0,depthWrite:!1,color:0,opacity:1}),t.blob.color.set(16777215),t.outsideWall=e({color:14274496,roughness:.85}),t.screen=e({color:659220,emissive:3843288,emissiveIntensity:.9,roughness:.2}),t.flowerW=e({color:16777215,roughness:.6}),t.flowerP=e({color:15902397,roughness:.6}),i("materials"),t}function oi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ge,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Ep(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=Ep(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function Ep(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ze(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Ey=new Set([...tp,"N","n"]);function Sp(i){let t=i.length,e=i[0].length,n=new Uint8Array(e*t),s=new Float32Array(e*t).fill(1e9),r=[];for(let a=0;a<t;a++)for(let l=0;l<e;l++){let c=a*e+l;n[c]=Ey.has(i[a][l])?1:0,n[c]||(s[c]=0,r.push(c))}for(let a=0;a<r.length;a++){let l=r[a],c=l%e,u=l/e|0;for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=c+h,p=u+d;if(f<0||p<0||f>=e||p>=t)continue;let x=p*e+f;s[x]>s[l]+1&&(s[x]=s[l]+1,r.push(x))}}function o(a,l,c,u){let h=new Float32Array(e*t).fill(1e9),d=new Int32Array(e*t).fill(-1),f=[],p=l*e+a,x=u*e+c;h[p]=0,f.push([Math.hypot(c-a,u-l),p]);let g=new Uint8Array(e*t);for(;f.length;){let _=0;for(let b=1;b<f.length;b++)f[b][0]<f[_][0]&&(_=b);let[,y]=f[_];if(f[_]=f[f.length-1],f.pop(),g[y])continue;if(g[y]=1,y===x)break;let v=y%e,S=y/e|0;for(let[b,T]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let P=v+b,M=S+T;if(P<0||M<0||P>=e||M>=t)continue;let E=M*e+P;if(!n[E]||b&&T&&(!n[S*e+P]||!n[M*e+v]))continue;let C=Math.hypot(b,T)*(1+2.2/Math.max(1,s[E])**2);h[y]+C<h[E]&&(h[E]=h[y]+C,d[E]=y,f.push([h[E]+Math.hypot(c-P,u-M),E]))}}if(d[x]<0&&p!==x)return null;let m=[];for(let _=x;_>=0&&(m.push([_%e,_/e|0]),_!==p);_=d[_]);return m.reverse()}return{W:e,H:t,pass:n,dist:s,path:o,cleared:(a,l)=>s[l*e+a]}}function nc(i){if(!i||i.length<3)return i||[];let t=[i[0]];for(let e=1;e<i.length-1;e++){let n=i[e-1],s=i[e],r=i[e+1],o=[s[0]-n[0],s[1]-n[1]],a=[r[0]-s[0],r[1]-s[1]];(o[0]!==a[0]||o[1]!==a[1])&&t.push(s)}return t.push(i[i.length-1]),t}var fn=3.2,su=2.3,Sy=new Set([".",",",";","D","d","L","l","S","G","P","B","V","Q","I","H","T","Y","C","b","k","K","X","E","A","c","g","N","n","M"]),_i=new Set(["D","d","l"]),Mi=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}quad(t,e,n,s,r,o,a,l,c){let u=this.p.length/3;for(let h of[t,e,n,s])this.p.push(h[0],h[1],h[2]);for(let h=0;h<4;h++)this.n.push(r[0],r[1],r[2]);for(let h of[o,a,l,c])this.u.push(h[0],h[1]);this.i.push(u,u+1,u+2,u,u+2,u+3)}geo(){if(!this.p.length)return null;let t=new ge;return t.setAttribute("position",new Ut(this.p,3)),t.setAttribute("normal",new Ut(this.n,3)),t.setAttribute("uv",new Ut(this.u,2)),t.setIndex(this.i),t}};function wp(i,t,e,n={}){let s=i.floors[t].grid,r=s.length,o=s[0].length,a=new Rt;a.name="floor"+t;let l=(H,tt)=>H<0||tt<0||H>=o||tt>=r?"W":s[tt][H],c=(H,tt)=>Sy.has(l(H,tt)),u=(H,tt)=>Sn(l(H,tt)),h=Sp(s),d=1.2,f={".":new Mi,",":new Mi,";":new Mi,L:new Mi},p=new Mi,x=2.4;for(let H=0;H<r;H++)for(let tt=0;tt<o;tt++){if(!c(tt,H))continue;let U=tu(s,tt,H),k=f[U]||f["."],D=tt*d,J=D+d,X=H*d,et=X+d;k.quad([D,0,et],[J,0,et],[J,0,X],[D,0,X],[0,1,0],[D/x,-et/x],[J/x,-et/x],[J/x,-X/x],[D/x,-X/x]),_i.has(l(tt,H))||p.quad([D,fn,X],[J,fn,X],[J,fn,et],[D,fn,et],[0,-1,0],[D/x,X/x],[J/x,X/x],[J/x,et/x],[D/x,et/x])}let g=[],m={".":e.vinyl,",":e.woodFloor,";":e.clinical,L:e.liftFloor};for(let H in f){let tt=f[H].geo();if(!tt)continue;let U=new G(tt,m[H]);U.receiveShadow=!0,U.userData.isFloor=!0,a.add(U),g.push(U)}let _=p.geo();if(_){let H=new G(_,e.ceiling);H.receiveShadow=!0,a.add(H)}let y=e.wallSets[(i.id-1)%e.wallSets.length],v=e.wallSets[i.id%e.wallSets.length],S=new Map,b=H=>(S.has(H)||S.set(H,new Mi),S.get(H)),T=[],P=[],M=new Mi,E=new Mi,C=[],N=[{dx:0,dz:-1,n:[0,0,-1],seg:(H,tt)=>[[(H+1)*d,tt*d],[H*d,tt*d]]},{dx:0,dz:1,n:[0,0,1],seg:(H,tt)=>[[H*d,(tt+1)*d],[(H+1)*d,(tt+1)*d]]},{dx:-1,dz:0,n:[-1,0,0],seg:(H,tt)=>[[H*d,tt*d],[H*d,(tt+1)*d]]},{dx:1,dz:0,n:[1,0,0],seg:(H,tt)=>[[(H+1)*d,(tt+1)*d],[(H+1)*d,tt*d]]}],B=(H,tt,U,k,D,J,X,et)=>H.quad([tt[0],k,tt[1]],[U[0],k,U[1]],[U[0],D,U[1]],[tt[0],D,tt[1]],J,[X,k/fn],[et,k/fn],[et,D/fn],[X,D/fn]);for(let H=0;H<r;H++)for(let tt=0;tt<o;tt++){let U=l(tt,H);if(Sn(U))for(let k of N){let D=tt+k.dx,J=H+k.dz;if(!c(D,J))continue;let X=l(D,J),[et,ct]=k.seg(tt,H),R=k.dx===0?[et[0],ct[0]]:[et[1],ct[1]],Z=R[0]/2.4,st=R[1]/2.4,j=tu(s,D,J),Q=j==="."?y:j===";"?e.wallSets[1]:v;X==="L"&&(Q=e.liftSteel);let dt=U==="W"&&!_i.has(X)&&X!=="L"&&(tt+H)%5!==0,pt=b(Q);if(dt){B(pt,et,ct,0,.9,k.n,Z,st),B(pt,et,ct,2.75,fn,k.n,Z,st);let ut=k.n[0]*.02,Dt=k.n[2]*.02;M.quad([et[0]-ut,.9,et[1]-Dt],[ct[0]-ut,.9,ct[1]-Dt],[ct[0]-ut,2.75,ct[1]-Dt],[et[0]-ut,2.75,et[1]-Dt],k.n,[0,0],[1,0],[1,1],[0,1]);let Vt=(et[0]+ct[0])/2,I=(et[1]+ct[1])/2,w=k.dx===0?0:Math.PI/2;P.push([Vt+k.n[0]*.06,.88,I+k.n[2]*.06,w]),T.push([et[0]+k.n[0]*.02,et[1]+k.n[2]*.02,w]),T.push([Vt+k.n[0]*.02,I+k.n[2]*.02,w,1])}else if(B(pt,et,ct,0,fn,k.n,Z,st),X!=="L"&&!_i.has(X)&&(j==="."||j===";")){let Dt=[et[0]+k.n[0]*.06,et[1]+k.n[2]*.06],Vt=[ct[0]+k.n[0]*.06,ct[1]+k.n[2]*.06];E.quad([Dt[0],.86,Dt[1]],[Vt[0],.86,Vt[1]],[Vt[0],.96,Vt[1]],[Dt[0],.96,Dt[1]],k.n,[0,0],[1,0],[1,1],[0,1]),E.quad([Dt[0],.96,Dt[1]],[Vt[0],.96,Vt[1]],[ct[0],.96,ct[1]],[et[0],.96,et[1]],[0,1,0],[0,0],[1,0],[1,1],[0,1]),E.quad([et[0],.86,et[1]],[ct[0],.86,ct[1]],[Vt[0],.86,Vt[1]],[Dt[0],.86,Dt[1]],[0,-1,0],[0,0],[1,0],[1,1],[0,1]),(tt+H)%2===0&&C.push([(et[0]+ct[0])/2+k.n[0]*.03,(et[1]+ct[1])/2+k.n[2]*.03])}}}let Y=b(y),O=[];for(let H=0;H<r;H++)for(let tt=0;tt<o;tt++){let U=l(tt,H);if(!_i.has(U))continue;let k=(u(tt-1,H)||_i.has(l(tt-1,H)))&&(u(tt+1,H)||_i.has(l(tt+1,H)));O.push({x:tt,z:H,ch:U,axisZ:k});let D=tt*d,J=D+d,X=H*d,et=X+d,ct=U==="l"?2.4:su;Y.quad([D,ct,X],[J,ct,X],[J,ct,et],[D,ct,et],[0,-1,0],[0,.72],[.5,.72],[.5,.75],[0,.75]),k?(B(Y,[J,X],[D,X],ct,fn,[0,0,-1],J/2.4,D/2.4),B(Y,[D,et],[J,et],ct,fn,[0,0,1],D/2.4,J/2.4)):(B(Y,[D,X],[D,et],ct,fn,[-1,0,0],X/2.4,et/2.4),B(Y,[J,et],[J,X],ct,fn,[1,0,0],et/2.4,X/2.4))}for(let[H,tt]of S){let U=tt.geo();if(!U)continue;let k=new G(U,H);k.castShadow=!0,k.receiveShadow=!0,a.add(k)}let $=M.geo();if($){let H=new G($,e.glass);H.renderOrder=2,H.userData.noReflect=!1,a.add(H)}let lt=E.geo();if(lt){let H=new G(lt,e.rail);H.castShadow=!0,H.receiveShadow=!0,a.add(H)}if(T.length){let H=new Me(.07,1.9,.08);H.translate(0,1.825,0);let tt=new hn(H,e.white,T.length),U=new Ce;T.forEach((J,X)=>{U.position.set(J[0],0,J[1]),U.rotation.set(0,J[2],0),U.updateMatrix(),tt.setMatrixAt(X,U.matrix)}),tt.castShadow=!0,a.add(tt);let k=new Me(d,.05,.16),D=new hn(k,e.white,P.length);P.forEach((J,X)=>{U.position.set(J[0],J[1],J[2]),U.rotation.set(0,J[3],0),U.updateMatrix(),D.setMatrixAt(X,U.matrix)}),D.receiveShadow=!0,a.add(D)}if(C.length){let H=new sn(.015,.015,.1,6),tt=new hn(H,e.steel,C.length),U=new Ce;C.forEach((k,D)=>{U.position.set(k[0],.84,k[1]),U.updateMatrix(),tt.setMatrixAt(D,U.matrix)}),a.add(tt)}let q=[];for(let H of O){if(H.ch==="l")continue;let tt=(H.x+.5)*d,U=(H.z+.5)*d;H.axisZ?(u(H.x-1,H.z)&&q.push([H.x*d,U,0]),u(H.x+1,H.z)&&q.push([(H.x+1)*d,U,0])):(u(H.x,H.z-1)&&q.push([tt,H.z*d,1]),u(H.x,H.z+1)&&q.push([tt,(H.z+1)*d,1]))}if(q.length){let H=new Me(.08,su,d+.04);H.translate(0,su/2,0);let tt=new hn(H,e.steel,q.length),U=new Ce;q.forEach((k,D)=>{U.position.set(k[0],0,k[1]),U.rotation.set(0,k[2]?Math.PI/2:0,0),U.updateMatrix(),tt.setMatrixAt(D,U.matrix)}),tt.castShadow=!0,a.add(tt)}let gt=[],xt=new Set;for(let H of O){if(H.ch!=="D"||xt.has(H.x+","+H.z))continue;let tt=[H];xt.add(H.x+","+H.z);let U=H.axisZ?1:0,k=H.axisZ?0:1;for(let et=1;;et++){let ct=O.find(R=>R.x===H.x+U*et&&R.z===H.z+k*et&&R.ch==="D");if(!ct)break;tt.push(ct),xt.add(ct.x+","+ct.z)}let D=H.axisZ?H.x*d:H.z*d,J=H.axisZ?(H.x+tt.length)*d:(H.z+tt.length)*d,X=H.axisZ?(H.z+.5)*d:(H.x+.5)*d;gt.push(wy(e,H.axisZ,D,J,X,a))}let Et=[];{let H=O.filter(tt=>tt.ch==="l");if(H.length){let tt=H[0],U=tt.axisZ,k=H.map(et=>U?et.x:et.z),D=Math.min(...k)*d,J=(Math.max(...k)+1)*d,X=U?(tt.z+.5)*d:(tt.x+.5)*d;Et.push(Ty(e,U,D,J,X,a))}}let Bt=[];for(let H=0;H<r;H++)for(let tt=0;tt<o;tt++){let U=l(tt,H);if(!c(tt,H)||_i.has(U))continue;if(U==="L"){tt===Math.floor((i.lift?.x0+i.lift?.x1)/2)&&H===Math.floor((i.lift?.z0+i.lift?.z1)/2)&&Bt.push([(tt+.5)*d,(H+.5)*d,0]);continue}if(h.dist[H*o+tt]>=2&&tt%3===1&&H%3===1){let D=c(tt-2,H)&&c(tt+2,H);Bt.push([(tt+.5)*d,(H+.5)*d,D?1:0])}}if(Bt.length){let H=new Me(.6,.03,1.2),tt=new Me(.68,.02,1.28),U=new hn(H,e.panel,Bt.length),k=new hn(tt,e.panelFrame,Bt.length),D=new Ce;Bt.forEach((J,X)=>{D.position.set(J[0],fn-.03,J[1]),D.rotation.set(0,J[2]?Math.PI/2:0,0),D.updateMatrix(),U.setMatrixAt(X,D.matrix),D.position.y=fn-.01,D.updateMatrix(),k.setMatrixAt(X,D.matrix)}),a.add(U,k)}let Zt=[];for(let[H,tt,U,k]of i.floors[t].labels||[]){let D=Math.floor(H),J=Math.floor(tt),X=(u(D-1,J)||_i.has(l(D-1,J)))&&(u(D+1,J)||_i.has(l(D+1,J))),et=Tp(e,[U,k].filter(Boolean),X?0:Math.PI/2,"","#1d5f8a"),ct=(_i.has(l(D,J)),0);et.position.set((H+.5)*d,2.62,(tt+.5)*d+ct),a.add(et),Zt.push(et)}return{group:a,grid:s,W:o,H:r,nav:h,doors:gt,liftDoors:Et,panels:Bt,signs:Zt,floorMeshes:g,at:l,open:c}}function ic(i,t,e,n){let s=1.2,r=[],o=nc(e),a=-99;for(let l=1;l<o.length-1;l++){let c=o[l-1],u=o[l],h=o[l+1],d=[Math.sign(u[0]-c[0]),Math.sign(u[1]-c[1])],f=[Math.sign(h[0]-u[0]),Math.sign(h[1]-u[1])];if(Math.abs(d[0])+Math.abs(d[1])!==1||Math.abs(f[0])+Math.abs(f[1])!==1)continue;let p=Math.abs(u[0]-c[0])+Math.abs(u[1]-c[1]);if(p<4)continue;let x=d[0]*f[1]-d[1]*f[0],g=Math.min(3,p-1),m=u[0]-d[0]*g,_=u[1]-d[1]*g;if(Math.hypot(m-a,_)<3)continue;let y=Math.atan2(-d[0],-d[1]),v=Tp(t,[n],y,x>0?"right":"left","#14507a",!0);v.position.set((m+.5)*s,2.6,(_+.5)*s),i.group.add(v),r.push(v),a=m}return r}function Tp(i,t,e,n,s,r){let o=new Rt,{tex:a,aspect:l}=up(t,{arrow:n,bg:s}),c=1.5,u=c/l,h=new jt({map:a,roughness:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.35}),d=new G(new Me(c+.04,u+.04,.04),i.darkSteel);o.add(d);let f=new G(new Te(c,u),h);if(f.position.z=.021,o.add(f),!r){let p=new G(new Te(c,u),h);p.position.z=-.021,p.rotation.y=Math.PI,o.add(p)}for(let p of[-.6,.6]){let x=new G(new sn(.006,.006,.6,4),i.steel);x.position.set(p,u/2+.3,0),o.add(x)}return o.rotation.y=e,o.userData.swing=0,o.userData.swingV=0,o.userData.baseYaw=e,o}function wy(i,t,e,n,s,r){let o=1.2,a=(n-e)/2-.03,l=[];for(let c of[0,1]){let u=new Rt,h=t?c?n:e:s,d=t?s:c?n:e;u.position.set(h,0,d);let f=new Rt,p=c?-1:1,x=2.2,g=new G(new Me(a,x,.045),i.doorWood);g.position.set(p*a/2,x/2+.03,0),g.castShadow=!0;let m=new G(new Te(.3,.55),i.doorGlass);m.position.set(p*a*.5,1.5,.024);let _=m.clone();_.position.z=-.024,_.rotation.y=Math.PI;let y=new G(new Me(a*.96,.3,.05),i.steel);y.position.set(p*a/2,.18,0);let v=new G(new Me(.1,.3,.055),i.steel);v.position.set(p*(a-.12),1.1,0),f.add(g,m,_,y,v),t||(f.rotation.y=-Math.PI/2),u.add(f),r.add(u),l.push({hinge:u,side:c,angle:0,w:0,len:a,hx:h,hz:d,dir:c?-1:1})}return{axisZ:t,a0:e,a1:n,line:s,leaves:l,slam:0}}function Ty(i,t,e,n,s,r){let o=[],a=(n-e)/2;for(let h of[0,1]){let d=new G(new Me(a,2.4,.06),i.liftSteel);d.castShadow=!0,t||(d.rotation.y=Math.PI/2),r.add(d),o.push({mesh:d,side:h})}let l=new G(new Me(.5,.16,.03),new jt({color:1118481,emissive:16747050,emissiveIntensity:0,roughness:.3})),c=(e+n)/2;t?l.position.set(c,2.75,s):(l.position.set(s,2.75,c),l.rotation.y=Math.PI/2),r.add(l);let u={axisZ:t,a0:e,a1:n,line:s,panels:o,open:0,ind:l};return ru(u,0),u}function ru(i,t){i.open=t;let e=(i.a1-i.a0)/2,n=(i.a0+i.a1)/2;i.panels.forEach(s=>{let r=s.side?1:-1,o=n+r*(e/2+t*e*.95);i.axisZ?s.mesh.position.set(o,1.2,i.line):s.mesh.position.set(i.line,1.2,o)})}var gu={};T0(gu,{arch:()=>pu,bench:()=>ou,box:()=>Pt,cabinet:()=>uu,cafeTable:()=>Ny,cleanCart:()=>Uy,compact:()=>ze,cyl:()=>Ee,desk:()=>cu,disposeTree:()=>Vi,ivPole:()=>Cy,plant:()=>Ay,poster:()=>By,rbox:()=>bi,scanner:()=>fu,sph:()=>rc,tree:()=>mu,trolley:()=>Iy,vending:()=>lu,waitChair:()=>au,wardBed:()=>hu,weddingChair:()=>Fy,wetSign:()=>Ly,wheelchair:()=>Py,xray:()=>du});var Pt=(i,t,e,n,s=0,r=0,o=0)=>{let a=new G(new Me(i,t,e),n);return a.position.set(s,r,o),a},Ee=(i,t,e,n,s=0,r=0,o=0,a=16)=>{let l=new G(new sn(i,t,e,a),n);return l.position.set(s,r,o),l},rc=(i,t,e=0,n=0,s=0)=>{let r=new G(new de(i,16,12),t);return r.position.set(e,n,s),r};function bi(i,t,e,n,s){let r=new gr,o=-i/2,a=-t/2;n=Math.min(n,i/2,t/2),r.moveTo(o+n,a),r.lineTo(o+i-n,a),r.quadraticCurveTo(o+i,a,o+i,a+n),r.lineTo(o+i,a+t-n),r.quadraticCurveTo(o+i,a+t,o+i-n,a+t),r.lineTo(o+n,a+t),r.quadraticCurveTo(o,a+t,o,a+t-n),r.lineTo(o,a+n),r.quadraticCurveTo(o,a,o+n,a);let l=new wo(r,{depth:e,bevelEnabled:!0,bevelThickness:Math.min(.02,e/3),bevelSize:Math.min(.02,n/2),bevelSegments:2,curveSegments:6});return l.translate(0,0,-e/2),new G(l,s)}function Vi(i){i.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose()})}function ze(i,t=!0){i.updateMatrixWorld(!0);let e=new Kt().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.keep){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.attributes.uv||a.setAttribute("uv",new Ut(new Float32Array(a.attributes.position.count*2),2));for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);a.applyMatrix4(new Kt().multiplyMatrices(e,o.matrixWorld)),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(a)}else o!==i&&o.userData.keep&&s.push(o)});let r=new Rt;r.position.copy(i.position),r.rotation.copy(i.rotation),r.scale.copy(i.scale);for(let[o,a]of n){let l=oi(a,!1),c=new G(l,o);c.castShadow=t&&!o.transparent,c.receiveShadow=!0,r.add(c)}for(let o of s)o.removeFromParent(),r.add(o);return r}function Ap(i,t,e,n=.04){for(let[s,r]of e){i.add(Ee(.012,.012,.08,t.steel,s,n+.06,r,6));let o=Ee(n,n,.03,t.rubber,s,n,r,12);o.rotation.z=Math.PI/2,i.add(o)}}function Ay(i,t){let e=De(t*7+3),n=new Rt,s=new G(new Bi([new at(0,0),new at(.17,0),new at(.22,.45),new at(.25,.5),new at(.23,.52),new at(0,.47)],20),e()<.5?i.terracotta:i.white);n.add(s);let r=Ee(.21,.21,.02,i.soil,0,.47,0);n.add(r);let o=[],a=22+(e()*10|0);for(let c=0;c<a;c++){let u=.35+e()*.35,h=.1+e()*.08,d=Ry(u,h),f=.5+e()*.9,p=e()*Math.PI*2,x=.3+e()*.9;d.rotateX(-x),d.rotateY(p),d.translate(Math.sin(p)*.05,f,Math.cos(p)*.05),o.push(d);let g=new sn(.008,.012,f-.45,4);g.translate(0,.45+(f-.45)/2,0),o.push(g.toNonIndexed())}let l=new G(oi(o.map(c=>c.index?c.toNonIndexed():c)),e()<.5?i.leaf:i.leafDark);return l.castShadow=!0,n.add(l),n}function Ry(i,t){let n=[],s=[],r=[];for(let a=0;a<=6;a++){let l=a/6,c=Math.sin(l*Math.PI)*t*(1-l*.3),u=l*i,h=-l*l*i*.45;for(let d of[-1,0,1])n.push(d*c,h+(d===0?.01:-Math.abs(d)*c*.25),u),r.push((d+1)/2,l)}for(let a=0;a<6;a++)for(let l=0;l<2;l++){let c=a*3+l,u=c+1,h=c+3,d=c+4;s.push(c,h,u,u,h,d)}let o=new ge;return o.setAttribute("position",new Ut(n,3)),o.setAttribute("uv",new Ut(r,2)),o.setIndex(s),o.computeVertexNormals(),o.toNonIndexed()}function ou(i){let t=new Rt;for(let e=0;e<4;e++)t.add(Pt(1.6,.03,.09,i.woodLight,0,.45,-.15+e*.1));for(let e=0;e<3;e++)t.add(Pt(1.6,.08,.025,i.woodLight,0,.6+e*.12,-.23));for(let e of[-.7,.7])t.add(Pt(.04,.45,.4,i.darkSteel,e,.22,0)),t.add(Pt(.04,.4,.04,i.darkSteel,e,.65,-.22));return ze(t)}function au(i,t){let e=new Rt,n=t&&t.isMaterial?t:i.bluePlastic,s=bi(.46,.44,.05,.08,n);s.rotation.x=-Math.PI/2,s.position.y=.45,e.add(s);let r=bi(.46,.42,.04,.1,n);r.position.set(0,.7,-.21),r.rotation.x=-.12,e.add(r);for(let[o,a]of[[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]])e.add(Ee(.012,.012,.45,i.chrome,o,.22,a,6));return ze(e)}function lu(i){let t=new Rt;t.add(Pt(.9,1.85,.75,i.red,0,.925,0));let e=Pt(.62,1.2,.02,new jt({color:547,emissive:16777215,emissiveIntensity:.25,roughness:.1}),-.08,1.15,.38);t.add(e);let n=[15909424,3108789,14240314,3842911,15658734,9064383];for(let s=0;s<5;s++)for(let r=0;r<5;r++)t.add(Pt(.08,.16,.08,new jt({color:n[(s*3+r)%6],roughness:.4}),-.32+r*.12,.7+s*.22,.3));return t.add(Pt(.14,.5,.03,i.darkSteel,.33,1.2,.38)),t.add(Pt(.5,.12,.05,i.darkSteel,-.08,.3,.38)),ze(t)}function cu(i,t){let e=new Rt;e.add(Pt(t,1.05,.12,i.woodLight,0,.525,.3)),e.add(Pt(t+.05,.04,.35,i.white,0,1.08,.3)),e.add(Pt(t,.03,.7,i.offWhite,0,.74,-.05));for(let n=0;n<Math.max(1,Math.floor(t/1.3));n++){let s=-t/2+.6+n*1.3,r=Pt(.5,.32,.03,i.screen,s,1.02,-.1);r.rotation.y=Math.PI,e.add(r),e.add(Pt(.52,.34,.02,i.rubber,s,1.02,-.085)),e.add(Ee(.02,.02,.2,i.darkSteel,s,.84,-.06,6))}return ze(e)}function Cy(i){let t=new Rt;t.add(Ee(.012,.012,1.9,i.chrome,0,1.03,0,8));for(let n=0;n<5;n++){let s=n/5*Math.PI*2,r=Pt(.26,.02,.025,i.chrome,Math.cos(s)*.13,.08,Math.sin(s)*.13);r.rotation.y=-s,t.add(r),t.add(rc(.025,i.rubber,Math.cos(s)*.26,.03,Math.sin(s)*.26))}t.add(Pt(.3,.012,.012,i.chrome,0,1.96,0));let e=new G(new de(.07,12,10),new jt({color:15267071,transparent:!0,opacity:.6,roughness:.1}));return e.scale.set(1,1.6,.5),e.position.set(.12,1.8,0),t.add(e),t.add(Ee(.003,.003,.6,i.white,.12,1.4,0,4)),ze(t)}function Py(i){let t=new Rt;for(let e of[-1,1]){let n=new G(new gn(.29,.02,8,32),i.rubber);n.position.set(e*.3,.31,.05),n.rotation.y=Math.PI/2,t.add(n);let s=new G(new gn(.26,.008,6,32),i.chrome);s.position.copy(n.position),s.rotation.y=Math.PI/2,t.add(s);for(let r=0;r<6;r++){let o=Pt(.005,.52,.005,i.chrome,e*.3,.31,.05);o.rotation.x=r/6*Math.PI,t.add(o)}t.add(Pt(.025,.025,.55,i.chrome,e*.22,.48,0)),t.add(Pt(.025,.55,.025,i.chrome,e*.22,.75,-.22)),t.add(Pt(.025,.3,.025,i.chrome,e*.22,.32,.3)),t.add(Ee(.05,.05,.03,i.rubber,e*.22,.05,.32,10).rotateZ(Math.PI/2)),t.add(Pt(.05,.03,.12,i.rubber,e*.22,1.02,-.28))}return t.add(Pt(.44,.04,.42,new jt({color:2042422,roughness:.8}),0,.5,0)),t.add(Pt(.44,.4,.03,new jt({color:2042422,roughness:.8}),0,.75,-.22)),t.add(Pt(.36,.02,.12,i.darkSteel,0,.12,.36)),ze(t)}function Iy(i,t=0){let e=new Rt,n=t?i.bluePlastic:i.red;e.add(Pt(.7,.85,.5,n,0,.55,0));for(let s=0;s<4;s++)e.add(Pt(.66,.012,.02,i.darkSteel,0,.3+s*.2,.255)),e.add(Pt(.18,.025,.02,i.steel,0,.38+s*.2,.265));return e.add(Pt(.74,.04,.54,i.greyPlastic,0,1,0)),e.add(Pt(.03,.15,.03,i.steel,.32,1.1,-.22)),e.add(Pt(.03,.15,.03,i.steel,-.32,1.1,-.22)),e.add(Pt(.67,.03,.03,i.steel,0,1.17,-.22)),e.add(Pt(.22,.12,.16,i.yellow,-.15,1.08,.05)),e.add(Pt(.12,.08,.2,i.white,.18,1.06,.1)),Ap(e,i,[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]]),ze(e)}function Ly(i){let t=new Rt,e=typeof document<"u"?Dy():null,n=e?new jt({map:e,roughness:.4}):i.yellow;for(let s of[-1,1]){let r=Pt(.3,.62,.015,n,0,.3,s*.1);r.rotation.x=s*.2,t.add(r)}return t.add(Pt(.06,.05,.06,i.yellow,0,.62,0)),ze(t)}var ko;function Dy(){if(typeof document>"u")return null;if(ko)return ko;let i=document.createElement("canvas");i.width=128,i.height=256;let t=i.getContext("2d");return t.fillStyle="#f5c518",t.fillRect(0,0,128,256),t.fillStyle="#111",t.font="700 20px Arial",t.textAlign="center",t.fillText("CAUTION",64,40),t.font="600 15px Arial",t.fillText("Wet floor",64,228),t.beginPath(),t.moveTo(64,70),t.lineTo(108,150),t.lineTo(20,150),t.closePath(),t.lineWidth=6,t.stroke(),t.beginPath(),t.arc(60,100,7,0,7),t.fill(),t.fillRect(52,110,10,22),t.fillRect(40,132,40,6),ko=new Nn(i),ko.colorSpace=ve,ko}function hu(i,t){return t(i,{ward:!0})}function Ny(i){let t=new Rt;return t.add(Ee(.45,.45,.03,i.white,0,.74,0,24)),t.add(Ee(.03,.03,.72,i.darkSteel,0,.37,0,8)),t.add(Ee(.25,.25,.02,i.darkSteel,0,.01,0,16)),t.add(Ee(.04,.035,.1,i.white,.1,.8,.05,10)),t.add(Pt(.18,.02,.12,i.offWhite,-.15,.76,-.1)),ze(t)}function Uy(i){let t=new Rt;t.add(Pt(.8,.08,.5,i.yellow,0,.12,0)),t.add(Ee(.18,.15,.3,i.blue||i.bluePlastic,-.2,.31,0,16)),t.add(Ee(.18,.15,.3,i.red,.2,.31,0,16)),t.add(Pt(.04,.9,.04,i.yellow,.38,.6,0)),t.add(Pt(.04,.04,.5,i.yellow,.38,1.05,0));let e=Ee(.012,.012,1.4,i.woodLight,-.25,.9,.05,6);return e.rotation.z=.25,t.add(e),Ap(t,i,[[-.35,-.2],[.35,-.2],[-.35,.2],[.35,.2]],.035),ze(t)}function uu(i){let t=new Rt;t.add(Pt(1,1.9,.45,i.offWhite,0,.95,0));for(let e of[-.25,.25])t.add(Pt(.46,1,.01,i.doorGlass,e,1.3,.23)),t.add(Pt(.03,.18,.03,i.steel,e+(e<0?.19:-.19),1,.25));for(let e=0;e<3;e++)for(let n=0;n<6;n++)t.add(Pt(.1,.18,.1,n%2?i.white:i.bluePlastic,-.4+n*.16,.95+e*.32,0));return t.add(Pt(.96,.5,.02,i.offWhite,0,.35,.23)),ze(t)}function du(i){let t=new Rt;t.add(Pt(.8,.75,2.1,i.offWhite,0,.38,0)),t.add(Pt(.85,.06,2.2,i.white,0,.78,0)),t.add(Pt(.25,2.6,.25,i.white,-.9,1.3,0));let e=Pt(1.1,.22,.3,i.white,-.4,2.05,0);return t.add(e),t.add(Pt(.45,.35,.45,i.greyPlastic,0,1.85,0)),t.add(Pt(.3,.05,.3,i.darkSteel,0,1.66,0)),t.add(Pt(.6,.6,.06,i.offWhite,.55,1.4,-1.6)),ze(t)}function fu(i){let t=new Rt,e=new G(new gn(.75,.32,16,40),i.white);e.position.set(0,1.1,0),e.scale.z=1.4,t.add(e),t.add(Pt(1.9,1,.7,i.white,0,.5,0).translateY(0)),t.add(Pt(.5,.65,2.2,i.offWhite,0,.33,1.2)),t.add(Pt(.55,.05,2.2,i.bluePlastic,0,.68,1.2));let n=new G(new es(.5,32),i.darkSteel);return n.position.set(0,1.1,.46),t.add(n),ze(t)}function Fy(i){let t=new Rt,e=i.white;t.add(Pt(.42,.04,.4,e,0,.46,0));for(let[n,s]of[[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]])t.add(Ee(.015,.012,.46,e,n,.23,s,6));for(let n of[-.18,.18])t.add(Ee(.015,.015,.5,e,n,.72,-.18,6));for(let n=0;n<4;n++)t.add(Pt(.36,.015,.015,e,0,.6+n*.12,-.18));return t.add(rc(.06,i.flowerP,0,.86,-.19)),ze(t)}function pu(i){let t=new Rt;for(let r of[-1,1])t.add(Ee(.05,.05,2.2,i.white,r,1.1,0,10));let e=new G(new gn(1,.05,8,24,Math.PI),i.white);e.position.y=2.2,t.add(e);let n=[],s=De(42);for(let r=0;r<120;r++){let o=s()*Math.PI,a=r<50,l,c;a?(l=(r%2?1:-1)*1,c=.4+s()*1.8):(l=Math.cos(o)*1,c=2.2+Math.sin(o)*1),n.push([l+(s()-.5)*.12,c+(s()-.5)*.12,(s()-.5)*.12,s()])}for(let[r,o,a,l]of n)t.add(rc(.05+l*.04,l<.45?i.flowerW:l<.75?i.flowerP:i.leaf,r,o,a));return ze(t)}function By(i,t){return new G(new Te(.5,.7),new jt({map:dp(t),roughness:.5}))}function Oy(i){if(i._treeMats)return i._treeMats;let t=yp();for(let r of[t.map,t.normalMap,t.roughnessMap])r.wrapS=r.wrapT=Mn;let e=new jt({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1,normalScale:new at(1.4,1.4)}),n=[.26,.29,.31].map((r,o)=>new jt({map:nu(o+2,r),alphaTest:.45,side:pe,roughness:.78,color:16777215})),s=[.26,.29,.31].map((r,o)=>new jt({map:nu(o+11,r),alphaTest:.45,side:pe,roughness:.9,color:5662796}));return i._treeMats={barkM:e,leaves:n,inner:s}}var sc=new Map;function mu(i,t){let e=(t%9+9)%9;if(sc.has(e)&&sc.get(e).M===i)return sc.get(e).g.clone();let n=ky(i,e+1);return n.traverse(s=>{s.geometry&&(s.geometry.userData.shared=!0)}),sc.set(e,{M:i,g:n}),n.clone()}function ky(i,t){let e=De(t),n=Oy(i),s=e()*3|0,r=2.6+e()*2.2,o=(e()-.5)*.25,a=[],l=[],c=[],u=(v,S,b,T,P,M,E,C)=>{let N=new L(v,S,b),B=new L(T,P,M),Y=B.clone().sub(N),O=Y.length(),$=new sn(C,E,O,9,3,!0);$.translate(0,O/2,0);let lt=$.attributes.uv;for(let q=0;q<lt.count;q++)lt.setXY(q,lt.getX(q)*2,lt.getY(q)*O*.8);$.applyQuaternion(new en().setFromUnitVectors(new L(0,1,0),Y.normalize())),$.translate(v,S,b),a.push($)},h=[[0,-.05,0,.26],[o*.3,.5,0,.17],[o*.7,r*.55,o*.2,.14],[o,r,o*.3,.09]];for(let v=0;v<h.length-1;v++)u(h[v][0],h[v][1],h[v][2],h[v+1][0],h[v+1][1],h[v+1][2],h[v][3],h[v+1][3]);let d=[[o,r+.4,o*.3]],f=5+(e()*3|0);for(let v=0;v<f;v++){let S=v/f*Math.PI*2+e()*.6,b=r*(.5+e()*.45),T=1+e()*1,P=.5+e()*.5,M=Math.cos(S)*T,E=Math.sin(S)*T,C=b+T*P;u(o*.7,b,0,M,C,E,.075,.03);let N=S+(e()-.5)*1.2;u(M*.6,b+(C-b)*.6,E*.6,M*.6+Math.cos(N)*.7,C+.35,E*.6+Math.sin(N)*.7,.035,.015),d.push([M,C+.15,E],[M*.6+Math.cos(N)*.7,C+.45,E*.6+Math.sin(N)*.7])}let p=new en,x=new nn;for(let[v,S,b]of d){let T=.75+e()*.45;for(let M=0;M<14;M++){let E=e()*2-1,C=e()*Math.PI*2,N=T*.5*Math.cbrt(e()),B=Math.sqrt(1-E*E),Y=.8+e()*.5,O=new Te(Y,Y);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),O.applyQuaternion(p.setFromEuler(x)),O.translate(v+Math.cos(C)*B*N,S+E*N*.8,b+Math.sin(C)*B*N),c.push(O)}let P=22;for(let M=0;M<P;M++){let E=e()*2-1,C=e()*Math.PI*2,N=T*(.55+.45*Math.cbrt(e())),B=Math.sqrt(1-E*E),Y=v+Math.cos(C)*B*N,O=S+E*N*.8,$=b+Math.sin(C)*B*N,lt=.75+e()*.55,q=new Te(lt,lt);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),q.applyQuaternion(p.setFromEuler(x)),q.translate(Y,O,$),l.push(q)}}let g=new Rt,m=new G(oi(a.map(v=>v.index?v.toNonIndexed():v)),n.barkM);m.castShadow=!0,m.receiveShadow=!0,g.add(m);let _=new G(oi(c.map(v=>v.index?v.toNonIndexed():v)),n.inner[s]);_.castShadow=!0,_.receiveShadow=!0,g.add(_);let y=new G(oi(l.map(v=>v.index?v.toNonIndexed():v)),n.leaves[s]);return y.castShadow=!0,y.receiveShadow=!0,g.add(y),g}function fe(i,{seg:t=24,pow:e=2,fold:n=null,caps:s=!0,tile:r=.2,arc:o=null}={}){let a=i.length,l=[],c=[],u=[],h=0;for(let _ of i)h=Math.max(h,_[1],_[2]);let d=Math.max(1,Math.round(Math.PI*2*h/r)),f=o?o[0]:0,p=o?o[1]:Math.PI*2,x=t+1,g=0;for(let _=0;_<a;_++){let[y,v,S,b=0,T=0]=i[_];_>0&&(g+=Math.hypot(y-i[_-1][0],v-i[_-1][1]));let P=_/(a-1);for(let M=0;M<x;M++){let E=f+(p-f)*M/t,C=Math.cos(E),N=Math.sin(E),B=2/e,Y=Math.sign(C)*Math.pow(Math.abs(C),B),O=Math.sign(N)*Math.pow(Math.abs(N),B),$=n?1+n(E,P,_):1;l.push(T+O*v*$,y,b+Y*S*$),c.push(M/t*d,g/r)}}for(let _=0;_<a-1;_++)for(let y=0;y<t;y++){let v=_*x+y,S=v+1,b=v+x,T=b+1;u.push(v,b,S,S,b,T)}let m=new ge;if(m.setAttribute("position",new Ut(l,3)),m.setAttribute("uv",new Ut(c,2)),m.setIndex(u),i[0][0]<i[a-1][0]){let _=m.index.array;for(let y=0;y<_.length;y+=3){let v=_[y+1];_[y+1]=_[y+2],_[y+2]=v}}return m.computeVertexNormals(),m}var Eu=(i,t,e=0,n=0,s=0)=>{let r=new G(i,t);return r.position.set(e,n,s),r};function zy(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map;for(let r=0;r<t.count;r++){let o=`${Math.round(t.getX(r)*1e5)},${Math.round(t.getY(r)*1e5)},${Math.round(t.getZ(r)*1e5)}`,a=n.get(o);a||n.set(o,a=[]),a.push(r)}let s=new L;for(let r of n.values())if(!(r.length<2)){s.set(0,0,0);for(let o of r)s.x+=e.getX(o),s.y+=e.getY(o),s.z+=e.getZ(o);s.normalize();for(let o of r)e.setXYZ(o,s.x,s.y,s.z)}e.needsUpdate=!0}var qe=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Wi=(i,t,e)=>-qe(-i,-t,e);function Xe(i,t,e,n,s,r,o,a,l){let c=(i-n)/o,u=(t-s)/a,h=(e-r)/l;return(Math.sqrt(c*c+u*u+h*h)-1)*Math.min(o,a,l)}function Rp(i,t,e,n,s,r,o,a,l,c,u=2){let h=Math.abs(i-n)/o,d=Math.abs(t-s)/(t>s?a:l),f=Math.abs(e-r)/c;return(Math.pow(Math.pow(h,u)+Math.pow(d,u)+Math.pow(f,u),1/u)-1)*Math.min(o,c)}function ls(i,t,e,n,s,r,o,a,l,c,u,h=1,d=1,f=1){let p=o-n,x=a-s,g=l-r,m=p*p+x*x+g*g,_=Math.max(0,Math.min(1,((i-n)*p+(t-s)*x+(e-r)*g)/m)),y=(i-n-p*_)*h,v=(t-s-x*_)*d,S=(e-r-g*_)*f;return Math.sqrt(y*y+v*v+S*S)-(c+(u-c)*_)}var vn={eyeX:.0312,eyeY:.004,eyeZ:.0742,eyeR:.0118,browY:.021,noseTipY:-.027,noseTipZ:.112,mouthY:-.0545,mouthZ:.0985,earY:-.007,earZ:-.022},Hy=[{jaw:1,chin:1,cheek:1,nose:1,brow:1,lip:1},{jaw:1.07,chin:1.12,cheek:.94,nose:1.06,brow:1.1,lip:.92},{jaw:.93,chin:.92,cheek:1.07,nose:.94,brow:.92,lip:1.1}];function Np(i){let t=i.f,e=i.nq||1,n=i.old,s=Hy[i.v||0],r=(t?.92:1)*s.jaw,o=(t?.85:1)*s.chin,a=(t?.55:1)*s.brow,{eyeX:l,eyeY:c}=vn,u=(g,m,_)=>{let S=1+(e-1)*.3,b=g/e,T=.012+(m-.012)/S,P=.083+(_-.083)/e,M=s.nose,E=ls(b,T,P,0,.012,.0835,0,-.019,.0995*M+(1-M)*.096,.0052,.0072,1,1,.82);E=qe(E,Xe(b,T,P,0,-.0262,.1005*(.6+.4*M),.0098,.0092,.0115),.006);for(let C of[-1,1])E=qe(E,Xe(b,T,P,C*.0105,-.0315,.093,.0072,.0068,.0095),.0035);E=qe(E,ls(b,T,P,0,-.034,.105,0,-.0365,.094,.0032,.003),.003);for(let C of[-1,1])E=Wi(E,-Xe(b,T,P,C*.0068,-.0368,.1,.0042,.0022,.0056),.0016);return E*Math.min(e,S*1.1)},h=(g,m,_)=>{let y=Math.abs(g),v=Rp(g,m,_,0,.028,-.01,.0745,.084,.088,.096,2.25);v=qe(v,Xe(g,m,_,0,-.036,-.026,.05,.04,.052),.016),v=qe(v,Xe(g,m,_,0,-.064,.006,.046,.032,.052),.016),v=qe(v,Xe(g,m,_,0,.018,.062,.057,.0145+.002*a,.0335+.0015*a),.012),v=qe(v,Xe(g,m,_,0,.042,.022,.06,.058,.066),.014),v=qe(v,Xe(y,m,_,.036,-.04,.03,.018,.024,.03),.016),v=qe(v,Xe(g,m,_,0,-.024,.02,.0655*s.cheek,.045,.069),.014),v=qe(v,Xe(y,m,_,.041,-.012,.053,.023*s.cheek,.0155,.024),.012),v=qe(v,Xe(g,m,_,0,-.052,.038,.034,.03,.0555),.012),v=qe(v,Xe(g,m,_,0,-.083,.067,.0205*o*(t?1:1.08),.0185,.0245*(.85+.15*o)),.012);let S=.041*r,b=-.078+(t?.004:0);v=qe(v,ls(y,m,_,.014,-.092,.062,S,b,-.008,.0095,.0115*r),.013),v=qe(v,ls(y,m,_,S,b,-.008,.049,-.028,-.016,.0115*r,.009),.012),v=qe(v,u(g,m,_),.0045);let T=s.lip;v=qe(v,ls(y,m,_,0,-.0478,.0915,.019,-.0518,.0865,.0058*T,.0022),.004),v=qe(v,ls(y,m,_,0,-.0612,.089,.0175,-.0568,.0855,.0068*T*(t?1.08:1),.0024),.004),v=Wi(v,-Xe(g,m,_,0,-.0546,.1,.0255,.0011,.0095),.0014),v=Wi(v,-Xe(g,m,_,0,-.0705,.0965,.016,.0038,.0055),.004),v=Wi(v,-ls(g,m,_,0,-.038,.097,0,-.045,.098,.0016,.0013,2.2,1,1),.003);for(let P of[-1,1])v=Wi(v,-Xe(g,m,_,P*l,c-5e-4,.0935,.0182,.0102,.0172),.0045),v=Wi(v,-ls(g,m,_,P*.0215,-.03,.088,P*.031,-.059,.084,.0013,.0016),n?.0045:.003),v=Wi(v,-Xe(g,m,_,P*.026,-.0545,.093,.0035,.0035,.004),.003),v=Wi(v,-Xe(g,m,_,P*.067,.03,.034,.011,.024,.026),.012);return v},d=.15,f=(g,m,_)=>{let y=d,v=.0022;for(;y>.02&&h(g*y,m*y,_*y)>0;)y-=v;let S=y,b=Math.min(d,y+v);for(let T=0;T<16;T++){let P=(S+b)/2;h(g*P,m*P,_*P)>0?b=P:S=P}return(S+b)/2},p=(g,m,_)=>{let y=Rp(g,m,_,0,.028,-.01,.0745,.084,.088,.096,2.25);y=qe(y,Xe(g,m,_,0,-.036,-.026,.05,.04,.052),.016),y=qe(y,Xe(g,m,_,0,.018,.062,.057,.0145+.002*a,.0335+.0015*a),.012),y=qe(y,Xe(g,m,_,0,.042,.022,.06,.058,.066),.014);for(let v of[-1,1])y=Wi(y,-Xe(g,m,_,v*.067,.03,.034,.011,.024,.026),.012);return y};return{F:h,cast:f,castSkull:(g,m,_)=>{let y=.14;for(;y>.02&&p(g*y,m*y,_*y)>0;)y-=.002;let v=y,S=y+.002;for(let b=0;b<14;b++){let T=(v+S)/2;p(g*T,m*T,_*T)>0?S=T:v=T}return(v+S)/2}}}function Up(i,t,e){let n=i*.074,s=t*.112,r=e*(e<0?.105:.1),o=Math.hypot(n,s,r)||1;return[n/o,s/o,r/o]}var xu=new Map;function Fp(i){let t=[i.sex,i.quirk==="nose",i.age>.75,zo(i)].join("|");return xu.has(t)||xu.set(t,Np({f:i.sex==="f",nq:i.quirk==="nose"?1.4:1,old:i.age>.75,v:zo(i)})),xu.get(t)}var zo=i=>((i.seed??0)%3+3)%3,Cp=Np({f:!1});function Bp(i,t,e,n){let[s,r,o]=Up(i,t,e),a=Cp.castSkull(s,r,o)*n,l=.035-.135*Math.min(1,Math.max(0,(o-.72)/.12)),c=Math.min(1,Math.max(0,(n-.955)/.03));return l>-.1&&c>0&&(a=Math.max(a,c*Cp.cast(s,r,o)*(n+l))),[s*a,r*a,o*a]}var vu=new Map;function Gy(i,t,e=[72,96]){let n=i.sex==="f",s=i.age>.75,r=Fp(i),o=new de(1,e[0],e[1]),a=[i.sex,i.quirk==="nose",s,zo(i),e].join("|");vu.has(a)||vu.set(a,new Float32Array(o.attributes.position.count));let l=vu.get(a);o.rotateX(Math.PI/2);let c=o.attributes.position,u=new Float32Array(c.count*3),h=o.attributes.uv,{eyeX:d,eyeY:f}=vn,p=(x,g,m)=>{let _=Math.min(1,Math.max(0,(m-x)/(g-x)));return _*_*(3-2*_)};for(let x=0;x<c.count;x++){let g=c.getX(x),m=c.getY(x),_=c.getZ(x),y=Math.acos(Math.max(-1,Math.min(1,_))),v=Math.PI*(.5*(y/Math.PI)+.5*Math.pow(y/Math.PI,1.6)),S=Math.hypot(g,m);if(S>1e-9){let U=Math.sin(v)/S;g*=U,m*=U}_=Math.cos(v);let[b,T,P]=Up(g,m,_),M=l[x];M>0||(l[x]=M=r.cast(b,T,P));let E=b*M,C=T*M,N=P*M;c.setXYZ(x,E*t,C*t,N*t);let B=p(.02,.07,N),Y=Math.abs(E),O=0;for(let U of[-1,1]){let k=(E-U*d)/.019,D=(C-f)/.012,J=Math.sqrt(k*k+D*D);O+=.55*Math.exp(-Math.pow((J-1.05)/.32,2))*B*(C>f?1:.6),O+=.25*Math.exp(-((E-U*.032)**2/25e-5+(C-.0125)**2/1e-5))*B,O+=.45*Math.exp(-((E-U*.026)**2/4e-5+(C+.0545)**2/3e-5))*B;let X=Math.exp(-(((E-U*(.0215+.0095*(-.03-C)/.029))/.0035)**2))*p(-.064,-.05,C)*p(-.024,-.034,C)*B;O+=X*(s?.6:.35)}O+=.8*Math.exp(-((E/.012)**2+((C+.0375)/.0035)**2))*B;for(let U of[-1,1])O+=1.2*Math.exp(-(((E-U*.0068)/.004)**2+((C+.0368)/.0025)**2))*B;O+=.7*Math.exp(-((E/.024)**2+((C+.0546)/.0014)**2))*B,O+=.3*Math.exp(-((E/.016)**2+((C+.0705)/.004)**2))*B,O+=.35*Math.exp(-((E/.03)**2+((C+.104)/.008)**2))*p(.02,.05,N);for(let U of[-1,1])O+=.3*Math.exp(-(((E-U*.012)/.006)**2+((C-0)/.012)**2))*B;let $=Math.exp(-((E/.021)**6+((C+.049)/.006)**4)),lt=Math.exp(-((E/.02)**6+((C+.0605)/.0068)**4)),q=Math.min(1,($+lt)*1.1)*B,gt=1,xt=1,Et=1;gt-=q*.1,xt-=q*.55,Et-=q*.45;let Bt=(Math.exp(-(((E-.044)/.022)**2+((C+.016)/.02)**2))+Math.exp(-(((E+.044)/.022)**2+((C+.016)/.02)**2)))*B;gt+=Bt*.02,xt-=Bt*.11,Et-=Bt*.1;let Zt=Math.exp(-((E/.014)**2+((C+.024)/.012)**2))*B;xt-=Zt*.09,Et-=Zt*.08;let H=(Math.exp(-(((E-.031)/.014)**2+((C+.011)/.005)**2))+Math.exp(-(((E+.031)/.014)**2+((C+.011)/.005)**2)))*B*(s?.2:.08);gt-=H*.8,xt-=H*1.1,Et-=H*.7;let tt=p(.05,.072,Y)*p(-.04,0,N);xt-=tt*.06,Et-=tt*.06;{let U=(Math.exp(-(((E-.034)/.02)**2+((C-.021)/.005)**2))+Math.exp(-(((E+.034)/.02)**2+((C-.021)/.005)**2)))*B;gt-=U*.08,xt-=U*.12,Et-=U*.11}if(O=Math.min(1,O),gt*=1-O*.2,xt*=1-O*.3,Et*=1-O*.3,i.hair&&i.hair!=="bald"){let U=oc(i.hair,g,m,_),k=m-U,D=Math.pow(Math.max(0,Math.min(1,(k+.14)/.14)),1.6);gt*=1-D*.16,xt*=1-D*.24,Et*=1-D*.28}if(i.beard||i.stubble){let U=p(-.03,-.05,C)*p(-.03,0,N)*(1-q)*(1-p(-.034,-.02,C)*0),k=Math.exp(-((E/.026)**2+((C+.043)/.005)**2))*B*(1-q),D=Math.min(1,U+k);gt-=D*.2,xt-=D*.22,Et-=D*.2}u[x*3]=gt,u[x*3+1]=xt,u[x*3+2]=Et,h.setXY(x,Math.atan2(E,N)/(Math.PI*2)+.5,.5+C/.22)}return o.setAttribute("color",new Ze(u,3)),o.computeVertexNormals(),zy(o),o}var yu=new Map,_u=new Map,Mu=null;function Pp(i,t,e=0){let n=t.uuid+e;if(!_u.has(n)){Mu=Mu||[iu(5),iu(19)];let s=t.color.clone().multiplyScalar(e?.8:1);_u.set(n,new jt({color:s,map:Mu[e],alphaTest:.3,alphaToCoverage:!0,side:pe,roughness:.65,polygonOffset:!0,polygonOffsetFactor:-2-e}))}return _u.get(n)}function Vy(i){if(!yu.has(i)){let t=i.clone();t.vertexColors=!0,t.color.multiply(new It(1,.88,.85)),i.onBeforeCompile&&(t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey),yu.set(i,t)}return yu.get(i)}var bu={};function Ip(i=!1){if(bu[i])return bu[i];let t=i?14:34,e=i?3:10,n=[],s=[],r=[],o=[],a=p=>Math.exp(-p*p),l=(p,x,g)=>{let m=Math.min(1,Math.max(0,(g-p)/(x-p)));return m*m*(3-2*m)},c=p=>{let x=Math.sin(p),g=Math.cos(p),m=1-.38*Math.pow(Math.max(0,-x),2),_=g<0?1.06:1;return[.34*g*m*_,.5*x*(x>0?1:.96)]},u=(p,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),m=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),_=Math.max(l(1,1.5,g),l(-1.3,-1.7,g))*(1-l(-2.9,-2.4,g)*0),y=l(-.8,-1.25,g)*l(-2.4,-1.9,g),v=.075*a((p-.88)/.1)*m;return v+=.05*a((p-.56)/.1)*_,v-=.075*a(p/.42)*(1-y*l(.25,.55,p)),v+=.06*a((p-.78)/.12)*a((g+.15)/.3),v+=.045*l(.35,.65,p)*y,v+.02},h=(p,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),m=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),_=.45*a(p/.38)+.3*a((p-.72)/.06)*m+.15*a((p-.4)/.08)*l(.9,1.4,g);return[1-_*.42,1-_*.62,1-_*.58]},d=[];for(let p=0;p<=e;p++)d.push({r:Math.max(.015,p/e),side:1});d.push({r:1.035,side:0});for(let p=e;p>=0;p--)d.push({r:Math.max(.015,p/e),side:-1});for(let p of d)for(let x=0;x<t;x++){let g=x/t*Math.PI*2,[m,_]=c(g),y=u(Math.min(1,p.r),g),v=p.side>0?y:p.side<0?-.02-.012*(1-p.r*p.r):(u(1,g)-.02)*.5-.004;n.push(v,_*p.r-.02,m*p.r),o.push(.5+m*p.r*1.2+(p.side<0?.37:0),.5+_*p.r*1.2);let S=p.side>0?h(p.r,g):[.94,.86,.84],b=.1*a((p.r-.98)/.1);s.push(S[0],S[1]*(1-b),S[2]*(1-b))}for(let p=0;p<d.length-1;p++)for(let x=0;x<t;x++){let g=(x+1)%t,m=p*t;r.push(m+x,m+g,m+t+x,m+g,m+t+g,m+t+x)}let f=new ge;return f.setAttribute("position",new Ut(n,3)),f.setAttribute("color",new Ut(s,3)),f.setAttribute("uv",new Ut(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.shared=!0,bu[i]=f,f}var Lp=new Map;function Wy(i){let t=Lp.get(i);return t||(t=new un({color:i.color.clone().multiply(new It(1,.84,.84)),roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),t.emissive=t.color.clone().multiplyScalar(.22),Lp.set(i,t)),t}var Dp=new Map;function Xy(i){let t=Dp.get(i);return t||(t=i.clone(),t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t.color=i.color.clone().multiply(new It(.9,.82,.8)),Dp.set(i,t)),t}function Op(i,t,e,n,s,r){let o=new Rt,a=t.sex==="f",l=Fp(t),c=i.irisMat(t.eye),{eyeX:u,eyeY:h,eyeZ:d,eyeR:f}=vn,p=(x,g,m,_=0)=>{let y=Math.hypot(x,g,m),v=l.cast(x/y,g/y,m/y)+_;return new L(x/y*v*e,n+g/y*v*e,m/y*v*e)};for(let x of[-1,1]){let g=f*e,m=new Rt;m.position.set(x*u*e,n+h*e,d*e),m.scale.set(1.14,1,1),m.rotation.z=x*.07,o.add(m);let _=new G(new de(g,28,18),c);_.rotation.y=-Math.PI/2+x*.05,m.add(_);let y=new G(new de(g*.42,14,10),Wy(s));y.scale.set(1.15,.85,1),y.position.set(-x*g*.86,-g*.06,g*.66),m.add(y);let v=Xy(s),S=.5*Math.PI,b=-.29,T=.56*Math.PI,P=.28,M=new G(new de(g*1.07,32,12,0,Math.PI*2,0,S),v);M.rotation.x=b,m.add(M);let E=new G(new de(g*1.05,32,10,0,Math.PI*2,T,Math.PI-T),v);E.rotation.x=P,m.add(E);let C=(ct,R,Z,st,j)=>{let Q=[];for(let dt=0;dt<=14;dt++){let pt=Math.PI*(st+(j-st)*dt/14);Q.push(new L(-Math.cos(pt)*Math.sin(ct),Math.cos(ct),Math.sin(pt)*Math.sin(ct)).applyAxisAngle(new L(1,0,0),R).multiplyScalar(Z))}return Q};m.add(new G(new Wn(new En(C(S,b,g*1.06,.12,.88)),20,.0011*e,5),v)),m.add(new G(new Wn(new En(C(T,P,g*1.04,.12,.88)),20,9e-4*e,5),v));let N=[],B=[],Y=g*1.08,O=14;for(let ct=0;ct<=O;ct++){let R=Math.PI*(.16+.68*ct/O),Z=Math.sin(Math.PI*ct/O),st=x>0?ct/O:1-ct/O,j=new L(-Math.cos(R)*Math.sin(S),Math.cos(S),Math.sin(R)*Math.sin(S)).applyAxisAngle(new L(1,0,0),b),Q=j.clone().multiplyScalar(1+.06*(.5+.5*Z)*(.7+.5*st)).add(new L(0,(.08*Z+.03)*(a?1.25:1),.04));for(let dt of[j.multiplyScalar(Y/g),Q.multiplyScalar(Y/g)])N.push(dt.x*g,dt.y*g,dt.z*g);if(ct<O){let dt=ct*2;B.push(dt,dt+1,dt+2,dt+1,dt+3,dt+2)}}let $=new ge;$.setAttribute("position",new Ut(N,3)),$.setIndex(B),$.computeVertexNormals(),m.add(new G($,i.lash));let lt=C(S,b,g*1.075,.14,.86);m.add(new G(new Wn(new En(lt),16,6e-4*e,4),i.lash));let q=t.quirk==="brows"?1.8:1,gt=[];for(let ct=0;ct<=10;ct++){let R=ct/10,Z=x*(.012+R*.041),st=vn.browY+(a?.003:0)+Math.sin(Math.min(1,R*1.35)*Math.PI*.85)*(a?.0065:.0045)-R*R*.004;gt.push(p(Z,st,.08,7e-4))}let xt=new En(gt),Et=.0043*e*q*(a?.78:1.05),Bt=[],Zt=[],H=[],tt=18;for(let ct=0;ct<=tt;ct++){let R=ct/tt,Z=xt.getPoint(R),st=Et*(1.08-.62*R*R)*(R<.08?.7+R*3.7:1),j=Z.clone().sub(new L(0,n,0)).normalize();for(let Q of[-1,1]){let dt=Z.clone();dt.y+=Q*st,dt.addScaledVector(j,Q>0?-2e-4*e:3e-4*e),Bt.push(dt.x,dt.y,dt.z),Zt.push(R,Q>0?0:1)}if(ct<tt){let Q=ct*2;H.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}}let U=new ge;U.setAttribute("position",new Ut(Bt,3)),U.setAttribute("uv",new Ut(Zt,2)),U.setIndex(H),U.computeVertexNormals(),o.add(new G(U,Pp(i,r,0)));{let ct=U.clone(),R=ct.attributes.position;for(let Z=0;Z<R.count;Z+=2){let st=(R.getY(Z)+R.getY(Z+1))/2;for(let j of[Z,Z+1])R.setY(j,st+(R.getY(j)-st)*.78+3e-4*e),R.setZ(j,R.getZ(j)+8e-4*e)}R.needsUpdate=!0,o.add(new G(ct,Pp(i,r,1)))}let k=t.quirk==="ears"?1.45:1,D=Vy(s),J=p(x*.08,vn.earY,vn.earZ,-.0025*k),X=new G(Ip(),D),et=.061*e*k;X.position.copy(J),X.rotation.set(-.18,-x*(.22+(k-1)*.5),-x*.04),X.scale.set(x*et,et,et*.86),X.userData.keep=!0,X.userData.lod=[X.geometry,Ip(!0)],o.add(X)}return o}function oc(i,t,e,n){let s=i==="long"||i==="bob",r=h=>h*h*(3-2*h),o=(s||i==="fringe"?.5:.62)-.22*t*t+(i==="crop"?.06:0),a=s?[[0,o],[.75,o],[1.02,-.05],[1.3,-.6],[2.2,-.75],[3.2,-.95]]:[[0,o],[.8,Math.min(o,.45)],[1.05,.3],[1.3,-.02],[1.45,.3],[1.85,.3],[2.1,-.1],[2.45,-.62],[3.2,-.62]],l=Math.atan2(Math.abs(t),n),c=a[a.length-1][1];for(let h=0;h<a.length-1;h++)if(l<=a[h+1][0]){let d=(l-a[h][0])/(a[h+1][0]-a[h][0]);c=a[h][1]+(a[h+1][1]-a[h][1])*r(Math.max(0,d));break}let u=Math.atan2(t,n);return c+=.01*Math.sin(u*17+1.3)+.005*Math.sin(u*41+.4),n>.3&&(c-=.04*Math.exp(-t*t/.004)),i==="bald"&&(c=n>-.2?1.5:Math.max(-.62,-.1)),c}var qy=i=>i==="curly"?1.14:i==="short"||i==="crop"?1.05:1.08;function kp(i,t,e,n,s,r){let o=i==="long"||i==="bob",a=Bp(t,e,n,s);if(o&&e<.1&&n<.35&&r>=0){let l=Math.min(1,(.1-e)*1.5);a[0]+=t*.06*l*.074,a[2]-=.06*l*.1}return a}function Yy(i){let t=[],e=[],n=[];if(i==="bald")return null;let s=qy(i)+(i==="curly"?.035:0),r=12,o=i==="crop"?30:38,a=7,l=()=>(a=a*16807%2147483647)/2147483647;for(let u of[0,1,2])for(let h=0;h<(u===2?Math.round(o*1.7):o);h++){let d=u===2?Math.round(o*1.7):o,f=(h+u*.5+(l()-.5)*.4)/d*Math.PI*2,p=Math.sin(f),x=Math.cos(f),g=T=>[Math.sin(T)*p,Math.cos(T),Math.sin(T)*x],m=Math.PI*.95;for(let T=.05;T<Math.PI*.95;T+=.01){let[P,M,E]=g(T);if(M-oc(i,P,M,E)<0){m=T;break}}if(m<.2)continue;let _=u===2?Math.max(.05,m-.3):.04+l()*.25+u*.1,y=m+(u===2?.02+l()*.07:.05+l()*.04),v=u===2?.045+l()*.02:.075+l()*.03,S=l(),b=t.length/3;for(let T=0;T<=r;T++){let P=T/r,M=_+(y-_)*P,[E,C,N]=g(M),B=C-oc(i,E,C,N),O=(B<0?1.012:.985+(s-.985)*Math.min(1,B/.16))+(u===2?.004:(.012+u*.014)*(1-P*P))+.006,$=v/Math.max(.35,Math.sin(M));for(let lt of[-1,1]){let q=f+lt*$,gt=Math.sin(q),xt=Math.cos(q),Et=Math.sin(M)*gt,Bt=Math.cos(M),Zt=Math.sin(M)*xt;t.push(...kp(i,Et,Bt,Zt,O,B)),e.push(S+(lt+1)*.25,P)}if(T<r){let lt=b+T*2;n.push(lt,lt+2,lt+1,lt+1,lt+2,lt+3)}}}let c=new ge;return c.setAttribute("position",new Ut(t,3)),c.setAttribute("uv",new Ut(e,2)),c.setIndex(n),c.computeVertexNormals(),c}function $y(i,t,e,n=[96,68]){let s=new de(1,n[0],n[1]),r=s.attributes.position,o=e==="curly"?1.14:e==="short"||e==="crop"?1.05:1.08,a=e==="long"||e==="bob",l=(c,u,h)=>oc(e,c,u,h)+.1;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),d=r.getZ(c),f=h-l(u,h,d),p;f<0?p=Math.max(.93,.985+f*.6):p=.985+(o-.985)*Math.min(1,f/.16),e==="curly"&&f>0&&(p+=.04*Math.sin(u*23)*Math.sin(h*19)*Math.sin(d*21));let x=kp(e,u,h,d,p,f);r.setXYZ(c,x[0]*t,x[1]*t,x[2]*t)}return s.computeVertexNormals(),s}function zp(i,t,e,n=.35){let s=new Rt,r=fe([[0,.026,.012],[-.03,.036,.014],[-.07,.04,.012],[-.088,.037,.01]].map(u=>[u[0]*t,u[1]*t,u[2]*t]),{seg:16,pow:3.2});s.add(Eu(r,i));let o=[.072,.08,.076,.062];for(let u=0;u<4;u++){let h=(-.026+u*.0175)*t,d=o[u]*t,f=(.0085-u*6e-4)*t,p=new Rt;p.position.set(h,-.086*t,0),p.rotation.x=n*.6,p.rotation.z=(u-1.5)*-.04,s.add(p);let x=new G(new Un(f,d*.5,4,8),i);x.position.y=-d*.28,p.add(x);let g=new Rt;g.position.y=-d*.52,g.rotation.x=n,p.add(g);let m=new G(new Un(f*.92,d*.4,4,8),i);m.position.y=-d*.22,g.add(m)}let a=new Rt;a.position.set(-.034*t,-.025*t,.01*t),a.rotation.set(.5,0,-.55),s.add(a);let l=new G(new Un(.011*t,.035*t,4,8),i);l.position.y=-.025*t,a.add(l);let c=new G(new Un(.0095*t,.025*t,4,8),i);return c.position.set(0,-.058*t,.004*t),c.rotation.x=.3,a.add(c),s.scale.x=e,s}function Hp(i,t,e,n="shoe"){let s=new Rt,r=fe([[.035,.032,.04,-.01],[0,.04,.06,.02],[-.04,.045,.12,.045],[-.06,.045,.125,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.4});s.add(Eu(r,i));let o=fe([[-.055,.047,.128,.045],[-.075,.046,.126,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.6});return s.add(Eu(o,t)),s}function Zn(i,t=.06,e=9){let n=De(i),s=[n()*6,n()*6,n()*6,n()*6],r=(n()-.5)*2.2;return(o,a)=>{let l=Math.pow(a,1.2),c=o+r*a,u=Math.sin(c*e+s[0]);return t*l*(Math.sign(u)*Math.pow(Math.abs(u),.7)*.55+Math.sin(c*(e*.53)+s[1])*.35+Math.sin(o*17+s[2]+a*3)*.12+Math.sin(o*3+s[3])*.18)+t*.12*Math.sin(o*23+a*11+s[3])*(1-l)}}function Ho(i,t,e,{seg:n=28,rings:s=16,fold:r=null,tile:o=.2}={}){let a=[];for(let l=0;l<=s;l++){let c=l/s*Math.PI;a.push([Math.cos(c)*t,Math.max(1e-4,Math.sin(c)*i),Math.max(1e-4,Math.sin(c)*e)])}return fe(a,{seg:n,fold:r,tile:o})}var Tn=new Map;function ac(i,t=!1,e="bald"){t&&(e="bald");let n=[i.sex,i.quirk==="nose",i.age>.75,zo(i),!!(i.beard||i.stubble),t,e].join("|");return Tn.has(n)||Tn.set(n,Gy({sex:i.sex,quirk:i.quirk==="nose"?"nose":"none",age:i.age,seed:i.seed,beard:i.beard,stubble:i.stubble,hair:e},1,t?[32,38]:void 0)),Tn.get(n).userData.shared=!0,Tn.get(n)}function Gp(i){let t="c"+i;if(!Tn.has(t)){let e=Yy(i);e&&(e.userData.shared=!0),Tn.set(t,e)}return Tn.get(t)}function Su(i,t=!1){let e="h"+i+t;return Tn.has(e)||Tn.set(e,$y({},1,i,t?[40,30]:void 0)),Tn.get(e).userData.shared=!0,Tn.get(e)}function Vp(i){let t="b"+[i.sex,i.quirk==="nose",i.age>.75,zo(i)].join("|");if(Tn.has(t))return Tn.get(t);let e=ac({sex:i.sex,quirk:i.quirk,age:i.age,seed:i.seed},!1,"bald"),n=e.attributes.position,s=e.attributes.normal,r=(h,d,f)=>{let p=Math.min(1,Math.max(0,(f-h)/(d-h)));return p*p*(3-2*p)},o=new Float32Array(n.count),a=new Float32Array(n.count*3);for(let h=0;h<n.count;h++){let d=n.getX(h),f=n.getY(h),p=n.getZ(h),x=Math.abs(d),g=-.012-.03*r(-.02,.07,p)+.006*r(.03,0,x),m=r(g+.004,g-.006,f)*r(-.04,-.022,p),_=Math.exp(-((d/.028)**4+((f+.0425)/.0045)**4))*r(.07,.085,p);m=Math.max(m,_);let y=Math.exp(-((d/.022)**6+((f+.055)/.0105)**4))*r(.07,.085,p);m*=1-y,o[h]=m;let v=-.0015+.0058*m;a[h*3]=d+s.getX(h)*v,a[h*3+1]=f+s.getY(h)*v,a[h*3+2]=p+s.getZ(h)*v}let l=[],c=e.index.array;for(let h=0;h<c.length;h+=3){let d=c[h],f=c[h+1],p=c[h+2];(o[d]>.02||o[f]>.02||o[p]>.02)&&l.push(d,f,p)}let u=new ge;return u.setAttribute("position",new Ze(a,3)),u.setAttribute("uv",e.attributes.uv),u.setIndex(l),u.computeVertexNormals(),u.userData.shared=!0,Tn.set(t,u),u}function Wp(i=1,t=1.1){let e=new de(1,40,18,0,Math.PI*2,0,Math.PI*.5);e.rotateX(-.42);let n=e.attributes.position;for(let s=0;s<n.count;s++){let r=Bp(n.getX(s),n.getY(s),n.getZ(s),t);r[1]>.02&&(r[1]=.02+(r[1]-.02)*i),n.setXYZ(s,r[0],r[1],r[2])}return e.computeVertexNormals(),e}var Zy=(i,t,e)=>new L(i,t,e),wu=new Map,Tu=new Map,Au=new Map;function Jy(i,t){let e=t.map(n=>n.toFixed(2)).join();return wu.has(e)||wu.set(e,i.skin(t)),wu.get(e)}function Ve(i,t){let e=t.join();return Tu.has(e)||Tu.set(e,i.fabric(t)),Tu.get(e)}var Ru=new Map,Cu=null;function Ky(i,t){if(!Ru.has(t)){Cu=Cu||_p();let e=new It(t);Ru.set(t,new un({color:e,map:Cu,alphaTest:.42,alphaToCoverage:!0,side:pe,roughness:.62,sheen:.7,sheenRoughness:.32,sheenColor:e.clone().lerp(new It(16777215),.4)}))}return Ru.get(t)}function Qy(i,t){return Au.has(t)||Au.set(t,i.hair(t)),Au.get(t)}function Hs(i,t,e,n,s=0,r=0,o=0,a=20,l=14){let c=new G(new de(1,a,l),n);return c.scale.set(i,t,e),c.position.set(s,r,o),c}var jy=[[.98,.84,.74],[.93,.76,.64],[.82,.62,.48],[.62,.43,.31],[.44,.29,.2],[.97,.8,.68]],t_=[2759956,4862242,7162412,11569232,1381653,9276813,14276044,8010268],e_=[4863268,3103354,4156218,5981746];function cs(i,t){let e=De(i*131+7),n=o=>o[e()*o.length|0],s=e()<.5?"f":"m",r={seed:i,sex:s,height:s==="f"?1.58+e()*.16:1.68+e()*.2,build:e(),skin:n(jy),hairCol:n(t_),eye:n(e_),hair:n(s==="f"?["bun","long","bob","ponytail"]:["short","short","bald","crop","curly"]),role:t,outfit:t,beard:s==="m"&&e()<.25,glasses:e()<.1,quirk:n(["none","none","none","glasses","ears","brows","moustache","cap","nose"]),age:e()};return r.age>.8&&(r.hairCol=n([9276813,14276044,12433581])),t==="scrubs"&&(r.scrub=n([[46,128,140],[60,96,160],[110,80,150],[40,120,90]]),e()<.4&&(r.hat=!0)),t==="visitor"&&(r.top=n([[200,60,50],[240,200,80],[60,90,140],[230,230,225],[90,140,90],[180,120,160]]),r.bottom=n([[40,50,70],[70,60,50],[30,30,32],[120,110,90]])),t==="guest"&&(s==="f"&&(r.dress=n([[180,60,90],[60,90,170],[220,180,90],[70,140,120],[150,100,180]])),r.suit=n([[40,44,56],[70,70,75],[30,30,32],[90,70,50]])),r}var Ei=class{constructor(t,e){this.look=e;let n=e,s=n.height/1.75;this.s=s;let r=Jy(t,n.skin);this.skinM=r;let o=new Rt;this.root=o;let a=.93*s,l=.45*s,c=.42*s,u=.93+Math.pow(n.build,1.6)*.34;{let D=J=>(Math.sin((n.seed+1)*12.9898+J*78.233)*43758.5453%1+1)%1;this.stance={w:D(1)<.5?-1:1,wAmp:.6+D(2)*.4,slouch:D(3)*.07,arm:.06+D(4)*.08,elb:.12+D(5)*.22,tilt:(D(6)-.5)*.12,cross:D(7)<.12,pocket:D(8),look:D(9)*6.28,shift:.09+D(10)*.08}}let h,d,f=!1,p=t.rubber,x=!1,g=null,m=!1,_=[30,30,32];switch(n.outfit){case"scrubs":h=d=Ve(t,n.scrub),p=t.white;break;case"doctor":h=Ve(t,[170,200,230]),d=Ve(t,[50,55,65]),x=!0,f=!0;break;case"porter":h=Ve(t,[32,52,92]),d=Ve(t,[32,36,44]);break;case"gown":h=t.gown,d=t.gown,m=!0,g=t.gown;break;case"groom":h=Ve(t,[28,30,38]),d=Ve(t,[28,30,38]),f=!0;break;case"bride":h=Ve(t,[250,250,246]),d=Ve(t,[250,250,246]),g=Ve(t,[250,250,246]),m=!0;break;case"guest":n.dress?(h=Ve(t,n.dress),g=h,d=h,m=!0):(h=Ve(t,n.suit),d=h,f=!0);break;default:h=Ve(t,n.top||[90,120,160]),d=Ve(t,n.bottom||[40,50,70]),f=n.seed%3===0}this.topM=h;let y={};this.J=y;let v=(D,J,X,et,ct)=>{let R=new dr;return R.name=D,R.position.set(X,et,ct),J.add(R),y[D]=R,R};v("hips",o,0,a,0),v("spine",y.hips,0,.1*s,0),v("chest",y.spine,0,.2*s,0),v("neck",y.chest,0,.2*s,0),v("head",y.neck,0,.08*s,0);for(let[D,J]of[["L",1],["R",-1]])v("sh"+D,y.chest,J*.185*s*Math.sqrt(u)*(.96+this.stance.slouch*.9),.15*s,0),v("el"+D,y["sh"+D],0,-.29*s,0),v("wr"+D,y["el"+D],0,-.26*s,0),v("hip"+D,y.hips,J*.095*s*u,-.03*s,0),v("kn"+D,y["hip"+D],0,-l,0),v("an"+D,y["kn"+D],0,-c,0);let S={},b=D=>(S[D]||(S[D]=new Rt),S[D]),T=D=>D.map(J=>J.map((X,et)=>X*s)),P=n.sex==="f",M=u,E=P?[[.475,.064,.058],[.46,.08,.066,-.004],[.44,.112,.072,-.007],[.42,.142,.077,-.007],[.395,.168,.086],[.34,.163,.114,.012],[.27,.148,.112,.015],[.18,.138,.1,.01],[.08,.124*M,.09*M,.006],[0,.128*M,.092*M],[-.08,.145,.1],[-.14,.155,.104]]:[[.475,.076,.07],[.46,.098,.078,-.005],[.44,.132,.08,-.008],[.42,.166,.083,-.008],[.395,.196,.09,-.004],[.34,.19,.108],[.27,.172*Math.sqrt(M),.118*M,.01+(M-1)*.1],[.18,.16*M,.114*M,.012+(M-1)*.2],[.08,.148*M,.105*M,.008+(M-1)*.25],[0,.143*M,.1*M,.005+(M-1)*.2],[-.08,.15*M,.104*M,(M-1)*.1],[-.14,.152*Math.sqrt(M),.105*Math.sqrt(M)]],C=x?Ve(t,[168,200,230]):n.outfit==="groom"||n.outfit==="guest"&&!n.dress?Ve(t,[246,246,242]):h;b("spine").add(new G(fe(T(E),{seg:32,pow:2.08,fold:Zn(n.seed+1,.026,9)}),C));let N=[[.08,.148*M,.103*M],[0,(P?.172:.16)*M,.108*M],[-.06,(P?.178:.165)*M,.108*M],[-.11,(P?.16:.15)*M,.1*M],[-.16,.1,.074]];if(b("hips").add(new G(fe(T(N),{seg:24,pow:2.2}),m&&g?g:d)),x){let D=P?1.07:1;b("hips").add(new G(fe(T([[.055,.158*D*M,.109*M],[.045,.164*D*M,.113*M],[0,.171*D*M,.117*M],[-.035,.17*D*M,.116*M],[-.05,.162*D*M,.11*M]]),{seg:28,pow:2.1}),t.leather))}{let D=P?.87:1;b("neck").add(new G(fe(T([[-.1,.1*D,.074*D,-.012],[-.03,.082*D,.068*D,-.01],[.03,.068*D,.062*D,-.008],[.08,.059*D,.053*D,-.013],[.13,.054*D,.05*D,-.017]]),{seg:24,pow:2.1}),r))}this.buildHead(t,b("head"),n,r,s);let B=!f;for(let D of["L","R"]){let J=D==="L"?1:-1,X=P?1:1.14,et=[[.03,.05*M,.052*M],[-.02,.056*M,.054*M],[-.08,.048*M,.05*M,.004],[-.18,.043*M,.043*M],[-.27,.038,.037],[-.3,.036,.035]].map(ut=>[ut[0],ut[1]*X,ut[2]*X,ut[3]||0]),ct=[[.02,.036,.035],[-.05,.041,.038,.003],[-.13,.035,.03],[-.22,.027,.02],[-.26,.026,.019]].map(ut=>[ut[0],ut[1]*X,ut[2]*X,ut[3]||0]);b("sh"+D).add(new G(fe(T(et),{seg:16}),f?h:r)),b("sh"+D).add(Hs(.046*s*M,.056*s,.05*s*M,f||n.outfit!=="gown"&&!n.dress||n.outfit==="gown"?h:r,-J*.024*s,-.024*s,0,22,16)),B&&!(n.dress&&n.outfit!=="gown")&&b("sh"+D).add(new G(fe(T([[.062,.032*M*X,.036*M*X],[.05,.05*M*X,.054*M*X],[.025,.06*M*X,.062*M*X],[-.06,.059*M*X,.058*M*X],[-.14,.054*M*X,.052*M*X]]),{seg:16,fold:Zn(n.seed+D.length,.05,6)}),h)),b("el"+D).add(Hs(.037*s,.037*s,.036*s,f?h:r)),f?(b("el"+D).add(new G(fe(T(ct.map(ut=>[ut[0],ut[1]+.008,ut[2]+.008,ut[3]||0]).slice(0,4)),{seg:16}),h)),b("el"+D).add(new G(fe(T([[-.2,.025,.019],[-.26,.026,.019]]),{seg:14}),r)),(x||n.outfit==="groom"||n.suit)&&b("el"+D).add(new G(fe(T([[-.19,.033,.028],[-.215,.033,.028]]),{seg:14}),x?Ve(t,[168,200,230]):Ve(t,[246,246,242])))):b("el"+D).add(new G(fe(T(ct),{seg:16}),r));let R=zp(r,s,J,.3);R.rotation.y=J*Math.PI/2,R.position.y=-.004*s,b("wr"+D).add(R);let Z=[[.05,.085*M,.082*M],[-.04,.088*M,.084*M],[-.2,.074*M,.072*M,.004],[-l/s+.04,.058,.055],[-l/s,.054,.052]],st=[[.02,.054,.052],[-.07,.056,.058,-.012],[-.2,.046,.044,-.004],[-c/s+.05,.034,.032],[-c/s,.032,.03]],j=!m,Q=(ut,Dt)=>[ut[0],ut[1]+Dt,ut[2]+Dt,ut[3]||0];b("hip"+D).add(new G(fe(T(j?Z.map(ut=>Q(ut,.012)):Z),{seg:18,fold:j?Zn(n.seed*3,.03,5):null}),j?d:r)),b("kn"+D).add(Hs(.058*s,.058*s,.056*s,j?d:r));let dt=j?[[.02,.07,.068],[-.1,.068,.066],[-c/s+.02,.062,.06],[-c/s-.03,.062,.062]]:st;b("kn"+D).add(new G(fe(T(dt),{seg:18,fold:j?Zn(n.seed*5+1,.035,4):null}),j?d:r)),b("an"+D).add(Hs(.034*s,.034*s,.034*s,r));let pt=n.outfit==="scrubs"||n.outfit==="bride"?t.white:n.outfit==="gown"?Ve(t,[200,200,205]):t.leather;b("an"+D).add(Hp(pt,t.rubber,s))}if(n.outfit==="gown"){let D=[[.44,.1,.07,-.004],[.4,.205,.1],[.3,.2,.125,.01],[.12,.19*M,.13*M,(M-1)*.2],[-.05,.19*M,.135*M],[-.25,.215,.155],[-.42,.235,.17],[-.55,.245,.178]];b("spine").add(new G(fe(T(D),{seg:48,pow:2.1,fold:Zn(n.seed,.085,8)}),h)),b("spine").add(new G(new gn(.012*s,.002*s,4,10),t.white).translateY(.43*s).translateZ(-.075*s))}else if(g){let D=n.outfit==="bride"?1:.5,J=[[-.02,.14,.1],[-.12,.19,.14],[-.12-D*.5,.24+D*.08,.2+D*.06],[-.12-D,.28+D*.2,.24+D*.18]];b("spine").add(new G(fe(T(J),{seg:48,fold:Zn(n.seed+9,.09,10)}),g))}if(n.outfit==="scrubs"){let D=[[.06,.17,.118],[-.08,.175,.122],[-.22,.185,.128],[-.27,.188,.13]];b("spine").add(new G(fe(T(D),{seg:28,fold:Zn(n.seed+2,.03,7)}),h));let J=new G(new es(.04*s,3),r);J.position.set(0,.41*s,.083*s),J.rotation.set(-.35,0,-Math.PI/2),J.scale.set(1,.7,1),b("spine").add(J);let X=new G(new Te(.07*s,.07*s),Ve(t,n.scrub.map(et=>et*.85)));X.position.set(.075*s,.27*s,.123*s),b("spine").add(X)}if(x||n.outfit==="groom"||n.outfit==="guest"&&!n.dress){let D=x?t.white:h,J=x?.66:.3,X=[[.455,.1,.085],[.425,.165,.088],[.39,.21,.1],[.3,.2,.125,.008],[.15,.185*M,.125*M,(M-1)*.2],[0,.19*M,.128*M,(M-1)*.15],[-.15,.208*M,.14*M],[-J,.2+J*.06,.14+J*.04]],et=x?.42:.3;if(b("spine").add(new G(fe(T(X),{seg:32,arc:[et,Math.PI*2-et],fold:x?Zn(n.seed+4,.03,6):null}),D)),x){let ct=new G(new gn(.075*s,.005*s,6,24,Math.PI*1.2),t.rubber);ct.position.set(0,.4*s,.06*s),ct.rotation.set(Math.PI/2-.5,0,Math.PI*.9),b("spine").add(ct);let R=new G(new Te(.06*s,.035*s),t.bluePlastic);R.position.set(-.11*s,.3*s,.13*s),R.rotation.y=-.3,b("spine").add(R)}else{let ct=new G(fe(T([[.42,.012,.006],[.38,.016,.006],[.12,.024,.006],[.09,.002,.004]]),{seg:8,pow:1.4}),Ve(t,n.outfit==="groom"?[176,34,44]:[80,100,150]));ct.position.z=.112*s,b("spine").add(ct);for(let R of[-1,1]){let Z=new G(new Te(.05*s,.2*s),D);Z.position.set(R*.055*s,.32*s,.118*s),Z.rotation.set(-.25,R*.3,R*.35),b("spine").add(Z)}n.outfit==="groom"&&b("spine").add(Hs(.016*s,.016*s,.008*s,t.flowerW,.11*s,.33*s,.12*s))}}if(n.outfit==="porter"||n.outfit==="visitor"||!n.outfit){let D=[[.06,.165*M,.115*M],[-.1,.17*M,.12*M],[-.2,.172,.122]];if(b("spine").add(new G(fe(T(D),{seg:26,fold:Zn(n.seed+7,.02,6)}),h)),n.outfit==="porter"){let J=new G(fe(T([[.47,.064,.06],[.43,.085,.07,-.005]]),{seg:20}),h);b("spine").add(J)}}let Y=["spine","hips","neck","shL","shR","elL","elR","hipL","hipR","knL","knR"],O=(D,J,X)=>{let et=Math.min(1,Math.max(0,(X-D)/(J-D)));return et*et*(3-2*et)},$=Object.values(y),lt=new Map(Object.keys(y).map((D,J)=>[D,J])),q=l/s,gt=.29,xt=.26,Et=D=>O(0,.12,D),Bt=D=>O(.23,.37,D),Zt=D=>O(.03,-.12,D),H=(D,J,X)=>{let et=D.slice(-1),ct=[];if(D==="spine"||D==="hips"){let R=D==="spine"?X+.1:X,Z=Et(R),st=Bt(R),j=D==="hips"?Zt(R)*O(0,.055,Math.abs(J))*.85:0;ct.push(["hips",(1-Z)*(1-j)],[J>0?"hipL":"hipR",(1-Z)*j],["spine",Z*(1-st)],["chest",Z*st])}else if(D==="neck"){let R=1-O(-.1,0,X),Z=.5*O(.06,.14,X);ct.push(["chest",R],["head",Z],["neck",1-R-Z])}else if(D.startsWith("sh")){let R=.6*O(-.06,.06,X),Z=O(-gt+.05,-gt-.05,X);ct.push(["chest",R*(1-Z)],["el"+et,Z],["sh"+et,(1-R)*(1-Z)])}else if(D.startsWith("el")){let R=O(-.05,.05,X),Z=.7*O(-xt+.05,-xt-.03,X);ct.push(["sh"+et,R],["wr"+et,Z*(1-R)],["el"+et,(1-R)*(1-Z)])}else if(D.startsWith("hip")){let R=X-.03,Z=1-Zt(R),st=O(-q+.05,-q-.05,X);ct.push(["hips",Z*(1-st)],["kn"+et,st],["hip"+et,(1-Z)*(1-st)])}else if(D.startsWith("kn")){let R=1-O(.05,-.05,X);ct.push(["hip"+et,R],["kn"+et,1-R])}return ct.filter(R=>R[1]>.001).sort((R,Z)=>Z[1]-R[1]).slice(0,4)};o.updateMatrixWorld(!0);let tt=new Map;for(let D of Y){let J=S[D];if(!J)continue;J.updateMatrixWorld(!0);let X=[];J.traverse(et=>{et.isMesh&&!et.userData.keep&&X.push(et)});for(let et of X){let ct=et.geometry.index?et.geometry.toNonIndexed():et.geometry.clone();ct.attributes.uv||ct.setAttribute("uv",new Ut(new Float32Array(ct.attributes.position.count*2),2));for(let Q of Object.keys(ct.attributes))["position","normal","uv"].includes(Q)||ct.deleteAttribute(Q);ct.applyMatrix4(et.matrixWorld);let R=ct.attributes.position,Z=R.count,st=new Uint16Array(Z*4),j=new Float32Array(Z*4);for(let Q=0;Q<Z;Q++){let dt=H(D,R.getX(Q)/s,R.getY(Q)/s),pt=0;for(let ut of dt)pt+=ut[1];dt.forEach((ut,Dt)=>{st[Q*4+Dt]=lt.get(ut[0]),j[Q*4+Dt]=ut[1]/pt})}ct.setAttribute("skinIndex",new Ss(st,4)),ct.setAttribute("skinWeight",new Ut(j,4)),ct.applyMatrix4(y[D].matrixWorld),tt.has(et.material)||tt.set(et.material,[]),tt.get(et.material).push(ct),et.removeFromParent()}}let U=new fo($);this.skinMeshes=[];for(let[D,J]of tt){let X=oi(J,!1);X.computeBoundingSphere();let et=new ho(X,D);et.castShadow=!0,et.receiveShadow=!1,o.add(et),et.bind(U,new Kt),et.boundingSphere=X.boundingSphere.clone(),et.boundingSphere.radius*=1.6,this.skinMeshes.push(et)}for(let D in S){if(!S[D].children.length)continue;let J=ze(S[D]);J.traverse(X=>{X.isMesh&&(X.castShadow=!0,X.receiveShadow=!1)}),y[D].add(J)}let k=new G(new Te(1,1),t.blob);k.rotation.x=-Math.PI/2,k.position.y=.01,k.scale.setScalar(.8*s),o.add(k),this.blob=k,this.rest={};for(let D in y)this.rest[D]=y[D].position.clone();this.phase=Math.random()*10,this.state="idle",this.t=0,this.speed=0,this.yaw=0,this.headYaw=0,this.mouth=0,this.say=null,this.sayT=0,this.legLen=a,this.rag=null}buildHead(t,e,n,s,r){let o=.11*r,a=Qy(t,n.hairCol),l=n.sex==="f";n.sex==="m"&&!n.beard&&n.age>.3&&n.seed%3===0&&(n.stubble=!0);let c=n.hair==="bun"||n.hair==="ponytail"||n.hair==="beehive"?"short":n.hair,u=new G(ac(n,!1,n.hat?"bald":c),t.skinHead(s));u.scale.setScalar(r),u.position.y=o,u.userData.keep=!0,u.userData.lod=[u.geometry,ac(n,!0)],u.castShadow=!0,e.add(u),this.headMesh=u,e.add(Op(t,n,r,o,s,a));let h=Hs(.02*r,.001*r,.011*r,new jt({color:4857374,roughness:.7}),0,o+vn.mouthY*r,(vn.mouthZ-.011)*r);if(h.userData.keep=!0,e.add(h),this.mouthMesh=h,!(n.hat&&n.hair==="bald")){let d=new G(Su(c),a);d.scale.setScalar(r*(n.hat||n.quirk==="cap"?.95:1)),d.position.y=o,d.userData.keep=!0,d.userData.lod=[d.geometry,Su(c,!0)],d.castShadow=!0,e.add(d);let f=Gp(c);if(f&&!n.hat&&n.quirk!=="cap"){let p=new G(f,Ky(t,n.hairCol));p.scale.setScalar(r),p.position.y=o,p.userData.keep=!0,p.userData.lod=[f,null],e.add(p)}}if(n.hair==="bun"&&!n.hat&&n.quirk!=="cap"&&e.add(Hs(.042*r,.038*r,.042*r,a,0,o+.075*r,-.085*r)),n.hair==="ponytail"){let d=new G(fe([[0,.022,.022],[-.06,.028,.024],[-.16,.018,.016],[-.2,.004,.004]].map(p=>p.map(x=>x*r)),{seg:12}),a),f=n.hat||n.quirk==="cap";d.position.set(0,o+(f?-.03:.03)*r,(f?-.1:-.11)*r),d.rotation.x=.25,e.add(d)}if(n.hair==="beehive"){let d=new G(new Bi([[0,.95],[.07,.9],[.11,.7],[.13,.42],[.125,.25],[.105,.12],[.082,.05],[.055,0]].map(f=>new at(f[0]*r,f[1]*r)),32),a);d.position.set(0,o+.03*r,-.02*r),e.add(d)}if(n.quirk==="moustache"&&n.sex==="m"){let d=[];for(let f=0;f<=10;f++){let p=f/10*2-1,x=Math.abs(p);d.push(new L(p*.03*r,o+(-.0435-x*x*.011)*r,(.1005-x*x*.018)*r))}e.add(new G(new Wn(new En(d),16,.0042*r,6),a))}if(n.beard){let d=new G(Vp(n),a);d.scale.setScalar(r),d.userData.keep=!0,d.position.y=o,e.add(d)}if(n.glasses||n.quirk==="glasses"){let d=n.quirk==="glasses"?1.3:1,f=new jt({color:2761248,roughness:.35,metalness:.2});for(let x of[-1,1]){let g=new G(new gn(.0205*r*d,.0014*r,8,40),f);g.scale.set(1.18,.86,1),g.position.set(x*(vn.eyeX+.002)*r*Math.sqrt(d),o+(vn.eyeY+.001)*r,(.1035+.004*(d-1))*r),g.rotation.y=x*.12,e.add(g);let m=new G(new es(.0205*r*d,24),t.lens);m.scale.set(1.15,.85,1),m.position.copy(g.position),m.rotation.y=g.rotation.y,e.add(m);let _=(vn.eyeX+.002)*Math.sqrt(d)+.0205*d*1.18*.97,y=.1035+.004*(d-1)-.004,v=new L(x*_*r,o+(vn.eyeY+.003)*r,y*r),S=new L(x*Math.max(.079,_+.004)*r,o+(vn.eyeY+.006)*r,-.012*r),b=new G(new Me(.0022*r,.003*r,1),f);b.scale.z=v.distanceTo(S),b.position.copy(v).add(S).multiplyScalar(.5),b.quaternion.setFromUnitVectors(new L(0,0,1),S.clone().sub(v).normalize()),e.add(b);let T=new G(new Me(.006*r,.003*r,.003*r),f);T.position.set(x*(_-.002)*r,v.y,(y+.002)*r),T.rotation.y=x*.12,e.add(T)}let p=new G(new gn(.008*r,.0016*r,4,10,Math.PI),f);p.position.set(0,o+(vn.eyeY+.004)*r,.1005*r),e.add(p)}if(n.hat||n.quirk==="cap"){let d=n.quirk==="cap"?1.6:1,f=Ve(t,n.scrub||[60,120,160]),p=new G(Wp(d,c==="curly"?1.2:1.12),f);p.scale.setScalar(r),p.position.set(0,o,0),e.add(p)}}pose(t){let e=this.J,n=this.s;if(this.t+=t,this.rag)return this.ragStep(t);if(this.getup)return this.getupStep(t);let s=this.state,r=h=>h.rotation.set(0,0,0),o=s==="walk"||s==="dodge"?xe(this.speed/1.4,0,2):0;this.phase+=t*(s==="dodge"?11:6.2)*Math.min(1.4,Math.max(o,1e-4));let a=this.phase,l=Math.sin(a),c=Math.cos(a);for(let h in e)h!=="hips"&&r(e[h]);if(e.hips.position.copy(this.rest.hips),e.hips.rotation.set(0,0,0),s==="sit")e.hips.position.y=.48,e.hipL.rotation.x=e.hipR.rotation.x=-1.5,e.knL.rotation.x=e.knR.rotation.x=1.45,e.anL.rotation.x=e.anR.rotation.x=.05,e.shL.rotation.x=e.shR.rotation.x=-.45,e.elL.rotation.x=e.elR.rotation.x=-.9,e.shL.rotation.z=.12,e.shR.rotation.z=-.12,e.spine.rotation.x=.05;else if(s==="grab")e.spine.rotation.x=.32,e.chest.rotation.x=.1,e.neck.rotation.x=-.25,e.shL.rotation.x=e.shR.rotation.x=-1.15+Math.sin(this.t*9)*.08,e.elL.rotation.x=e.elR.rotation.x=-.35,e.shL.rotation.z=-.15,e.shR.rotation.z=.15,e.hipL.rotation.x=-.5+Math.sin(this.t*14)*.35,e.hipR.rotation.x=-.1-Math.sin(this.t*14)*.35,e.knL.rotation.x=.6,e.knR.rotation.x=.4,e.hips.position.y-=.06*n,this.mouth=.6;else if(s==="recline"){let h=Math.PI/2-(this.reclineA??.62)-.05,d=Math.sin(this.t*1.3+this.phase)*.01;e.hipL.rotation.x=e.hipR.rotation.x=-Math.PI/2+h+.06,e.hipL.rotation.z=.04,e.hipR.rotation.z=-.04,e.knL.rotation.x=e.knR.rotation.x=.1,e.anL.rotation.x=e.anR.rotation.x=-.35,e.hips.rotation.x=-h,e.spine.rotation.x=.04+d,e.chest.rotation.x=.02-d,e.neck.rotation.x=.42,e.head&&(e.head.rotation.x=.22),e.shL.rotation.x=e.shR.rotation.x=.05,e.shL.rotation.z=.2,e.shR.rotation.z=-.2,e.elL.rotation.x=e.elR.rotation.x=-.3,e.wrL.rotation.x=e.wrR.rotation.x=.1}else if(s==="lie")e.hips.position.y=0,e.shL.rotation.z=.15,e.shR.rotation.z=-.15;else if(o>.01){let h=.5*Math.min(1,o)*(s==="dodge"?1.4:1);e.hipL.rotation.x=l*h,e.hipR.rotation.x=-l*h,e.knL.rotation.x=Math.max(0,-Math.sin(a+.9))*h*1.9+.05,e.knR.rotation.x=Math.max(0,Math.sin(a+.9))*h*1.9+.05,e.anL.rotation.x=-l*h*.3,e.anR.rotation.x=l*h*.3,e.shL.rotation.x=-l*h*.8,e.shR.rotation.x=l*h*.8,e.elL.rotation.x=-.25-Math.max(0,l)*h*.6,e.elR.rotation.x=-.25-Math.max(0,-l)*h*.6,e.shL.rotation.z=.07,e.shR.rotation.z=-.07,e.hips.position.y+=Math.abs(c)*.03*n-.015*n,e.hips.rotation.y=l*.08*h,e.chest.rotation.y=-l*.14*h,e.spine.rotation.x=.05+(s==="dodge"?.25:0)}else{let h=this.stance,d=this.t,f=Math.sin(d*1.5+this.phase),p=Math.tanh(Math.sin(d*h.shift+this.phase)*2.5)*h.w*h.wAmp;e.hips.position.x+=p*.022*n,e.hips.rotation.z=-p*.045,e.hips.position.y-=Math.abs(p)*.006*n;let x=m=>Math.max(0,m*p);e.hipL.rotation.z=-e.hips.rotation.z-p*.025,e.hipR.rotation.z=-e.hips.rotation.z-p*.025,e.hipL.rotation.x=-x(-1)*.12,e.hipR.rotation.x=-x(1)*.12,e.knL.rotation.x=x(-1)*.22,e.knR.rotation.x=x(1)*.22,e.anL.rotation.x=-x(-1)*.08,e.anR.rotation.x=-x(1)*.08,e.spine.rotation.z=p*.035,e.chest.rotation.z=p*.025,e.spine.rotation.x=h.slouch+f*.008,e.chest.rotation.x=h.slouch*.6+f*.012,e.neck.rotation.x=-h.slouch*1.2,e.neck.rotation.z=h.tilt*.5;let g=f*.012;e.shL.rotation.z=h.arm+g+p*.02,e.shR.rotation.z=-h.arm-g+p*.02,e.shL.rotation.x=.04,e.shR.rotation.x=.04,e.shL.rotation.y=-.12,e.shR.rotation.y=.12,e.elL.rotation.x=-h.elb,e.elR.rotation.x=-h.elb*.8,e.wrL.rotation.z=-.08,e.wrR.rotation.z=.08,e.wrL.rotation.x=-.1,e.wrR.rotation.x=-.1,h.cross&&s==="idle"&&(e.shL.rotation.x=-.32,e.shR.rotation.x=-.26,e.elL.rotation.x=-1.95,e.elR.rotation.x=-1.75,e.shL.rotation.y=-1.05,e.shR.rotation.y=1,e.shL.rotation.z=.2,e.shR.rotation.z=-.2,e.wrL.rotation.z=e.wrR.rotation.z=0),this.idleLook=Math.sin(d*.21+h.look)*.35+Math.sin(d*.53+h.look*2)*.12,s==="talk"&&(e.elR.rotation.x=-1.2+Math.sin(this.t*3)*.3,e.shR.rotation.x=-.4,this.mouth=Math.abs(Math.sin(this.t*9))*.6)}s==="cheer"&&(e.shL.rotation.z=2.6+Math.sin(this.t*8)*.2,e.shR.rotation.z=-2.6-Math.sin(this.t*8+1)*.2,e.elL.rotation.x=e.elR.rotation.x=-.3,e.hips.position.y+=Math.abs(Math.sin(this.t*7))*.08,this.mouth=.8),s==="gasp"&&(e.shL.rotation.x=e.shR.rotation.x=-1.9,e.elL.rotation.x=e.elR.rotation.x=-1.6,e.shL.rotation.z=-.3,e.shR.rotation.z=.3,this.mouth=1,e.spine.rotation.x=-.15),s==="flail"&&(e.shL.rotation.z=2.2+Math.sin(this.t*15)*.6,e.shR.rotation.z=-2.2+Math.sin(this.t*13)*.6,this.mouth=1);let u=this.headYaw+((s==="idle"||s==="talk")&&Math.abs(this.headYaw)<.05&&this.idleLook||0);this.idleLook=0,e.neck.rotation.y=u*.4,e.head.rotation.y=u*.6,e.head.rotation.x=s==="sit"?.05:e.head.rotation.x,e.head.rotation.z=s==="sit"?0:this.stance?this.stance.tilt:0,this.mouth=wn(this.mouth,0,4,t),this.mouthMesh&&(this.mouthMesh.scale.y=.001*this.s+this.mouth*.012*this.s)}startRagdoll(t,e,n,s=0){let r=this.J;this.root.updateMatrixWorld(!0);let a=["hips","chest","head","shL","elL","wrL","shR","elR","wrR","hipL","knL","anL","hipR","knR","anR"].map(d=>{let f=r[d].getWorldPosition(new L);return d==="head"&&(f.y+=.1*this.s),d.startsWith("wr")&&(f.y-=.05*this.s),d.startsWith("an")&&(f.y-=.05*this.s),f}),l=a.map((d,f)=>{let p=d.clone(),x=(d.y-.2)*s;return p.x-=(t+x*0)/60,p.y-=(e+x*.5)/60,p.z-=n/60,p}),u=[[0,1],[1,2],[1,3],[1,6],[3,6],[3,4],[4,5],[6,7],[7,8],[0,9],[0,12],[9,12],[9,10],[10,11],[12,13],[13,14],[3,9],[6,12],[3,12],[6,9],[2,3],[2,6]].map(([d,f])=>[d,f,a[d].distanceTo(a[f])]),h={};for(let d of["hips","chest","head","shL","elL","shR","elR","hipL","knL","hipR","knR"])h[d]=r[d].getWorldQuaternion(new en);if(this.rag={pts:a,prev:l,cons:u,quats:h,t:0,still:0},this.skinMeshes)for(let d of this.skinMeshes)d.frustumCulled=!1;this.state="rag",this.mouth=1}ragStep(t){let e=this.rag;e.t+=t;let n=-9.8*t*t,s=this.world,r=2,o=t/r;for(let a=0;a<r;a++){let l=0;for(let c=0;c<e.pts.length;c++){let u=e.pts[c],h=e.prev[c],d=(u.x-h.x)*.995,f=(u.y-h.y)*.995,p=(u.z-h.z)*.995;h.copy(u),u.x+=d,u.y+=f+n/(r*r),u.z+=p,l+=Math.abs(d)+Math.abs(f)+Math.abs(p);let x=c===2?.11:.06;if(u.y<x&&(u.y=x,h.x=u.x-d*.6,h.z=u.z-p*.6,h.y=u.y+f*.2),s){let g=Math.floor(u.x/1.2),m=Math.floor(u.z/1.2);if(Sn(s(g,m))){let _=u.x/1.2-g,y=u.z/1.2-m,v=[[_,-1,0],[1-_,1,0],[y,0,-1],[1-y,0,1]].filter(S=>!Sn(s(g+S[1],m+S[2]))).sort((S,b)=>S[0]-b[0]);if(v.length){let S=v[0];S[1]?(u.x=(g+(S[1]>0?1:0))*1.2+S[1]*.01,h.x=u.x+(u.x-h.x)*.3):(u.z=(m+(S[2]>0?1:0))*1.2+S[2]*.01,h.z=u.z+(u.z-h.z)*.3)}}}}e.move=l;for(let c=0;c<4;c++)for(let[u,h,d]of e.cons){let f=e.pts[u],p=e.pts[h],x=p.x-f.x,g=p.y-f.y,m=p.z-f.z,_=Math.hypot(x,g,m)||1e-6,y=(_-d)/_*.5;f.x+=x*y,f.y+=g*y,f.z+=m*y,p.x-=x*y,p.y-=g*y,p.z-=m*y}}this.applyRag(),e.still=e.move<.02?e.still+t:0,(e.still>.6&&e.t>1.8||e.t>6)&&this.beginGetup()}applyRag(){let t=this.rag,e=t.pts,n=this.J,s=t.quats,r=(_,y)=>{let v=_.clone().normalize(),S=y.clone().normalize(),b=new L().crossVectors(v,S).normalize(),T=new L().crossVectors(b,v);return new en().setFromRotationMatrix(new Kt().makeBasis(v,T,b))},o=r(e[9].clone().sub(e[12]),e[1].clone().sub(e[0])),a=r(e[3].clone().sub(e[6]),e[2].clone().sub(e[1])),l=(_,y,v)=>{let S=s[_],b=new L(0,-1,0).applyQuaternion(S),T=e[v].clone().sub(e[y]).normalize(),P=new en().setFromUnitVectors(b,T).multiply(S);return s[_]=P,P},c=l("shL",3,4),u=l("elL",4,5),h=l("shR",6,7),d=l("elR",7,8),f=l("hipL",9,10),p=l("knL",10,11),x=l("hipR",12,13),g=l("knR",13,14),m=_=>_.clone().invert();this.root.position.set(0,0,0),this.root.quaternion.identity(),n.hips.position.copy(e[0]),n.hips.quaternion.copy(o),n.spine.quaternion.identity(),n.chest.quaternion.copy(m(o).multiply(a)),n.neck.quaternion.identity(),n.head.quaternion.identity(),n.shL.quaternion.copy(m(a).multiply(c)),n.elL.quaternion.copy(m(c).multiply(u)),n.shR.quaternion.copy(m(a).multiply(h)),n.elR.quaternion.copy(m(h).multiply(d)),n.hipL.quaternion.copy(m(o).multiply(f)),n.knL.quaternion.copy(m(f).multiply(p)),n.hipR.quaternion.copy(m(o).multiply(x)),n.knR.quaternion.copy(m(x).multiply(g)),this.blob.position.set(0,.01-e[0].y+.01,0),this.blob.visible=!1}beginGetup(){let t=this.J,e={};for(let r in t)e[r]=t[r].quaternion.clone();let n=t.hips.position.clone(),s=this.rag.pts[2].clone().sub(this.rag.pts[0]);this.x=n.x,this.z=n.z,this.yaw=Math.atan2(s.x,s.z),this.getup={t:0,from:e,hp:n},this.rag=null,this.state="getup"}getupStep(t){let e=this.getup;e.t+=t;let n=Math.min(1,e.t/1.1),s=n*n*(3-2*n),r=this.J,o=new en;for(let a in r)a!=="hips"&&r[a].quaternion.copy(e.from[a]).slerp(o,s);if(r.hips.quaternion.copy(e.from.hips).slerp(new en().setFromAxisAngle(Zy(0,1,0),this.yaw),s),this.root.position.set(0,0,0),r.hips.position.set(e.hp.x,e.hp.y+(this.legLen-e.hp.y)*s,e.hp.z),n>=1&&(this.getup=null,this.state="idle",this.root.position.set(this.x,0,this.z),this.root.rotation.set(0,this.yaw,0),r.hips.position.copy(this.rest.hips),r.hips.quaternion.identity(),this.blob.visible=!0,this.blob.position.set(0,.01,0),this.recovered=!0,this.skinMeshes))for(let a of this.skinMeshes)a.frustumCulled=!0}};var ee={L:2.2,W:1,deck:.62,headZ:-.62,eye:[0,.62+.72,-.55]};function Pu(i,t={}){let e=new Rt,n=new Rt;n.add(Pt(.86,.12,1.9,i.greyPlastic,0,.24,0)),n.add(Pt(.7,.18,.3,i.darkSteel,0,.36,0)),n.add(Pt(.9,.05,2.04,i.steel,0,ee.deck-.03,0));let s=1.32,r=bi(.88,s,.14,.05,i.mattress);r.rotation.x=-Math.PI/2,r.position.set(0,ee.deck+.07,1.02-s/2),n.add(r);let o=bi(.9,s+.02,.02,.04,i.sheet);o.rotation.x=-Math.PI/2,o.position.set(0,ee.deck+.145,1.02-s/2),n.add(o);let a=new Rt;a.position.set(0,ee.deck+.07,1.02-s),a.rotation.x=t.ward?.35:.62;let l=bi(.88,.7,.14,.05,i.mattress);l.rotation.x=-Math.PI/2,l.position.set(0,0,-.35),a.add(l);let c=bi(.9,.72,.02,.04,i.sheet);c.rotation.x=-Math.PI/2,c.position.set(0,.075,-.35),a.add(c);let u=new G(new de(1,20,12),i.pillow);u.scale.set(.34,.07,.2),u.position.set(0,.14,-.55),a.add(u),n.add(a);let h=bi(.92,.5,.05,.08,i.offWhite);h.position.set(0,ee.deck+.32,-1.07),n.add(h);let d=bi(.92,.42,.05,.08,i.offWhite);d.position.set(0,ee.deck+.26,1.06),n.add(d),n.add(Pt(.8,.06,.06,i.woodLight,0,ee.deck+.5,1.06)),n.add(Pt(.7,.035,.035,i.chrome,0,ee.deck+.62,-1.12));for(let _ of[-.35,.35])n.add(Ee(.017,.017,.12,i.chrome,_,ee.deck+.56,-1.12,8));for(let _ of[-1,1])for(let[y,v]of[[-.95,-.15],[.05,.85]]){let S=(y+v)/2,b=v-y,T=ee.deck+.18,P=ee.deck+.42;n.add(Ee(.016,.016,b,i.chrome,_*.47,P,S,10).rotateX(Math.PI/2)),n.add(Ee(.012,.012,b,i.chrome,_*.47,T,S,8).rotateX(Math.PI/2));for(let M of[y+.05,S,v-.05])n.add(Ee(.012,.012,P-T,i.chrome,_*.47,(T+P)/2,M,6));n.add(Pt(.012,.16,b-.12,i.greyPlastic,_*.47,(T+P)/2,S))}let f=Pt(.24,.32,.01,i.white,.18,ee.deck+.2,1.1);n.add(f),n.add(Pt(.06,.025,.02,i.steel,.18,ee.deck+.35,1.105)),t.ward||(n.add(Ee(.012,.012,1.4,i.chrome,-.45,ee.deck+.6,-1.05,8)),n.add(Pt(.25,.012,.012,i.chrome,-.45,ee.deck+1.3,-1.05)));let p=ze(n);e.add(p);let x=null;if(!t.ward){x=new Rt,x.position.set(-.36,ee.deck+1.3,-1.05);let _=new G(new de(.07,12,10),new jt({color:15267071,transparent:!0,opacity:.55,roughness:.08}));_.scale.set(1,1.6,.45),_.position.y=-.13,x.add(_);let y=Ee(.003,.003,.8,i.white,0,-.6,0,4);x.add(y),e.add(x)}let g=[];for(let[_,y]of[[-.36,-.82],[.36,-.82],[-.36,.82],[.36,.82]]){let v=new Rt;v.position.set(_,.18,y);let S=Pt(.04,.12,.08,i.darkSteel,0,-.03,-.03);v.add(S);let b=new Rt;b.position.set(0,-.1,-.05);let T=Ee(.075,.075,.045,i.rubber,0,0,0,16);T.rotation.z=Math.PI/2,b.add(T);let P=Ee(.03,.03,.05,i.steel,0,0,0,8);P.rotation.z=Math.PI/2,b.add(P),v.add(b),e.add(v),g.push({piv:v,wh:b,yaw:0})}let m=new G(new Te(1.3,2.6),i.blob);if(m.rotation.x=-Math.PI/2,m.position.y=.012,e.add(m),e.userData={casters:g,iv:x,back:a},t.ward){let _=qp(i,{lift:.07});_.position.z=.03,e.add(_)}return e}function qp(i,t){let o=new Te(1.14,1.55,34,44);o.rotateX(-Math.PI/2);let a=o.attributes.position,l=ee.deck+.15+(t.lift||0);for(let h=0;h<a.count;h++){let d=a.getX(h),f=a.getZ(h)+.2,p=.02;for(let m of t.oneLeg?[-.12]:[-.12,.12]){let _=Math.abs(d-m),y=.09+(.97-f)*.04;p=Math.max(p,Math.sqrt(Math.max(0,y*y-_*_))*.9)}let x=.78;if(f>x-.12)for(let m of t.oneLeg?[-.12]:[-.12,.12]){let _=Math.hypot((d-m)*1.4,(f-x)*1);p=Math.max(p,.2*Math.exp(-_*_/.012))}p+=Math.sin(d*23+f*7)*.004+Math.sin(f*31)*.003;let g=Math.abs(d)-.42;g>0&&(p-=g*g*6+g*.4),f>.95&&(p-=(f-.95)*2.5),a.setY(h,l+p),a.setZ(h,f)}o.computeVertexNormals();let c=o.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*1.14/.4,c.getY(h)*1.55/.4);let u=new G(o,i.blanket);return u.castShadow=!0,u.receiveShadow=!0,u}function Xp(i,t,e,n){let s=new Rt,r=fe([[0,.04,.037],[-.06,.043,.039],[-.15,.036,.031],[-.24,.028,.021],[-.28,.027,.02]],{seg:20});r.rotateX(-Math.PI/2);let o=new G(r,n&&n.long?n:t);if(s.add(o),n){let x=fe(n.long?[[.02,.052,.05],[-.24,.036,.032],[-.25,.036,.032]]:[[.02,.07,.066],[-.06,.066,.062],[-.09,.066,.062]],{seg:20});x.rotateX(-Math.PI/2),s.add(new G(x,n))}if(n&&n.long){let x=fe([[-.22,.033,.03],[-.255,.032,.029]],{seg:18});x.rotateX(-Math.PI/2),s.add(new G(x,n.cuff))}let a=new Rt;a.position.z=.27,s.add(a);let l=fe([[0,.026,.014],[-.035,.038,.016],[-.075,.042,.013],[-.092,.039,.011]],{seg:18,pow:3});l.rotateX(-Math.PI/2);let c=new G(l,t);a.add(c);let u=[],h=[-.027,-.009,.009,.027],d=[.036,.042,.04,.032];for(let x=0;x<4;x++){let g=new Rt;g.position.set(h[x]*e*1.1,0,.088),a.add(g);let m=new G(new Un(.0085,d[x]*.55,4,8),t);m.rotation.x=Math.PI/2,m.position.z=d[x]*.3,g.add(m);let _=new Rt;_.position.z=d[x]*.6,g.add(_);let y=new G(new Un(.0078,d[x]*.45,4,8),t);y.rotation.x=Math.PI/2,y.position.z=d[x]*.25,_.add(y);let v=new G(new de(.006,8,6),i.lip);v.material=new jt({color:15319732,roughness:.2}),v.scale.set(1,.4,1.2),v.position.set(0,.007,d[x]*.45),_.add(v),u.push({f:g,j2:_})}let f=new Rt;f.position.set(-.04*e,-.005,.03),f.rotation.y=-.7*e,a.add(f);let p=new G(new Un(.01,.04,4,8),t);return p.rotation.x=Math.PI/2,p.position.z=.025,f.add(p),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),{g:s,wrist:a,fingers:u,th:f}}var n_=(()=>{let i;return()=>{if(i)return i;if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d");e.fillStyle="#f4f0e6",e.fillRect(0,0,512,256);let n=De(9),s=["#1d4fa0","#c2271f","#222","#1d8a4a","#8a2fb0"],r=["Get well Sven!","Ski you soon","Pylon 1 : Sven 0","xox Mum","Lars was here","OUCH"];for(let o=0;o<6;o++)e.save(),e.translate(20+o%3*160+n()*20,50+Math.floor(o/3)*110+n()*30),e.rotate((n()-.5)*.8),e.fillStyle=s[o%s.length],e.font=`${18+n()*14|0}px "Comic Sans MS", "Marker Felt", cursive`,e.fillText(r[o%r.length],0,0),e.restore();return e.strokeStyle="#c2271f",e.lineWidth=4,e.beginPath(),e.moveTo(300,60),e.bezierCurveTo(280,30,240,60,300,100),e.bezierCurveTo(360,60,320,30,300,60),e.stroke(),i=new Nn(t),i.colorSpace=ve,i.wrapS=i.wrapT=Mn,i}})();function Yp(i,t,e=1){let n=new Rt,s=new G(Ho(.05*e,.052*e,.045*e,{seg:24,rings:14}),t);s.position.set(.012*e,-.012*e,.006*e),n.add(s);for(let h=0;h<4;h++){let d=(.062-Math.abs(h-1.2)*.006)*e,f=new Un(.0125*e,d,6,12);f.rotateZ(Math.PI/2);let p=new G(f,t);p.position.set(.016*e,(.026-h*.022)*e,-.036*e),p.rotation.y=-.12,n.add(p)}let r=new un({color:t.color.clone().lerp(new It(13789274),.45),roughness:.32,clearcoat:.4,clearcoatRoughness:.25,emissive:9050644,emissiveIntensity:.15,normalMap:t.normalMap,normalScale:new at(.2,.2),sheen:.4,sheenColor:new It(.9,.3,.3)}),o=fe([[0,.03,.03],[.05,.058,.055],[.12,.074,.07],[.19,.072,.068],[.24,.058,.055],[.275,.034,.032],[.29,.001,.001]].map(h=>h.map(d=>d*e)),{seg:28}),a=new G(o,r);a.position.set(.005*e,.03*e,.01*e),n.add(a);let l=new G(new de(1,20,12,0,Math.PI*2,0,Math.PI*.4),new un({color:15250598,roughness:.2,clearcoat:1,clearcoatRoughness:.1}));l.scale.set(.04*e,.016*e,.05*e),l.rotation.x=-Math.PI/2,l.position.set(0,.226*e,-.05*e),a.add(l);let c=new Rt;n.add(c);{let h=fe([[.11,.066,.063],[.1,.071,.068],[0,.066,.063],[-.02,.06,.057],[-.03,.055,.052]].map(f=>f.map(p=>p*e)),{seg:28,tile:.08,fold:(f,p)=>.04*Math.sin(p*18+f*1)}),d=new G(h,i.bandage);d.position.set(.005*e,.03*e,.01*e),c.add(d)}let u=new G(new Me(.03*e,.06*e,.004*e),new jt({color:15326404,roughness:.7}));return u.position.set(0,.1*e,-.08*e),c.add(u),n.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),{g:n,thumb:a,wrap:c}}var Ar=class{constructor(t,e){this.g=new Rt,this.feature=e.feature;let n=t.skin(e.skin);this.skin=n;let s=e.feature,r=s==="cast";this.blanket=qp(t,{oneLeg:r}),this.g.add(this.blanket);let o=t.gown;s==="nose"&&(o=t.fabric([50,54,68]).clone(),o.long=!0,o.cuff=t.fabric([246,246,242]));let a=Ho(.24,.3,.12,{seg:36,rings:20,fold:(c,u)=>.02*Math.sin(c*7+u*4)});a.rotateX(Math.PI/2-.5);let l=new G(a,s==="nose"?o:t.gown);if(l.position.set(0,ee.deck+.36,-.22),this.g.add(l),this.hands=[Xp(t,n,1,o),Xp(t,n,-1,o)],this.hands.forEach(c=>this.g.add(c.g)),this.grip=[0,0],this.raise=[0,0],this.t=0,this.feat=new Rt,this.g.add(this.feat),this.wob={a:0,v:0,b:0,vb:0},s==="cast"){let c=n_(),u=c?new jt({map:c,roughness:.85}):t.cast,h=new Rt;h.position.set(.25,ee.deck+.25,-.25),this.feat.add(h),this.castLeg=h;let d=new sn(.155,.135,1.05,28,6);d.rotateX(Math.PI/2),d.translate(0,0,.55);let f=new G(d,u);f.castShadow=!0,h.add(f);let p=new G(new de(1,20,14),u);p.scale.set(.14,.18,.17),p.position.set(0,.04,1.08),h.add(p);for(let g=0;g<5;g++){let m=new G(new de(.022-g*.0025,10,8),n);m.position.set(-.07+g*.035,.12-Math.abs(g-1)*.012,1.22),m.scale.z=1.3,h.add(m)}let x=new G(new de(1,16,10),t.pillow);x.scale.set(.28,.09,.25),x.position.set(.25,ee.deck+.17,.55),this.g.add(x),h.rotation.x=-.05}else if(s==="belly"){let c=new G(Ho(1,1,1,{seg:40,rings:24,tile:.5263157894736842}),t.gown);c.scale.set(.38,.4,.19),c.rotation.x=Math.PI/2,c.castShadow=!0,this.belly=c,c.position.set(0,ee.deck+.24,.04),this.feat.add(c);let u=new G(new de(.02,8,6),t.gown);u.position.set(0,ee.deck+.425,.2),this.feat.add(u),this.navel=u}else if(s==="hair"){let c=new un({color:6178358,roughness:.5,sheen:.9,sheenRoughness:.3,sheenColor:new It(13214334),side:pe});this.curls=[];let u=new Rt;u.position.set(0,ee.deck+.86,-.55),u.rotation.x=Math.PI/2,u.scale.set(1.15,1,.8),this.feat.add(u),this.fringe=u;let h=new jt({color:3812386,roughness:.9});u.add(new G(new gn(.2,.062,12,32,Math.PI),h));{let d=De(77),f=[];for(let x=0;x<130;x++){let g=d()*6.283,m=.05+d()*.022,_=(d()-.5)*3,y=[];for(let S=0;S<=24;S++){let b=S/24,T=b*Math.PI,P=g+b*_,M=.2+Math.cos(P)*m;y.push(new L(Math.cos(T)*M,Math.sin(T)*M,Math.sin(P)*m))}let v=new Wn(new En(y),40,.004+d()*.004,5);f.push(v)}let p=new G(oi(f),c);p.castShadow=!0,u.add(p)}for(let[d,f]of[[-.2,.1],[.21,.12]]){let p=new Rt;p.position.set(d*1.15,ee.deck+.86,-.36),this.feat.add(p);let x=[];for(let m=0;m<12;m++){let _=[],y=m*.52+m%3*.2,v=.013+m%4*.0025;for(let S=0;S<=40;S++){let b=S/40,T=1-b*.4;_.push(new L(Math.cos(b*16+y)*v*T+Math.sin(y)*.003,-b*f,Math.sin(b*16+y)*v*T))}x.push(new Wn(new En(_),90,.0022,4))}let g=new G(oi(x),c);p.add(g),this.curls.push({piv:p,a:0,v:0,b:0,vb:0})}}else if(s==="thumb"){let c=new Rt;c.position.set(-.2,ee.deck+.55,-.15),this.feat.add(c),this.thumb=c;let u=Yp(t,n,1);c.add(u.g),this.thumbBall=u.wrap,this.thumbTip=u.thumb;let h=fe([[.02,.034,.03],[-.02,.036,.031],[-.1,.042,.037],[-.22,.05,.045],[-.34,.054,.049]],{seg:24}),d=new G(h,n);d.position.set(.012,-.04,0),d.rotation.x=.75,c.add(d);let f=fe([[-.24,.07,.066],[-.3,.074,.07],[-.42,.078,.074]],{seg:24,fold:Zn(5,.05,7)}),p=new G(f,t.gown);p.position.copy(d.position),p.rotation.copy(d.rotation),c.add(p)}else if(s==="nose"){let c=new Rt;c.position.set(0,ee.deck+.6,-.44),c.scale.setScalar(.5),this.feat.add(c),this.nose=c;let u=new G(new de(1,24,16),n);u.scale.set(.05,.07,.045),u.rotation.x=Math.PI/2,u.position.set(0,-.01,.03),c.add(u);let h=new G(new de(1,24,16),t.bandage);h.scale.set(.055,.06,.03),h.rotation.x=Math.PI/2,h.position.set(0,.01,.03),c.add(h);let d=new G(new de(1,12,8),t.red);d.scale.set(.06,.025,.02),d.position.set(0,ee.deck+.47,-.3),this.feat.add(d);let f=new G(new de(1,16,12),t.white);f.scale.set(.08,.05,.2),f.position.set(0,ee.deck+.42,-.24),f.rotation.x=.5,this.feat.add(f);let p=new Rt;p.position.set(.15,ee.deck+.45,-.2);for(let x=0;x<7;x++){let g=new G(new de(.018,8,6),t.flowerW),m=x/7*6.28;g.position.set(Math.cos(m)*.022,Math.sin(m)*.022,0),p.add(g)}p.add(new G(new de(.014,8,6),t.yellow)),this.feat.add(p)}this.g.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)})}update(t,e){this.t+=t;let n=this.t,s=xe(e.scared,0,1);for(let o=0;o<2;o++){if(this.feature==="thumb"&&o===1)continue;this.grip[o]=wn(this.grip[o],s,s>this.grip[o]?12:2.5,t);let a=this.hands[o],l=o===0?1:-1,c=this.grip[o],u=new L(l*.28,ee.deck+.36,-.32),h=new L(l*.22,ee.deck+.26,.12),d=new L(l*.47,ee.deck+.42,-.02),f=c*(Math.sin(n*37+o)*.01+e.bump*.04),p=h.clone().lerp(d,c);p.y+=f,a.g.position.copy(u),a.g.lookAt(p.clone().applyMatrix4(this.g.matrixWorld));for(let x of a.fingers)x.f.rotation.x=.25+c*1.1,x.j2.rotation.x=.2+c*1.3;a.th.rotation.x=.2+c*.8}let r=this.wob;if(r.v+=(-r.a*120-r.v*7)*t+e.bump*9+e.lat*.6*t*60*.02,r.a+=r.v*t,r.vb+=(-r.b*90-r.vb*6)*t+e.lat*t*3,r.b+=r.vb*t,this.castLeg&&(this.castLeg.rotation.x=-.12+r.a*.15,this.castLeg.rotation.z=r.b*.2),this.belly){let o=r.a*.6;this.belly.scale.set(.38*(1-o*.3),.4*(1-o*.3),.19*(1+o)),this.belly.position.x=r.b*.08,this.navel.position.set(r.b*.08,ee.deck+.425+o*.19,.2+Math.sin(n*2)*.003)}if(this.curls)for(let o of this.curls)o.v+=(-o.a*30-o.v*2)*t+e.lat*t*4+e.bump*5,o.a+=o.v*t,o.vb+=(-o.b*30-o.vb*2)*t-e.speedDelta*.5,o.b+=o.vb*t,o.piv.rotation.z=o.a,o.piv.rotation.x=o.b+Math.sin(n*1.3)*.05;if(this.thumb){let o=Math.pow(Math.max(0,Math.sin(n*7.5)),8);this.thumbBall.scale.setScalar(1+o*.03),this.thumbTip.scale.set(1+o*.09,1+o*.05,1+o*.09),this.thumbTip.material.emissiveIntensity=.15+o*.6,this.thumb.rotation.z=r.b*.6+Math.sin(n*1.1)*.05,this.thumb.rotation.x=r.a*.4-e.scared*.3}this.nose&&(this.nose.rotation.z=r.b*.3,this.nose.position.y=ee.deck+.6+r.a*.01)}};function lc(i,t,e){let n=t.J,s=t.s;if(e==="cast"){let r=new G(new sn(.17,.15,.85,20),i.cast);r.position.y=-.3,n.knR.add(r);let o=new G(new sn(.2,.17,.5,20),i.cast);o.position.y=-.2,n.hipR.add(o)}if(e==="belly"){let r=new G(Ho(1,1,1,{seg:36,rings:20,tile:.5555555555555556}),i.gown);r.scale.set(.25,.27,.24),r.position.set(0,.02,.1),n.spine.add(r)}if(e==="hair"){let r=new G(new Bi([[0,0],[.068,0],[.093,.03],[.122,.08],[.158,.18],[.178,.38],[.163,.62],[.113,.8],[.05,.88],[0,.9]].map(o=>new at(o[0],o[1])),24),i.hair(7232074));r.position.set(0,.11*s+.028,-.03),n.head.add(r)}if(e==="thumb"){let r=Yp(i,t.skinM,s);r.g.position.set(0,-.06*s,0),r.g.rotation.x=Math.PI,r.g.scale.setScalar(.8),n.wrL.add(r.g)}if(e==="nose"){let r=new G(new de(1,16,12),i.bandage);r.scale.set(.024*s,.03*s,.03*s),r.position.set(0,.11*s-.016*s,.098*s),n.head.add(r)}t.root.traverse(r=>{r.isMesh&&(r.castShadow=!0)})}var $p=[-.72,0,.72],Go=.5,cc=class{constructor(t,e,n){this.x=t,this.z=e,this.h=n,this.vx=0,this.vz=0,this.w=0,this.m=1,this.I=.45,this.contacts=[],this.lastImpact=0}fwd(){return[Math.sin(this.h),-Math.cos(this.h)]}right(){return[Math.cos(this.h),Math.sin(this.h)]}speed(){let[t,e]=this.fwd();return this.vx*t+this.vz*e}circle(t){let[e,n]=this.fwd();return[this.x+e*$p[t],this.z+n*$p[t]]}drive(t,e,n,s,r=1){let[o,a]=this.fwd(),[l,c]=this.right(),u=this.vx*o+this.vz*a,h=this.vx*l+this.vz*c,d=s?9.6:7.2,f=s?7.4:5.6;e>0?u+=e*f*t*xe(1-u/d,0,1)*(u<0?2.2:1):e<0?(u+=e*(u>0?9:3)*t,u=Math.max(u,-2.6)):u*=Math.exp(-.9*t),u*=Math.exp(-.08*t),h*=Math.exp(-6.5*r*t);let p=Math.abs(u),x=n*(1.15+.7*Math.min(1,p/2.5))*(p>5?1-(p-5)*.07:1);this.w+=(x-this.w)*Math.min(1,t*7),h+=-this.w*u*.06*t*6,this.vx=o*u+l*h,this.vz=a*u+c*h,this.h+=this.w*t,this.x+=this.vx*t,this.z+=this.vz*t}impulse(t,e,n,s,r=.25,o=.2){let a=t-this.x,l=e-this.z,c=this.vx-this.w*l,u=this.vz+this.w*a,h=c*n+u*s;if(h>=0)return 0;let d=a*s-l*n,f=1/this.m+d*d/this.I,p=-(1+r)*h/f;this.vx+=p*n/this.m,this.vz+=p*s/this.m,this.w+=p*d/this.I*.6;let x=-s,g=n,m=c*x+u*g,_=xe(-m/(1/this.m+.5),-o*p,o*p);return this.vx+=_*x,this.vz+=_*g,-h}};function Vo(i,t,e,n){let s=[],r=Math.floor(i/1.2),o=Math.floor(t/1.2);for(let a=o-1;a<=o+1;a++)for(let l=r-1;l<=r+1;l++){let c=n(l,a);if(!c)continue;let u=c===2?.14:0,h=l*1.2+u,d=(l+1)*1.2-u,f=a*1.2+u,p=(a+1)*1.2-u,x=xe(i,h,d),g=xe(t,f,p),m=i-x,_=t-g,y=Math.hypot(m,_);if(y===0){let v=[[i-h,-1,0],[d-i,1,0],[t-f,0,-1],[p-t,0,1]].sort((S,b)=>S[0]-b[0])[0];s.push([i,t,v[1],v[2],e+v[0],c]);continue}y<e&&s.push([x,g,m/y,_/y,e-y,c])}return s}function i_(i,t,e,n,s,r,o){let a=e-i,l=n-t,c=a*a+l*l||1e-9,u=xe(((s-i)*a+(r-t)*l)/c,0,1),h=i+a*u,d=t+l*u,f=s-h,p=r-d,x=Math.hypot(f,p);return x<o?{px:h,pz:d,nx:x?f/x:0,nz:x?p/x:1,pen:o-x,t:u}:null}function s_(i,t,e=t.angle){let n,s;return i.axisZ?(n=(t.side?-1:1)*Math.cos(e),s=Math.sin(e)):(n=Math.sin(e),s=(t.side?-1:1)*Math.cos(e)),[t.hx+n*t.len,t.hz+s*t.len]}function r_(i,t){let e=i.axisZ?t.side?1:-1:t.side?-1:1;t.hinge.rotation.y=e*t.angle}function Zp(i,t,e,n){let s=0,r=!0,o=0;for(let c of i.leaves)Math.abs(c.angle)>.25&&(r=!1);let a=i.axisZ?n[1]:n[0];for(let c of i.leaves){let u=c.angle;for(let[h,d,f]of e){let p=0;for(;p++<40;){let[x,g]=s_(i,c);if(!i_(c.hx,c.hz,x,g,h,d,f+.03))break;let _=i.axisZ?d-i.line:h-i.line,y=Math.abs(a)>.3?Math.sign(a):-Math.sign(_||1);if(Math.abs(c.angle)>.4&&(y=Math.sign(c.angle)),c.angle+=y*.06,Math.abs(c.angle)>1.75){c.angle=Math.sign(c.angle)*1.75;break}}}if(c.angle!==u){s++;let h=(c.angle-u)/Math.max(t,.001);c.w=Math.abs(h)>Math.abs(c.w)||Math.sign(h)!==Math.sign(c.w)?h:c.w,o=Math.max(o,Math.abs(h))}}for(let c of i.leaves)i.hold>0?c.w+=(Math.sign(c.angle||1)*1.55-c.angle)*30*t-c.w*6*t:c.w+=(-c.angle*22-c.w*2.4)*t,c.angle+=c.w*t,c.angle=xe(c.angle,-1.8,1.8),Math.abs(c.angle)>=1.8&&(c.w*=-.4),r_(i,c);i.hold>0&&(i.hold-=t);let l=s&&r&&Math.abs(a)>2.6;if(l){let c=Math.sign(i.leaves.find(u=>Math.abs(u.angle)>.01)?.angle||a||1);for(let u of i.leaves){let h=Math.sign(u.angle)||c;u.w=h*Math.max(Math.abs(u.w),9+Math.abs(a)*1.4)}}return{hit:s,burst:l,closedBefore:r}}var hc=class{constructor(t,e,n,s,r={}){this.obj=t,this.x=e,this.z=n,this.y=0,this.r=s,this.vx=0,this.vz=0,this.vy=0,this.yaw=t.rotation.y,this.topple=r.topple??!0,this.light=r.light??1,this.tilt=0,this.tiltV=0,this.ax=1,this.az=0,this.yawV=0,this.asleep=!0,this.lieH=r.lieH??s,this.friction=r.friction??4,this.sat=null,this.hits=0}hit(t,e,n){let s=this.light;this.asleep=!1,this.hits++,this.vx=t*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vz=e*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vy=Math.min(5.5,n*(.35+.45*s))*(this.topple?1:.4);let r=Math.hypot(this.vx,this.vz)||1;this.ax=-this.vz/r,this.az=this.vx/r,this.tiltV=this.topple?n*(1.2+s):0,this.yawV=(Math.random()-.5)*n*2.2}step(t,e){if(this.asleep)return;this.vy-=9.8*t,this.y+=this.vy*t;let n=this.topple?this.lieH*Math.abs(Math.sin(this.tilt)):0,s=this.y<=n;if(s){this.y=n,this.vy<-1.5?this.vy*=-.3:this.vy=0;let o=Math.exp(-this.friction*t);this.vx*=o,this.vz*=o,this.yawV*=Math.exp(-3*t)}this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.yawV*t;for(let o of Vo(this.x,this.z,this.r,e)){this.x+=o[2]*o[4],this.z+=o[3]*o[4];let a=this.vx*o[2]+this.vz*o[3];a<0&&(this.vx-=1.5*a*o[2],this.vz-=1.5*a*o[3])}if(this.topple&&(this.tilt+=this.tiltV*t,s)){let o=Math.abs(this.tilt)>.6?Math.sign(this.tilt)*Math.PI/2:0;Math.abs(this.tilt)>Math.PI/2&&(this.tilt=Math.sign(this.tilt)*Math.PI/2,this.tiltV*=-.25),this.tiltV+=(o-this.tilt)*40*t-this.tiltV*6*t}Math.abs(this.vx)+Math.abs(this.vz)+Math.abs(this.vy)+Math.abs(this.tiltV)+Math.abs(this.yawV)<.02&&s&&(this.asleep=!0),this.apply()}apply(){let t=this.obj;t.position.set(this.x,this.y,this.z),t.rotation.set(0,0,0),t.quaternion.setFromAxisAngle({x:this.ax,y:0,z:this.az,isVector3:!0},this.tilt);let e=t.quaternion.clone().setFromAxisAngle({x:0,y:1,z:0,isVector3:!0},this.yaw);t.quaternion.multiply(e)}};var Se=1.2,An=(i,t)=>[(i+.5)*Se,(t+.5)*Se],o_={B:"bench",V:"vending",Q:"desk",b:"wardBed",X:"xray",E:"scanner",A:"arch",M:"cabinet"},Jp={P:["plant",.3,.7,!0],I:["ivPole",.22,1.2,!0],H:["wheelchair",.38,.9,!1,1.2],T:["trolley",.42,.7,!1,1.6],Y:["wetSign",.2,1.6,!0],C:["waitChair",.28,1.1,!0],k:["cafeTable",.4,.5,!0],K:["cleanCart",.42,.6,!1,1.8],c:["weddingChair",.24,1.4,!0]},uc=["Whoa!","Mind out!","Oi!","Coming through?!","Watch it!","Not again!","Is that a bed?!","Brakes!","My coffee!","Slow down!"],Kp=["Ow!","Gently!","My back!","Was that a wall?","Mama!","Who taught you to drive?"],a_={cast:["Mind the leg!","That cast cost more than my skis!","My toes are cold."],belly:["Seventy-two hot dogs. A record.","I think it moved.","Easy on the corners!"],hair:["Mind my hair, dear!","Forty years of hairspray, this.","Is it still up?"],thumb:["It throbs when you turn.","Do not touch the thumb.","Nail gun. Long story."],nose:["Can we go faster? I am getting married!","Does it look bad? Be honest.","She is going to kill me."]},Qp=["MY HIP!","WHEEEE!","NOT AGAIN!","I just had that done!","My coffee!","AAAAH!","Watch iiit!","My good knee!","Worth it!"],jp=["Come back for your operation!","Nobody leaves St. Scalpel's!","Just one little injection!","Stop that bed!","You're not discharged!","Visiting hours are OVER!","I only want your appendix!","Get back to bed! Oh. You are in bed."],Iu={escape:["the red keycard","the blue keycard","the green keycard","the gold keycard","the master key"],cast:["the plaster room","a quick X-ray","a pair of crutches","the vending machine","Pharmacy for painkillers","a signature on the cast","the scales","the gift shop"],belly:["the weigh-in","the snack machine","a jelly from the canteen","Pharmacy for antacids","the blood lab","another hot dog","the scales again","a bigger gown"],hair:["a blood pressure check","the hairspray she left behind","the vending machine","Pharmacy","her reading glasses","a quick ECG","the gift shop","the hair net cupboard"],thumb:["a thumb X-ray","the ice machine","Pharmacy","a bigger bandage","the plaster room","the snack machine","a sling","the paperwork desk"],nose:["the ring from the locker","a nose bandage change","the flower stand","the best man","Pharmacy for a decongestant","a bow tie","the vending machine","the cake"]},Rr=[["Sven","m","cast",34,[.98,.83,.74]],["Barry","m","belly",51,[.95,.78,.68]],["Rosa","f","hair",78,[.96,.82,.74]],["Hank","m","thumb",45,[.88,.7,.58]],["Kevin","m","nose",29,[.92,.76,.64]],["Doris","f","cast",71,[.97,.84,.76]],["Gary","m","thumb",38,[.78,.58,.44]],["Priya","f","belly",31,[.74,.55,.42]],["Nigel","m","nose",47,[.96,.8,.7]],["Wendy","f","hair",64,[.9,.74,.62]],["Mr Okafor","m","cast",56,[.45,.3,.22]],["Lou","f","thumb",27,[.85,.66,.52]],["Big Stan","m","belly",60,[.62,.44,.32]],["Mrs Chen","f","thumb",52,[.93,.8,.66]],["Clive","m","nose",41,[.84,.64,.5]]];function t0(i,t,e){let n=cs(e,t.feature==="nose"?"groom":"gown"),s=t.sex?t.sex==="f":t.feature==="hair";Object.assign(n,{sex:s?"f":"m",skin:t.skin,quirk:"none",glasses:t.feature==="hair",beard:!1,hair:t.feature==="hair"?"beehive":s?"short":n.hair,outfit:t.feature==="nose"?"groom":"gown",build:t.feature==="belly"?.9:.5,age:t.age>60?.9:.3}),t.feature==="hair"&&(n.hairCol=7232074);let r=new Ei(i,n);return lc(i,r,t.feature),r}var Gs=class{constructor(t,e,n={}){if(this.L=t,this.M=e,this.mode=n.mode||"solo",this.events=[],this.t=0,this.time=0,this.state="intro",this.introT=0,this.timeScale=1,this.slow=0,this.stats={people:0,props:0,doors:0,flips:0,bumps:0},this.chaos={pts:0,chain:0,comboT:0,maxChain:0},this.panic=0,n.escape&&(this.L=t={...t,gags:[],patient:"You",sex:"m",feature:"cast",age:34,dest:"the way out"},this.esc={caught:0,spawnT:5,n:0,grab:[],bedpanT:0,lastSteer:0,warnT:0,alertT:0}),n.shift&&(this.L=t={...t,gags:[]},this.shift={clock:0,saved:0,last:null,job:null}),this.test=n.test||null,this.test?.patient&&!n.shift){let c=this.test.patient;this.L=t={...t,patient:c[0],sex:c[1],feature:c[2],age:c[3],skin:c[4]}}this.root=new Rt,this.floors=t.floors.map((c,u)=>wp(t,u,e)),this.floors.forEach((c,u)=>{c.group.visible=u===t.start.floor,this.root.add(c.group),c.dyn=[],c.people=[],c.staticCells=new Set,c.liftDoor=c.liftDoors[0]||null}),this.fi=t.start.floor,this.lift=t.lift?{...t.lift,car:1-t.start.floor,state:"idle",t:0,open:0,target:null,gagDone:!1,called:!1,ride:0}:null,this.lift&&t.floors.length<2&&(this.lift=null),this.goal=this.findCells(t.goalFloor,"G");let s=this.goal[Math.floor(this.goal.length/2)];if(this.goalCell=s,this.parPath=0,this.lift){let c=this.liftCell(),u=this.floors[this.fi].nav.path(t.start.x,t.start.z,c[0],c[1]),h=this.floors[t.goalFloor].nav.path(c[0],c[1],s[0],s[1]);u&&ic(this.floors[this.fi],e,u.slice(0,-2),"Lifts"),h&&!this.shift&&ic(this.floors[t.goalFloor],e,h,t.dest),this.parPath=(u?u.length:30)+(h?h.length:30)}else{let c=this.floors[0].nav.path(t.start.x,t.start.z,s[0],s[1]);c&&!this.shift&&ic(this.floors[0],e,c,t.dest),this.parPath=c?c.length:40}this.finalCell=s,this.stops=null,this.stopI=0,!this.shift&&!n.noErrands&&!(this.test&&this.test.errands==="off")&&this.planErrands(),this.par=Math.round(this.parPath*Se/4.7+8+(this.lift?12:0)+(this.stops?this.stops.length*2:0)),this.floors.forEach((c,u)=>this.populate(c,u));{let c=this.floors.reduce((h,d)=>h+d.doors.length,0),u=this.floors.reduce((h,d)=>h+d.people.length,0);this.chaosPar=Math.max(1200,Math.round((c*130+u*70+this.par*25)/100)*100)}let[r,o]=An(t.start.x,t.start.z),a=t.start.h*Math.PI/180;this.bed=new cc(r,o,a),this.bedObj=Pu(e),this.root.add(this.bedObj),this.view=new Ar(e,t),this.bedObj.add(this.view.g);let l=cs(77,"porter");Object.assign(l,{sex:"m",height:1.86,build:.8,hair:"short",quirk:"moustache",beard:!1,glasses:!1,hairCol:2759700}),this.porter=new Ei(e,l),this.porter.root.position.set(0,0,-1.52),this.bedObj.add(this.porter.root),this.porter.state="walk",this.pivot=new Rt,this.bedObj.add(this.pivot),this.makePatient(),this.setPatientLying(),this.showFull(!0),this.syncBed(0),this.nav={route:null,routeT:0,called:new Set,gagUsed:new Set,wrongT:0,stuckT:0,lastCall:-9,pending:[],arrow:0,next:null,liftCalled:!1,near:!1,hintI:0},this.pings=[],this.lastLine=-10,this.bubbles=[],this.wedding=this.floors.some(c=>c.weddingSet)?{triggered:!1}:null,this.eject=null,this.ejectCool=6,this.cam="intro",this.particles=[],this.shift?this.shiftSetup():this.stops&&(this.makeBeacon(),this.placeBeacon()),this.esc&&this.escSetup(),this.say("nurse",this.introLine(),"intro")}introLine(){let t=this.L;return this.esc?`Can you hear me? It's Nurse Dot. Dr. Krank wants to operate on you tonight, and you don't need an operation. Grab ${this.stops?this.stops.length+" keycards":"the keycards"} and get out. Go!`:this.shift?`Night shift, Mo. ${t.patient} to ${t.dest} first. Go, go, go!`:this.stops?`Right, ${t.patient}'s rounds: ${this.stops[0].name} first, then ${this.stops.length-1} more, then ${t.dest}. Push, Mo!`:`Right, ${t.patient} to ${t.dest}${this.lift?", upstairs":""}. I'll call the turns. Push, Mo!`}makePatient(){this.patient&&(this.pivot.remove(this.patient.root),Vi(this.patient.root)),this.patient=t0(this.M,this.L,this.L.id*13+5+(this.shift?this.shift.saved*31+7:0)),this.pivot.add(this.patient.root),this.patient.root.position.set(0,-this.patient.legLen,0),this.patient.state="recline"}prewarmGroup(){let t=new Rt,e=new Set;for(let n of Rr){let s=n[1]+n[2];if(e.has(s))continue;e.add(s);let r={...this.L,patient:n[0],sex:n[1],feature:n[2],age:n[3],skin:n[4]},o=new Ar(this.M,r);t.add(o.g);let a=t0(this.M,r,e.size*31);a.pose(.016),t.add(a.root)}return t}addChaos(t,e,n,s){if(this.state!=="play")return;let r=this.chaos;r.chain=r.comboT>0?r.chain+1:1,r.comboT=3.2,r.maxChain=Math.max(r.maxChain,r.chain);let o=Math.min(5,1+(r.chain-1)*.5),a=Math.round(e*o/5)*5;r.pts+=a,this.panic=Math.min(1,this.panic+.22),this.emit("chaos",{kind:t,gain:a,mult:o,chain:r.chain,total:r.pts,x:n??this.bed.x,z:s??this.bed.z})}chaosStars(t){let e=this.chaosPar;return t>=e?3:t>=e*.5?2:t>=e*.15?1:0}escSetup(){for(let t of this.floors)for(let e of t.people)["scrubs","doctor","porter"].includes(e.role)&&(e.staff=!0);this.spawnChaser(!0),this.spawnChaser(!1)}spawnChaser(t){let e=this.F,n=this.fi,s=this.L.floors[n].grid,r=this.bed,o=this.esc,a=null;for(let c=0;c<160;c++){let u=1+(Math.random()*(e.W-2)|0),h=1+(Math.random()*(e.H-2)|0);if(s[h]?.[u]!=="."||!e.nav.pass[h*e.W+u]||e.nav.dist[h*e.W+u]<1)continue;let d=Math.hypot((u+.5)*Se-r.x,(h+.5)*Se-r.z);if(d<16)continue;let f=-Math.abs(d-24)+Math.random()*8;(!a||f>a[0])&&(a=[f,u,h])}if(!a)return null;let l=this.addPerson(e,n,a[1],a[2],t?"doctor":"scrubs","walk",Math.random);return t&&Object.assign(l.p.look,{}),l.chaser=!0,l.deaf=!0,l.doctor=!!t,l.grabCool=1.5,l.stun=0,l.vmax=t?3.7:Math.min(4.7,3.25+Math.random()*.5+this.time*.004),o.n++,l.p.state="walk",l.p.root.position.set(l.x,0,l.z),l.p.pose(.016),l}chaserStep(t,e){let n=t.p,s=this.bed,r=this.F,o=this.esc;if(t.grab){let[p,x]=s.fwd(),[g,m]=s.right();t.x=s.x+g*t.grabSide*.8+p*t.grabAt,t.z=s.z+m*t.grabSide*.8+x*t.grabAt,t.yaw=Math.atan2(-g*t.grabSide,-m*t.grabSide),n.state="grab",n.speed=0,n.root.position.set(t.x,0,t.z),n.root.rotation.set(0,t.yaw,0),n.pose(e);return}t.repath=(t.repath||0)-e,t.stun-=e,t.grabCool>0&&(t.grabCool-=e);let a=Math.hypot(s.x-t.x,s.z-t.z);(t.repath<=0||!t.path)&&(t.repath=.4+Math.random()*.2,t.path=r.nav.path(Math.floor(t.x/Se),Math.floor(t.z/Se),Math.floor(s.x/Se),Math.floor(s.z/Se)),t.pi=1);let l=s.x,c=s.z;if(t.path&&t.path.length>2&&a>2.6){for(;t.pi<t.path.length-1;){let[p,x]=An(t.path[t.pi][0],t.path[t.pi][1]);if(Math.hypot(p-t.x,x-t.z)<.6)t.pi++;else break}[l,c]=An(t.path[Math.min(t.pi,t.path.length-1)][0],t.path[Math.min(t.pi,t.path.length-1)][1])}let u=l-t.x,h=c-t.z,d=Math.hypot(u,h)||1,f=t.stun>0?0:t.vmax*(a>30?1.25:1);if(f>0){t.x+=u/d*f*e,t.z+=h/d*f*e;for(let p of Vo(t.x,t.z,.28,this.solidFn(this.fi)))t.x+=p[2]*p[4],t.z+=p[3]*p[4];t.yaw=vi(t.yaw+vi(Math.atan2(u,h)-t.yaw)*Math.min(1,e*10))}if(n.state=f>0?"walk":"gasp",n.speed=f*.75,a<9&&t.bubbleT<=0&&Math.random()<e*.6&&this.bubble(t,jp[Math.random()*jp.length|0]),t.grabCool<=0&&t.stun<=0&&a<1.65&&Math.abs(s.speed())<3.1&&o.grab.length<3){let[p,x]=s.fwd(),[g,m]=s.right(),_=(t.x-s.x)*g+(t.z-s.z)*m,y=(t.x-s.x)*p+(t.z-s.z)*x;t.grabSide=_>=0?1:-1,t.grabAt=xe(y,-.7,.7),o.grab.some(v=>v.grabSide===t.grabSide&&Math.abs(v.grabAt-t.grabAt)<.5)&&(t.grabAt=xe(t.grabAt+.6,-.7,.7)),t.grab=!0,t.hold=1.5+Math.min(1,this.time/200),o.grab.push(t),this.emit("grabbed",{n:o.grab.length}),t.bubbleT=0,this.bubble(t,["Gotcha!","Got you now!","Hold STILL!","Nurse, the straps!"][Math.random()*4|0]),o.grab.length===1&&this.say("nurse","He's got the rail! Wiggle left and right!","line")}n.root.position.set(t.x,0,t.z),n.root.rotation.set(0,t.yaw,0),n.pose(e)}shakeOff(t,e=4.5){let n=this.esc,s=this.bed;n.grab=n.grab.filter(a=>a!==t),t.grab=!1,t.grabCool=3.2,t.stun=.6,t.path=null;let[r,o]=s.right();this.knockPerson(t,r*t.grabSide*e+s.vx*.5,o*t.grabSide*e+s.vz*.5,e),this.emit("shaken",{left:n.grab.length}),this.addChaos("shake",300,t.x,t.z),Math.random()<.6&&this.say("patient",["Get OFF!","Not today, doc!","Hands off the bed!","Bye bye!"][Math.random()*4|0],"ouch")}bedpan(){let t=this.esc;if(!t||this.state!=="play"||t.bedpanT>0)return!1;let e=this.bed,n=null;for(let r of this.F.people){if(!r.chaser||r.p.rag||r.p.getup)continue;let o=r.grab?0:Math.hypot(r.x-e.x,r.z-e.z);o<11&&(!n||o<n[0])&&(n=[o,r])}if(t.bedpanT=4,this.emit("bedpan",{hit:!!n}),!n)return this.say("patient","Missed! Where did it go?","ouch"),!0;let s=n[1];if(s.grab)this.shakeOff(s,5.5);else{let r=s.x-e.x,o=s.z-e.z,a=Math.hypot(r,o)||1;this.knockPerson(s,r/a*6,o/a*6,5.5),s.stun=1,s.grabCool=3}for(let r=0;r<12;r++)this.spawn("paper",s.x,1.4,s.z,(Math.random()-.5)*3,Math.random()*3,(Math.random()-.5)*3);return this.say("patient",["Have a bedpan!","Catch!","Bedpan to the face!","Special delivery!"][Math.random()*4|0],"ouch"),this.addChaos("bedpan",250,s.x,s.z),!0}escStep(t,e,n,s){let r=this.esc,o=this.bed;if(r.bedpanT-=t,s&&s.action&&this.bedpan(),r.alertT-=t,r.alertT<=0){r.alertT=.5;let a=this.F.people.filter(l=>l.chaser).length;for(let l of this.F.people){if(a>=11)break;!l.staff||l.chaser||l.p.rag||l.p.getup||Math.hypot(l.x-o.x,l.z-o.z)<10&&(l.chaser=!0,l.deaf=!0,l.grabCool=1,l.stun=.5,l.vmax=3.1+Math.random()*.5,l.base="walk",l.bubbleT=0,this.bubble(l,["THERE they are!","Oi! Stop!","Code red! Bed loose!"][Math.random()*3|0]),a++)}}if(r.spawnT-=t,r.spawnT<=0&&(this.F.people.filter(l=>l.chaser).length<Math.min(11,4+Math.floor(this.time/25))&&this.spawnChaser(!1),r.spawnT=Math.max(7,18-this.time*.05)),r.grab.length){let a=r.grab.length,l=Math.exp(-1.7*a*t);o.vx*=l,o.vz*=l,o.w*=Math.exp(-1.2*a*t),r.caught=Math.min(100,r.caught+t*8.5*a);let c=e>.4?1:e<-.4?-1:0,u=c&&r.lastSign&&c!==r.lastSign?1:0;c&&(r.lastSign=c);for(let h of[...r.grab])h.hold-=t*(.18+(n?.12:0))+u*.17,h.hold<=0&&this.shakeOff(h);if(r.caught>=100)return this.escEnd(!1)}else r.caught=Math.max(0,r.caught-t*2);r.lastSteer=e,r.warnT-=t,r.warnT<=0&&this.F.people.some(l=>l.chaser&&!l.grab&&!l.p.rag&&Math.hypot(l.x-o.x,l.z-o.z)<4.5)&&(r.warnT=7,this.say("nurse",["Behind you!","They're catching up! Faster!","Orderly on your tail!","Watch out, here comes Krank!"][Math.random()*4|0],"line"))}escEnd(t){let e=this.esc;this.state="finish",this.finT=0;for(let n of[...e.grab])n.grab=!1,n.grabCool=99;if(t)for(let n of this.F.people)n.chaser&&(n.stun=99,n.p.state="gasp");if(this.result={escape:!0,escaped:t,time:this.time,keys:this.stopI,nKeys:this.stops?this.stops.length:0,chaos:this.chaos.pts,maxChain:this.chaos.maxChain,caught:Math.round(e.caught),stats:{...this.stats}},this.emit("finish",this.result),this.say("nurse",t?"You're OUT! Run, run, wheel! Ha!":"They got you! Back to bed. Again.","finish"),t)for(let n=0;n<90;n++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4)}planErrands(){let t=this.L,e=(t.id||1)*7919+17,n=()=>(e=e*16807%2147483647)/2147483647,s=this.esc?Iu.escape:Iu[t.feature]||Iu.cast,r=0,o=this.esc?470:300,a=f=>{let p=this.floors[f],x=t.floors[f].grid,g=[];for(let m=1;m<p.H-1;m++)for(let _=1;_<p.W-1;_++){let y=x[m]?.[_];!p.nav.pass[m*p.W+_]||p.nav.dist[m*p.W+_]<1.5||!".,;".includes(y)||g.push([_,m])}return g},l=[],c=[t.start.x,t.start.z],u=t.start.floor,h=0,d=this.lift?[t.start.floor,t.goalFloor]:[t.start.floor];for(let f=0;f<d.length;f++){u=d[f];let p=this.floors[u],x=a(u);if(!x.length)continue;f>0&&(c=this.liftCell());let g=o*(f+1)/d.length,m=f===d.length-1?this.finalCell:this.liftCell();for(let y=0;y<14;y++){let v=p.nav.path(c[0],c[1],m[0],m[1]),S=v?v.length:30;if(h+S>=g||this.esc&&l.length>=5)break;let b=null;for(let T=0;T<46;T++){let P=x[n()*x.length|0];if(Math.hypot(P[0]-c[0],P[1]-c[1])<9||l.slice(-3).some(N=>N.fi===u&&Math.hypot(N.cell[0]-P[0],N.cell[1]-P[1])<8)||Math.hypot(P[0]-m[0],P[1]-m[1])<6)continue;let E=p.nav.path(c[0],c[1],P[0],P[1]);if(!E||E.length<16)continue;let C=-Math.abs(E.length-(this.esc?46:34))+n()*6;(!b||C>b.score)&&(b={c:P,len:E.length,score:C})}if(!b)break;l.push({fi:u,cell:b.c,name:s[r++%s.length]}),h+=b.len,c=b.c}let _=p.nav.path(c[0],c[1],m[0],m[1]);h+=_?_.length:30}l.length&&(this.stops=l,this.parPath=h)}placeBeacon(){let t=this.stops&&this.stops[this.stopI],e=t?t.fi:this.L.goalFloor,n=t?t.cell:this.finalCell;this.goalCell=n;let[s,r]=An(n[0],n[1]);this.beacon.position.set(s,0,r),this.beacon.userData.fi=e,this.beacon.children[0].material.color.setHex(t?4063134:16765503),this.beacon.children[1].material.color.setHex(t?4063134:16765503)}reachStop(){let t=this.stops[this.stopI];this.stopI++;let e=this.stops.length-this.stopI;for(let r=0;r<26;r++)this.spawn("confetti",this.bed.x,2.4,this.bed.z,(Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);this.addChaos("stop",150),this.placeBeacon();let n=this.nav;n.route=null,n.routeT=0,n.called.clear(),n.near=!1;let s=this.stops[this.stopI];if(this.emit("stop",{name:t.name,left:e,next:s?s.name:this.L.dest,i:this.stopI,n:this.stops.length}),this.esc){this.say("nurse",s?[`Got ${t.name}! Now ${s.name}.`,`Keycard! Next, ${s.name}. Hurry!`][Math.random()*2|0]:"That's every key! The exit doors are open. GO GO GO!","line"),s||(this.esc.spawnT=0);return}this.say("nurse",s?[`Ticked off ${t.name}! Next, ${s.name}.`,`Done! Now ${s.name}, quick!`,`Lovely. ${s.name} next!`][Math.random()*3|0]:`That's the last errand! Now ${this.L.dest}${this.needUp()?", upstairs":""}. Floor it!`,"line")}stopLabel(){if(!this.stops)return null;let t=this.stops[this.stopI];return this.esc?t?`KEYCARD ${this.stopI+1}/${this.stops.length}: ${t.name.toUpperCase()}`:"ALL KEYS! GET TO THE EXIT":t?`STOP ${this.stopI+1}/${this.stops.length}: ${t.name.toUpperCase()}`:`LAST LEG: ${this.L.dest.toUpperCase()}`}shiftSetup(){let t=this.floors[0],e=this.L.floors[0].grid;this.shift.depts=[];for(let[n,s,r]of this.L.floors[0].labels||[]){if(/lift|floor|corridor/i.test(r))continue;let o=null;for(let a=-4;a<=4;a++)for(let l=-4;l<=4;l++){let c=Math.round(n+l),u=Math.round(s+a);if(!t.nav.pass[u*t.W+c])continue;let h=e[u]?.[c];if(h==="D"||h==="d")continue;let d=Math.hypot(c-n,u-s+.6);(!o||d<o[0])&&(o=[d,c,u])}o&&this.shift.depts.push({name:r,cell:[o[1],o[2]]})}this.makeBeacon(),this.shiftJob(!0)}makeBeacon(){let t=new G(new sn(.95,.95,4.5,40,1,!0),new mn({color:4063134,transparent:!0,opacity:.22,side:pe,depthWrite:!1,blending:pi}));t.position.y=2.25;let e=new G(new Ts(.75,1,48),new mn({color:4063134,transparent:!0,opacity:.8,depthWrite:!1,blending:pi}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.beacon=new Rt,this.beacon.add(t,e),this.root.add(this.beacon),this.beacon.userData.fi=0}shiftJob(t){let e=this.shift,n=this.floors[0],s=this.bed,r=Math.floor(s.x/Se),o=Math.floor(s.z/Se),a=e.depts.filter(g=>g!==e.last).map(g=>({d:g,p:n.nav.path(r,o,g.cell[0],g.cell[1])})).filter(g=>g.p),l=a.filter(g=>g.p.length>=16),c=l.length?l:a.sort((g,m)=>m.p.length-g.p.length).slice(0,1),u=c[Math.random()*c.length|0];e.last=u.d;let h=Rr[Math.random()*Rr.length|0];Object.assign(this.L,{patient:h[0],sex:h[1],feature:h[2],age:h[3],skin:h[4],dest:u.d.name});let d=Math.round((u.p.length*Se/4.2+6)*Math.max(.6,1-e.saved*.035));e.clock=t?d+14:e.clock+d,e.job={add:d,cells:u.p.length},this.goalCell=u.d.cell,this.goal=[u.d.cell];let[f,p]=An(u.d.cell[0],u.d.cell[1]);if(this.beacon.position.set(f,0,p),this.view){let g=this.view.g.visible;this.bedObj.remove(this.view.g),Vi(this.view.g),this.view=new Ar(this.M,this.L),this.view.g.visible=g,this.bedObj.add(this.view.g)}if(this.patient){let g=this.pivot.visible;this.makePatient(),this.setPatientLying(),this.pivot.visible=g}let x=this.nav;x&&(x.route=null,x.routeT=0,x.called.clear(),x.near=!1),t||this.emit("newjob",{patient:h[0],dest:u.d.name,add:d})}shiftDeliver(){let t=this.shift;t.saved++,this.stats.saved=t.saved;for(let n=0;n<50;n++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4);let e=this.L.patient;this.emit("deliver",{saved:t.saved,patient:e}),this.shiftJob(!1),this.say("nurse",[`${e} delivered! Next, ${this.L.patient} to ${this.L.dest}!`,`Done! Now ${this.L.patient}, ${this.L.dest}, quick!`,`Lovely. ${this.L.patient} needs ${this.L.dest}. Go!`][Math.random()*3|0],"line")}shiftOver(){let t=this.shift;this.state="finish",this.finT=0;let e=t.saved*1e3+this.chaos.pts;this.result={shift:!0,saved:t.saved,chaos:this.chaos.pts,maxChain:this.chaos.maxChain,score:e,time:this.time,stats:{...this.stats}},this.emit("finish",this.result),this.say("nurse",t.saved?`That's the shift! ${t.saved} patient${t.saved>1?"s":""} delivered. Tea?`:"That's the shift. Nobody delivered. Tea anyway?","finish")}findCells(t,e){let n=[];return this.L.floors[t].grid.forEach((s,r)=>s.forEach((o,a)=>o===e&&n.push([a,r]))),n}liftCell(){let t=this.lift;return[Math.round((t.x0+t.x1)/2),Math.round((t.z0+t.z1)/2)]}emit(t,e={}){this.events.push({type:t,...e})}say(t,e,n="line",s={}){this.emit("say",{who:t,text:e,kind:n,...s})}populate(t,e){let n=this.M,s=this.L.floors[e].grid,r=De(this.L.id*100+e*7+1),o=(c,u)=>{for(let[h,d]of[[0,-1],[1,0],[0,1],[-1,0]])if(Sn(t.at(c+h,u+d)))return[h,d];return null},a=(c,u)=>{let h=o(c,u);return h?Math.atan2(-h[0],-h[1]):r()*Math.PI*2},l=null;for(let c=0;c<t.H;c++)for(let u=0;u<t.W;u++)s[c][u]==="A"&&(l=[u,c]);for(let c=0;c<t.H;c++)for(let u=0;u<t.W;u++){let h=s[c][u],[d,f]=An(u,c);if(o_[h]){let p,x=o(u,c);switch(h){case"B":p=ou(n);break;case"V":p=lu(n);break;case"Q":p=cu(n,Se);break;case"b":p=hu(n,Pu),this.addWardPatient(p,r);break;case"X":p=du(n);break;case"E":p=fu(n);break;case"A":p=pu(n);break;case"M":p=uu(n);break}h!=="b"&&(p=ze(p)),p.rotation.y=h==="A"?0:a(u,c),h==="b"&&x&&(p.rotation.y=Math.atan2(-x[0],-x[1]));let g=0,m=0;if(x&&"VMb".includes(h)){let _=h==="b"?.35:.25;g=x[0]*_,m=x[1]*_}p.position.set(d+g,0,f+m),t.group.add(p),h!=="A"&&t.staticCells.add(u+","+c),h==="A"&&(t.weddingSet=!0)}else if(Jp[h]){let[p,x,g,m,_]=Jp[h],y=h==="C"?au(n,[[60,110,170],[200,90,60],[70,150,120]][(u+c)%3]):gu[p](n,u*7+c|0);y.rotation.y=l&&h==="c"?Math.atan2(l[0]-u,l[1]-c):a(u,c)+(h==="P"?r()*6:0),y=ze(y),y.position.set(d,0,f),t.group.add(y);let v=new hc(y,d,f,x,{topple:m,light:g,lieH:_??(h==="P"?.25:x)});if(t.dyn.push(v),h==="c"&&r()<.55){let S=this.addPerson(t,e,u,c,"guest","sit",r);S.yaw=y.rotation.y,S.chair=v,S.p.root.position.set(d,0,f)}}else if(h==="N"||h==="n"){let p=["scrubs","scrubs","doctor","visitor","visitor","gown","porter"][r()*7|0],x=this.addPerson(t,e,u,c,p,h==="N"?"walk":r()<.5?"talk":"idle",r);x.yaw=r()*6.28}else if(h==="g"){let p=l&&Math.abs(u-l[0])<=1&&Math.abs(c-l[1])<=1,x="guest",g="idle";if(p){let _=u<l[0];x=this.L.feature==="nose"?_?"bride":"guest":_?"bride":"groom"}let m=this.addPerson(t,e,u,c,x,g,r);m.yaw=l?Math.atan2(l[0]-u,l[1]+3-c):0,p&&(m.yaw=Math.atan2(l[0]-u,1e-4),m.couple=!0)}}if(!this.test||this.test.crowd!=="off"){let c=this.L.start,u=Math.round(t.W*t.H/95),h=0;for(let d=0;d<u*8&&h<u;d++){let f=1+(r()*(t.W-2)|0),p=1+(r()*(t.H-2)|0);if(s[p]?.[f]!=="."||!t.nav.pass[p*t.W+f]||t.nav.dist[p*t.W+f]<1||e===c.floor&&Math.hypot(f-c.x,p-c.z)<7)continue;let x=["scrubs","visitor","visitor","gown","doctor","porter","visitor"][r()*7|0],g=this.addPerson(t,e,f,p,x,"walk",r);g.yaw=r()*6.28,g.extra=!0,r()<.3&&(g.deaf=!0),h++}}if(l){let[c,u]=l,h=this.addPerson(t,e,c,u,"doctor","talk",r);h.p.look.outfit="priest",h.yaw=0,h.priest=!0,h.x+=0,h.z-=.35}}addWardPatient(t,e){let n=cs(e()*1e6|0,"gown"),s=new Ei(this.M,n);s.state="recline",s.reclineA=.35,s.root.position.set(0,ee.deck+.13+.08*s.s-s.legLen,-.2),t.add(s.root),s.pose(.016),t.userData.sleeper=s}addPerson(t,e,n,s,r,o,a){let l=cs(a()*1e6|0,r==="bride"||r==="groom"?"guest":r);r==="bride"&&Object.assign(l,{sex:"f",outfit:"bride",hair:"bun"}),r==="groom"&&Object.assign(l,{sex:"m",outfit:"groom",hair:"short"});let c=new Ei(this.M,l);c.world=t.at,t.group.add(c.root);let[u,h]=An(n,s),d={p:c,x:u,z:h,yaw:0,home:[n,s],base:o,path:null,pi:0,dodge:0,dodgeDir:[0,0],cool:0,fi:e,wait:a()*3,role:r,bubbleT:0};return c.state=o,t.people.push(d),d}hipSeat(){let t=this.patient.s;return[0,ee.deck+.13+.08*t,-.17]}setPatientLying(){let[t,e,n]=this.hipSeat();this.pivot.position.set(t,e,n),this.pivot.rotation.set(0,0,0),this.patient.state="recline",this.patient.pose(.016)}showFull(t){this.pivot.visible=t,this.view.g.visible=!t}get F(){return this.floors[this.fi]}solidFn(t){let e=this.floors[t],n=this.lift;return(s,r)=>{let o=e.at(s,r);if(Sn(o))return 1;if(e.staticCells.has(s+","+r))return 2;if(o==="l"){let a=e.liftDoor;if(!a||a.open<.85)return 1}return o==="L"&&n&&n.car!==t?1:0}}update(t,e){this.events.length=0,t=Math.min(t,.05);let n=this.slow>0?this.eject?.45:.28:1;this.slow-=t,this.timeScale=wn(this.timeScale,n,this.slow>0?18:5,t);let s=t*this.timeScale;if(this.t+=s,this.state==="intro"&&(this.introT+=t,this.introT>3.4&&(this.state="go",this.showFull(!1),this.cam="fp",this.emit("go"))),this.state==="play"&&(this.time+=s,this.chaos.comboT>0&&(this.chaos.comboT-=s)<=0&&(this.emit("comboEnd",{chain:this.chaos.chain}),this.chaos.chain=0),this.panic=Math.max(0,this.panic-s*.06)),this.shift&&this.state==="play"&&(this.test?.freeze||(this.shift.clock-=s),this.shift.clock<=0&&(this.shift.clock=0,this.shiftOver())),this.beacon){let d=.5+.5*Math.sin(this.t*4);this.beacon.children[0].material.opacity=.3+d*.25,this.beacon.children[1].scale.setScalar(1+d*.12),this.beacon.visible=this.fi===(this.beacon.userData.fi??0)}this.state==="go"&&(this.state="play");let r=this.state==="play"&&!this.eject&&!(this.lift&&this.lift.ride>0),o=0,a=0,l=!1;r&&(o=e.thr||0,a=e.steer||0,l=!!e.sprint),this.state==="finish"&&(o=0);let c=this.bed,u=[c.vx,c.vz],h=c.speed();c.drive(s,o,a,l),this.collideBed(s,u),this.updateDoors(s),this.updateLift(s,e),this.updatePeople(s),this.esc&&this.state==="play"&&this.escStep(s,a,l,e);for(let d of this.floors)for(let f of d.dyn)f.step(s,this.solidFn(this.floors.indexOf(d)));if(this.updateEject(s),this.updateParticles(s),this.syncBed(s),this.shift){if(this.state==="play"){let[d,f]=An(this.goalCell[0],this.goalCell[1]);Math.hypot(c.x-d,c.z-f)<Se*1.25&&this.shiftDeliver()}}else if(this.state==="play"&&this.fi===this.L.goalFloor){let d=Math.floor(c.x/Se),f=Math.floor(c.z/Se);this.L.floors[this.fi].grid[f]?.[d]==="G"&&(!this.stops||this.stopI>=this.stops.length?this.finish():this.t-(this.earlyNag||-9)>6&&(this.earlyNag=this.t,this.say("nurse",`Not yet! ${this.L.patient} still needs ${this.stops[this.stopI].name}!`,"line")))}if(this.stops&&this.state==="play"&&this.stopI<this.stops.length){let d=this.stops[this.stopI];if(d.fi===this.fi){let[f,p]=An(d.cell[0],d.cell[1]);Math.hypot(c.x-f,c.z-p)<Se*1.3&&this.reachStop()}}return this.state==="finish"&&(this.finT+=t,c.vx*=Math.exp(-3*s),c.vz*=Math.exp(-3*s),c.w*=Math.exp(-4*s)),this.state==="play"&&this.mode==="solo"&&this.navigatorAI(s),this.state==="play"&&this.navigatorTrack(s),this.patientChatter(s),this.pings=this.pings.filter(d=>(d.t+=t)<6),this.events}finish(){if(this.esc)return this.escEnd(!0);this.state="finish",this.finT=0;let t=this.time<=this.par?3:this.time<=this.par*1.4?2:1;this.result={time:this.time,par:this.par,stars:t,stats:{...this.stats},chaos:this.chaos.pts,chaosPar:this.chaosPar,chaosStars:this.chaosStars(this.chaos.pts),maxChain:this.chaos.maxChain},this.emit("finish",this.result),this.say("nurse",this.L.feature==="nose"?"Made it! Go get married, Kevin!":`${this.L.dest}! We made it. Lovely driving.`,"finish"),this.wedding&&this.fi===this.L.goalFloor&&this.L.feature==="nose"&&this.weddingCheer();for(let e=0;e<90;e++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4)}collideBed(t,e){let n=this.bed,s=this.solidFn(this.fi),r=0,o=null,a=0,l=Math.sign(n.speed()||1);for(let h=0;h<2;h++)for(let d=0;d<3;d++){let[f,p]=n.circle(d);for(let x of Vo(f,p,Go,s)){n.x+=x[2]*x[4]*.9,n.z+=x[3]*x[4]*.9;let g=n.impulse(x[0],x[1],x[2],x[3],.28,.25);if(g>r){r=g,o=[x[2],x[3]];let[m,_]=n.fwd();a=-(m*x[2]+_*x[3])*l}}}r>1.2&&(this.stats.bumps++,this.emit("bump",{power:r}),this.panic=Math.min(1,this.panic+.1),this.view.wob.v+=r*.6,this.view.scare=1,r>2.5&&this.t-this.lastLine>3&&this.say("patient",Kp[Math.random()*Kp.length|0],"ouch"),r>4.6&&a>.75&&this.ejectCool<=0&&!this.eject&&this.state==="play"&&this.startEject(r)),this.ejectCool-=t;let c=this.F;for(let h of c.dyn)for(let d=0;d<3;d++){let[f,p]=n.circle(d),x=h.x-f,g=h.z-p,m=Math.hypot(x,g),_=Go+h.r*.8;if(m<_&&h.y<1){let y=x/(m||1),v=g/(m||1),S=n.vx*y+n.vz*v,b=Math.hypot(n.vx,n.vz);S>.6&&h.cool!==!0&&(h.hit(n.vx,n.vz,b),h.hits===1&&(this.stats.props++,this.addChaos("prop",40+Math.min(60,b*8),h.x,h.z)),this.emit("crash",{power:b,x:h.x,z:h.z,light:h.light}),n.vx*=.93,n.vz*=.93,b>3&&this.spawnBurst("paper",h.x,1,h.z,6),this.view.wob.v+=2),h.x=f+y*_,h.z=p+v*_,h.apply(),h.asleep=!1;for(let T of c.people)T.chair===h&&!T.p.rag&&b>1.5&&(this.knockPerson(T,n.vx,n.vz,b),T.chair=null)}}let u=[0,1,2].map(h=>{let[d,f]=n.circle(h);return[d,f,Go*.92]});for(let h of c.doors){let d=Zp(h,t,u,[n.vx,n.vz]);if(d.hit&&(n.vx*=Math.exp(-1.2*t),n.vz*=Math.exp(-1.2*t)),d.burst){this.stats.doors++,this.addChaos("door",150),h.burstT=this.t,this.slow=.75,this.emit("burst",{power:Math.hypot(n.vx,n.vz)});let f=h.axisZ?(h.a0+h.a1)/2:h.line,p=h.axisZ?h.line:(h.a0+h.a1)/2;this.spawnBurst("paper",f,1.6,p,46,[n.vx,n.vz]),n.vx*=.9,n.vz*=.9,this.view.scare=1}else d.hit&&d.closedBefore&&Math.hypot(n.vx,n.vz)>.8&&this.emit("doorpush",{})}if(this.L.feature==="hair"&&Math.abs(n.speed())>1){let[h,d]=this.eyeWorld(),f=c.at(Math.floor(h/Se),Math.floor(d/Se));(f==="D"||f==="d"||f==="l")&&this.t-(this.scrapeT||-9)>.9&&(this.scrapeT=this.t,this.emit("scrape"),this.t-(this.scrapeChaosT??-9)>2.5&&(this.scrapeChaosT=this.t,this.addChaos("scrape",60)),this.spawnBurst("hair",h,2.3,d,14),Math.random()<.6&&this.say("patient",["My hair!","Duck, Rosa, duck!","That was the doorframe, dear."][Math.random()*3|0],"ouch"))}}eyeWorld(){let[t,e]=this.bed.fwd();return[this.bed.x+t*ee.eye[2],this.bed.z+e*ee.eye[2]]}knockPerson(t,e,n,s){let r=t.p;r.rag||r.getup||(r.root.updateMatrixWorld(!0),r.startRagdoll(e*1.15+(Math.random()-.5)*1.5,3.2+s*.55,n*1.15+(Math.random()-.5)*1.5,2+s*.45),s>5.2&&(this.slow=Math.max(this.slow,.32)),t.bubbleT=0,this.bubble(t,Qp[Math.random()*Qp.length|0]),this.stats.people++,this.emit("hitPerson",{power:s,x:t.x,z:t.z}),this.addChaos("person",250,t.x,t.z),this.view.scare=1,t.knocked=!0)}updatePeople(t){let e=this.bed,n=this.F,[s,r]=e.fwd(),o=e.speed();for(let l of n.people){let c=l.p;if(c.rag||c.getup){c.pose(t),c.recovered&&(c.recovered=!1,l.x=c.x,l.z=c.z,l.yaw=c.yaw,l.cool=2.5,l.path=null,c.state=l.base==="sit"?"idle":l.base,l.base==="sit"&&(l.base="idle"),this.bubble(l,["Unbelievable.","Who drives like that?!","I was SITTING.","My hip!"][Math.random()*4|0]));continue}if(l.grab){this.chaserStep(l,t);continue}let u=l.x-e.x,h=l.z-e.z,d=u*s+h*r,f=u*r*-1+h*s,p=Math.hypot(u,h);for(let _=0;_<3;_++){let[y,v]=e.circle(_),S=l.x-y,b=l.z-v,T=Math.hypot(S,b),P=Go+.28;if(T<P){let M=Math.hypot(e.vx,e.vz);if(M>2.1&&l.base!=="sit"){this.knockPerson(l,e.vx,e.vz,M);break}l.x=y+S/(T||1)*P,l.z=v+b/(T||1)*P,M>.8&&l.cool<=0&&(l.cool=2,this.bubble(l,uc[Math.random()*uc.length|0]),this.emit("nudge"))}}if(c.rag)continue;if(l.chaser){l.bubbleT-=t,this.chaserStep(l,t);continue}if(l.cool-=t,l.bubbleT-=t,l.base!=="sit"&&!l.couple&&!l.priest&&!l.deaf&&o>1.6&&d>.5&&d<3+o*.9&&Math.abs(f)<1.4&&l.dodge<=0){let _=f>=0?1:-1;l.dodge=.9,l.dodgeDir=[r*-1*_*-1,s*_],l.dodgeDir=[-r*_,s*_],l.cool<=0&&(l.cool=3,this.bubble(l,uc[Math.random()*uc.length|0]),this.emit("shout",{x:l.x,z:l.z})),c.state="dodge"}(l.couple||l.priest||l.base==="sit"||l.base==="idle")&&p<4&&o>1.2&&l.cool<=0&&!this.wedding?.triggered&&(c.state=l.base==="sit"?"sit":"gasp",l.gaspT=1.2);let x=0,g=0;if(l.dodge>0)l.dodge-=t,x=l.dodgeDir[0]*2.6,g=l.dodgeDir[1]*2.6,l.dodge<=0&&(c.state=l.base);else if(l.base==="walk")if(!l.path||l.pi>=l.path.length){if(l.wait-=t,c.state="idle",l.wait<=0){let _=this.randomCellNear(n,l.home,9),y=Math.floor(l.x/Se),v=Math.floor(l.z/Se);l.path=_?n.nav.path(y,v,_[0],_[1]):null,l.pi=1,l.wait=1+Math.random()*3}}else{let[_,y]=An(...l.path[l.pi]),v=_-l.x,S=y-l.z,b=Math.hypot(v,S);b<.25?l.pi++:(x=v/b*1.25,g=S/b*1.25),c.state="walk"}else l.gaspT>0&&(l.gaspT-=t,l.gaspT<=0&&(c.state=l.base==="sit"?"sit":l.couple||l.priest?"idle":l.base));if(x||g){let _=l.x+x*t,y=l.z+g*t,v=this.solidFn(this.fi);l.x=_,l.z=y;for(let S of Vo(l.x,l.z,.28,v))l.x+=S[2]*S[4],l.z+=S[3]*S[4];l.yaw=vi(l.yaw+vi(Math.atan2(x,g)-l.yaw)*Math.min(1,t*8)),c.speed=Math.hypot(x,g)}else c.speed=0;let m=p<7?vi(Math.atan2(e.x-l.x,e.z-l.z)-l.yaw):0;l.headYaw=wn(l.headYaw||0,xe(m,-1.2,1.2),6,t),c.headYaw=l.headYaw,l.base==="sit"&&c.state!=="gasp"&&(c.state="sit"),c.root.position.set(l.x,0,l.z),c.root.rotation.set(0,l.yaw,0),p<30&&c.pose(t)}for(let l of n.people){let c=l.p;if(!c.rag||c.rag.t>1.8)continue;let u=c.rag.pts[0],h=c.rag.prev[0],d=(u.x-h.x)*120,f=(u.z-h.z)*120,p=Math.hypot(d,f);if(!(p<2))for(let x of n.people)x===l||x.p.rag||x.p.getup||x.base==="sit"||u.y<1.7&&Math.hypot(x.x-u.x,x.z-u.z)<.6&&(this.knockPerson(x,d*.8,f*.8,p*.85),this.addChaos("domino",300,x.x,x.z),this.emit("domino"))}this.porter.speed=Math.abs(o),this.porter.state=Math.abs(o)>.2?"walk":"idle",this.porter.pose(t);let a=this.porter.J;a.shL.rotation.x=a.shR.rotation.x=-.72,a.elL.rotation.x=a.elR.rotation.x=-.45,a.shL.rotation.z=.12,a.shR.rotation.z=-.12,a.wrL.rotation.x=a.wrR.rotation.x=.35,a.spine.rotation.x=.18+Math.min(.25,Math.abs(o)*.04),this.cam!=="fp"&&(this.eject||this.patient.pose(t))}randomCellNear(t,[e,n],s){for(let r=0;r<12;r++){let o=e+Math.round((Math.random()-.5)*2*s),a=n+Math.round((Math.random()-.5)*2*s);if(o>0&&a>0&&o<t.W&&a<t.H&&t.nav.pass[a*t.W+o]&&t.nav.dist[a*t.W+o]>=1&&!"DdlL".includes(t.at(o,a)))return[o,a]}return null}bubble(t,e){t.bubbleT>0||(t.bubbleT=2.2,this.emit("bubble",{who:t,text:e}))}updateDoors(t){}openDoor(t){t.hold=4.5,this.emit("dooropen")}updateLift(t,e){let n=this.lift;if(!n)return;let s=this.bed,r=p=>this.floors[p].liftDoor;n.t+=t;let o=this.liftCell(),[a,l]=An(o[0],o[1]),c=r(this.fi),u=c?c.axisZ?[(c.a0+c.a1)/2,c.line]:[c.line,(c.a0+c.a1)/2]:[a,l],h=Math.hypot(s.x-u[0],s.z-u[1]),d=this.fi;n.state==="idle"&&n.car!==this.fi&&this.needUp()&&(this.mode==="solo"&&h<9||h<2.4||n.called)&&this.callLift();let f=()=>{let p=n.x0*Se+.15,x=(n.x1+1)*Se-.15,g=n.z0*Se+.15,m=(n.z1+1)*Se-.15;for(let _=0;_<3;_++){let[y,v]=s.circle(_);if(y<p||y>x||v<g||v>m)return!1}return!0};switch(n.state){case"moving":n.t>3&&(n.car=n.target,n.state="opening",n.t=0,this.emit("ding"));break;case"opening":n.open=Math.min(1,n.t/1.1),n.open>=1&&(n.state="open",n.t=0);break;case"open":{if(!n.gagDone&&n.car===this.fi&&h<4.5&&h>1.6&&Math.abs(s.speed())>.8){n.gagDone=!0,n.state="closing",n.t=0,n.reopen=!0,this.say("nurse","Hold the lift! HOLD THE LIFT!","gag"),this.emit("liftgag");break}if(n.car===this.fi&&f()&&this.needUp()&&n.t>.6){n.state="closing",n.t=0,n.ride=1,this.emit("liftride"),this.say("nurse","In! Floor two, please.","line");break}n.t>7&&!f()&&(n.state="closing",n.t=0);break}case"closing":{if(n.open=Math.max(0,1-n.t/1),n.ride===0&&c&&n.car===this.fi&&h<1.25&&n.open>.05){n.state="opening",n.t=n.open*1.1,this.emit("bonk");break}n.open<=0&&(n.ride?(n.state="riding",n.t=0,this.emit("liftmove")):n.reopen?(n.reopen=!1,n.state="reopenWait",n.t=0):n.state="idle");break}case"reopenWait":n.t>2.2&&(n.state="opening",n.t=0,this.emit("ding"),this.say("nurse","Phew. Thank you, lift.","line"));break;case"riding":{if(n.t>2.6){let p=this.L.goalFloor;this.floors[this.fi].group.visible=!1,this.fi=p,this.floors[p].group.visible=!0,n.car=p,n.ride=0,n.state="opening",n.t=0,this.emit("ding"),this.emit("arrive",{floor:p}),this.nav.route=null,this.nav.called.clear(),this.say("nurse","Floor two! Out, out, out!","line")}break}}this.floors.forEach((p,x)=>{let g=p.liftDoor;if(!g)return;let m=n.car===x&&(n.state==="opening"||n.state==="open"||n.state==="closing")?n.open:0;ru(g,m),g.ind.material.emissiveIntensity=n.car===x?2.5:n.state==="moving"?1.2+Math.sin(this.t*8):.3})}callLift(){let t=this.lift;if(t){if(t.car===this.fi&&t.state==="idle"){t.state="opening",t.t=0,this.emit("ding");return}t.state==="idle"&&t.car!==this.fi&&(t.state="moving",t.t=0,t.target=this.fi,this.emit("liftcall"),this.mode==="solo"&&this.say("nurse","I've pressed the button. Lifts are straight ahead!","line")),t.called=!1}}startEject(t){this.eject={t:0,T:1.5,h:1.3+Math.min(1,t/8)*.8},this.ejectCool=9,this.stats.flips++,this.slow=2.2,this.addChaos("flip",400),this.showFull(!0),this.cam="eject",this.patient.state="flail",this.emit("eject"),this.say("patient",["Wheeeee!","AAAAAH!","Not the leg!","Wahey!"][Math.random()*4|0],"ouch")}updateEject(t){let e=this.eject;if(!e)return;e.t+=t;let n=Math.min(1,e.t/e.T),s=4*e.h*n*(1-n),r=this.hipSeat();this.pivot.position.set(r[0],r[1]+s,r[2]+Math.sin(n*Math.PI)*.2);let o=2*Math.PI*(n<.08?0:Math.min(1,(n-.08)/.85))**1.1;this.pivot.rotation.set(-o,0,Math.sin(n*Math.PI)*.4),this.patient.state=n<.9?"flail":"recline",this.patient.pose(t),n>=1&&(this.eject=null,this.setPatientLying(),this.showFull(!1),this.cam="fp",this.emit("land"),this.addChaos("land",200),this.view.wob.v+=6,this.say("nurse",`${this.L.patient} sticks the landing! Keep going!`,"line"),this.slow=0)}spawn(t,e,n,s,r,o,a){this.particles.length>400||this.particles.push({kind:t,x:e,y:n,z:s,vx:r,vy:o,vz:a,life:t==="confetti"?7:6,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,sp:(Math.random()-.5)*12,c:Math.random()*6|0})}spawnBurst(t,e,n,s,r,o=[0,0]){for(let a=0;a<r;a++)this.spawn(t,e+(Math.random()-.5)*.8,n+Math.random()*.6,s+(Math.random()-.5)*.8,o[0]*(.4+Math.random()*.8)+(Math.random()-.5)*5,1+Math.random()*4,o[1]*(.4+Math.random()*.8)+(Math.random()-.5)*5)}updateParticles(t){for(let e of this.particles){let n=e.kind==="hair"?1.5:2.6;e.vx*=Math.exp(-n*t),e.vz*=Math.exp(-n*t),e.y>.01?(e.vy-=9.8*t*(e.kind==="hair"?.6:.16),e.vy*=Math.exp(-1.2*t),e.vx+=Math.sin(this.t*3+e.rx)*t*1.5,e.rx+=e.sp*t,e.ry+=e.sp*.7*t):(e.vx=e.vz=e.vy=0,e.y=.005,e.rx=Math.PI/2,e.ry=0),e.x+=e.vx*t,e.y=Math.max(.005,e.y+e.vy*t),e.z+=e.vz*t,e.life-=t}this.particles=this.particles.filter(e=>e.life>0)}weddingTrigger(){if(!(!this.wedding||this.wedding.triggered)){this.wedding.triggered=!0,this.emit("wedding");for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest)&&(t.p.state="gasp",t.gaspT=1.4);this.say("nurse","Wrong room! WRONG ROOM! Sorry! Congratulations!","gag"),setTimeout?.call,this.weddingCheerAt=this.t+1.6}}weddingCheer(){for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest||t.role==="bride"||t.role==="groom")&&(t.p.state="cheer",t.base=t.base==="sit"?"sit":"cheer");this.emit("cheer")}targetFloor(){let t=this.stops&&this.stops[this.stopI];return t?t.fi:this.L.goalFloor}needUp(){return!!this.lift&&this.fi!==this.targetFloor()}target(){if(this.needUp())return this.liftCell();let t=this.stops&&this.stops[this.stopI];return t?t.cell:this.goalCell}navigatorTrack(t){let e=this.nav,n=this.bed,s=this.F;e.routeT-=t;let r=Math.floor(n.x/Se),o=Math.floor(n.z/Se);if(e.routeT<=0||!e.route){e.routeT=.35;let[p,x]=this.target(),g=r,m=o;if(!s.nav.pass[m*s.W+g]){let _=null;for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++)if(s.nav.pass[(o+y)*s.W+r+v]){let S=Math.hypot(v,y);(!_||S<_[0])&&(_=[S,r+v,o+y])}_&&(g=_[1],m=_[2])}e.route=s.nav.path(g,m,p,x)}let a=e.route;if(!a||a.length<2){e.next=null;return}let l=Math.min(a.length-1,3),[c,u]=An(a[l][0],a[l][1]),[h,d]=n.fwd(),f=vi(Math.atan2(c-n.x,-(u-n.z))-n.h);e.arrow=f,e.next=[c,u],e.distLeft=a.length*Se,this.wedding&&!this.wedding.triggered&&this.fi!==void 0&&this.L.floors[this.fi].grid[o]?.[r]===","&&this.F.weddingSet&&this.nearArch(r,o)&&this.weddingTrigger(),this.weddingCheerAt&&this.t>this.weddingCheerAt&&(this.weddingCheerAt=0,this.weddingCheer())}nearArch(t,e){let n=this.L.floors[this.fi].grid;for(let s=-9;s<=9;s++)for(let r=-9;r<=9;r++)if(n[e+s]?.[t+r]==="A")return!0;return!1}navigatorAI(t){let e=this.nav,n=this.bed,s=e.route;if(!s)return;let[r,o]=n.fwd(),a=n.speed(),l=nc(s),c=null;for(let h=1;h<l.length-1;h++){let d=l[h],f=l[h+1],[p,x]=An(d[0],d[1]),g=Math.hypot(p-n.x,x-n.z);if(g>9)break;let m=f[0]-d[0],_=f[1]-d[1],y=Math.hypot(m,_)||1,v=r*(_/y)-o*(m/y);if(!(r*m/y+o*_/y>.6)&&!(g<1.2)){c={key:d[0]+","+d[1]+","+this.fi,dir:v>0?"right":"left",d:g,c:d};break}}if(c&&!e.called.has(c.key)&&c.d<3.4+Math.max(0,a)*1.25){e.called.add(c.key),e.calls=(e.calls||0)+1;let h=(this.L.gags||[]).some(g=>g.floor===this.fi&&Math.hypot(g.x-c.c[0],g.z-c.c[1])<6),d=xe(Math.max(0,a)/7,0,1),f=.14+this.panic*.32+d*.16+(this.shift?Math.min(.15,this.shift.saved*.03):0)+(h?.45:0);!e.mixes&&e.calls>=3&&(f+=.25*(e.calls-2));let p=this.t-(e.lastMix??-99)>6&&c.d>2.2,x=this.test;x&&(x.mix==="off"&&(f=0),x.mix==="always"&&(f=1,p=this.t-(e.lastMix??-99)>1.6&&c.d>2.2),x.forceMix&&c.d>2.2&&(x.forceMix=!1,f=1,p=!0)),p&&Math.random()<(x&&f>=1?1:Math.min(.85,f))?this.mixup(c):this.navCall(c.dir,!1,c.d)}for(let h of e.pending)h.t-=t;let u=e.pending.filter(h=>h.t<=0);if(e.pending=e.pending.filter(h=>h.t>0),u.forEach(h=>h.fn()),s.length>2){let[h,d]=An(s[Math.min(2,s.length-1)][0],s[Math.min(2,s.length-1)][1]),f=h-n.x,p=d-n.z,x=Math.hypot(f,p)||1,g=(f*r+p*o)/x;e.wrongT=g<-.2&&a>.5?e.wrongT+t:0,e.wrongT>1.4&&this.t-e.lastCall>3&&(e.lastCall=this.t,e.wrongT=0,this.say("nurse",["Wrong way! Turn round!","Other way, Mo!","Where are you going?!"][Math.random()*3|0],"line"))}e.stuckT=Math.abs(a)<.25&&this.state==="play"?e.stuckT+t:0,e.stuckT>4&&this.t-e.lastCall>4&&(e.lastCall=this.t,e.stuckT=0,this.say("nurse","Back up a little and turn, love.","line")),e.distLeft<9&&!e.near&&this.fi===this.L.goalFloor&&(!this.stops||this.stopI>=this.stops.length)&&(e.near=!0,this.say("nurse",`There's ${this.L.dest}! In you go!`,"line"))}mixup(t){let e=this.nav;e.mixes=(e.mixes||0)+1,e.lastMix=this.t;let n=t.dir==="left"?"right":"left",s=["Erm\u2026 go\u2026","Ooh, it's\u2026 ","Hang on, it's\u2026","Wait, wait\u2026"][Math.random()*4|0];this.say("nurse",s,"tell"),this.emit("tell"),e.pending.push({t:.42,fn:()=>this.navCall(n,!0)});let r=[`No! MY ${n}! YOUR ${t.dir.toUpperCase()}!`,`${t.dir.toUpperCase()}! The other ${t.dir}! Sorry!`,`Not that ${n}! ${t.dir.toUpperCase()}!`,`Oh, my other ${t.dir}! ${t.dir.toUpperCase()}!`][Math.random()*4|0];e.pending.push({t:1.25,fn:()=>{this.say("nurse",r,"gag",{dir:t.dir}),this.emit("call",{dir:t.dir,gag:!0})}})}navCall(t,e=!1,n=4){let s={left:["LEFT!","Left here!","Hard left!","Left, left, left!"],right:["RIGHT!","Right here!","Hard right!","Right, right!"],straight:["Straight on!","Keep going!"],stop:["STOP!","Brakes!"]}[t],r=e?t==="left"?"LEFT!":"RIGHT!":s[Math.random()*s.length|0];this.nav.lastCall=this.t,this.say("nurse",r,"call",{dir:t}),this.emit("call",{dir:t,gag:e})}ping(t,e){this.pings.push({x:t,z:e,t:0,fi:this.fi}),this.emit("ping")}patientChatter(t){if(this.chatT=(this.chatT??9)-t,this.chatT<=0&&this.state==="play"){this.chatT=14+Math.random()*10;let e=a_[this.L.feature];this.say("patient",e[Math.random()*e.length|0],"chat")}}syncBed(t){let e=this.bed,n=this.bedObj;n.position.set(e.x,0,e.z),n.rotation.set(0,Math.PI-e.h,0);let s=e.speed(),[r,o]=e.right(),a=e.vx*r+e.vz*o;for(let h of n.userData.casters){let d=Math.atan2(-a-e.w*h.piv.position.z,Math.abs(s)>.05?s:.05)*.9;h.yaw=wn(h.yaw,Math.abs(s)+Math.abs(a)>.1?d:h.yaw,8,t),h.piv.rotation.y=-h.yaw,h.wh.rotation.x+=s*t/.075}let l=n.userData.iv;l&&(this.ivA=this.ivA||0,this.ivV=(this.ivV||0)+(-this.ivA*30-this.ivV*2)*t-(s-(this.lastSp??s))*.8,this.ivA+=this.ivV*t,l.rotation.x=this.ivA,l.rotation.z=e.w*.15);let c=t>0?(s-(this.lastSp??s))/t:0;this.lastSp=s,this.accel=c,this.view.scare=Math.max(0,(this.view.scare||0)-t*.8);let u=Math.max(this.view.scare,xe((Math.abs(s)-4)/3,0,1),xe(Math.abs(e.w)-1.2,0,1));this.view.update(t,{speed:s,lat:a+e.w*s*.3,bump:0,scared:u,speedDelta:c*t})}};function Lu(i,t){let e=i.ap||(i.ap={stuck:0,rev:0}),n=i.nav,s=i.bed.speed();if(e.rev>0)return e.rev-=t,{thr:-1,steer:-Math.sign(n.arrow||1)};let r=n.arrow||0;e.stuck=Math.abs(s)<.3&&i.state==="play"&&!(i.lift&&(i.lift.ride||i.lift.state==="moving"||i.lift.state==="opening"||i.lift.state==="reopenWait"))?e.stuck+t:0,e.stuck>1.6&&(e.stuck=0,e.rev=.9);let a=i.lift&&i.needUp()&&i.lift.car!==i.fi&&(n.distLeft??99)<7?0:Math.abs(r)<.5?1:Math.abs(r)<1.2?.45:.1;return i.esc&&i.esc.grab.length?(e.wt=(e.wt||0)+t,{thr:1,steer:Math.sin(e.wt*28)>0?1:-1,sprint:!0,action:e.wt%2<t}):{thr:a,steer:Math.max(-1,Math.min(1,r*2.4)),sprint:!1}}var Cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},l_=new Cs(-1,1,1,-1,0,1),Du=class extends ge{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},c_=new Du,hs=class{constructor(t){this._mesh=new G(c_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,l_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Pr=class extends kn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ge?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hi.clone(t.uniforms),this.material=new Ge({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wo=class extends kn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},dc=class extends kn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(Cr),this.copyPass.material.blending=ii,this.clock=new Co}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wo!==void 0&&(o instanceof Wo?n=!0:o instanceof dc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pc=class extends kn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var e0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ir=class i extends kn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,o,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Je(r,o,{type:xn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Je(r,o,{type:xn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=e0;this.highPassUniforms=Hi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ge({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hi.clone(Cr.uniforms),this.blendMaterial=new Ge({uniforms:this.copyUniforms,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,blending:pi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new mn,this._fsQuad=new hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ge({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ge({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ir.BlurDirectionX=new at(1,0);Ir.BlurDirectionY=new at(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var mc=class extends kn{constructor(){super(),this.uniforms=Hi.clone(Xo.uniforms),this.material=new To({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new hs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ki?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===al?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gc=class extends di{constructor(){super();let t=new Me;t.deleteAttribute("uv");let e=new jt({side:Ke}),n=new jt,s=new Rs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new G(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new hn(t,n,6),a=new Ce;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new G(t,Lr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new G(t,Lr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new G(t,Lr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new G(t,Lr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new G(t,Lr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new G(t,Lr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Lr(i){return new Ao({color:0,emissive:16777215,emissiveIntensity:i})}var h_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uAb:{value:0},uSlow:{value:0},uFade:{value:0},uFlash:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uVig, uAb, uSlow, uFade, uFlash; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime) * 43758.5453); }
  void main(){ vec2 c = vUv - 0.5; float r = dot(c,c);
    vec2 off = c * uAb * 0.018 * (0.3 + r * 3.0);
    vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
    float l = dot(col, vec3(0.299,0.587,0.114)); col = mix(col, vec3(l) * vec3(1.04,1.0,0.94) + (col - vec3(l)) * 0.35, uSlow * 0.55);
    col = pow(max(col, vec3(0.0)), vec3(1.07)) * vec3(1.07, 1.02, 0.95); // warm, a touch more contrast
    col *= 1.0 - uVig * smoothstep(0.08, 0.55, r) - uSlow * 0.25 * smoothstep(0.05, 0.4, r);
    col += (h(vUv * 913.0) - 0.5) * 0.018;
    col = mix(col, vec3(0.0), uFade); col += uFlash;
    gl_FragColor = vec4(col, 1.0); }`},xc=class{constructor(t){let e=new Os({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:location.search.includes("test")});e.outputColorSpace=ve,e.toneMapping=ki,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=$a,this.r=e,this.scene=new di,this.camera=new We(74,1,.05,180),this.quality=2,this.dpr=Math.min(window.devicePixelRatio||1,1.75);let n=new wr(e);this.scene.environment=n.fromScene(new gc,.04).texture,this.scene.environmentIntensity=.55;let s=new Ge({side:Ke,depthWrite:!1,uniforms:{sunDir:{value:new L},uNight:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vD; uniform vec3 sunDir; uniform float uNight; void main(){ float y = max(vD.y, -0.2); vec3 top = vec3(0.18,0.42,0.86), hor = vec3(0.78,0.88,0.97);
        vec3 c = mix(hor, top, pow(max(y,0.0), 0.55)); float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0,0.9,0.7) * (pow(s, 700.0) * 30.0 + pow(s, 12.0) * 0.35);
        float cl = sin(vD.x*9.0+vD.z*4.0)*sin(vD.z*7.0-vD.x*3.0); c = mix(c, vec3(1.0), smoothstep(0.55,0.95,cl) * smoothstep(0.05,0.25,y) * 0.35); c = mix(c * 1.6, vec3(0.012, 0.018, 0.045) + vec3(0.9, 0.92, 1.0) * pow(s, 900.0) * 6.0, uNight); gl_FragColor = vec4(c, 1.0); }`});this.skyM=s,this.sky=new G(new de(150,32,16),s),this.sky.frustumCulled=!1,this.scene.add(this.sky),this.hemi=new ss(15134719,11573888,.95),this.scene.add(this.hemi),this.sun=new rs(16770240,5),this.sunDir=new L(-.55,.62,.42).normalize(),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let r=this.sun.shadow.camera;r.left=r.bottom=-16,r.right=r.top=16,r.near=1,r.far=70,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),s.uniforms.sunDir.value.copy(this.sunDir),this.points=[];for(let c=0;c<7;c++){let u=new Rs(16774374,7,8.5,1.6);u.castShadow=!1,this.scene.add(u),this.points.push(u)}this.refl={rt:new Je(512,512,{type:xn}),cam:new We,mat:new Kt,on:!0,uniforms:null},this.refl.uniforms={tRefl:{value:this.refl.rt.texture},uReflMat:{value:this.refl.mat},uReflOn:{value:1}};let o=new fc(e,new Je(1,1,{type:xn,samples:4}));this.renderPass=new pc(this.scene,this.camera),o.addPass(this.renderPass),this.bloom=new Ir(new at(256,256),.32,.55,.92),o.addPass(this.bloom),this.fx=new Pr(h_),o.addPass(this.fx),o.addPass(new mc),this.comp=o;let a=new Te(.21,.28);this.paper=new hn(a,new jt({map:pp(),side:pe,roughness:.7}),260),this.paper.frustumCulled=!1,this.paper.castShadow=!0,this.conf=new hn(new Te(.05,.08),new jt({map:mp(),side:pe,roughness:.4,metalness:.3}),300),this.conf.frustumCulled=!1;let l=[16731501,16765503,3919532,5084927,16777215,13073919];for(let c=0;c<300;c++)this.conf.setColorAt(c,new It(l[c%l.length]));this.hair=new hn(new Te(.02,.12),new jt({color:7232074,side:pe,roughness:.6}),120),this.hair.frustumCulled=!1,this.scene.add(this.paper,this.conf,this.hair),this.beacon=new G(new sn(.45,.45,3,24,1,!0),new mn({color:6091007,transparent:!0,opacity:.35,side:pe,depthWrite:!1,blending:pi})),this.beacon.position.y=1.5,this.beaconRing=new G(new Ts(.45,.62,32),new mn({color:6091007,transparent:!0,opacity:.8,depthWrite:!1})),this.beaconRing.rotation.x=-Math.PI/2,this.beaconRing.position.y=.02,this.beaconG=new Rt,this.beaconG.add(this.beacon,this.beaconRing),this.beaconG.visible=!1,this.scene.add(this.beaconG),this.tmp=new Ce,this.ft=[],this.fps=60}patchFloor(t,e=1){if(t.userData.refl)return;t.userData.refl=!0;let n=this.refl.uniforms;t.onBeforeCompile=s=>{Object.assign(s.uniforms,n,{uReflK:{value:e}}),s.vertexShader=`uniform mat4 uReflMat; varying vec4 vReflUv;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vReflUv = uReflMat * (modelMatrix * vec4(transformed, 1.0));`),s.fragmentShader=`uniform sampler2D tRefl; uniform float uReflOn; uniform float uReflK; varying vec4 vReflUv;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
        if (uReflOn > 0.5) {
          vec2 ruv = vReflUv.xy / vReflUv.w + normal.xz * 0.025;
          float rr = clamp(roughnessFactor, 0.0, 1.0); float bl = 0.004 + rr * 0.02;
          vec3 rc = texture2D(tRefl, ruv).rgb * 0.36 + (texture2D(tRefl, ruv + vec2(bl, 0.0)).rgb + texture2D(tRefl, ruv - vec2(bl, 0.0)).rgb + texture2D(tRefl, ruv + vec2(0.0, bl)).rgb + texture2D(tRefl, ruv - vec2(0.0, bl)).rgb) * 0.16;
          float fres = 0.05 + 0.95 * pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 5.0);
          outgoingLight += rc * uReflK * (fres * 0.7 + 0.06) * (1.0 - rr * 0.75);
        }
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"refl"+e,t.needsUpdate=!0}buildOutside(t){this.outside&&(this.scene.remove(this.outside),Vi(this.outside));let e=new Rt,n=t.floors[0],s=n.W*1.2,r=n.H*1.2,o=new G(new Te(400,400),t.M.grass);o.rotation.x=-Math.PI/2,o.position.set(s/2,-.05,r/2),o.receiveShadow=!0;let a=o.material;a.map&&(a.map.repeat.set(80,80),a.map.wrapS=a.map.wrapT=Mn),e.add(o);let l=new G(new Te(s+8,3),new jt({color:13616821,roughness:.9}));l.rotation.x=-Math.PI/2,l.position.set(s/2,-.03,-2.5),e.add(l);let c=De(t.L.id*3+1);for(let h=0;h<46;h++){let d=h%4,f=c(),p,x,g=6+c()*22;d===0?(p=f*s,x=-g):d===1?(p=f*s,x=r+g):d===2?(p=-g,x=f*r):(p=s+g,x=f*r);let m=mu(t.M,h+t.L.id*50);m.position.set(p,0,x),m.scale.setScalar(.9+c()*.7),m.traverse(_=>{_.isMesh&&(_.castShadow=g<12)}),e.add(m)}let u=new G(new Me(40,14,16),new jt({color:15261906,roughness:.8}));u.position.set(s+50,7,r/2),e.add(u);for(let h=0;h<8;h++){let d=new G(new Me(2.4,1.6,.2),new jt({color:9417932,roughness:.1,metalness:.4}));d.position.set(s+30-.15,3+h%2*4,r/2-6+Math.floor(h/2)*4),d.rotation.y=Math.PI/2,e.add(d)}this.outside=e,this.scene.add(e)}setQuality(t){this.quality=t;let e=this.r,n=[.75,1,this.dpr][t];e.setPixelRatio(n),this.resize(this.w||800,this.h||600,this.vp),this.sun.shadow.mapSize.set(t===2?2048:1024,t===2?2048:1024),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.refl.on=t>0,this.refl.uniforms.uReflOn.value=t>0?1:0,this.bloom.enabled=t>0,this.points.forEach((s,r)=>s.visible=r<[3,5,7][t])}resize(t,e,n){this.w=t,this.h=e,this.vp=n||[0,0,t,e];let[,,s,r]=this.vp;this.r.setSize(t,e,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix();let o=this.r.getPixelRatio();this.comp.setPixelRatio(o),this.comp.setSize(s,r);let a=this.quality===2?.5:.35;this.refl.rt.setSize(Math.max(64,s*o*a|0),Math.max(64,r*o*a|0))}setNight(t){if(this.night=t,this.skyM.uniforms.uNight.value=t?1:0,this.hemi.intensity=t?.11:.95,this.hemi.color.setHex(t?6979512:15134719),this.hemi.groundColor.setHex(t?2761264:11573888),this.sun.intensity=t?.45:5,this.r.toneMappingExposure=t?.9:1,this.sun.color.setHex(t?10466559:16770240),this.scene.environmentIntensity=t?.12:.55,this.points.forEach((e,n)=>e.color.setHex(t?n===0?16732224:12111103:16774374)),this.game){let e=new Set;this.game.root.traverse(n=>{let s=n.material?[].concat(n.material):[];for(let r of s)if(!(e.has(r)||!r.emissive||r.emissiveIntensity===void 0)){if(e.add(r),r.userData.dayEI===void 0){if(!t||r.emissive.r+r.emissive.g+r.emissive.b<=.3)continue;r.userData.dayEI=r.emissiveIntensity}r.emissiveIntensity=r.userData.dayEI*(t?.3:1)}})}}attach(t){this.game&&this.scene.remove(this.game.root),this.game=t,this.scene.add(t.root),this.buildOutside(t),this.setNight(!!t.esc);for(let e of[t.M.vinyl,t.M.clinical,t.M.woodFloor,t.M.liftFloor])this.patchFloor(e,e===t.M.woodFloor?.55:1)}updateLights(t,e){let n=t.bed,s=new L(n.x,0,n.z);this.sun.position.copy(s).addScaledVector(this.sunDir,40),this.sun.target.position.copy(s);let o=t.F.panels.map(a=>[a,(a[0]-e.x)**2+(a[1]-e.z)**2]).sort((a,l)=>a[1]-l[1]);this.points.forEach((a,l)=>{let c=o[l];if(!c){a.intensity=0;return}if(a.position.set(c[0][0],2.75,c[0][1]),a.intensity=7*Math.min(1,Math.max(0,1-(Math.sqrt(c[1])-10)/6)),this.night){let u=performance.now()*.001,h=(c[0][0]*13.1+c[0][1]*7.7)%6.28,d=Math.sin(u*23+h)>.93?.15:.85+.15*Math.sin(u*3+h);a.intensity*=(l===0?.35+.4*Math.max(0,Math.sin(u*5)):.5)*d}})}updateParticles(t){let e=0,n=0,s=0,r=this.tmp;for(let o of t.particles){r.position.set(o.x,o.y,o.z),r.rotation.set(o.rx,o.ry,o.rz);let a=Math.min(1,o.life*2);r.scale.setScalar(a),r.updateMatrix(),o.kind==="paper"&&e<260?this.paper.setMatrixAt(e++,r.matrix):o.kind==="confetti"&&n<300?this.conf.setMatrixAt(n++,r.matrix):o.kind==="hair"&&s<120&&this.hair.setMatrixAt(s++,r.matrix)}this.paper.count=e,this.conf.count=n,this.hair.count=s,this.paper.instanceMatrix.needsUpdate=this.conf.instanceMatrix.needsUpdate=this.hair.instanceMatrix.needsUpdate=!0}renderReflection(t){if(!this.refl.on)return;let e=this.camera,n=this.refl.cam;e.updateMatrixWorld();let s=new L(0,1,0),r=new L().setFromMatrixPosition(e.matrixWorld);if(r.y<=.01)return;let o=new Kt().extractRotation(e.matrixWorld),a=r.clone().negate().reflect(s).negate();a.set(r.x,-r.y,r.z);let l=new L(0,0,-1).applyMatrix4(o).add(r),c=new L(l.x,-l.y,l.z);n.position.copy(a),n.up.set(0,1,0).applyMatrix4(o).reflect(s),n.lookAt(c),n.far=e.far,n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),this.refl.mat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let u=new Vn().setFromNormalAndCoplanarPoint(s,new L(0,0,0));u.applyMatrix4(n.matrixWorldInverse);let h=new he(u.normal.x,u.normal.y,u.normal.z,u.constant),d=n.projectionMatrix.elements,f=new he((Math.sign(h.x)+d[8])/d[0],(Math.sign(h.y)+d[9])/d[5],-1,(1+d[10])/d[14]);h.multiplyScalar(2/h.dot(f)),d[2]=h.x,d[6]=h.y,d[10]=h.z+1-.003,d[14]=h.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let p=[];for(let v of t.floors)for(let S of v.floorMeshes)S.visible&&(S.visible=!1,p.push(S));let x=[this.paper,this.conf,this.hair,this.beaconG],g=x.map(v=>v.visible);x.forEach(v=>v.visible=!1);let m=this.r,_=m.getRenderTarget(),y=m.shadowMap.autoUpdate;m.shadowMap.autoUpdate=!1,this.refl.uniforms.uReflOn.value=0,m.setRenderTarget(this.refl.rt),m.clear(),m.render(this.scene,n),m.setRenderTarget(_),this.refl.uniforms.uReflOn.value=1,m.shadowMap.autoUpdate=y,p.forEach(v=>v.visible=!0),x.forEach((v,S)=>v.visible=g[S])}render(t,e){this.updateParticles(t);let n=t.pings.filter(c=>c.fi===t.fi).slice(-1)[0];if(this.beaconG.visible=!!n,n){this.beaconG.position.set(n.x,0,n.z);let c=n.t%1;this.beaconRing.scale.setScalar(1+c*1.5),this.beaconRing.material.opacity=.9*(1-c),this.beacon.material.opacity=.3*Math.min(1,6-n.t)}this.fx.uniforms.uTime.value=performance.now()*.001%100;let s=this.r,[r,o,a,l]=this.vp;this.renderReflection(t),s.setViewport(r,o,a,l),s.setScissor(r,o,a,l),s.setScissorTest(this.vp[2]!==this.w),this.comp.render(e),s.setScissorTest(!1),this.ft.push(e),this.ft.length>90&&this.ft.shift()}};var vc=class{constructor(){this.ctx=null,this.on=!0,this.voice=!0,this.musicOn=!0,this.lastVoice=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=.8,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=.32,this.mus.connect(this.master);let n=e.sampleRate*1.6,s=e.createBuffer(2,n,e.sampleRate);for(let f=0;f<2;f++){let p=s.getChannelData(f);for(let x=0;x<n;x++)p[x]=(Math.random()*2-1)*Math.pow(1-x/n,3.2)}this.verb=e.createConvolver(),this.verb.buffer=s;let r=e.createGain();r.gain.value=.22,this.verb.connect(r),r.connect(this.master),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let f=0;f<o.length;f++)o[f]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=180,l.Q.value=.7;let c=e.createGain();c.gain.value=0,a.connect(l),l.connect(c),c.connect(this.sfx),a.start(),this.roll={g:c,f:l};let u=e.createOscillator();u.type="sawtooth",u.frequency.value=60;let h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=200;let d=e.createGain();d.gain.value=.006,u.connect(h),h.connect(d),d.connect(this.sfx),u.start(),this.beat=0,this.nextBeat=e.currentTime+.1,this.song="main"}get t(){return this.ctx?this.ctx.currentTime:0}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}noise(t,e,n,s,r,o="bandpass",a=.3){let l=this.ctx,c=l.createBufferSource();c.buffer=this.noiseBuf;let u=l.createBiquadFilter();u.type=o,u.frequency.value=n,u.Q.value=s;let h=l.createGain();if(c.connect(u),u.connect(h),h.connect(this.sfx),a){let d=l.createGain();d.gain.value=a,h.connect(d),d.connect(this.verb)}return this.env(h,t,.004,r,e),c.start(t,Math.random()),c.stop(t+e+.1),u}tone(t,e,n,s,r="sine",o=this.sfx,a=0,l=.2){let c=this.ctx,u=c.createOscillator();u.type=r,u.frequency.setValueAtTime(e,t),a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,e*a),t+n);let h=c.createGain();if(u.connect(h),h.connect(o),l){let d=c.createGain();d.gain.value=l,h.connect(d),d.connect(this.verb)}return this.env(h,t,.006,s,n),u.start(t),u.stop(t+n+.05),u}thump(t,e){this.tone(t,110,.25,.5*e,"sine",this.sfx,.4,.1),this.noise(t,.18,900,.8,.35*e,"lowpass")}play(t,e={}){if(!this.ctx||!this.on)return;let n=this.t,s=Math.min(1,(e.power||2)/6);switch(t){case"bump":this.thump(n,.4+s),this.noise(n+.01,.12,3200,2,.12*s);break;case"crash":this.thump(n,.3+s*.6),this.noise(n,.35,e.light>1?2400:1200,1.2,.3+s*.3);for(let r=0;r<3;r++)this.noise(n+.08+r*.07+Math.random()*.05,.08,3e3+Math.random()*3e3,4,.12);break;case"burst":this.thump(n,1.3),this.noise(n,.6,700,.6,.6,"lowpass",.6),this.noise(n+.05,1.4,5200,1.5,.18,"bandpass",.5),this.tone(n,70,.6,.5,"sine",this.sfx,.5);break;case"doorpush":this.noise(n,.25,500,1,.18,"lowpass"),this.tone(n+.02,180,.12,.08,"triangle",this.sfx,.7);break;case"grabbed":this.thump(n,.5),this.noise(n,.12,700,.8,.2);break;case"shaken":this.thump(n,.9),this.noise(n,.25,1800,1,.3);break;case"bedpan":this.noise(n,.08,3e3,.8,.25),this.noise(n+.12,.3,2400,1.2,.35);break;case"domino":this.thump(n,.7),this.noise(n+.08,.18,1200,.9,.25);break;case"hitPerson":this.thump(n,.8),this.noise(n,.2,1500,1,.3);break;case"nudge":this.noise(n,.08,800,1,.12,"lowpass");break;case"ding":this.tone(n,1318.5,1.2,.18,"sine",this.sfx,0,.5),this.tone(n+.28,1046.5,1.6,.18,"sine",this.sfx,0,.5);break;case"bonk":this.tone(n,160,.3,.4,"sine",this.sfx,.5,.2),this.noise(n,.15,2e3,3,.2);break;case"liftmove":this.noise(n,2.4,90,.5,.12,"lowpass",0),this.muzak(n);break;case"scrape":this.noise(n,.5,3800,3,.2,"bandpass",.2);break;case"ping":this.tone(n,1760,.25,.15,"sine"),this.tone(n+.09,2349,.3,.12,"sine");break;case"eject":this.tone(n,300,.9,.18,"triangle",this.sfx,2.4,.4),this.noise(n,.8,1800,.7,.15,"bandpass",.3);break;case"land":this.thump(n,1),this.tone(n,523,.15,.12,"square",this.sfx,1,.1),this.tone(n+.12,784,.3,.12,"square",this.sfx,1,.1);break;case"shout":break;case"go":[523,659,784,1046].forEach((r,o)=>this.tone(n+o*.08,r,.25,.12,"square",this.sfx,1,.2));break;case"count":this.tone(n,660,.15,.15,"square",this.sfx,1,.1);break;case"finish":[523,659,784,1046,784,1046].forEach((r,o)=>this.tone(n+o*.11,r,.35,.13,"square",this.sfx,1,.3));break;case"star":this.tone(n,1568,.4,.14,"triangle",this.sfx,1,.4);break;case"wedding":this.noise(n,.4,1200,2,.4,"bandpass",.2),this.bridal(n+.6);break;case"cheer":for(let r=0;r<26;r++)this.noise(n+Math.random()*1.2,.5+Math.random()*.6,900+Math.random()*1600,6,.06,"bandpass",.5);for(let r=0;r<18;r++)this.noise(n+Math.random()*1.6,.03,2500,1,.12,"highpass",.2);break;case"gasp":for(let r=0;r<8;r++)this.noise(n+Math.random()*.15,.5,1400+Math.random()*900,8,.05,"bandpass",.5);break;case"click":this.tone(n,900,.04,.08,"square",this.sfx,1,0);break}}setRoll(t,e){if(!this.ctx)return;let n=Math.min(1,Math.abs(t)/7);this.roll.g.gain.setTargetAtTime(this.on?n*.32+e*.1:0,this.t,.06),this.roll.f.frequency.setTargetAtTime(140+n*520,this.t,.1)}organ(t,e,n,s=.06){for(let[r,o]of[[1,1],[2,.5],[3,.25],[4,.2],[.5,.35]])this.tone(t,e*r,n,s*o,"sine",this.mus,0,.7)}bridal(t){let e={G4:392,C5:523.25,D5:587.33,B4:493.88,F5:698.46,E5:659.25,A4:440},n=.62,s=[["G4",1],["C5",.75],["C5",.25],["C5",2],["G4",1],["D5",.75],["B4",.25],["C5",2],["G4",1],["C5",.75],["F5",.25],["F5",1],["E5",.75],["D5",.25],["C5",.75],["B4",.25],["C5",.75],["D5",.25],["C5",2]],r=t;for(let[o,a]of s)this.organ(r,e[o],a*n*.95,.05),r+=a*n;for(let[o,a,l]of[[130.8,0,4],[98,4,4],[130.8,8,4],[98,12,3]])this.organ(t+a*n,o,l*n,.035);this.songPause=r}muzak(t){let e=[[220,261.6,329.6,392],[196,246.9,293.7,349.2]];for(let n=0;n<4;n++){let s=e[n%2];for(let r of s)this.tone(t+n*.6,r,.5,.018,"triangle",this.mus,1,.4);this.tone(t+n*.6+.3,s[0]/2,.25,.05,"sine",this.mus,1,.1)}this.songPause=t+2.6}tick(t,e){if(!this.ctx||!this.musicOn||!e)return;let n=this.ctx,s=128,r=60/s/2;for(;this.nextBeat<n.currentTime+.25;){let o=this.nextBeat,a=this.beat;if(this.nextBeat+=r,this.beat++,this.songPause&&o<this.songPause)continue;let l=Math.floor(a/8)%4,c=a%8,h=[261.63,220,174.61,196][l];if(c%4===0&&this.tone(o,120,.18,.5,"sine",this.mus,.35,0),c===4&&this.noise(o,.16,1800,.7,.22,"bandpass",.3),(t>.2||c%2===0)&&this.noise(o,.04,8e3,1,.05+t*.04,"highpass",0),(c===0||c===3||c===6)&&this.tone(o,h/2,.22,.2,"triangle",this.mus,1,0),c===2||c===6)for(let d of[1,1.26,1.5])this.tone(o,h*d,.14,.03,"square",this.mus,1,.3);if(t>.45){let d=[0,2,4,7,9,7,4,2],f=h*2*Math.pow(2,d[(a+l)%8]/12);c%2===1&&this.tone(o,f,.12,.03,"sawtooth",this.mus,1,.3)}}}say(t,e="nurse",n=!1){if(!this.voice||!window.speechSynthesis)return;let s=performance.now();if(!(!n&&s-this.lastVoice<1200)){this.lastVoice=s;try{let r=new SpeechSynthesisUtterance(t.replace(/[A-Z]{2,}/g,c=>c[0]+c.slice(1).toLowerCase())),a=speechSynthesis.getVoices().filter(c=>/^en/i.test(c.lang)),l=e==="nurse"?a.find(c=>/GB|UK|female|Serena|Kate|Libby|Sonia|Martha/i.test(c.name+c.lang)):a.find(c=>/male|Daniel|Arthur|Ryan|George/i.test(c.name));(l||a[0])&&(r.voice=l||a[0]),r.rate=e==="nurse"?n?1.25:1.1:1.05,r.pitch=e==="nurse"?1.15:.9,r.volume=.9,n&&speechSynthesis.cancel(),speechSynthesis.speak(r)}catch{}}}};var ht=i=>document.getElementById(i),Ae=1.2,Rn={get(i,t){try{let e=localStorage.getItem("lnml_"+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("lnml_"+i,JSON.stringify(t))}catch{}}},yc=Rn.get("best",{}),Nr=Rn.get("chaos",{}),Jn=Rn.get("shift",{saved:0,score:0}),Ft=new vc;Ft.on=Rn.get("sound",!0);Ft.voice=Rn.get("voice",!0);var u_=matchMedia("(pointer: coarse)").matches;u_&&document.body.classList.add("touch");var Yo=!1,ue,ds,K=null,Fe="solo",wi="loading",qo=0,Kn=!1,re=!0;var Sc=!1;function Pe(i){for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);wi=i||"play",document.body.classList.toggle("playing",!i),ht("bPause").style.display=i?"none":"",ht("bMap").style.display=i||Fe==="duo"?"none":"",i&&qu(!1)}var wc=!1;function qu(i){wc=i,document.body.classList.toggle("bigmap",i),ht("bMap").textContent=i?"Close map (Tab)":"Map (Tab)",requestAnimationFrame(Qu)}var n0=document.querySelector("#loading .bar i");Pe("loading");var d_=["floors","wood","walls","materials"],i0=0;setTimeout(()=>{try{ue=new xc(ht("c")),sp(ue.r.capabilities.getMaxAnisotropy()),ds=bp(i=>{i0++,n0.style.width=i0/d_.length*70+"%"}),window.addEventListener("resize",Fr),Fr(),ue.setQuality(Rn.get("quality",2)),f_(),n0.style.width="90%",Ti(),Pe("title"),requestAnimationFrame(v0)}catch(i){let t=ht("err");t.style.display="block",t.textContent+="Startup failed: "+(i.stack||i.message)+`
`}},60);function Fr(){if(!ue)return;let i=ht("stage"),t=i.clientWidth,e=i.clientHeight;ue.resize(t,e),Qu()}var Ws,li,Xs,_c;function f_(){let i=ht("portrait");Ws=new Os({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Ws.outputColorSpace=ve,Ws.toneMapping=ki,Ws.setPixelRatio(1),Xs=new di,Xs.add(new ss(16777215,8952234,1.6));let t=new rs(16773344,2.4);t.position.set(1,2,2),Xs.add(t);let e=cs(4242,"scrubs");Object.assign(e,{sex:"f",height:1.62,hair:"bun",quirk:"glasses",glasses:!0,hat:!0,scrub:[40,120,160],hairCol:9063210,skin:[.86,.66,.52],age:.5}),li=new Ei(ds,e),Xs.add(li.root),li.pose(.016),li.root.updateMatrixWorld(!0);let n=li.J.head.getWorldPosition(new L);_c=new We(30,1,.05,10),_c.position.set(.12,n.y+.1,.62),_c.lookAt(0,n.y+.06,0);let s=document.createElement("canvas");s.width=220,s.height=220;let r=new Os({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});r.outputColorSpace=ve,r.toneMapping=ki,window.__cards=Gi.map(o=>{let a=new di;a.add(new ss(16777215,10070715,1.5));let l=new rs(16773344,2.6);l.position.set(1.5,2.5,2),a.add(l);let c=cs(o.id*13+5,"gown");Object.assign(c,{sex:o.feature==="hair"?"f":"m",skin:o.skin,quirk:"none",glasses:o.feature==="hair",beard:!1,hair:o.feature==="hair"?"beehive":"short",outfit:o.feature==="nose"?"groom":"gown",build:o.feature==="belly"?.9:.5,age:o.age>60?.9:.3}),o.feature==="hair"&&(c.hairCol=7232074);let u=new Ei(ds,c);lc(ds,u,o.feature),a.add(u.root),u.state="idle",u.pose(.016);let h=u.J;o.feature==="cast"&&(h.hipR.rotation.x=-1.25,h.shL.rotation.z=.6,h.shR.rotation.z=-.6),o.feature==="thumb"&&(h.shL.rotation.set(-.3,0,2.5),h.elL.rotation.x=-.4),o.feature==="nose"&&(h.shR.rotation.set(-.6,0,-.2),h.elR.rotation.x=-1.4),o.feature==="belly"&&(h.shL.rotation.z=.5,h.shR.rotation.z=-.5),u.root.rotation.y=.45,u.root.updateMatrixWorld(!0);let d=new Dn().setFromObject(u.root),f=d.getCenter(new L),p=d.getSize(new L),x=new We(30,1,.1,30),g=Math.max(p.y,p.x*1.1)*.5/Math.tan(15*Math.PI/180)*1.12;return x.position.set(f.x+.25,f.y+.1,f.z+g),x.lookAt(f),r.setClearColor(0,0),r.render(a,x),s.toDataURL("image/png")}),r.dispose()}function p_(i,t){!li||!Ws||(li.mouth=t?Math.max(li.mouth,.35+Math.abs(Math.sin(performance.now()*.025))*.5):li.mouth,li.headYaw=Math.sin(performance.now()*7e-4)*.25,li.pose(i),Ws.setClearColor(12375786,1),Ws.render(Xs,_c))}var Tc=new Set,Nu=[];addEventListener("keydown",i=>{Tc.add(i.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),(i.code==="Escape"||i.code==="KeyP")&&K&&!re&&wi==="play"&&Ac(),Ft.start()});addEventListener("keyup",i=>Tc.delete(i.code));addEventListener("blur",()=>Tc.clear());var Vs={l:0,r:0,g:0,b:0,a:0};for(let[i,t]of[["tl","l"],["tr","r"],["tg","g"],["tb2","b"],["ta","a"]]){let e=ht(i);e.addEventListener("pointerdown",n=>{Vs[t]=1,e.setPointerCapture(n.pointerId),Ft.start()});for(let n of["pointerup","pointercancel"])e.addEventListener(n,()=>Vs[t]=0)}function m_(){let i=r=>Tc.has(r),t=0,e=0,n=i("ShiftLeft")||i("ShiftRight");(i("KeyW")||i("ArrowUp"))&&(t+=1),(i("KeyS")||i("ArrowDown")||i("Space"))&&(t-=1),(i("KeyA")||i("ArrowLeft"))&&(e-=1),(i("KeyD")||i("ArrowRight"))&&(e+=1),t+=Vs.g-Vs.b,e+=Vs.r-Vs.l,Nu=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];for(let r of Nu){let o=r.axes[0]||0;Math.abs(o)>.15&&(e+=o);let a=r.buttons[7]?.value||0,l=r.buttons[6]?.value||0;t+=a-l,r.buttons[0]?.pressed&&(t+=1),r.buttons[1]?.pressed&&(t-=1),(r.buttons[5]?.pressed||r.buttons[10]?.pressed)&&(n=!0),r.buttons[9]?.pressed&&!r._st&&K&&!re&&Ac(),r._st=r.buttons[9]?.pressed}let s=i("KeyE")||i("KeyQ")||Vs.a;for(let r of Nu)(r.buttons[2]?.pressed||r.buttons[3]?.pressed)&&(s=!0);return{thr:xe(t,-1,1),steer:xe(e,-1,1),sprint:n,action:s}}ht("b1p").onclick=()=>{Ft.start(),Ft.play("click"),Fe="solo",ae=null,zr()};ht("b2p").onclick=()=>{Ft.start(),Ft.play("click"),Fe="duo",ae=null,zr()};ht("bhow").onclick=()=>{Ft.start(),Pe("how")};ht("bhowok").onclick=()=>Pe("title");ht("bback").onclick=()=>Pe("title");ht("besc").onclick=()=>{Ft.start(),Ft.play("click"),f0()};ht("bshift").onclick=()=>{Ft.start(),Ft.play("click"),Fe="solo",ae=null,Hr()};var ae=null,$e={level:0,patient:-1,mix:"normal",clock:"run"};function Mc(i,t,e){for(let n of ht(i).querySelectorAll("button"))n.classList.toggle("on",n.dataset.v===String(t)),n.onclick=()=>{Ft.play("click"),e(n.dataset.v),Mc(i,n.dataset.v,e),c0()}}function c0(){let i=$e.level==="shift";ht("tPatient").disabled=i||$e.level==="escape",ht("tPatient").disabled=i;for(let t of ht("tClock").querySelectorAll("button"))t.disabled=!i}function kr(){ht("tLevel").innerHTML=Gi.map((i,t)=>`<button data-v="${t}">${t+1}. ${i.dest}</button>`).join("")+'<button data-v="shift">Night shift</button><button data-v="escape">Escape</button>',ht("tPatient").innerHTML=`<option value="-1">The level's own patient</option>`+Rr.map((i,t)=>`<option value="${t}">${i[0]}, ${i[3]} (${{cast:"leg cast",belly:"hot-dog belly",hair:"beehive",thumb:"giant thumb",nose:"broken nose, groom"}[i[2]]})</option>`).join(""),ht("tPatient").value=String($e.patient),ht("tPatient").onchange=()=>{$e.patient=+ht("tPatient").value},Mc("tLevel",$e.level,i=>{$e.level=i==="shift"||i==="escape"?i:+i}),Mc("tMix",$e.mix,i=>{$e.mix=i}),Mc("tClock",$e.clock,i=>{$e.clock=i}),c0(),Pe("testlab")}function h0(){Fe="solo",ae={mix:$e.mix,freeze:$e.clock==="freeze",patient:$e.patient>=0&&$e.level!=="shift"&&$e.level!=="escape"?Rr[$e.patient]:null,forceMix:!1},$e.level==="shift"?Hr():$e.level==="escape"?qs():Br($e.level)}ht("btest").onclick=()=>{Ft.start(),Ft.play("click"),kr()};ht("tback").onclick=()=>{Ft.play("click"),ae=null,Pe("title")};ht("tgo").onclick=()=>{Ft.start(),Ft.play("click"),h0()};addEventListener("keydown",i=>{!ae||!K||re||wi!=="play"||K.state!=="play"||!K.test||(i.code==="KeyM"&&(K.test.forceMix=!0,Yu("Mixup on the next turn")),i.code==="KeyF"&&!K.eject&&K.cam==="fp"&&(K.ejectCool=0,K.startEject(7)))});var zu=0;function Yu(i){let t=ht("testPill");t.textContent=i?"TEST \xB7 "+i:"TEST \xB7 M mixup \xB7 F flip",zu=i?2.5:0}ht("bresume").onclick=()=>Ac();ht("brestart").onclick=()=>{Kn=!1,ae&&(ae.forceMix=!1),Yo?qs():Sc?Hr():Br(qo)};ht("bmenu").onclick=()=>{Kn=!1,Ti(),ae?kr():zr()};ht("bPause").onclick=()=>Ac();ht("bMap").onclick=()=>{Ft.play("click"),qu(!wc)};addEventListener("keydown",i=>{i.code==="Tab"&&wi==="play"&&K&&!re&&Fe!=="duo"&&(i.preventDefault(),qu(!wc))});var $u=()=>{ht("bSound").textContent=Ft.on?"Sound on":"Sound off",ht("bVoice").textContent=Ft.voice?"Voice on":"Voice off"};ht("bSound").onclick=()=>{Ft.start(),Ft.on=!Ft.on,Ft.musicOn=Ft.on,Ft.master&&(Ft.master.gain.value=Ft.on?.8:0),Rn.set("sound",Ft.on),$u()};ht("bVoice").onclick=()=>{Ft.voice=!Ft.voice,Rn.set("voice",Ft.voice),!Ft.voice&&window.speechSynthesis&&speechSynthesis.cancel(),$u()};$u();function Ac(){Kn=!Kn,Kn?(Pe("pause"),window.speechSynthesis&&speechSynthesis.cancel()):Pe(null)}function Ec(i){return[0,1,2].map(t=>`<span class="${t<i?"":"off"}">\u2605</span>`).join("")}function zr(){let i=ht("cards");i.innerHTML="",Gi.forEach((n,s)=>{let r=document.createElement("button");r.className="card",r.innerHTML=`<div class="pic"><img alt="" src="${window.__cards?.[s]||""}"></div><div class="tx"><div class="n">Patient ${s+1}</div><h4>${n.patient}, ${n.title.replace("The ","the ")}</h4><p>${n.story}</p><div class="to">To: ${n.dest}${n.lift?", floor 2":""}</div><div class="stars" title="Speed stars">${Ec(yc[n.id]||0)}<span class="lbl">speed</span></div><div class="stars chaos" title="Chaos stars">${Ec(Nr[n.id]?.stars||0)}<span class="lbl">chaos${Nr[n.id]?" "+Nr[n.id].pts:""}</span></div></div>`,r.onclick=()=>{Ft.play("click"),Br(s)},i.appendChild(r)});let t=document.createElement("button");t.className="card night",t.innerHTML=`<div class="pic"><div class="moon">\u263E</div></div><div class="tx"><div class="n">Endless</div><h4>Night shift</h4><p>One patient after another, all over the hospital. Every delivery adds time to the clock.</p><div class="to">Best: ${Jn.saved} delivered</div><div class="stars" style="font-size:14px;color:#4b5d6c">${Jn.score?"Top score "+Jn.score:"Not played yet"}</div></div>`,t.onclick=()=>{Ft.play("click"),Hr()},i.appendChild(t);let e=document.createElement("button");e.className="card night esc",e.innerHTML=`<div class="pic"><div class="moon">\u271A</div></div><div class="tx"><div class="n">With friends</div><h4>Escape from St. Scalpel's</h4><p>Dr. Krank wants to operate, and you don't need it. Grab the keycards and wheel out while his staff try to stop you.</p><div class="to">Best: ${Si.time?Si.time.toFixed(1)+"s escape":"not out yet"}</div></div>`,e.onclick=()=>{Ft.play("click"),qs()},i.appendChild(e),Pe("levels")}function Rc(i){K&&x_(K),K=i,ue.attach(i),d0(),i.lodList=[],i.root.traverse(t=>{t.userData.lod&&i.lodList.push(t)}),u0=0,ue.r.compile(ue.scene,ue.camera),S_(),Dr=null,Ue.init=!1}var u0=0,s0=new L;function g_(i){if(!K||!K.lodList||!i&&u0++%5)return;let t=ue.camera.position;for(let e of K.lodList){e.getWorldPosition(s0);let n=s0.distanceTo(t),[s,r]=e.userData.lod;if(!r){let a=n<5.5?!0:n>6.5?!1:e.visible;e.visible!==a&&(e.visible=a);continue}let o=n<5.5?s:n>6.5?r:e.geometry;e.geometry!==o&&(e.geometry=o)}}var Uu=new Set;function r0(i,t){i.traverse(e=>{let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n){t.add(s);for(let r in s){let o=s[r];o&&o.isTexture&&t.add(o)}}})}function d0(){if(!ue)return;let i=new Set;r0(ue.scene,i),Xs&&r0(Xs,i);for(let t of Uu)i.has(t)||(t.dispose(),Uu.delete(t));for(let t of i)!t.isRenderTargetTexture&&t!==ue.scene.environment&&t!==ue.scene.background&&Uu.add(t)}function x_(i){ue.scene.remove(i.root),Vi(i.root)}function Ti(){re=!0,Yo=!1,document.body.classList.remove("duo","esc"),Fr(),Rc(new Gs(Gi[1],ds,{mode:"solo"})),K.state="play",K.showFull(!1),K.cam="fp";for(let i of["top","guide","nurse","mini"])ht(i).style.display="none"}function Br(i){qo=i,re=!1,Sc=!1,Yo=!1,document.body.classList.remove("esc"),Kn=!1,document.body.classList.toggle("duo",Fe==="duo"),Fr();let t=Gi[i];for(let e of["top","guide","nurse","mini"])ht(e).style.display="none";for(let e of["nurseSay","patientSay","call","flash"])ht(e).classList.remove("on");ht("count").textContent="",Or=0,ht("loading").querySelector("div").textContent="Wheeling "+t.patient+" in\u2026",Pe("loading"),setTimeout(()=>{Rc(new Gs(t,ds,{mode:Fe,test:ae?{...ae}:null})),K.introHold=!0;let e=K.L;ht("dest").textContent="TO "+t.dest.toUpperCase()+(t.lift?" \xB7 FLOOR 2":""),ht("par").textContent="par "+K.par+"s",Zu(),ht("introPanel").innerHTML=`<div style="display:flex;gap:18px;align-items:center;text-align:left">${e.patient===t.patient?`<img src="${window.__cards?.[i]||""}" alt="" style="width:150px;height:150px;border-radius:20px;background:#e6f1fa">`:""}<div><div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${ae?"Test run, not saved \xB7 level "+(i+1):"Patient "+(i+1)+" of 5"}</div><h2 style="margin:2px 0 6px">${e.patient}, ${e.age}</h2><div style="color:#4b5d6c;font-size:15px">${e.patient===t.patient?t.story:"Standing in for "+t.patient+" on this route."}</div></div></div>
      <div style="margin:18px 0 6px;font-size:20px;font-weight:900">Get ${e.patient} to <span style="color:#0a5cad">${t.dest}</span>${t.lift?" on floor 2":""}.</div>${K.stops?`<div style="color:#14212e;font-size:14px;margin-bottom:8px">On the way, ${K.stops.length} errands: ${K.stops.map(n=>n.name).join(", ")}. Follow the green column.</div>`:""}
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">${Fe==="duo"?"Driver: WASD or a gamepad. Navigator: the map on the right.":"WASD or arrow keys to push and steer. Shift to run. Nurse Dot calls the turns."} Par time ${K.par} seconds.</div>
      <button class="btn" id="bgo">Let's go!</button>`,Pe("intro"),ht("bgo").onclick=()=>{Ft.start(),Pe(null),K.introHold=!1,K.introT=0,Ju()}},30)}var Si=Rn.get("esc",{time:0});function f0(){ht("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#b3261e;letter-spacing:.1em;text-transform:uppercase">Night mode</div><h2>Escape from St. Scalpel's</h2>
    <div style="color:#4b5d6c;margin:6px 0 14px">Dr. Krank and his orderlies want to keep you in for an operation you don't need. Grab every keycard, then wheel out of the exit. Anyone who grabs the bed rail slows you down: wiggle left and right or hit them with a bedpan (E) to shake them off. Ram them at speed and they go flying.</div>
    <div style="color:#14212e;font-size:14px;margin-bottom:14px"><b>1 player:</b> Nurse Dot guides you over the radio. <b>With a friend:</b> one drives, one reads the map, calls turns and throws bedpans. Swap seats between runs and race each other's escape times.</div>
    <div class="btns"><button class="btn" id="esc1">1 Player</button><button class="btn blue" id="esc2">2 Players, same screen</button><button class="btn ghost" id="escBack">Back</button></div>`,Pe("intro"),ht("esc1").onclick=()=>{Ft.play("click"),Fe="solo",ae=null,qs()},ht("esc2").onclick=()=>{Ft.play("click"),Fe="duo",ae=null,qs()},ht("escBack").onclick=()=>{Ft.play("click"),Ti(),Pe("title")}}function qs(){re=!1,Kn=!1,Sc=!1,Yo=!0,document.body.classList.add("esc"),document.body.classList.toggle("duo",Fe==="duo"),Fr();let i=Gi[3];for(let t of["top","guide","nurse","mini"])ht(t).style.display="none";for(let t of["nurseSay","patientSay","call","flash"])ht(t).classList.remove("on");ht("count").textContent="",Or=0,ht("loading").querySelector("div").textContent="The lights are going out at St. Scalpel's\u2026",Pe("loading"),setTimeout(()=>{Rc(new Gs(i,ds,{mode:Fe,escape:!0,test:ae?{...ae}:null})),K.introHold=!0,Zu(),p0(),ht("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#b3261e;letter-spacing:.1em;text-transform:uppercase">${ae?"Test run, not saved":"Night mode"}</div><h2>Escape from St. Scalpel's</h2>
      <div style="margin:10px 0 6px;font-size:20px;font-weight:900">Grab ${K.stops?K.stops.length:4} keycards, then find the exit.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">${Fe==="duo"?"Driver: WASD, Shift to run, wiggle A and D to shake off grabbers. Navigator: the map, the turn buttons and the BEDPAN button.":"WASD to push and steer, Shift to run. Wiggle A and D to shake off anyone grabbing the bed. E throws a bedpan. Tab shows the map."}${Si.time?" Your best escape: "+Si.time.toFixed(1)+"s.":""}</div>
      <button class="btn" id="bgo">Make a run for it</button>`,Pe("intro"),ht("bgo").onclick=()=>{Ft.start(),Pe(null),K.introHold=!1,K.introT=0,Ju()}},30)}function p0(){if(!K||!K.esc)return;let i=K.esc,t=i.grab.length?`GRABBED! WIGGLE! ${Math.round(i.caught)}%`:i.caught>1?`CAUGHT ${Math.round(i.caught)}%`:i.bedpanT>0?"BEDPAN RELOADING":"BEDPAN READY (E)",e=ht("par");e.textContent!==t&&(e.textContent=t),e.classList.toggle("alarm",i.grab.length>0)}function v_(i){if(!K||re)return;let t=i.escaped&&!ae&&(!Si.time||i.time<Si.time);t&&(Si={time:i.time},Rn.set("esc",Si));let e=i.stats;ht("resultPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:${i.escaped?"#0a7a4a":"#b3261e"};letter-spacing:.1em;text-transform:uppercase">${i.escaped?"Escaped"+(t?", new best!":""):"Caught"}${ae?", test run, not saved":""}</div><h2>${i.escaped?"You got out of St. Scalpel's!":"Dr. Krank got you. Back to bed."}</h2>
   <div style="color:#4b5d6c">${i.escaped?"The night air never smelled so good.":`You had ${i.keys} of ${i.nKeys} keycards. So close.`}</div>
   <div class="duel"><div><div class="big">${i.time.toFixed(1)}s</div><div class="sub">${i.escaped?"Escape time"+(Si.time?", best "+Si.time.toFixed(1)+"s":""):"Time on the run"}</div></div><div class="ch"><div class="big">${i.chaos}</div><div class="sub">Chaos${i.maxChain>1?", best combo \xD7"+Math.min(5,1+(i.maxChain-1)*.5):""}</div></div></div>
   <div class="stats"><div><b>${e.people}</b>people sent flying</div><div><b>${e.doors}</b>double doors burst</div><div><b>${e.props}</b>things knocked flying</div><div><b>${i.keys}/${i.nKeys}</b>keycards</div></div>
   <div class="btns"><button class="btn ghost" id="rdone">${ae?"Test mode":"Main menu"}</button><button class="btn" id="rretry">${i.escaped?"Escape again":"Try again"}</button></div>`,Pe("result"),Ft.play("star"),ht("rretry").onclick=()=>qs(),ht("rdone").onclick=()=>{Ti(),ae?kr():Pe("title")}}function Hr(){re=!1,Kn=!1,Sc=!0,Yo=!1,document.body.classList.remove("esc"),document.body.classList.toggle("duo",Fe==="duo"),Fr();let i=Gi[Math.random()<.5?1:3];for(let t of["top","guide","nurse","mini"])ht(t).style.display="none";for(let t of["nurseSay","patientSay","call","flash"])ht(t).classList.remove("on");ht("count").textContent="",Or=0,ht("loading").querySelector("div").textContent="Clocking on for the night shift\u2026",Pe("loading"),setTimeout(()=>{Rc(new Gs(i,ds,{mode:Fe,shift:!0,test:ae?{...ae}:null})),K.introHold=!0,m0();{let t=K.prewarmGroup();t.position.set(K.bed.x,-50,K.bed.z),ue.scene.add(t),ue.r.compile(ue.scene,ue.camera),ue.scene.remove(t),Vi(t)}ht("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${ae?"Test run, not saved"+(ae.freeze?" \xB7 clock frozen":""):"Endless"}</div><h2>Night shift</h2>
      <div style="color:#4b5d6c;margin:6px 0 14px">Get each patient to their department before the clock runs out. Every delivery adds time. Chaos scores points, but it costs you seconds.</div>
      <div style="margin:0 0 6px;font-size:20px;font-weight:900">First up: ${K.L.patient} to <span style="color:#0a5cad">${K.L.dest}</span>.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">Follow the green light. ${Jn.saved?"Your best is "+Jn.saved+" delivered.":""}</div>
      <button class="btn" id="bgo">Clock on</button>`,Pe("intro"),ht("bgo").onclick=()=>{Ft.start(),Pe(null),K.introHold=!1,K.introT=0,Ju()}},30)}function Zu(){let i=K.stopLabel();i&&(ht("dest").textContent=i)}function m0(){ht("dest").textContent="TO "+K.L.dest.toUpperCase()+" \xB7 "+K.L.patient,ht("par").textContent=K.shift.saved+" delivered"}function Ju(){ht("testPill").style.display=ae?"":"none",Yu(),ht("chaos").firstChild.nodeValue="0",ht("combo").style.display="none",ht("pops").innerHTML="",Ku=0;for(let i of["top","nurse"])ht(i).style.display="";ht("guide").style.display=Fe==="solo"?"":"none",ht("mini").style.display=Fe==="solo"?"":"none"}var Hu=0,Gu=0,Vu=0,Wu=0,Xu=0,o0={left:'<svg viewBox="0 0 10 10"><path d="M9 4H4V1L0 5l4 4V6h5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 10 10"><path d="M1 4h5V1l4 4-4 4V6H1z" fill="currentColor"/></svg>'};function a0(i,t){let e=ht("call");e.classList.toggle("gag",!!t),e.innerHTML=i==="left"?o0.left+"LEFT!":i==="right"?"RIGHT!"+o0.right:i==="stop"?"STOP!":"STRAIGHT!",e.style.color="#fff",e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Hu=1.3}var Ku=0,y_={door:"DOORS",person:"STRIKE",prop:"SMASH",flip:"SOMERSAULT",land:"LANDING",scrape:"HAIRDO"};function __(i){let t=ht("chaos");t.firstChild.nodeValue=i.total,t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop");let e=document.createElement("div");e.className="cpop"+(i.mult>1?" hot":""),e.textContent=`+${i.gain} ${y_[i.kind]||""}`,e.style.left=44+Math.random()*12+"%",ht("pops").appendChild(e),setTimeout(()=>e.remove(),1900);let n=ht("combo");i.chain>1&&(n.textContent="\xD7"+i.mult.toFixed(1).replace(".0","")+" COMBO",n.style.display="",n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")),Ku=3.2}function ai(i,t=1.4){let e=ht("flash");e.textContent=i,e.classList.add("on"),Gu=t}function M_(i,t){let e=ht("nurseSay");e.classList.toggle("tell",!!t),e.querySelector("span").textContent=i,e.classList.add("on"),Vu=2.4+i.length*.04,Xu=Math.min(2.5,.4+i.length*.06)}function b_(i){let t=ht("patientSay");t.textContent='"'+i+'" \u2014 '+K.L.patient,t.classList.add("on"),Wu=2.6}var us=[];function E_(i,t){let e=document.createElement("div");e.className="bubble",e.textContent=t,ht("bubbles").appendChild(e),us.push({el:e,o:i,t:2.2})}function S_(){for(let i of us)i.el.remove();us.length=0}function w_(i){let t=new L,e=ht("stage").clientWidth,n=ht("stage").clientHeight,s=ht("call"),r=us.length&&s.classList.contains("on")?s.getBoundingClientRect():null;for(let o of us){o.t-=i;let a=o.o;t.set(a.p.rag?a.p.J.hips.position.x:a.x,2.15,a.p.rag?a.p.J.hips.position.z:a.z).project(ue.camera);let l=t.z<1&&Math.abs(t.x)<1.1&&Math.abs(t.y)<1.1&&o.o.fi===K.fi;o.el.style.display=l?"":"none";let c=(t.x+1)/2*e,u=(1-t.y)/2*n;r&&c>r.left-60&&c<r.right+60&&u>r.top&&u<r.bottom+40&&(u=r.bottom+44),o.el.style.left=c+"px",o.el.style.top=u+"px",o.el.style.opacity=Math.min(1,o.t*2),o.t<=0&&o.el.remove()}for(let o=us.length-1;o>=0;o--)us[o].t<=0&&us.splice(o,1)}var an=0,Ur=0,Or=0;function T_(i){for(let t of i)switch(["bump","crash","burst","doorpush","hitPerson","domino","grabbed","shaken","bedpan","nudge","ding","bonk","liftmove","scrape","ping","eject","land","go","wedding","cheer","finish"].includes(t.type)&&!(re&&["ding","liftmove","wedding","cheer","finish","go"].includes(t.type))&&Ft.play(t.type,t),t.type){case"bump":an=Math.min(1,an+t.power*.09);break;case"crash":an=Math.min(1,an+.15);break;case"grabbed":re||(ai(t.n>1?"TWO OF THEM! WIGGLE!":"GRABBED! WIGGLE!",1.2),an=Math.min(1,an+.35));break;case"shaken":re||ai(["SHAKEN OFF!","GET OFF!","BYE, DOC!"][Math.random()*3|0],1);break;case"bedpan":re||ai(t.hit?"BEDPAN!":"MISSED!",.9);break;case"domino":re||ai(["DOMINO!","TWO FOR ONE!","SKITTLES!","MULTI-BOWL!"][Math.random()*4|0],1.3);break;case"hitPerson":an=Math.min(1,an+.3),re||ai(["STRIKE!","SORRY!","OOPS!","BOWLED OVER!"][Math.random()*4|0],1);break;case"burst":an=.7,Ur=1,re||ai(["COMING THROUGH!","MAKE WAY!","EMERGENCY!"][Math.random()*3|0],1.6);break;case"eject":an=.5,re||ai("SOMERSAULT!",2.4);break;case"land":an=.6,re||ai("STUCK THE LANDING!",1.6);break;case"liftride":Or=.85;break;case"arrive":Or=0,Dr=null;break;case"stop":re||(ai(t.n-t.i>0?"ERRAND DONE! "+(t.n-t.i)+" TO GO":"ALL ERRANDS DONE!",1.4),Zu());break;case"say":if(re)break;t.who==="nurse"?(M_(t.text,t.kind==="tell"),t.kind==="call"||t.kind==="gag"?Ft.say(t.text,"nurse",!0):Ft.say(t.text,"nurse"),t.kind==="gag"&&t.dir&&a0(t.dir,!1)):t.who==="patient"&&b_(t.text);break;case"call":re||a0(t.dir,t.gag);break;case"bubble":E_(t.who,t.text);break;case"wedding":re||ai("WRONG ROOM!",2),Ft.play("gasp");break;case"finish":re||setTimeout(()=>t.escape?v_(t):t.shift?R_(t):A_(t),2600);break;case"chaos":re||__(t);break;case"comboEnd":ht("combo").style.display="none";break;case"deliver":re||(ai("DELIVERED!",1.4),Ft.play("star"));break;case"newjob":if(d0(),!re){m0(),K.lodList=[],K.root.traverse(s=>{s.userData.lod&&K.lodList.push(s)});let n=ht("addT");n.textContent="+"+t.add+"s",n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}break}}function A_(i){if(!K||re)return;let t=K.L,e=yc[t.id]||0;!ae&&i.stars>e&&(yc[t.id]=i.stars,Rn.set("best",yc));let n=Nr[t.id]||{pts:0,stars:0},s=!ae&&i.chaos>n.pts;ae||(Nr[t.id]={pts:Math.max(n.pts,i.chaos),stars:Math.max(n.stars,i.chaosStars)},Rn.set("chaos",Nr));let r=i.stats,o=qo<Gi.length-1,a=i.stars===3?"Textbook porter work.":i.stars===2?"Made it, with a few new dents.":"Better late than never.";ht("resultPanel").innerHTML=`<h2>${t.patient} made it to ${t.dest}!</h2><div style="color:#4b5d6c">${a}</div>${ae?'<div class="testnote">Test run, not saved</div>':""}
   <div class="duel"><div><div class="stars" style="font-size:40px">${Ec(i.stars)}</div><div class="big">${i.time.toFixed(1)}s</div><div class="sub">Speed. Par ${i.par}s for three stars</div></div>
   <div class="ch"><div class="stars" style="font-size:40px">${Ec(i.chaosStars)}</div><div class="big">${i.chaos}</div><div class="sub">Chaos${s&&i.chaos?", new best!":""} ${i.chaosPar} for three stars${i.maxChain>1?", best combo \xD7"+Math.min(5,1+(i.maxChain-1)*.5):""}</div></div></div>
   <div class="stats"><div><b>${r.doors}</b>double doors burst</div><div><b>${r.people}</b>people bowled over</div><div><b>${r.props}</b>things knocked flying</div><div><b>${r.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rretry">Try again</button>${ae?'<button class="btn" id="rlab">Test mode</button>':o?'<button class="btn" id="rnext">Next patient</button>':'<button class="btn" id="rdone">All patients</button>'}</div>`,Pe("result");for(let l=0;l<i.stars+i.chaosStars;l++)setTimeout(()=>Ft.play("star"),300+l*220);ht("rretry").onclick=()=>Br(qo),ae?ht("rlab").onclick=()=>{Ti(),kr()}:o?ht("rnext").onclick=()=>Br(qo+1):ht("rdone").onclick=()=>{Ti(),zr()}}function R_(i){if(!K||re)return;let t=!ae&&(i.saved>Jn.saved||i.saved===Jn.saved&&i.score>Jn.score);t&&(Jn={saved:i.saved,score:i.score},Rn.set("shift",Jn));let e=i.stats,n=i.saved>=8?"Legendary. The hospital is naming a corridor after you.":i.saved>=5?"A proper night's work.":i.saved>=2?"Not bad for a night shift.":"Tomorrow is another night.";ht("resultPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">Shift over${t?", new best!":""}${ae?", test run, not saved":""}</div><h2>${i.saved} patient${i.saved===1?"":"s"} delivered</h2><div style="color:#4b5d6c">${n}</div>
   <div class="big">${i.score}</div><div style="color:#4b5d6c;font-size:14px">${i.saved} \xD7 1000 for deliveries, plus ${i.chaos} chaos. Best: ${Jn.saved} delivered, ${Jn.score} points.</div>
   <div class="stats"><div><b>${e.doors}</b>double doors burst</div><div><b>${e.people}</b>people bowled over</div><div><b>${e.props}</b>things knocked flying</div><div><b>${e.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rdone">${ae?"Test mode":"All patients"}</button><button class="btn" id="rretry">Another shift</button></div>`,Pe("result"),Ft.play("star"),ht("rretry").onclick=()=>Hr(),ht("rdone").onclick=()=>{Ti(),ae?kr():zr()}}var Ue={init:!1,shakeT:0,look:0,pitch:0,roll:0,fov:74,pos:new L,orbit:0},C_=new L,ES=new L;function P_(i,t){let e=ue.camera,n=K,s=n.bed,r=n.bedObj;r.updateMatrixWorld(!0);let o=s.speed();Ue.shakeT+=t,an=Math.max(0,an-t*1.4),Ur=Math.max(0,Ur-t*1.6);let a=an*an,l=m=>Math.sin(Ue.shakeT*(37+m*11)+m*7)*.6+Math.sin(Ue.shakeT*(23+m*5))*.4,c=Math.sin(Ue.shakeT*9)*.006*Math.min(1,Math.abs(o)/3)+Math.sin(Ue.shakeT*23)*.003*Math.min(1,Math.abs(o)/5),u=C_.set(ee.eye[0],ee.eye[1]+c,ee.eye[2]).applyMatrix4(r.matrixWorld);Ue.look=wn(Ue.look,xe(s.w*.32+(n.nav.arrow&&Fe==="solo",0),-.6,.6),4,t),Ue.roll=wn(Ue.roll,xe(-s.w*Math.abs(o)*.012,-.12,.12),5,t),Ue.pitch=wn(Ue.pitch,-.2-xe(n.accel*.006,-.05,.05),5,t);let h=Math.PI-s.h+Math.PI-Ue.look,d=u.clone(),f=h,p=Ue.pitch,x=Ue.roll,g=72+Math.min(14,Math.abs(o)*1.7)+Ur*10;if(n.cam==="intro"||n.state==="intro"){let m=xe(n.introT/3.4,0,1),_=m*m*(3-2*m),[y,v]=s.fwd(),[S,b]=s.right(),T=1.2-_*1.2,P=new L(s.x+y*2.6*Math.cos(T)+S*2.6*Math.sin(T),1.9-_*.2,s.z+v*2.6*Math.cos(T)+b*2.6*Math.sin(T)),M=new L(s.x,1,s.z),E=new Kt().lookAt(P,M,new L(0,1,0)),C=new nn().setFromRotationMatrix(E,"YXZ"),N=xe((m-.72)/.28,0,1),B=N*N*(3-2*N);d=P.lerp(u,B),f=C.y+vi(h-C.y)*B,p=C.x+(Ue.pitch-C.x)*B,x=0,g=55+B*17,n.introHold&&(d=P,f=C.y,p=C.x,g=55)}else if(n.cam==="eject"){let m=n.pivot.getWorldPosition(new L),[_,y]=s.fwd(),[v,S]=s.right(),b=new L(s.x+v*3.4-_*1,1.6,s.z+S*3.4-y*1),T=n.F;for(let E=0;E<12;E++){let C=Math.floor(b.x/Ae),N=Math.floor(b.z/Ae);if(!Sn(T.at(C,N)))break;b.lerp(new L(s.x,1.6,s.z),.2)}let P=new Kt().lookAt(b,m,new L(0,1,0)),M=new nn().setFromRotationMatrix(P,"YXZ");d=b,f=M.y,p=M.x,x=0,g=62}else if(n.state==="finish"){Ue.orbit+=t*.35;let m=Math.min(1,n.finT/1.2),_=new L(s.x,1.1,s.z),y=new L(s.x+Math.sin(Ue.orbit+s.h)*3.2,2.2,s.z-Math.cos(Ue.orbit+s.h)*3.2),v=n.F;for(let P=0;P<12;P++){let M=Math.floor(y.x/Ae),E=Math.floor(y.z/Ae);if(!Sn(v.at(M,E)))break;y.lerp(_,.15),y.y=2.2}let S=new Kt().lookAt(y,_,new L(0,1,0)),b=new nn().setFromRotationMatrix(S,"YXZ"),T=m*m*(3-2*m);d=u.clone().lerp(y,T),f=h+vi(b.y-h)*T,p=Ue.pitch+(b.x-Ue.pitch)*T,x*=1-T,g=72-T*12,m>.3&&K.showFull(!0)}return e.position.copy(d),e.rotation.order="YXZ",e.rotation.set(p+l(1)*a*.05,f+l(2)*a*.06,x+l(3)*a*.05),Ue.fov=wn(Ue.fov,g,6,t),e.fov=Ue.fov,e.updateProjectionMatrix(),ue.sky.position.copy(e.position),d}function g0(i,t,e,n,s){if(!K.stops)return;let r=`bold ${Math.round(11*n)}px system-ui`;for(let o=K.stops.length-1;o>=K.stopI;o--){let a=K.stops[o];if(a.fi!==K.fi)continue;let l=t((a.cell[0]+.5)*Ae),c=e((a.cell[1]+.5)*Ae),u=o===K.stopI;i.fillStyle=u?"#3dff9e":"rgba(210,225,235,0.85)",i.strokeStyle="#14212e",i.lineWidth=2*n,i.beginPath(),i.arc(l,c,(u?10:7)*n,0,7),i.fill(),i.stroke(),i.fillStyle="#14212e",i.font=r,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o+1),l,c+.5*n),i.textBaseline="alphabetic",s&&u&&(i.fillStyle="#fff",i.strokeStyle="rgba(10,20,30,0.85)",i.lineWidth=4*n,i.font=`bold ${Math.round(12*n)}px system-ui`,i.strokeText(a.name.toUpperCase(),l,c-15*n),i.fillText(a.name.toUpperCase(),l,c-15*n))}}var Dr=null,qi=ht("map"),Fu=ht("mini");function I_(i,t){let n=document.createElement("canvas");n.width=i.W*10,n.height=i.H*10;let s=n.getContext("2d");s.fillStyle="#1c2733",s.fillRect(0,0,n.width,n.height);for(let o=0;o<i.H;o++)for(let a=0;a<i.W;a++){let l=i.at(a,o);if(Sn(l))continue;let c=K.L.floors[t].grid[o][a];s.fillStyle=l==="G"&&!K.shift?"#22a36b":l==="L"?"#8d9aa6":l==="l"?"#c9d2da":l==="D"?"#4f9be8":l==="d"?"#e8eef3":c===","?"#e9d9bf":c===";"?"#d5e6ef":"#f2f5f7",s.fillRect(a*10,o*10,10,10),"PBVQIHTYCbkKXEAMc".includes(l)&&(s.fillStyle="#9aa7b3",s.fillRect(a*10+2,o*10+2,6,6))}s.font="bold 13px system-ui, sans-serif",s.textAlign="center";for(let[o,a,l]of K.L.floors[t].labels||[])s.fillStyle="rgba(10,40,70,.85)",s.fillText(l,(o+.5)*10,(a+.5)*10-6);let r=K.shift?[]:K.findCells(t,"G");if(r.length&&t===K.L.goalFloor){let[o,a]=r[Math.floor(r.length/2)];s.fillStyle="#fff",s.fillText(K.L.dest.toUpperCase(),(o+.5)*10,(a+.5)*10+4)}return{c:n,px:10}}function x0(){return(!Dr||Dr.fi!==K.fi)&&(Dr={fi:K.fi,...I_(K.F,K.fi)}),Dr}function Qu(){let i=qi.getBoundingClientRect();qi.width=Math.max(10,i.width*devicePixelRatio|0),qi.height=Math.max(10,i.height*devicePixelRatio|0)}var Xi=null;function L_(){if(Fe!=="duo"&&!wc||!K)return;qi.width<20&&Qu();let i=qi.getContext("2d"),t=x0(),e=qi.width,n=qi.height;{let h=K.stopLabel()||(K.shift,"TO "+K.L.dest.toUpperCase()),d=ht("mapkey");d.textContent!==h&&(d.textContent=h)}let s=Math.min(e/t.c.width,n/t.c.height)*.97,r=(e-t.c.width*s)/2,o=(n-t.c.height*s)/2;Xi={sc:s*t.px/Ae,ox:r,oy:o},i.fillStyle="#1c2733",i.fillRect(0,0,e,n),i.imageSmoothingEnabled=!1,i.drawImage(t.c,r,o,t.c.width*s,t.c.height*s);let a=h=>r+h*Xi.sc,l=h=>o+h*Xi.sc;for(let h of K.F.doors){let d=Math.max(...h.leaves.map(f=>Math.abs(f.angle)));i.strokeStyle=h.hold>0?"#ffd23f":d>.3?"#9fd0ff":"#4f9be8",i.lineWidth=4,i.beginPath(),h.axisZ?(i.moveTo(a(h.a0),l(h.line)),i.lineTo(a(h.a1),l(h.line))):(i.moveTo(a(h.line),l(h.a0)),i.lineTo(a(h.line),l(h.a1))),i.stroke()}if(K.lift){let h=K.lift;i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText(h.car===K.fi?h.state==="open"?"LIFT OPEN":"LIFT HERE":h.state==="moving"?"LIFT COMING":"LIFT: FLOOR "+(h.car+1),a((h.x0+h.x1+1)/2*Ae),l(h.z0*Ae)-6)}for(let h of K.F.people){let d=h.p.rag?h.p.J.hips.position.x:h.x,f=h.p.rag?h.p.J.hips.position.z:h.z;i.fillStyle=h.p.rag?"#e8443a":"#ffb347",i.beginPath(),i.arc(a(d),l(f),3.5*devicePixelRatio,0,7),i.fill()}if(Fe!=="duo"){let h=K.nav.route;h&&h.length>1&&(i.strokeStyle="#ffd23f",i.lineWidth=3*devicePixelRatio,i.setLineDash([7*devicePixelRatio,6*devicePixelRatio]),i.beginPath(),h.forEach(([d,f],p)=>{let x=a((d+.5)*Ae),g=l((f+.5)*Ae);p?i.lineTo(x,g):i.moveTo(x,g)}),i.stroke(),i.setLineDash([]))}if(g0(i,a,l,devicePixelRatio,!0),K.shift){let[h,d]=K.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc(a((h+.5)*Ae),l((d+.5)*Ae),9*devicePixelRatio,0,7),i.fill(),i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText(K.L.dest.toUpperCase(),a((h+.5)*Ae),l((d+.5)*Ae)-14*devicePixelRatio)}for(let h of K.pings)if(h.fi===K.fi){let d=h.t%1;i.strokeStyle=`rgba(92,240,255,${1-d})`,i.lineWidth=3,i.beginPath(),i.arc(a(h.x),l(h.z),6+d*18,0,7),i.stroke(),i.fillStyle="#5cf0ff",i.beginPath(),i.arc(a(h.x),l(h.z),5,0,7),i.fill()}let c=K.bed;i.save(),i.translate(a(c.x),l(c.z)),i.rotate(c.h);let u=Xi.sc;i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.fillRect(-.5*u,-1.1*u,u,2.2*u),i.strokeRect(-.5*u,-1.1*u,u,2.2*u),i.fillStyle="#14212e",i.beginPath(),i.moveTo(0,-1.6*u),i.lineTo(.45*u,-1.1*u),i.lineTo(-.45*u,-1.1*u),i.fill(),i.restore()}qi.addEventListener("pointerdown",i=>{if(!K||re||!Xi||Kn)return;Ft.start();let t=qi.getBoundingClientRect(),e=(i.clientX-t.left)*devicePixelRatio,n=(i.clientY-t.top)*devicePixelRatio,s=(e-Xi.ox)/Xi.sc,r=(n-Xi.oy)/Xi.sc,o=Math.floor(s/Ae),a=Math.floor(r/Ae);for(let l of K.F.doors){let c=l.axisZ?s:r,u=l.axisZ?r:s;if(c>l.a0-.3&&c<l.a1+.3&&Math.abs(u-l.line)<1){K.openDoor(l),Ft.play("doorpush");return}}if(K.lift){let l=K.lift;if(o>=l.x0-1&&o<=l.x1+1&&a>=l.z0-1&&a<=l.z1+1){K.callLift(),Ft.play("ding");return}}Sn(K.F.at(o,a))||K.ping((o+.5)*Ae,(a+.5)*Ae)});for(let i of document.querySelectorAll("#navbtns button"))i.addEventListener("click",()=>{if(!K||re||K.state!=="play")return;Ft.start();let t=i.dataset.c;if(t==="lift"){K.callLift(),Ft.play("ding");return}if(t==="bedpan"){K.bedpan();return}K.navCall(t)});addEventListener("keydown",i=>{if(Fe!=="duo"||!K||re||K.state!=="play")return;let t={Digit1:"left",Digit2:"straight",Digit3:"right",Digit4:"stop",Numpad4:"left",Numpad8:"straight",Numpad6:"right",Numpad5:"stop"}[i.code];t&&K.navCall(t),(i.code==="Digit5"||i.code==="Numpad0")&&K.callLift()});function D_(){if(Fe!=="solo"||re||!K)return;let i=Fu.getContext("2d"),t=Fu.width,e=Fu.height,n=x0(),s=K.bed,r=9*(t/190);i.save(),i.clearRect(0,0,t,e),i.beginPath(),i.arc(t/2,e/2,t/2,0,7),i.clip(),i.fillStyle="#1c2733",i.fillRect(0,0,t,e),i.translate(t/2,e/2+e*.12),i.rotate(-s.h),i.scale(r/(n.px/Ae),r/(n.px/Ae)),i.translate(-s.x/Ae*n.px,-s.z/Ae*n.px),i.imageSmoothingEnabled=!1,i.drawImage(n.c,0,0);let o=K.nav.route;o&&o.length>1&&(i.strokeStyle="#ffd23f",i.lineWidth=3,i.setLineDash([6,5]),i.beginPath(),o.forEach(([a,l],c)=>{let u=(a+.5)*n.px,h=(l+.5)*n.px;c?i.lineTo(u,h):i.moveTo(u,h)}),i.stroke(),i.setLineDash([]));for(let a of K.F.people)i.fillStyle=a.p.rag?"#e8443a":"#ffb347",i.beginPath(),i.arc(a.x/Ae*n.px,a.z/Ae*n.px,3.2,0,7),i.fill();if(K.shift){let[a,l]=K.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc((a+.5)*n.px,(l+.5)*n.px,9,0,7),i.fill()}g0(i,a=>a/Ae*n.px,a=>a/Ae*n.px,1,!1),i.restore(),i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.beginPath(),i.moveTo(t/2,e/2+e*.12-14),i.lineTo(t/2+9,e/2+e*.12+10),i.lineTo(t/2-9,e/2+e*.12+10),i.closePath(),i.fill(),i.stroke()}var l0=performance.now(),Bu=0,Ou=0,ku=0;function v0(i){requestAnimationFrame(v0);let t=Math.min(.05,(i-l0)/1e3);l0=i,!(!K||window.__manual)&&bc(t)}function bc(i,t,e){try{let n={};t?n=t:re?n=Lu(K,i):wi==="play"&&!Kn&&(n=m_());let s=!Kn&&(re||wi==="play"||K.state==="finish");if(K.introHold&&(K.introT=0),s){let a=K.update(i,n);T_(a),re&&K.state==="finish"&&Ti(),re&&K.time>70&&Ti()}let r=P_(i*K.timeScale,i);ue.updateLights(K,r),ue.fx.uniforms.uAb.value=Math.min(1,an*1.4+Ur*.6),ue.fx.uniforms.uSlow.value=1-K.timeScale;let o=ue.fx.uniforms.uFade.value;if(ue.fx.uniforms.uFade.value=wn(o,Or,3,i),ue.fx.uniforms.uFlash.value=Ur*.12,e||(g_(),ue.render(K,i)),!re&&wi==="play"){if(K.shift){let c=K.shift.clock;ht("timer").firstChild.nodeValue=c.toFixed(1),ht("timer").style.color=c<10?"#e8443a":""}else ht("timer").firstChild.nodeValue=K.time.toFixed(1),ht("timer").style.color=K.time>K.par?"#e8443a":"";(Ku-=i)<=0&&(ht("combo").style.display="none"),zu>0&&(zu-=i)<=0&&Yu(),ht("guide").querySelector("svg").style.transform=`rotate(${K.nav.arrow||0}rad)`,D_(),L_(),p0();let a=K.state,l=ht("count");if(a==="intro"&&!K.introHold){let c=3-Math.floor(K.introT/3.4*3);l.textContent!==String(c)&&c>0&&(l.textContent=c,Ft.play("count"))}else a==="play"&&K.time<.8?l.textContent!=="GO!"&&(l.textContent="GO!",Ft.play("go")):l.textContent=""}Hu-=i,Hu<=0&&ht("call").classList.remove("on"),Gu-=i,Gu<=0&&ht("flash").classList.remove("on"),Vu-=i,Vu<=0&&ht("nurseSay").classList.remove("on"),Wu-=i,Wu<=0&&ht("patientSay").classList.remove("on"),Xu-=i,!re&&wi==="play"&&!e&&p_(i,Xu>0),w_(i),Ft.setRoll(re?K.bed.speed()*.4:K.bed.speed(),an),Ft.tick(xe(Math.abs(K.bed.speed())/6,0,1),!re&&wi==="play"&&!Kn&&K.state!=="intro"),Bu++,i>.026&&Ou++,ku+=i,ku>3&&(Ou/Bu>.5&&ue.quality>0&&(ue.setQuality(ue.quality-1),Rn.set("quality",ue.quality)),ku=0,Bu=0,Ou=0)}catch(n){let s=ht("err");s.style.display="block",s.textContent.includes(n.message)||(s.textContent+=(n.stack||n.message)+`
`)}}location.search.includes("test")&&(window.__t={showLab:kr,startTest:h0,lab:$e,getTest:()=>ae,get game(){return K},R:()=>ue,audio:Ft,startLevel:Br,startShift:Hr,startEscape:qs,showEscapeMenu:f0,showLevels:zr,showScreen:Pe,startDemo:Ti,autopilot:Lu,go(){ht("bgo")?.click()},frame:bc,setMode(i){Fe=i},get screen(){return wi},run(i,t,e=1/30){let n=Math.round(i/e);for(let s=0;s<n;s++)bc(e,typeof t=="function"?t(K,e):t,!0);bc(e,typeof t=="function"?t(K,e):t)}});
/*! Bundled license information:

three180/build/three.core.js:
three180/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
