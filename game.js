var I0=Object.defineProperty;var L0=(i,t)=>{for(var e in t)I0(i,e,{get:t[e],enumerable:!0})};var Od=0,_h=1,Hd=2;var Mh=1,Za=2,mi=3,Ni=0,Je=1,ge=2,si=0,Ms=1,gi=2,bh=3,Eh=4,Gd=5,es=100,Vd=101,Wd=102,Xd=103,qd=104,Yd=200,$d=201,Zd=202,Jd=203,Ma=204,ba=205,Kd=206,jd=207,Qd=208,tf=209,ef=210,nf=211,sf=212,rf=213,of=214,Ja=0,Ka=1,ja=2,bs=3,Qa=4,tl=5,el=6,nl=7,il=0,af=1,lf=2,Bi=0,sl=1,rl=2,ol=3,ki=4,al=5,ll=6,cl=7,lh="attached",cf="detached",wh=300,Ps=301,Is=302,hl=303,ul=304,Po=306,xn=1e3,ui=1001,Ea=1002,Sn=1003,hf=1004;var Io=1005;var ii=1006,dl=1007;var xi=1008;var ri=1009,Sh=1010,Th=1011,Mr=1012,fl=1013,os=1014,qn=1015,Mn=1016,pl=1017,ml=1018,br=1020,Ah=35902,Rh=35899,Ch=1021,Ph=1022,Bn=1023,hr=1026,Er=1027,gl=1028,xl=1029,Ih=1030,vl=1031;var yl=1033,Lo=33776,Do=33777,No=33778,Uo=33779,_l=35840,Ml=35841,bl=35842,El=35843,wl=36196,Sl=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,zl=37818,Bl=37819,kl=37820,Ol=37821,Hl=36492,Gl=36494,Vl=36495,Wl=36283,Xl=36284,ql=36285,Yl=36286;var to=2300,wa=2301,_a=2302,ch=2400,hh=2401,uh=2402;var uf=3200,df=3201;var $l=0,ff=1,Oi="",me="srgb",Es="srgb-linear",eo="linear",ye="srgb";var ys=7680;var dh=519,pf=512,mf=513,gf=514,Lh=515,xf=516,vf=517,yf=518,_f=519,fh=35044;var Dh="300 es",ni=2e3,no=2001;var Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,Sa=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function D0(i,t){return(i%t+t)%t}function Dc(i,t,e){return(1-e)*i+e*t}function Vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),E=Math.atan2(b,p*y);g=Math.sin(g*E)/b,a=Math.sin(a*E)/b}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-a*f,t[e+2]=c*m+u*f+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new N,ld=new nn,ee=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],b=s[2],E=s[5],S=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*g+a*_+l*E,r[6]=o*p+a*v+l*S,r[1]=c*x+u*y+h*b,r[4]=c*g+u*_+h*E,r[7]=c*p+u*v+h*S,r[2]=d*x+f*y+m*b,r[5]=d*g+f*_+m*E,r[8]=d*p+f*v+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new ee;function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=io("canvas");return i.style.display="block",i}var cd={};function ur(i){i in cd||(cd[i]=!0,console.warn(i))}function bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),i}var he=N0();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=io("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},U0=0,dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F0=0,zc=new N,ln=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=ii,o=xi,a=Bn,l=ri,c=i.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ls(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=wh;ln.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,b=(p+1)/2,E=(u+d)/4,S=(h+x)/4,A=(m+g)/4;return _>v&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=S/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=S/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),jo.subVectors(this.max,Wr),Ks.subVectors(t.a,Wr),js.subVectors(t.b,Wr),Qs.subVectors(t.c,Wr),$i.subVectors(js,Ks),Zi.subVectors(Qs,js),ms.subVectors(Ks,Qs);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-ms.z,ms.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,ms.z,0,-ms.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-ms.y,ms.x,0];return!Bc(e,Ks,js,Qs,jo)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,Ks,js,Qs,jo))?!1:(Qo.crossVectors($i,Zi),e=[Qo.x,Qo.y,Qo.z],Bc(e,Ks,js,Qs,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new N,new N,new N,new N,new N,new N,new N,new N],Qn=new N,Ko=new Nn,Ks=new N,js=new N,Qs=new N,$i=new N,Zi=new N,ms=new N,Wr=new N,jo=new N,Qo=new N,gs=new N;function Bc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var z0=new Nn,Xr=new N,kc=new N,di=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(kc)),this.expandByPoint(Xr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ci=new N,Oc=new N,ta=new N,Ji=new N,Hc=new N,ea=new N,Gc=new N,ro=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oc.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ta),a=Ji.dot(this.direction),l=-Ji.dot(ta),c=Ji.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oc).addScaledVector(ta,d),f}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){Hc.subVectors(e,t),ea.subVectors(n,t),Gc.crossVectors(Hc,ea);let o=this.direction.dot(Gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,t);let l=a*this.direction.dot(ea.crossVectors(Ji,ea));if(l<0)return null;let c=a*this.direction.dot(Hc.cross(Ji));if(c<0||l+c>o)return null;let u=-a*Ji.dot(Gc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B0,t,k0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ki.crossVectors(n,Ln),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ki.crossVectors(n,Ln)),Ki.normalize(),na.crossVectors(Ln,Ki),s[0]=Ki.x,s[4]=na.x,s[8]=Ln.x,s[1]=Ki.y,s[5]=na.y,s[9]=Ln.y,s[2]=Ki.z,s[6]=na.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],b=n[15],E=s[0],S=s[4],A=s[8],M=s[12],w=s[1],R=s[5],D=s[9],F=s[13],q=s[2],U=s[6],H=s[10],j=s[14],k=s[3],ut=s[7],mt=s[11],Mt=s[15];return r[0]=o*E+a*w+l*q+c*k,r[4]=o*S+a*R+l*U+c*ut,r[8]=o*A+a*D+l*H+c*mt,r[12]=o*M+a*F+l*j+c*Mt,r[1]=u*E+h*w+d*q+f*k,r[5]=u*S+h*R+d*U+f*ut,r[9]=u*A+h*D+d*H+f*mt,r[13]=u*M+h*F+d*j+f*Mt,r[2]=m*E+x*w+g*q+p*k,r[6]=m*S+x*R+g*U+p*ut,r[10]=m*A+x*D+g*H+p*mt,r[14]=m*M+x*F+g*j+p*Mt,r[3]=y*E+_*w+v*q+b*k,r[7]=y*S+_*R+v*U+b*ut,r[11]=y*A+_*D+v*H+b*mt,r[15]=y*M+_*F+v*j+b*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,_=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,v=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,b=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,E=e*y+n*_+s*v+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=y*S,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*S,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*S,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*S,t[4]=_*S,t[5]=(u*g*r-m*d*r+m*s*f-e*g*f-u*s*p+e*d*p)*S,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*S,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*S,t[8]=v*S,t[9]=(m*h*r-u*x*r-m*n*f+e*x*f+u*n*p-e*h*p)*S,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*S,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*S,t[12]=b*S,t[13]=(u*x*s-m*h*s+m*n*d-e*x*d-u*n*g+e*h*g)*S,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*S,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,y=l*c,_=l*u,v=l*h,b=n.x,E=n.y,S=n.z;return s[0]=(1-(x+p))*b,s[1]=(f+v)*b,s[2]=(m-_)*b,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+_)*S,s[9]=(g-y)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,u=1/o,h=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ni,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ni)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===no)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ni,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ni)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===no)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new N,ti=new Kt,B0=new N(0,0,0),k0=new N(1,1,1),Ki=new N,na=new N,Ln=new N,dd=new Kt,fd=new nn,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fd.setFromEuler(this),this.setFromQuaternion(fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,pd=new N,er=new nn,Pi=new Kt,ia=new N,qr=new N,H0=new N,G0=new nn,md=new N(1,0,0),gd=new N(0,1,0),xd=new N(0,0,1),vd={type:"added"},V0={type:"removed"},nr={type:"childadded",child:null},Vc={type:"childremoved",child:null},Pe=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new sn,n=new nn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(md,t)}rotateY(t){return this.rotateOnAxis(gd,t)}rotateZ(t){return this.rotateOnAxis(xd,t)}translateOnAxis(t,e){return pd.copy(t).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(md,t)}translateY(t){return this.translateOnAxis(gd,t)}translateZ(t){return this.translateOnAxis(xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(qr,ia,this.up):Pi.lookAt(ia,qr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Pi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V0),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,H0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,G0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new N(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new N,Ii=new N,Wc=new N,Li=new N,ir=new N,sr=new N,yd=new N,Xc=new N,qc=new N,Yc=new N,$c=new ue,Zc=new ue,Jc=new ue,ts=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ii.subVectors(n,e),Wc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ii),l=ei.dot(Wc),c=Ii.dot(Ii),u=Ii.dot(Wc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return $c.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),$c.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ii.subVectors(t,e),ei.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Xc.subVectors(t,n);let l=ir.dot(Xc),c=sr.dot(Xc);if(l<=0&&c<=0)return e.copy(n);qc.subVectors(t,s);let u=ir.dot(qc),h=sr.dot(qc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ir,o);Yc.subVectors(t,r);let f=ir.dot(Yc),m=sr.dot(Yc);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(sr,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return yd.subVectors(r,s),a=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(yd,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=D0(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Kc(o,r,t+1/3),this.g=Kc(o,r,t),this.b=Kc(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return he.workingToColorSpace(un.copy(this),t),Math.round(oe(un.r*255,0,255))*65536+Math.round(oe(un.g*255,0,255))*256+Math.round(oe(un.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=me){he.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(sa);let n=Dc(ji.h,sa.h,e),s=Dc(ji.s,sa.s,e),r=Dc(ji.l,sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new It;It.NAMES=Ef;var W0=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Ms,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=ba,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new N,ra=new ct,X0=0,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fh&&(t.usage=this.usage),t}};var ws=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ao=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},q0=0,Vn=new Kt,jc=new Pe,rr=new N,Dn=new Nn,Yr=new Nn,en=new N,ve=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?ao:ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Dn.min,Yr.min),Dn.expandByPoint(en),en.addVectors(Dn.max,Yr.max),Dn.expandByPoint(en)):(Dn.expandByPoint(Yr.min),Dn.expandByPoint(Yr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(t,c),en.add(rr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new N,l[A]=new N;let c=new N,u=new N,h=new N,d=new ct,f=new ct,m=new ct,x=new N,g=new N;function p(A,M,w){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(R),a[A].add(x),a[M].add(x),a[w].add(x),l[A].add(g),l[M].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,M=y.length;A<M;++A){let w=y[A],R=w.start,D=w.count;for(let F=R,q=R+D;F<q;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new N,v=new N,b=new N,E=new N;function S(A){b.fromBufferAttribute(s,A),E.copy(b);let M=a[A];_.copy(M),_.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(E,M);let R=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,M=y.length;A<M;++A){let w=y[A],R=w.start,D=w.count;for(let F=R,q=R+D;F<q;F+=3)S(t.getX(F+0)),S(t.getX(F+1)),S(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new $e(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_d=new Kt,xs=new ro,oa=new di,Md=new N,aa=new N,la=new N,ca=new N,Qc=new N,ha=new N,bd=new N,ua=new N,Y=class extends Pe{constructor(t=new ve,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Qc.fromBufferAttribute(h,t),o?ha.addScaledVector(Qc,u):ha.addScaledVector(Qc.sub(e),u))}e.add(ha)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(oa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(oa,Md)===null||xs.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(_d.copy(r).invert(),xs.copy(t.ray).applyMatrix4(_d),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let E=a.getX(v),S=a.getX(v+1),A=a.getX(v+2);s=da(this,p,t,n,c,u,h,E,S,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=da(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let E=v,S=v+1,A=v+2;s=da(this,p,t,n,c,u,h,E,S,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=da(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Y0(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;ua.copy(a),ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:i}}function da(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,aa),i.getVertexPosition(l,la),i.getVertexPosition(c,ca);let u=Y0(i,t,e,n,aa,la,ca,bd);if(u){let h=new N;ts.getBarycoord(bd,aa,la,ca,h),s&&(u.uv=ts.getInterpolatedAttribute(s,a,l,c,h,new ct)),r&&(u.uv1=ts.getInterpolatedAttribute(r,a,l,c,h,new ct)),o&&(u.normal=ts.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};ts.getNormal(aa,la,ca,d.normal),u.face=d,u.barycoord=h}return u}var Me=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(h,2));function m(x,g,p,y,_,v,b,E,S,A,M){let w=v/S,R=b/A,D=v/2,F=b/2,q=E/2,U=S+1,H=A+1,j=0,k=0,ut=new N;for(let mt=0;mt<H;mt++){let Mt=mt*R-F;for(let Ft=0;Ft<U;Ft++){let qt=Ft*w-D;ut[x]=qt*y,ut[g]=Mt*_,ut[p]=q,c.push(ut.x,ut.y,ut.z),ut[x]=0,ut[g]=0,ut[p]=E>0?1:-1,u.push(ut.x,ut.y,ut.z),h.push(Ft/S),h.push(1-mt/A),j+=1}}for(let mt=0;mt<A;mt++)for(let Mt=0;Mt<S;Mt++){let Ft=d+Mt+U*mt,qt=d+Mt+U*(mt+1),V=d+(Mt+1)+U*(mt+1),et=d+(Mt+1)+U*mt;l.push(Ft,qt,et),l.push(qt,V,et),k+=6}a.addGroup(f,k,M),f+=k,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function $0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Hi={clone:Ds,merge:pn},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=$0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lo=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new N,Ed=new ct,wd=new ct,Ve=class extends lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,wd),e.subVectors(wd,Ed)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},or=-90,ar=1,Ca=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(or,ar,t,e);s.layers=this.layers,this.add(s);let r=new Ve(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new Ve(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new Ve(or,ar,t,e);a.layers=this.layers,this.add(a);let l=new Ve(or,ar,t,e);l.layers=this.layers,this.add(l);let c=new Ve(or,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},co=class extends ln{constructor(t=[],e=Ps,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pa=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:si});r.uniforms.tEquirect.value=e;let o=new Y(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=ii),new Ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},At=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var fi=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Sd=new N,Td=new ue,Ad=new ue,j0=new N,Rd=new Kt,fa=new N,th=new di,Cd=new Kt,eh=new ro,ho=class extends Y{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),th.copy(this.boundingSphere),th.applyMatrix4(s),t.ray.intersectsSphere(th)!==!1&&(Cd.copy(s).invert(),eh.copy(t.ray).applyMatrix4(Cd),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,eh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Td.fromBufferAttribute(s.attributes.skinIndex,t),Ad.fromBufferAttribute(s.attributes.skinWeight,t),Sd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Ad.getComponent(r);if(o!==0){let a=Td.getComponent(r);Rd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(j0.copy(Sd).applyMatrix4(Rd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},pr=class extends Pe{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,u=Sn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pd=new Kt,Q0=new Kt,fo=class i{constructor(t=[],e=[]){this.uuid=Ls(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Q0;Pd.multiplyMatrices(a,e[r]),Pd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new uo(e,t,t,Bn,qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new pr),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},mr=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new Kt,Id=new Kt,pa=[],Ld=new Nn,tm=new Kt,$r=new Y,Zr=new di,dn=class extends Y{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Ld.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Zr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Id.multiplyMatrices(n,lr),$r.matrixWorld=Id,$r.raycast(t,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,gl,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nh=new N,em=new N,nm=new ee,Wn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nh.subVectors(n,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nm.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new di,im=new ct(.5,.5),ma=new N,gr=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],_=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,f-u,p-m,b-y).normalize(),s[1].setComponents(c+o,f+u,p+m,b+y).normalize(),s[2].setComponents(c+a,f+h,p+x,b+_).normalize(),s[3].setComponents(c-a,f-h,p-x,b-_).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,b-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,b-v).normalize(),e===ni)s[5].setComponents(c+l,f+d,p+g,b+v).normalize();else if(e===no)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=im.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yn=class extends ln{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends ln{constructor(t,e,n=os,s,r,o,a=Sn,l=Sn,c,u=hr,h=1){if(u!==hr&&u!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mo=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class i extends ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=n*2+r,x=s+1,g=new N,p=new N;for(let y=0;y<=m;y++){let _=0,v=0,b=0,E=0;if(y<=n){let M=y/n,w=M*Math.PI/2;v=-u-t*Math.cos(w),b=t*Math.sin(w),E=-t*Math.cos(w),_=M*h}else if(y<=n+r){let M=(y-n)/r;v=-u+M*e,b=t,E=0,_=h+M*d}else{let M=(y-n-r)/n,w=M*Math.PI/2;v=u+t*Math.sin(w),b=t*Math.cos(w),E=t*Math.sin(w),_=h+d+M*h}let S=Math.max(0,Math.min(1,_/f)),A=0;y===0?A=.5/s:y===m&&(A=-.5/s);for(let M=0;M<=s;M++){let w=M/s,R=w*Math.PI*2,D=Math.sin(R),F=Math.cos(R);p.x=-b*F,p.y=v,p.z=b*D,a.push(p.x,p.y,p.z),g.set(-b*F,E,b*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+A,S)}if(y>0){let M=(y-1)*x;for(let w=0;w<s;w++){let R=M+w,D=M+w+1,F=y*x+w,q=y*x+w+1;o.push(R,D,F),o.push(D,q,F)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pi=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,u=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rn=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function y(){let v=new N,b=new N,E=0,S=(e-t)/n;for(let A=0;A<=r;A++){let M=[],w=A/r,R=w*(e-t)+t;for(let D=0;D<=s;D++){let F=D/s,q=F*l+a,U=Math.sin(q),H=Math.cos(q);b.x=R*U,b.y=-w*n+g,b.z=R*H,h.push(b.x,b.y,b.z),v.set(U,S,H).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-w),M.push(m++)}x.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let w=x[M][A],R=x[M+1][A],D=x[M+1][A+1],F=x[M][A+1];(t>0||M!==0)&&(u.push(w,R,F),E+=3),(e>0||M!==r-1)&&(u.push(R,D,F),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let b=m,E=new ct,S=new N,A=0,M=v===!0?t:e,w=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let R=m;for(let D=0;D<=s;D++){let q=D/s*l+a,U=Math.cos(q),H=Math.sin(q);S.x=M*H,S.y=g*w,S.z=M*U,h.push(S.x,S.y,S.z),d.push(0,w,0),E.x=U*.5+.5,E.y=H*.5*w+.5,f.push(E.x,E.y),m++}for(let D=0;D<s;D++){let F=b+D,q=R+D;v===!0?u.push(q,q+1,F):u.push(q+1,q,F),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Kt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ia=class extends xr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ga=new N,ih=new Fh,sh=new Fh,rh=new Fh,Tn=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),c=ga);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ih.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),sh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),rh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),sh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),rh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function sm(i,t){let e=1-i;return e*e*t}function rm(i,t){return 2*(1-i)*i*t}function om(i,t){return i*i*t}function jr(i,t,e,n){return sm(i,t)+rm(i,e)+om(i,n)}function am(i,t){let e=1-i;return e*e*e*t}function lm(i,t){let e=1-i;return 3*e*e*i*t}function cm(i,t){return 3*(1-i)*i*i*t}function hm(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return am(i,t)+lm(i,e)+cm(i,n)+hm(i,s)}var go=class extends Fn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends Fn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y),Qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Fn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Fn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Fn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Fn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Dd(a,l.x,c.x,u.x,h.x),Dd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Na=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:Tn,CubicBezierCurve:go,CubicBezierCurve3:La,EllipseCurve:xr,LineCurve:xo,LineCurve3:Da,QuadraticBezierCurve:vo,QuadraticBezierCurve3:yo,SplineCurve:_o}),Ua=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Na[s.type]().fromJSON(s))}return this}},Mo=class extends Ua{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vo(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new go(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new xr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vr=class extends Mo{constructor(t){super(t),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mo().fromJSON(s))}return this}};function um(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=gm(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function wf(i,t,e,n,s){let r;if(s===Am(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Nd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Nd(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(wo(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(yr(e,e.next)||Be(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Mm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fm(i,n,s,r):dm(i)){t.push(l.i,i.i,c.i),wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=pm(Ss(i),t),bo(i,t,e,n,s,r,2)):o===2&&mm(i,t,e,n,s,r):bo(Ss(i),t,e,n,s,r,1);break}}}function dm(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Kr(s,a,r,l,o,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),p=ph(f,m,t,e,n),y=ph(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Kr(a,u,l,h,c,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Kr(a,u,l,h,c,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Kr(a,u,l,h,c,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Kr(a,u,l,h,c,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function pm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!yr(n,s)&&Tf(n,e,e.next,s)&&Eo(n,s)&&Eo(s,n)&&(t.push(n.i,e.i,s.i),wo(e),wo(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function mm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wm(o,a)){let l=Af(o,a);o=Ss(o,o.next),l=Ss(l,l.next),bo(o,t,e,n,s,r,0),bo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=wf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Em(c))}s.sort(xm);for(let r=0;r<s.length;r++)e=vm(s[r],e);return e}function xm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function vm(i,t){let e=ym(i,t);if(!e)return t;let n=Af(e,i);return Ss(n,n.next),Ss(e,e.next)}function ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(yr(i,e))return e;do{if(yr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Eo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&_m(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function _m(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Mm(i,t,e,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bm(s)}function bm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Em(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Kr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Sf(i,t,e,n,s,r,o,a)}function wm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sm(i,t)&&(Eo(i,t)&&Eo(t,i)&&Tm(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||yr(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function yr(i,t){return i.x===t.x&&i.y===t.y}function Tf(i,t,e,n){let s=va(Be(i,t,e)),r=va(Be(i,t,n)),o=va(Be(e,n,i)),a=va(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&xa(i,e,t)||r===0&&xa(i,n,t)||o===0&&xa(e,i,n)||a===0&&xa(e,t,n))}function xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function va(i){return i>0?1:i<0?-1:0}function Sm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Eo(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Tm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){let e=mh(i.i,i.x,i.y),n=mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nd(i,t,e,n){let s=mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gh=class{static triangulate(t,e,n=2){return um(t,e,n)}},_s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ud(t),Fd(n,t);let o=t.length;e.forEach(Ud);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fd(n,e[l]);let a=gh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var So=class i extends ve{constructor(t=new vr([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Rm,_,v=!1,b,E,S,A;p&&(_=p.getSpacedPoints(u),v=!0,d=!1,b=p.computeFrenetFrames(u,!1),E=new N,S=new N,A=new N),d||(g=0,f=0,m=0,x=0);let M=a.extractPoints(c),w=M.shape,R=M.holes;if(!_s.isClockWise(w)){w=w.reverse();for(let K=0,rt=R.length;K<rt;K++){let nt=R[K];_s.isClockWise(nt)&&(R[K]=nt.reverse())}}function F(K){let nt=10000000000000001e-36,tt=K[0];for(let ft=1;ft<=K.length;ft++){let gt=ft%K.length,dt=K[gt],Nt=dt.x-tt.x,Vt=dt.y-tt.y,I=Nt*Nt+Vt*Vt,T=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(tt.x),Math.abs(tt.y)),J=nt*T*T;if(I<=J){K.splice(gt,1),ft--;continue}tt=dt}}F(w),R.forEach(F);let q=R.length,U=w;for(let K=0;K<q;K++){let rt=R[K];w=w.concat(rt)}function H(K,rt,nt){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(rt,nt)}let j=w.length;function k(K,rt,nt){let tt,ft,gt,dt=K.x-rt.x,Nt=K.y-rt.y,Vt=nt.x-K.x,I=nt.y-K.y,T=dt*dt+Nt*Nt,J=dt*I-Nt*Vt;if(Math.abs(J)>Number.EPSILON){let ot=Math.sqrt(T),xt=Math.sqrt(Vt*Vt+I*I),at=rt.x-Nt/ot,Gt=rt.y+dt/ot,Et=nt.x-I/xt,kt=nt.y+Vt/xt,Ot=((Et-at)*I-(kt-Gt)*Vt)/(dt*I-Nt*Vt);tt=at+dt*Ot-K.x,ft=Gt+Nt*Ot-K.y;let vt=tt*tt+ft*ft;if(vt<=2)return new ct(tt,ft);gt=Math.sqrt(vt/2)}else{let ot=!1;dt>Number.EPSILON?Vt>Number.EPSILON&&(ot=!0):dt<-Number.EPSILON?Vt<-Number.EPSILON&&(ot=!0):Math.sign(Nt)===Math.sign(I)&&(ot=!0),ot?(tt=-Nt,ft=dt,gt=Math.sqrt(T)):(tt=dt,ft=Nt,gt=Math.sqrt(T/2))}return new ct(tt/gt,ft/gt)}let ut=[];for(let K=0,rt=U.length,nt=rt-1,tt=K+1;K<rt;K++,nt++,tt++)nt===rt&&(nt=0),tt===rt&&(tt=0),ut[K]=k(U[K],U[nt],U[tt]);let mt=[],Mt,Ft=ut.concat();for(let K=0,rt=q;K<rt;K++){let nt=R[K];Mt=[];for(let tt=0,ft=nt.length,gt=ft-1,dt=tt+1;tt<ft;tt++,gt++,dt++)gt===ft&&(gt=0),dt===ft&&(dt=0),Mt[tt]=k(nt[tt],nt[gt],nt[dt]);mt.push(Mt),Ft=Ft.concat(Mt)}let qt;if(g===0)qt=_s.triangulateShape(U,R);else{let K=[],rt=[];for(let nt=0;nt<g;nt++){let tt=nt/g,ft=f*Math.cos(tt*Math.PI/2),gt=m*Math.sin(tt*Math.PI/2)+x;for(let dt=0,Nt=U.length;dt<Nt;dt++){let Vt=H(U[dt],ut[dt],gt);G(Vt.x,Vt.y,-ft),tt===0&&K.push(Vt)}for(let dt=0,Nt=q;dt<Nt;dt++){let Vt=R[dt];Mt=mt[dt];let I=[];for(let T=0,J=Vt.length;T<J;T++){let ot=H(Vt[T],Mt[T],gt);G(ot.x,ot.y,-ft),tt===0&&I.push(ot)}tt===0&&rt.push(I)}}qt=_s.triangulateShape(K,rt)}let V=qt.length,et=m+x;for(let K=0;K<j;K++){let rt=d?H(w[K],Ft[K],et):w[K];v?(S.copy(b.normals[0]).multiplyScalar(rt.x),E.copy(b.binormals[0]).multiplyScalar(rt.y),A.copy(_[0]).add(S).add(E),G(A.x,A.y,A.z)):G(rt.x,rt.y,0)}for(let K=1;K<=u;K++)for(let rt=0;rt<j;rt++){let nt=d?H(w[rt],Ft[rt],et):w[rt];v?(S.copy(b.normals[K]).multiplyScalar(nt.x),E.copy(b.binormals[K]).multiplyScalar(nt.y),A.copy(_[K]).add(S).add(E),G(A.x,A.y,A.z)):G(nt.x,nt.y,h/u*K)}for(let K=g-1;K>=0;K--){let rt=K/g,nt=f*Math.cos(rt*Math.PI/2),tt=m*Math.sin(rt*Math.PI/2)+x;for(let ft=0,gt=U.length;ft<gt;ft++){let dt=H(U[ft],ut[ft],tt);G(dt.x,dt.y,h+nt)}for(let ft=0,gt=R.length;ft<gt;ft++){let dt=R[ft];Mt=mt[ft];for(let Nt=0,Vt=dt.length;Nt<Vt;Nt++){let I=H(dt[Nt],Mt[Nt],tt);v?G(I.x,I.y+_[u-1].y,_[u-1].x+nt):G(I.x,I.y,h+nt)}}}z(),O();function z(){let K=s.length/3;if(d){let rt=0,nt=j*rt;for(let tt=0;tt<V;tt++){let ft=qt[tt];W(ft[2]+nt,ft[1]+nt,ft[0]+nt)}rt=u+g*2,nt=j*rt;for(let tt=0;tt<V;tt++){let ft=qt[tt];W(ft[0]+nt,ft[1]+nt,ft[2]+nt)}}else{for(let rt=0;rt<V;rt++){let nt=qt[rt];W(nt[2],nt[1],nt[0])}for(let rt=0;rt<V;rt++){let nt=qt[rt];W(nt[0]+j*u,nt[1]+j*u,nt[2]+j*u)}}n.addGroup(K,s.length/3-K,0)}function O(){let K=s.length/3,rt=0;L(U,rt),rt+=U.length;for(let nt=0,tt=R.length;nt<tt;nt++){let ft=R[nt];L(ft,rt),rt+=ft.length}n.addGroup(K,s.length/3-K,1)}function L(K,rt){let nt=K.length;for(;--nt>=0;){let tt=nt,ft=nt-1;ft<0&&(ft=K.length-1);for(let gt=0,dt=u+g*2;gt<dt;gt++){let Nt=j*gt,Vt=j*(gt+1),I=rt+tt+Nt,T=rt+ft+Nt,J=rt+ft+Vt,ot=rt+tt+Vt;Q(I,T,J,ot)}}}function G(K,rt,nt){l.push(K),l.push(rt),l.push(nt)}function W(K,rt,nt){ht(K),ht(rt),ht(nt);let tt=s.length/3,ft=y.generateTopUV(n,s,tt-3,tt-2,tt-1);P(ft[0]),P(ft[1]),P(ft[2])}function Q(K,rt,nt,tt){ht(K),ht(rt),ht(tt),ht(rt),ht(nt),ht(tt);let ft=s.length/3,gt=y.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);P(gt[0]),P(gt[1]),P(gt[3]),P(gt[1]),P(gt[2]),P(gt[3])}function ht(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function P(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Na[s.type]().fromJSON(s)),new i(n,t.options)}},Rm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-h),new ct(d,1-m),new ct(x,1-p)]:[new ct(a,1-l),new ct(u,1-h),new ct(f,1-m),new ct(g,1-p)]}};function Cm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zi=class i extends ve{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new N,d=new ct,f=new N,m=new N,x=new N,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let _=n+y*u*s,v=Math.sin(_),b=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*v,h.y=t[E].y,h.z=t[E].x*b,o.push(h.x,h.y,h.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);let S=l[3*E+0]*v,A=l[3*E+1],M=l[3*E+0]*b;c.push(S,A,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,b=v,E=v+t.length,S=v+t.length+1,A=v+1;r.push(b,E,A),r.push(S,A,E)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var we=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let _=0;_<c;_++){let v=_*h-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),b=y+1+c*(p+1),E=y+1+c*p;f.push(_,v,E),f.push(v,b,E)}this.setIndex(f),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ts=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new N,m=new ct;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,_=y,v=y+n+1,b=y+n+2,E=y+1;a.push(_,v,E),a.push(v,b,E)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fe=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,d=new N,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let E=b/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(E+v,1-_),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=u[p][y+1],v=u[p][y],b=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(_,v,E),(p!==n-1||l<Math.PI)&&f.push(v,b,E)}this.setIndex(f),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _n=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new N,h=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xn=class i extends ve{constructor(t=new yo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ct,u=new N,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),p()}function g(_){u=t.getPointAt(_/e,u);let v=o.normals[_],b=o.binormals[_];for(let E=0;E<=s;E++){let S=E/s*Math.PI*2,A=Math.sin(S),M=-Math.cos(S);l.x=M*v.x+A*b.x,l.y=M*v.y+A*b.y,l.z=M*v.z+A*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let b=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),S=(s+1)*_+v,A=(s+1)*(_-1)+v;m.push(b,E,A),m.push(E,S,A)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var To=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fn=class extends Zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ao=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fa=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ya(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hh:r=t,a=2*e-n;break;case uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:o=t,l=2*n-e;break;case uh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+y*o[c+b]+_*o[l+b]+v*o[h+b];return r}},ka=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Oa=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ya(e,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ya(t.times,Array),values:ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return _a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Pm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=wa;var ns=class extends zn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=to;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="color";var Ga=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var Va=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends zn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=to;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rf=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ss=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oh=new Kt,zd=new N,Bd=new N,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(zd),Bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bd),e.updateMatrixWorld(),oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kd=new Kt,Jr=new N,ah=new N,xh=class extends Ya{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jr),ah.copy(n.position),ah.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ah),n.updateMatrixWorld(),s.makeTranslation(-Jr.x,-Jr.y,-Jr.z),kd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kd,n.coordinateSystem,n.reversedDepth)}},Rs=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Cs=class extends lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends Ya{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $a=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Co=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var zh="\\[\\]\\.:\\/",Im=new RegExp("["+zh+"]","g"),Bh="[^"+zh+"]",Lm="[^"+zh.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Nm=/(WCOD+)?/.source.replace("WCOD",Lm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),zm=new RegExp("^"+Dm+Nm+Um+Fm+"$"),Bm=["material","materials","bones","map"],yh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=zm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=yh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);function kh(i,t,e,n){let s=km(n);switch(e){case Ch:return i*t;case gl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case El:return Math.max(i,16)*Math.max(t,8)/4;case _l:case bl:return Math.max(i,8)*Math.max(t,8)/2;case wl:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function km(i){switch(i){case ri:case Sh:return{byteLength:1,components:1};case Mr:case Th:case Mn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case os:case fl:case qn:return{byteLength:4,components:1};case Ah:case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qm(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`struct PhysicalMaterial {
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
}`,qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,t1=`#define DISTANCE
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
}`,e1=`#define DISTANCE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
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
}`,g1=`#define STANDARD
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
}`,x1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,y1=`#define TOON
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
}`,_1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,E1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Ym,alphahash_pars_fragment:$m,alphamap_fragment:Zm,alphamap_pars_fragment:Jm,alphatest_fragment:Km,alphatest_pars_fragment:jm,aomap_fragment:Qm,aomap_pars_fragment:tg,batching_pars_vertex:eg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:dg,color_pars_fragment:fg,color_pars_vertex:pg,color_vertex:mg,common:gg,cube_uv_reflection_fragment:xg,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:_g,emissivemap_fragment:Mg,emissivemap_pars_fragment:bg,colorspace_fragment:Eg,colorspace_pars_fragment:wg,envmap_fragment:Sg,envmap_common_pars_fragment:Tg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:kg,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Ug,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:zg,lights_pars_begin:Bg,lights_toon_fragment:Og,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:$g,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:jg,map_fragment:Qg,map_pars_fragment:tx,map_particle_fragment:ex,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:yx,opaque_fragment:_x,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:Ex,dithering_fragment:wx,dithering_pars_fragment:Sx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Ux,specularmap_fragment:Fx,specularmap_pars_fragment:zx,tonemapping_fragment:Bx,tonemapping_pars_fragment:kx,transmission_fragment:Ox,transmission_pars_fragment:Hx,uv_pars_fragment:Gx,uv_pars_vertex:Vx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:$x,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:Kx,depth_vert:jx,depth_frag:Qx,distanceRGBA_vert:t1,distanceRGBA_frag:e1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:s1,linedashed_frag:r1,meshbasic_vert:o1,meshbasic_frag:a1,meshlambert_vert:l1,meshlambert_frag:c1,meshmatcap_vert:h1,meshmatcap_frag:u1,meshnormal_vert:d1,meshnormal_frag:f1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:x1,meshtoon_vert:v1,meshtoon_frag:y1,points_vert:_1,points_frag:M1,shadow_vert:b1,shadow_frag:E1,sprite_vert:w1,sprite_frag:S1},St={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},vi={basic:{uniforms:pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:pn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:pn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new It(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:pn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:pn([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:pn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:pn([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:pn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:pn([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:pn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:pn([St.lights,St.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};vi.physical={uniforms:pn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Zl={r:0,b:0,g:0},Ns=new sn,T1=new Kt;function A1(i,t,e,n,s,r,o){let a=new It(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,b=m(_);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let b=m(v);b&&(b.isCubeTexture||b.mapping===Po)?(u===void 0&&(u=new Y(new Me(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Ds(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ns.copy(v.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T1.makeRotationFromEuler(Ns)),u.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,(h!==b||d!==b.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Y(new we(2,2),new He({name:"BackgroundMaterial",uniforms:Ds(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Zl,Uh(i)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:y}}function R1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,R,D,F,q){let U=!1,H=h(F,D,R);r!==H&&(r=H,c(r.object)),U=f(w,F,D,q),U&&m(w,F,D,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(w,R,D,F),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,R,D){let F=D.wireframe===!0,q=n[w.id];q===void 0&&(q={},n[w.id]=q);let U=q[R.id];U===void 0&&(U={},q[R.id]=U);let H=U[F];return H===void 0&&(H=d(l()),U[F]=H),H}function d(w){let R=[],D=[],F=[];for(let q=0;q<e;q++)R[q]=0,D[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:F,object:w,attributes:{},index:null}}function f(w,R,D,F){let q=r.attributes,U=R.attributes,H=0,j=D.getAttributes();for(let k in j)if(j[k].location>=0){let mt=q[k],Mt=U[k];if(Mt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor)),mt===void 0||mt.attribute!==Mt||Mt&&mt.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function m(w,R,D,F){let q={},U=R.attributes,H=0,j=D.getAttributes();for(let k in j)if(j[k].location>=0){let mt=U[k];mt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor));let Mt={};Mt.attribute=mt,mt&&mt.data&&(Mt.data=mt.data),q[k]=Mt,H++}r.attributes=q,r.attributesNum=H,r.index=F}function x(){let w=r.newAttributes;for(let R=0,D=w.length;R<D;R++)w[R]=0}function g(w){p(w,0)}function p(w,R){let D=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;D[w]=1,F[w]===0&&(i.enableVertexAttribArray(w),F[w]=1),q[w]!==R&&(i.vertexAttribDivisor(w,R),q[w]=R)}function y(){let w=r.newAttributes,R=r.enabledAttributes;for(let D=0,F=R.length;D<F;D++)R[D]!==w[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function _(w,R,D,F,q,U,H){H===!0?i.vertexAttribIPointer(w,R,D,q,U):i.vertexAttribPointer(w,R,D,F,q,U)}function v(w,R,D,F){x();let q=F.attributes,U=D.getAttributes(),H=R.defaultAttributeValues;for(let j in U){let k=U[j];if(k.location>=0){let ut=q[j];if(ut===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),ut!==void 0){let mt=ut.normalized,Mt=ut.itemSize,Ft=t.get(ut);if(Ft===void 0)continue;let qt=Ft.buffer,V=Ft.type,et=Ft.bytesPerElement,z=V===i.INT||V===i.UNSIGNED_INT||ut.gpuType===fl;if(ut.isInterleavedBufferAttribute){let O=ut.data,L=O.stride,G=ut.offset;if(O.isInstancedInterleavedBuffer){for(let W=0;W<k.locationSize;W++)p(k.location+W,O.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let W=0;W<k.locationSize;W++)g(k.location+W);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let W=0;W<k.locationSize;W++)_(k.location+W,Mt/k.locationSize,V,mt,L*et,(G+Mt/k.locationSize*W)*et,z)}else{if(ut.isInstancedBufferAttribute){for(let O=0;O<k.locationSize;O++)p(k.location+O,ut.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let O=0;O<k.locationSize;O++)g(k.location+O);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let O=0;O<k.locationSize;O++)_(k.location+O,Mt/k.locationSize,V,mt,Mt*et,Mt/k.locationSize*O*et,z)}}else if(H!==void 0){let mt=H[j];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(k.location,mt);break;case 3:i.vertexAttrib3fv(k.location,mt);break;case 4:i.vertexAttrib4fv(k.location,mt);break;default:i.vertexAttrib1fv(k.location,mt)}}}}y()}function b(){A();for(let w in n){let R=n[w];for(let D in R){let F=R[D];for(let q in F)u(F[q].object),delete F[q];delete R[D]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let D in R){let F=R[D];for(let q in F)u(F[q].object),delete F[q];delete R[D]}delete n[w.id]}function S(w){for(let R in n){let D=n[R];if(D[w.id]===void 0)continue;let F=D[w.id];for(let q in F)u(F[q].object),delete F[q];delete D[w.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function C1(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Bn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ri&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==qn&&!A)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:E}}function I1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Wn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=u(m,d,_,f);for(let b=0;b!==_;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function L1(i){let t=new WeakMap;function e(o,a){return a===hl?o.mapping=Ps:a===ul&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hl||a===ul)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Sr=4,Cf=[.125,.215,.35,.446,.526,.582],zs=20,Oh=new Cs,Pf=new It,Hh=null,Gh=0,Vh=0,Wh=!1,Fs=(1+Math.sqrt(5))/2,wr=1/Fs,If=[new N(-Fs,wr,0),new N(Fs,wr,0),new N(-wr,0,Fs),new N(wr,0,Fs),new N(0,Fs,-wr),new N(0,Fs,wr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],D1=new N,Ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=D1}=r;Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hh,Gh,Vh),this._renderer.xr.enabled=Wh,t.scissorTest=!1,Jl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Mn,format:Bn,colorSpace:Es,depthBuffer:!1},s=Lf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N1(r)),this._blurMaterial=U1(r,t,e)}return s}_compileMaterial(t){let e=new Y(this._lodPlanes[0],t);this._renderer.compile(e,Oh)}_sceneToCubeUV(t,e,n,s,r){let l=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Pf),h.toneMapping=Bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new vn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Y(new Me,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Pf),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let b=this._cubeSize;Jl(s,v*b,_>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Y(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=If[(s-r-1)%If.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Y(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):zs;g>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zs}`);let p=[],y=0;for(let S=0;S<zs;++S){let A=S/x,M=Math.exp(-A*A/2);p.push(M),S===0?y+=M:S<g&&(y+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let v=this._sizeLods[s],b=3*v*(s>_-Sr?s-_+Sr:0),E=4*(this._cubeSize-v);Jl(e,b,E,3*v,2*v),l.setRenderTarget(e),l.render(h,Oh)}};function N1(i){let t=[],e=[],n=[],s=i,r=i-Sr+1+Cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Sr?l=Cf[o-i+Sr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){let S=E%3*2/3-1,A=E>2?0:-1,M=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];y.set(M,x*m*E),_.set(d,g*m*E);let w=[E,E,E,E,E,E];v.set(w,p*m*E)}let b=new ve;b.setAttribute("position",new $e(y,x)),b.setAttribute("uv",new $e(_,g)),b.setAttribute("faceIndex",new $e(v,p)),t.push(b),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lf(i,t,e){let n=new Ze(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function U1(i,t,e){let n=new Float32Array(zs),s=new N(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Df(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Nf(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function F1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===hl||l===ul,u=l===Ps||l===Is;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ar(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Ar(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function z1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function B1(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let b=y[_+0],E=y[_+1],S=y[_+2];d.push(b,E,E,S,S,b)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let b=_+0,E=_+1,S=_+2;d.push(b,E,E,S,S,b)}}else return;let g=new(Nh(d)?ao:ws)(d,1);g.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function k1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function O1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H1(i,t,e){let n=new WeakMap,s=new ue;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*h),S=new so(E,v,b,h);S.type=qn,S.needsUpdate=!0;let A=_*4;for(let w=0;w<h;w++){let R=g[w],D=p[w],F=y[w],q=v*b*4*w;for(let U=0;U<R.count;U++){let H=U*A;f===!0&&(s.fromBufferAttribute(R,U),E[q+H+0]=s.x,E[q+H+1]=s.y,E[q+H+2]=s.z,E[q+H+3]=0),m===!0&&(s.fromBufferAttribute(D,U),E[q+H+4]=s.x,E[q+H+5]=s.y,E[q+H+6]=s.z,E[q+H+7]=0),x===!0&&(s.fromBufferAttribute(F,U),E[q+H+8]=s.x,E[q+H+9]=s.y,E[q+H+10]=s.z,E[q+H+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:S,size:new ct(v,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function G1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qf=new ln,Uf=new po(1,1),tp=new so,ep=new Ra,np=new co,Ff=[],zf=[],Bf=new Float32Array(16),kf=new Float32Array(9),Of=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),je(e,n)}}function $1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),je(e,n)}}function Z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),je(e,n)}}function J1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=Lh,r=Uf):r=Qf,e.setTexture2D(t||r,s)}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ep,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||np,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tp,s)}function lv(i){switch(i){case 5126:return V1;case 35664:return W1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return $1;case 35676:return Z1;case 5124:case 35670:return J1;case 35667:case 35671:return K1;case 35668:case 35672:return j1;case 35669:case 35673:return Q1;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}function cv(i,t){i.uniform1fv(this.addr,t)}function hv(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function uv(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function dv(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function fv(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pv(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mv(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gv(i,t){i.uniform1iv(this.addr,t)}function xv(i,t){i.uniform2iv(this.addr,t)}function vv(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function _v(i,t){i.uniform1uiv(this.addr,t)}function Mv(i,t){i.uniform2uiv(this.addr,t)}function bv(i,t){i.uniform3uiv(this.addr,t)}function Ev(i,t){i.uniform4uiv(this.addr,t)}function wv(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qf,r[o])}function Sv(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ep,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||np,r[o])}function Av(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tp,r[o])}function Rv(i){switch(i){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return Mv;case 36295:return bv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lv(e.type)}},Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function Cv(i,t,e){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),o=Xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(e,c===void 0?new qh(a,i,t):new Yh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new $h(a),Hf(e,h)),e=h}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Cv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pv=37297,Iv=0;function Lv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vf=new ee;function Dv(i){he._getMatrix(Vf,he.workingColorSpace,i);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Lv(i.getShaderSource(t),a)}else return r}function Nv(i,t){let e=Dv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Uv(i,t){let e;switch(t){case sl:e="Linear";break;case rl:e="Reinhard";break;case ol:e="Cineon";break;case ki:e="ACESFilmic";break;case ll:e="AgX";break;case cl:e="Neutral";break;case al:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new N;function Fv(){he.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Bv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(Ov,Gv)}var Hv=new Map;function Gv(i,t){let e=ne[t];if(e===void 0){let n=Hv.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zh(e)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(Vv,Wv)}function Wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Xv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Za?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function qv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function $v(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case af:t="ENVMAP_BLENDING_MIX";break;case lf:t="ENVMAP_BLENDING_ADD";break}return t}function Zv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Xv(e),c=qv(e),u=Yv(e),h=$v(e),d=Zv(e),f=zv(e),m=Bv(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(g=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?ne.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Nv("linearToOutputTexel",e.outputColorSpace),Fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Zh(o),o=Xf(o,e),o=qf(o,e),a=Zh(a),a=Xf(a,e),a=qf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,b=Gf(s,s.VERTEX_SHADER,_),E=Gf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(b)||"",q=s.getShaderInfoLog(E)||"",U=D.trim(),H=F.trim(),j=q.trim(),k=!0,ut=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,E);else{let mt=Wf(s,b,"vertex"),Mt=Wf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+mt+`
`+Mt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||j==="")&&(ut=!1);ut&&(R.diagnostics={runnable:k,programLog:U,vertexShader:{log:H,prefix:g},fragmentShader:{log:j,prefix:p}})}s.deleteShader(b),s.deleteShader(E),A=new Tr(s,x),M=kv(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Pv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var Kv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=Kv++,this.code=t,this.usedTimes=0}};function jv(i,t,e,n,s,r,o){let a=new oo,l=new Jh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,w,R,D,F){let q=D.fog,U=F.geometry,H=M.isMeshStandardMaterial?D.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),k=j&&j.mapping===Po?j.image.height:null,ut=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let mt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Mt=mt!==void 0?mt.length:0,Ft=0;U.morphAttributes.position!==void 0&&(Ft=1),U.morphAttributes.normal!==void 0&&(Ft=2),U.morphAttributes.color!==void 0&&(Ft=3);let qt,V,et,z;if(ut){let _e=vi[ut];qt=_e.vertexShader,V=_e.fragmentShader}else qt=M.vertexShader,V=M.fragmentShader,l.update(M),et=l.getVertexShaderID(M),z=l.getFragmentShaderID(M);let O=i.getRenderTarget(),L=i.state.buffers.depth.getReversed(),G=F.isInstancedMesh===!0,W=F.isBatchedMesh===!0,Q=!!M.map,ht=!!M.matcap,P=!!j,K=!!M.aoMap,rt=!!M.lightMap,nt=!!M.bumpMap,tt=!!M.normalMap,ft=!!M.displacementMap,gt=!!M.emissiveMap,dt=!!M.metalnessMap,Nt=!!M.roughnessMap,Vt=M.anisotropy>0,I=M.clearcoat>0,T=M.dispersion>0,J=M.iridescence>0,ot=M.sheen>0,xt=M.transmission>0,at=Vt&&!!M.anisotropyMap,Gt=I&&!!M.clearcoatMap,Et=I&&!!M.clearcoatNormalMap,kt=I&&!!M.clearcoatRoughnessMap,Ot=J&&!!M.iridescenceMap,vt=J&&!!M.iridescenceThicknessMap,Ct=ot&&!!M.sheenColorMap,Jt=ot&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,Tt=!!M.specularColorMap,se=!!M.specularIntensityMap,B=xt&&!!M.transmissionMap,bt=xt&&!!M.thicknessMap,wt=!!M.gradientMap,Ut=!!M.alphaMap,yt=M.alphaTest>0,pt=!!M.alphaHash,Ht=!!M.extensions,Qt=Bi;M.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let Ce={shaderID:ut,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:V,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:W,batchingColor:W&&F._colorsTexture!==null,instancing:G,instancingColor:G&&F.instanceColor!==null,instancingMorph:G&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Es,alphaToCoverage:!!M.alphaToCoverage,map:Q,matcap:ht,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:k,aoMap:K,lightMap:rt,bumpMap:nt,normalMap:tt,displacementMap:d&&ft,emissiveMap:gt,normalMapObjectSpace:tt&&M.normalMapType===ff,normalMapTangentSpace:tt&&M.normalMapType===$l,metalnessMap:dt,roughnessMap:Nt,anisotropy:Vt,anisotropyMap:at,clearcoat:I,clearcoatMap:Gt,clearcoatNormalMap:Et,clearcoatRoughnessMap:kt,dispersion:T,iridescence:J,iridescenceMap:Ot,iridescenceThicknessMap:vt,sheen:ot,sheenColorMap:Ct,sheenRoughnessMap:Jt,specularMap:Wt,specularColorMap:Tt,specularIntensityMap:se,transmission:xt,transmissionMap:B,thicknessMap:bt,gradientMap:wt,opaque:M.transparent===!1&&M.blending===Ms&&M.alphaToCoverage===!1,alphaMap:Ut,alphaTest:yt,alphaHash:pt,combine:M.combine,mapUv:Q&&x(M.map.channel),aoMapUv:K&&x(M.aoMap.channel),lightMapUv:rt&&x(M.lightMap.channel),bumpMapUv:nt&&x(M.bumpMap.channel),normalMapUv:tt&&x(M.normalMap.channel),displacementMapUv:ft&&x(M.displacementMap.channel),emissiveMapUv:gt&&x(M.emissiveMap.channel),metalnessMapUv:dt&&x(M.metalnessMap.channel),roughnessMapUv:Nt&&x(M.roughnessMap.channel),anisotropyMapUv:at&&x(M.anisotropyMap.channel),clearcoatMapUv:Gt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(M.sheenRoughnessMap.channel),specularMapUv:Wt&&x(M.specularMap.channel),specularColorMapUv:Tt&&x(M.specularColorMap.channel),specularIntensityMapUv:se&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:bt&&x(M.thicknessMap.channel),alphaMapUv:Ut&&x(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(tt||Vt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Q||Ut),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:L,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ft,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Q&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:gt&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ge,flipSided:M.side===Je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&M.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)w.push(R),w.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(w,M),_(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=m[M.type],R;if(w){let D=vi[w];R=Hi.clone(D.uniforms)}else R=M.uniforms;return R}function b(M,w){let R;for(let D=0,F=u.length;D<F;D++){let q=u[D];if(q.cacheKey===w){R=q,++R.usedTimes;break}}return R===void 0&&(R=new Jv(i,w,M,r),u.push(R)),R}function E(M){if(--M.usedTimes===0){let w=u.indexOf(M);u[w]=u[u.length-1],u.pop(),M.destroy()}}function S(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:S,programs:u,dispose:A}}function Qv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ty(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||ty),n.length>1&&n.sort(d||Zf),s.length>1&&s.sort(d||Zf)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jf,i.set(n,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sy=0;function ry(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function oy(i){let t=new ny,e=iy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Kt,o=new Kt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,b=0,E=0,S=0;c.sort(ry);for(let M=0,w=c.length;M<w;M++){let R=c[M],D=R.color,F=R.intensity,q=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*F,h+=D.g*F,d+=D.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],F);S++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,k=e.get(R);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=H,f++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(D).multiplyScalar(F),H.distance=q,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;let j=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,j.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=U,v++}x++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(D).multiplyScalar(F),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=H,g++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let j=R.shadow,k=e.get(R);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=R.shadow.matrix,_++}n.point[m]=H,m++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==b||A.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,A.directionalLength=f,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=b,A.numLightProbes=S,n.version=sy++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Kf(i){let t=new oy(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ay(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kf(i),t.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`;function hy(i,t,e){let n=new gr,s=new ct,r=new ct,o=new ue,a=new Fa({depthPacking:df}),l=new za,c={},u=e.maxTextureSize,h={[Ni]:Je,[Je]:Ni,[ge]:ge},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:ly,fragmentShader:cy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Y(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let p=this.type;this.render=function(E,S,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(si),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==mi&&this.type===mi,q=p===mi&&this.type!==mi;for(let U=0,H=E.length;U<H;U++){let j=E[U],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ut=k.getFrameExtents();if(s.multiply(ut),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ut.x),s.x=r.x*ut.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ut.y),s.y=r.y*ut.y,k.mapSize.y=r.y)),k.map===null||F===!0||q===!0){let Mt=this.type!==mi?{minFilter:Sn,magFilter:Sn}:{};k.map!==null&&k.map.dispose(),k.map=new Ze(s.x,s.y,Mt),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let mt=k.getViewportCount();for(let Mt=0;Mt<mt;Mt++){let Ft=k.getViewport(Mt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),D.viewport(o),k.updateMatrices(j,Mt),n=k.getFrustum(),v(S,A,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===mi&&y(k,A),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,w,R)};function y(E,S){let A=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ze(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,A,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,A,f,x,null)}function _(E,S,A,M){let w=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)w=R;else if(w=A.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=w.uuid,F=S.uuid,q=c[D];q===void 0&&(q={},c[D]=q);let U=q[F];U===void 0&&(U=w.clone(),q[F]=U,S.addEventListener("dispose",b)),w=U}if(w.visible=S.visible,w.wireframe=S.wireframe,M===mi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:h[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=A}return w}function v(E,S,A,M,w){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===mi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let F=t.update(E),q=E.material;if(Array.isArray(q)){let U=F.groups;for(let H=0,j=U.length;H<j;H++){let k=U[H],ut=q[k.materialIndex];if(ut&&ut.visible){let mt=_(E,ut,M,w);E.onBeforeShadow(i,E,S,A,F,mt,k),i.renderBufferDirect(A,null,F,mt,E,k),E.onAfterShadow(i,E,S,A,F,mt,k)}}}else if(q.visible){let U=_(E,q,M,w);E.onBeforeShadow(i,E,S,A,F,U,null),i.renderBufferDirect(A,null,F,U,E,null),E.onAfterShadow(i,E,S,A,F,U,null)}}let D=E.children;for(let F=0,q=D.length;F<q;F++)v(D[F],S,A,M,w)}function b(E){E.target.removeEventListener("dispose",b);for(let A in c){let M=c[A],w=E.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var uy={[Ja]:Ka,[ja]:el,[Qa]:nl,[bs]:tl,[Ka]:Ja,[el]:ja,[nl]:Qa,[tl]:bs};function dy(i,t){function e(){let B=!1,bt=new ue,wt=null,Ut=new ue(0,0,0,0);return{setMask:function(yt){wt!==yt&&!B&&(i.colorMask(yt,yt,yt,yt),wt=yt)},setLocked:function(yt){B=yt},setClear:function(yt,pt,Ht,Qt,Ce){Ce===!0&&(yt*=Qt,pt*=Qt,Ht*=Qt),bt.set(yt,pt,Ht,Qt),Ut.equals(bt)===!1&&(i.clearColor(yt,pt,Ht,Qt),Ut.copy(bt))},reset:function(){B=!1,wt=null,Ut.set(-1,0,0,0)}}}function n(){let B=!1,bt=!1,wt=null,Ut=null,yt=null;return{setReversed:function(pt){if(bt!==pt){let Ht=t.get("EXT_clip_control");pt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),bt=pt;let Qt=yt;yt=null,this.setClear(Qt)}},getReversed:function(){return bt},setTest:function(pt){pt?O(i.DEPTH_TEST):L(i.DEPTH_TEST)},setMask:function(pt){wt!==pt&&!B&&(i.depthMask(pt),wt=pt)},setFunc:function(pt){if(bt&&(pt=uy[pt]),Ut!==pt){switch(pt){case Ja:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=pt}},setLocked:function(pt){B=pt},setClear:function(pt){yt!==pt&&(bt&&(pt=1-pt),i.clearDepth(pt),yt=pt)},reset:function(){B=!1,wt=null,Ut=null,yt=null,bt=!1}}}function s(){let B=!1,bt=null,wt=null,Ut=null,yt=null,pt=null,Ht=null,Qt=null,Ce=null;return{setTest:function(_e){B||(_e?O(i.STENCIL_TEST):L(i.STENCIL_TEST))},setMask:function(_e){bt!==_e&&!B&&(i.stencilMask(_e),bt=_e)},setFunc:function(_e,Ai,hi){(wt!==_e||Ut!==Ai||yt!==hi)&&(i.stencilFunc(_e,Ai,hi),wt=_e,Ut=Ai,yt=hi)},setOp:function(_e,Ai,hi){(pt!==_e||Ht!==Ai||Qt!==hi)&&(i.stencilOp(_e,Ai,hi),pt=_e,Ht=Ai,Qt=hi)},setLocked:function(_e){B=_e},setClear:function(_e){Ce!==_e&&(i.clearStencil(_e),Ce=_e)},reset:function(){B=!1,bt=null,wt=null,Ut=null,yt=null,pt=null,Ht=null,Qt=null,Ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,b=null,E=null,S=new It(0,0,0),A=0,M=!1,w=null,R=null,D=null,F=null,q=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=j>=2);let ut=null,mt={},Mt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),qt=new ue().fromArray(Mt),V=new ue().fromArray(Ft);function et(B,bt,wt,Ut){let yt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(B,pt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<wt;Ht++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(bt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return pt}let z={};z[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(bs),nt(!1),tt(_h),O(i.CULL_FACE),K(si);function O(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function L(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function G(B,bt){return h[B]!==bt?(i.bindFramebuffer(B,bt),h[B]=bt,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=bt),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function W(B,bt){let wt=f,Ut=!1;if(B){wt=d.get(bt),wt===void 0&&(wt=[],d.set(bt,wt));let yt=B.textures;if(wt.length!==yt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Ht=yt.length;pt<Ht;pt++)wt[pt]=i.COLOR_ATTACHMENT0+pt;wt.length=yt.length,Ut=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(wt)}function Q(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let ht={[es]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};ht[Xd]=i.MIN,ht[qd]=i.MAX;let P={[Yd]:i.ZERO,[$d]:i.ONE,[Zd]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[ef]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[Kd]:i.DST_ALPHA,[Jd]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[tf]:i.ONE_MINUS_DST_COLOR,[jd]:i.ONE_MINUS_DST_ALPHA,[nf]:i.CONSTANT_COLOR,[sf]:i.ONE_MINUS_CONSTANT_COLOR,[rf]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function K(B,bt,wt,Ut,yt,pt,Ht,Qt,Ce,_e){if(B===si){x===!0&&(L(i.BLEND),x=!1);return}if(x===!1&&(O(i.BLEND),x=!0),B!==Gd){if(B!==g||_e!==M){if((p!==es||v!==es)&&(i.blendEquation(i.FUNC_ADD),p=es,v=es),_e)switch(B){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,_=null,b=null,E=null,S.set(0,0,0),A=0,g=B,M=_e}return}yt=yt||bt,pt=pt||wt,Ht=Ht||Ut,(bt!==p||yt!==v)&&(i.blendEquationSeparate(ht[bt],ht[yt]),p=bt,v=yt),(wt!==y||Ut!==_||pt!==b||Ht!==E)&&(i.blendFuncSeparate(P[wt],P[Ut],P[pt],P[Ht]),y=wt,_=Ut,b=pt,E=Ht),(Qt.equals(S)===!1||Ce!==A)&&(i.blendColor(Qt.r,Qt.g,Qt.b,Ce),S.copy(Qt),A=Ce),g=B,M=!1}function rt(B,bt){B.side===ge?L(i.CULL_FACE):O(i.CULL_FACE);let wt=B.side===Je;bt&&(wt=!wt),nt(wt),B.blending===Ms&&B.transparent===!1?K(si):K(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ut=B.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):L(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(B){w!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),w=B)}function tt(B){B!==Od?(O(i.CULL_FACE),B!==R&&(B===_h?i.cullFace(i.BACK):B===Hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):L(i.CULL_FACE),R=B}function ft(B){B!==D&&(H&&i.lineWidth(B),D=B)}function gt(B,bt,wt){B?(O(i.POLYGON_OFFSET_FILL),(F!==bt||q!==wt)&&(i.polygonOffset(bt,wt),F=bt,q=wt)):L(i.POLYGON_OFFSET_FILL)}function dt(B){B?O(i.SCISSOR_TEST):L(i.SCISSOR_TEST)}function Nt(B){B===void 0&&(B=i.TEXTURE0+U-1),ut!==B&&(i.activeTexture(B),ut=B)}function Vt(B,bt,wt){wt===void 0&&(ut===null?wt=i.TEXTURE0+U-1:wt=ut);let Ut=mt[wt];Ut===void 0&&(Ut={type:void 0,texture:void 0},mt[wt]=Ut),(Ut.type!==B||Ut.texture!==bt)&&(ut!==wt&&(i.activeTexture(wt),ut=wt),i.bindTexture(B,bt||z[B]),Ut.type=B,Ut.texture=bt)}function I(){let B=mt[ut];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(B){qt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),qt.copy(B))}function Jt(B){V.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function Wt(B,bt){let wt=c.get(bt);wt===void 0&&(wt=new WeakMap,c.set(bt,wt));let Ut=wt.get(B);Ut===void 0&&(Ut=i.getUniformBlockIndex(bt,B.name),wt.set(B,Ut))}function Tt(B,bt){let Ut=c.get(bt).get(B);l.get(bt)!==Ut&&(i.uniformBlockBinding(bt,Ut,B.__bindingPointIndex),l.set(bt,Ut))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,mt={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,b=null,E=null,S=new It(0,0,0),A=0,M=!1,w=null,R=null,D=null,F=null,q=null,qt.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:L,bindFramebuffer:G,drawBuffers:W,useProgram:Q,setBlending:K,setMaterial:rt,setFlipSided:nt,setCullFace:tt,setLineWidth:ft,setPolygonOffset:gt,setScissorTest:dt,activeTexture:Nt,bindTexture:Vt,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:J,texImage2D:Ot,texImage3D:vt,updateUBOMapping:Wt,uniformBlockBinding:Tt,texStorage2D:Et,texStorage3D:kt,texSubImage2D:ot,texSubImage3D:xt,compressedTexSubImage2D:at,compressedTexSubImage3D:Gt,scissor:Ct,viewport:Jt,reset:se}}function fy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return f?new OffscreenCanvas(I,T):io("canvas")}function x(I,T,J){let ot=1,xt=Vt(I);if((xt.width>J||xt.height>J)&&(ot=J/Math.max(xt.width,xt.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let at=Math.floor(ot*xt.width),Gt=Math.floor(ot*xt.height);h===void 0&&(h=m(at,Gt));let Et=T?m(at,Gt):h;return Et.width=at,Et.height=Gt,Et.getContext("2d").drawImage(I,0,0,at,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+at+"x"+Gt+")."),Et}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,T,J,ot,xt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let at=T;if(T===i.RED&&(J===i.FLOAT&&(at=i.R32F),J===i.HALF_FLOAT&&(at=i.R16F),J===i.UNSIGNED_BYTE&&(at=i.R8)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.R8UI),J===i.UNSIGNED_SHORT&&(at=i.R16UI),J===i.UNSIGNED_INT&&(at=i.R32UI),J===i.BYTE&&(at=i.R8I),J===i.SHORT&&(at=i.R16I),J===i.INT&&(at=i.R32I)),T===i.RG&&(J===i.FLOAT&&(at=i.RG32F),J===i.HALF_FLOAT&&(at=i.RG16F),J===i.UNSIGNED_BYTE&&(at=i.RG8)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RG8UI),J===i.UNSIGNED_SHORT&&(at=i.RG16UI),J===i.UNSIGNED_INT&&(at=i.RG32UI),J===i.BYTE&&(at=i.RG8I),J===i.SHORT&&(at=i.RG16I),J===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGB8UI),J===i.UNSIGNED_SHORT&&(at=i.RGB16UI),J===i.UNSIGNED_INT&&(at=i.RGB32UI),J===i.BYTE&&(at=i.RGB8I),J===i.SHORT&&(at=i.RGB16I),J===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),J===i.UNSIGNED_INT&&(at=i.RGBA32UI),J===i.BYTE&&(at=i.RGBA8I),J===i.SHORT&&(at=i.RGBA16I),J===i.INT&&(at=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),T===i.RGBA){let Gt=xt?eo:he.getTransfer(ot);J===i.FLOAT&&(at=i.RGBA32F),J===i.HALF_FLOAT&&(at=i.RGBA16F),J===i.UNSIGNED_BYTE&&(at=Gt===ye?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(I,T){let J;return I?T===null||T===os||T===br?J=i.DEPTH24_STENCIL8:T===qn?J=i.DEPTH32F_STENCIL8:T===Mr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===os||T===br?J=i.DEPTH_COMPONENT24:T===qn?J=i.DEPTH_COMPONENT32F:T===Mr&&(J=i.DEPTH_COMPONENT16),J}function b(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function E(I){let T=I.target;T.removeEventListener("dispose",E),A(T),T.isVideoTexture&&u.delete(T)}function S(I){let T=I.target;T.removeEventListener("dispose",S),w(T)}function A(I){let T=n.get(I);if(T.__webglInit===void 0)return;let J=I.source,ot=d.get(J);if(ot){let xt=ot[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&M(I),Object.keys(ot).length===0&&d.delete(J)}n.remove(I)}function M(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let J=I.source,ot=d.get(J);delete ot[T.__cacheKey],o.memory.textures--}function w(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let xt=0;xt<T.__webglFramebuffer[ot].length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[ot][xt]);else i.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[ot]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=I.textures;for(let ot=0,xt=J.length;ot<xt;ot++){let at=n.get(J[ot]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(J[ot])}n.remove(I)}let R=0;function D(){R=0}function F(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function q(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function U(I,T){let J=n.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let ot=I.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(J,I,T);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function H(I,T){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){z(J,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function j(I,T){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){z(J,I,T);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function k(I,T){let J=n.get(I);if(I.version>0&&J.__version!==I.version){O(J,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let ut={[xn]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},mt={[Sn]:i.NEAREST,[hf]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Mt={[pf]:i.NEVER,[_f]:i.ALWAYS,[mf]:i.LESS,[Lh]:i.LEQUAL,[gf]:i.EQUAL,[yf]:i.GEQUAL,[xf]:i.GREATER,[vf]:i.NOTEQUAL};function Ft(I,T){if(T.type===qn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===dl||T.magFilter===Io||T.magFilter===xi||T.minFilter===ii||T.minFilter===dl||T.minFilter===Io||T.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ut[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ut[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ut[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,mt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,mt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Io&&T.minFilter!==xi||T.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qt(I,T){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",E));let ot=T.source,xt=d.get(ot);xt===void 0&&(xt={},d.set(ot,xt));let at=q(T);if(at!==I.__cacheKey){xt[at]===void 0&&(xt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),xt[at].usedTimes++;let Gt=xt[I.__cacheKey];Gt!==void 0&&(xt[I.__cacheKey].usedTimes--,Gt.usedTimes===0&&M(T)),I.__cacheKey=at,I.__webglTexture=xt[at].texture}return J}function V(I,T,J){return Math.floor(Math.floor(I/J)/T)}function et(I,T,J,ot){let at=I.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,ot,T.data);else{at.sort((vt,Ct)=>vt.start-Ct.start);let Gt=0;for(let vt=1;vt<at.length;vt++){let Ct=at[Gt],Jt=at[vt],Wt=Ct.start+Ct.count,Tt=V(Jt.start,T.width,4),se=V(Ct.start,T.width,4);Jt.start<=Wt+1&&Tt===se&&V(Jt.start+Jt.count-1,T.width,4)===Tt?Ct.count=Math.max(Ct.count,Jt.start+Jt.count-Ct.start):(++Gt,at[Gt]=Jt)}at.length=Gt+1;let Et=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ot=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let vt=0,Ct=at.length;vt<Ct;vt++){let Jt=at[vt],Wt=Math.floor(Jt.start/4),Tt=Math.ceil(Jt.count/4),se=Wt%T.width,B=Math.floor(Wt/T.width),bt=Tt,wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,se,B,bt,wt,J,ot,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function z(I,T,J){let ot=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=i.TEXTURE_3D);let xt=qt(I,T),at=T.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+J);let Gt=n.get(at);if(at.version!==Gt.__version||xt===!0){e.activeTexture(i.TEXTURE0+J);let Et=he.getPrimaries(he.workingColorSpace),kt=T.colorSpace===Oi?null:he.getPrimaries(T.colorSpace),Ot=T.colorSpace===Oi||Et===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let vt=x(T.image,!1,s.maxTextureSize);vt=Nt(T,vt);let Ct=r.convert(T.format,T.colorSpace),Jt=r.convert(T.type),Wt=_(T.internalFormat,Ct,Jt,T.colorSpace,T.isVideoTexture);Ft(ot,T);let Tt,se=T.mipmaps,B=T.isVideoTexture!==!0,bt=Gt.__version===void 0||xt===!0,wt=at.dataReady,Ut=b(T,vt);if(T.isDepthTexture)Wt=v(T.format===Er,T.type),bt&&(B?e.texStorage2D(i.TEXTURE_2D,1,Wt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,vt.width,vt.height,0,Ct,Jt,null));else if(T.isDataTexture)if(se.length>0){B&&bt&&e.texStorage2D(i.TEXTURE_2D,Ut,Wt,se[0].width,se[0].height);for(let yt=0,pt=se.length;yt<pt;yt++)Tt=se[yt],B?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,yt,Wt,Tt.width,Tt.height,0,Ct,Jt,Tt.data);T.generateMipmaps=!1}else B?(bt&&e.texStorage2D(i.TEXTURE_2D,Ut,Wt,vt.width,vt.height),wt&&et(T,vt,Ct,Jt)):e.texImage2D(i.TEXTURE_2D,0,Wt,vt.width,vt.height,0,Ct,Jt,vt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Wt,se[0].width,se[0].height,vt.depth);for(let yt=0,pt=se.length;yt<pt;yt++)if(Tt=se[yt],T.format!==Bn)if(Ct!==null)if(B){if(wt)if(T.layerUpdates.size>0){let Ht=kh(Tt.width,Tt.height,T.format,T.type);for(let Qt of T.layerUpdates){let Ce=Tt.data.subarray(Qt*Ht/Tt.data.BYTES_PER_ELEMENT,(Qt+1)*Ht/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Qt,Tt.width,Tt.height,1,Ct,Ce)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Tt.width,Tt.height,vt.depth,Ct,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Wt,Tt.width,Tt.height,vt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Tt.width,Tt.height,vt.depth,Ct,Jt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Wt,Tt.width,Tt.height,vt.depth,0,Ct,Jt,Tt.data)}else{B&&bt&&e.texStorage2D(i.TEXTURE_2D,Ut,Wt,se[0].width,se[0].height);for(let yt=0,pt=se.length;yt<pt;yt++)Tt=se[yt],T.format!==Bn?Ct!==null?B?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,yt,Wt,Tt.width,Tt.height,0,Ct,Jt,Tt.data)}else if(T.isDataArrayTexture)if(B){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Wt,vt.width,vt.height,vt.depth),wt)if(T.layerUpdates.size>0){let yt=kh(vt.width,vt.height,T.format,T.type);for(let pt of T.layerUpdates){let Ht=vt.data.subarray(pt*yt/vt.data.BYTES_PER_ELEMENT,(pt+1)*yt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,vt.width,vt.height,1,Ct,Jt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ct,Jt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,vt.width,vt.height,vt.depth,0,Ct,Jt,vt.data);else if(T.isData3DTexture)B?(bt&&e.texStorage3D(i.TEXTURE_3D,Ut,Wt,vt.width,vt.height,vt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ct,Jt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,vt.width,vt.height,vt.depth,0,Ct,Jt,vt.data);else if(T.isFramebufferTexture){if(bt)if(B)e.texStorage2D(i.TEXTURE_2D,Ut,Wt,vt.width,vt.height);else{let yt=vt.width,pt=vt.height;for(let Ht=0;Ht<Ut;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Wt,yt,pt,0,Ct,Jt,null),yt>>=1,pt>>=1}}else if(se.length>0){if(B&&bt){let yt=Vt(se[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Wt,yt.width,yt.height)}for(let yt=0,pt=se.length;yt<pt;yt++)Tt=se[yt],B?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ct,Jt,Tt):e.texImage2D(i.TEXTURE_2D,yt,Wt,Ct,Jt,Tt);T.generateMipmaps=!1}else if(B){if(bt){let yt=Vt(vt);e.texStorage2D(i.TEXTURE_2D,Ut,Wt,yt.width,yt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Jt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ct,Jt,vt);g(T)&&p(ot),Gt.__version=at.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function O(I,T,J){if(T.image.length!==6)return;let ot=qt(I,T),xt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);let at=n.get(xt);if(xt.version!==at.__version||ot===!0){e.activeTexture(i.TEXTURE0+J);let Gt=he.getPrimaries(he.workingColorSpace),Et=T.colorSpace===Oi?null:he.getPrimaries(T.colorSpace),kt=T.colorSpace===Oi||Gt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Ot=T.isCompressedTexture||T.image[0].isCompressedTexture,vt=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let pt=0;pt<6;pt++)!Ot&&!vt?Ct[pt]=x(T.image[pt],!0,s.maxCubemapSize):Ct[pt]=vt?T.image[pt].image:T.image[pt],Ct[pt]=Nt(T,Ct[pt]);let Jt=Ct[0],Wt=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),se=_(T.internalFormat,Wt,Tt,T.colorSpace),B=T.isVideoTexture!==!0,bt=at.__version===void 0||ot===!0,wt=xt.dataReady,Ut=b(T,Jt);Ft(i.TEXTURE_CUBE_MAP,T);let yt;if(Ot){B&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,se,Jt.width,Jt.height);for(let pt=0;pt<6;pt++){yt=Ct[pt].mipmaps;for(let Ht=0;Ht<yt.length;Ht++){let Qt=yt[Ht];T.format!==Bn?Wt!==null?B?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,Qt.width,Qt.height,Wt,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,se,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,Qt.width,Qt.height,Wt,Tt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,se,Qt.width,Qt.height,0,Wt,Tt,Qt.data)}}}else{if(yt=T.mipmaps,B&&bt){yt.length>0&&Ut++;let pt=Vt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,se,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(vt){B?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ct[pt].width,Ct[pt].height,Wt,Tt,Ct[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,se,Ct[pt].width,Ct[pt].height,0,Wt,Tt,Ct[pt].data);for(let Ht=0;Ht<yt.length;Ht++){let Ce=yt[Ht].image[pt].image;B?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,Ce.width,Ce.height,Wt,Tt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,se,Ce.width,Ce.height,0,Wt,Tt,Ce.data)}}else{B?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Wt,Tt,Ct[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,se,Wt,Tt,Ct[pt]);for(let Ht=0;Ht<yt.length;Ht++){let Qt=yt[Ht];B?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,Wt,Tt,Qt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,se,Wt,Tt,Qt.image[pt])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),at.__version=xt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function L(I,T,J,ot,xt,at){let Gt=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),kt=_(J.internalFormat,Gt,Et,J.colorSpace),Ot=n.get(T),vt=n.get(J);if(vt.__renderTarget=T,!Ot.__hasExternalTextures){let Ct=Math.max(1,T.width>>at),Jt=Math.max(1,T.height>>at);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,at,kt,Ct,Jt,T.depth,0,Gt,Et,null):e.texImage2D(xt,at,kt,Ct,Jt,0,Gt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,xt,vt.__webglTexture,0,ft(T)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,xt,vt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(I,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let ot=T.depthTexture,xt=ot&&ot.isDepthTexture?ot.type:null,at=v(T.stencilBuffer,xt),Gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=ft(T);gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,at,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,I)}else{let ot=T.textures;for(let xt=0;xt<ot.length;xt++){let at=ot[xt],Gt=r.convert(at.format,at.colorSpace),Et=r.convert(at.type),kt=_(at.internalFormat,Gt,Et,at.colorSpace),Ot=ft(T);J&&gt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,kt,T.width,T.height):gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,kt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,kt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(T.depthTexture);ot.__renderTarget=T,(!ot.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let xt=ot.__webglTexture,at=ft(T);if(T.depthTexture.format===hr)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(T.depthTexture.format===Er)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Q(I){let T=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",xt)};ot.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=ot}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let ot=I.texture.mipmaps;ot&&ot.length>0?W(T.__webglFramebuffer[0],I):W(T.__webglFramebuffer,I)}else if(J){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=i.createRenderbuffer(),G(T.__webglDepthbuffer[ot],I,!1);else{let xt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,at)}}else{let ot=I.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),G(T.__webglDepthbuffer,I,!1);else{let xt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,T,J){let ot=n.get(I);T!==void 0&&L(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Q(I)}function P(I){let T=I.texture,J=n.get(I),ot=n.get(T);I.addEventListener("dispose",S);let xt=I.textures,at=I.isWebGLCubeRenderTarget===!0,Gt=xt.length>1;if(Gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=T.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[Et]=[];for(let kt=0;kt<T.mipmaps.length;kt++)J.__webglFramebuffer[Et][kt]=i.createFramebuffer()}else J.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let Et=0;Et<T.mipmaps.length;Et++)J.__webglFramebuffer[Et]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Et=0,kt=xt.length;Et<kt;Et++){let Ot=n.get(xt[Et]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&gt(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Et=0;Et<xt.length;Et++){let kt=xt[Et];J.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Et]);let Ot=r.convert(kt.format,kt.colorSpace),vt=r.convert(kt.type),Ct=_(kt.internalFormat,Ot,vt,kt.colorSpace,I.isXRRenderTarget===!0),Jt=ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,J.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),G(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,T);for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)L(J.__webglFramebuffer[Et][kt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,kt);else L(J.__webglFramebuffer[Et],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Et=0,kt=xt.length;Et<kt;Et++){let Ot=xt[Et],vt=n.get(Ot),Ct=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,vt.__webglTexture),Ft(Ct,Ot),L(J.__webglFramebuffer,I,Ot,i.COLOR_ATTACHMENT0+Et,Ct,0),g(Ot)&&p(Ct)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ot.__webglTexture),Ft(Et,T),T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)L(J.__webglFramebuffer[kt],I,T,i.COLOR_ATTACHMENT0,Et,kt);else L(J.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Et,0);g(T)&&p(Et),e.unbindTexture()}I.depthBuffer&&Q(I)}function K(I){let T=I.textures;for(let J=0,ot=T.length;J<ot;J++){let xt=T[J];if(g(xt)){let at=y(I),Gt=n.get(xt).__webglTexture;e.bindTexture(at,Gt),p(at),e.unbindTexture()}}}let rt=[],nt=[];function tt(I){if(I.samples>0){if(gt(I)===!1){let T=I.textures,J=I.width,ot=I.height,xt=i.COLOR_BUFFER_BIT,at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(I),Et=T.length>1;if(Et)for(let Ot=0;Ot<T.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);let kt=I.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Ot=0;Ot<T.length;Ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ot]);let vt=n.get(T[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,J,ot,0,0,J,ot,xt,i.NEAREST),l===!0&&(rt.length=0,nt.length=0,rt.push(i.COLOR_ATTACHMENT0+Ot),I.depthBuffer&&I.resolveDepthBuffer===!1&&(rt.push(at),nt.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Ot=0;Ot<T.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ot]);let vt=n.get(T[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ft(I){return Math.min(s.maxSamples,I.samples)}function gt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Nt(I,T){let J=I.colorSpace,ot=I.format,xt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Es&&J!==Oi&&(he.getTransfer(J)===ye?(ot!==Bn||xt!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=ht,this.setupRenderTarget=P,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=L,this.useMultisampledRTT=gt}function py(i,t){function e(n,s=Oi){let r,o=he.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Ph)return i.RGB;if(n===Bn)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Ih)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Uo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===Ml||n===bl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Sl||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Sl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===zl||n===Bl||n===kl||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Gl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new jh,p={},y=e.getContextAttributes(),_=null,v=null,b=[],E=[],S=new ct,A=null,M=new Ve;M.viewport=new ue;let w=new Ve;w.viewport=new ue;let R=[M,w],D=new $a,F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let O=b[z];return O===void 0&&(O=new fr,b[z]=O),O.getTargetRaySpace()},this.getControllerGrip=function(z){let O=b[z];return O===void 0&&(O=new fr,b[z]=O),O.getGripSpace()},this.getHand=function(z){let O=b[z];return O===void 0&&(O=new fr,b[z]=O),O.getHandSpace()};function U(z){let O=E.indexOf(z.inputSource);if(O===-1)return;let L=b[O];L!==void 0&&(L.update(z.inputSource,z.frame,c||o),L.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let z=0;z<b.length;z++){let O=E[z];O!==null&&(E[z]=null,b[z].disconnect(O))}F=null,q=null,g.reset();for(let z in p)delete p[z];t.setRenderTarget(_),f=null,d=null,h=null,s=null,v=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let L=null,G=null,W=null;y.depth&&(W=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,L=y.stencil?Er:hr,G=y.stencil?br:os);let Q={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ze(d.textureWidth,d.textureHeight,{format:Bn,type:ri,depthTexture:new po(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,L),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let L={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,L),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ze(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(z){for(let O=0;O<z.removed.length;O++){let L=z.removed[O],G=E.indexOf(L);G>=0&&(E[G]=null,b[G].disconnect(L))}for(let O=0;O<z.added.length;O++){let L=z.added[O],G=E.indexOf(L);if(G===-1){for(let Q=0;Q<b.length;Q++)if(Q>=E.length){E.push(L),G=Q;break}else if(E[Q]===null){E[Q]=L,G=Q;break}if(G===-1)break}let W=b[G];W&&W.connect(L)}}let k=new N,ut=new N;function mt(z,O,L){k.setFromMatrixPosition(O.matrixWorld),ut.setFromMatrixPosition(L.matrixWorld);let G=k.distanceTo(ut),W=O.projectionMatrix.elements,Q=L.projectionMatrix.elements,ht=W[14]/(W[10]-1),P=W[14]/(W[10]+1),K=(W[9]+1)/W[5],rt=(W[9]-1)/W[5],nt=(W[8]-1)/W[0],tt=(Q[8]+1)/Q[0],ft=ht*nt,gt=ht*tt,dt=G/(-nt+tt),Nt=dt*-nt;if(O.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Nt),z.translateZ(dt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),W[10]===-1)z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Vt=ht+dt,I=P+dt,T=ft-Nt,J=gt+(G-Nt),ot=K*P/I*Vt,xt=rt*P/I*Vt;z.projectionMatrix.makePerspective(T,J,ot,xt,Vt,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Mt(z,O){O===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(O.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let O=z.near,L=z.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(L=g.depthFar)),D.near=w.near=M.near=O,D.far=w.far=M.far=L,(F!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,q=D.far),D.layers.mask=z.layers.mask|6,M.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let G=z.parent,W=D.cameras;Mt(D,G);for(let Q=0;Q<W.length;Q++)Mt(W[Q],G);W.length===2?mt(D,M,w):D.projectionMatrix.copy(M.projectionMatrix),Ft(z,D,G)};function Ft(z,O,L){L===null?z.matrix.copy(O.matrixWorld):(z.matrix.copy(L.matrixWorld),z.matrix.invert(),z.matrix.multiply(O.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Sa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(z){return p[z]};let qt=null;function V(z,O){if(u=O.getViewerPose(c||o),m=O,u!==null){let L=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let G=!1;L.length!==D.cameras.length&&(D.cameras.length=0,G=!0);for(let P=0;P<L.length;P++){let K=L[P],rt=null;if(f!==null)rt=f.getViewport(K);else{let tt=h.getViewSubImage(d,K);rt=tt.viewport,P===0&&(t.setRenderTargetTextures(v,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(v))}let nt=R[P];nt===void 0&&(nt=new Ve,nt.layers.enable(P),nt.viewport=new ue,R[P]=nt),nt.matrix.fromArray(K.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(K.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(rt.x,rt.y,rt.width,rt.height),P===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),G===!0&&D.cameras.push(nt)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let P=h.getDepthInformation(L[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(W&&W.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let P=0;P<L.length;P++){let K=L[P].camera;if(K){let rt=p[K];rt||(rt=new mo,p[K]=rt);let nt=h.getCameraImage(K);rt.sourceTexture=nt}}}}for(let L=0;L<b.length;L++){let G=E[L],W=b[L];G!==null&&W!==void 0&&W.update(G,O,c||o)}qt&&qt(z,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),m=null}let et=new jf;et.setAnimationLoop(V),this.setAnimationLoop=function(z){qt=z},this.dispose=function(){}}},Us=new sn,xy=new Kt;function vy(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(Us)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(m(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(y,b);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),b=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,S=v.length;E<S;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,w=A.length;M<w;M++){let R=A[M];if(f(R,E,M,b)===!0){let D=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],q=0;for(let U=0;U<F.length;U++){let H=F[U],j=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+q,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,b){let E=y.value,S=_+"_"+v;if(b[S]===void 0)return typeof E=="number"||typeof E=="boolean"?b[S]=E:b[S]=E.clone(),!0;{let A=b[S];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[S]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(y){let _=y.uniforms,v=0,b=16;for(let S=0,A=_.length;S<A;S++){let M=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,R=M.length;w<R;w++){let D=M[w],F=Array.isArray(D.value)?D.value:[D.value];for(let q=0,U=F.length;q<U;q++){let H=F[q],j=x(H),k=v%b,ut=k%j.boundary,mt=k+ut;v+=ut,mt!==0&&b-mt<j.storage&&(v+=b-mt),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=j.storage}}}let E=v%b;return E>0&&(v+=b-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Bs=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=me;let E=0,S=0,A=null,M=-1,w=null,R=new ue,D=new ue,F=null,q=new It(0),U=0,H=e.width,j=e.height,k=1,ut=null,mt=null,Mt=new ue(0,0,H,j),Ft=new ue(0,0,H,j),qt=!1,V=new gr,et=!1,z=!1,O=new Kt,L=new N,G=new ue,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ht(){return A===null?k:1}let P=n;function K(C,X){return e.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",yt,!1),P===null){let X="webgl2";if(P=K(X,C),P===null)throw K(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let rt,nt,tt,ft,gt,dt,Nt,Vt,I,T,J,ot,xt,at,Gt,Et,kt,Ot,vt,Ct,Jt,Wt,Tt,se;function B(){rt=new z1(P),rt.init(),Wt=new py(P,rt),nt=new P1(P,rt,t,Wt),tt=new dy(P,rt),nt.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),ft=new O1(P),gt=new Qv,dt=new fy(P,rt,tt,gt,nt,Wt,ft),Nt=new L1(v),Vt=new F1(v),I=new qm(P),Tt=new R1(P,I),T=new B1(P,I,ft,Tt),J=new G1(P,T,I,ft),vt=new H1(P,nt,dt),Et=new I1(gt),ot=new jv(v,Nt,Vt,rt,nt,Tt,Et),xt=new vy(v,gt),at=new ey,Gt=new ay(rt),Ot=new A1(v,Nt,Vt,tt,J,f,l),kt=new hy(v,J,nt),se=new yy(P,ft,nt,tt),Ct=new C1(P,rt,ft),Jt=new k1(P,rt,ft),ft.programs=ot.programs,v.capabilities=nt,v.extensions=rt,v.properties=gt,v.renderLists=at,v.shadowMap=kt,v.state=tt,v.info=ft}B();let bt=new Qh(v,P);this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(H,j,!1))},this.getSize=function(C){return C.set(H,j)},this.setSize=function(C,X,it=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,j=X,e.width=Math.floor(C*k),e.height=Math.floor(X*k),it===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(H*k,j*k).floor()},this.setDrawingBufferSize=function(C,X,it){H=C,j=X,k=it,e.width=Math.floor(C*it),e.height=Math.floor(X*it),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(Mt)},this.setViewport=function(C,X,it,st){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,X,it,st),tt.viewport(R.copy(Mt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Ft)},this.setScissor=function(C,X,it,st){C.isVector4?Ft.set(C.x,C.y,C.z,C.w):Ft.set(C,X,it,st),tt.scissor(D.copy(Ft).multiplyScalar(k).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(C){tt.setScissorTest(qt=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){mt=C},this.getClearColor=function(C){return C.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,it=!0){let st=0;if(C){let Z=!1;if(A!==null){let _t=A.texture.format;Z=_t===yl||_t===vl||_t===xl}if(Z){let _t=A.texture.type,Rt=_t===ri||_t===os||_t===Mr||_t===br||_t===pl||_t===ml,Bt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),$t=Bt.r,jt=Bt.g,Xt=Bt.b;Rt?(m[0]=$t,m[1]=jt,m[2]=Xt,m[3]=Lt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=$t,x[1]=jt,x[2]=Xt,x[3]=Lt,P.clearBufferiv(P.COLOR,0,x))}else st|=P.COLOR_BUFFER_BIT}X&&(st|=P.DEPTH_BUFFER_BIT),it&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ot.dispose(),at.dispose(),Gt.dispose(),gt.dispose(),Nt.dispose(),Vt.dispose(),J.dispose(),Tt.dispose(),se.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",hi),bt.removeEventListener("sessionend",nd),fs.stop()};function wt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=ft.autoReset,X=kt.enabled,it=kt.autoUpdate,st=kt.needsUpdate,Z=kt.type;B(),ft.autoReset=C,kt.enabled=X,kt.autoUpdate=it,kt.needsUpdate=st,kt.type=Z}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pt(C){let X=C.target;X.removeEventListener("dispose",pt),Ht(X)}function Ht(C){Qt(C),gt.remove(C)}function Qt(C){let X=gt.get(C).programs;X!==void 0&&(X.forEach(function(it){ot.releaseProgram(it)}),C.isShaderMaterial&&ot.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,it,st,Z,_t){X===null&&(X=W);let Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,Bt=S0(C,X,it,st,Z);tt.setMaterial(st,Rt);let Lt=it.index,$t=1;if(st.wireframe===!0){if(Lt=T.getWireframeAttribute(it),Lt===void 0)return;$t=2}let jt=it.drawRange,Xt=it.attributes.position,le=jt.start*$t,Ee=(jt.start+jt.count)*$t;_t!==null&&(le=Math.max(le,_t.start*$t),Ee=Math.min(Ee,(_t.start+_t.count)*$t)),Lt!==null?(le=Math.max(le,0),Ee=Math.min(Ee,Lt.count)):Xt!=null&&(le=Math.max(le,0),Ee=Math.min(Ee,Xt.count));let Oe=Ee-le;if(Oe<0||Oe===1/0)return;Tt.setup(Z,st,Bt,it,Lt);let Ie,Te=Ct;if(Lt!==null&&(Ie=I.get(Lt),Te=Jt,Te.setIndex(Ie)),Z.isMesh)st.wireframe===!0?(tt.setLineWidth(st.wireframeLinewidth*ht()),Te.setMode(P.LINES)):Te.setMode(P.TRIANGLES);else if(Z.isLine){let Yt=st.linewidth;Yt===void 0&&(Yt=1),tt.setLineWidth(Yt*ht()),Z.isLineSegments?Te.setMode(P.LINES):Z.isLineLoop?Te.setMode(P.LINE_LOOP):Te.setMode(P.LINE_STRIP)}else Z.isPoints?Te.setMode(P.POINTS):Z.isSprite&&Te.setMode(P.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Te.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Yt=Z._multiDrawStarts,Fe=Z._multiDrawCounts,xe=Z._multiDrawCount,Pn=Lt?I.get(Lt).bytesPerElement:1,Zs=gt.get(st).currentProgram.getUniforms();for(let In=0;In<xe;In++)Zs.setValue(P,"_gl_DrawID",In),Te.render(Yt[In]/Pn,Fe[In])}else if(Z.isInstancedMesh)Te.renderInstances(le,Oe,Z.count);else if(it.isInstancedBufferGeometry){let Yt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Fe=Math.min(it.instanceCount,Yt);Te.renderInstances(le,Oe,Fe)}else Te.render(le,Oe)};function Ce(C,X,it){C.transparent===!0&&C.side===ge&&C.forceSinglePass===!1?(C.side=Je,C.needsUpdate=!0,Jo(C,X,it),C.side=Ni,C.needsUpdate=!0,Jo(C,X,it),C.side=ge):Jo(C,X,it)}this.compile=function(C,X,it=null){it===null&&(it=C),p=Gt.get(it),p.init(X),_.push(p),it.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),C!==it&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let st=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _t=Z.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let Bt=_t[Rt];Ce(Bt,it,Z),st.add(Bt)}else Ce(_t,it,Z),st.add(_t)}),p=_.pop(),st},this.compileAsync=function(C,X,it=null){let st=this.compile(C,X,it);return new Promise(Z=>{function _t(){if(st.forEach(function(Rt){gt.get(Rt).currentProgram.isReady()&&st.delete(Rt)}),st.size===0){Z(C);return}setTimeout(_t,10)}rt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let _e=null;function Ai(C){_e&&_e(C)}function hi(){fs.stop()}function nd(){fs.start()}let fs=new jf;fs.setAnimationLoop(Ai),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(C){_e=C,bt.setAnimationLoop(C),C===null?fs.stop():fs.start()},bt.addEventListener("sessionstart",hi),bt.addEventListener("sessionend",nd),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(X),X=bt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,X,A),p=Gt.get(C,_.length),p.init(X),_.push(p),O.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V.setFromProjectionMatrix(O,ni,X.reversedDepth),z=this.localClippingEnabled,et=Et.init(this.clippingPlanes,z),g=at.get(C,y.length),g.init(),y.push(g),bt.enabled===!0&&bt.isPresenting===!0){let _t=v.xr.getDepthSensingMesh();_t!==null&&Pc(_t,X,-1/0,v.sortObjects)}Pc(C,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ut,mt),Q=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Q&&Ot.addToRenderList(g,C),this.info.render.frame++,et===!0&&Et.beginShadows();let it=p.state.shadowsArray;kt.render(it,C,X),et===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,Z=g.transmissive;if(p.setupLights(),X.isArrayCamera){let _t=X.cameras;if(Z.length>0)for(let Rt=0,Bt=_t.length;Rt<Bt;Rt++){let Lt=_t[Rt];sd(st,Z,C,Lt)}Q&&Ot.render(C);for(let Rt=0,Bt=_t.length;Rt<Bt;Rt++){let Lt=_t[Rt];id(g,C,Lt,Lt.viewport)}}else Z.length>0&&sd(st,Z,C,X),Q&&Ot.render(C),id(g,C,X);A!==null&&S===0&&(dt.updateMultisampleRenderTarget(A),dt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,X),Tt.resetDefaultState(),M=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&Et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Pc(C,X,it,st){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||V.intersectsSprite(C)){st&&G.setFromMatrixPosition(C.matrixWorld).applyMatrix4(O);let Rt=J.update(C),Bt=C.material;Bt.visible&&g.push(C,Rt,Bt,it,G.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||V.intersectsObject(C))){let Rt=J.update(C),Bt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),G.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),G.copy(Rt.boundingSphere.center)),G.applyMatrix4(C.matrixWorld).applyMatrix4(O)),Array.isArray(Bt)){let Lt=Rt.groups;for(let $t=0,jt=Lt.length;$t<jt;$t++){let Xt=Lt[$t],le=Bt[Xt.materialIndex];le&&le.visible&&g.push(C,Rt,le,it,G.z,Xt)}}else Bt.visible&&g.push(C,Rt,Bt,it,G.z,null)}}let _t=C.children;for(let Rt=0,Bt=_t.length;Rt<Bt;Rt++)Pc(_t[Rt],X,it,st)}function id(C,X,it,st){let Z=C.opaque,_t=C.transmissive,Rt=C.transparent;p.setupLightsView(it),et===!0&&Et.setGlobalState(v.clippingPlanes,it),st&&tt.viewport(R.copy(st)),Z.length>0&&Zo(Z,X,it),_t.length>0&&Zo(_t,X,it),Rt.length>0&&Zo(Rt,X,it),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function sd(C,X,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new Ze(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Mn:ri,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let _t=p.state.transmissionRenderTarget[st.id],Rt=st.viewport||R;_t.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);let Bt=v.getRenderTarget(),Lt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(_t),v.getClearColor(q),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Q&&Ot.render(it);let jt=v.toneMapping;v.toneMapping=Bi;let Xt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),et===!0&&Et.setGlobalState(v.clippingPlanes,st),Zo(C,it,st),dt.updateMultisampleRenderTarget(_t),dt.updateRenderTargetMipmap(_t),rt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Ee=0,Oe=X.length;Ee<Oe;Ee++){let Ie=X[Ee],Te=Ie.object,Yt=Ie.geometry,Fe=Ie.material,xe=Ie.group;if(Fe.side===ge&&Te.layers.test(st.layers)){let Pn=Fe.side;Fe.side=Je,Fe.needsUpdate=!0,rd(Te,it,st,Yt,Fe,xe),Fe.side=Pn,Fe.needsUpdate=!0,le=!0}}le===!0&&(dt.updateMultisampleRenderTarget(_t),dt.updateRenderTargetMipmap(_t))}v.setRenderTarget(Bt,Lt,$t),v.setClearColor(q,U),Xt!==void 0&&(st.viewport=Xt),v.toneMapping=jt}function Zo(C,X,it){let st=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,_t=C.length;Z<_t;Z++){let Rt=C[Z],Bt=Rt.object,Lt=Rt.geometry,$t=Rt.group,jt=Rt.material;jt.allowOverride===!0&&st!==null&&(jt=st),Bt.layers.test(it.layers)&&rd(Bt,X,it,Lt,jt,$t)}}function rd(C,X,it,st,Z,_t){C.onBeforeRender(v,X,it,st,Z,_t),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(v,X,it,st,C,_t),Z.transparent===!0&&Z.side===ge&&Z.forceSinglePass===!1?(Z.side=Je,Z.needsUpdate=!0,v.renderBufferDirect(it,X,st,Z,C,_t),Z.side=Ni,Z.needsUpdate=!0,v.renderBufferDirect(it,X,st,Z,C,_t),Z.side=ge):v.renderBufferDirect(it,X,st,Z,C,_t),C.onAfterRender(v,X,it,st,Z,_t)}function Jo(C,X,it){X.isScene!==!0&&(X=W);let st=gt.get(C),Z=p.state.lights,_t=p.state.shadowsArray,Rt=Z.state.version,Bt=ot.getParameters(C,Z.state,_t,X,it),Lt=ot.getProgramCacheKey(Bt),$t=st.programs;st.environment=C.isMeshStandardMaterial?X.environment:null,st.fog=X.fog,st.envMap=(C.isMeshStandardMaterial?Vt:Nt).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",pt),$t=new Map,st.programs=$t);let jt=$t.get(Lt);if(jt!==void 0){if(st.currentProgram===jt&&st.lightsStateVersion===Rt)return ad(C,Bt),jt}else Bt.uniforms=ot.getUniforms(C),C.onBeforeCompile(Bt,v),jt=ot.acquireProgram(Bt,Lt),$t.set(Lt,jt),st.uniforms=Bt.uniforms;let Xt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=Et.uniform),ad(C,Bt),st.needsLights=A0(C),st.lightsStateVersion=Rt,st.needsLights&&(Xt.ambientLightColor.value=Z.state.ambient,Xt.lightProbe.value=Z.state.probe,Xt.directionalLights.value=Z.state.directional,Xt.directionalLightShadows.value=Z.state.directionalShadow,Xt.spotLights.value=Z.state.spot,Xt.spotLightShadows.value=Z.state.spotShadow,Xt.rectAreaLights.value=Z.state.rectArea,Xt.ltc_1.value=Z.state.rectAreaLTC1,Xt.ltc_2.value=Z.state.rectAreaLTC2,Xt.pointLights.value=Z.state.point,Xt.pointLightShadows.value=Z.state.pointShadow,Xt.hemisphereLights.value=Z.state.hemi,Xt.directionalShadowMap.value=Z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xt.spotShadowMap.value=Z.state.spotShadowMap,Xt.spotLightMatrix.value=Z.state.spotLightMatrix,Xt.spotLightMap.value=Z.state.spotLightMap,Xt.pointShadowMap.value=Z.state.pointShadowMap,Xt.pointShadowMatrix.value=Z.state.pointShadowMatrix),st.currentProgram=jt,st.uniformsList=null,jt}function od(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Tr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function ad(C,X){let it=gt.get(C);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function S0(C,X,it,st,Z){X.isScene!==!0&&(X=W),dt.resetTextureUnits();let _t=X.fog,Rt=st.isMeshStandardMaterial?X.environment:null,Bt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Es,Lt=(st.isMeshStandardMaterial?Vt:Nt).get(st.envMap||Rt),$t=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,jt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Xt=!!it.morphAttributes.position,le=!!it.morphAttributes.normal,Ee=!!it.morphAttributes.color,Oe=Bi;st.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=v.toneMapping);let Ie=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Te=Ie!==void 0?Ie.length:0,Yt=gt.get(st),Fe=p.state.lights;if(et===!0&&(z===!0||C!==w)){let gn=C===w&&st.id===M;Et.setState(st,C,gn)}let xe=!1;st.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Fe.state.version||Yt.outputColorSpace!==Bt||Z.isBatchedMesh&&Yt.batching===!1||!Z.isBatchedMesh&&Yt.batching===!0||Z.isBatchedMesh&&Yt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Yt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Yt.instancing===!1||!Z.isInstancedMesh&&Yt.instancing===!0||Z.isSkinnedMesh&&Yt.skinning===!1||!Z.isSkinnedMesh&&Yt.skinning===!0||Z.isInstancedMesh&&Yt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Yt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Yt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Yt.instancingMorph===!1&&Z.morphTexture!==null||Yt.envMap!==Lt||st.fog===!0&&Yt.fog!==_t||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Et.numPlanes||Yt.numIntersection!==Et.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==jt||Yt.morphTargets!==Xt||Yt.morphNormals!==le||Yt.morphColors!==Ee||Yt.toneMapping!==Oe||Yt.morphTargetsCount!==Te)&&(xe=!0):(xe=!0,Yt.__version=st.version);let Pn=Yt.currentProgram;xe===!0&&(Pn=Jo(st,X,Z));let Zs=!1,In=!1,Gr=!1,ze=Pn.getUniforms(),Hn=Yt.uniforms;if(tt.useProgram(Pn.program)&&(Zs=!0,In=!0,Gr=!0),st.id!==M&&(M=st.id,In=!0),Zs||w!==C){tt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ze.setValue(P,"projectionMatrix",C.projectionMatrix),ze.setValue(P,"viewMatrix",C.matrixWorldInverse);let En=ze.map.cameraPosition;En!==void 0&&En.setValue(P,L.setFromMatrixPosition(C.matrixWorld)),nt.logarithmicDepthBuffer&&ze.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,In=!0,Gr=!0)}if(Z.isSkinnedMesh){ze.setOptional(P,Z,"bindMatrix"),ze.setOptional(P,Z,"bindMatrixInverse");let gn=Z.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),ze.setValue(P,"boneTexture",gn.boneTexture,dt))}Z.isBatchedMesh&&(ze.setOptional(P,Z,"batchingTexture"),ze.setValue(P,"batchingTexture",Z._matricesTexture,dt),ze.setOptional(P,Z,"batchingIdTexture"),ze.setValue(P,"batchingIdTexture",Z._indirectTexture,dt),ze.setOptional(P,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ze.setValue(P,"batchingColorTexture",Z._colorsTexture,dt));let Gn=it.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&vt.update(Z,it,Pn),(In||Yt.receiveShadow!==Z.receiveShadow)&&(Yt.receiveShadow=Z.receiveShadow,ze.setValue(P,"receiveShadow",Z.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Hn.envMap.value=Lt,Hn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&X.environment!==null&&(Hn.envMapIntensity.value=X.environmentIntensity),In&&(ze.setValue(P,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&T0(Hn,Gr),_t&&st.fog===!0&&xt.refreshFogUniforms(Hn,_t),xt.refreshMaterialUniforms(Hn,st,k,j,p.state.transmissionRenderTarget[C.id]),Tr.upload(P,od(Yt),Hn,dt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Tr.upload(P,od(Yt),Hn,dt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(P,"center",Z.center),ze.setValue(P,"modelViewMatrix",Z.modelViewMatrix),ze.setValue(P,"normalMatrix",Z.normalMatrix),ze.setValue(P,"modelMatrix",Z.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let gn=st.uniformsGroups;for(let En=0,Ic=gn.length;En<Ic;En++){let ps=gn[En];se.update(ps,Pn),se.bind(ps,Pn)}}return Pn}function T0(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function A0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,X,it){let st=gt.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),gt.get(C.texture).__webglTexture=X,gt.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let it=gt.get(C);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0};let R0=P.createFramebuffer();this.setRenderTarget=function(C,X=0,it=0){A=C,E=X,S=it;let st=!0,Z=null,_t=!1,Rt=!1;if(C){let Lt=gt.get(C);if(Lt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(P.FRAMEBUFFER,null),st=!1;else if(Lt.__webglFramebuffer===void 0)dt.setupRenderTarget(C);else if(Lt.__hasExternalTextures)dt.rebindTextures(C,gt.get(C.texture).__webglTexture,gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xt=C.depthTexture;if(Lt.__boundDepthTexture!==Xt){if(Xt!==null&&gt.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(C)}}let $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);let jt=gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[X])?Z=jt[X][it]:Z=jt[X],_t=!0):C.samples>0&&dt.useMultisampledRTT(C)===!1?Z=gt.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?Z=jt[it]:Z=jt,R.copy(C.viewport),D.copy(C.scissor),F=C.scissorTest}else R.copy(Mt).multiplyScalar(k).floor(),D.copy(Ft).multiplyScalar(k).floor(),F=qt;if(it!==0&&(Z=R0),tt.bindFramebuffer(P.FRAMEBUFFER,Z)&&st&&tt.drawBuffers(C,Z),tt.viewport(R),tt.scissor(D),tt.setScissorTest(F),_t){let Lt=gt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Lt.__webglTexture,it)}else if(Rt){let Lt=X;for(let $t=0;$t<C.textures.length;$t++){let jt=gt.get(C.textures[$t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+$t,jt.__webglTexture,it,Lt)}}else if(C!==null&&it!==0){let Lt=gt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Lt.__webglTexture,it)}M=-1},this.readRenderTargetPixels=function(C,X,it,st,Z,_t,Rt,Bt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt){tt.bindFramebuffer(P.FRAMEBUFFER,Lt);try{let $t=C.textures[Bt],jt=$t.format,Xt=$t.type;if(!nt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-st&&it>=0&&it<=C.height-Z&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Bt),P.readPixels(X,it,st,Z,Wt.convert(jt),Wt.convert(Xt),_t))}finally{let $t=A!==null?gt.get(A).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(C,X,it,st,Z,_t,Rt,Bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt)if(X>=0&&X<=C.width-st&&it>=0&&it<=C.height-Z){tt.bindFramebuffer(P.FRAMEBUFFER,Lt);let $t=C.textures[Bt],jt=$t.format,Xt=$t.type;if(!nt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,_t.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Bt),P.readPixels(X,it,st,Z,Wt.convert(jt),Wt.convert(Xt),0);let Ee=A!==null?gt.get(A).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,Ee);let Oe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bf(P,Oe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,_t),P.deleteBuffer(le),P.deleteSync(Oe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,it=0){let st=Math.pow(2,-it),Z=Math.floor(C.image.width*st),_t=Math.floor(C.image.height*st),Rt=X!==null?X.x:0,Bt=X!==null?X.y:0;dt.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,it,0,0,Rt,Bt,Z,_t),tt.unbindTexture()};let C0=P.createFramebuffer(),P0=P.createFramebuffer();this.copyTextureToTexture=function(C,X,it=null,st=null,Z=0,_t=null){_t===null&&(Z!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=Z,Z=0):_t=0);let Rt,Bt,Lt,$t,jt,Xt,le,Ee,Oe,Ie=C.isCompressedTexture?C.mipmaps[_t]:C.image;if(it!==null)Rt=it.max.x-it.min.x,Bt=it.max.y-it.min.y,Lt=it.isBox3?it.max.z-it.min.z:1,$t=it.min.x,jt=it.min.y,Xt=it.isBox3?it.min.z:0;else{let Gn=Math.pow(2,-Z);Rt=Math.floor(Ie.width*Gn),Bt=Math.floor(Ie.height*Gn),C.isDataArrayTexture?Lt=Ie.depth:C.isData3DTexture?Lt=Math.floor(Ie.depth*Gn):Lt=1,$t=0,jt=0,Xt=0}st!==null?(le=st.x,Ee=st.y,Oe=st.z):(le=0,Ee=0,Oe=0);let Te=Wt.convert(X.format),Yt=Wt.convert(X.type),Fe;X.isData3DTexture?(dt.setTexture3D(X,0),Fe=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(dt.setTexture2DArray(X,0),Fe=P.TEXTURE_2D_ARRAY):(dt.setTexture2D(X,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);let xe=P.getParameter(P.UNPACK_ROW_LENGTH),Pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Zs=P.getParameter(P.UNPACK_SKIP_PIXELS),In=P.getParameter(P.UNPACK_SKIP_ROWS),Gr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ie.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ie.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$t),P.pixelStorei(P.UNPACK_SKIP_ROWS,jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt);let ze=C.isDataArrayTexture||C.isData3DTexture,Hn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let Gn=gt.get(C),gn=gt.get(X),En=gt.get(Gn.__renderTarget),Ic=gt.get(gn.__renderTarget);tt.bindFramebuffer(P.READ_FRAMEBUFFER,En.__webglFramebuffer),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let ps=0;ps<Lt;ps++)ze&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(C).__webglTexture,Z,Xt+ps),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(X).__webglTexture,_t,Oe+ps)),P.blitFramebuffer($t,jt,Rt,Bt,le,Ee,Rt,Bt,P.DEPTH_BUFFER_BIT,P.NEAREST);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||gt.has(C)){let Gn=gt.get(C),gn=gt.get(X);tt.bindFramebuffer(P.READ_FRAMEBUFFER,C0),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,P0);for(let En=0;En<Lt;En++)ze?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gn.__webglTexture,Z,Xt+En):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gn.__webglTexture,Z),Hn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gn.__webglTexture,_t,Oe+En):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gn.__webglTexture,_t),Z!==0?P.blitFramebuffer($t,jt,Rt,Bt,le,Ee,Rt,Bt,P.COLOR_BUFFER_BIT,P.NEAREST):Hn?P.copyTexSubImage3D(Fe,_t,le,Ee,Oe+En,$t,jt,Rt,Bt):P.copyTexSubImage2D(Fe,_t,le,Ee,$t,jt,Rt,Bt);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Hn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Fe,_t,le,Ee,Oe,Rt,Bt,Lt,Te,Yt,Ie.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,_t,le,Ee,Oe,Rt,Bt,Lt,Te,Ie.data):P.texSubImage3D(Fe,_t,le,Ee,Oe,Rt,Bt,Lt,Te,Yt,Ie):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,_t,le,Ee,Rt,Bt,Te,Yt,Ie.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,_t,le,Ee,Ie.width,Ie.height,Te,Ie.data):P.texSubImage2D(P.TEXTURE_2D,_t,le,Ee,Rt,Bt,Te,Yt,Ie);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Zs),P.pixelStorei(P.UNPACK_SKIP_ROWS,In),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gr),_t===0&&X.generateMipmaps&&P.generateMipmap(Fe),tt.unbindTexture()},this.initRenderTarget=function(C){gt.get(C).__webglFramebuffer===void 0&&dt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?dt.setTextureCube(C,0):C.isData3DTexture?dt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?dt.setTexture2DArray(C,0):dt.setTexture2D(C,0),tt.unbindTexture()},this.resetState=function(){E=0,S=0,A=null,tt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function _y(i,t){let e=[];for(let n=0;n<t;n++){let s=[];for(let r=0;r<i;r++)s.push(r===0||n===0||r===i-1||n===t-1?"W":"#");e.push(s)}return e}function zo(i,t,e,n,s,r){for(let o=e;o<=s;o++)for(let a=t;a<=n;a++)i[o][a]=r}function My(i){let t=i%2147483646;return t<=0&&(t+=2147483645),()=>(t=t*16807%2147483647)/2147483647}var Ql=12,tc=11;function by(i,t,e){let n=i.nx,s=i.nz,r=n*Ql+5,o=s*tc+5,a=_y(r,o),l=p=>1+p*Ql,c=p=>1+p*tc,u=(p,y)=>y*(n+1)+p,h=[];for(let p=0;p<=s;p++)for(let y=0;y<=n;y++)y<n&&h.push([y,p,y+1,p]),p<s&&h.push([y,p,y,p+1]);let d=p=>p.join(","),f=new Set,m=new Set,x=[[e()*(n+1)|0,e()*(s+1)|0]];for(m.add(u(...x[0]));x.length;){let[p,y]=x[x.length-1],_=[[1,0],[-1,0],[0,1],[0,-1]].map(([E,S])=>[p+E,y+S]).filter(([E,S])=>E>=0&&S>=0&&E<=n&&S<=s&&!m.has(u(E,S)));if(!_.length){x.pop();continue}let[v,b]=_[e()*_.length|0];m.add(u(v,b)),f.add(d(p<v||y<b?[p,y,v,b]:[v,b,p,y])),x.push([v,b])}for(let p of h)!f.has(d(p))&&e()<i.loops&&f.add(d(p));let g=[];for(let p of h){let[y,_,v,b]=p,E=f.has(d(p));!E&&e()>i.fakes||(zo(a,l(y),c(_),l(v)+2,c(b)+2,"."),E||g.push(p))}for(let[p,y,_,v]of g)if(_>p){let b=Math.round((l(p)+l(_))/2)+1+(e()<.5?-2:2);for(let E=c(y);E<=c(y)+2;E++)a[E][b]="Z"}else{let b=Math.round((c(y)+c(v))/2)+1+(e()<.5?-2:2);for(let E=l(p);E<=l(p)+2;E++)a[b][E]="Z"}return{g:a,W:r,H:o,cx:l,cz:c,keep:f,key:d,closed:g}}var ip=["Ward 1","Ward 2","Ward 3","Ward 4","Ward 5","Ward 6","Ward 7","Ward 8","Ward 9","Ward 10","Ward 11","Ward 12"],sp=["Outpatients","Pharmacy","Physio","Dermatology","Ear, Nose, Throat","Fracture Clinic","Blood Tests","Orthopaedics","Neurology","Renal","Oncology","Eye Clinic","Dental","Urology","Admin","Records"];function Ey(i){let t={floors:[],rooms:[]},e=My(i.seed),n=o=>{let a=[];for(let l=0;l<i.nz;l++)for(let c=0;c<i.nx;c++)a.push([c,l]);return a},s=0,r=0;for(let o=0;o<(i.floors||1);o++){let a=by(i,o,e),{g:l,W:c,H:u,cx:h,cz:d}=a,f=[],m=[],x=[],g=i.lift?i.lift.block:null,p=new Set;for(let S=0;S<(i.plazas??2);S++){let A=[1+(e()*(i.nx-2)|0),1+(e()*(i.nz-2)|0)];(!g||A[0]!==g[0]||A[1]!==g[1])&&p.add(A.join(","))}for(let[S,A]of n()){let M=h(S)+4,w=h(S+1)-2,R=d(A)+4,D=d(A+1)-2;if(g&&S===g[0]&&A===g[1]){zo(l,h(S),d(A+1),h(S+1)+2,d(A+1)+2,".");let L=h(S)+6;zo(l,L,D-2,L+2,D,"L");for(let G=L;G<=L+2;G++)l[D+1][G]="l";t.lift={x0:L,z0:D-2,x1:L+2,z1:D,doors:[{floor:0,side:"S"},{floor:1,side:"S"}]},f.push([L+1,D+1,"Lifts","all floors"]);continue}if(p.has(S+","+A)){zo(l,h(S)+3,d(A)+3,h(S+1)-1,d(A+1)-1,".");let L=e()<.5?"canteen":"waiting";for(let G=0;G<7;G++){let W=M+1+(e()*(w-M-1)|0),Q=R+(e()*(D-R)|0);l[Q][W]==="."&&(l[Q][W]=L==="canteen"?"k":"C")}for(let G=0;G<4;G++){let W=M+(e()*(w-M+1)|0),Q=R+(e()*(D-R+1)|0);l[Q][W]==="."&&(l[Q][W]=e()<.5?"n":"N")}l[d(A)+3][h(S)+3]="P",l[d(A+1)-1][h(S+1)-1]="P",L==="canteen"&&(l[R][w]="V"),x.push({fi:o,i:S,j:A,kind:L,x0:M,x1:w,z0:R,z1:D,plaza:!0});continue}if(e()<(i.solid??.18))continue;let F=[],q=(L,G)=>l[G]?.[L]===".",U=(L,G)=>Math.round((L+G)/2);if(q(U(M,w),R-2)&&F.push(["N",U(M,w),R-1]),q(U(M,w),D+2)&&F.push(["S",U(M,w),D+1]),q(M-2,U(R,D))&&F.push(["W",M-1,U(R,D)]),q(w+2,U(R,D))&&F.push(["E",w+1,U(R,D)]),!F.length)continue;let H=e()<.5?"ward":"clinic",j=H==="ward"?",":";";zo(l,M,R,w,D,j);let[k,ut,mt]=F[e()*F.length|0],Mt=e()<.45?"D":"d",qt=k==="N"||k==="S"?[[ut,mt],[ut+1,mt]]:[[ut,mt],[ut,mt+1]];for(let[L,G]of qt)l[G][L]=Mt;let V=H==="ward"?ip[s++%ip.length]:sp[r++%sp.length],et={fi:o,i:S,j:A,kind:H,x0:M,x1:w,z0:R,z1:D,door:qt,side:k,name:V,floorCh:j};x.push(et);let z=(L,G)=>L>=M&&L<=w&&G>=R&&G<=D&&l[G][L]===j&&!qt.some(([W,Q])=>Math.abs(W-L)+Math.abs(Q-G)<=2),O=k==="N"?[[M,D],[M+3,D],[M+6,D]]:k==="S"?[[M,R],[M+3,R],[M+6,R]]:k==="W"?[[w,R],[w,R+3],[w,D]]:[[M,R],[M,R+3],[M,D]];for(let[L,G]of O)z(L,G)&&(l[G][L]=H==="ward"?"b":e()<.5?"M":"Q");for(let L=0;L<3;L++){let G=M+1+(e()*(w-M-1)|0),W=R+1+(e()*(D-R-1)|0);z(G,W)&&(l[W][G]=["n","I","C","n","H"][e()*5|0])}}let y=[];for(let S=1;S<u-1;S++)for(let A=1;A<c-1;A++)l[S][A]==="."&&y.push([A,S]);let _=(S,A)=>(S-1)%Ql<=2&&(A-1)%tc<=2,v=(S,A)=>{for(let M=-2;M<=2;M++)for(let w=-2;w<=2;w++)if("DdlZ".includes(l[A+M]?.[S+w]))return!0;return!1},b=(S,A)=>on(l[A][S-1])||on(l[A][S+1])||on(l[A-1][S])||on(l[A+1][S]),E=Math.round(y.length*(i.clutter??.05));for(let S=0,A=0;S<E*6&&A<E;S++){let[M,w]=y[e()*y.length|0];if(l[w][M]!=="."||_(M,w)||v(M,w)||!b(M,w))continue;let R=!1;for(let D=-2;D<=2;D++)for(let F=-2;F<=2;F++){let q=l[w+D]?.[M+F];q&&"BVPKTHIYCknN".includes(q)&&(R=!0)}R||(l[w][M]=["K","T","H","B","V","P","I","T","K","B"][e()*10|0],A++)}for(let S=0,A=0;S<200&&A<(i.wet??4);S++){let[M,w]=y[e()*y.length|0];if(!(l[w][M]!=="."||_(M,w)||v(M,w)||!b(M,w))){l[w][M]="Y";for(let R=-2;R<=2;R++)for(let D=-2;D<=2;D++)l[w+R]?.[M+D]==="."&&m.push([M+D,w+R]);A++}}for(let S=0,A=0;S<400&&A<(i.people??18);S++){let[M,w]=y[e()*y.length|0];l[w][M]!=="."||v(M,w)||(l[w][M]=e()<.7?"N":"n",A++)}for(let S of x)if(S.door){let[A,M]=S.door;f.push([(A[0]+M[0])/2,(A[1]+M[1])/2,S.name,S.kind==="ward"?"":"clinic"])}t.floors.push({grid:l,labels:f,wet:m}),t.rooms.push(...x.map(S=>({...S,fi:o})))}return t}function wy(i,t){let e=Ey(t),n=e.floors,s=(t.floors||1)-1,r=n.map(b=>Sy(b.grid)),o=n[0].grid[0].length,a=n[0].grid.length,l=t.startCorner||[0,t.nz],c=null;for(let b=0;b<6&&!c;b++)for(let[E,S]of[[l[0]+(l[0]?-b:b),l[1]],[l[0],l[1]+(l[1]?-b:b)]]){let A=2+E*Ql,M=2+S*tc;if(n[0].grid[M]?.[A]==="."){c={x:A,z:M};break}}let u=n[0].grid,h=0;for(let[b,E,S]of[[0,0,-1],[90,1,0],[180,0,1],[270,-1,0]])if(u[c.z+S*3]?.[c.x+E*3]==="."){h=b;break}u[c.z][c.x]="S";let d=s===0?[c.x,c.z]:[e.lift.x0+1,e.lift.z1+2],f=r[s].distFrom(d[0],d[1]),m=n[s].grid[0].length,x=b=>{let[E]=b.door;return f[E[1]*m+E[0]]},g=e.rooms.filter(b=>b.fi===s&&!b.plaza&&b.door&&isFinite(x(b))&&x(b)<1e8);g.sort((b,E)=>Math.abs(x(b)-t.goalLen)-Math.abs(x(E)-t.goalLen));let p=g[0],y=(b,E,S)=>{let A=Math.round((b.x0+b.x1)/2),M=Math.round((b.z0+b.z1)/2),w=n[b.fi].grid;for(let D=M-1;D<=M+1;D++)for(let F=A-1;F<=A+1;F++)w[D][F]!=="b"&&(w[D][F]="G");for(let D=b.z0;D<=b.z1;D++)for(let F=b.x0;F<=b.x1;F++)w[D][F]===","&&(w[D][F]=";");b.name=E;let R=n[b.fi].labels.find(D=>Math.abs(D[0]-(b.door[0][0]+b.door[1][0])/2)<.1&&Math.abs(D[1]-(b.door[0][1]+b.door[1][1])/2)<.1);return R&&(R[2]=E,R[3]=S||""),[A,M]},_=y(p,i.dest,i.destSub),v=null;if(t.twist!==!1){let b=r[s].distFrom(p.door[0][0],p.door[0][1]),E=e.rooms.filter(S=>S!==p&&S.fi===s&&!S.plaza&&S.door&&b[S.door[0][1]*m+S.door[0][0]]<1e8).map(S=>({r:S,d:b[S.door[0][1]*m+S.door[0][0]],s:f[S.door[0][1]*m+S.door[0][0]]})).filter(S=>S.s>t.goalLen*.55&&S.d>t.goalLen*.45);if(E.sort((S,A)=>Math.abs(S.d-t.goalLen*.7)-Math.abs(A.d-t.goalLen*.7)),E.length){let S=E[0].r,A=i.twistDest||i.dest,M=S.name,w=y(S,A,"new location");S.name=A,v={cell:w,floor:s,at:t.twistAt??.62,line:i.twistLine,oldName:M,room:S}}}if(i.chapelGoal&&rp(n[p.fi].grid,v?v.room:p,!0),v){let b=v.room;v.box=[b.x0,b.z0,b.x1,b.z1],delete v.room}if(i.chapelGag){let b=e.rooms.filter(E=>E!==p&&E.fi===s&&!E.plaza&&E.door&&E.kind==="ward"&&!(v&&E.x0<=v.cell[0]&&v.cell[0]<=E.x1&&E.z0<=v.cell[1]&&v.cell[1]<=E.z1)).sort((E,S)=>x(E)-x(S))[Math.floor(g.length/3)];if(b){rp(n[b.fi].grid,b,!1);let E=n[b.fi].labels.find(S=>S[2]===b.name);E&&(E[2]="Chapel",E[3]="wedding today"),i.gags=[{x:b.door[0][0],z:b.door[0][1],floor:b.fi}]}}return{floors:n,start:{x:c.x,z:c.z,h,floor:0},goalFloor:s,lift:e.lift,twist:v,goalBox:[p.x0,p.z0,p.x1,p.z1]}}function rp(i,t,e){for(let a=t.z0;a<=t.z1;a++)for(let l=t.x0;l<=t.x1;l++)"bMQnICH".includes(i[a][l])&&(i[a][l]=e&&i[a][l]==="G"?"G":",");let n=Math.round((t.x0+t.x1)/2),s=t.side==="N"?t.z1:t.side==="S"?t.z0:null,r=s??t.z0;i[r][n]!=="G"&&(i[r][n]="A");for(let[a,l]of[[-1,0],[1,0]])(i[r+l]?.[n+a]===","||i[r+l]?.[n+a]===";")&&(i[r+l][n+a]="g");let o=s===t.z1?r-2:r+2;for(let a of[-3,-2,2,3])i[o]?.[n+a]&&",;".includes(i[o][n+a])&&(i[o][n+a]="c");for(let a of[-3,3]){let l=o+(s===t.z1?-1:1);i[l]?.[n+a]&&",;".includes(i[l][n+a])&&(i[l][n+a]="g")}}function Sy(i){let t=i.length,e=i[0].length,n=(s,r)=>eu.has(i[r]?.[s])||i[r]?.[s]==="N"||i[r]?.[s]==="n";return{distFrom(s,r){let o=new Float64Array(e*t).fill(1e9),a=[r*e+s];o[a[0]]=0;for(let l=0;l<a.length;l++){let c=a[l],u=c%e,h=c/e|0;for(let[d,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=u+d,x=h+f;if(!n(m,x))continue;let g=x*e+m;o[g]<=o[c]+1||(o[g]=o[c]+1,a.push(g))}}return o}}}function Ty(i,t){let e=wy(i,t);return{...i,floors:e.floors,start:e.start,goalFloor:e.goalFloor,lift:e.lift||void 0,twist:e.twist,goalBox:e.goalBox,gags:i.gags||[],big:!0}}var Ay=[[{id:1,title:"The Skier",patient:"Sven",age:34,feature:"cast",story:"Skied straight into a ski-lift pylon. His leg cast is the size of a canoe.",dest:"X-Ray",destSub:"Radiology",twistLine:"X-Ray just moved him to the other scanner room! New room on your map!",skin:[.98,.83,.74],hint:!0},{seed:101,nx:6,nz:5,loops:.22,fakes:.5,goalLen:135,clutter:.04,wet:3,people:16,plazas:1}],[{id:2,title:"The Hot Dog Champion",patient:"Barry",age:51,feature:"belly",story:"Won the county hot-dog contest. Then the belly won. It wobbles with every bump.",dest:"Endoscopy",destSub:"Gastro",twistLine:"Endoscopy flooded! They moved to the spare room. It's on the map!",skin:[.95,.78,.68],chapelGag:!0},{seed:202,nx:8,nz:6,loops:.25,fakes:.55,goalLen:175,clutter:.05,wet:4,people:22,plazas:2}],[{id:3,title:"The Beehive",patient:"Rosa",age:78,feature:"hair",story:"Fainted at her hair appointment. The beehive is a metre tall and it is not coming down.",dest:"Cardiology",destSub:"heart centre",twistLine:"Cardiology says the beehive won't fit their door! Use the big room. New spot on the map!",skin:[.96,.82,.74]},{seed:303,nx:6,nz:5,floors:2,lift:{block:[2,2]},loops:.25,fakes:.5,goalLen:110,clutter:.05,wet:3,people:16,plazas:1,twistAt:.55}],[{id:4,title:"The DIY Thumb",patient:"Hank",age:45,feature:"thumb",story:"Missed the nail. Hit the thumb. The thumb is now the size of a pineapple and it throbs.",dest:"Hand Surgery",destSub:"plastics",twistLine:"Hand Surgery just swapped rooms with Podiatry! New room on the map!",skin:[.88,.7,.58]},{seed:404,nx:8,nz:6,loops:.3,fakes:.6,goalLen:185,clutter:.06,wet:5,people:26,plazas:2}],[{id:5,title:"The Groom",patient:"Kevin",age:29,feature:"nose",story:"Broke his nose at his own stag do. The wedding starts in two minutes, upstairs in the hospital chapel.",dest:"Chapel",destSub:"wedding 12:00",twistLine:"The bride moved the wedding to the garden room! It's on your map! Go go go!",skin:[.92,.76,.64],chapelGoal:!0},{seed:505,nx:7,nz:5,floors:2,lift:{block:[3,2]},loops:.28,fakes:.6,goalLen:125,clutter:.06,wet:4,people:20,plazas:1,twistAt:.55}]],on=i=>i==="#"||i==="W",eu=new Set([".",",",";","D","d","L","l","S","G"]);function nu(i,t,e){let n=i[e][t];if(n==="."||n===","||n===";")return n;if(n==="G")return";";if(n==="L")return"L";let s={".":0,",":0,";":0};for(let a=1;a<=2;a++)for(let l=-a;l<=a;l++)for(let c=-a;c<=a;c++){let u=i[e+l]?.[t+c];u in s?s[u]++:u==="G"&&s[";"]++}let r=".",o=-1;for(let a in s)s[a]>o&&(o=s[a],r=a);return r}var Gi=Ay.map(([i,t])=>Ty(i,t));function De(i=1){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Bo=new Uint8Array(512);{let i=De(1337),t=[...Array(256).keys()];for(let e=255;e>0;e--){let n=i()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Bo[e]=t[e&255]}var ec=i=>i*i*(3-2*i);function Ry(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=(f,m)=>Bo[Bo[f&255]+m&255]/255,a=ec(s),l=ec(r),c=o(e,n),u=o(e+1,n),h=o(e,n+1),d=o(e+1,n+1);return c+(u-c)*a+(h-c)*l+(c-u-h+d)*a*l}function an(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=x=>(x%e+e)%e,l=(x,g)=>Bo[Bo[a(x)]+a(g)&255]/255,c=ec(r),u=ec(o),h=l(n,s),d=l(n+1,s),f=l(n,s+1),m=l(n+1,s+1);return h+(d-h)*c+(f-h)*u+(h-d-f+m)*c*u}function oi(i,t,e=4,n=0){let s=0,r=.5,o=1,a=0;for(let l=0;l<e;l++)s+=r*(n?an(i*o,t*o,n*o):Ry(i*o,t*o)),a+=r,r*=.5,o*=2;return s/a}var ae=(i,t,e)=>i<t?t:i>e?e:i,Cy=(i,t,e)=>i+(t-i)*e,An=(i,t,e,n)=>Cy(i,t,1-Math.exp(-e*n)),Qe=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var _i=typeof document<"u",lp=8;function cp(i){lp=i}function Yn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function as(i,t=!0,e=!0){let n=new yn(i);return t&&(n.colorSpace=me),e&&(n.wrapS=n.wrapT=xn),n.anisotropy=lp,n.generateMipmaps=!0,n.minFilter=xi,n}function $n(){let i=new ln;return i.wrapS=i.wrapT=xn,i}function Zn(i,t,e,n=2){if(!_i)return{map:$n(),normalMap:$n(),roughnessMap:$n()};let s=Yn(i,t),r=Yn(i,t),o=Yn(i,t),a=s.getContext("2d").createImageData(i,t),l=r.getContext("2d").createImageData(i,t),c=o.getContext("2d").createImageData(i,t),u=new Float32Array(i*t);for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=e(d/i,h/t,d,h),m=h*i+d;a.data[m*4]=f[0],a.data[m*4+1]=f[1],a.data[m*4+2]=f[2],a.data[m*4+3]=255,u[m]=f[3];let x=ae(f[4],0,1)*255;c.data[m*4]=x,c.data[m*4+1]=x,c.data[m*4+2]=x,c.data[m*4+3]=255}for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=u[h*i+(d-1+i)%i],m=u[h*i+(d+1)%i],x=u[(h-1+t)%t*i+d],g=u[(h+1)%t*i+d],p=(f-m)*n,y=(x-g)*n,_=1,v=Math.hypot(p,y,_),b=(h*i+d)*4;l.data[b]=(p/v*.5+.5)*255,l.data[b+1]=(y/v*.5+.5)*255,l.data[b+2]=(_/v*.5+.5)*255,l.data[b+3]=255}return s.getContext("2d").putImageData(a,0,0),r.getContext("2d").putImageData(l,0,0),o.getContext("2d").putImageData(c,0,0),{map:as(s),normalMap:as(r,!1),roughnessMap:as(o,!1)}}function nc(i=[214,222,214],t=3){let e=De(t),n=768,s=4,r=new Map,o=[];for(let u=0;u<2600;u++)o.push([e()*n,e()*n,.6+e()*1.8,e()]);let a=new Float32Array(n*n);for(let[u,h,d,f]of o){let m=Math.floor(u-d),x=Math.ceil(u+d),g=Math.floor(h-d),p=Math.ceil(h+d);for(let y=g;y<=p;y++)for(let _=m;_<=x;_++)Math.hypot(_-u,y-h)<d&&(a[(y+n)%n*n+(_+n)%n]=f<.55?-1:f<.85?1:2)}let l=[];for(let u=0;u<s*s;u++)l.push((e()-.5)*7);let c=n/s;return Zn(n,n,(u,h,d,f)=>{let m=Math.floor(d/c),x=Math.floor(f/c),g=d-m*c,p=f-x*c,_=Math.min(g,p,c-1-g,c-1-p)<1.2?1:0,v=oi(u*6,h*6,4,6),b=an(u*40,h*40,40),E=i[0]+l[x*s+m]+(v-.5)*14+(b-.5)*5,S=E,A=i[1]+(E-i[0]),M=i[2]+(E-i[0]),w=a[f*n+d];w===-1?(S-=55,A-=50,M-=48):w===1?(S+=22,A+=24,M+=24):w===2&&(S-=20,A+=5,M+=18);let R=1,D=.16+v*.12+(an(u*3,h*3,3)>.62?.12:0);return _&&(S*=.72,A*=.74,M*=.74,R=.2,D=.7),[ae(S,0,255),ae(A,0,255),ae(M,0,255),R,D]},3)}function hp(i=5){let t=De(i),e=768,n=12,s=e/n,r=[],o=[];for(let a=0;a<n;a++)r.push(t()*e),o.push((t()-.5)*26);return Zn(e,e,(a,l,c,u)=>{let h=Math.floor(u/s),d=u-h*s,f=(c+r[h])%e,m=Math.floor(f/(e/2)),x=f%(e/2),g=oi(a*2+m*3.1,l*60+h,4),p=Math.sin(g*18+x*.01)*.5+.5,y=168+o[h]+(m?10:-6)+p*18-g*20,_=y,v=y*.74,b=y*.52,E=1,S=.32+g*.15;return(d<1.3||x<1.3)&&(_*=.55,v*=.55,b*=.55,E=.3,S=.8),[_,v,b,E,S]},2)}function ko(i=[126,186,176],t=[238,234,224],e=7){let n=De(e),s=512,r=683,o=[];for(let a=0;a<26;a++)o.push([n()*s,r*(.7+n()*.25),6+n()*40,1+n()*3,n()]);return Zn(s,r,(a,l,c,u)=>{let h=(1-l)*3.2,d=oi(a*8,l*10,4,8),f=an(a*120,l*160,120),m,x=.62+f*.15,g=.5+f*.15;h<.12?(m=[70,84,82],x=.35,g=.6):h<1.02?(m=i.slice(),x=.45+f*.1,h>.99&&(m=m.map(S=>S*.8))):h<1.06?(m=[250,248,240],x=.3,g=.8):m=t.slice();let p=(d-.5)*10,y=m[0]+p,_=m[1]+p,v=m[2]+p;for(let[S,A,M,w,R]of o){let D=Math.abs(c-S),F=Math.abs(u-A);if(D<M&&F<w){let q=(1-D/M)*.35*(R>.5?1:.5);y-=60*q,_-=60*q,v-=55*q}}let b=Math.min(1,h/.25)*.15+.85,E=Math.min(1,(3.2-h)/.3)*.12+.88;return[y*b*E,_*b*E,v*b*E,g,x]},1.5)}function up(i=9){return Zn(512,512,(n,s,r,o)=>{let a=r%256,l=o%256,c=Math.min(a,l,255-a,255-l),u=an(n*90,s*90,90),d=236+(oi(n*4,s*4,3,4)-.5)*8-(u<.22?30:0),f=u<.22?.4:.7,m=.9;return c<3&&(d=205,f=.2,m=.4),[d,d,d-3,f,m]},2)}function dp(i=[168,198,224]){return Zn(256,256,(e,n,s,r)=>{let o=s%16-8,a=r%16-8,l=Math.max(Math.abs(o),Math.abs(a)),c=Math.sin(s*1.6)*Math.sin(r*1.6)*.5+.5,u=l<4?.15:1,h=an(e*16,n*16,16),d=.78+u*.2+c*.06+(h-.5)*.08;return[i[0]*d,i[1]*d,i[2]*d,u*.7+c*.3,.95]},3)}function fp(){return Zn(512,512,(e,n)=>{let s=an(e*150,n*150,150),r=an(e*230+7,n*230+3,230),o=Math.pow(Math.max(0,s-.62)/.38,2)+.6*Math.pow(Math.max(0,r-.7)/.3,2),a=an(e*400+11,n*400,400),l=oi(e*6,n*6,4,6),c=oi(e*14+5,n*14+9,3,14),u=Math.max(0,an(e*60+3,n*60+1,60)-.82)*4,h=250-o*10-u*14+(l-.5)*6,d=244-o*16-(c-.45)*30-u*26+(l-.5)*8,f=240-o*16-(c-.45)*26-u*32+(l-.5)*8;return[h,d,f,-o*.9+a*.18+l*.25,.8+o*.2-(l-.5)*.12]},1.6)}function pp(){return Zn(256,256*2,(t,e)=>{let n=oi(t*3,e*40,4),s=Math.sin(n*20)*.5+.5,r=150+s*25-n*30;return[r,r*.72,r*.5,s,.45]},1)}function mp(){return Zn(256,256,(t,e)=>{let n=oi(t*10,e*10,4,10),s=an(t*64,e*64,64);return[70+n*40+s*20,120+n*50+s*25,50+n*20,s,.9]},2)}function gp(i,{bg:t="#14507a",fg:e="#ffffff",arrow:n="",w:s=1024,h:r=256,accent:o="#f2c230"}={}){if(!_i)return{tex:$n(),aspect:s/r};let a=Yn(s,r),l=a.getContext("2d");l.fillStyle=t,l.fillRect(0,0,s,r),l.fillStyle=o,l.fillRect(0,r-r*.07,s,r*.07),l.fillStyle=e,l.textBaseline="middle";let c=Array.isArray(i)?i:[i],u=n?r*.62:0,h=r*.18;n==="left"&&(op(l,h,r/2,u,-1),h+=u+r*.1);let d=c.length>1?r*.34:r*.48;return l.font=`600 ${d}px "Inter Tight", "Helvetica Neue", Arial, sans-serif`,c.forEach((m,x)=>{l.globalAlpha=x?.82:1,l.font=`${x?500:650} ${x?d*.7:d}px "Inter Tight", Arial, sans-serif`,l.fillText(m,h,r/2+(c.length>1?x?d*.62:-d*.42:0))}),l.globalAlpha=1,n==="right"&&op(l,s-r*.18-u,r/2,u,1),n==="up"&&Py(l,s-r*.18-u,r/2,u),{tex:as(a,!0,!1),aspect:s/r}}function op(i,t,e,n,s){i.save(),i.translate(t+n/2,e),i.scale(s,1),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}function Py(i,t,e,n){i.save(),i.translate(t+n/2,e),i.rotate(-Math.PI/2),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}var ap=[["Wash your hands","for 20 seconds","#e9f2f7","#1f6f8b","hands"],["Walk, don\u2019t run","corridors are shared","#fff3d6","#c2571a","walk"],["Stay hydrated","water is free on every floor","#e7f6ec","#2c8a4b","drop"],["Smile","it\u2019s good for your heart","#fde8ea","#c23b52","heart"],["Visiting hours","10:00 \u2013 20:00","#eef0fa","#3b4aa8","clock"]];function xp(i){if(!_i)return $n();let[t,e,n,s,r]=ap[i%ap.length],o=Yn(256,360),a=o.getContext("2d");if(a.fillStyle="#fafafa",a.fillRect(0,0,256,360),a.fillStyle=n,a.fillRect(10,10,236,340),a.fillStyle=s,a.strokeStyle=s,a.lineWidth=10,a.lineCap="round",a.save(),a.translate(128,130),r==="heart")a.beginPath(),a.moveTo(0,40),a.bezierCurveTo(-90,-20,-40,-90,0,-40),a.bezierCurveTo(40,-90,90,-20,0,40),a.fill();else if(r==="drop")a.beginPath(),a.moveTo(0,-70),a.quadraticCurveTo(55,0,45,25),a.arc(0,25,45,0,Math.PI),a.quadraticCurveTo(-55,0,0,-70),a.fill();else if(r==="clock")a.beginPath(),a.arc(0,0,60,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,0),a.lineTo(0,-40),a.moveTo(0,0),a.lineTo(28,10),a.stroke();else if(r==="walk")a.beginPath(),a.arc(0,-60,14,0,7),a.fill(),a.beginPath(),a.moveTo(0,-40),a.lineTo(-6,10),a.lineTo(-30,60),a.moveTo(-6,10),a.lineTo(22,60),a.moveTo(-3,-30),a.lineTo(-35,-5),a.moveTo(-3,-30),a.lineTo(30,-10),a.stroke();else{for(let l=-1;l<=1;l+=2)a.beginPath(),a.ellipse(l*30,0,26,50,l*.3,0,7),a.fill();a.fillStyle="#9fd3e8";for(let l=0;l<6;l++)a.beginPath(),a.arc(-60+l*24,-70+l%2*14,7,0,7),a.fill()}return a.restore(),a.fillStyle=s,a.textAlign="center",a.font='700 30px "Inter Tight", Arial',a.fillText(t,128,262),a.globalAlpha=.75,a.font='500 18px "Inter Tight", Arial',a.fillText(e,128,296),as(o,!0,!1)}function vp(){if(!_i)return $n();let i=Yn(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.5,"rgba(0,0,0,0.25)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),as(i,!1,!1)}function yp(){if(!_i)return $n();let i=Yn(64,80),t=i.getContext("2d");t.fillStyle="#fbfbf7",t.fillRect(0,0,64,80),t.fillStyle="#9aa3ad";for(let e=0;e<9;e++)t.fillRect(8,10+e*7,30+e*13%18,2);return t.fillStyle="#2a6fb0",t.fillRect(8,4,24,3),as(i,!0,!1)}function _p(){if(!_i)return $n();let i=Yn(16,16),t=i.getContext("2d");return t.fillStyle="#fff",t.fillRect(0,0,16,16),as(i,!0,!1)}function iu(i,t){let e=i*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177|0,((e^e>>>16)>>>0)/4294967295}function ic(i,{print:t=null,printCol:e=[40,70,120],grain:n=1,seed:s=1}={}){return Zn(256,256,(o,a,l,c)=>{let u=l&1^c&1?1:0,h=iu(l+s*31,c)*.5+u*.5,d=an(o*64,a*8,64)*.5+an(o*8,a*64,8)*.5,f=oi(o*4,a*4,3,4),m=.93+(h-.5)*.06*n+(d-.5)*.05+(f-.5)*.06,x=i;if(t==="gown"){let g=l%32,p=c%32,y=(c/32|0)%2*16,_=Math.abs((l+y)%32-16),v=Math.abs(p-16),b=_+v;if(b<5){let E=b<3?1:.5;x=[i[0]+(e[0]-i[0])*E,i[1]+(e[1]-i[1])*E,i[2]+(e[2]-i[2])*E]}g===0&&p===0&&(x=x.map(E=>E*.9))}return[x[0]*m,x[1]*m,x[2]*m,h*.35+d*.25+f*.4,.88+(h-.5)*.08]},.9)}function Mp(i=3){return Zn(512,128,(n,s,r,o)=>{let a=an(n*180,s*3,180),l=an(n*60,s*2,60),c=iu(r,7),u=.72+a*.3+l*.18+(c-.5)*.12;return[255*Math.min(1,u),255*Math.min(1,u),255*Math.min(1,u),a*.6+l*.4,.42+(1-a)*.25]},2.2)}function bp(i){if(!_i)return $n();let t=128,e=Yn(t,t),n=e.getContext("2d"),s="#"+i.toString(16).padStart(6,"0"),r=De(i),o=t/2,a=t*.26,l=n.createRadialGradient(o,o,a*1.05,o,o,t*.5);l.addColorStop(0,"#f7f4ef"),l.addColorStop(.6,"#f1e9e3"),l.addColorStop(1,"#e9dbd5"),n.fillStyle=l,n.fillRect(0,0,t,t);for(let h=0;h<14;h++){let d=r()*6.283;n.strokeStyle="rgba(200,90,90,0.18)",n.lineWidth=.7,n.beginPath(),n.moveTo(o+Math.cos(d)*t*.5,o+Math.sin(d)*t*.5),n.quadraticCurveTo(o+Math.cos(d+.2)*a*1.8,o+Math.sin(d+.2)*a*1.8,o+Math.cos(d)*a*1.25,o+Math.sin(d)*a*1.25),n.stroke()}n.fillStyle=s,n.beginPath(),n.arc(o,o,a,0,7),n.fill();for(let h=0;h<160;h++){let d=r()*6.283;n.strokeStyle=`rgba(${r()<.5?"255,240,210":"0,0,0"},${.1+r()*.15})`,n.lineWidth=1,n.beginPath(),n.moveTo(o+Math.cos(d)*a*.35,o+Math.sin(d)*a*.35),n.lineTo(o+Math.cos(d)*a*.95,o+Math.sin(d)*a*.95),n.stroke()}let c=n.createRadialGradient(o,o,a*.75,o,o,a*1.05);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.7,"rgba(10,10,10,0.55)"),c.addColorStop(1,"rgba(244,241,236,0)"),n.fillStyle=c,n.beginPath(),n.arc(o,o,a*1.05,0,7),n.fill(),n.fillStyle="#080808",n.beginPath(),n.arc(o,o,a*.36,0,7),n.fill();let u=new yn(e);return u.colorSpace=me,u}function Ep(){return Zn(256,256,(t,e,n,s)=>{let r=an(t*32,e*128,32),o=iu(n,s),a=.9+r*.08+(o-.5)*.04;return[246*a,238*a,224*a,r*.8+o*.2,.95]},1.2)}function su(i=1,t=.28){if(!_i)return $n();let e=256,n=Yn(e,e),s=n.getContext("2d"),r=De(i*17+3);for(let a=0;a<260;a++){let l=r()*6.283,c=Math.sqrt(r())*e*.42,u=e/2+Math.cos(l)*c,h=e/2+Math.sin(l)*c,d=10+r()*12,f=d*.45,m=r()*6.283,x=22+r()*26+(1-c/(e*.42))*-8;s.save(),s.translate(u,h),s.rotate(m),s.fillStyle=`hsl(${(t+(r()-.5)*.05)*360},${45+r()*20}%,${x}%)`,s.beginPath(),s.moveTo(0,-d),s.quadraticCurveTo(f,0,0,d),s.quadraticCurveTo(-f,0,0,-d),s.fill(),s.restore()}let o=new yn(n);return o.colorSpace=me,o.generateMipmaps=!0,o}function wp(){return Zn(128,256,(e,n)=>{let s=oi(e*6,n*1.5,4,6),r=an(e*24,n*4,24),o=.55+s*.35+r*.15;return[110*o,92*o,76*o,s*.5+r*.5,.95]},3)}function Sp(i=11){if(!_i)return $n();let t=128,e=512,n=Yn(t,e),s=n.getContext("2d"),r=De(i);s.clearRect(0,0,t,e);for(let c=0;c<260;c++){let u=r()*t,h=e*(.45+r()*.55),d=(r()-.5)*6,f=150+r()*105,m=.6+r()*1.3;s.strokeStyle=`rgba(${f},${f},${f},${.55+r()*.45})`,s.lineWidth=m,s.beginPath();for(let x=0;x<=24;x++){let g=x/24,p=g*h,y=u+Math.sin(g*3+c)*d*g;x?s.lineTo(y,p):s.moveTo(y,p)}s.stroke()}let o=s.getImageData(0,0,t,e),a=o.data;for(let c=0;c<e;c++){let u=c/e,h=u<.8?1:Math.max(0,1-(u-.8)/.2);for(let d=0;d<t;d++)a[(c*t+d)*4+3]*=h}s.putImageData(o,0,0);let l=new yn(n);return l.colorSpace=me,l.wrapS=xn,l.anisotropy=4,l.flipY=!1,l}function ru(i=5){if(!_i)return $n();let t=512,e=128,n=Yn(t,e),s=n.getContext("2d"),r=De(i);for(let a=0;a<1700;a++){let l=Math.pow(r(),.75),c=l*t,u=1-l*.6;if(r()>u)continue;let h=.8-l*.4,d=e*(.5+(r()-.5)*h),f=l<.15?-1.35+r()*.45:-.28-r()*.22+l*.25,m=14+r()*20,x=150+r()*105;s.strokeStyle=`rgba(${x},${x},${x},${.45+r()*.55})`,s.lineWidth=.9+r()*1.2,s.lineCap="round",s.beginPath(),s.moveTo(c,d),s.quadraticCurveTo(c+Math.cos(f)*m*.6,d+Math.sin(f)*m*.6,c+Math.cos(f)*m,d+Math.sin(f)*m+3),s.stroke()}let o=new yn(n);return o.colorSpace=me,o.flipY=!1,o.anisotropy=4,o}var Iy=ne.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`float nlRaw = dot( geometryNormal, directLight.direction );
	vec3 wrapW = vec3( 0.3, 0.17, 0.14 );
	vec3 wrapped = clamp( ( vec3( nlRaw ) + wrapW ) / ( 1.0 + wrapW ), 0.0, 1.0 );
	reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseColor );`);function Tp(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_physical_pars_fragment>",Iy)},i.customProgramCacheKey=()=>"skin-sss",i}function Ap(i=()=>{}){let t={},e=_=>new Zt(_),n=nc([212,220,210],3);i("floors"),t.vinyl=e({...n,roughness:1,metalness:0,normalScale:new ct(.6,.6)});let s=nc([200,214,222],11);t.clinical=e({...s,roughness:1,normalScale:new ct(.5,.5)});let r=hp(5);i("wood"),t.woodFloor=e({...r,roughness:1,normalScale:new ct(.7,.7)});let o=nc([92,96,100],21);t.liftFloor=e({...o,roughness:1,metalness:.2}),t.wallSets=[ko([126,186,176],[240,236,226],7),ko([150,182,214],[238,238,232],8),ko([232,196,140],[244,238,226],9),ko([196,176,210],[242,238,232],10)].map(_=>e({..._,roughness:1,normalScale:new ct(.4,.4)})),i("walls"),t.wall=t.wallSets[0];let a=up();t.ceiling=e({...a,roughness:1}),t.panel=e({color:16777215,emissive:16774888,emissiveIntensity:2.2,roughness:.4}),t.panelFrame=e({color:14672870,roughness:.4,metalness:.6}),t.steel=e({color:12173510,roughness:.32,metalness:.9}),t.chrome=e({color:15659765,roughness:.12,metalness:1}),t.darkSteel=e({color:4870744,roughness:.45,metalness:.8}),t.liftSteel=e({color:14278371,roughness:.3,metalness:.55}),t.white=e({color:15921902,roughness:.45}),t.offWhite=e({color:15000282,roughness:.55}),t.rubber=e({color:1908513,roughness:.85}),t.greyPlastic=e({color:9147547,roughness:.5}),t.bluePlastic=e({color:3108789,roughness:.4}),t.yellow=e({color:16106776,roughness:.4}),t.red=e({color:13120043,roughness:.45}),t.green=e({color:3116891,roughness:.5}),t.terracotta=e({color:12084287,roughness:.8}),t.soil=e({color:3877405,roughness:1}),t.leaf=new Zt({color:4164154,roughness:.55,side:ge}),t.leafDark=new Zt({color:2845491,roughness:.6,side:ge});let l=pp();t.doorWood=e({...l,roughness:1}),t.woodDark=e({color:7031343,roughness:.5}),t.woodLight=e({color:11831902,roughness:.45}),t.rail=e({color:12884588,roughness:.35}),t.glass=new Zt({color:14216437,roughness:.04,metalness:0,transparent:!0,opacity:.16,envMapIntensity:2,depthWrite:!1}),t.doorGlass=new Zt({color:13624556,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1}),t.mattress=e({color:2908038,roughness:.6});let c=dp();t.blanket=e({...c,roughness:1,normalScale:new ct(1.2,1.2)});let u=ic([244,244,240],{seed:4});t.sheet=e({...u,roughness:1});let h=ic([176,206,222],{print:"gown",printCol:[52,84,130]});t.gown=e({...h,roughness:1,side:ge,normalScale:new ct(.5,.5)}),t.pillow=e({...u,roughness:1,color:16777215});let d=ic([255,255,255]);t.fabric=_=>e({...d,map:d.map,color:new It().setRGB(_[0]/255,_[1]/255,_[2]/255,me),roughness:1,side:ge,normalScale:new ct(.6,.6)});let f=fp();t.skinNormal=f.normalMap,t.skin=_=>Tp(new fn({color:new It().setRGB(_[0],_[1],_[2],me),roughness:.58,map:f.map,roughnessMap:f.roughnessMap,normalMap:f.normalMap,normalScale:new ct(.3,.3),sheen:.5,sheenRoughness:.6,sheenColor:new It(.9,.35,.3),clearcoat:.08,clearcoatRoughness:.5}));let m=Mp();t.hair=_=>new fn({color:_,map:m.map,normalMap:m.normalMap,roughnessMap:m.roughnessMap,roughness:.75,sheen:.6,sheenRoughness:.35,sheenColor:new It(_).lerp(new It(16777215),.35),side:ge});let x=new Map,g=_=>{let v=_.clone();return v.repeat.set(4.6,2.3),v.needsUpdate=!0,v},p={map:g(f.map),normalMap:g(f.normalMap),roughnessMap:g(f.roughnessMap)};t.skinHead=_=>{if(!x.has(_)){let v=Tp(_.clone());v.vertexColors=!0,Object.assign(v,p),v.normalScale=new ct(.2,.2),x.set(_,v)}return x.get(_)};let y=new Map;return t.irisMat=_=>{if(!y.has(_)){let v=bp(_);v.wrapS=v.wrapT=ui,v.repeat.set(3.13,1.57),v.offset.set(.5-.5*3.13,.5-.5*1.57),y.set(_,new fn({map:v,color:15130844,roughness:.25,clearcoat:1,clearcoatRoughness:.03}))}return y.get(_)},t.lash=e({color:3022873,roughness:.7,side:ge}),t.leather=e({color:2760988,roughness:.38,metalness:.05}),t.lens=new fn({color:16777215,roughness:.02,transmission:0,transparent:!0,opacity:.12,depthWrite:!1}),t.eyeWhite=e({color:16184302,roughness:.15}),t.iris=_=>e({color:_,roughness:.1}),t.pupil=e({color:328965,roughness:.05}),t.lip=e({color:11690330,roughness:.45}),t.cast=e({color:15986662,roughness:.85}),t.bandage=e({...Ep(),roughness:1,normalScale:new ct(.8,.8)}),t.grass=e({...mp(),roughness:1}),t.blob=new vn({map:vp(),transparent:!0,depthWrite:!1,color:0,opacity:1}),t.blob.color.set(16777215),t.outsideWall=e({color:14274496,roughness:.85}),t.screen=e({color:659220,emissive:3843288,emissiveIntensity:.9,roughness:.2}),t.flowerW=e({color:16777215,roughness:.6}),t.flowerP=e({color:15902397,roughness:.6}),i("materials"),t}function ai(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Rp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=Rp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Rp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new $e(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<e;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Ly=new Set([...eu,"N","n"]),Dy=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function Cp(i){let t=i.length,e=i[0].length,n=new Uint8Array(e*t),s=new Float32Array(e*t).fill(1e9),r=[];for(let u=0;u<t;u++)for(let h=0;h<e;h++){let d=u*e+h;n[d]=Ly.has(i[u][h])?1:0,n[d]||(s[d]=0,r.push(d))}for(let u=0;u<r.length;u++){let h=r[u],d=h%e,f=h/e|0;for(let[m,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=d+m,p=f+x;if(g<0||p<0||g>=e||p>=t)continue;let y=p*e+g;s[y]>s[h]+1&&(s[y]=s[h]+1,r.push(y))}}let o=new Float32Array(e*t),a=new Int32Array(e*t),l=new Uint8Array(e*t);function c(u,h,d,f){o.fill(1e9),a.fill(-1),l.fill(0);let m=[],x=[],g=(b,E)=>{let S=m.length;for(m.push(b),x.push(E);S>0;){let A=S-1>>1;if(m[A]<=b)break;m[S]=m[A],x[S]=x[A],S=A}m[S]=b,x[S]=E},p=()=>{let b=x[0],E=m.pop(),S=x.pop(),A=m.length;if(A){let M=0;for(;;){let w=2*M+1;if(w>=A||(w+1<A&&m[w+1]<m[w]&&w++,m[w]>=E))break;m[M]=m[w],x[M]=x[w],M=w}m[M]=E,x[M]=S}return b},y=h*e+u,_=f*e+d;if(y<0||_<0||y>=e*t||_>=e*t)return null;for(o[y]=0,g(Math.hypot(d-u,f-h),y);m.length;){let b=p();if(l[b])continue;if(l[b]=1,b===_)break;let E=b%e,S=b/e|0;for(let[A,M]of Dy){let w=E+A,R=S+M;if(w<0||R<0||w>=e||R>=t)continue;let D=R*e+w;if(!n[D]||l[D]||A&&M&&(!n[S*e+w]||!n[R*e+E]))continue;let F=(A&&M?1.4142:1)*(1+2.2/Math.max(1,s[D])**2);o[b]+F<o[D]&&(o[D]=o[b]+F,a[D]=b,g(o[D]+Math.hypot(d-w,f-R),D))}}if(a[_]<0&&y!==_)return null;let v=[];for(let b=_;b>=0&&(v.push([b%e,b/e|0]),b!==y);b=a[b]);return v.reverse()}return{W:e,H:t,pass:n,dist:s,path:c,cleared:(u,h)=>s[h*e+u]}}var mn=3.2,ou=2.3,Ny=new Set([".",",",";","D","d","L","l","S","G","P","B","V","Q","I","H","T","Y","C","b","k","K","X","E","A","c","g","N","n","M","Z"]),Mi=new Set(["D","d","l"]),bi=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}quad(t,e,n,s,r,o,a,l,c){let u=this.p.length/3;for(let h of[t,e,n,s])this.p.push(h[0],h[1],h[2]);for(let h=0;h<4;h++)this.n.push(r[0],r[1],r[2]);for(let h of[o,a,l,c])this.u.push(h[0],h[1]);this.i.push(u,u+1,u+2,u,u+2,u+3)}geo(){if(!this.p.length)return null;let t=new ve;return t.setAttribute("position",new zt(this.p,3)),t.setAttribute("normal",new zt(this.n,3)),t.setAttribute("uv",new zt(this.u,2)),t.setIndex(this.i),t}};function Pp(i,t,e,n={}){let s=i.floors[t].grid,r=s.length,o=s[0].length,a=new At;a.name="floor"+t;let l=(V,et)=>V<0||et<0||V>=o||et>=r?"W":s[et][V],c=(V,et)=>Ny.has(l(V,et)),u=(V,et)=>on(l(V,et)),h=Cp(s),d=1.2,f={".":new bi,",":new bi,";":new bi,L:new bi},m=new bi,x=2.4;for(let V=0;V<r;V++)for(let et=0;et<o;et++){if(!c(et,V))continue;let z=nu(s,et,V),O=f[z]||f["."],L=et*d,G=L+d,W=V*d,Q=W+d;O.quad([L,0,Q],[G,0,Q],[G,0,W],[L,0,W],[0,1,0],[L/x,-Q/x],[G/x,-Q/x],[G/x,-W/x],[L/x,-W/x]),Mi.has(l(et,V))||m.quad([L,mn,W],[G,mn,W],[G,mn,Q],[L,mn,Q],[0,-1,0],[L/x,W/x],[G/x,W/x],[G/x,Q/x],[L/x,Q/x])}let g=[],p={".":e.vinyl,",":e.woodFloor,";":e.clinical,L:e.liftFloor};for(let V in f){let et=f[V].geo();if(!et)continue;let z=new Y(et,p[V]);z.receiveShadow=!0,z.userData.isFloor=!0,a.add(z),g.push(z)}let y=m.geo();if(y){let V=new Y(y,e.ceiling);V.receiveShadow=!0,a.add(V)}let _=e.wallSets[(i.id-1)%e.wallSets.length],v=e.wallSets[i.id%e.wallSets.length],b=new Map,E=V=>(b.has(V)||b.set(V,new bi),b.get(V)),S=[],A=[],M=new bi,w=new bi,R=[],D=[{dx:0,dz:-1,n:[0,0,-1],seg:(V,et)=>[[(V+1)*d,et*d],[V*d,et*d]]},{dx:0,dz:1,n:[0,0,1],seg:(V,et)=>[[V*d,(et+1)*d],[(V+1)*d,(et+1)*d]]},{dx:-1,dz:0,n:[-1,0,0],seg:(V,et)=>[[V*d,et*d],[V*d,(et+1)*d]]},{dx:1,dz:0,n:[1,0,0],seg:(V,et)=>[[(V+1)*d,(et+1)*d],[(V+1)*d,et*d]]}],F=(V,et,z,O,L,G,W,Q)=>V.quad([et[0],O,et[1]],[z[0],O,z[1]],[z[0],L,z[1]],[et[0],L,et[1]],G,[W,O/mn],[Q,O/mn],[Q,L/mn],[W,L/mn]);for(let V=0;V<r;V++)for(let et=0;et<o;et++){let z=l(et,V);if(on(z))for(let O of D){let L=et+O.dx,G=V+O.dz;if(!c(L,G))continue;let W=l(L,G),[Q,ht]=O.seg(et,V),P=O.dx===0?[Q[0],ht[0]]:[Q[1],ht[1]],K=P[0]/2.4,rt=P[1]/2.4,nt=nu(s,L,G),tt=nt==="."?_:nt===";"?e.wallSets[1]:v;W==="L"&&(tt=e.liftSteel);let ft=z==="W"&&!Mi.has(W)&&W!=="L"&&(et+V)%5!==0,gt=E(tt);if(ft){F(gt,Q,ht,0,.9,O.n,K,rt),F(gt,Q,ht,2.75,mn,O.n,K,rt);let dt=O.n[0]*.02,Nt=O.n[2]*.02;M.quad([Q[0]-dt,.9,Q[1]-Nt],[ht[0]-dt,.9,ht[1]-Nt],[ht[0]-dt,2.75,ht[1]-Nt],[Q[0]-dt,2.75,Q[1]-Nt],O.n,[0,0],[1,0],[1,1],[0,1]);let Vt=(Q[0]+ht[0])/2,I=(Q[1]+ht[1])/2,T=O.dx===0?0:Math.PI/2;A.push([Vt+O.n[0]*.06,.88,I+O.n[2]*.06,T]),S.push([Q[0]+O.n[0]*.02,Q[1]+O.n[2]*.02,T]),S.push([Vt+O.n[0]*.02,I+O.n[2]*.02,T,1])}else if(F(gt,Q,ht,0,mn,O.n,K,rt),W!=="L"&&!Mi.has(W)&&(nt==="."||nt===";")){let Nt=[Q[0]+O.n[0]*.06,Q[1]+O.n[2]*.06],Vt=[ht[0]+O.n[0]*.06,ht[1]+O.n[2]*.06];w.quad([Nt[0],.86,Nt[1]],[Vt[0],.86,Vt[1]],[Vt[0],.96,Vt[1]],[Nt[0],.96,Nt[1]],O.n,[0,0],[1,0],[1,1],[0,1]),w.quad([Nt[0],.96,Nt[1]],[Vt[0],.96,Vt[1]],[ht[0],.96,ht[1]],[Q[0],.96,Q[1]],[0,1,0],[0,0],[1,0],[1,1],[0,1]),w.quad([Q[0],.86,Q[1]],[ht[0],.86,ht[1]],[Vt[0],.86,Vt[1]],[Nt[0],.86,Nt[1]],[0,-1,0],[0,0],[1,0],[1,1],[0,1]),(et+V)%2===0&&R.push([(Q[0]+ht[0])/2+O.n[0]*.03,(Q[1]+ht[1])/2+O.n[2]*.03])}}}let q=E(_),U=[];for(let V=0;V<r;V++)for(let et=0;et<o;et++){let z=l(et,V);if(!Mi.has(z))continue;let O=(u(et-1,V)||Mi.has(l(et-1,V)))&&(u(et+1,V)||Mi.has(l(et+1,V)));U.push({x:et,z:V,ch:z,axisZ:O});let L=et*d,G=L+d,W=V*d,Q=W+d,ht=z==="l"?2.4:ou;q.quad([L,ht,W],[G,ht,W],[G,ht,Q],[L,ht,Q],[0,-1,0],[0,.72],[.5,.72],[.5,.75],[0,.75]),O?(F(q,[G,W],[L,W],ht,mn,[0,0,-1],G/2.4,L/2.4),F(q,[L,Q],[G,Q],ht,mn,[0,0,1],L/2.4,G/2.4)):(F(q,[L,W],[L,Q],ht,mn,[-1,0,0],W/2.4,Q/2.4),F(q,[G,Q],[G,W],ht,mn,[1,0,0],Q/2.4,W/2.4))}for(let[V,et]of b){let z=et.geo();if(!z)continue;let O=new Y(z,V);O.castShadow=!0,O.receiveShadow=!0,a.add(O)}let H=M.geo();if(H){let V=new Y(H,e.glass);V.renderOrder=2,V.userData.noReflect=!1,a.add(V)}let j=w.geo();if(j){let V=new Y(j,e.rail);V.castShadow=!0,V.receiveShadow=!0,a.add(V)}if(S.length){let V=new Me(.07,1.9,.08);V.translate(0,1.825,0);let et=new dn(V,e.white,S.length),z=new Pe;S.forEach((G,W)=>{z.position.set(G[0],0,G[1]),z.rotation.set(0,G[2],0),z.updateMatrix(),et.setMatrixAt(W,z.matrix)}),et.castShadow=!0,a.add(et);let O=new Me(d,.05,.16),L=new dn(O,e.white,A.length);A.forEach((G,W)=>{z.position.set(G[0],G[1],G[2]),z.rotation.set(0,G[3],0),z.updateMatrix(),L.setMatrixAt(W,z.matrix)}),L.receiveShadow=!0,a.add(L)}if(R.length){let V=new rn(.015,.015,.1,6),et=new dn(V,e.steel,R.length),z=new Pe;R.forEach((O,L)=>{z.position.set(O[0],.84,O[1]),z.updateMatrix(),et.setMatrixAt(L,z.matrix)}),a.add(et)}let k=[];for(let V of U){if(V.ch==="l")continue;let et=(V.x+.5)*d,z=(V.z+.5)*d;V.axisZ?(u(V.x-1,V.z)&&k.push([V.x*d,z,0]),u(V.x+1,V.z)&&k.push([(V.x+1)*d,z,0])):(u(V.x,V.z-1)&&k.push([et,V.z*d,1]),u(V.x,V.z+1)&&k.push([et,(V.z+1)*d,1]))}if(k.length){let V=new Me(.08,ou,d+.04);V.translate(0,ou/2,0);let et=new dn(V,e.steel,k.length),z=new Pe;k.forEach((O,L)=>{z.position.set(O[0],0,O[1]),z.rotation.set(0,O[2]?Math.PI/2:0,0),z.updateMatrix(),et.setMatrixAt(L,z.matrix)}),et.castShadow=!0,a.add(et)}let ut=[],mt=new Set;for(let V of U){if(V.ch!=="D"||mt.has(V.x+","+V.z))continue;let et=[V];mt.add(V.x+","+V.z);let z=V.axisZ?1:0,O=V.axisZ?0:1;for(let Q=1;;Q++){let ht=U.find(P=>P.x===V.x+z*Q&&P.z===V.z+O*Q&&P.ch==="D");if(!ht)break;et.push(ht),mt.add(ht.x+","+ht.z)}let L=V.axisZ?V.x*d:V.z*d,G=V.axisZ?(V.x+et.length)*d:(V.z+et.length)*d,W=V.axisZ?(V.z+.5)*d:(V.x+.5)*d;ut.push(Fy(e,V.axisZ,L,G,W,a))}let Mt=[];{let V=U.filter(et=>et.ch==="l");if(V.length){let et=V[0],z=et.axisZ,O=V.map(Q=>z?Q.x:Q.z),L=Math.min(...O)*d,G=(Math.max(...O)+1)*d,W=z?(et.z+.5)*d:(et.x+.5)*d;Mt.push(zy(e,z,L,G,W,a))}}let Ft=[];for(let V=0;V<r;V++)for(let et=0;et<o;et++){let z=l(et,V);if(!c(et,V)||Mi.has(z))continue;if(z==="L"){et===Math.floor((i.lift?.x0+i.lift?.x1)/2)&&V===Math.floor((i.lift?.z0+i.lift?.z1)/2)&&Ft.push([(et+.5)*d,(V+.5)*d,0]);continue}if(h.dist[V*o+et]>=2&&et%3===1&&V%3===1){let L=c(et-2,V)&&c(et+2,V);Ft.push([(et+.5)*d,(V+.5)*d,L?1:0])}}if(Ft.length){let V=new Me(.6,.03,1.2),et=new Me(.68,.02,1.28),z=new dn(V,e.panel,Ft.length),O=new dn(et,e.panelFrame,Ft.length),L=new Pe;Ft.forEach((G,W)=>{L.position.set(G[0],mn-.03,G[1]),L.rotation.set(0,G[2]?Math.PI/2:0,0),L.updateMatrix(),z.setMatrixAt(W,L.matrix),L.position.y=mn-.01,L.updateMatrix(),O.setMatrixAt(W,L.matrix)}),a.add(z,O)}let qt=[];for(let[V,et,z,O]of i.floors[t].labels||[]){let L=Math.floor(V),G=Math.floor(et),W=(u(L-1,G)||Mi.has(l(L-1,G)))&&(u(L+1,G)||Mi.has(l(L+1,G))),Q=Uy(e,[z,O].filter(Boolean),W?0:Math.PI/2,"","#1d5f8a"),ht=(Mi.has(l(L,G)),0);Q.position.set((V+.5)*d,2.62,(et+.5)*d+ht),a.add(Q),qt.push(Q)}return{group:a,grid:s,W:o,H:r,nav:h,doors:ut,liftDoors:Mt,panels:Ft,signs:qt,floorMeshes:g,at:l,open:c}}function Uy(i,t,e,n,s,r){let o=new At,{tex:a,aspect:l}=gp(t,{arrow:n,bg:s}),c=1.5,u=c/l,h=new Zt({map:a,roughness:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.35}),d=new Y(new Me(c+.04,u+.04,.04),i.darkSteel);o.add(d);let f=new Y(new we(c,u),h);if(f.position.z=.021,o.add(f),!r){let m=new Y(new we(c,u),h);m.position.z=-.021,m.rotation.y=Math.PI,o.add(m)}for(let m of[-.6,.6]){let x=new Y(new rn(.006,.006,.6,4),i.steel);x.position.set(m,u/2+.3,0),o.add(x)}return o.rotation.y=e,o.userData.swing=0,o.userData.swingV=0,o.userData.baseYaw=e,o}function Fy(i,t,e,n,s,r){let o=1.2,a=(n-e)/2-.03,l=[];for(let c of[0,1]){let u=new At,h=t?c?n:e:s,d=t?s:c?n:e;u.position.set(h,0,d);let f=new At,m=c?-1:1,x=2.2,g=new Y(new Me(a,x,.045),i.doorWood);g.position.set(m*a/2,x/2+.03,0),g.castShadow=!0;let p=new Y(new we(.3,.55),i.doorGlass);p.position.set(m*a*.5,1.5,.024);let y=p.clone();y.position.z=-.024,y.rotation.y=Math.PI;let _=new Y(new Me(a*.96,.3,.05),i.steel);_.position.set(m*a/2,.18,0);let v=new Y(new Me(.1,.3,.055),i.steel);v.position.set(m*(a-.12),1.1,0),f.add(g,p,y,_,v),t||(f.rotation.y=-Math.PI/2),u.add(f),r.add(u),l.push({hinge:u,side:c,angle:0,w:0,len:a,hx:h,hz:d,dir:c?-1:1})}return{axisZ:t,a0:e,a1:n,line:s,leaves:l,slam:0}}function zy(i,t,e,n,s,r){let o=[],a=(n-e)/2;for(let h of[0,1]){let d=new Y(new Me(a,2.4,.06),i.liftSteel);d.castShadow=!0,t||(d.rotation.y=Math.PI/2),r.add(d),o.push({mesh:d,side:h})}let l=new Y(new Me(.5,.16,.03),new Zt({color:1118481,emissive:16747050,emissiveIntensity:0,roughness:.3})),c=(e+n)/2;t?l.position.set(c,2.75,s):(l.position.set(s,2.75,c),l.rotation.y=Math.PI/2),r.add(l);let u={axisZ:t,a0:e,a1:n,line:s,panels:o,open:0,ind:l};return au(u,0),u}function au(i,t){i.open=t;let e=(i.a1-i.a0)/2,n=(i.a0+i.a1)/2;i.panels.forEach(s=>{let r=s.side?1:-1,o=n+r*(e/2+t*e*.95);i.axisZ?s.mesh.position.set(o,1.2,i.line):s.mesh.position.set(i.line,1.2,o)})}var yu={};L0(yu,{arch:()=>gu,barrier:()=>vu,bench:()=>lu,box:()=>Pt,cabinet:()=>fu,cafeTable:()=>Xy,cleanCart:()=>qy,compact:()=>Ne,cyl:()=>Se,desk:()=>uu,disposeTree:()=>Vi,ivPole:()=>Oy,plant:()=>By,poster:()=>$y,rbox:()=>Ei,scanner:()=>mu,sph:()=>oc,tree:()=>xu,trolley:()=>Gy,vending:()=>hu,waitChair:()=>cu,wardBed:()=>du,weddingChair:()=>Yy,wetSign:()=>Vy,wheelchair:()=>Hy,xray:()=>pu});var Pt=(i,t,e,n,s=0,r=0,o=0)=>{let a=new Y(new Me(i,t,e),n);return a.position.set(s,r,o),a},Se=(i,t,e,n,s=0,r=0,o=0,a=16)=>{let l=new Y(new rn(i,t,e,a),n);return l.position.set(s,r,o),l},oc=(i,t,e=0,n=0,s=0)=>{let r=new Y(new fe(i,16,12),t);return r.position.set(e,n,s),r};function Ei(i,t,e,n,s){let r=new vr,o=-i/2,a=-t/2;n=Math.min(n,i/2,t/2),r.moveTo(o+n,a),r.lineTo(o+i-n,a),r.quadraticCurveTo(o+i,a,o+i,a+n),r.lineTo(o+i,a+t-n),r.quadraticCurveTo(o+i,a+t,o+i-n,a+t),r.lineTo(o+n,a+t),r.quadraticCurveTo(o,a+t,o,a+t-n),r.lineTo(o,a+n),r.quadraticCurveTo(o,a,o+n,a);let l=new So(r,{depth:e,bevelEnabled:!0,bevelThickness:Math.min(.02,e/3),bevelSize:Math.min(.02,n/2),bevelSegments:2,curveSegments:6});return l.translate(0,0,-e/2),new Y(l,s)}function Vi(i){i.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose()})}function Ne(i,t=!0){i.updateMatrixWorld(!0);let e=new Kt().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.keep){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.attributes.uv||a.setAttribute("uv",new zt(new Float32Array(a.attributes.position.count*2),2));for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);a.applyMatrix4(new Kt().multiplyMatrices(e,o.matrixWorld)),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(a)}else o!==i&&o.userData.keep&&s.push(o)});let r=new At;r.position.copy(i.position),r.rotation.copy(i.rotation),r.scale.copy(i.scale);for(let[o,a]of n){let l=ai(a,!1),c=new Y(l,o);c.castShadow=t&&!o.transparent,c.receiveShadow=!0,r.add(c)}for(let o of s)o.removeFromParent(),r.add(o);return r}function Ip(i,t,e,n=.04){for(let[s,r]of e){i.add(Se(.012,.012,.08,t.steel,s,n+.06,r,6));let o=Se(n,n,.03,t.rubber,s,n,r,12);o.rotation.z=Math.PI/2,i.add(o)}}function By(i,t){let e=De(t*7+3),n=new At,s=new Y(new zi([new ct(0,0),new ct(.17,0),new ct(.22,.45),new ct(.25,.5),new ct(.23,.52),new ct(0,.47)],20),e()<.5?i.terracotta:i.white);n.add(s);let r=Se(.21,.21,.02,i.soil,0,.47,0);n.add(r);let o=[],a=22+(e()*10|0);for(let c=0;c<a;c++){let u=.35+e()*.35,h=.1+e()*.08,d=ky(u,h),f=.5+e()*.9,m=e()*Math.PI*2,x=.3+e()*.9;d.rotateX(-x),d.rotateY(m),d.translate(Math.sin(m)*.05,f,Math.cos(m)*.05),o.push(d);let g=new rn(.008,.012,f-.45,4);g.translate(0,.45+(f-.45)/2,0),o.push(g.toNonIndexed())}let l=new Y(ai(o.map(c=>c.index?c.toNonIndexed():c)),e()<.5?i.leaf:i.leafDark);return l.castShadow=!0,n.add(l),n}function ky(i,t){let n=[],s=[],r=[];for(let a=0;a<=6;a++){let l=a/6,c=Math.sin(l*Math.PI)*t*(1-l*.3),u=l*i,h=-l*l*i*.45;for(let d of[-1,0,1])n.push(d*c,h+(d===0?.01:-Math.abs(d)*c*.25),u),r.push((d+1)/2,l)}for(let a=0;a<6;a++)for(let l=0;l<2;l++){let c=a*3+l,u=c+1,h=c+3,d=c+4;s.push(c,h,u,u,h,d)}let o=new ve;return o.setAttribute("position",new zt(n,3)),o.setAttribute("uv",new zt(r,2)),o.setIndex(s),o.computeVertexNormals(),o.toNonIndexed()}function lu(i){let t=new At;for(let e=0;e<4;e++)t.add(Pt(1.6,.03,.09,i.woodLight,0,.45,-.15+e*.1));for(let e=0;e<3;e++)t.add(Pt(1.6,.08,.025,i.woodLight,0,.6+e*.12,-.23));for(let e of[-.7,.7])t.add(Pt(.04,.45,.4,i.darkSteel,e,.22,0)),t.add(Pt(.04,.4,.04,i.darkSteel,e,.65,-.22));return Ne(t)}function cu(i,t){let e=new At,n=t&&t.isMaterial?t:i.bluePlastic,s=Ei(.46,.44,.05,.08,n);s.rotation.x=-Math.PI/2,s.position.y=.45,e.add(s);let r=Ei(.46,.42,.04,.1,n);r.position.set(0,.7,-.21),r.rotation.x=-.12,e.add(r);for(let[o,a]of[[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]])e.add(Se(.012,.012,.45,i.chrome,o,.22,a,6));return Ne(e)}function hu(i){let t=new At;t.add(Pt(.9,1.85,.75,i.red,0,.925,0));let e=Pt(.62,1.2,.02,new Zt({color:547,emissive:16777215,emissiveIntensity:.25,roughness:.1}),-.08,1.15,.38);t.add(e);let n=[15909424,3108789,14240314,3842911,15658734,9064383];for(let s=0;s<5;s++)for(let r=0;r<5;r++)t.add(Pt(.08,.16,.08,new Zt({color:n[(s*3+r)%6],roughness:.4}),-.32+r*.12,.7+s*.22,.3));return t.add(Pt(.14,.5,.03,i.darkSteel,.33,1.2,.38)),t.add(Pt(.5,.12,.05,i.darkSteel,-.08,.3,.38)),Ne(t)}function uu(i,t){let e=new At;e.add(Pt(t,1.05,.12,i.woodLight,0,.525,.3)),e.add(Pt(t+.05,.04,.35,i.white,0,1.08,.3)),e.add(Pt(t,.03,.7,i.offWhite,0,.74,-.05));for(let n=0;n<Math.max(1,Math.floor(t/1.3));n++){let s=-t/2+.6+n*1.3,r=Pt(.5,.32,.03,i.screen,s,1.02,-.1);r.rotation.y=Math.PI,e.add(r),e.add(Pt(.52,.34,.02,i.rubber,s,1.02,-.085)),e.add(Se(.02,.02,.2,i.darkSteel,s,.84,-.06,6))}return Ne(e)}function Oy(i){let t=new At;t.add(Se(.012,.012,1.9,i.chrome,0,1.03,0,8));for(let n=0;n<5;n++){let s=n/5*Math.PI*2,r=Pt(.26,.02,.025,i.chrome,Math.cos(s)*.13,.08,Math.sin(s)*.13);r.rotation.y=-s,t.add(r),t.add(oc(.025,i.rubber,Math.cos(s)*.26,.03,Math.sin(s)*.26))}t.add(Pt(.3,.012,.012,i.chrome,0,1.96,0));let e=new Y(new fe(.07,12,10),new Zt({color:15267071,transparent:!0,opacity:.6,roughness:.1}));return e.scale.set(1,1.6,.5),e.position.set(.12,1.8,0),t.add(e),t.add(Se(.003,.003,.6,i.white,.12,1.4,0,4)),Ne(t)}function Hy(i){let t=new At;for(let e of[-1,1]){let n=new Y(new _n(.29,.02,8,32),i.rubber);n.position.set(e*.3,.31,.05),n.rotation.y=Math.PI/2,t.add(n);let s=new Y(new _n(.26,.008,6,32),i.chrome);s.position.copy(n.position),s.rotation.y=Math.PI/2,t.add(s);for(let r=0;r<6;r++){let o=Pt(.005,.52,.005,i.chrome,e*.3,.31,.05);o.rotation.x=r/6*Math.PI,t.add(o)}t.add(Pt(.025,.025,.55,i.chrome,e*.22,.48,0)),t.add(Pt(.025,.55,.025,i.chrome,e*.22,.75,-.22)),t.add(Pt(.025,.3,.025,i.chrome,e*.22,.32,.3)),t.add(Se(.05,.05,.03,i.rubber,e*.22,.05,.32,10).rotateZ(Math.PI/2)),t.add(Pt(.05,.03,.12,i.rubber,e*.22,1.02,-.28))}return t.add(Pt(.44,.04,.42,new Zt({color:2042422,roughness:.8}),0,.5,0)),t.add(Pt(.44,.4,.03,new Zt({color:2042422,roughness:.8}),0,.75,-.22)),t.add(Pt(.36,.02,.12,i.darkSteel,0,.12,.36)),Ne(t)}function Gy(i,t=0){let e=new At,n=t?i.bluePlastic:i.red;e.add(Pt(.7,.85,.5,n,0,.55,0));for(let s=0;s<4;s++)e.add(Pt(.66,.012,.02,i.darkSteel,0,.3+s*.2,.255)),e.add(Pt(.18,.025,.02,i.steel,0,.38+s*.2,.265));return e.add(Pt(.74,.04,.54,i.greyPlastic,0,1,0)),e.add(Pt(.03,.15,.03,i.steel,.32,1.1,-.22)),e.add(Pt(.03,.15,.03,i.steel,-.32,1.1,-.22)),e.add(Pt(.67,.03,.03,i.steel,0,1.17,-.22)),e.add(Pt(.22,.12,.16,i.yellow,-.15,1.08,.05)),e.add(Pt(.12,.08,.2,i.white,.18,1.06,.1)),Ip(e,i,[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]]),Ne(e)}function Vy(i){let t=new At,e=typeof document<"u"?Wy():null,n=e?new Zt({map:e,roughness:.4}):i.yellow;for(let s of[-1,1]){let r=Pt(.3,.62,.015,n,0,.3,s*.1);r.rotation.x=s*.2,t.add(r)}return t.add(Pt(.06,.05,.06,i.yellow,0,.62,0)),Ne(t)}var Oo;function Wy(){if(typeof document>"u")return null;if(Oo)return Oo;let i=document.createElement("canvas");i.width=128,i.height=256;let t=i.getContext("2d");return t.fillStyle="#f5c518",t.fillRect(0,0,128,256),t.fillStyle="#111",t.font="700 20px Arial",t.textAlign="center",t.fillText("CAUTION",64,40),t.font="600 15px Arial",t.fillText("Wet floor",64,228),t.beginPath(),t.moveTo(64,70),t.lineTo(108,150),t.lineTo(20,150),t.closePath(),t.lineWidth=6,t.stroke(),t.beginPath(),t.arc(60,100,7,0,7),t.fill(),t.fillRect(52,110,10,22),t.fillRect(40,132,40,6),Oo=new yn(i),Oo.colorSpace=me,Oo}function du(i,t){return t(i,{ward:!0})}function Xy(i){let t=new At;return t.add(Se(.45,.45,.03,i.white,0,.74,0,24)),t.add(Se(.03,.03,.72,i.darkSteel,0,.37,0,8)),t.add(Se(.25,.25,.02,i.darkSteel,0,.01,0,16)),t.add(Se(.04,.035,.1,i.white,.1,.8,.05,10)),t.add(Pt(.18,.02,.12,i.offWhite,-.15,.76,-.1)),Ne(t)}function qy(i){let t=new At;t.add(Pt(.8,.08,.5,i.yellow,0,.12,0)),t.add(Se(.18,.15,.3,i.blue||i.bluePlastic,-.2,.31,0,16)),t.add(Se(.18,.15,.3,i.red,.2,.31,0,16)),t.add(Pt(.04,.9,.04,i.yellow,.38,.6,0)),t.add(Pt(.04,.04,.5,i.yellow,.38,1.05,0));let e=Se(.012,.012,1.4,i.woodLight,-.25,.9,.05,6);return e.rotation.z=.25,t.add(e),Ip(t,i,[[-.35,-.2],[.35,-.2],[-.35,.2],[.35,.2]],.035),Ne(t)}function fu(i){let t=new At;t.add(Pt(1,1.9,.45,i.offWhite,0,.95,0));for(let e of[-.25,.25])t.add(Pt(.46,1,.01,i.doorGlass,e,1.3,.23)),t.add(Pt(.03,.18,.03,i.steel,e+(e<0?.19:-.19),1,.25));for(let e=0;e<3;e++)for(let n=0;n<6;n++)t.add(Pt(.1,.18,.1,n%2?i.white:i.bluePlastic,-.4+n*.16,.95+e*.32,0));return t.add(Pt(.96,.5,.02,i.offWhite,0,.35,.23)),Ne(t)}function pu(i){let t=new At;t.add(Pt(.8,.75,2.1,i.offWhite,0,.38,0)),t.add(Pt(.85,.06,2.2,i.white,0,.78,0)),t.add(Pt(.25,2.6,.25,i.white,-.9,1.3,0));let e=Pt(1.1,.22,.3,i.white,-.4,2.05,0);return t.add(e),t.add(Pt(.45,.35,.45,i.greyPlastic,0,1.85,0)),t.add(Pt(.3,.05,.3,i.darkSteel,0,1.66,0)),t.add(Pt(.6,.6,.06,i.offWhite,.55,1.4,-1.6)),Ne(t)}function mu(i){let t=new At,e=new Y(new _n(.75,.32,16,40),i.white);e.position.set(0,1.1,0),e.scale.z=1.4,t.add(e),t.add(Pt(1.9,1,.7,i.white,0,.5,0).translateY(0)),t.add(Pt(.5,.65,2.2,i.offWhite,0,.33,1.2)),t.add(Pt(.55,.05,2.2,i.bluePlastic,0,.68,1.2));let n=new Y(new pi(.5,32),i.darkSteel);return n.position.set(0,1.1,.46),t.add(n),Ne(t)}function Yy(i){let t=new At,e=i.white;t.add(Pt(.42,.04,.4,e,0,.46,0));for(let[n,s]of[[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]])t.add(Se(.015,.012,.46,e,n,.23,s,6));for(let n of[-.18,.18])t.add(Se(.015,.015,.5,e,n,.72,-.18,6));for(let n=0;n<4;n++)t.add(Pt(.36,.015,.015,e,0,.6+n*.12,-.18));return t.add(oc(.06,i.flowerP,0,.86,-.19)),Ne(t)}function gu(i){let t=new At;for(let r of[-1,1])t.add(Se(.05,.05,2.2,i.white,r,1.1,0,10));let e=new Y(new _n(1,.05,8,24,Math.PI),i.white);e.position.y=2.2,t.add(e);let n=[],s=De(42);for(let r=0;r<120;r++){let o=s()*Math.PI,a=r<50,l,c;a?(l=(r%2?1:-1)*1,c=.4+s()*1.8):(l=Math.cos(o)*1,c=2.2+Math.sin(o)*1),n.push([l+(s()-.5)*.12,c+(s()-.5)*.12,(s()-.5)*.12,s()])}for(let[r,o,a,l]of n)t.add(oc(.05+l*.04,l<.45?i.flowerW:l<.75?i.flowerP:i.leaf,r,o,a));return Ne(t)}function $y(i,t){return new Y(new we(.5,.7),new Zt({map:xp(t),roughness:.5}))}function Zy(i){if(i._treeMats)return i._treeMats;let t=wp();for(let r of[t.map,t.normalMap,t.roughnessMap])r.wrapS=r.wrapT=xn;let e=new Zt({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1,normalScale:new ct(1.4,1.4)}),n=[.26,.29,.31].map((r,o)=>new Zt({map:su(o+2,r),alphaTest:.45,side:ge,roughness:.78,color:16777215})),s=[.26,.29,.31].map((r,o)=>new Zt({map:su(o+11,r),alphaTest:.45,side:ge,roughness:.9,color:5662796}));return i._treeMats={barkM:e,leaves:n,inner:s}}var rc=new Map;function xu(i,t){let e=(t%9+9)%9;if(rc.has(e)&&rc.get(e).M===i)return rc.get(e).g.clone();let n=Jy(i,e+1);return n.traverse(s=>{s.geometry&&(s.geometry.userData.shared=!0)}),rc.set(e,{M:i,g:n}),n.clone()}function Jy(i,t){let e=De(t),n=Zy(i),s=e()*3|0,r=2.6+e()*2.2,o=(e()-.5)*.25,a=[],l=[],c=[],u=(v,b,E,S,A,M,w,R)=>{let D=new N(v,b,E),F=new N(S,A,M),q=F.clone().sub(D),U=q.length(),H=new rn(R,w,U,9,3,!0);H.translate(0,U/2,0);let j=H.attributes.uv;for(let k=0;k<j.count;k++)j.setXY(k,j.getX(k)*2,j.getY(k)*U*.8);H.applyQuaternion(new nn().setFromUnitVectors(new N(0,1,0),q.normalize())),H.translate(v,b,E),a.push(H)},h=[[0,-.05,0,.26],[o*.3,.5,0,.17],[o*.7,r*.55,o*.2,.14],[o,r,o*.3,.09]];for(let v=0;v<h.length-1;v++)u(h[v][0],h[v][1],h[v][2],h[v+1][0],h[v+1][1],h[v+1][2],h[v][3],h[v+1][3]);let d=[[o,r+.4,o*.3]],f=5+(e()*3|0);for(let v=0;v<f;v++){let b=v/f*Math.PI*2+e()*.6,E=r*(.5+e()*.45),S=1+e()*1,A=.5+e()*.5,M=Math.cos(b)*S,w=Math.sin(b)*S,R=E+S*A;u(o*.7,E,0,M,R,w,.075,.03);let D=b+(e()-.5)*1.2;u(M*.6,E+(R-E)*.6,w*.6,M*.6+Math.cos(D)*.7,R+.35,w*.6+Math.sin(D)*.7,.035,.015),d.push([M,R+.15,w],[M*.6+Math.cos(D)*.7,R+.45,w*.6+Math.sin(D)*.7])}let m=new nn,x=new sn;for(let[v,b,E]of d){let S=.75+e()*.45;for(let M=0;M<14;M++){let w=e()*2-1,R=e()*Math.PI*2,D=S*.5*Math.cbrt(e()),F=Math.sqrt(1-w*w),q=.8+e()*.5,U=new we(q,q);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),U.applyQuaternion(m.setFromEuler(x)),U.translate(v+Math.cos(R)*F*D,b+w*D*.8,E+Math.sin(R)*F*D),c.push(U)}let A=22;for(let M=0;M<A;M++){let w=e()*2-1,R=e()*Math.PI*2,D=S*(.55+.45*Math.cbrt(e())),F=Math.sqrt(1-w*w),q=v+Math.cos(R)*F*D,U=b+w*D*.8,H=E+Math.sin(R)*F*D,j=.75+e()*.55,k=new we(j,j);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),k.applyQuaternion(m.setFromEuler(x)),k.translate(q,U,H),l.push(k)}}let g=new At,p=new Y(ai(a.map(v=>v.index?v.toNonIndexed():v)),n.barkM);p.castShadow=!0,p.receiveShadow=!0,g.add(p);let y=new Y(ai(c.map(v=>v.index?v.toNonIndexed():v)),n.inner[s]);y.castShadow=!0,y.receiveShadow=!0,g.add(y);let _=new Y(ai(l.map(v=>v.index?v.toNonIndexed():v)),n.leaves[s]);return _.castShadow=!0,_.receiveShadow=!0,g.add(_),g}var Cr;function Ky(){if(Cr||typeof document>"u")return Cr;let i=document.createElement("canvas");i.width=256,i.height=32;let t=i.getContext("2d");for(let e=-2;e<18;e++)t.fillStyle=e%2?"#f2f2ee":"#d8361f",t.beginPath(),t.moveTo(e*16,32),t.lineTo(e*16+16,32),t.lineTo(e*16+32,0),t.lineTo(e*16+16,0),t.fill();return Cr=new yn(i),Cr.colorSpace=me,Cr.wrapS=xn,Cr}var Ho;function jy(){if(Ho||typeof document>"u")return Ho;let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");return t.fillStyle="#f5c518",t.fillRect(0,0,256,128),t.strokeStyle="#111",t.lineWidth=8,t.strokeRect(6,6,244,116),t.fillStyle="#111",t.textAlign="center",t.font="800 46px Arial",t.fillText("CLOSED",128,62),t.font="700 22px Arial",t.fillText("NO ENTRY",128,98),Ho=new yn(i),Ho.colorSpace=me,Ho}function vu(i){let t=new At,e=Ky(),n=e?new Zt({map:e,roughness:.6}):i.yellow;for(let r of[.45,.95])t.add(Pt(1.18,.16,.05,n,0,r,0));for(let r of[-.5,.5])for(let o of[-1,1]){let a=Pt(.05,1.05,.05,i.white,r,.5,o*.12);a.rotation.x=o*.22,t.add(a)}let s=jy();if(s){let r=new Zt({map:s,roughness:.5});for(let o of[1,-1]){let a=new Y(new we(.62,.31),r);a.position.set(0,1.28,.035*o),o<0&&(a.rotation.y=Math.PI),t.add(a)}t.add(Pt(.64,.33,.06,i.yellow||n,0,1.28,0))}return Ne(t)}function pe(i,{seg:t=24,pow:e=2,fold:n=null,caps:s=!0,tile:r=.2,arc:o=null}={}){let a=i.length,l=[],c=[],u=[],h=0;for(let y of i)h=Math.max(h,y[1],y[2]);let d=Math.max(1,Math.round(Math.PI*2*h/r)),f=o?o[0]:0,m=o?o[1]:Math.PI*2,x=t+1,g=0;for(let y=0;y<a;y++){let[_,v,b,E=0,S=0]=i[y];y>0&&(g+=Math.hypot(_-i[y-1][0],v-i[y-1][1]));let A=y/(a-1);for(let M=0;M<x;M++){let w=f+(m-f)*M/t,R=Math.cos(w),D=Math.sin(w),F=2/e,q=Math.sign(R)*Math.pow(Math.abs(R),F),U=Math.sign(D)*Math.pow(Math.abs(D),F),H=n?1+n(w,A,y):1;l.push(S+U*v*H,_,E+q*b*H),c.push(M/t*d,g/r)}}for(let y=0;y<a-1;y++)for(let _=0;_<t;_++){let v=y*x+_,b=v+1,E=v+x,S=E+1;u.push(v,E,b,b,E,S)}let p=new ve;if(p.setAttribute("position",new zt(l,3)),p.setAttribute("uv",new zt(c,2)),p.setIndex(u),i[0][0]<i[a-1][0]){let y=p.index.array;for(let _=0;_<y.length;_+=3){let v=y[_+1];y[_+1]=y[_+2],y[_+2]=v}}return p.computeVertexNormals(),p}var Tu=(i,t,e=0,n=0,s=0)=>{let r=new Y(i,t);return r.position.set(e,n,s),r};function Qy(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map;for(let r=0;r<t.count;r++){let o=`${Math.round(t.getX(r)*1e5)},${Math.round(t.getY(r)*1e5)},${Math.round(t.getZ(r)*1e5)}`,a=n.get(o);a||n.set(o,a=[]),a.push(r)}let s=new N;for(let r of n.values())if(!(r.length<2)){s.set(0,0,0);for(let o of r)s.x+=e.getX(o),s.y+=e.getY(o),s.z+=e.getZ(o);s.normalize();for(let o of r)e.setXYZ(o,s.x,s.y,s.z)}e.needsUpdate=!0}var Xe=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Wi=(i,t,e)=>-Xe(-i,-t,e);function We(i,t,e,n,s,r,o,a,l){let c=(i-n)/o,u=(t-s)/a,h=(e-r)/l;return(Math.sqrt(c*c+u*u+h*h)-1)*Math.min(o,a,l)}function Lp(i,t,e,n,s,r,o,a,l,c,u=2){let h=Math.abs(i-n)/o,d=Math.abs(t-s)/(t>s?a:l),f=Math.abs(e-r)/c;return(Math.pow(Math.pow(h,u)+Math.pow(d,u)+Math.pow(f,u),1/u)-1)*Math.min(o,c)}function ls(i,t,e,n,s,r,o,a,l,c,u,h=1,d=1,f=1){let m=o-n,x=a-s,g=l-r,p=m*m+x*x+g*g,y=Math.max(0,Math.min(1,((i-n)*m+(t-s)*x+(e-r)*g)/p)),_=(i-n-m*y)*h,v=(t-s-x*y)*d,b=(e-r-g*y)*f;return Math.sqrt(_*_+v*v+b*b)-(c+(u-c)*y)}var bn={eyeX:.0312,eyeY:.004,eyeZ:.0742,eyeR:.0118,browY:.021,noseTipY:-.027,noseTipZ:.112,mouthY:-.0545,mouthZ:.0985,earY:-.007,earZ:-.022},t_=[{jaw:1,chin:1,cheek:1,nose:1,brow:1,lip:1},{jaw:1.07,chin:1.12,cheek:.94,nose:1.06,brow:1.1,lip:.92},{jaw:.93,chin:.92,cheek:1.07,nose:.94,brow:.92,lip:1.1}];function Bp(i){let t=i.f,e=i.nq||1,n=i.old,s=t_[i.v||0],r=(t?.92:1)*s.jaw,o=(t?.85:1)*s.chin,a=(t?.55:1)*s.brow,{eyeX:l,eyeY:c}=bn,u=(g,p,y)=>{let b=1+(e-1)*.3,E=g/e,S=.012+(p-.012)/b,A=.083+(y-.083)/e,M=s.nose,w=ls(E,S,A,0,.012,.0835,0,-.019,.0995*M+(1-M)*.096,.0052,.0072,1,1,.82);w=Xe(w,We(E,S,A,0,-.0262,.1005*(.6+.4*M),.0098,.0092,.0115),.006);for(let R of[-1,1])w=Xe(w,We(E,S,A,R*.0105,-.0315,.093,.0072,.0068,.0095),.0035);w=Xe(w,ls(E,S,A,0,-.034,.105,0,-.0365,.094,.0032,.003),.003);for(let R of[-1,1])w=Wi(w,-We(E,S,A,R*.0068,-.0368,.1,.0042,.0022,.0056),.0016);return w*Math.min(e,b*1.1)},h=(g,p,y)=>{let _=Math.abs(g),v=Lp(g,p,y,0,.028,-.01,.0745,.084,.088,.096,2.25);v=Xe(v,We(g,p,y,0,-.036,-.026,.05,.04,.052),.016),v=Xe(v,We(g,p,y,0,-.064,.006,.046,.032,.052),.016),v=Xe(v,We(g,p,y,0,.018,.062,.057,.0145+.002*a,.0335+.0015*a),.012),v=Xe(v,We(g,p,y,0,.042,.022,.06,.058,.066),.014),v=Xe(v,We(_,p,y,.036,-.04,.03,.018,.024,.03),.016),v=Xe(v,We(g,p,y,0,-.024,.02,.0655*s.cheek,.045,.069),.014),v=Xe(v,We(_,p,y,.041,-.012,.053,.023*s.cheek,.0155,.024),.012),v=Xe(v,We(g,p,y,0,-.052,.038,.034,.03,.0555),.012),v=Xe(v,We(g,p,y,0,-.083,.067,.0205*o*(t?1:1.08),.0185,.0245*(.85+.15*o)),.012);let b=.041*r,E=-.078+(t?.004:0);v=Xe(v,ls(_,p,y,.014,-.092,.062,b,E,-.008,.0095,.0115*r),.013),v=Xe(v,ls(_,p,y,b,E,-.008,.049,-.028,-.016,.0115*r,.009),.012),v=Xe(v,u(g,p,y),.0045);let S=s.lip;v=Xe(v,ls(_,p,y,0,-.0478,.0915,.019,-.0518,.0865,.0058*S,.0022),.004),v=Xe(v,ls(_,p,y,0,-.0612,.089,.0175,-.0568,.0855,.0068*S*(t?1.08:1),.0024),.004),v=Wi(v,-We(g,p,y,0,-.0546,.1,.0255,.0011,.0095),.0014),v=Wi(v,-We(g,p,y,0,-.0705,.0965,.016,.0038,.0055),.004),v=Wi(v,-ls(g,p,y,0,-.038,.097,0,-.045,.098,.0016,.0013,2.2,1,1),.003);for(let A of[-1,1])v=Wi(v,-We(g,p,y,A*l,c-5e-4,.0935,.0182,.0102,.0172),.0045),v=Wi(v,-ls(g,p,y,A*.0215,-.03,.088,A*.031,-.059,.084,.0013,.0016),n?.0045:.003),v=Wi(v,-We(g,p,y,A*.026,-.0545,.093,.0035,.0035,.004),.003),v=Wi(v,-We(g,p,y,A*.067,.03,.034,.011,.024,.026),.012);return v},d=.15,f=(g,p,y)=>{let _=d,v=.0022;for(;_>.02&&h(g*_,p*_,y*_)>0;)_-=v;let b=_,E=Math.min(d,_+v);for(let S=0;S<16;S++){let A=(b+E)/2;h(g*A,p*A,y*A)>0?E=A:b=A}return(b+E)/2},m=(g,p,y)=>{let _=Lp(g,p,y,0,.028,-.01,.0745,.084,.088,.096,2.25);_=Xe(_,We(g,p,y,0,-.036,-.026,.05,.04,.052),.016),_=Xe(_,We(g,p,y,0,.018,.062,.057,.0145+.002*a,.0335+.0015*a),.012),_=Xe(_,We(g,p,y,0,.042,.022,.06,.058,.066),.014);for(let v of[-1,1])_=Wi(_,-We(g,p,y,v*.067,.03,.034,.011,.024,.026),.012);return _};return{F:h,cast:f,castSkull:(g,p,y)=>{let _=.14;for(;_>.02&&m(g*_,p*_,y*_)>0;)_-=.002;let v=_,b=_+.002;for(let E=0;E<14;E++){let S=(v+b)/2;m(g*S,p*S,y*S)>0?b=S:v=S}return(v+b)/2}}}function kp(i,t,e){let n=i*.074,s=t*.112,r=e*(e<0?.105:.1),o=Math.hypot(n,s,r)||1;return[n/o,s/o,r/o]}var _u=new Map;function Op(i){let t=[i.sex,i.quirk==="nose",i.age>.75,Go(i)].join("|");return _u.has(t)||_u.set(t,Bp({f:i.sex==="f",nq:i.quirk==="nose"?1.4:1,old:i.age>.75,v:Go(i)})),_u.get(t)}var Go=i=>((i.seed??0)%3+3)%3,Dp=Bp({f:!1});function Hp(i,t,e,n){let[s,r,o]=kp(i,t,e),a=Dp.castSkull(s,r,o)*n,l=.035-.135*Math.min(1,Math.max(0,(o-.72)/.12)),c=Math.min(1,Math.max(0,(n-.955)/.03));return l>-.1&&c>0&&(a=Math.max(a,c*Dp.cast(s,r,o)*(n+l))),[s*a,r*a,o*a]}var Mu=new Map;function e_(i,t,e=[72,96]){let n=i.sex==="f",s=i.age>.75,r=Op(i),o=new fe(1,e[0],e[1]),a=[i.sex,i.quirk==="nose",s,Go(i),e].join("|");Mu.has(a)||Mu.set(a,new Float32Array(o.attributes.position.count));let l=Mu.get(a);o.rotateX(Math.PI/2);let c=o.attributes.position,u=new Float32Array(c.count*3),h=o.attributes.uv,{eyeX:d,eyeY:f}=bn,m=(x,g,p)=>{let y=Math.min(1,Math.max(0,(p-x)/(g-x)));return y*y*(3-2*y)};for(let x=0;x<c.count;x++){let g=c.getX(x),p=c.getY(x),y=c.getZ(x),_=Math.acos(Math.max(-1,Math.min(1,y))),v=Math.PI*(.5*(_/Math.PI)+.5*Math.pow(_/Math.PI,1.6)),b=Math.hypot(g,p);if(b>1e-9){let z=Math.sin(v)/b;g*=z,p*=z}y=Math.cos(v);let[E,S,A]=kp(g,p,y),M=l[x];M>0||(l[x]=M=r.cast(E,S,A));let w=E*M,R=S*M,D=A*M;c.setXYZ(x,w*t,R*t,D*t);let F=m(.02,.07,D),q=Math.abs(w),U=0;for(let z of[-1,1]){let O=(w-z*d)/.019,L=(R-f)/.012,G=Math.sqrt(O*O+L*L);U+=.55*Math.exp(-Math.pow((G-1.05)/.32,2))*F*(R>f?1:.6),U+=.25*Math.exp(-((w-z*.032)**2/25e-5+(R-.0125)**2/1e-5))*F,U+=.45*Math.exp(-((w-z*.026)**2/4e-5+(R+.0545)**2/3e-5))*F;let W=Math.exp(-(((w-z*(.0215+.0095*(-.03-R)/.029))/.0035)**2))*m(-.064,-.05,R)*m(-.024,-.034,R)*F;U+=W*(s?.6:.35)}U+=.8*Math.exp(-((w/.012)**2+((R+.0375)/.0035)**2))*F;for(let z of[-1,1])U+=1.2*Math.exp(-(((w-z*.0068)/.004)**2+((R+.0368)/.0025)**2))*F;U+=.7*Math.exp(-((w/.024)**2+((R+.0546)/.0014)**2))*F,U+=.3*Math.exp(-((w/.016)**2+((R+.0705)/.004)**2))*F,U+=.35*Math.exp(-((w/.03)**2+((R+.104)/.008)**2))*m(.02,.05,D);for(let z of[-1,1])U+=.3*Math.exp(-(((w-z*.012)/.006)**2+((R-0)/.012)**2))*F;let H=Math.exp(-((w/.021)**6+((R+.049)/.006)**4)),j=Math.exp(-((w/.02)**6+((R+.0605)/.0068)**4)),k=Math.min(1,(H+j)*1.1)*F,ut=1,mt=1,Mt=1;ut-=k*.1,mt-=k*.55,Mt-=k*.45;let Ft=(Math.exp(-(((w-.044)/.022)**2+((R+.016)/.02)**2))+Math.exp(-(((w+.044)/.022)**2+((R+.016)/.02)**2)))*F;ut+=Ft*.02,mt-=Ft*.11,Mt-=Ft*.1;let qt=Math.exp(-((w/.014)**2+((R+.024)/.012)**2))*F;mt-=qt*.09,Mt-=qt*.08;let V=(Math.exp(-(((w-.031)/.014)**2+((R+.011)/.005)**2))+Math.exp(-(((w+.031)/.014)**2+((R+.011)/.005)**2)))*F*(s?.2:.08);ut-=V*.8,mt-=V*1.1,Mt-=V*.7;let et=m(.05,.072,q)*m(-.04,0,D);mt-=et*.06,Mt-=et*.06;{let z=(Math.exp(-(((w-.034)/.02)**2+((R-.021)/.005)**2))+Math.exp(-(((w+.034)/.02)**2+((R-.021)/.005)**2)))*F;ut-=z*.08,mt-=z*.12,Mt-=z*.11}if(U=Math.min(1,U),ut*=1-U*.2,mt*=1-U*.3,Mt*=1-U*.3,i.hair&&i.hair!=="bald"){let z=ac(i.hair,g,p,y),O=p-z,L=Math.pow(Math.max(0,Math.min(1,(O+.14)/.14)),1.6);ut*=1-L*.16,mt*=1-L*.24,Mt*=1-L*.28}if(i.beard||i.stubble){let z=m(-.03,-.05,R)*m(-.03,0,D)*(1-k)*(1-m(-.034,-.02,R)*0),O=Math.exp(-((w/.026)**2+((R+.043)/.005)**2))*F*(1-k),L=Math.min(1,z+O);ut-=L*.2,mt-=L*.22,Mt-=L*.2}u[x*3]=ut,u[x*3+1]=mt,u[x*3+2]=Mt,h.setXY(x,Math.atan2(w,D)/(Math.PI*2)+.5,.5+R/.22)}return o.setAttribute("color",new $e(u,3)),o.computeVertexNormals(),Qy(o),o}var bu=new Map,Eu=new Map,wu=null;function Np(i,t,e=0){let n=t.uuid+e;if(!Eu.has(n)){wu=wu||[ru(5),ru(19)];let s=t.color.clone().multiplyScalar(e?.8:1);Eu.set(n,new Zt({color:s,map:wu[e],alphaTest:.3,alphaToCoverage:!0,side:ge,roughness:.65,polygonOffset:!0,polygonOffsetFactor:-2-e}))}return Eu.get(n)}function n_(i){if(!bu.has(i)){let t=i.clone();t.vertexColors=!0,t.color.multiply(new It(1,.88,.85)),i.onBeforeCompile&&(t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey),bu.set(i,t)}return bu.get(i)}var Su={};function Up(i=!1){if(Su[i])return Su[i];let t=i?14:34,e=i?3:10,n=[],s=[],r=[],o=[],a=m=>Math.exp(-m*m),l=(m,x,g)=>{let p=Math.min(1,Math.max(0,(g-m)/(x-m)));return p*p*(3-2*p)},c=m=>{let x=Math.sin(m),g=Math.cos(m),p=1-.38*Math.pow(Math.max(0,-x),2),y=g<0?1.06:1;return[.34*g*p*y,.5*x*(x>0?1:.96)]},u=(m,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),p=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),y=Math.max(l(1,1.5,g),l(-1.3,-1.7,g))*(1-l(-2.9,-2.4,g)*0),_=l(-.8,-1.25,g)*l(-2.4,-1.9,g),v=.075*a((m-.88)/.1)*p;return v+=.05*a((m-.56)/.1)*y,v-=.075*a(m/.42)*(1-_*l(.25,.55,m)),v+=.06*a((m-.78)/.12)*a((g+.15)/.3),v+=.045*l(.35,.65,m)*_,v+.02},h=(m,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),p=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),y=.45*a(m/.38)+.3*a((m-.72)/.06)*p+.15*a((m-.4)/.08)*l(.9,1.4,g);return[1-y*.42,1-y*.62,1-y*.58]},d=[];for(let m=0;m<=e;m++)d.push({r:Math.max(.015,m/e),side:1});d.push({r:1.035,side:0});for(let m=e;m>=0;m--)d.push({r:Math.max(.015,m/e),side:-1});for(let m of d)for(let x=0;x<t;x++){let g=x/t*Math.PI*2,[p,y]=c(g),_=u(Math.min(1,m.r),g),v=m.side>0?_:m.side<0?-.02-.012*(1-m.r*m.r):(u(1,g)-.02)*.5-.004;n.push(v,y*m.r-.02,p*m.r),o.push(.5+p*m.r*1.2+(m.side<0?.37:0),.5+y*m.r*1.2);let b=m.side>0?h(m.r,g):[.94,.86,.84],E=.1*a((m.r-.98)/.1);s.push(b[0],b[1]*(1-E),b[2]*(1-E))}for(let m=0;m<d.length-1;m++)for(let x=0;x<t;x++){let g=(x+1)%t,p=m*t;r.push(p+x,p+g,p+t+x,p+g,p+t+g,p+t+x)}let f=new ve;return f.setAttribute("position",new zt(n,3)),f.setAttribute("color",new zt(s,3)),f.setAttribute("uv",new zt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.shared=!0,Su[i]=f,f}var Fp=new Map;function i_(i){let t=Fp.get(i);return t||(t=new fn({color:i.color.clone().multiply(new It(1,.84,.84)),roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),t.emissive=t.color.clone().multiplyScalar(.22),Fp.set(i,t)),t}var zp=new Map;function s_(i){let t=zp.get(i);return t||(t=i.clone(),t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t.color=i.color.clone().multiply(new It(.9,.82,.8)),zp.set(i,t)),t}function Gp(i,t,e,n,s,r){let o=new At,a=t.sex==="f",l=Op(t),c=i.irisMat(t.eye),{eyeX:u,eyeY:h,eyeZ:d,eyeR:f}=bn,m=(x,g,p,y=0)=>{let _=Math.hypot(x,g,p),v=l.cast(x/_,g/_,p/_)+y;return new N(x/_*v*e,n+g/_*v*e,p/_*v*e)};for(let x of[-1,1]){let g=f*e,p=new At;p.position.set(x*u*e,n+h*e,d*e),p.scale.set(1.14,1,1),p.rotation.z=x*.07,o.add(p);let y=new Y(new fe(g,28,18),c);y.rotation.y=-Math.PI/2+x*.05,p.add(y);let _=new Y(new fe(g*.42,14,10),i_(s));_.scale.set(1.15,.85,1),_.position.set(-x*g*.86,-g*.06,g*.66),p.add(_);let v=s_(s),b=.5*Math.PI,E=-.29,S=.56*Math.PI,A=.28,M=new Y(new fe(g*1.07,32,12,0,Math.PI*2,0,b),v);M.rotation.x=E,p.add(M);let w=new Y(new fe(g*1.05,32,10,0,Math.PI*2,S,Math.PI-S),v);w.rotation.x=A,p.add(w);let R=(ht,P,K,rt,nt)=>{let tt=[];for(let ft=0;ft<=14;ft++){let gt=Math.PI*(rt+(nt-rt)*ft/14);tt.push(new N(-Math.cos(gt)*Math.sin(ht),Math.cos(ht),Math.sin(gt)*Math.sin(ht)).applyAxisAngle(new N(1,0,0),P).multiplyScalar(K))}return tt};p.add(new Y(new Xn(new Tn(R(b,E,g*1.06,.12,.88)),20,.0011*e,5),v)),p.add(new Y(new Xn(new Tn(R(S,A,g*1.04,.12,.88)),20,9e-4*e,5),v));let D=[],F=[],q=g*1.08,U=14;for(let ht=0;ht<=U;ht++){let P=Math.PI*(.16+.68*ht/U),K=Math.sin(Math.PI*ht/U),rt=x>0?ht/U:1-ht/U,nt=new N(-Math.cos(P)*Math.sin(b),Math.cos(b),Math.sin(P)*Math.sin(b)).applyAxisAngle(new N(1,0,0),E),tt=nt.clone().multiplyScalar(1+.06*(.5+.5*K)*(.7+.5*rt)).add(new N(0,(.08*K+.03)*(a?1.25:1),.04));for(let ft of[nt.multiplyScalar(q/g),tt.multiplyScalar(q/g)])D.push(ft.x*g,ft.y*g,ft.z*g);if(ht<U){let ft=ht*2;F.push(ft,ft+1,ft+2,ft+1,ft+3,ft+2)}}let H=new ve;H.setAttribute("position",new zt(D,3)),H.setIndex(F),H.computeVertexNormals(),p.add(new Y(H,i.lash));let j=R(b,E,g*1.075,.14,.86);p.add(new Y(new Xn(new Tn(j),16,6e-4*e,4),i.lash));let k=t.quirk==="brows"?1.8:1,ut=[];for(let ht=0;ht<=10;ht++){let P=ht/10,K=x*(.012+P*.041),rt=bn.browY+(a?.003:0)+Math.sin(Math.min(1,P*1.35)*Math.PI*.85)*(a?.0065:.0045)-P*P*.004;ut.push(m(K,rt,.08,7e-4))}let mt=new Tn(ut),Mt=.0043*e*k*(a?.78:1.05),Ft=[],qt=[],V=[],et=18;for(let ht=0;ht<=et;ht++){let P=ht/et,K=mt.getPoint(P),rt=Mt*(1.08-.62*P*P)*(P<.08?.7+P*3.7:1),nt=K.clone().sub(new N(0,n,0)).normalize();for(let tt of[-1,1]){let ft=K.clone();ft.y+=tt*rt,ft.addScaledVector(nt,tt>0?-2e-4*e:3e-4*e),Ft.push(ft.x,ft.y,ft.z),qt.push(P,tt>0?0:1)}if(ht<et){let tt=ht*2;V.push(tt,tt+1,tt+2,tt+1,tt+3,tt+2)}}let z=new ve;z.setAttribute("position",new zt(Ft,3)),z.setAttribute("uv",new zt(qt,2)),z.setIndex(V),z.computeVertexNormals(),o.add(new Y(z,Np(i,r,0)));{let ht=z.clone(),P=ht.attributes.position;for(let K=0;K<P.count;K+=2){let rt=(P.getY(K)+P.getY(K+1))/2;for(let nt of[K,K+1])P.setY(nt,rt+(P.getY(nt)-rt)*.78+3e-4*e),P.setZ(nt,P.getZ(nt)+8e-4*e)}P.needsUpdate=!0,o.add(new Y(ht,Np(i,r,1)))}let O=t.quirk==="ears"?1.45:1,L=n_(s),G=m(x*.08,bn.earY,bn.earZ,-.0025*O),W=new Y(Up(),L),Q=.061*e*O;W.position.copy(G),W.rotation.set(-.18,-x*(.22+(O-1)*.5),-x*.04),W.scale.set(x*Q,Q,Q*.86),W.userData.keep=!0,W.userData.lod=[W.geometry,Up(!0)],o.add(W)}return o}function ac(i,t,e,n){let s=i==="long"||i==="bob",r=h=>h*h*(3-2*h),o=(s||i==="fringe"?.5:.62)-.22*t*t+(i==="crop"?.06:0),a=s?[[0,o],[.75,o],[1.02,-.05],[1.3,-.6],[2.2,-.75],[3.2,-.95]]:[[0,o],[.8,Math.min(o,.45)],[1.05,.3],[1.3,-.02],[1.45,.3],[1.85,.3],[2.1,-.1],[2.45,-.62],[3.2,-.62]],l=Math.atan2(Math.abs(t),n),c=a[a.length-1][1];for(let h=0;h<a.length-1;h++)if(l<=a[h+1][0]){let d=(l-a[h][0])/(a[h+1][0]-a[h][0]);c=a[h][1]+(a[h+1][1]-a[h][1])*r(Math.max(0,d));break}let u=Math.atan2(t,n);return c+=.01*Math.sin(u*17+1.3)+.005*Math.sin(u*41+.4),n>.3&&(c-=.04*Math.exp(-t*t/.004)),i==="bald"&&(c=n>-.2?1.5:Math.max(-.62,-.1)),c}var r_=i=>i==="curly"?1.14:i==="short"||i==="crop"?1.05:1.08;function Vp(i,t,e,n,s,r){let o=i==="long"||i==="bob",a=Hp(t,e,n,s);if(o&&e<.1&&n<.35&&r>=0){let l=Math.min(1,(.1-e)*1.5);a[0]+=t*.06*l*.074,a[2]-=.06*l*.1}return a}function o_(i){let t=[],e=[],n=[];if(i==="bald")return null;let s=r_(i)+(i==="curly"?.035:0),r=12,o=i==="crop"?30:38,a=7,l=()=>(a=a*16807%2147483647)/2147483647;for(let u of[0,1,2])for(let h=0;h<(u===2?Math.round(o*1.7):o);h++){let d=u===2?Math.round(o*1.7):o,f=(h+u*.5+(l()-.5)*.4)/d*Math.PI*2,m=Math.sin(f),x=Math.cos(f),g=S=>[Math.sin(S)*m,Math.cos(S),Math.sin(S)*x],p=Math.PI*.95;for(let S=.05;S<Math.PI*.95;S+=.01){let[A,M,w]=g(S);if(M-ac(i,A,M,w)<0){p=S;break}}if(p<.2)continue;let y=u===2?Math.max(.05,p-.3):.04+l()*.25+u*.1,_=p+(u===2?.02+l()*.07:.05+l()*.04),v=u===2?.045+l()*.02:.075+l()*.03,b=l(),E=t.length/3;for(let S=0;S<=r;S++){let A=S/r,M=y+(_-y)*A,[w,R,D]=g(M),F=R-ac(i,w,R,D),U=(F<0?1.012:.985+(s-.985)*Math.min(1,F/.16))+(u===2?.004:(.012+u*.014)*(1-A*A))+.006,H=v/Math.max(.35,Math.sin(M));for(let j of[-1,1]){let k=f+j*H,ut=Math.sin(k),mt=Math.cos(k),Mt=Math.sin(M)*ut,Ft=Math.cos(M),qt=Math.sin(M)*mt;t.push(...Vp(i,Mt,Ft,qt,U,F)),e.push(b+(j+1)*.25,A)}if(S<r){let j=E+S*2;n.push(j,j+2,j+1,j+1,j+2,j+3)}}}let c=new ve;return c.setAttribute("position",new zt(t,3)),c.setAttribute("uv",new zt(e,2)),c.setIndex(n),c.computeVertexNormals(),c}function a_(i,t,e,n=[96,68]){let s=new fe(1,n[0],n[1]),r=s.attributes.position,o=e==="curly"?1.14:e==="short"||e==="crop"?1.05:1.08,a=e==="long"||e==="bob",l=(c,u,h)=>ac(e,c,u,h)+.1;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),d=r.getZ(c),f=h-l(u,h,d),m;f<0?m=Math.max(.93,.985+f*.6):m=.985+(o-.985)*Math.min(1,f/.16),e==="curly"&&f>0&&(m+=.04*Math.sin(u*23)*Math.sin(h*19)*Math.sin(d*21));let x=Vp(e,u,h,d,m,f);r.setXYZ(c,x[0]*t,x[1]*t,x[2]*t)}return s.computeVertexNormals(),s}function Wp(i,t,e,n=.35){let s=new At,r=pe([[0,.026,.012],[-.03,.036,.014],[-.07,.04,.012],[-.088,.037,.01]].map(u=>[u[0]*t,u[1]*t,u[2]*t]),{seg:16,pow:3.2});s.add(Tu(r,i));let o=[.072,.08,.076,.062];for(let u=0;u<4;u++){let h=(-.026+u*.0175)*t,d=o[u]*t,f=(.0085-u*6e-4)*t,m=new At;m.position.set(h,-.086*t,0),m.rotation.x=n*.6,m.rotation.z=(u-1.5)*-.04,s.add(m);let x=new Y(new Un(f,d*.5,4,8),i);x.position.y=-d*.28,m.add(x);let g=new At;g.position.y=-d*.52,g.rotation.x=n,m.add(g);let p=new Y(new Un(f*.92,d*.4,4,8),i);p.position.y=-d*.22,g.add(p)}let a=new At;a.position.set(-.034*t,-.025*t,.01*t),a.rotation.set(.5,0,-.55),s.add(a);let l=new Y(new Un(.011*t,.035*t,4,8),i);l.position.y=-.025*t,a.add(l);let c=new Y(new Un(.0095*t,.025*t,4,8),i);return c.position.set(0,-.058*t,.004*t),c.rotation.x=.3,a.add(c),s.scale.x=e,s}function Xp(i,t,e,n="shoe"){let s=new At,r=pe([[.035,.032,.04,-.01],[0,.04,.06,.02],[-.04,.045,.12,.045],[-.06,.045,.125,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.4});s.add(Tu(r,i));let o=pe([[-.055,.047,.128,.045],[-.075,.046,.126,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.6});return s.add(Tu(o,t)),s}function Jn(i,t=.06,e=9){let n=De(i),s=[n()*6,n()*6,n()*6,n()*6],r=(n()-.5)*2.2;return(o,a)=>{let l=Math.pow(a,1.2),c=o+r*a,u=Math.sin(c*e+s[0]);return t*l*(Math.sign(u)*Math.pow(Math.abs(u),.7)*.55+Math.sin(c*(e*.53)+s[1])*.35+Math.sin(o*17+s[2]+a*3)*.12+Math.sin(o*3+s[3])*.18)+t*.12*Math.sin(o*23+a*11+s[3])*(1-l)}}function Vo(i,t,e,{seg:n=28,rings:s=16,fold:r=null,tile:o=.2}={}){let a=[];for(let l=0;l<=s;l++){let c=l/s*Math.PI;a.push([Math.cos(c)*t,Math.max(1e-4,Math.sin(c)*i),Math.max(1e-4,Math.sin(c)*e)])}return pe(a,{seg:n,fold:r,tile:o})}var Rn=new Map;function lc(i,t=!1,e="bald"){t&&(e="bald");let n=[i.sex,i.quirk==="nose",i.age>.75,Go(i),!!(i.beard||i.stubble),t,e].join("|");return Rn.has(n)||Rn.set(n,e_({sex:i.sex,quirk:i.quirk==="nose"?"nose":"none",age:i.age,seed:i.seed,beard:i.beard,stubble:i.stubble,hair:e},1,t?[32,38]:void 0)),Rn.get(n).userData.shared=!0,Rn.get(n)}function qp(i){let t="c"+i;if(!Rn.has(t)){let e=o_(i);e&&(e.userData.shared=!0),Rn.set(t,e)}return Rn.get(t)}function Au(i,t=!1){let e="h"+i+t;return Rn.has(e)||Rn.set(e,a_({},1,i,t?[40,30]:void 0)),Rn.get(e).userData.shared=!0,Rn.get(e)}function Yp(i){let t="b"+[i.sex,i.quirk==="nose",i.age>.75,Go(i)].join("|");if(Rn.has(t))return Rn.get(t);let e=lc({sex:i.sex,quirk:i.quirk,age:i.age,seed:i.seed},!1,"bald"),n=e.attributes.position,s=e.attributes.normal,r=(h,d,f)=>{let m=Math.min(1,Math.max(0,(f-h)/(d-h)));return m*m*(3-2*m)},o=new Float32Array(n.count),a=new Float32Array(n.count*3);for(let h=0;h<n.count;h++){let d=n.getX(h),f=n.getY(h),m=n.getZ(h),x=Math.abs(d),g=-.012-.03*r(-.02,.07,m)+.006*r(.03,0,x),p=r(g+.004,g-.006,f)*r(-.04,-.022,m),y=Math.exp(-((d/.028)**4+((f+.0425)/.0045)**4))*r(.07,.085,m);p=Math.max(p,y);let _=Math.exp(-((d/.022)**6+((f+.055)/.0105)**4))*r(.07,.085,m);p*=1-_,o[h]=p;let v=-.0015+.0058*p;a[h*3]=d+s.getX(h)*v,a[h*3+1]=f+s.getY(h)*v,a[h*3+2]=m+s.getZ(h)*v}let l=[],c=e.index.array;for(let h=0;h<c.length;h+=3){let d=c[h],f=c[h+1],m=c[h+2];(o[d]>.02||o[f]>.02||o[m]>.02)&&l.push(d,f,m)}let u=new ve;return u.setAttribute("position",new $e(a,3)),u.setAttribute("uv",e.attributes.uv),u.setIndex(l),u.computeVertexNormals(),u.userData.shared=!0,Rn.set(t,u),u}function $p(i=1,t=1.1){let e=new fe(1,40,18,0,Math.PI*2,0,Math.PI*.5);e.rotateX(-.42);let n=e.attributes.position;for(let s=0;s<n.count;s++){let r=Hp(n.getX(s),n.getY(s),n.getZ(s),t);r[1]>.02&&(r[1]=.02+(r[1]-.02)*i),n.setXYZ(s,r[0],r[1],r[2])}return e.computeVertexNormals(),e}var l_=(i,t,e)=>new N(i,t,e),Ru=new Map,Cu=new Map,Pu=new Map;function c_(i,t){let e=t.map(n=>n.toFixed(2)).join();return Ru.has(e)||Ru.set(e,i.skin(t)),Ru.get(e)}function Ge(i,t){let e=t.join();return Cu.has(e)||Cu.set(e,i.fabric(t)),Cu.get(e)}var Iu=new Map,Lu=null;function h_(i,t){if(!Iu.has(t)){Lu=Lu||Sp();let e=new It(t);Iu.set(t,new fn({color:e,map:Lu,alphaTest:.42,alphaToCoverage:!0,side:ge,roughness:.62,sheen:.7,sheenRoughness:.32,sheenColor:e.clone().lerp(new It(16777215),.4)}))}return Iu.get(t)}function u_(i,t){return Pu.has(t)||Pu.set(t,i.hair(t)),Pu.get(t)}function ks(i,t,e,n,s=0,r=0,o=0,a=20,l=14){let c=new Y(new fe(1,a,l),n);return c.scale.set(i,t,e),c.position.set(s,r,o),c}var d_=[[.98,.84,.74],[.93,.76,.64],[.82,.62,.48],[.62,.43,.31],[.44,.29,.2],[.97,.8,.68]],f_=[2759956,4862242,7162412,11569232,1381653,9276813,14276044,8010268],p_=[4863268,3103354,4156218,5981746];function cs(i,t){let e=De(i*131+7),n=o=>o[e()*o.length|0],s=e()<.5?"f":"m",r={seed:i,sex:s,height:s==="f"?1.58+e()*.16:1.68+e()*.2,build:e(),skin:n(d_),hairCol:n(f_),eye:n(p_),hair:n(s==="f"?["bun","long","bob","ponytail"]:["short","short","bald","crop","curly"]),role:t,outfit:t,beard:s==="m"&&e()<.25,glasses:e()<.1,quirk:n(["none","none","none","glasses","ears","brows","moustache","cap","nose"]),age:e()};return r.age>.8&&(r.hairCol=n([9276813,14276044,12433581])),t==="scrubs"&&(r.scrub=n([[46,128,140],[60,96,160],[110,80,150],[40,120,90]]),e()<.4&&(r.hat=!0)),t==="visitor"&&(r.top=n([[200,60,50],[240,200,80],[60,90,140],[230,230,225],[90,140,90],[180,120,160]]),r.bottom=n([[40,50,70],[70,60,50],[30,30,32],[120,110,90]])),t==="guest"&&(s==="f"&&(r.dress=n([[180,60,90],[60,90,170],[220,180,90],[70,140,120],[150,100,180]])),r.suit=n([[40,44,56],[70,70,75],[30,30,32],[90,70,50]])),r}var wi=class{constructor(t,e){this.look=e;let n=e,s=n.height/1.75;this.s=s;let r=c_(t,n.skin);this.skinM=r;let o=new At;this.root=o;let a=.93*s,l=.45*s,c=.42*s,u=.93+Math.pow(n.build,1.6)*.34;{let L=G=>(Math.sin((n.seed+1)*12.9898+G*78.233)*43758.5453%1+1)%1;this.stance={w:L(1)<.5?-1:1,wAmp:.6+L(2)*.4,slouch:L(3)*.07,arm:.06+L(4)*.08,elb:.12+L(5)*.22,tilt:(L(6)-.5)*.12,cross:L(7)<.12,pocket:L(8),look:L(9)*6.28,shift:.09+L(10)*.08}}let h,d,f=!1,m=t.rubber,x=!1,g=null,p=!1,y=[30,30,32];switch(n.outfit){case"scrubs":h=d=Ge(t,n.scrub),m=t.white;break;case"doctor":h=Ge(t,[170,200,230]),d=Ge(t,[50,55,65]),x=!0,f=!0;break;case"porter":h=Ge(t,[32,52,92]),d=Ge(t,[32,36,44]);break;case"gown":h=t.gown,d=t.gown,p=!0,g=t.gown;break;case"groom":h=Ge(t,[28,30,38]),d=Ge(t,[28,30,38]),f=!0;break;case"bride":h=Ge(t,[250,250,246]),d=Ge(t,[250,250,246]),g=Ge(t,[250,250,246]),p=!0;break;case"guest":n.dress?(h=Ge(t,n.dress),g=h,d=h,p=!0):(h=Ge(t,n.suit),d=h,f=!0);break;default:h=Ge(t,n.top||[90,120,160]),d=Ge(t,n.bottom||[40,50,70]),f=n.seed%3===0}this.topM=h;let _={};this.J=_;let v=(L,G,W,Q,ht)=>{let P=new pr;return P.name=L,P.position.set(W,Q,ht),G.add(P),_[L]=P,P};v("hips",o,0,a,0),v("spine",_.hips,0,.1*s,0),v("chest",_.spine,0,.2*s,0),v("neck",_.chest,0,.2*s,0),v("head",_.neck,0,.08*s,0);for(let[L,G]of[["L",1],["R",-1]])v("sh"+L,_.chest,G*.185*s*Math.sqrt(u)*(.96+this.stance.slouch*.9),.15*s,0),v("el"+L,_["sh"+L],0,-.29*s,0),v("wr"+L,_["el"+L],0,-.26*s,0),v("hip"+L,_.hips,G*.095*s*u,-.03*s,0),v("kn"+L,_["hip"+L],0,-l,0),v("an"+L,_["kn"+L],0,-c,0);let b={},E=L=>(b[L]||(b[L]=new At),b[L]),S=L=>L.map(G=>G.map((W,Q)=>W*s)),A=n.sex==="f",M=u,w=A?[[.475,.064,.058],[.46,.08,.066,-.004],[.44,.112,.072,-.007],[.42,.142,.077,-.007],[.395,.168,.086],[.34,.163,.114,.012],[.27,.148,.112,.015],[.18,.138,.1,.01],[.08,.124*M,.09*M,.006],[0,.128*M,.092*M],[-.08,.145,.1],[-.14,.155,.104]]:[[.475,.076,.07],[.46,.098,.078,-.005],[.44,.132,.08,-.008],[.42,.166,.083,-.008],[.395,.196,.09,-.004],[.34,.19,.108],[.27,.172*Math.sqrt(M),.118*M,.01+(M-1)*.1],[.18,.16*M,.114*M,.012+(M-1)*.2],[.08,.148*M,.105*M,.008+(M-1)*.25],[0,.143*M,.1*M,.005+(M-1)*.2],[-.08,.15*M,.104*M,(M-1)*.1],[-.14,.152*Math.sqrt(M),.105*Math.sqrt(M)]],R=x?Ge(t,[168,200,230]):n.outfit==="groom"||n.outfit==="guest"&&!n.dress?Ge(t,[246,246,242]):h;E("spine").add(new Y(pe(S(w),{seg:32,pow:2.08,fold:Jn(n.seed+1,.026,9)}),R));let D=[[.08,.148*M,.103*M],[0,(A?.172:.16)*M,.108*M],[-.06,(A?.178:.165)*M,.108*M],[-.11,(A?.16:.15)*M,.1*M],[-.16,.1,.074]];if(E("hips").add(new Y(pe(S(D),{seg:24,pow:2.2}),p&&g?g:d)),x){let L=A?1.07:1;E("hips").add(new Y(pe(S([[.055,.158*L*M,.109*M],[.045,.164*L*M,.113*M],[0,.171*L*M,.117*M],[-.035,.17*L*M,.116*M],[-.05,.162*L*M,.11*M]]),{seg:28,pow:2.1}),t.leather))}{let L=A?.87:1;E("neck").add(new Y(pe(S([[-.1,.1*L,.074*L,-.012],[-.03,.082*L,.068*L,-.01],[.03,.068*L,.062*L,-.008],[.08,.059*L,.053*L,-.013],[.13,.054*L,.05*L,-.017]]),{seg:24,pow:2.1}),r))}this.buildHead(t,E("head"),n,r,s);let F=!f;for(let L of["L","R"]){let G=L==="L"?1:-1,W=A?1:1.14,Q=[[.03,.05*M,.052*M],[-.02,.056*M,.054*M],[-.08,.048*M,.05*M,.004],[-.18,.043*M,.043*M],[-.27,.038,.037],[-.3,.036,.035]].map(dt=>[dt[0],dt[1]*W,dt[2]*W,dt[3]||0]),ht=[[.02,.036,.035],[-.05,.041,.038,.003],[-.13,.035,.03],[-.22,.027,.02],[-.26,.026,.019]].map(dt=>[dt[0],dt[1]*W,dt[2]*W,dt[3]||0]);E("sh"+L).add(new Y(pe(S(Q),{seg:16}),f?h:r)),E("sh"+L).add(ks(.046*s*M,.056*s,.05*s*M,f||n.outfit!=="gown"&&!n.dress||n.outfit==="gown"?h:r,-G*.024*s,-.024*s,0,22,16)),F&&!(n.dress&&n.outfit!=="gown")&&E("sh"+L).add(new Y(pe(S([[.062,.032*M*W,.036*M*W],[.05,.05*M*W,.054*M*W],[.025,.06*M*W,.062*M*W],[-.06,.059*M*W,.058*M*W],[-.14,.054*M*W,.052*M*W]]),{seg:16,fold:Jn(n.seed+L.length,.05,6)}),h)),E("el"+L).add(ks(.037*s,.037*s,.036*s,f?h:r)),f?(E("el"+L).add(new Y(pe(S(ht.map(dt=>[dt[0],dt[1]+.008,dt[2]+.008,dt[3]||0]).slice(0,4)),{seg:16}),h)),E("el"+L).add(new Y(pe(S([[-.2,.025,.019],[-.26,.026,.019]]),{seg:14}),r)),(x||n.outfit==="groom"||n.suit)&&E("el"+L).add(new Y(pe(S([[-.19,.033,.028],[-.215,.033,.028]]),{seg:14}),x?Ge(t,[168,200,230]):Ge(t,[246,246,242])))):E("el"+L).add(new Y(pe(S(ht),{seg:16}),r));let P=Wp(r,s,G,.3);P.rotation.y=G*Math.PI/2,P.position.y=-.004*s,E("wr"+L).add(P);let K=[[.05,.085*M,.082*M],[-.04,.088*M,.084*M],[-.2,.074*M,.072*M,.004],[-l/s+.04,.058,.055],[-l/s,.054,.052]],rt=[[.02,.054,.052],[-.07,.056,.058,-.012],[-.2,.046,.044,-.004],[-c/s+.05,.034,.032],[-c/s,.032,.03]],nt=!p,tt=(dt,Nt)=>[dt[0],dt[1]+Nt,dt[2]+Nt,dt[3]||0];E("hip"+L).add(new Y(pe(S(nt?K.map(dt=>tt(dt,.012)):K),{seg:18,fold:nt?Jn(n.seed*3,.03,5):null}),nt?d:r)),E("kn"+L).add(ks(.058*s,.058*s,.056*s,nt?d:r));let ft=nt?[[.02,.07,.068],[-.1,.068,.066],[-c/s+.02,.062,.06],[-c/s-.03,.062,.062]]:rt;E("kn"+L).add(new Y(pe(S(ft),{seg:18,fold:nt?Jn(n.seed*5+1,.035,4):null}),nt?d:r)),E("an"+L).add(ks(.034*s,.034*s,.034*s,r));let gt=n.outfit==="scrubs"||n.outfit==="bride"?t.white:n.outfit==="gown"?Ge(t,[200,200,205]):t.leather;E("an"+L).add(Xp(gt,t.rubber,s))}if(n.outfit==="gown"){let L=[[.44,.1,.07,-.004],[.4,.205,.1],[.3,.2,.125,.01],[.12,.19*M,.13*M,(M-1)*.2],[-.05,.19*M,.135*M],[-.25,.215,.155],[-.42,.235,.17],[-.55,.245,.178]];E("spine").add(new Y(pe(S(L),{seg:48,pow:2.1,fold:Jn(n.seed,.085,8)}),h)),E("spine").add(new Y(new _n(.012*s,.002*s,4,10),t.white).translateY(.43*s).translateZ(-.075*s))}else if(g){let L=n.outfit==="bride"?1:.5,G=[[-.02,.14,.1],[-.12,.19,.14],[-.12-L*.5,.24+L*.08,.2+L*.06],[-.12-L,.28+L*.2,.24+L*.18]];E("spine").add(new Y(pe(S(G),{seg:48,fold:Jn(n.seed+9,.09,10)}),g))}if(n.outfit==="scrubs"){let L=[[.06,.17,.118],[-.08,.175,.122],[-.22,.185,.128],[-.27,.188,.13]];E("spine").add(new Y(pe(S(L),{seg:28,fold:Jn(n.seed+2,.03,7)}),h));let G=new Y(new pi(.04*s,3),r);G.position.set(0,.41*s,.083*s),G.rotation.set(-.35,0,-Math.PI/2),G.scale.set(1,.7,1),E("spine").add(G);let W=new Y(new we(.07*s,.07*s),Ge(t,n.scrub.map(Q=>Q*.85)));W.position.set(.075*s,.27*s,.123*s),E("spine").add(W)}if(x||n.outfit==="groom"||n.outfit==="guest"&&!n.dress){let L=x?t.white:h,G=x?.66:.3,W=[[.455,.1,.085],[.425,.165,.088],[.39,.21,.1],[.3,.2,.125,.008],[.15,.185*M,.125*M,(M-1)*.2],[0,.19*M,.128*M,(M-1)*.15],[-.15,.208*M,.14*M],[-G,.2+G*.06,.14+G*.04]],Q=x?.42:.3;if(E("spine").add(new Y(pe(S(W),{seg:32,arc:[Q,Math.PI*2-Q],fold:x?Jn(n.seed+4,.03,6):null}),L)),x){let ht=new Y(new _n(.075*s,.005*s,6,24,Math.PI*1.2),t.rubber);ht.position.set(0,.4*s,.06*s),ht.rotation.set(Math.PI/2-.5,0,Math.PI*.9),E("spine").add(ht);let P=new Y(new we(.06*s,.035*s),t.bluePlastic);P.position.set(-.11*s,.3*s,.13*s),P.rotation.y=-.3,E("spine").add(P)}else{let ht=new Y(pe(S([[.42,.012,.006],[.38,.016,.006],[.12,.024,.006],[.09,.002,.004]]),{seg:8,pow:1.4}),Ge(t,n.outfit==="groom"?[176,34,44]:[80,100,150]));ht.position.z=.112*s,E("spine").add(ht);for(let P of[-1,1]){let K=new Y(new we(.05*s,.2*s),L);K.position.set(P*.055*s,.32*s,.118*s),K.rotation.set(-.25,P*.3,P*.35),E("spine").add(K)}n.outfit==="groom"&&E("spine").add(ks(.016*s,.016*s,.008*s,t.flowerW,.11*s,.33*s,.12*s))}}if(n.outfit==="porter"||n.outfit==="visitor"||!n.outfit){let L=[[.06,.165*M,.115*M],[-.1,.17*M,.12*M],[-.2,.172,.122]];if(E("spine").add(new Y(pe(S(L),{seg:26,fold:Jn(n.seed+7,.02,6)}),h)),n.outfit==="porter"){let G=new Y(pe(S([[.47,.064,.06],[.43,.085,.07,-.005]]),{seg:20}),h);E("spine").add(G)}}let q=["spine","hips","neck","shL","shR","elL","elR","hipL","hipR","knL","knR"],U=(L,G,W)=>{let Q=Math.min(1,Math.max(0,(W-L)/(G-L)));return Q*Q*(3-2*Q)},H=Object.values(_),j=new Map(Object.keys(_).map((L,G)=>[L,G])),k=l/s,ut=.29,mt=.26,Mt=L=>U(0,.12,L),Ft=L=>U(.23,.37,L),qt=L=>U(.03,-.12,L),V=(L,G,W)=>{let Q=L.slice(-1),ht=[];if(L==="spine"||L==="hips"){let P=L==="spine"?W+.1:W,K=Mt(P),rt=Ft(P),nt=L==="hips"?qt(P)*U(0,.055,Math.abs(G))*.85:0;ht.push(["hips",(1-K)*(1-nt)],[G>0?"hipL":"hipR",(1-K)*nt],["spine",K*(1-rt)],["chest",K*rt])}else if(L==="neck"){let P=1-U(-.1,0,W),K=.5*U(.06,.14,W);ht.push(["chest",P],["head",K],["neck",1-P-K])}else if(L.startsWith("sh")){let P=.6*U(-.06,.06,W),K=U(-ut+.05,-ut-.05,W);ht.push(["chest",P*(1-K)],["el"+Q,K],["sh"+Q,(1-P)*(1-K)])}else if(L.startsWith("el")){let P=U(-.05,.05,W),K=.7*U(-mt+.05,-mt-.03,W);ht.push(["sh"+Q,P],["wr"+Q,K*(1-P)],["el"+Q,(1-P)*(1-K)])}else if(L.startsWith("hip")){let P=W-.03,K=1-qt(P),rt=U(-k+.05,-k-.05,W);ht.push(["hips",K*(1-rt)],["kn"+Q,rt],["hip"+Q,(1-K)*(1-rt)])}else if(L.startsWith("kn")){let P=1-U(.05,-.05,W);ht.push(["hip"+Q,P],["kn"+Q,1-P])}return ht.filter(P=>P[1]>.001).sort((P,K)=>K[1]-P[1]).slice(0,4)};o.updateMatrixWorld(!0);let et=new Map;for(let L of q){let G=b[L];if(!G)continue;G.updateMatrixWorld(!0);let W=[];G.traverse(Q=>{Q.isMesh&&!Q.userData.keep&&W.push(Q)});for(let Q of W){let ht=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry.clone();ht.attributes.uv||ht.setAttribute("uv",new zt(new Float32Array(ht.attributes.position.count*2),2));for(let tt of Object.keys(ht.attributes))["position","normal","uv"].includes(tt)||ht.deleteAttribute(tt);ht.applyMatrix4(Q.matrixWorld);let P=ht.attributes.position,K=P.count,rt=new Uint16Array(K*4),nt=new Float32Array(K*4);for(let tt=0;tt<K;tt++){let ft=V(L,P.getX(tt)/s,P.getY(tt)/s),gt=0;for(let dt of ft)gt+=dt[1];ft.forEach((dt,Nt)=>{rt[tt*4+Nt]=j.get(dt[0]),nt[tt*4+Nt]=dt[1]/gt})}ht.setAttribute("skinIndex",new ws(rt,4)),ht.setAttribute("skinWeight",new zt(nt,4)),ht.applyMatrix4(_[L].matrixWorld),et.has(Q.material)||et.set(Q.material,[]),et.get(Q.material).push(ht),Q.removeFromParent()}}let z=new fo(H);this.skinMeshes=[];for(let[L,G]of et){let W=ai(G,!1);W.computeBoundingSphere();let Q=new ho(W,L);Q.castShadow=!0,Q.receiveShadow=!1,o.add(Q),Q.bind(z,new Kt),Q.boundingSphere=W.boundingSphere.clone(),Q.boundingSphere.radius*=1.6,this.skinMeshes.push(Q)}for(let L in b){if(!b[L].children.length)continue;let G=Ne(b[L]);G.traverse(W=>{W.isMesh&&(W.castShadow=!0,W.receiveShadow=!1)}),_[L].add(G)}let O=new Y(new we(1,1),t.blob);O.rotation.x=-Math.PI/2,O.position.y=.01,O.scale.setScalar(.8*s),o.add(O),this.blob=O,this.rest={};for(let L in _)this.rest[L]=_[L].position.clone();this.phase=Math.random()*10,this.state="idle",this.t=0,this.speed=0,this.yaw=0,this.headYaw=0,this.mouth=0,this.say=null,this.sayT=0,this.legLen=a,this.rag=null}buildHead(t,e,n,s,r){let o=.11*r,a=u_(t,n.hairCol),l=n.sex==="f";n.sex==="m"&&!n.beard&&n.age>.3&&n.seed%3===0&&(n.stubble=!0);let c=n.hair==="bun"||n.hair==="ponytail"||n.hair==="beehive"?"short":n.hair,u=new Y(lc(n,!1,n.hat?"bald":c),t.skinHead(s));u.scale.setScalar(r),u.position.y=o,u.userData.keep=!0,u.userData.lod=[u.geometry,lc(n,!0)],u.castShadow=!0,e.add(u),this.headMesh=u,e.add(Gp(t,n,r,o,s,a));let h=ks(.02*r,.001*r,.011*r,new Zt({color:4857374,roughness:.7}),0,o+bn.mouthY*r,(bn.mouthZ-.011)*r);if(h.userData.keep=!0,e.add(h),this.mouthMesh=h,!(n.hat&&n.hair==="bald")){let d=new Y(Au(c),a);d.scale.setScalar(r*(n.hat||n.quirk==="cap"?.95:1)),d.position.y=o,d.userData.keep=!0,d.userData.lod=[d.geometry,Au(c,!0)],d.castShadow=!0,e.add(d);let f=qp(c);if(f&&!n.hat&&n.quirk!=="cap"){let m=new Y(f,h_(t,n.hairCol));m.scale.setScalar(r),m.position.y=o,m.userData.keep=!0,m.userData.lod=[f,null],e.add(m)}}if(n.hair==="bun"&&!n.hat&&n.quirk!=="cap"&&e.add(ks(.042*r,.038*r,.042*r,a,0,o+.075*r,-.085*r)),n.hair==="ponytail"){let d=new Y(pe([[0,.022,.022],[-.06,.028,.024],[-.16,.018,.016],[-.2,.004,.004]].map(m=>m.map(x=>x*r)),{seg:12}),a),f=n.hat||n.quirk==="cap";d.position.set(0,o+(f?-.03:.03)*r,(f?-.1:-.11)*r),d.rotation.x=.25,e.add(d)}if(n.hair==="beehive"){let d=new Y(new zi([[0,.95],[.07,.9],[.11,.7],[.13,.42],[.125,.25],[.105,.12],[.082,.05],[.055,0]].map(f=>new ct(f[0]*r,f[1]*r)),32),a);d.position.set(0,o+.03*r,-.02*r),e.add(d)}if(n.quirk==="moustache"&&n.sex==="m"){let d=[];for(let f=0;f<=10;f++){let m=f/10*2-1,x=Math.abs(m);d.push(new N(m*.03*r,o+(-.0435-x*x*.011)*r,(.1005-x*x*.018)*r))}e.add(new Y(new Xn(new Tn(d),16,.0042*r,6),a))}if(n.beard){let d=new Y(Yp(n),a);d.scale.setScalar(r),d.userData.keep=!0,d.position.y=o,e.add(d)}if(n.glasses||n.quirk==="glasses"){let d=n.quirk==="glasses"?1.3:1,f=new Zt({color:2761248,roughness:.35,metalness:.2});for(let x of[-1,1]){let g=new Y(new _n(.0205*r*d,.0014*r,8,40),f);g.scale.set(1.18,.86,1),g.position.set(x*(bn.eyeX+.002)*r*Math.sqrt(d),o+(bn.eyeY+.001)*r,(.1035+.004*(d-1))*r),g.rotation.y=x*.12,e.add(g);let p=new Y(new pi(.0205*r*d,24),t.lens);p.scale.set(1.15,.85,1),p.position.copy(g.position),p.rotation.y=g.rotation.y,e.add(p);let y=(bn.eyeX+.002)*Math.sqrt(d)+.0205*d*1.18*.97,_=.1035+.004*(d-1)-.004,v=new N(x*y*r,o+(bn.eyeY+.003)*r,_*r),b=new N(x*Math.max(.079,y+.004)*r,o+(bn.eyeY+.006)*r,-.012*r),E=new Y(new Me(.0022*r,.003*r,1),f);E.scale.z=v.distanceTo(b),E.position.copy(v).add(b).multiplyScalar(.5),E.quaternion.setFromUnitVectors(new N(0,0,1),b.clone().sub(v).normalize()),e.add(E);let S=new Y(new Me(.006*r,.003*r,.003*r),f);S.position.set(x*(y-.002)*r,v.y,(_+.002)*r),S.rotation.y=x*.12,e.add(S)}let m=new Y(new _n(.008*r,.0016*r,4,10,Math.PI),f);m.position.set(0,o+(bn.eyeY+.004)*r,.1005*r),e.add(m)}if(n.hat||n.quirk==="cap"){let d=n.quirk==="cap"?1.6:1,f=Ge(t,n.scrub||[60,120,160]),m=new Y($p(d,c==="curly"?1.2:1.12),f);m.scale.setScalar(r),m.position.set(0,o,0),e.add(m)}}pose(t){let e=this.J,n=this.s;if(this.t+=t,this.rag)return this.ragStep(t);if(this.getup)return this.getupStep(t);let s=this.state,r=h=>h.rotation.set(0,0,0),o=s==="walk"||s==="dodge"?ae(this.speed/1.4,0,2):0;this.phase+=t*(s==="dodge"?11:6.2)*Math.min(1.4,Math.max(o,1e-4));let a=this.phase,l=Math.sin(a),c=Math.cos(a);for(let h in e)h!=="hips"&&r(e[h]);if(e.hips.position.copy(this.rest.hips),e.hips.rotation.set(0,0,0),s==="sit")e.hips.position.y=.48,e.hipL.rotation.x=e.hipR.rotation.x=-1.5,e.knL.rotation.x=e.knR.rotation.x=1.45,e.anL.rotation.x=e.anR.rotation.x=.05,e.shL.rotation.x=e.shR.rotation.x=-.45,e.elL.rotation.x=e.elR.rotation.x=-.9,e.shL.rotation.z=.12,e.shR.rotation.z=-.12,e.spine.rotation.x=.05;else if(s==="grab")e.spine.rotation.x=.32,e.chest.rotation.x=.1,e.neck.rotation.x=-.25,e.shL.rotation.x=e.shR.rotation.x=-1.15+Math.sin(this.t*9)*.08,e.elL.rotation.x=e.elR.rotation.x=-.35,e.shL.rotation.z=-.15,e.shR.rotation.z=.15,e.hipL.rotation.x=-.5+Math.sin(this.t*14)*.35,e.hipR.rotation.x=-.1-Math.sin(this.t*14)*.35,e.knL.rotation.x=.6,e.knR.rotation.x=.4,e.hips.position.y-=.06*n,this.mouth=.6;else if(s==="recline"){let h=Math.PI/2-(this.reclineA??.62)-.05,d=Math.sin(this.t*1.3+this.phase)*.01;e.hipL.rotation.x=e.hipR.rotation.x=-Math.PI/2+h+.06,e.hipL.rotation.z=.04,e.hipR.rotation.z=-.04,e.knL.rotation.x=e.knR.rotation.x=.1,e.anL.rotation.x=e.anR.rotation.x=-.35,e.hips.rotation.x=-h,e.spine.rotation.x=.04+d,e.chest.rotation.x=.02-d,e.neck.rotation.x=.42,e.head&&(e.head.rotation.x=.22),e.shL.rotation.x=e.shR.rotation.x=.05,e.shL.rotation.z=.2,e.shR.rotation.z=-.2,e.elL.rotation.x=e.elR.rotation.x=-.3,e.wrL.rotation.x=e.wrR.rotation.x=.1}else if(s==="lie")e.hips.position.y=0,e.shL.rotation.z=.15,e.shR.rotation.z=-.15;else if(o>.01){let h=.5*Math.min(1,o)*(s==="dodge"?1.4:1);e.hipL.rotation.x=l*h,e.hipR.rotation.x=-l*h,e.knL.rotation.x=Math.max(0,-Math.sin(a+.9))*h*1.9+.05,e.knR.rotation.x=Math.max(0,Math.sin(a+.9))*h*1.9+.05,e.anL.rotation.x=-l*h*.3,e.anR.rotation.x=l*h*.3,e.shL.rotation.x=-l*h*.8,e.shR.rotation.x=l*h*.8,e.elL.rotation.x=-.25-Math.max(0,l)*h*.6,e.elR.rotation.x=-.25-Math.max(0,-l)*h*.6,e.shL.rotation.z=.07,e.shR.rotation.z=-.07,e.hips.position.y+=Math.abs(c)*.03*n-.015*n,e.hips.rotation.y=l*.08*h,e.chest.rotation.y=-l*.14*h,e.spine.rotation.x=.05+(s==="dodge"?.25:0)}else{let h=this.stance,d=this.t,f=Math.sin(d*1.5+this.phase),m=Math.tanh(Math.sin(d*h.shift+this.phase)*2.5)*h.w*h.wAmp;e.hips.position.x+=m*.022*n,e.hips.rotation.z=-m*.045,e.hips.position.y-=Math.abs(m)*.006*n;let x=p=>Math.max(0,p*m);e.hipL.rotation.z=-e.hips.rotation.z-m*.025,e.hipR.rotation.z=-e.hips.rotation.z-m*.025,e.hipL.rotation.x=-x(-1)*.12,e.hipR.rotation.x=-x(1)*.12,e.knL.rotation.x=x(-1)*.22,e.knR.rotation.x=x(1)*.22,e.anL.rotation.x=-x(-1)*.08,e.anR.rotation.x=-x(1)*.08,e.spine.rotation.z=m*.035,e.chest.rotation.z=m*.025,e.spine.rotation.x=h.slouch+f*.008,e.chest.rotation.x=h.slouch*.6+f*.012,e.neck.rotation.x=-h.slouch*1.2,e.neck.rotation.z=h.tilt*.5;let g=f*.012;e.shL.rotation.z=h.arm+g+m*.02,e.shR.rotation.z=-h.arm-g+m*.02,e.shL.rotation.x=.04,e.shR.rotation.x=.04,e.shL.rotation.y=-.12,e.shR.rotation.y=.12,e.elL.rotation.x=-h.elb,e.elR.rotation.x=-h.elb*.8,e.wrL.rotation.z=-.08,e.wrR.rotation.z=.08,e.wrL.rotation.x=-.1,e.wrR.rotation.x=-.1,h.cross&&s==="idle"&&(e.shL.rotation.x=-.32,e.shR.rotation.x=-.26,e.elL.rotation.x=-1.95,e.elR.rotation.x=-1.75,e.shL.rotation.y=-1.05,e.shR.rotation.y=1,e.shL.rotation.z=.2,e.shR.rotation.z=-.2,e.wrL.rotation.z=e.wrR.rotation.z=0),this.idleLook=Math.sin(d*.21+h.look)*.35+Math.sin(d*.53+h.look*2)*.12,s==="talk"&&(e.elR.rotation.x=-1.2+Math.sin(this.t*3)*.3,e.shR.rotation.x=-.4,this.mouth=Math.abs(Math.sin(this.t*9))*.6)}s==="cheer"&&(e.shL.rotation.z=2.6+Math.sin(this.t*8)*.2,e.shR.rotation.z=-2.6-Math.sin(this.t*8+1)*.2,e.elL.rotation.x=e.elR.rotation.x=-.3,e.hips.position.y+=Math.abs(Math.sin(this.t*7))*.08,this.mouth=.8),s==="gasp"&&(e.shL.rotation.x=e.shR.rotation.x=-1.9,e.elL.rotation.x=e.elR.rotation.x=-1.6,e.shL.rotation.z=-.3,e.shR.rotation.z=.3,this.mouth=1,e.spine.rotation.x=-.15),s==="flail"&&(e.shL.rotation.z=2.2+Math.sin(this.t*15)*.6,e.shR.rotation.z=-2.2+Math.sin(this.t*13)*.6,this.mouth=1);let u=this.headYaw+((s==="idle"||s==="talk")&&Math.abs(this.headYaw)<.05&&this.idleLook||0);this.idleLook=0,e.neck.rotation.y=u*.4,e.head.rotation.y=u*.6,e.head.rotation.x=s==="sit"?.05:e.head.rotation.x,e.head.rotation.z=s==="sit"?0:this.stance?this.stance.tilt:0,this.mouth=An(this.mouth,0,4,t),this.mouthMesh&&(this.mouthMesh.scale.y=.001*this.s+this.mouth*.012*this.s)}startRagdoll(t,e,n,s=0){let r=this.J;this.root.updateMatrixWorld(!0);let a=["hips","chest","head","shL","elL","wrL","shR","elR","wrR","hipL","knL","anL","hipR","knR","anR"].map(d=>{let f=r[d].getWorldPosition(new N);return d==="head"&&(f.y+=.1*this.s),d.startsWith("wr")&&(f.y-=.05*this.s),d.startsWith("an")&&(f.y-=.05*this.s),f}),l=a.map((d,f)=>{let m=d.clone(),x=(d.y-.2)*s;return m.x-=(t+x*0)/60,m.y-=(e+x*.5)/60,m.z-=n/60,m}),u=[[0,1],[1,2],[1,3],[1,6],[3,6],[3,4],[4,5],[6,7],[7,8],[0,9],[0,12],[9,12],[9,10],[10,11],[12,13],[13,14],[3,9],[6,12],[3,12],[6,9],[2,3],[2,6]].map(([d,f])=>[d,f,a[d].distanceTo(a[f])]),h={};for(let d of["hips","chest","head","shL","elL","shR","elR","hipL","knL","hipR","knR"])h[d]=r[d].getWorldQuaternion(new nn);if(this.rag={pts:a,prev:l,cons:u,quats:h,t:0,still:0},this.skinMeshes)for(let d of this.skinMeshes)d.frustumCulled=!1;this.state="rag",this.mouth=1}ragStep(t){let e=this.rag;e.t+=t;let n=-9.8*t*t,s=this.world,r=2,o=t/r;for(let a=0;a<r;a++){let l=0;for(let c=0;c<e.pts.length;c++){let u=e.pts[c],h=e.prev[c],d=(u.x-h.x)*.995,f=(u.y-h.y)*.995,m=(u.z-h.z)*.995;h.copy(u),u.x+=d,u.y+=f+n/(r*r),u.z+=m,l+=Math.abs(d)+Math.abs(f)+Math.abs(m);let x=c===2?.11:.06;if(u.y<x&&(u.y=x,h.x=u.x-d*.6,h.z=u.z-m*.6,h.y=u.y+f*.2),s){let g=Math.floor(u.x/1.2),p=Math.floor(u.z/1.2);if(on(s(g,p))){let y=u.x/1.2-g,_=u.z/1.2-p,v=[[y,-1,0],[1-y,1,0],[_,0,-1],[1-_,0,1]].filter(b=>!on(s(g+b[1],p+b[2]))).sort((b,E)=>b[0]-E[0]);if(v.length){let b=v[0];b[1]?(u.x=(g+(b[1]>0?1:0))*1.2+b[1]*.01,h.x=u.x+(u.x-h.x)*.3):(u.z=(p+(b[2]>0?1:0))*1.2+b[2]*.01,h.z=u.z+(u.z-h.z)*.3)}}}}e.move=l;for(let c=0;c<4;c++)for(let[u,h,d]of e.cons){let f=e.pts[u],m=e.pts[h],x=m.x-f.x,g=m.y-f.y,p=m.z-f.z,y=Math.hypot(x,g,p)||1e-6,_=(y-d)/y*.5;f.x+=x*_,f.y+=g*_,f.z+=p*_,m.x-=x*_,m.y-=g*_,m.z-=p*_}}this.applyRag(),e.still=e.move<.02?e.still+t:0,(e.still>.6&&e.t>1.8||e.t>6)&&this.beginGetup()}applyRag(){let t=this.rag,e=t.pts,n=this.J,s=t.quats,r=(y,_)=>{let v=y.clone().normalize(),b=_.clone().normalize(),E=new N().crossVectors(v,b).normalize(),S=new N().crossVectors(E,v);return new nn().setFromRotationMatrix(new Kt().makeBasis(v,S,E))},o=r(e[9].clone().sub(e[12]),e[1].clone().sub(e[0])),a=r(e[3].clone().sub(e[6]),e[2].clone().sub(e[1])),l=(y,_,v)=>{let b=s[y],E=new N(0,-1,0).applyQuaternion(b),S=e[v].clone().sub(e[_]).normalize(),A=new nn().setFromUnitVectors(E,S).multiply(b);return s[y]=A,A},c=l("shL",3,4),u=l("elL",4,5),h=l("shR",6,7),d=l("elR",7,8),f=l("hipL",9,10),m=l("knL",10,11),x=l("hipR",12,13),g=l("knR",13,14),p=y=>y.clone().invert();this.root.position.set(0,0,0),this.root.quaternion.identity(),n.hips.position.copy(e[0]),n.hips.quaternion.copy(o),n.spine.quaternion.identity(),n.chest.quaternion.copy(p(o).multiply(a)),n.neck.quaternion.identity(),n.head.quaternion.identity(),n.shL.quaternion.copy(p(a).multiply(c)),n.elL.quaternion.copy(p(c).multiply(u)),n.shR.quaternion.copy(p(a).multiply(h)),n.elR.quaternion.copy(p(h).multiply(d)),n.hipL.quaternion.copy(p(o).multiply(f)),n.knL.quaternion.copy(p(f).multiply(m)),n.hipR.quaternion.copy(p(o).multiply(x)),n.knR.quaternion.copy(p(x).multiply(g)),this.blob.position.set(0,.01-e[0].y+.01,0),this.blob.visible=!1}beginGetup(){let t=this.J,e={};for(let r in t)e[r]=t[r].quaternion.clone();let n=t.hips.position.clone(),s=this.rag.pts[2].clone().sub(this.rag.pts[0]);this.x=n.x,this.z=n.z,this.yaw=Math.atan2(s.x,s.z),this.getup={t:0,from:e,hp:n},this.rag=null,this.state="getup"}getupStep(t){let e=this.getup;e.t+=t;let n=Math.min(1,e.t/1.1),s=n*n*(3-2*n),r=this.J,o=new nn;for(let a in r)a!=="hips"&&r[a].quaternion.copy(e.from[a]).slerp(o,s);if(r.hips.quaternion.copy(e.from.hips).slerp(new nn().setFromAxisAngle(l_(0,1,0),this.yaw),s),this.root.position.set(0,0,0),r.hips.position.set(e.hp.x,e.hp.y+(this.legLen-e.hp.y)*s,e.hp.z),n>=1&&(this.getup=null,this.state="idle",this.root.position.set(this.x,0,this.z),this.root.rotation.set(0,this.yaw,0),r.hips.position.copy(this.rest.hips),r.hips.quaternion.identity(),this.blob.visible=!0,this.blob.position.set(0,.01,0),this.recovered=!0,this.skinMeshes))for(let a of this.skinMeshes)a.frustumCulled=!0}};var te={L:2.2,W:1,deck:.62,headZ:-.62,eye:[0,.62+.72,-.55]};function Du(i,t={}){let e=new At,n=new At;n.add(Pt(.86,.12,1.9,i.greyPlastic,0,.24,0)),n.add(Pt(.7,.18,.3,i.darkSteel,0,.36,0)),n.add(Pt(.9,.05,2.04,i.steel,0,te.deck-.03,0));let s=1.32,r=Ei(.88,s,.14,.05,i.mattress);r.rotation.x=-Math.PI/2,r.position.set(0,te.deck+.07,1.02-s/2),n.add(r);let o=Ei(.9,s+.02,.02,.04,i.sheet);o.rotation.x=-Math.PI/2,o.position.set(0,te.deck+.145,1.02-s/2),n.add(o);let a=new At;a.position.set(0,te.deck+.07,1.02-s),a.rotation.x=t.ward?.35:.62;let l=Ei(.88,.7,.14,.05,i.mattress);l.rotation.x=-Math.PI/2,l.position.set(0,0,-.35),a.add(l);let c=Ei(.9,.72,.02,.04,i.sheet);c.rotation.x=-Math.PI/2,c.position.set(0,.075,-.35),a.add(c);let u=new Y(new fe(1,20,12),i.pillow);u.scale.set(.34,.07,.2),u.position.set(0,.14,-.55),a.add(u),n.add(a);let h=Ei(.92,.5,.05,.08,i.offWhite);h.position.set(0,te.deck+.32,-1.07),n.add(h);let d=Ei(.92,.42,.05,.08,i.offWhite);d.position.set(0,te.deck+.26,1.06),n.add(d),n.add(Pt(.8,.06,.06,i.woodLight,0,te.deck+.5,1.06)),n.add(Pt(.7,.035,.035,i.chrome,0,te.deck+.62,-1.12));for(let y of[-.35,.35])n.add(Se(.017,.017,.12,i.chrome,y,te.deck+.56,-1.12,8));for(let y of[-1,1])for(let[_,v]of[[-.95,-.15],[.05,.85]]){let b=(_+v)/2,E=v-_,S=te.deck+.18,A=te.deck+.42;n.add(Se(.016,.016,E,i.chrome,y*.47,A,b,10).rotateX(Math.PI/2)),n.add(Se(.012,.012,E,i.chrome,y*.47,S,b,8).rotateX(Math.PI/2));for(let M of[_+.05,b,v-.05])n.add(Se(.012,.012,A-S,i.chrome,y*.47,(S+A)/2,M,6));n.add(Pt(.012,.16,E-.12,i.greyPlastic,y*.47,(S+A)/2,b))}let f=Pt(.24,.32,.01,i.white,.18,te.deck+.2,1.1);n.add(f),n.add(Pt(.06,.025,.02,i.steel,.18,te.deck+.35,1.105)),t.ward||(n.add(Se(.012,.012,1.4,i.chrome,-.45,te.deck+.6,-1.05,8)),n.add(Pt(.25,.012,.012,i.chrome,-.45,te.deck+1.3,-1.05)));let m=Ne(n);e.add(m);let x=null;if(!t.ward){x=new At,x.position.set(-.36,te.deck+1.3,-1.05);let y=new Y(new fe(.07,12,10),new Zt({color:15267071,transparent:!0,opacity:.55,roughness:.08}));y.scale.set(1,1.6,.45),y.position.y=-.13,x.add(y);let _=Se(.003,.003,.8,i.white,0,-.6,0,4);x.add(_),e.add(x)}let g=[];for(let[y,_]of[[-.36,-.82],[.36,-.82],[-.36,.82],[.36,.82]]){let v=new At;v.position.set(y,.18,_);let b=Pt(.04,.12,.08,i.darkSteel,0,-.03,-.03);v.add(b);let E=new At;E.position.set(0,-.1,-.05);let S=Se(.075,.075,.045,i.rubber,0,0,0,16);S.rotation.z=Math.PI/2,E.add(S);let A=Se(.03,.03,.05,i.steel,0,0,0,8);A.rotation.z=Math.PI/2,E.add(A),v.add(E),e.add(v),g.push({piv:v,wh:E,yaw:0})}let p=new Y(new we(1.3,2.6),i.blob);if(p.rotation.x=-Math.PI/2,p.position.y=.012,e.add(p),e.userData={casters:g,iv:x,back:a},t.ward){let y=Jp(i,{lift:.07});y.position.z=.03,e.add(y)}return e}function Jp(i,t){let o=new we(1.14,1.55,34,44);o.rotateX(-Math.PI/2);let a=o.attributes.position,l=te.deck+.15+(t.lift||0);for(let h=0;h<a.count;h++){let d=a.getX(h),f=a.getZ(h)+.2,m=.02;for(let p of t.oneLeg?[-.12]:[-.12,.12]){let y=Math.abs(d-p),_=.09+(.97-f)*.04;m=Math.max(m,Math.sqrt(Math.max(0,_*_-y*y))*.9)}let x=.78;if(f>x-.12)for(let p of t.oneLeg?[-.12]:[-.12,.12]){let y=Math.hypot((d-p)*1.4,(f-x)*1);m=Math.max(m,.2*Math.exp(-y*y/.012))}m+=Math.sin(d*23+f*7)*.004+Math.sin(f*31)*.003;let g=Math.abs(d)-.42;g>0&&(m-=g*g*6+g*.4),f>.95&&(m-=(f-.95)*2.5),a.setY(h,l+m),a.setZ(h,f)}o.computeVertexNormals();let c=o.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*1.14/.4,c.getY(h)*1.55/.4);let u=new Y(o,i.blanket);return u.castShadow=!0,u.receiveShadow=!0,u}function Zp(i,t,e,n){let s=new At,r=pe([[0,.04,.037],[-.06,.043,.039],[-.15,.036,.031],[-.24,.028,.021],[-.28,.027,.02]],{seg:20});r.rotateX(-Math.PI/2);let o=new Y(r,n&&n.long?n:t);if(s.add(o),n){let x=pe(n.long?[[.02,.052,.05],[-.24,.036,.032],[-.25,.036,.032]]:[[.02,.07,.066],[-.06,.066,.062],[-.09,.066,.062]],{seg:20});x.rotateX(-Math.PI/2),s.add(new Y(x,n))}if(n&&n.long){let x=pe([[-.22,.033,.03],[-.255,.032,.029]],{seg:18});x.rotateX(-Math.PI/2),s.add(new Y(x,n.cuff))}let a=new At;a.position.z=.27,s.add(a);let l=pe([[0,.026,.014],[-.035,.038,.016],[-.075,.042,.013],[-.092,.039,.011]],{seg:18,pow:3});l.rotateX(-Math.PI/2);let c=new Y(l,t);a.add(c);let u=[],h=[-.027,-.009,.009,.027],d=[.036,.042,.04,.032];for(let x=0;x<4;x++){let g=new At;g.position.set(h[x]*e*1.1,0,.088),a.add(g);let p=new Y(new Un(.0085,d[x]*.55,4,8),t);p.rotation.x=Math.PI/2,p.position.z=d[x]*.3,g.add(p);let y=new At;y.position.z=d[x]*.6,g.add(y);let _=new Y(new Un(.0078,d[x]*.45,4,8),t);_.rotation.x=Math.PI/2,_.position.z=d[x]*.25,y.add(_);let v=new Y(new fe(.006,8,6),i.lip);v.material=new Zt({color:15319732,roughness:.2}),v.scale.set(1,.4,1.2),v.position.set(0,.007,d[x]*.45),y.add(v),u.push({f:g,j2:y})}let f=new At;f.position.set(-.04*e,-.005,.03),f.rotation.y=-.7*e,a.add(f);let m=new Y(new Un(.01,.04,4,8),t);return m.rotation.x=Math.PI/2,m.position.z=.025,f.add(m),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),{g:s,wrist:a,fingers:u,th:f}}var m_=(()=>{let i;return()=>{if(i)return i;if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d");e.fillStyle="#f4f0e6",e.fillRect(0,0,512,256);let n=De(9),s=["#1d4fa0","#c2271f","#222","#1d8a4a","#8a2fb0"],r=["Get well Sven!","Ski you soon","Pylon 1 : Sven 0","xox Mum","Lars was here","OUCH"];for(let o=0;o<6;o++)e.save(),e.translate(20+o%3*160+n()*20,50+Math.floor(o/3)*110+n()*30),e.rotate((n()-.5)*.8),e.fillStyle=s[o%s.length],e.font=`${18+n()*14|0}px "Comic Sans MS", "Marker Felt", cursive`,e.fillText(r[o%r.length],0,0),e.restore();return e.strokeStyle="#c2271f",e.lineWidth=4,e.beginPath(),e.moveTo(300,60),e.bezierCurveTo(280,30,240,60,300,100),e.bezierCurveTo(360,60,320,30,300,60),e.stroke(),i=new yn(t),i.colorSpace=me,i.wrapS=i.wrapT=xn,i}})();function Kp(i,t,e=1){let n=new At,s=new Y(Vo(.05*e,.052*e,.045*e,{seg:24,rings:14}),t);s.position.set(.012*e,-.012*e,.006*e),n.add(s);for(let h=0;h<4;h++){let d=(.062-Math.abs(h-1.2)*.006)*e,f=new Un(.0125*e,d,6,12);f.rotateZ(Math.PI/2);let m=new Y(f,t);m.position.set(.016*e,(.026-h*.022)*e,-.036*e),m.rotation.y=-.12,n.add(m)}let r=new fn({color:t.color.clone().lerp(new It(13789274),.45),roughness:.32,clearcoat:.4,clearcoatRoughness:.25,emissive:9050644,emissiveIntensity:.15,normalMap:t.normalMap,normalScale:new ct(.2,.2),sheen:.4,sheenColor:new It(.9,.3,.3)}),o=pe([[0,.03,.03],[.05,.058,.055],[.12,.074,.07],[.19,.072,.068],[.24,.058,.055],[.275,.034,.032],[.29,.001,.001]].map(h=>h.map(d=>d*e)),{seg:28}),a=new Y(o,r);a.position.set(.005*e,.03*e,.01*e),n.add(a);let l=new Y(new fe(1,20,12,0,Math.PI*2,0,Math.PI*.4),new fn({color:15250598,roughness:.2,clearcoat:1,clearcoatRoughness:.1}));l.scale.set(.04*e,.016*e,.05*e),l.rotation.x=-Math.PI/2,l.position.set(0,.226*e,-.05*e),a.add(l);let c=new At;n.add(c);{let h=pe([[.11,.066,.063],[.1,.071,.068],[0,.066,.063],[-.02,.06,.057],[-.03,.055,.052]].map(f=>f.map(m=>m*e)),{seg:28,tile:.08,fold:(f,m)=>.04*Math.sin(m*18+f*1)}),d=new Y(h,i.bandage);d.position.set(.005*e,.03*e,.01*e),c.add(d)}let u=new Y(new Me(.03*e,.06*e,.004*e),new Zt({color:15326404,roughness:.7}));return u.position.set(0,.1*e,-.08*e),c.add(u),n.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),{g:n,thumb:a,wrap:c}}var Pr=class{constructor(t,e){this.g=new At,this.feature=e.feature;let n=t.skin(e.skin);this.skin=n;let s=e.feature,r=s==="cast";this.blanket=Jp(t,{oneLeg:r}),this.g.add(this.blanket);let o=t.gown;s==="nose"&&(o=t.fabric([50,54,68]).clone(),o.long=!0,o.cuff=t.fabric([246,246,242]));let a=Vo(.24,.3,.12,{seg:36,rings:20,fold:(c,u)=>.02*Math.sin(c*7+u*4)});a.rotateX(Math.PI/2-.5);let l=new Y(a,s==="nose"?o:t.gown);if(l.position.set(0,te.deck+.36,-.22),this.g.add(l),this.hands=[Zp(t,n,1,o),Zp(t,n,-1,o)],this.hands.forEach(c=>this.g.add(c.g)),this.grip=[0,0],this.raise=[0,0],this.t=0,this.feat=new At,this.g.add(this.feat),this.wob={a:0,v:0,b:0,vb:0},s==="cast"){let c=m_(),u=c?new Zt({map:c,roughness:.85}):t.cast,h=new At;h.position.set(.25,te.deck+.25,-.25),this.feat.add(h),this.castLeg=h;let d=new rn(.155,.135,1.05,28,6);d.rotateX(Math.PI/2),d.translate(0,0,.55);let f=new Y(d,u);f.castShadow=!0,h.add(f);let m=new Y(new fe(1,20,14),u);m.scale.set(.14,.18,.17),m.position.set(0,.04,1.08),h.add(m);for(let g=0;g<5;g++){let p=new Y(new fe(.022-g*.0025,10,8),n);p.position.set(-.07+g*.035,.12-Math.abs(g-1)*.012,1.22),p.scale.z=1.3,h.add(p)}let x=new Y(new fe(1,16,10),t.pillow);x.scale.set(.28,.09,.25),x.position.set(.25,te.deck+.17,.55),this.g.add(x),h.rotation.x=-.05}else if(s==="belly"){let c=new Y(Vo(1,1,1,{seg:40,rings:24,tile:.5263157894736842}),t.gown);c.scale.set(.38,.4,.19),c.rotation.x=Math.PI/2,c.castShadow=!0,this.belly=c,c.position.set(0,te.deck+.24,.04),this.feat.add(c);let u=new Y(new fe(.02,8,6),t.gown);u.position.set(0,te.deck+.425,.2),this.feat.add(u),this.navel=u}else if(s==="hair"){let c=new fn({color:6178358,roughness:.5,sheen:.9,sheenRoughness:.3,sheenColor:new It(13214334),side:ge});this.curls=[];let u=new At;u.position.set(0,te.deck+.86,-.55),u.rotation.x=Math.PI/2,u.scale.set(1.15,1,.8),this.feat.add(u),this.fringe=u;let h=new Zt({color:3812386,roughness:.9});u.add(new Y(new _n(.2,.062,12,32,Math.PI),h));{let d=De(77),f=[];for(let x=0;x<130;x++){let g=d()*6.283,p=.05+d()*.022,y=(d()-.5)*3,_=[];for(let b=0;b<=24;b++){let E=b/24,S=E*Math.PI,A=g+E*y,M=.2+Math.cos(A)*p;_.push(new N(Math.cos(S)*M,Math.sin(S)*M,Math.sin(A)*p))}let v=new Xn(new Tn(_),40,.004+d()*.004,5);f.push(v)}let m=new Y(ai(f),c);m.castShadow=!0,u.add(m)}for(let[d,f]of[[-.2,.1],[.21,.12]]){let m=new At;m.position.set(d*1.15,te.deck+.86,-.36),this.feat.add(m);let x=[];for(let p=0;p<12;p++){let y=[],_=p*.52+p%3*.2,v=.013+p%4*.0025;for(let b=0;b<=40;b++){let E=b/40,S=1-E*.4;y.push(new N(Math.cos(E*16+_)*v*S+Math.sin(_)*.003,-E*f,Math.sin(E*16+_)*v*S))}x.push(new Xn(new Tn(y),90,.0022,4))}let g=new Y(ai(x),c);m.add(g),this.curls.push({piv:m,a:0,v:0,b:0,vb:0})}}else if(s==="thumb"){let c=new At;c.position.set(-.2,te.deck+.55,-.15),this.feat.add(c),this.thumb=c;let u=Kp(t,n,1);c.add(u.g),this.thumbBall=u.wrap,this.thumbTip=u.thumb;let h=pe([[.02,.034,.03],[-.02,.036,.031],[-.1,.042,.037],[-.22,.05,.045],[-.34,.054,.049]],{seg:24}),d=new Y(h,n);d.position.set(.012,-.04,0),d.rotation.x=.75,c.add(d);let f=pe([[-.24,.07,.066],[-.3,.074,.07],[-.42,.078,.074]],{seg:24,fold:Jn(5,.05,7)}),m=new Y(f,t.gown);m.position.copy(d.position),m.rotation.copy(d.rotation),c.add(m)}else if(s==="nose"){let c=new At;c.position.set(0,te.deck+.6,-.44),c.scale.setScalar(.5),this.feat.add(c),this.nose=c;let u=new Y(new fe(1,24,16),n);u.scale.set(.05,.07,.045),u.rotation.x=Math.PI/2,u.position.set(0,-.01,.03),c.add(u);let h=new Y(new fe(1,24,16),t.bandage);h.scale.set(.055,.06,.03),h.rotation.x=Math.PI/2,h.position.set(0,.01,.03),c.add(h);let d=new Y(new fe(1,12,8),t.red);d.scale.set(.06,.025,.02),d.position.set(0,te.deck+.47,-.3),this.feat.add(d);let f=new Y(new fe(1,16,12),t.white);f.scale.set(.08,.05,.2),f.position.set(0,te.deck+.42,-.24),f.rotation.x=.5,this.feat.add(f);let m=new At;m.position.set(.15,te.deck+.45,-.2);for(let x=0;x<7;x++){let g=new Y(new fe(.018,8,6),t.flowerW),p=x/7*6.28;g.position.set(Math.cos(p)*.022,Math.sin(p)*.022,0),m.add(g)}m.add(new Y(new fe(.014,8,6),t.yellow)),this.feat.add(m)}this.g.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)})}update(t,e){this.t+=t;let n=this.t,s=ae(e.scared,0,1);for(let o=0;o<2;o++){if(this.feature==="thumb"&&o===1)continue;this.grip[o]=An(this.grip[o],s,s>this.grip[o]?12:2.5,t);let a=this.hands[o],l=o===0?1:-1,c=this.grip[o],u=new N(l*.28,te.deck+.36,-.32),h=new N(l*.22,te.deck+.26,.12),d=new N(l*.47,te.deck+.42,-.02),f=c*(Math.sin(n*37+o)*.01+e.bump*.04),m=h.clone().lerp(d,c);m.y+=f,a.g.position.copy(u),a.g.lookAt(m.clone().applyMatrix4(this.g.matrixWorld));for(let x of a.fingers)x.f.rotation.x=.25+c*1.1,x.j2.rotation.x=.2+c*1.3;a.th.rotation.x=.2+c*.8}let r=this.wob;if(r.v+=(-r.a*120-r.v*7)*t+e.bump*9+e.lat*.6*t*60*.02,r.a+=r.v*t,r.vb+=(-r.b*90-r.vb*6)*t+e.lat*t*3,r.b+=r.vb*t,this.castLeg&&(this.castLeg.rotation.x=-.12+r.a*.15,this.castLeg.rotation.z=r.b*.2),this.belly){let o=r.a*.6;this.belly.scale.set(.38*(1-o*.3),.4*(1-o*.3),.19*(1+o)),this.belly.position.x=r.b*.08,this.navel.position.set(r.b*.08,te.deck+.425+o*.19,.2+Math.sin(n*2)*.003)}if(this.curls)for(let o of this.curls)o.v+=(-o.a*30-o.v*2)*t+e.lat*t*4+e.bump*5,o.a+=o.v*t,o.vb+=(-o.b*30-o.vb*2)*t-e.speedDelta*.5,o.b+=o.vb*t,o.piv.rotation.z=o.a,o.piv.rotation.x=o.b+Math.sin(n*1.3)*.05;if(this.thumb){let o=Math.pow(Math.max(0,Math.sin(n*7.5)),8);this.thumbBall.scale.setScalar(1+o*.03),this.thumbTip.scale.set(1+o*.09,1+o*.05,1+o*.09),this.thumbTip.material.emissiveIntensity=.15+o*.6,this.thumb.rotation.z=r.b*.6+Math.sin(n*1.1)*.05,this.thumb.rotation.x=r.a*.4-e.scared*.3}this.nose&&(this.nose.rotation.z=r.b*.3,this.nose.position.y=te.deck+.6+r.a*.01)}};function cc(i,t,e){let n=t.J,s=t.s;if(e==="cast"){let r=new Y(new rn(.17,.15,.85,20),i.cast);r.position.y=-.3,n.knR.add(r);let o=new Y(new rn(.2,.17,.5,20),i.cast);o.position.y=-.2,n.hipR.add(o)}if(e==="belly"){let r=new Y(Vo(1,1,1,{seg:36,rings:20,tile:.5555555555555556}),i.gown);r.scale.set(.25,.27,.24),r.position.set(0,.02,.1),n.spine.add(r)}if(e==="hair"){let r=new Y(new zi([[0,0],[.068,0],[.093,.03],[.122,.08],[.158,.18],[.178,.38],[.163,.62],[.113,.8],[.05,.88],[0,.9]].map(o=>new ct(o[0],o[1])),24),i.hair(7232074));r.position.set(0,.11*s+.028,-.03),n.head.add(r)}if(e==="thumb"){let r=Kp(i,t.skinM,s);r.g.position.set(0,-.06*s,0),r.g.rotation.x=Math.PI,r.g.scale.setScalar(.8),n.wrL.add(r.g)}if(e==="nose"){let r=new Y(new fe(1,16,12),i.bandage);r.scale.set(.024*s,.03*s,.03*s),r.position.set(0,.11*s-.016*s,.098*s),n.head.add(r)}t.root.traverse(r=>{r.isMesh&&(r.castShadow=!0)})}var jp=[-.72,0,.72],Wo=.5,hc=class{constructor(t,e,n){this.x=t,this.z=e,this.h=n,this.vx=0,this.vz=0,this.w=0,this.m=1,this.I=.45,this.contacts=[],this.lastImpact=0}fwd(){return[Math.sin(this.h),-Math.cos(this.h)]}right(){return[Math.cos(this.h),Math.sin(this.h)]}speed(){let[t,e]=this.fwd();return this.vx*t+this.vz*e}circle(t){let[e,n]=this.fwd();return[this.x+e*jp[t],this.z+n*jp[t]]}drive(t,e,n,s,r=1){let[o,a]=this.fwd(),[l,c]=this.right(),u=this.vx*o+this.vz*a,h=this.vx*l+this.vz*c,d=s?9.6:7.2,f=s?7.4:5.6;e>0?u+=e*f*t*ae(1-u/d,0,1)*(u<0?2.2:1):e<0?(u+=e*(u>0?9:3)*t,u=Math.max(u,-2.6)):u*=Math.exp(-.9*t),u*=Math.exp(-.08*t),h*=Math.exp(-6.5*r*t);let m=Math.abs(u),x=n*(1.15+.7*Math.min(1,m/2.5))*(m>5?1-(m-5)*.07:1);this.w+=(x-this.w)*Math.min(1,t*7),h+=-this.w*u*.06*t*6,this.vx=o*u+l*h,this.vz=a*u+c*h,this.h+=this.w*t,this.x+=this.vx*t,this.z+=this.vz*t}impulse(t,e,n,s,r=.25,o=.2){let a=t-this.x,l=e-this.z,c=this.vx-this.w*l,u=this.vz+this.w*a,h=c*n+u*s;if(h>=0)return 0;let d=a*s-l*n,f=1/this.m+d*d/this.I,m=-(1+r)*h/f;this.vx+=m*n/this.m,this.vz+=m*s/this.m,this.w+=m*d/this.I*.6;let x=-s,g=n,p=c*x+u*g,y=ae(-p/(1/this.m+.5),-o*m,o*m);return this.vx+=y*x,this.vz+=y*g,-h}};function Xo(i,t,e,n){let s=[],r=Math.floor(i/1.2),o=Math.floor(t/1.2);for(let a=o-1;a<=o+1;a++)for(let l=r-1;l<=r+1;l++){let c=n(l,a);if(!c)continue;let u=c===2?.14:0,h=l*1.2+u,d=(l+1)*1.2-u,f=a*1.2+u,m=(a+1)*1.2-u,x=ae(i,h,d),g=ae(t,f,m),p=i-x,y=t-g,_=Math.hypot(p,y);if(_===0){let v=[[i-h,-1,0],[d-i,1,0],[t-f,0,-1],[m-t,0,1]].sort((b,E)=>b[0]-E[0])[0];s.push([i,t,v[1],v[2],e+v[0],c]);continue}_<e&&s.push([x,g,p/_,y/_,e-_,c])}return s}function g_(i,t,e,n,s,r,o){let a=e-i,l=n-t,c=a*a+l*l||1e-9,u=ae(((s-i)*a+(r-t)*l)/c,0,1),h=i+a*u,d=t+l*u,f=s-h,m=r-d,x=Math.hypot(f,m);return x<o?{px:h,pz:d,nx:x?f/x:0,nz:x?m/x:1,pen:o-x,t:u}:null}function x_(i,t,e=t.angle){let n,s;return i.axisZ?(n=(t.side?-1:1)*Math.cos(e),s=Math.sin(e)):(n=Math.sin(e),s=(t.side?-1:1)*Math.cos(e)),[t.hx+n*t.len,t.hz+s*t.len]}function v_(i,t){let e=i.axisZ?t.side?1:-1:t.side?-1:1;t.hinge.rotation.y=e*t.angle}function Qp(i,t,e,n){let s=0,r=!0,o=0;for(let c of i.leaves)Math.abs(c.angle)>.25&&(r=!1);let a=i.axisZ?n[1]:n[0];for(let c of i.leaves){let u=c.angle;for(let[h,d,f]of e){let m=0;for(;m++<40;){let[x,g]=x_(i,c);if(!g_(c.hx,c.hz,x,g,h,d,f+.03))break;let y=i.axisZ?d-i.line:h-i.line,_=Math.abs(a)>.3?Math.sign(a):-Math.sign(y||1);if(Math.abs(c.angle)>.4&&(_=Math.sign(c.angle)),c.angle+=_*.06,Math.abs(c.angle)>1.75){c.angle=Math.sign(c.angle)*1.75;break}}}if(c.angle!==u){s++;let h=(c.angle-u)/Math.max(t,.001);c.w=Math.abs(h)>Math.abs(c.w)||Math.sign(h)!==Math.sign(c.w)?h:c.w,o=Math.max(o,Math.abs(h))}}for(let c of i.leaves)i.hold>0?c.w+=(Math.sign(c.angle||1)*1.55-c.angle)*30*t-c.w*6*t:c.w+=(-c.angle*22-c.w*2.4)*t,c.angle+=c.w*t,c.angle=ae(c.angle,-1.8,1.8),Math.abs(c.angle)>=1.8&&(c.w*=-.4),v_(i,c);i.hold>0&&(i.hold-=t);let l=s&&r&&Math.abs(a)>2.6;if(l){let c=Math.sign(i.leaves.find(u=>Math.abs(u.angle)>.01)?.angle||a||1);for(let u of i.leaves){let h=Math.sign(u.angle)||c;u.w=h*Math.max(Math.abs(u.w),9+Math.abs(a)*1.4)}}return{hit:s,burst:l,closedBefore:r}}var uc=class{constructor(t,e,n,s,r={}){this.obj=t,this.x=e,this.z=n,this.y=0,this.r=s,this.vx=0,this.vz=0,this.vy=0,this.yaw=t.rotation.y,this.topple=r.topple??!0,this.light=r.light??1,this.tilt=0,this.tiltV=0,this.ax=1,this.az=0,this.yawV=0,this.asleep=!0,this.lieH=r.lieH??s,this.friction=r.friction??4,this.sat=null,this.hits=0}hit(t,e,n){let s=this.light;this.asleep=!1,this.hits++,this.vx=t*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vz=e*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vy=Math.min(5.5,n*(.35+.45*s))*(this.topple?1:.4);let r=Math.hypot(this.vx,this.vz)||1;this.ax=-this.vz/r,this.az=this.vx/r,this.tiltV=this.topple?n*(1.2+s):0,this.yawV=(Math.random()-.5)*n*2.2}step(t,e){if(this.asleep)return;this.vy-=9.8*t,this.y+=this.vy*t;let n=this.topple?this.lieH*Math.abs(Math.sin(this.tilt)):0,s=this.y<=n;if(s){this.y=n,this.vy<-1.5?this.vy*=-.3:this.vy=0;let o=Math.exp(-this.friction*t);this.vx*=o,this.vz*=o,this.yawV*=Math.exp(-3*t)}this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.yawV*t;for(let o of Xo(this.x,this.z,this.r,e)){this.x+=o[2]*o[4],this.z+=o[3]*o[4];let a=this.vx*o[2]+this.vz*o[3];a<0&&(this.vx-=1.5*a*o[2],this.vz-=1.5*a*o[3])}if(this.topple&&(this.tilt+=this.tiltV*t,s)){let o=Math.abs(this.tilt)>.6?Math.sign(this.tilt)*Math.PI/2:0;Math.abs(this.tilt)>Math.PI/2&&(this.tilt=Math.sign(this.tilt)*Math.PI/2,this.tiltV*=-.25),this.tiltV+=(o-this.tilt)*40*t-this.tiltV*6*t}Math.abs(this.vx)+Math.abs(this.vz)+Math.abs(this.vy)+Math.abs(this.tiltV)+Math.abs(this.yawV)<.02&&s&&(this.asleep=!0),this.apply()}apply(){let t=this.obj;t.position.set(this.x,this.y,this.z),t.rotation.set(0,0,0),t.quaternion.setFromAxisAngle({x:this.ax,y:0,z:this.az,isVector3:!0},this.tilt);let e=t.quaternion.clone().setFromAxisAngle({x:0,y:1,z:0,isVector3:!0},this.yaw);t.quaternion.multiply(e)}};var ce=1.2,tn=(i,t)=>[(i+.5)*ce,(t+.5)*ce],y_={B:"bench",V:"vending",Q:"desk",b:"wardBed",X:"xray",E:"scanner",A:"arch",M:"cabinet"},t0={P:["plant",.3,.7,!0],I:["ivPole",.22,1.2,!0],H:["wheelchair",.38,.9,!1,1.2],T:["trolley",.42,.7,!1,1.6],Y:["wetSign",.2,1.6,!0],C:["waitChair",.28,1.1,!0],k:["cafeTable",.4,.5,!0],K:["cleanCart",.42,.6,!1,1.8],c:["weddingChair",.24,1.4,!0]},dc=["Whoa!","Mind out!","Oi!","Coming through?!","Watch it!","Not again!","Is that a bed?!","Brakes!","My coffee!","Slow down!"],e0={hardleft:["HARD LEFT!","Sharp left!"],left:["LEFT!","Left here!","Left, left!"],slightleft:["Bear left.","Slight left!","Ease left a bit."],straight:["Straight on!","Keep going!","Straight through!"],slightright:["Bear right.","Slight right!","Ease right a bit."],right:["RIGHT!","Right here!","Right, right!"],hardright:["HARD RIGHT!","Sharp right!"],uturn:["U-TURN!","Turn round!"],slow:["SLOW!","Easy, easy!"],stop:["STOP!","Brakes!"]},n0=["Ow!","Gently!","My back!","Was that a wall?","Mama!","Who taught you to drive?"],__={cast:["Mind the leg!","That cast cost more than my skis!","My toes are cold."],belly:["Seventy-two hot dogs. A record.","I think it moved.","Easy on the corners!"],hair:["Mind my hair, dear!","Forty years of hairspray, this.","Is it still up?"],thumb:["It throbs when you turn.","Do not touch the thumb.","Nail gun. Long story."],nose:["Can we go faster? I am getting married!","Does it look bad? Be honest.","She is going to kill me."]},i0=["MY HIP!","WHEEEE!","NOT AGAIN!","I just had that done!","My coffee!","AAAAH!","Watch iiit!","My good knee!","Worth it!"],s0=["Come back for your operation!","Nobody leaves St. Scalpel's!","Just one little injection!","Stop that bed!","You're not discharged!","Visiting hours are OVER!","I only want your appendix!","Get back to bed! Oh. You are in bed."],Nu={escape:["the red keycard","the blue keycard","the green keycard","the gold keycard","the master key"],cast:["the plaster room","a quick X-ray","a pair of crutches","the vending machine","Pharmacy for painkillers","a signature on the cast","the scales","the gift shop"],belly:["the weigh-in","the snack machine","a jelly from the canteen","Pharmacy for antacids","the blood lab","another hot dog","the scales again","a bigger gown"],hair:["a blood pressure check","the hairspray she left behind","the vending machine","Pharmacy","her reading glasses","a quick ECG","the gift shop","the hair net cupboard"],thumb:["a thumb X-ray","the ice machine","Pharmacy","a bigger bandage","the plaster room","the snack machine","a sling","the paperwork desk"],nose:["the ring from the locker","a nose bandage change","the flower stand","the best man","Pharmacy for a decongestant","a bow tie","the vending machine","the cake"]},Ir=[["Sven","m","cast",34,[.98,.83,.74]],["Barry","m","belly",51,[.95,.78,.68]],["Rosa","f","hair",78,[.96,.82,.74]],["Hank","m","thumb",45,[.88,.7,.58]],["Kevin","m","nose",29,[.92,.76,.64]],["Doris","f","cast",71,[.97,.84,.76]],["Gary","m","thumb",38,[.78,.58,.44]],["Priya","f","belly",31,[.74,.55,.42]],["Nigel","m","nose",47,[.96,.8,.7]],["Wendy","f","hair",64,[.9,.74,.62]],["Mr Okafor","m","cast",56,[.45,.3,.22]],["Lou","f","thumb",27,[.85,.66,.52]],["Big Stan","m","belly",60,[.62,.44,.32]],["Mrs Chen","f","thumb",52,[.93,.8,.66]],["Clive","m","nose",41,[.84,.64,.5]]];function r0(i,t,e){let n=cs(e,t.feature==="nose"?"groom":"gown"),s=t.sex?t.sex==="f":t.feature==="hair";Object.assign(n,{sex:s?"f":"m",skin:t.skin,quirk:"none",glasses:t.feature==="hair",beard:!1,hair:t.feature==="hair"?"beehive":s?"short":n.hair,outfit:t.feature==="nose"?"groom":"gown",build:t.feature==="belly"?.9:.5,age:t.age>60?.9:.3}),t.feature==="hair"&&(n.hairCol=7232074);let r=new wi(i,n);return cc(i,r,t.feature),r}var Os=class{constructor(t,e,n={}){if(this.L=t,this.M=e,this.mode=n.mode||"solo",this.events=[],this.t=0,this.time=0,this.state="intro",this.introT=0,this.timeScale=1,this.slow=0,this.stats={people:0,props:0,doors:0,flips:0,bumps:0},this.chaos={pts:0,chain:0,comboT:0,maxChain:0},this.panic=0,n.escape&&(this.L=t={...t,gags:[],patient:"You",sex:"m",feature:"cast",age:34,dest:"the way out"},this.esc={caught:0,spawnT:5,n:0,grab:[],bedpanT:0,lastSteer:0,warnT:0,alertT:0}),n.shift&&(this.L=t={...t,gags:[]},this.shift={clock:0,saved:0,last:null,job:null}),this.test=n.test||null,this.test?.patient&&!n.shift){let c=this.test.patient;this.L=t={...t,patient:c[0],sex:c[1],feature:c[2],age:c[3],skin:c[4]}}if(t.big){this.L=t={...t,floors:t.floors.map(h=>({...h,labels:(h.labels||[]).map(d=>[...d])}))};let c=t.floors[t.goalFloor].labels;this.goalLab=c.find(h=>h[2]===t.dest&&h[3]!=="new location")||null;let u=c.find(h=>h[3]==="new location")||null;t.twist&&u&&(u[2]=t.twist.oldName,u[3]=""),t.twist&&!n.shift&&!n.escape&&(this.twist={...t.twist,done:!1,lab:u}),n.escape&&this.goalLab&&(this.goalLab[2]="EXIT",this.goalLab[3]="way out")}if(this.ouch=0,this.root=new At,this.floors=t.floors.map((c,u)=>Pp(t,u,e)),this.floors.forEach((c,u)=>{c.group.visible=u===t.start.floor,this.root.add(c.group),c.dyn=[],c.people=[],c.staticCells=new Set,c.liftDoor=c.liftDoors[0]||null}),this.fi=t.start.floor,this.lift=t.lift?{...t.lift,car:1-t.start.floor,state:"idle",t:0,open:0,target:null,gagDone:!1,called:!1,ride:0}:null,this.lift&&t.floors.length<2&&(this.lift=null),this.goal=this.findCells(t.goalFloor,"G"),t.goalBox){let[c,u,h,d]=t.goalBox;this.goal=this.goal.filter(([f,m])=>f>=c&&f<=h&&m>=u&&m<=d)}this.goalSet=new Set(this.goal.map(c=>c.join(",")));let s=this.goal[Math.floor(this.goal.length/2)];if(this.goalCell=s,this.parPath=0,this.lift){let c=this.liftCell(),u=this.floors[this.fi].nav.path(t.start.x,t.start.z,c[0],c[1]),h=this.floors[t.goalFloor].nav.path(c[0],c[1],s[0],s[1]);this.parPath=(u?u.length:30)+(h?h.length:30),this.lastLeg=h}else{let c=this.floors[0].nav.path(t.start.x,t.start.z,s[0],s[1]);this.parPath=c?c.length:40,this.lastLeg=c}if(this.twist&&this.lastLeg){let c=this.twist,u=this.lastLeg;c.legLen=u.length;let h=u[Math.round(u.length*c.at)],d=this.floors[c.floor].nav.path(h[0],h[1],c.cell[0],c.cell[1]);d&&(this.parPath+=d.length-(u.length-Math.round(u.length*c.at)))}this.finalCell=s,this.stops=null,this.stopI=0,this.esc&&!n.noErrands&&this.planErrands(),this.par=Math.round(Math.max(this.parPath,this.lastLeg?this.lastLeg.length:0)*ce/(t.big?3.4:4.7)+(t.big?20:8)+(this.lift?12:0)+(this.stops?this.stops.length*2:0)),this.floors.forEach((c,u)=>this.populate(c,u));{let c=this.floors.reduce((h,d)=>h+d.doors.length,0),u=this.floors.reduce((h,d)=>h+d.people.length,0);this.chaosPar=Math.max(1200,Math.round((c*130+u*70+this.par*25)/100)*100)}let[r,o]=tn(t.start.x,t.start.z),a=t.start.h*Math.PI/180;this.bed=new hc(r,o,a),this.bedObj=Du(e),this.root.add(this.bedObj),this.view=new Pr(e,t),this.bedObj.add(this.view.g);let l=cs(77,"porter");Object.assign(l,{sex:"m",height:1.86,build:.8,hair:"short",quirk:"moustache",beard:!1,glasses:!1,hairCol:2759700}),this.porter=new wi(e,l),this.porter.root.position.set(0,0,-1.52),this.bedObj.add(this.porter.root),this.porter.state="walk",this.pivot=new At,this.bedObj.add(this.pivot),this.makePatient(),this.setPatientLying(),this.showFull(!0),this.syncBed(0),this.nav={route:null,routeT:0,called:new Set,gagUsed:new Set,wrongT:0,stuckT:0,lastCall:-9,pending:[],arrow:0,next:null,liftCalled:!1,near:!1,hintI:0},this.pings=[],this.lastLine=-10,this.bubbles=[],this.wedding=this.floors.some(c=>c.weddingSet)?{triggered:!1}:null,this.eject=null,this.ejectCool=6,this.cam="intro",this.particles=[],this.shift?this.shiftSetup():this.stops?(this.makeBeacon(),this.placeBeacon()):(this.makeBeacon(),this.placeBeacon()),this.esc&&this.escSetup(),this.say("nurse",this.introLine(),"intro")}introLine(){let t=this.L;return this.esc?`Can you hear me? It's Nurse Dot. Dr. Krank wants to operate on you tonight, and you don't need an operation. Grab ${this.stops?this.stops.length+" keycards":"the keycards"} and get out. Go!`:this.shift?`Night shift, Mo. ${t.patient} to ${t.dest} first. Go, go, go!`:this.stops?`Right, ${t.patient}'s rounds: ${this.stops[0].name} first, then ${this.stops.length-1} more, then ${t.dest}. Push, Mo!`:`Right, ${t.patient} to ${t.dest}${this.lift?", upstairs":""}. I'll call the turns. Push, Mo!`}makePatient(){this.patient&&(this.pivot.remove(this.patient.root),Vi(this.patient.root)),this.patient=r0(this.M,this.L,this.L.id*13+5+(this.shift?this.shift.saved*31+7:0)),this.pivot.add(this.patient.root),this.patient.root.position.set(0,-this.patient.legLen,0),this.patient.state="recline"}prewarmGroup(){let t=new At,e=new Set;for(let n of Ir){let s=n[1]+n[2];if(e.has(s))continue;e.add(s);let r={...this.L,patient:n[0],sex:n[1],feature:n[2],age:n[3],skin:n[4]},o=new Pr(this.M,r);t.add(o.g);let a=r0(this.M,r,e.size*31);a.pose(.016),t.add(a.root)}return t}addChaos(t,e,n,s){if(this.state!=="play")return;let r=this.chaos;r.chain=r.comboT>0?r.chain+1:1,r.comboT=3.2,r.maxChain=Math.max(r.maxChain,r.chain);let o=Math.min(5,1+(r.chain-1)*.5),a=Math.round(e*o/5)*5;r.pts+=a,this.panic=Math.min(1,this.panic+.22),this.emit("chaos",{kind:t,gain:a,mult:o,chain:r.chain,total:r.pts,x:n??this.bed.x,z:s??this.bed.z})}chaosStars(t){let e=this.chaosPar;return t>=e?3:t>=e*.5?2:t>=e*.15?1:0}escSetup(){for(let t of this.floors)for(let e of t.people)["scrubs","doctor","porter"].includes(e.role)&&(e.staff=!0);this.spawnChaser(!0),this.spawnChaser(!1)}spawnChaser(t){let e=this.F,n=this.fi,s=this.L.floors[n].grid,r=this.bed,o=this.esc,a=null;for(let c=0;c<160;c++){let u=1+(Math.random()*(e.W-2)|0),h=1+(Math.random()*(e.H-2)|0);if(s[h]?.[u]!=="."||!e.nav.pass[h*e.W+u]||e.nav.dist[h*e.W+u]<1)continue;let d=Math.hypot((u+.5)*ce-r.x,(h+.5)*ce-r.z);if(d<16)continue;let f=-Math.abs(d-24)+Math.random()*8;(!a||f>a[0])&&(a=[f,u,h])}if(!a)return null;let l=this.addPerson(e,n,a[1],a[2],t?"doctor":"scrubs","walk",Math.random);return t&&Object.assign(l.p.look,{}),l.chaser=!0,l.deaf=!0,l.doctor=!!t,l.grabCool=1.5,l.stun=0,l.vmax=t?3.7:Math.min(4.7,3.25+Math.random()*.5+this.time*.004),o.n++,l.p.state="walk",l.p.root.position.set(l.x,0,l.z),l.p.pose(.016),l}chaserStep(t,e){let n=t.p,s=this.bed,r=this.F,o=this.esc;if(t.grab){let[m,x]=s.fwd(),[g,p]=s.right();t.x=s.x+g*t.grabSide*.8+m*t.grabAt,t.z=s.z+p*t.grabSide*.8+x*t.grabAt,t.yaw=Math.atan2(-g*t.grabSide,-p*t.grabSide),n.state="grab",n.speed=0,n.root.position.set(t.x,0,t.z),n.root.rotation.set(0,t.yaw,0),n.pose(e);return}t.repath=(t.repath||0)-e,t.stun-=e,t.grabCool>0&&(t.grabCool-=e);let a=Math.hypot(s.x-t.x,s.z-t.z);(t.repath<=0||!t.path)&&(t.repath=.4+Math.random()*.2,t.path=r.nav.path(Math.floor(t.x/ce),Math.floor(t.z/ce),Math.floor(s.x/ce),Math.floor(s.z/ce)),t.pi=1);let l=s.x,c=s.z;if(t.path&&t.path.length>2&&a>2.6){for(;t.pi<t.path.length-1;){let[m,x]=tn(t.path[t.pi][0],t.path[t.pi][1]);if(Math.hypot(m-t.x,x-t.z)<.6)t.pi++;else break}[l,c]=tn(t.path[Math.min(t.pi,t.path.length-1)][0],t.path[Math.min(t.pi,t.path.length-1)][1])}let u=l-t.x,h=c-t.z,d=Math.hypot(u,h)||1,f=t.stun>0?0:t.vmax*(a>30?1.25:1);if(f>0){t.x+=u/d*f*e,t.z+=h/d*f*e;for(let m of Xo(t.x,t.z,.28,this.solidFn(this.fi)))t.x+=m[2]*m[4],t.z+=m[3]*m[4];t.yaw=Qe(t.yaw+Qe(Math.atan2(u,h)-t.yaw)*Math.min(1,e*10))}if(n.state=f>0?"walk":"gasp",n.speed=f*.75,a<9&&t.bubbleT<=0&&Math.random()<e*.6&&this.bubble(t,s0[Math.random()*s0.length|0]),t.grabCool<=0&&t.stun<=0&&a<1.65&&Math.abs(s.speed())<3.1&&o.grab.length<3){let[m,x]=s.fwd(),[g,p]=s.right(),y=(t.x-s.x)*g+(t.z-s.z)*p,_=(t.x-s.x)*m+(t.z-s.z)*x;t.grabSide=y>=0?1:-1,t.grabAt=ae(_,-.7,.7),o.grab.some(v=>v.grabSide===t.grabSide&&Math.abs(v.grabAt-t.grabAt)<.5)&&(t.grabAt=ae(t.grabAt+.6,-.7,.7)),t.grab=!0,t.hold=1.5+Math.min(1,this.time/200),o.grab.push(t),this.emit("grabbed",{n:o.grab.length}),t.bubbleT=0,this.bubble(t,["Gotcha!","Got you now!","Hold STILL!","Nurse, the straps!"][Math.random()*4|0]),o.grab.length===1&&this.say("nurse","He's got the rail! Wiggle left and right!","line")}n.root.position.set(t.x,0,t.z),n.root.rotation.set(0,t.yaw,0),n.pose(e)}shakeOff(t,e=4.5){let n=this.esc,s=this.bed;n.grab=n.grab.filter(a=>a!==t),t.grab=!1,t.grabCool=3.2,t.stun=.6,t.path=null;let[r,o]=s.right();this.knockPerson(t,r*t.grabSide*e+s.vx*.5,o*t.grabSide*e+s.vz*.5,e),this.emit("shaken",{left:n.grab.length}),this.addChaos("shake",300,t.x,t.z),Math.random()<.6&&this.say("patient",["Get OFF!","Not today, doc!","Hands off the bed!","Bye bye!"][Math.random()*4|0],"ouch")}bedpan(){let t=this.esc;if(!t||this.state!=="play"||t.bedpanT>0)return!1;let e=this.bed,n=null;for(let r of this.F.people){if(!r.chaser||r.p.rag||r.p.getup)continue;let o=r.grab?0:Math.hypot(r.x-e.x,r.z-e.z);o<11&&(!n||o<n[0])&&(n=[o,r])}if(t.bedpanT=4,this.emit("bedpan",{hit:!!n}),!n)return this.say("patient","Missed! Where did it go?","ouch"),!0;let s=n[1];if(s.grab)this.shakeOff(s,5.5);else{let r=s.x-e.x,o=s.z-e.z,a=Math.hypot(r,o)||1;this.knockPerson(s,r/a*6,o/a*6,5.5),s.stun=1,s.grabCool=3}for(let r=0;r<12;r++)this.spawn("paper",s.x,1.4,s.z,(Math.random()-.5)*3,Math.random()*3,(Math.random()-.5)*3);return this.say("patient",["Have a bedpan!","Catch!","Bedpan to the face!","Special delivery!"][Math.random()*4|0],"ouch"),this.addChaos("bedpan",250,s.x,s.z),!0}escStep(t,e,n,s){let r=this.esc,o=this.bed;if(r.bedpanT-=t,s&&s.action&&this.bedpan(),r.alertT-=t,r.alertT<=0){r.alertT=.5;let a=this.F.people.filter(l=>l.chaser).length;for(let l of this.F.people){if(a>=11)break;!l.staff||l.chaser||l.p.rag||l.p.getup||Math.hypot(l.x-o.x,l.z-o.z)<10&&(l.chaser=!0,l.deaf=!0,l.grabCool=1,l.stun=.5,l.vmax=3.1+Math.random()*.5,l.base="walk",l.bubbleT=0,this.bubble(l,["THERE they are!","Oi! Stop!","Code red! Bed loose!"][Math.random()*3|0]),a++)}}if(r.spawnT-=t,r.spawnT<=0&&(this.F.people.filter(l=>l.chaser).length<Math.min(11,4+Math.floor(this.time/25))&&this.spawnChaser(!1),r.spawnT=Math.max(7,18-this.time*.05)),r.grab.length){let a=r.grab.length,l=Math.exp(-1.7*a*t);o.vx*=l,o.vz*=l,o.w*=Math.exp(-1.2*a*t),r.caught=Math.min(100,r.caught+t*8.5*a);let c=e>.4?1:e<-.4?-1:0,u=c&&r.lastSign&&c!==r.lastSign?1:0;c&&(r.lastSign=c);for(let h of[...r.grab])h.hold-=t*(.18+(n?.12:0))+u*.17,h.hold<=0&&this.shakeOff(h);if(r.caught>=100)return this.escEnd(!1)}else r.caught=Math.max(0,r.caught-t*2);r.lastSteer=e,r.warnT-=t,r.warnT<=0&&this.F.people.some(l=>l.chaser&&!l.grab&&!l.p.rag&&Math.hypot(l.x-o.x,l.z-o.z)<4.5)&&(r.warnT=7,this.say("nurse",["Behind you!","They're catching up! Faster!","Orderly on your tail!","Watch out, here comes Krank!"][Math.random()*4|0],"line"))}escEnd(t){let e=this.esc;this.state="finish",this.finT=0;for(let n of[...e.grab])n.grab=!1,n.grabCool=99;if(t)for(let n of this.F.people)n.chaser&&(n.stun=99,n.p.state="gasp");if(this.result={escape:!0,escaped:t,time:this.time,keys:this.stopI,nKeys:this.stops?this.stops.length:0,chaos:this.chaos.pts,maxChain:this.chaos.maxChain,caught:Math.round(e.caught),stats:{...this.stats}},this.emit("finish",this.result),this.say("nurse",t?"You're OUT! Run, run, wheel! Ha!":"They got you! Back to bed. Again.","finish"),t)for(let n=0;n<90;n++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4)}planErrands(){let t=this.L,e=(t.id||1)*7919+17,n=()=>(e=e*16807%2147483647)/2147483647,s=this.esc?Nu.escape:Nu[t.feature]||Nu.cast,r=0,o=this.esc?470:300,a=f=>{let m=this.floors[f],x=t.floors[f].grid,g=[];for(let p=1;p<m.H-1;p++)for(let y=1;y<m.W-1;y++){let _=x[p]?.[y];!m.nav.pass[p*m.W+y]||m.nav.dist[p*m.W+y]<1.5||!".,;".includes(_)||g.push([y,p])}return g},l=[],c=[t.start.x,t.start.z],u=t.start.floor,h=0,d=this.lift?[t.start.floor,t.goalFloor]:[t.start.floor];for(let f=0;f<d.length;f++){u=d[f];let m=this.floors[u],x=a(u);if(!x.length)continue;f>0&&(c=this.liftCell());let g=o*(f+1)/d.length,p=f===d.length-1?this.finalCell:this.liftCell();for(let _=0;_<14;_++){let v=m.nav.path(c[0],c[1],p[0],p[1]),b=v?v.length:30;if(h+b>=g||this.esc&&l.length>=5)break;let E=null;for(let S=0;S<46;S++){let A=x[n()*x.length|0];if(Math.hypot(A[0]-c[0],A[1]-c[1])<9||l.slice(-3).some(D=>D.fi===u&&Math.hypot(D.cell[0]-A[0],D.cell[1]-A[1])<8)||Math.hypot(A[0]-p[0],A[1]-p[1])<6)continue;let w=m.nav.path(c[0],c[1],A[0],A[1]);if(!w||w.length<16)continue;let R=-Math.abs(w.length-(this.esc?46:34))+n()*6;(!E||R>E.score)&&(E={c:A,len:w.length,score:R})}if(!E)break;l.push({fi:u,cell:E.c,name:s[r++%s.length]}),h+=E.len,c=E.c}let y=m.nav.path(c[0],c[1],p[0],p[1]);h+=y?y.length:30}l.length&&(this.stops=l,this.parPath=h)}placeBeacon(){let t=this.stops&&this.stops[this.stopI],e=t?t.fi:this.L.goalFloor,n=t?t.cell:this.finalCell;this.goalCell=n;let[s,r]=tn(n[0],n[1]);this.beacon.position.set(s,0,r),this.beacon.userData.fi=e,this.beacon.children[0].material.color.setHex(t?4063134:16765503),this.beacon.children[1].material.color.setHex(t?4063134:16765503)}reachStop(){let t=this.stops[this.stopI];this.stopI++;let e=this.stops.length-this.stopI;for(let r=0;r<26;r++)this.spawn("confetti",this.bed.x,2.4,this.bed.z,(Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);this.addChaos("stop",150),this.placeBeacon();let n=this.nav;n.route=null,n.routeT=0,n.called.clear(),n.near=!1;let s=this.stops[this.stopI];if(this.emit("stop",{name:t.name,left:e,next:s?s.name:this.L.dest,i:this.stopI,n:this.stops.length}),this.esc){this.say("nurse",s?[`Got ${t.name}! Now ${s.name}.`,`Keycard! Next, ${s.name}. Hurry!`][Math.random()*2|0]:"That's every key! The exit doors are open. GO GO GO!","line"),s||(this.esc.spawnT=0);return}this.say("nurse",s?[`Ticked off ${t.name}! Next, ${s.name}.`,`Done! Now ${s.name}, quick!`,`Lovely. ${s.name} next!`][Math.random()*3|0]:`That's the last errand! Now ${this.L.dest}${this.needUp()?", upstairs":""}. Floor it!`,"line")}stopLabel(){if(!this.stops)return null;let t=this.stops[this.stopI];return this.esc?t?`KEYCARD ${this.stopI+1}/${this.stops.length}: ${t.name.toUpperCase()}`:"ALL KEYS! GET TO THE EXIT":t?`STOP ${this.stopI+1}/${this.stops.length}: ${t.name.toUpperCase()}`:`LAST LEG: ${this.L.dest.toUpperCase()}`}shiftSetup(){let t=this.floors[0],e=this.L.floors[0].grid;this.shift.depts=[];for(let[n,s,r]of this.L.floors[0].labels||[]){if(/lift|floor|corridor/i.test(r))continue;let o=null;for(let a=-4;a<=4;a++)for(let l=-4;l<=4;l++){let c=Math.round(n+l),u=Math.round(s+a);if(!t.nav.pass[u*t.W+c])continue;let h=e[u]?.[c];if(h==="D"||h==="d")continue;let d=Math.hypot(c-n,u-s+.6);(!o||d<o[0])&&(o=[d,c,u])}o&&this.shift.depts.push({name:r,cell:[o[1],o[2]]})}this.makeBeacon(),this.shiftJob(!0)}makeBeacon(){let t=new Y(new rn(.95,.95,4.5,40,1,!0),new vn({color:4063134,transparent:!0,opacity:.22,side:ge,depthWrite:!1,blending:gi}));t.position.y=2.25;let e=new Y(new Ts(.75,1,48),new vn({color:4063134,transparent:!0,opacity:.8,depthWrite:!1,blending:gi}));e.rotation.x=-Math.PI/2,e.position.y=.03,this.beacon=new At,this.beacon.add(t,e),this.root.add(this.beacon),this.beacon.userData.fi=0}shiftJob(t){let e=this.shift,n=this.floors[0],s=this.bed,r=Math.floor(s.x/ce),o=Math.floor(s.z/ce),a=e.depts.filter(g=>g!==e.last).map(g=>({d:g,p:n.nav.path(r,o,g.cell[0],g.cell[1])})).filter(g=>g.p),l=a.filter(g=>g.p.length>=16),c=l.length?l:a.sort((g,p)=>p.p.length-g.p.length).slice(0,1),u=c[Math.random()*c.length|0];e.last=u.d;let h=Ir[Math.random()*Ir.length|0];Object.assign(this.L,{patient:h[0],sex:h[1],feature:h[2],age:h[3],skin:h[4],dest:u.d.name});let d=Math.round((u.p.length*ce/4.2+6)*Math.max(.6,1-e.saved*.035));e.clock=t?d+14:e.clock+d,e.job={add:d,cells:u.p.length},this.goalCell=u.d.cell,this.goal=[u.d.cell];let[f,m]=tn(u.d.cell[0],u.d.cell[1]);if(this.beacon.position.set(f,0,m),this.view){let g=this.view.g.visible;this.bedObj.remove(this.view.g),Vi(this.view.g),this.view=new Pr(this.M,this.L),this.view.g.visible=g,this.bedObj.add(this.view.g)}if(this.patient){let g=this.pivot.visible;this.makePatient(),this.setPatientLying(),this.pivot.visible=g}let x=this.nav;x&&(x.route=null,x.routeT=0,x.called.clear(),x.near=!1),t||this.emit("newjob",{patient:h[0],dest:u.d.name,add:d})}shiftDeliver(){let t=this.shift;t.saved++,this.stats.saved=t.saved;for(let n=0;n<50;n++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4);let e=this.L.patient;this.emit("deliver",{saved:t.saved,patient:e}),this.shiftJob(!1),this.say("nurse",[`${e} delivered! Next, ${this.L.patient} to ${this.L.dest}!`,`Done! Now ${this.L.patient}, ${this.L.dest}, quick!`,`Lovely. ${this.L.patient} needs ${this.L.dest}. Go!`][Math.random()*3|0],"line")}shiftOver(){let t=this.shift;this.state="finish",this.finT=0;let e=t.saved*1e3+this.chaos.pts;this.result={shift:!0,saved:t.saved,chaos:this.chaos.pts,maxChain:this.chaos.maxChain,score:e,time:this.time,stats:{...this.stats}},this.emit("finish",this.result),this.say("nurse",t.saved?`That's the shift! ${t.saved} patient${t.saved>1?"s":""} delivered. Tea?`:"That's the shift. Nobody delivered. Tea anyway?","finish")}findCells(t,e){let n=[];return this.L.floors[t].grid.forEach((s,r)=>s.forEach((o,a)=>o===e&&n.push([a,r]))),n}liftCell(){let t=this.lift;return[Math.round((t.x0+t.x1)/2),Math.round((t.z0+t.z1)/2)]}emit(t,e={}){this.events.push({type:t,...e})}say(t,e,n="line",s={}){this.emit("say",{who:t,text:e,kind:n,...s})}populate(t,e){let n=this.M,s=this.L.floors[e].grid,r=De(this.L.id*100+e*7+1),o=(u,h)=>{for(let[d,f]of[[0,-1],[1,0],[0,1],[-1,0]])if(on(t.at(u+d,h+f)))return[d,f];return null},a=(u,h)=>{let d=o(u,h);return d?Math.atan2(-d[0],-d[1]):r()*Math.PI*2},l=null;for(let u=0;u<t.H;u++)for(let h=0;h<t.W;h++)s[u][h]==="A"&&(l=[h,u]);for(let u=0;u<t.H;u++)for(let h=0;h<t.W;h++){let d=s[u][h],[f,m]=tn(h,u);if(y_[d]){let x,g=o(h,u);switch(d){case"B":x=lu(n);break;case"V":x=hu(n);break;case"Q":x=uu(n,ce);break;case"b":x=du(n,Du),this.addWardPatient(x,r);break;case"X":x=pu(n);break;case"E":x=mu(n);break;case"A":x=gu(n);break;case"M":x=fu(n);break}d!=="b"&&(x=Ne(x)),x.rotation.y=d==="A"?0:a(h,u),d==="b"&&g&&(x.rotation.y=Math.atan2(-g[0],-g[1]));let p=0,y=0;if(g&&"VMb".includes(d)){let _=d==="b"?.35:.25;p=g[0]*_,y=g[1]*_}x.position.set(f+p,0,m+y),t.group.add(x),d!=="A"&&t.staticCells.add(h+","+u),d==="A"&&(t.weddingSet=!0)}else if(t0[d]){let[x,g,p,y,_]=t0[d],v=d==="C"?cu(n,[[60,110,170],[200,90,60],[70,150,120]][(h+u)%3]):yu[x](n,h*7+u|0);v.rotation.y=l&&d==="c"?Math.atan2(l[0]-h,l[1]-u):a(h,u)+(d==="P"?r()*6:0),v=Ne(v),v.position.set(f,0,m),t.group.add(v);let b=new uc(v,f,m,g,{topple:y,light:p,lieH:_??(d==="P"?.25:g)});if(t.dyn.push(b),d==="c"&&r()<.55){let E=this.addPerson(t,e,h,u,"guest","sit",r);E.yaw=v.rotation.y,E.chair=b,E.p.root.position.set(f,0,m)}}else if(d==="Z"){let x=vu(n),g=s[u][h-1]==="Z"||s[u][h+1]==="Z";x.rotation.y=g?0:Math.PI/2,x.position.set(f,0,m),t.group.add(x),t.staticCells.add(h+","+u)}else if(d==="N"||d==="n"){let x=["scrubs","scrubs","doctor","visitor","visitor","gown","porter"][r()*7|0],g=this.addPerson(t,e,h,u,x,d==="N"?"walk":r()<.5?"talk":"idle",r);g.yaw=r()*6.28}else if(d==="g"){let x=l&&Math.abs(h-l[0])<=1&&Math.abs(u-l[1])<=1,g="guest",p="idle";if(x){let _=h<l[0];g=this.L.feature==="nose"?_?"bride":"guest":_?"bride":"groom"}let y=this.addPerson(t,e,h,u,g,p,r);y.yaw=l?Math.atan2(l[0]-h,l[1]+3-u):0,x&&(y.yaw=Math.atan2(l[0]-h,1e-4),y.couple=!0)}}if(!this.test||this.test.crowd!=="off"){let u=this.L.start,h=Math.min(this.L.big?22:99,Math.round(t.W*t.H/95)),d=0;for(let f=0;f<h*8&&d<h;f++){let m=1+(r()*(t.W-2)|0),x=1+(r()*(t.H-2)|0);if(s[x]?.[m]!=="."||!t.nav.pass[x*t.W+m]||t.nav.dist[x*t.W+m]<1||e===u.floor&&Math.hypot(m-u.x,x-u.z)<7)continue;let g=["scrubs","visitor","visitor","gown","doctor","porter","visitor"][r()*7|0],p=this.addPerson(t,e,m,x,g,"walk",r);p.yaw=r()*6.28,p.extra=!0,r()<.3&&(p.deaf=!0),d++}}let c=this.L.floors[e].wet;if(c&&c.length){t.wet=new Set(c.map(u=>u.join(",")));for(let u=0;u<t.H;u++)for(let h=0;h<t.W;h++)if(s[u][h]==="Y"&&t.wet.has(h+1+","+u)+t.wet.has(h-1+","+u)+t.wet.has(h+","+(u+1))+t.wet.has(h+","+(u-1))>=2){let d=new Y(new pi(2.5,36),new Zt({color:11128802,roughness:.03,metalness:.2,transparent:!0,opacity:.34,depthWrite:!1}));d.rotation.x=-Math.PI/2;let[f,m]=tn(h,u);d.position.set(f,.012,m),d.scale.set(1,.7+r()*.3,1),d.rotation.z=r()*3,d.renderOrder=1,t.group.add(d)}}if(l){let[u,h]=l,d=this.addPerson(t,e,u,h,"doctor","talk",r);d.p.look.outfit="priest",d.yaw=0,d.priest=!0,d.x+=0,d.z-=.35}}addWardPatient(t,e){let n=cs(e()*1e6|0,"gown"),s=new wi(this.M,n);s.state="recline",s.reclineA=.35,s.root.position.set(0,te.deck+.13+.08*s.s-s.legLen,-.2),t.add(s.root),s.pose(.016),t.userData.sleeper=s}addPerson(t,e,n,s,r,o,a){let l=cs(a()*1e6|0,r==="bride"||r==="groom"?"guest":r);r==="bride"&&Object.assign(l,{sex:"f",outfit:"bride",hair:"bun"}),r==="groom"&&Object.assign(l,{sex:"m",outfit:"groom",hair:"short"});let c=new wi(this.M,l);c.world=t.at,t.group.add(c.root);let[u,h]=tn(n,s),d={p:c,x:u,z:h,yaw:0,home:[n,s],base:o,path:null,pi:0,dodge:0,dodgeDir:[0,0],cool:0,fi:e,wait:a()*3,role:r,bubbleT:0};return c.state=o,t.people.push(d),d}hipSeat(){let t=this.patient.s;return[0,te.deck+.13+.08*t,-.17]}setPatientLying(){let[t,e,n]=this.hipSeat();this.pivot.position.set(t,e,n),this.pivot.rotation.set(0,0,0),this.patient.state="recline",this.patient.pose(.016)}showFull(t){this.pivot.visible=t,this.view.g.visible=!t}get F(){return this.floors[this.fi]}solidFn(t){let e=this.floors[t],n=this.lift;return(s,r)=>{let o=e.at(s,r);if(on(o))return 1;if(e.staticCells.has(s+","+r))return 2;if(o==="l"){let a=e.liftDoor;if(!a||a.open<.85)return 1}return o==="L"&&n&&n.car!==t?1:0}}update(t,e){this.events.length=0,t=Math.min(t,.05);let n=this.slow>0?this.eject?.45:.28:1;this.slow-=t,this.timeScale=An(this.timeScale,n,this.slow>0?18:5,t);let s=t*this.timeScale;if(this.t+=s,this.state==="intro"&&(this.introT+=t,this.introT>3.4&&(this.state="go",this.showFull(!1),this.cam="fp",this.emit("go"))),this.state==="play"&&(this.time+=s,this.chaos.comboT>0&&(this.chaos.comboT-=s)<=0&&(this.emit("comboEnd",{chain:this.chaos.chain}),this.chaos.chain=0),this.panic=Math.max(0,this.panic-s*.06)),this.shift&&this.state==="play"&&(this.test?.freeze||(this.shift.clock-=s),this.shift.clock<=0&&(this.shift.clock=0,this.shiftOver())),this.beacon){let f=.5+.5*Math.sin(this.t*4);this.beacon.children[0].material.opacity=.3+f*.25,this.beacon.children[1].scale.setScalar(1+f*.12),this.beacon.visible=this.fi===(this.beacon.userData.fi??0)&&(!this.L.big||Math.hypot(this.beacon.position.x-this.bed.x,this.beacon.position.z-this.bed.z)<9.5)}this.state==="go"&&(this.state="play");let r=this.state==="play"&&!this.eject&&!(this.lift&&this.lift.ride>0),o=0,a=0,l=!1;r&&(o=e.thr||0,a=e.steer||0,l=!!e.sprint),this.state==="finish"&&(o=0);let c=this.bed,u=[c.vx,c.vz],h=c.speed(),d=!!(this.F.wet&&this.F.wet.has(Math.floor(c.x/ce)+","+Math.floor(c.z/ce)));d&&!this.wasWet&&Math.abs(c.speed())>2.5&&(this.emit("slip"),this.t-this.lastLine>2&&this.say("patient",["Wheeee!","We are skating!","Is the floor wet?!","Ice rink!"][Math.random()*4|0],"ouch")),this.wasWet=d,c.drive(s,o,a,l,d?.12:1),d&&(c.w+=Math.sin(this.t*7)*.9*s*Math.min(1,Math.abs(c.speed())/4)),this.collideBed(s,u),this.updateDoors(s),this.updateLift(s,e),this.updatePeople(s),this.esc&&this.state==="play"&&this.escStep(s,a,l,e);for(let f of this.floors)for(let m of f.dyn)m.step(s,this.solidFn(this.floors.indexOf(f)));if(this.updateEject(s),this.updateParticles(s),this.syncBed(s),this.shift){if(this.state==="play"){let[f,m]=tn(this.goalCell[0],this.goalCell[1]);Math.hypot(c.x-f,c.z-m)<ce*1.25&&this.shiftDeliver()}}else if(this.state==="play"&&this.fi===this.L.goalFloor){let f=Math.floor(c.x/ce),m=Math.floor(c.z/ce);this.L.floors[this.fi].grid[m]?.[f]==="G"&&!this.goalSet.has(f+","+m)?this.state==="play"&&this.t-(this.earlyNag||-9)>6&&(this.earlyNag=this.t,this.say("nurse",this.twist&&this.twist.done?`Not that room! ${this.L.dest} moved, remember?`:`Wrong room! That's not ${this.L.dest}!`,"line")):this.goalSet.has(f+","+m)&&(!this.stops||this.stopI>=this.stops.length?this.finish():this.t-(this.earlyNag||-9)>6&&(this.earlyNag=this.t,this.say("nurse",`Not yet! ${this.L.patient} still needs ${this.stops[this.stopI].name}!`,"line")))}if(this.stops&&this.state==="play"&&this.stopI<this.stops.length){let f=this.stops[this.stopI];if(f.fi===this.fi){let[m,x]=tn(f.cell[0],f.cell[1]);Math.hypot(c.x-m,c.z-x)<ce*1.3&&this.reachStop()}}return this.state==="finish"&&(this.finT+=t,c.vx*=Math.exp(-3*s),c.vz*=Math.exp(-3*s),c.w*=Math.exp(-4*s)),this.twist&&!this.twist.done&&this.state==="play"&&this.fi===this.twist.floor&&!this.needUp()&&this.nav.route&&this.nav.route.length<=this.twist.legLen*(1-this.twist.at)&&this.doTwist(),this.state==="play"&&(this.mode==="solo"||this.autoNav)&&this.navigatorAI(s),this.state==="play"&&this.navigatorTrack(s),this.patientChatter(s),this.pings=this.pings.filter(f=>(f.t+=t)<6),this.events}finish(){if(this.esc)return this.escEnd(!0);this.state="finish",this.finT=0;let t=this.time<=this.par?3:this.time<=this.par*1.4?2:1;this.ouch>=60&&(t=Math.max(1,t-1)),this.result={time:this.time,par:this.par,stars:t,ouch:Math.round(this.ouch),stats:{...this.stats},chaos:this.chaos.pts,chaosPar:this.chaosPar,chaosStars:this.chaosStars(this.chaos.pts),maxChain:this.chaos.maxChain},this.emit("finish",this.result),this.say("nurse",this.L.feature==="nose"?"Made it! Go get married, Kevin!":`${this.L.dest}! We made it. Lovely driving.`,"finish"),this.wedding&&this.fi===this.L.goalFloor&&this.L.feature==="nose"&&this.weddingCheer();for(let e=0;e<90;e++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4)}collideBed(t,e){let n=this.bed,s=this.solidFn(this.fi),r=0,o=null,a=0,l=Math.sign(n.speed()||1);for(let h=0;h<2;h++)for(let d=0;d<3;d++){let[f,m]=n.circle(d);for(let x of Xo(f,m,Wo,s)){n.x+=x[2]*x[4]*.9,n.z+=x[3]*x[4]*.9;let g=n.impulse(x[0],x[1],x[2],x[3],.28,.25);if(g>r){r=g,o=[x[2],x[3]];let[p,y]=n.fwd();a=-(p*x[2]+y*x[3])*l}}}r>1.2&&(this.stats.bumps++,this.emit("bump",{power:r}),this.hurt(Math.max(0,r-2.8)*3),this.panic=Math.min(1,this.panic+.1),this.view.wob.v+=r*.6,this.view.scare=1,r>2.5&&this.t-this.lastLine>3&&this.say("patient",n0[Math.random()*n0.length|0],"ouch"),r>4.6&&a>.75&&this.ejectCool<=0&&!this.eject&&this.state==="play"&&this.startEject(r)),this.ejectCool-=t;let c=this.F;for(let h of c.dyn)for(let d=0;d<3;d++){let[f,m]=n.circle(d),x=h.x-f,g=h.z-m,p=Math.hypot(x,g),y=Wo+h.r*.8;if(p<y&&h.y<1){let _=x/(p||1),v=g/(p||1),b=n.vx*_+n.vz*v,E=Math.hypot(n.vx,n.vz);b>.6&&h.cool!==!0&&(h.hit(n.vx,n.vz,E),h.hits===1&&(this.stats.props++,this.addChaos("prop",40+Math.min(60,E*8),h.x,h.z)),this.emit("crash",{power:E,x:h.x,z:h.z,light:h.light}),n.vx*=.93,n.vz*=.93,E>3&&this.spawnBurst("paper",h.x,1,h.z,6),this.view.wob.v+=2),h.x=f+_*y,h.z=m+v*y,h.apply(),h.asleep=!1;for(let S of c.people)S.chair===h&&!S.p.rag&&E>1.5&&(this.knockPerson(S,n.vx,n.vz,E),S.chair=null)}}let u=[0,1,2].map(h=>{let[d,f]=n.circle(h);return[d,f,Wo*.92]});for(let h of c.doors){let d=Qp(h,t,u,[n.vx,n.vz]);if(d.hit&&(n.vx*=Math.exp(-1.2*t),n.vz*=Math.exp(-1.2*t)),d.burst){this.stats.doors++,this.addChaos("door",150),h.burstT=this.t,this.slow=.75,this.emit("burst",{power:Math.hypot(n.vx,n.vz)});let f=h.axisZ?(h.a0+h.a1)/2:h.line,m=h.axisZ?h.line:(h.a0+h.a1)/2;this.spawnBurst("paper",f,1.6,m,46,[n.vx,n.vz]),n.vx*=.9,n.vz*=.9,this.view.scare=1}else d.hit&&d.closedBefore&&Math.hypot(n.vx,n.vz)>.8&&this.emit("doorpush",{})}if(this.L.feature==="hair"&&Math.abs(n.speed())>1){let[h,d]=this.eyeWorld(),f=c.at(Math.floor(h/ce),Math.floor(d/ce));(f==="D"||f==="d"||f==="l")&&this.t-(this.scrapeT||-9)>.9&&(this.scrapeT=this.t,this.emit("scrape"),this.t-(this.scrapeChaosT??-9)>2.5&&(this.scrapeChaosT=this.t,this.addChaos("scrape",60)),this.spawnBurst("hair",h,2.3,d,14),Math.random()<.6&&this.say("patient",["My hair!","Duck, Rosa, duck!","That was the doorframe, dear."][Math.random()*3|0],"ouch"))}}eyeWorld(){let[t,e]=this.bed.fwd();return[this.bed.x+t*te.eye[2],this.bed.z+e*te.eye[2]]}knockPerson(t,e,n,s){let r=t.p;r.rag||r.getup||(r.root.updateMatrixWorld(!0),r.startRagdoll(e*1.15+(Math.random()-.5)*1.5,3.2+s*.55,n*1.15+(Math.random()-.5)*1.5,2+s*.45),s>5.2&&(this.slow=Math.max(this.slow,.32)),t.bubbleT=0,this.bubble(t,i0[Math.random()*i0.length|0]),this.stats.people++,this.emit("hitPerson",{power:s,x:t.x,z:t.z}),this.addChaos("person",250,t.x,t.z),this.view.scare=1,t.knocked=!0,this.hurt(1.5))}updatePeople(t){let e=this.bed,n=this.F,[s,r]=e.fwd(),o=e.speed();for(let l of n.people){let c=l.p;if(c.rag||c.getup){c.pose(t),c.recovered&&(c.recovered=!1,l.x=c.x,l.z=c.z,l.yaw=c.yaw,l.cool=2.5,l.path=null,c.state=l.base==="sit"?"idle":l.base,l.base==="sit"&&(l.base="idle"),this.bubble(l,["Unbelievable.","Who drives like that?!","I was SITTING.","My hip!"][Math.random()*4|0]));continue}if(l.grab){this.chaserStep(l,t);continue}let u=l.x-e.x,h=l.z-e.z,d=u*s+h*r,f=u*r*-1+h*s,m=Math.hypot(u,h);for(let y=0;y<3;y++){let[_,v]=e.circle(y),b=l.x-_,E=l.z-v,S=Math.hypot(b,E),A=Wo+.28;if(S<A){let M=Math.hypot(e.vx,e.vz);if(M>2.1&&l.base!=="sit"){this.knockPerson(l,e.vx,e.vz,M);break}l.x=_+b/(S||1)*A,l.z=v+E/(S||1)*A,M>.8&&l.cool<=0&&(l.cool=2,this.bubble(l,dc[Math.random()*dc.length|0]),this.emit("nudge"))}}if(c.rag)continue;if(l.chaser){l.bubbleT-=t,this.chaserStep(l,t);continue}if(l.cool-=t,l.bubbleT-=t,l.base!=="sit"&&!l.couple&&!l.priest&&!l.deaf&&o>1.6&&d>.5&&d<3+o*.9&&Math.abs(f)<1.4&&l.dodge<=0){let y=f>=0?1:-1;l.dodge=.9,l.dodgeDir=[r*-1*y*-1,s*y],l.dodgeDir=[-r*y,s*y],l.cool<=0&&(l.cool=3,this.bubble(l,dc[Math.random()*dc.length|0]),this.emit("shout",{x:l.x,z:l.z})),c.state="dodge"}(l.couple||l.priest||l.base==="sit"||l.base==="idle")&&m<4&&o>1.2&&l.cool<=0&&!this.wedding?.triggered&&(c.state=l.base==="sit"?"sit":"gasp",l.gaspT=1.2);let x=0,g=0;if(l.dodge>0)l.dodge-=t,x=l.dodgeDir[0]*2.6,g=l.dodgeDir[1]*2.6,l.dodge<=0&&(c.state=l.base);else if(l.base==="walk")if(!l.path||l.pi>=l.path.length){if(l.wait-=t,c.state="idle",l.wait<=0){let y=this.randomCellNear(n,l.home,9),_=Math.floor(l.x/ce),v=Math.floor(l.z/ce);l.path=y?n.nav.path(_,v,y[0],y[1]):null,l.pi=1,l.wait=1+Math.random()*3}}else{let[y,_]=tn(...l.path[l.pi]),v=y-l.x,b=_-l.z,E=Math.hypot(v,b);E<.25?l.pi++:(x=v/E*1.25,g=b/E*1.25),c.state="walk"}else l.gaspT>0&&(l.gaspT-=t,l.gaspT<=0&&(c.state=l.base==="sit"?"sit":l.couple||l.priest?"idle":l.base));if(x||g){let y=l.x+x*t,_=l.z+g*t,v=this.solidFn(this.fi);l.x=y,l.z=_;for(let b of Xo(l.x,l.z,.28,v))l.x+=b[2]*b[4],l.z+=b[3]*b[4];l.yaw=Qe(l.yaw+Qe(Math.atan2(x,g)-l.yaw)*Math.min(1,t*8)),c.speed=Math.hypot(x,g)}else c.speed=0;let p=m<7?Qe(Math.atan2(e.x-l.x,e.z-l.z)-l.yaw):0;l.headYaw=An(l.headYaw||0,ae(p,-1.2,1.2),6,t),c.headYaw=l.headYaw,l.base==="sit"&&c.state!=="gasp"&&(c.state="sit"),c.root.position.set(l.x,0,l.z),c.root.rotation.set(0,l.yaw,0),m<30&&c.pose(t)}for(let l of n.people){let c=l.p;if(!c.rag||c.rag.t>1.8)continue;let u=c.rag.pts[0],h=c.rag.prev[0],d=(u.x-h.x)*120,f=(u.z-h.z)*120,m=Math.hypot(d,f);if(!(m<2))for(let x of n.people)x===l||x.p.rag||x.p.getup||x.base==="sit"||u.y<1.7&&Math.hypot(x.x-u.x,x.z-u.z)<.6&&(this.knockPerson(x,d*.8,f*.8,m*.85),this.addChaos("domino",300,x.x,x.z),this.emit("domino"))}this.porter.speed=Math.abs(o),this.porter.state=Math.abs(o)>.2?"walk":"idle",this.porter.pose(t);let a=this.porter.J;a.shL.rotation.x=a.shR.rotation.x=-.72,a.elL.rotation.x=a.elR.rotation.x=-.45,a.shL.rotation.z=.12,a.shR.rotation.z=-.12,a.wrL.rotation.x=a.wrR.rotation.x=.35,a.spine.rotation.x=.18+Math.min(.25,Math.abs(o)*.04),this.cam!=="fp"&&(this.eject||this.patient.pose(t))}randomCellNear(t,[e,n],s){for(let r=0;r<12;r++){let o=e+Math.round((Math.random()-.5)*2*s),a=n+Math.round((Math.random()-.5)*2*s);if(o>0&&a>0&&o<t.W&&a<t.H&&t.nav.pass[a*t.W+o]&&t.nav.dist[a*t.W+o]>=1&&!"DdlL".includes(t.at(o,a)))return[o,a]}return null}bubble(t,e){t.bubbleT>0||(t.bubbleT=2.2,this.emit("bubble",{who:t,text:e}))}updateDoors(t){}openDoor(t){t.hold=4.5,this.emit("dooropen")}updateLift(t,e){let n=this.lift;if(!n)return;let s=this.bed,r=m=>this.floors[m].liftDoor;n.t+=t;let o=this.liftCell(),[a,l]=tn(o[0],o[1]),c=r(this.fi),u=c?c.axisZ?[(c.a0+c.a1)/2,c.line]:[c.line,(c.a0+c.a1)/2]:[a,l],h=Math.hypot(s.x-u[0],s.z-u[1]),d=this.fi;n.state==="idle"&&n.car!==this.fi&&this.needUp()&&((this.mode==="solo"||this.autoNav)&&h<9||h<2.4||n.called)&&this.callLift();let f=()=>{let m=n.x0*ce+.15,x=(n.x1+1)*ce-.15,g=n.z0*ce+.15,p=(n.z1+1)*ce-.15;for(let y=0;y<3;y++){let[_,v]=s.circle(y);if(_<m||_>x||v<g||v>p)return!1}return!0};switch(n.state){case"moving":n.t>3&&(n.car=n.target,n.state="opening",n.t=0,this.emit("ding"));break;case"opening":n.open=Math.min(1,n.t/1.1),n.open>=1&&(n.state="open",n.t=0);break;case"open":{if(!n.gagDone&&n.car===this.fi&&h<4.5&&h>1.6&&Math.abs(s.speed())>.8){n.gagDone=!0,n.state="closing",n.t=0,n.reopen=!0,this.say("nurse","Hold the lift! HOLD THE LIFT!","gag"),this.emit("liftgag");break}if(n.car===this.fi&&f()&&this.needUp()&&n.t>.6){n.state="closing",n.t=0,n.ride=1,this.emit("liftride"),this.say("nurse","In! Floor two, please.","line");break}n.t>7&&!f()&&(n.state="closing",n.t=0);break}case"closing":{if(n.open=Math.max(0,1-n.t/1),n.ride===0&&c&&n.car===this.fi&&h<1.25&&n.open>.05){n.state="opening",n.t=n.open*1.1,this.emit("bonk");break}n.open<=0&&(n.ride?(n.state="riding",n.t=0,this.emit("liftmove")):n.reopen?(n.reopen=!1,n.state="reopenWait",n.t=0):n.state="idle");break}case"reopenWait":n.t>2.2&&(n.state="opening",n.t=0,this.emit("ding"),this.say("nurse","Phew. Thank you, lift.","line"));break;case"riding":{if(n.t>2.6){let m=this.L.goalFloor;this.floors[this.fi].group.visible=!1,this.fi=m,this.floors[m].group.visible=!0,n.car=m,n.ride=0,n.state="opening",n.t=0,this.emit("ding"),this.emit("arrive",{floor:m}),this.nav.route=null,this.nav.called.clear(),this.say("nurse","Floor two! Out, out, out!","line")}break}}this.floors.forEach((m,x)=>{let g=m.liftDoor;if(!g)return;let p=n.car===x&&(n.state==="opening"||n.state==="open"||n.state==="closing")?n.open:0;au(g,p),g.ind.material.emissiveIntensity=n.car===x?2.5:n.state==="moving"?1.2+Math.sin(this.t*8):.3})}callLift(){let t=this.lift;if(t){if(t.car===this.fi&&t.state==="idle"){t.state="opening",t.t=0,this.emit("ding");return}t.state==="idle"&&t.car!==this.fi&&(t.state="moving",t.t=0,t.target=this.fi,this.emit("liftcall"),this.mode==="solo"&&this.say("nurse","I've pressed the button. Lifts are straight ahead!","line")),t.called=!1}}hurt(t){this.shift||this.esc||this.state!=="play"||!(t>0)||this.test&&this.test.ouch==="off"||(this.ouch=Math.min(100,this.ouch+t),this.emit("ouch",{v:this.ouch,add:t}),this.ouch>=100&&this.faint())}faint(){this.state="finish",this.finT=0,this.result={fainted:!0,time:this.time,par:this.par,stars:0,ouch:100,stats:{...this.stats},chaos:this.chaos.pts,chaosPar:this.chaosPar,chaosStars:0,maxChain:this.chaos.maxChain},this.emit("finish",this.result),this.say("patient","I think I will just... lie down... more...","ouch"),this.say("nurse",`Oh no, ${this.L.patient} has fainted! Gently next time, Mo.`,"finish")}doTwist(){let t=this.twist;t.done=!0;let e=this.L,[n,s,r,o]=t.box;this.goal=this.findCells(t.floor,"G").filter(([l,c])=>l>=n&&l<=r&&c>=s&&c<=o),this.goal.length||(this.goal=[t.cell]),this.goalSet=new Set(this.goal.map(l=>l.join(","))),this.goalCell=this.finalCell=t.cell,this.beacon&&this.placeBeacon(),t.lab&&(t.lab[2]=e.dest,t.lab[3]="new location"),this.goalLab&&(this.goalLab[3]="MOVED");let a=this.nav;a.route=null,a.routeT=0,a.called.clear(),a.near=!1,this.say("nurse",t.line||`Change of plan! ${e.dest} has moved. New room on the map!`,"twist"),this.emit("twist",{line:t.line,dest:e.dest}),this.slow=Math.max(this.slow,.5)}openings(t=12,e){let n=this.bed,s=this.solidFn(this.fi),[r,o]=n.fwd(),[a,l]=n.right(),c=(g,p)=>s(Math.floor(g/ce),Math.floor(p/ce))===0,u=(g,p,y,_,v)=>{let b=0;for(;b<v;)if(b+=.3,!c(g+y*b,p+_*b))return b;return v},h=[],d={"-1":null,1:null},f=e?e[0]:n.x,m=e?e[1]:n.z,x={"-1":Math.min(2.6,u(f,m,-a,-l,4)),1:Math.min(2.6,u(f,m,a,l,4))};for(let g=.4;g<=t;g+=.4){let p=f+r*g,y=m+o*g;if(!c(p,y)){for(let _ of["-1","1"])d[_]&&(h.push(d[_]),d[_]=null);break}for(let _ of[-1,1]){let v=String(_);u(p,y,a*_,l*_,6.5)>Math.max(3.4,x[v]+1.4)?d[v]?d[v].s1=g:d[v]={side:_,s0:g,s1:g}:d[v]&&(h.push(d[v]),d[v]=null)}}for(let g of["-1","1"])d[g]&&(d[g].open=!0,h.push(d[g]));return h.filter(g=>g.s1-g.s0>=1.6||g.open).sort((g,p)=>g.s0-p.s0)}startEject(t){this.hurt(10),this.eject={t:0,T:1.5,h:1.3+Math.min(1,t/8)*.8},this.ejectCool=9,this.stats.flips++,this.slow=2.2,this.addChaos("flip",400),this.showFull(!0),this.cam="eject",this.patient.state="flail",this.emit("eject"),this.say("patient",["Wheeeee!","AAAAAH!","Not the leg!","Wahey!"][Math.random()*4|0],"ouch")}updateEject(t){let e=this.eject;if(!e)return;e.t+=t;let n=Math.min(1,e.t/e.T),s=4*e.h*n*(1-n),r=this.hipSeat();this.pivot.position.set(r[0],r[1]+s,r[2]+Math.sin(n*Math.PI)*.2);let o=2*Math.PI*(n<.08?0:Math.min(1,(n-.08)/.85))**1.1;this.pivot.rotation.set(-o,0,Math.sin(n*Math.PI)*.4),this.patient.state=n<.9?"flail":"recline",this.patient.pose(t),n>=1&&(this.eject=null,this.setPatientLying(),this.showFull(!1),this.cam="fp",this.emit("land"),this.addChaos("land",200),this.view.wob.v+=6,this.say("nurse",`${this.L.patient} sticks the landing! Keep going!`,"line"),this.slow=0)}spawn(t,e,n,s,r,o,a){this.particles.length>400||this.particles.push({kind:t,x:e,y:n,z:s,vx:r,vy:o,vz:a,life:t==="confetti"?7:6,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,sp:(Math.random()-.5)*12,c:Math.random()*6|0})}spawnBurst(t,e,n,s,r,o=[0,0]){for(let a=0;a<r;a++)this.spawn(t,e+(Math.random()-.5)*.8,n+Math.random()*.6,s+(Math.random()-.5)*.8,o[0]*(.4+Math.random()*.8)+(Math.random()-.5)*5,1+Math.random()*4,o[1]*(.4+Math.random()*.8)+(Math.random()-.5)*5)}updateParticles(t){for(let e of this.particles){let n=e.kind==="hair"?1.5:2.6;e.vx*=Math.exp(-n*t),e.vz*=Math.exp(-n*t),e.y>.01?(e.vy-=9.8*t*(e.kind==="hair"?.6:.16),e.vy*=Math.exp(-1.2*t),e.vx+=Math.sin(this.t*3+e.rx)*t*1.5,e.rx+=e.sp*t,e.ry+=e.sp*.7*t):(e.vx=e.vz=e.vy=0,e.y=.005,e.rx=Math.PI/2,e.ry=0),e.x+=e.vx*t,e.y=Math.max(.005,e.y+e.vy*t),e.z+=e.vz*t,e.life-=t}this.particles=this.particles.filter(e=>e.life>0)}weddingTrigger(){if(!(!this.wedding||this.wedding.triggered||this.L.chapelGoal)){this.wedding.triggered=!0,this.emit("wedding");for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest)&&(t.p.state="gasp",t.gaspT=1.4);this.say("nurse","Wrong room! WRONG ROOM! Sorry! Congratulations!","gag"),setTimeout?.call,this.weddingCheerAt=this.t+1.6}}weddingCheer(){for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest||t.role==="bride"||t.role==="groom")&&(t.p.state="cheer",t.base=t.base==="sit"?"sit":"cheer");this.emit("cheer")}targetFloor(){let t=this.stops&&this.stops[this.stopI];return t?t.fi:this.L.goalFloor}needUp(){return!!this.lift&&this.fi!==this.targetFloor()}target(){if(this.needUp())return this.liftCell();let t=this.stops&&this.stops[this.stopI];return t?t.cell:this.goalCell}navigatorTrack(t){let e=this.nav,n=this.bed,s=this.F;e.routeT-=t;let r=Math.floor(n.x/ce),o=Math.floor(n.z/ce);if(e.routeT<=0||!e.route){e.routeT=.35;let[m,x]=this.target(),g=r,p=o;if(!s.nav.pass[p*s.W+g]){let y=null;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++)if(s.nav.pass[(o+_)*s.W+r+v]){let b=Math.hypot(v,_);(!y||b<y[0])&&(y=[b,r+v,o+_])}y&&(g=y[1],p=y[2])}e.route=s.nav.path(g,p,m,x)}let a=e.route;if(!a||a.length<2){e.next=null;return}let l=Math.min(a.length-1,3),[c,u]=tn(a[l][0],a[l][1]),[h,d]=n.fwd(),f=Qe(Math.atan2(c-n.x,-(u-n.z))-n.h);e.arrow=f,e.next=[c,u],e.distLeft=a.length*ce,this.wedding&&!this.wedding.triggered&&this.fi!==void 0&&this.L.floors[this.fi].grid[o]?.[r]===","&&this.F.weddingSet&&this.nearArch(r,o)&&this.weddingTrigger(),this.weddingCheerAt&&this.t>this.weddingCheerAt&&(this.weddingCheerAt=0,this.weddingCheer())}nearArch(t,e){let n=this.L.floors[this.fi].grid;for(let s=-9;s<=9;s++)for(let r=-9;r<=9;r++)if(n[e+s]?.[t+r]==="A")return!0;return!1}navigatorAI(t){let e=this.nav,n=this.bed,s=e.route;if(!s)return;let[r,o]=n.fwd(),a=n.speed(),l=this.F;for(let y of e.pending)y.t-=t;let c=e.pending.filter(y=>y.t<=0);e.pending=e.pending.filter(y=>y.t>0),c.forEach(y=>y.fn());let u=null,h=Math.atan2(r,-o),d=(y,_)=>Math.atan2(_[0]-y[0],-(_[1]-y[1])),f=y=>[s[y+1][0]-s[y][0],s[y+1][1]-s[y][1]],m=y=>{let _=f(y),v=_[0]&&_[1]?5:3;if(y+v>=s.length)return null;for(let b=1;b<v;b++){let E=f(y+b);if(E[0]!==_[0]||E[1]!==_[1])return null}return _},x=Math.round(h/(Math.PI/2))*(Math.PI/2),g=[Math.round(Math.sin(x)),Math.round(-Math.cos(x))],p=0;for(let y=p+1;y<s.length-3;y++){let _=f(y);if(_[0]===g[0]&&_[1]===g[1])continue;let v=y;for(;v<s.length-3&&!m(v);)v++;let b=m(v)||f(Math.min(s.length-2,v)),E=s[y],[S,A]=tn(E[0],E[1]),M=Math.hypot(S-n.x,A-n.z);if(M>15)break;let w=mt=>Math.atan2(mt[0],-mt[1]),R=Qe(w(b)-w(g));if(Math.abs(R)<.3){g=b,y=v;continue}let D=s[v],F=Math.round(D[0]/4)+","+Math.round(D[1]/4)+","+b.join("")+","+this.fi;if(e.called.has(F)){g=b,y=v;continue}if(M<.9){g=b,y=v;continue}let q=Qe(w(b)-h);if(this.t-(e.uturnT??-9)<3.5&&Math.abs(Qe(h-x))>.5)break;let U=Math.abs(q)>2.6?"u":Math.abs(R)<1?"slight":Math.abs(R)<1.9?"":"hard";if(U==="")for(let mt=y;mt<=Math.min(s.length-1,v+2);mt++){let Mt=l.at(s[mt][0],s[mt][1]);if(Mt==="D"||Mt==="d"||Mt==="l"){U="hard";break}}let H=(U==="u"?R:q)>0?"right":"left",[j,k]=tn(D[0],D[1]),ut=(j-n.x)*r+(k-n.z)*o;u={key:F,dir:U==="u"?"uturn":U+H,side:H,d:M,c:E,sK:ut};break}if(u&&!e.called.has(u.key)&&Math.min(u.d+2,u.sK)<6+Math.max(0,a)*1.3)if(u.dir==="uturn"||u.dir.startsWith("slight")?null:this.openings(Math.min(14,u.sK)).find(_=>_.side===(u.side==="right"?1:-1)&&_.s1<u.sK-2.2&&!_.open&&(u.dir.startsWith("hard")||_.s1-_.s0>=2.9)))a>4.2&&e.slowKey!==u.key&&(e.slowKey=u.key,this.navCall("slow",!1,0,"Slow down, it's the next one!"));else{e.called.add(u.key),e.calls=(e.calls||0)+1;let _=(this.L.gags||[]).some(A=>A.floor===this.fi&&Math.hypot(A.x-u.c[0],A.z-u.c[1])<6),v=ae(Math.max(0,a)/7,0,1),b=u.dir==="uturn"?0:.1+this.panic*.25+v*.12+(this.shift?Math.min(.15,this.shift.saved*.03):0)+(_?.45:0);this.L.hint&&e.calls<5&&(b=0);let E=this.t-(e.lastMix??-99)>8&&u.d>2.6,S=this.test;S&&(S.mix==="off"&&(b=0),S.mix==="always"&&(b=u.dir==="uturn"?0:1,E=this.t-(e.lastMix??-99)>1.6&&u.d>2.2),S.forceMix&&u.d>2.2&&u.dir!=="uturn"&&(S.forceMix=!1,b=1,E=!0)),E&&Math.random()<(S&&b>=1?1:Math.min(.85,b))?this.mixup(u):this.navCall(u.dir,!1,u.d)}if(!u&&this.t-e.lastCall>3&&Math.abs(n.w)<.3){let y=Math.abs(n.w)<.3?this.openings(9).find(_=>_.s0>1.5&&_.s1-_.s0>=2.8&&!_.open):null;if(y){let[_,v]=[n.x+r*y.s0,n.z+o*y.s0],b="s"+Math.round(_/ce/4)+","+Math.round(v/ce/4);!e.called.has(b)&&s.length>8&&(e.called.add(b),this.navCall("straight"))}}if(this.t-(e.slowT??-9)>7){let y=!1,_=0;for(let v=1;v<Math.min(s.length,9);v++){let[b,E]=s[v];l.wet&&l.wet.has(b+","+E)&&(y=!0)}for(let v of l.people)if(!v.p.rag)for(let b=2;b<Math.min(s.length,8);b+=2){let[E,S]=tn(s[b][0],s[b][1]);if(Math.hypot(v.x-E,v.z-S)<1.6){_++;break}}(y||_>=3)&&a>3&&(e.slowT=this.t,this.navCall("slow",!1,0,y?["Wet floor! Slow!","Puddle ahead, easy!","Slippy bit, slow down!"][Math.random()*3|0]:["People! Slow down!","Crowd ahead, easy!","Mind the people!"][Math.random()*3|0]))}if(s.length>2){let[y,_]=tn(s[Math.min(2,s.length-1)][0],s[Math.min(2,s.length-1)][1]),v=y-n.x,b=_-n.z,E=Math.hypot(v,b)||1,S=(v*r+b*o)/E;e.wrongT=S<-.2&&a>.5?e.wrongT+t:0,e.wrongT>1.2&&this.t-e.lastCall>3&&(e.wrongT=0,this.navCall("uturn",!1,0,["Wrong way! Turn round!","Other way, Mo! U-turn!","Where are you going?! Turn round!"][Math.random()*3|0]))}if(e.stuckT=Math.abs(a)<.25&&this.state==="play"?e.stuckT+t:0,e.stuckT>2.5&&this.t-e.lastCall>3&&s.length>3){e.stuckT=0;let y=s[Math.min(s.length-1,4)],[_,v]=tn(y[0],y[1]),b=Qe(Math.atan2(_-n.x,-(v-n.z))-Math.atan2(r,-o));Math.abs(b)>2?this.navCall("uturn",!1,0,["Back up and turn round, love.","Other way! Turn round!"][Math.random()*2|0]):Math.abs(b)>.5?this.navCall(b>0?"right":"left"):this.navCall("straight",!1,0,"Straight ahead, love. Go!")}e.distLeft<9&&!e.near&&this.fi===this.targetFloor()&&(!this.stops||this.stopI>=this.stops.length)&&(e.near=!0,this.say("nurse",`There's ${this.L.dest}! In you go!`,"line"))}mixup(t){let e=this.nav;e.mixes=(e.mixes||0)+1,e.lastMix=this.t;let n=t.side==="left"?"right":"left",s=t.dir.replace(t.side,n),r=["Erm\u2026 go\u2026","Ooh, it's\u2026 ","Hang on, it's\u2026","Wait, wait\u2026"][Math.random()*4|0];this.say("nurse",r,"tell"),this.emit("tell"),e.pending.push({t:.42,fn:()=>this.navCall(s,!0)});let o=t.side,a=n,l=[`No! MY ${a}! YOUR ${o.toUpperCase()}!`,`${o.toUpperCase()}! The other ${o}! Sorry!`,`Not that ${a}! ${o.toUpperCase()}!`,`Oh, my other ${o}! ${o.toUpperCase()}!`][Math.random()*4|0];e.pending.push({t:1.25,fn:()=>{this.say("nurse",l,"gag",{dir:t.dir}),this.setCmd(t.dir),this.emit("call",{dir:t.dir,gag:!0})}})}navCall(t,e=!1,n=4,s){let r=e0[t]||e0.straight,o=s||(e?r[0]:r[Math.random()*r.length|0]);this.nav.lastCall=this.t,t==="uturn"&&(this.nav.uturnT=this.t),this.setCmd(t),this.say("nurse",o,"call",{dir:t}),this.emit("call",{dir:t,gag:e})}setCmd(t){this.nav.cmd={dir:t,t:this.t,id:(this.nav.cmd?.id||0)+1}}ping(t,e){this.pings.push({x:t,z:e,t:0,fi:this.fi}),this.emit("ping")}patientChatter(t){if(this.chatT=(this.chatT??9)-t,this.chatT<=0&&this.state==="play"){this.chatT=14+Math.random()*10;let e=__[this.L.feature];this.say("patient",e[Math.random()*e.length|0],"chat")}}syncBed(t){let e=this.bed,n=this.bedObj;n.position.set(e.x,0,e.z),n.rotation.set(0,Math.PI-e.h,0);let s=e.speed(),[r,o]=e.right(),a=e.vx*r+e.vz*o;for(let h of n.userData.casters){let d=Math.atan2(-a-e.w*h.piv.position.z,Math.abs(s)>.05?s:.05)*.9;h.yaw=An(h.yaw,Math.abs(s)+Math.abs(a)>.1?d:h.yaw,8,t),h.piv.rotation.y=-h.yaw,h.wh.rotation.x+=s*t/.075}let l=n.userData.iv;l&&(this.ivA=this.ivA||0,this.ivV=(this.ivV||0)+(-this.ivA*30-this.ivV*2)*t-(s-(this.lastSp??s))*.8,this.ivA+=this.ivV*t,l.rotation.x=this.ivA,l.rotation.z=e.w*.15);let c=t>0?(s-(this.lastSp??s))/t:0;this.lastSp=s,this.accel=c,this.view.scare=Math.max(0,(this.view.scare||0)-t*.8);let u=Math.max(this.view.scare,ae((Math.abs(s)-4)/3,0,1),ae(Math.abs(e.w)-1.2,0,1));this.view.update(t,{speed:s,lat:a+e.w*s*.3,bump:0,scared:u,speedDelta:c*t})}};function Uu(i,t){let e=i.ap||(i.ap={stuck:0,rev:0}),n=i.nav,s=i.bed.speed();if(e.rev>0)return e.rev-=t,{thr:-1,steer:-Math.sign(n.arrow||1)};let r=n.arrow||0;e.stuck=Math.abs(s)<.3&&i.state==="play"&&!(i.lift&&(i.lift.ride||i.lift.state==="moving"||i.lift.state==="opening"||i.lift.state==="reopenWait"))?e.stuck+t:0,e.stuck>1.6&&(e.stuck=0,e.rev=.9);let a=i.lift&&i.needUp()&&i.lift.car!==i.fi&&(n.distLeft??99)<7?0:Math.abs(r)<.5?1:Math.abs(r)<1.2?.45:.1;return i.esc&&i.esc.grab.length?(e.wt=(e.wt||0)+t,{thr:1,steer:Math.sin(e.wt*28)>0?1:-1,sprint:!0,action:e.wt%2<t}):{thr:a,steer:Math.max(-1,Math.min(1,r*2.4)),sprint:!1}}function Fu(i,t){let e=i.fc||(i.fc={id:0,mode:"cruise",slowT:0,stopT:0,rev:0,stuck:0,askT:-9,seekT:0}),n=i.bed,s=n.speed(),r=i.nav,o=i.solidFn(i.fi),a=(U,H)=>o(Math.floor(U/ce),Math.floor(H/ce))===0,l=(U,H)=>{let j=Math.sin(U),k=-Math.cos(U),ut=0;for(;ut<H;)if(ut+=.3,!a(n.x+j*ut,n.z+k*ut))return ut;return H},c=U=>{i.t-e.askT>3.5&&(e.askT=i.t,i.say("porter",U,"line"))};if(i.state!=="play")return{thr:0,steer:0};if(i.esc&&i.esc.grab.length)return e.wt=(e.wt||0)+t,{thr:1,steer:Math.sin(e.wt*28)>0?1:-1,sprint:!0};let u=r.cmd;if(u&&u.id!==e.id&&e.mode==="uturn"&&!["uturn","slow","stop","straight"].includes(u.dir)&&(e.id=u.id,e.queued=u,u=null),e.mode==="cruise"&&e.queued&&(u=e.queued,e.queued=null,e.id=-1),u&&u.id!==e.id){e.id=u.id;let U=u.dir;if(U==="slow")e.slowT=4;else if(U==="stop")e.stopT=2.2;else if(U==="straight")e.mode!=="turn"&&(e.mode="cruise");else if(U==="uturn")e.mode="uturn",e.target=n.h+Math.PI,e.uside=l(n.h+1.2,6)>=l(n.h-1.2,6)?1:-1,e.ut=0;else{let H=U.includes("left")?-1:1;if(U.startsWith("slight")){let j=l(n.h-Math.PI/2,3.2),k=l(n.h+Math.PI/2,3.2);j<3.2&&k<3.2?(e.lane=H,e.laneT=2):(e.mode="veer",e.target=n.h+H*.45,e.veerT=1)}else e.mode="seek",e.side=H,e.hard=U.startsWith("hard"),e.seekT=0,e.at=null}e.stopT=U==="stop"?2.2:0}if(e.slowT-=t,e.stopT-=t,e.rev>0)return e.rev-=t,{thr:-1,steer:-e.revSteer};let h=1,d=0,f=l(n.h,10),m=Math.PI/2,x=U=>Math.round(U/m)*m;e.hold==null&&(e.hold=x(n.h));let g=l(n.h-m,3.2),p=l(n.h+m,3.2),y=g<3.2&&p<3.2;y&&Math.abs(Qe(x(e.hold)-e.hold))<.6&&(e.hold=x(e.hold));let _=e.hold;if(l(e.hold,10)<4.5){let U=0,H=-1e9;for(let j=-.6;j<=.601;j+=.15){let k=l(e.hold+j,8),ut=Math.min(k,7)-2.5*Math.abs(j);ut>H&&(H=ut,U=j)}_=e.hold+U}e.laneT=(e.laneT||0)-t;let b=y?ae((p-g+(e.laneT>0?e.lane*1.2:0))*.28,-.35,.35):0,E=ae(Qe(_+b-n.h)*1.7-n.w*.35,-1,1),S=l(_,10)<2.2,A=i.target(),[M,w]=tn(A[0],A[1]),R=Math.hypot(M-n.x,w-n.z),D=Qe(Math.atan2(M-n.x,-(w-n.z))-n.h),F=R<8&&(r.distLeft??99)<11&&r.route&&r.route.length>1,q=i.needUp()&&i.lift&&!(i.lift.car===i.fi&&(i.lift.state==="open"||i.lift.state==="opening"))&&R<7;if(q)h=s>.3?-.6:0,d=E;else if(F&&e.mode!=="uturn"){let U=r.arrow||0;d=ae(U*2.4-n.w*.2,-1,1),h=Math.abs(U)<.5?.7:Math.abs(U)<1.2?.4:.15,s>2.6&&(h=Math.min(h,-.3)),e.mode="cruise",e.hold=x(n.h)}else if(e.mode==="turn"||e.mode==="veer"){let U=Qe(e.target-n.h);d=ae(U*2.6-n.w*.2,-1,1),h=e.mode==="veer"?.8:e.hard?.45:.6,e.mode==="veer"?(e.veerT-=t,e.veerT<=0&&(e.mode="cruise",e.hold=e.target)):Math.abs(U)<.22&&(e.mode="cruise",e.hold=x(e.target))}else if(e.mode==="uturn"){e.ut+=t;let U=Qe(e.target-n.h);l(n.h,3)<1.5&&s>=-.2&&(e.rev=1,e.revSteer=-e.uside),d=e.uside,h=.45,(Math.abs(U)<.35||e.ut>9)&&(e.mode="cruise",e.hold=x(n.h))}else{if(d=E,e.mode==="seek"){e.seekT+=t;let[U,H]=n.fwd();if(!e.at||e.atRough&&i.t-e.atT>.4){let j=i.openings(9).filter(k=>k.side===e.side&&k.s1>.2&&(e.hard||k.open||k.s1-k.s0>=2.9))[0];if(j){let k=j.s0>.5?j.open?j.s0+1.8:(j.s0+j.s1)/2:j.open?.8:Math.max(.8,j.s1-1.8);e.at=[n.x+U*k,n.z+H*k],e.atRough=j.open,e.atT=i.t}}if(e.at){let j=(e.at[0]-n.x)*U+(e.at[1]-n.z)*H,k=e.hard?2:3;j<7&&(h=s>k?-.8:.7),j<=(e.hard?.6:1)&&(e.mode="turn",e.target=x(n.h)+e.side*m,e.at=null)}else l(n.h,4)<2.4&&(e.mode="turn",e.target=x(n.h)+e.side*m);e.seekT>8&&(e.mode="cruise",c(e.side<0?"I don't see a left!":"I don't see a right!"))}S&&e.mode==="cruise"&&(h=s>.3?-.8:0,c(["Which way?!","Left or right?","Dead end! Where now?"][Math.random()*3|0]))}return e.slowT>0&&s>3&&(h=Math.min(h,-.3)),e.stopT>0&&(h=s>.2?-1:0),f<3.5&&s>3&&e.mode==="cruise"&&(h=Math.min(h,-.4)),s>5.2&&(h=Math.min(h,0)),e.stuck=Math.abs(s)<.3&&h>.2&&!q?e.stuck+t:0,e.mode==="cruise"&&S&&(e.stuck=0),e.stuck>1.4&&(e.stuck=0,e.rev=.8,e.revSteer=d||1),{thr:h,steer:d,sprint:!1}}var Lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},M_=new Cs(-1,1,1,-1,0,1),zu=class extends ve{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},b_=new zu,hs=class{constructor(t){this._mesh=new Y(b_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,M_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Dr=class extends kn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hi.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo=class extends kn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fc=class extends kn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var pc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dr(Lr),this.copyPass.material.blending=si,this.clock=new Co}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qo!==void 0&&(o instanceof qo?n=!0:o instanceof fc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mc=class extends kn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var o0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Nr=class i extends kn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,o,{type:Mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Ze(r,o,{type:Mn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Ze(r,o,{type:Mn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=o0;this.highPassUniforms=Hi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hi.clone(Lr.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader,blending:gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new He({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Nr.BlurDirectionX=new ct(1,0);Nr.BlurDirectionY=new ct(0,1);var Yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gc=class extends kn{constructor(){super(),this.uniforms=Hi.clone(Yo.uniforms),this.material=new To({name:Yo.name,uniforms:this.uniforms,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader}),this._fsQuad=new hs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ki?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===al&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xc=class extends fi{constructor(){super();let t=new Me;t.deleteAttribute("uv");let e=new Zt({side:Je}),n=new Zt,s=new Rs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Y(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new dn(t,n,6),a=new Pe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Y(t,Ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Y(t,Ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Y(t,Ur(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Y(t,Ur(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Y(t,Ur(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(t,Ur(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ur(i){return new Ao({color:0,emissive:16777215,emissiveIntensity:i})}var E_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uAb:{value:0},uSlow:{value:0},uFade:{value:0},uFlash:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uVig, uAb, uSlow, uFade, uFlash; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime) * 43758.5453); }
  void main(){ vec2 c = vUv - 0.5; float r = dot(c,c);
    vec2 off = c * uAb * 0.018 * (0.3 + r * 3.0);
    vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
    float l = dot(col, vec3(0.299,0.587,0.114)); col = mix(col, vec3(l) * vec3(1.04,1.0,0.94) + (col - vec3(l)) * 0.35, uSlow * 0.55);
    col = pow(max(col, vec3(0.0)), vec3(1.07)) * vec3(1.07, 1.02, 0.95); // warm, a touch more contrast
    col *= 1.0 - uVig * smoothstep(0.08, 0.55, r) - uSlow * 0.25 * smoothstep(0.05, 0.4, r);
    col += (h(vUv * 913.0) - 0.5) * 0.018;
    col = mix(col, vec3(0.0), uFade); col += uFlash;
    gl_FragColor = vec4(col, 1.0); }`},vc=class{constructor(t){let e=new Bs({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:location.search.includes("test")});e.outputColorSpace=me,e.toneMapping=ki,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Za,this.r=e,this.scene=new fi,this.camera=new Ve(74,1,.05,180),this.quality=2,this.dpr=Math.min(window.devicePixelRatio||1,1.75);let n=new Ar(e);this.scene.environment=n.fromScene(new xc,.04).texture,this.scene.environmentIntensity=.55;let s=new He({side:Je,depthWrite:!1,uniforms:{sunDir:{value:new N},uNight:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vD; uniform vec3 sunDir; uniform float uNight; void main(){ float y = max(vD.y, -0.2); vec3 top = vec3(0.18,0.42,0.86), hor = vec3(0.78,0.88,0.97);
        vec3 c = mix(hor, top, pow(max(y,0.0), 0.55)); float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0,0.9,0.7) * (pow(s, 700.0) * 30.0 + pow(s, 12.0) * 0.35);
        float cl = sin(vD.x*9.0+vD.z*4.0)*sin(vD.z*7.0-vD.x*3.0); c = mix(c, vec3(1.0), smoothstep(0.55,0.95,cl) * smoothstep(0.05,0.25,y) * 0.35); c = mix(c * 1.6, vec3(0.012, 0.018, 0.045) + vec3(0.9, 0.92, 1.0) * pow(s, 900.0) * 6.0, uNight); gl_FragColor = vec4(c, 1.0); }`});this.skyM=s,this.sky=new Y(new fe(150,32,16),s),this.sky.frustumCulled=!1,this.scene.add(this.sky),this.hemi=new ss(15134719,11573888,.95),this.scene.add(this.hemi),this.sun=new rs(16770240,5),this.sunDir=new N(-.55,.62,.42).normalize(),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let r=this.sun.shadow.camera;r.left=r.bottom=-16,r.right=r.top=16,r.near=1,r.far=70,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),s.uniforms.sunDir.value.copy(this.sunDir),this.points=[];for(let c=0;c<7;c++){let u=new Rs(16774374,7,8.5,1.6);u.castShadow=!1,this.scene.add(u),this.points.push(u)}this.refl={rt:new Ze(512,512,{type:Mn}),cam:new Ve,mat:new Kt,on:!0,uniforms:null},this.refl.uniforms={tRefl:{value:this.refl.rt.texture},uReflMat:{value:this.refl.mat},uReflOn:{value:1}};let o=new pc(e,new Ze(1,1,{type:Mn,samples:4}));this.renderPass=new mc(this.scene,this.camera),o.addPass(this.renderPass),this.bloom=new Nr(new ct(256,256),.32,.55,.92),o.addPass(this.bloom),this.fx=new Dr(E_),o.addPass(this.fx),o.addPass(new gc),this.comp=o;let a=new we(.21,.28);this.paper=new dn(a,new Zt({map:yp(),side:ge,roughness:.7}),260),this.paper.frustumCulled=!1,this.paper.castShadow=!0,this.conf=new dn(new we(.05,.08),new Zt({map:_p(),side:ge,roughness:.4,metalness:.3}),300),this.conf.frustumCulled=!1;let l=[16731501,16765503,3919532,5084927,16777215,13073919];for(let c=0;c<300;c++)this.conf.setColorAt(c,new It(l[c%l.length]));this.hair=new dn(new we(.02,.12),new Zt({color:7232074,side:ge,roughness:.6}),120),this.hair.frustumCulled=!1,this.scene.add(this.paper,this.conf,this.hair),this.beacon=new Y(new rn(.45,.45,3,24,1,!0),new vn({color:6091007,transparent:!0,opacity:.35,side:ge,depthWrite:!1,blending:gi})),this.beacon.position.y=1.5,this.beaconRing=new Y(new Ts(.45,.62,32),new vn({color:6091007,transparent:!0,opacity:.8,depthWrite:!1})),this.beaconRing.rotation.x=-Math.PI/2,this.beaconRing.position.y=.02,this.beaconG=new At,this.beaconG.add(this.beacon,this.beaconRing),this.beaconG.visible=!1,this.scene.add(this.beaconG),this.tmp=new Pe,this.ft=[],this.fps=60}patchFloor(t,e=1){if(t.userData.refl)return;t.userData.refl=!0;let n=this.refl.uniforms;t.onBeforeCompile=s=>{Object.assign(s.uniforms,n,{uReflK:{value:e}}),s.vertexShader=`uniform mat4 uReflMat; varying vec4 vReflUv;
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"refl"+e,t.needsUpdate=!0}buildOutside(t){this.outside&&(this.scene.remove(this.outside),Vi(this.outside));let e=new At,n=t.floors[0],s=n.W*1.2,r=n.H*1.2,o=new Y(new we(400,400),t.M.grass);o.rotation.x=-Math.PI/2,o.position.set(s/2,-.05,r/2),o.receiveShadow=!0;let a=o.material;a.map&&(a.map.repeat.set(80,80),a.map.wrapS=a.map.wrapT=xn),e.add(o);let l=new Y(new we(s+8,3),new Zt({color:13616821,roughness:.9}));l.rotation.x=-Math.PI/2,l.position.set(s/2,-.03,-2.5),e.add(l);let c=De(t.L.id*3+1);for(let h=0;h<46;h++){let d=h%4,f=c(),m,x,g=6+c()*22;d===0?(m=f*s,x=-g):d===1?(m=f*s,x=r+g):d===2?(m=-g,x=f*r):(m=s+g,x=f*r);let p=xu(t.M,h+t.L.id*50);p.position.set(m,0,x),p.scale.setScalar(.9+c()*.7),p.traverse(y=>{y.isMesh&&(y.castShadow=g<12)}),e.add(p)}let u=new Y(new Me(40,14,16),new Zt({color:15261906,roughness:.8}));u.position.set(s+50,7,r/2),e.add(u);for(let h=0;h<8;h++){let d=new Y(new Me(2.4,1.6,.2),new Zt({color:9417932,roughness:.1,metalness:.4}));d.position.set(s+30-.15,3+h%2*4,r/2-6+Math.floor(h/2)*4),d.rotation.y=Math.PI/2,e.add(d)}this.outside=e,this.scene.add(e)}setQuality(t){this.quality=t;let e=this.r,n=[.75,1,this.dpr][t];e.setPixelRatio(n),this.resize(this.w||800,this.h||600,this.vp),this.sun.shadow.mapSize.set(t===2?2048:1024,t===2?2048:1024),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.refl.on=t>0,this.refl.uniforms.uReflOn.value=t>0?1:0,this.bloom.enabled=t>0,this.points.forEach((s,r)=>s.visible=r<[3,5,7][t])}resize(t,e,n){this.w=t,this.h=e,this.vp=n||[0,0,t,e];let[,,s,r]=this.vp;this.r.setSize(t,e,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix();let o=this.r.getPixelRatio();this.comp.setPixelRatio(o),this.comp.setSize(s,r);let a=this.quality===2?.5:.35;this.refl.rt.setSize(Math.max(64,s*o*a|0),Math.max(64,r*o*a|0))}setNight(t){if(this.night=t,this.skyM.uniforms.uNight.value=t?1:0,this.hemi.intensity=t?.11:.95,this.hemi.color.setHex(t?6979512:15134719),this.hemi.groundColor.setHex(t?2761264:11573888),this.sun.intensity=t?.45:5,this.r.toneMappingExposure=t?.9:1,this.sun.color.setHex(t?10466559:16770240),this.scene.environmentIntensity=t?.12:.55,this.points.forEach((e,n)=>e.color.setHex(t?n===0?16732224:12111103:16774374)),this.game){let e=new Set;this.game.root.traverse(n=>{let s=n.material?[].concat(n.material):[];for(let r of s)if(!(e.has(r)||!r.emissive||r.emissiveIntensity===void 0)){if(e.add(r),r.userData.dayEI===void 0){if(!t||r.emissive.r+r.emissive.g+r.emissive.b<=.3)continue;r.userData.dayEI=r.emissiveIntensity}r.emissiveIntensity=r.userData.dayEI*(t?.3:1)}})}}attach(t){this.game&&this.scene.remove(this.game.root),this.game=t,this.scene.add(t.root),this.buildOutside(t),this.setNight(!!t.esc);for(let e of[t.M.vinyl,t.M.clinical,t.M.woodFloor,t.M.liftFloor])this.patchFloor(e,e===t.M.woodFloor?.55:1)}updateLights(t,e){let n=t.bed,s=new N(n.x,0,n.z);this.sun.position.copy(s).addScaledVector(this.sunDir,40),this.sun.target.position.copy(s);let o=t.F.panels.map(a=>[a,(a[0]-e.x)**2+(a[1]-e.z)**2]).sort((a,l)=>a[1]-l[1]);this.points.forEach((a,l)=>{let c=o[l];if(!c){a.intensity=0;return}if(a.position.set(c[0][0],2.75,c[0][1]),a.intensity=7*Math.min(1,Math.max(0,1-(Math.sqrt(c[1])-10)/6)),this.night){let u=performance.now()*.001,h=(c[0][0]*13.1+c[0][1]*7.7)%6.28,d=Math.sin(u*23+h)>.93?.15:.85+.15*Math.sin(u*3+h);a.intensity*=(l===0?.35+.4*Math.max(0,Math.sin(u*5)):.5)*d}})}updateParticles(t){let e=0,n=0,s=0,r=this.tmp;for(let o of t.particles){r.position.set(o.x,o.y,o.z),r.rotation.set(o.rx,o.ry,o.rz);let a=Math.min(1,o.life*2);r.scale.setScalar(a),r.updateMatrix(),o.kind==="paper"&&e<260?this.paper.setMatrixAt(e++,r.matrix):o.kind==="confetti"&&n<300?this.conf.setMatrixAt(n++,r.matrix):o.kind==="hair"&&s<120&&this.hair.setMatrixAt(s++,r.matrix)}this.paper.count=e,this.conf.count=n,this.hair.count=s,this.paper.instanceMatrix.needsUpdate=this.conf.instanceMatrix.needsUpdate=this.hair.instanceMatrix.needsUpdate=!0}renderReflection(t){if(!this.refl.on)return;let e=this.camera,n=this.refl.cam;e.updateMatrixWorld();let s=new N(0,1,0),r=new N().setFromMatrixPosition(e.matrixWorld);if(r.y<=.01)return;let o=new Kt().extractRotation(e.matrixWorld),a=r.clone().negate().reflect(s).negate();a.set(r.x,-r.y,r.z);let l=new N(0,0,-1).applyMatrix4(o).add(r),c=new N(l.x,-l.y,l.z);n.position.copy(a),n.up.set(0,1,0).applyMatrix4(o).reflect(s),n.lookAt(c),n.far=e.far,n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),this.refl.mat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let u=new Wn().setFromNormalAndCoplanarPoint(s,new N(0,0,0));u.applyMatrix4(n.matrixWorldInverse);let h=new ue(u.normal.x,u.normal.y,u.normal.z,u.constant),d=n.projectionMatrix.elements,f=new ue((Math.sign(h.x)+d[8])/d[0],(Math.sign(h.y)+d[9])/d[5],-1,(1+d[10])/d[14]);h.multiplyScalar(2/h.dot(f)),d[2]=h.x,d[6]=h.y,d[10]=h.z+1-.003,d[14]=h.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let m=[];for(let v of t.floors)for(let b of v.floorMeshes)b.visible&&(b.visible=!1,m.push(b));let x=[this.paper,this.conf,this.hair,this.beaconG],g=x.map(v=>v.visible);x.forEach(v=>v.visible=!1);let p=this.r,y=p.getRenderTarget(),_=p.shadowMap.autoUpdate;p.shadowMap.autoUpdate=!1,this.refl.uniforms.uReflOn.value=0,p.setRenderTarget(this.refl.rt),p.clear(),p.render(this.scene,n),p.setRenderTarget(y),this.refl.uniforms.uReflOn.value=1,p.shadowMap.autoUpdate=_,m.forEach(v=>v.visible=!0),x.forEach((v,b)=>v.visible=g[b])}render(t,e){this.updateParticles(t);let n=t.pings.filter(c=>c.fi===t.fi).slice(-1)[0];if(this.beaconG.visible=!!n,n){this.beaconG.position.set(n.x,0,n.z);let c=n.t%1;this.beaconRing.scale.setScalar(1+c*1.5),this.beaconRing.material.opacity=.9*(1-c),this.beacon.material.opacity=.3*Math.min(1,6-n.t)}this.fx.uniforms.uTime.value=performance.now()*.001%100;let s=this.r,[r,o,a,l]=this.vp;this.renderReflection(t),s.setViewport(r,o,a,l),s.setScissor(r,o,a,l),s.setScissorTest(this.vp[2]!==this.w),this.comp.render(e),s.setScissorTest(!1),this.ft.push(e),this.ft.length>90&&this.ft.shift()}};var yc=class{constructor(){this.ctx=null,this.on=!0,this.voice=!0,this.musicOn=!0,this.lastVoice=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=.8,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=.32,this.mus.connect(this.master);let n=e.sampleRate*1.6,s=e.createBuffer(2,n,e.sampleRate);for(let f=0;f<2;f++){let m=s.getChannelData(f);for(let x=0;x<n;x++)m[x]=(Math.random()*2-1)*Math.pow(1-x/n,3.2)}this.verb=e.createConvolver(),this.verb.buffer=s;let r=e.createGain();r.gain.value=.22,this.verb.connect(r),r.connect(this.master),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let f=0;f<o.length;f++)o[f]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=180,l.Q.value=.7;let c=e.createGain();c.gain.value=0,a.connect(l),l.connect(c),c.connect(this.sfx),a.start(),this.roll={g:c,f:l};let u=e.createOscillator();u.type="sawtooth",u.frequency.value=60;let h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=200;let d=e.createGain();d.gain.value=.006,u.connect(h),h.connect(d),d.connect(this.sfx),u.start(),this.beat=0,this.nextBeat=e.currentTime+.1,this.song="main"}get t(){return this.ctx?this.ctx.currentTime:0}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}noise(t,e,n,s,r,o="bandpass",a=.3){let l=this.ctx,c=l.createBufferSource();c.buffer=this.noiseBuf;let u=l.createBiquadFilter();u.type=o,u.frequency.value=n,u.Q.value=s;let h=l.createGain();if(c.connect(u),u.connect(h),h.connect(this.sfx),a){let d=l.createGain();d.gain.value=a,h.connect(d),d.connect(this.verb)}return this.env(h,t,.004,r,e),c.start(t,Math.random()),c.stop(t+e+.1),u}tone(t,e,n,s,r="sine",o=this.sfx,a=0,l=.2){let c=this.ctx,u=c.createOscillator();u.type=r,u.frequency.setValueAtTime(e,t),a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,e*a),t+n);let h=c.createGain();if(u.connect(h),h.connect(o),l){let d=c.createGain();d.gain.value=l,h.connect(d),d.connect(this.verb)}return this.env(h,t,.006,s,n),u.start(t),u.stop(t+n+.05),u}thump(t,e){this.tone(t,110,.25,.5*e,"sine",this.sfx,.4,.1),this.noise(t,.18,900,.8,.35*e,"lowpass")}play(t,e={}){if(!this.ctx||!this.on)return;let n=this.t,s=Math.min(1,(e.power||2)/6);switch(t){case"bump":this.thump(n,.4+s),this.noise(n+.01,.12,3200,2,.12*s);break;case"crash":this.thump(n,.3+s*.6),this.noise(n,.35,e.light>1?2400:1200,1.2,.3+s*.3);for(let r=0;r<3;r++)this.noise(n+.08+r*.07+Math.random()*.05,.08,3e3+Math.random()*3e3,4,.12);break;case"burst":this.thump(n,1.3),this.noise(n,.6,700,.6,.6,"lowpass",.6),this.noise(n+.05,1.4,5200,1.5,.18,"bandpass",.5),this.tone(n,70,.6,.5,"sine",this.sfx,.5);break;case"doorpush":this.noise(n,.25,500,1,.18,"lowpass"),this.tone(n+.02,180,.12,.08,"triangle",this.sfx,.7);break;case"grabbed":this.thump(n,.5),this.noise(n,.12,700,.8,.2);break;case"shaken":this.thump(n,.9),this.noise(n,.25,1800,1,.3);break;case"bedpan":this.noise(n,.08,3e3,.8,.25),this.noise(n+.12,.3,2400,1.2,.35);break;case"domino":this.thump(n,.7),this.noise(n+.08,.18,1200,.9,.25);break;case"hitPerson":this.thump(n,.8),this.noise(n,.2,1500,1,.3);break;case"nudge":this.noise(n,.08,800,1,.12,"lowpass");break;case"ding":this.tone(n,1318.5,1.2,.18,"sine",this.sfx,0,.5),this.tone(n+.28,1046.5,1.6,.18,"sine",this.sfx,0,.5);break;case"bonk":this.tone(n,160,.3,.4,"sine",this.sfx,.5,.2),this.noise(n,.15,2e3,3,.2);break;case"liftmove":this.noise(n,2.4,90,.5,.12,"lowpass",0),this.muzak(n);break;case"scrape":this.noise(n,.5,3800,3,.2,"bandpass",.2);break;case"ping":this.tone(n,1760,.25,.15,"sine"),this.tone(n+.09,2349,.3,.12,"sine");break;case"eject":this.tone(n,300,.9,.18,"triangle",this.sfx,2.4,.4),this.noise(n,.8,1800,.7,.15,"bandpass",.3);break;case"land":this.thump(n,1),this.tone(n,523,.15,.12,"square",this.sfx,1,.1),this.tone(n+.12,784,.3,.12,"square",this.sfx,1,.1);break;case"shout":break;case"go":[523,659,784,1046].forEach((r,o)=>this.tone(n+o*.08,r,.25,.12,"square",this.sfx,1,.2));break;case"count":this.tone(n,660,.15,.15,"square",this.sfx,1,.1);break;case"finish":[523,659,784,1046,784,1046].forEach((r,o)=>this.tone(n+o*.11,r,.35,.13,"square",this.sfx,1,.3));break;case"star":this.tone(n,1568,.4,.14,"triangle",this.sfx,1,.4);break;case"wedding":this.noise(n,.4,1200,2,.4,"bandpass",.2),this.bridal(n+.6);break;case"cheer":for(let r=0;r<26;r++)this.noise(n+Math.random()*1.2,.5+Math.random()*.6,900+Math.random()*1600,6,.06,"bandpass",.5);for(let r=0;r<18;r++)this.noise(n+Math.random()*1.6,.03,2500,1,.12,"highpass",.2);break;case"gasp":for(let r=0;r<8;r++)this.noise(n+Math.random()*.15,.5,1400+Math.random()*900,8,.05,"bandpass",.5);break;case"click":this.tone(n,900,.04,.08,"square",this.sfx,1,0);break}}setRoll(t,e){if(!this.ctx)return;let n=Math.min(1,Math.abs(t)/7);this.roll.g.gain.setTargetAtTime(this.on?n*.32+e*.1:0,this.t,.06),this.roll.f.frequency.setTargetAtTime(140+n*520,this.t,.1)}organ(t,e,n,s=.06){for(let[r,o]of[[1,1],[2,.5],[3,.25],[4,.2],[.5,.35]])this.tone(t,e*r,n,s*o,"sine",this.mus,0,.7)}bridal(t){let e={G4:392,C5:523.25,D5:587.33,B4:493.88,F5:698.46,E5:659.25,A4:440},n=.62,s=[["G4",1],["C5",.75],["C5",.25],["C5",2],["G4",1],["D5",.75],["B4",.25],["C5",2],["G4",1],["C5",.75],["F5",.25],["F5",1],["E5",.75],["D5",.25],["C5",.75],["B4",.25],["C5",.75],["D5",.25],["C5",2]],r=t;for(let[o,a]of s)this.organ(r,e[o],a*n*.95,.05),r+=a*n;for(let[o,a,l]of[[130.8,0,4],[98,4,4],[130.8,8,4],[98,12,3]])this.organ(t+a*n,o,l*n,.035);this.songPause=r}muzak(t){let e=[[220,261.6,329.6,392],[196,246.9,293.7,349.2]];for(let n=0;n<4;n++){let s=e[n%2];for(let r of s)this.tone(t+n*.6,r,.5,.018,"triangle",this.mus,1,.4);this.tone(t+n*.6+.3,s[0]/2,.25,.05,"sine",this.mus,1,.1)}this.songPause=t+2.6}tick(t,e){if(!this.ctx||!this.musicOn||!e)return;let n=this.ctx,s=128,r=60/s/2;for(;this.nextBeat<n.currentTime+.25;){let o=this.nextBeat,a=this.beat;if(this.nextBeat+=r,this.beat++,this.songPause&&o<this.songPause)continue;let l=Math.floor(a/8)%4,c=a%8,h=[261.63,220,174.61,196][l];if(c%4===0&&this.tone(o,120,.18,.5,"sine",this.mus,.35,0),c===4&&this.noise(o,.16,1800,.7,.22,"bandpass",.3),(t>.2||c%2===0)&&this.noise(o,.04,8e3,1,.05+t*.04,"highpass",0),(c===0||c===3||c===6)&&this.tone(o,h/2,.22,.2,"triangle",this.mus,1,0),c===2||c===6)for(let d of[1,1.26,1.5])this.tone(o,h*d,.14,.03,"square",this.mus,1,.3);if(t>.45){let d=[0,2,4,7,9,7,4,2],f=h*2*Math.pow(2,d[(a+l)%8]/12);c%2===1&&this.tone(o,f,.12,.03,"sawtooth",this.mus,1,.3)}}}say(t,e="nurse",n=!1){if(!this.voice||!window.speechSynthesis)return;let s=performance.now();if(!(!n&&s-this.lastVoice<1200)){this.lastVoice=s;try{let r=new SpeechSynthesisUtterance(t.replace(/[A-Z]{2,}/g,c=>c[0]+c.slice(1).toLowerCase())),a=speechSynthesis.getVoices().filter(c=>/^en/i.test(c.lang)),l=e==="nurse"?a.find(c=>/GB|UK|female|Serena|Kate|Libby|Sonia|Martha/i.test(c.name+c.lang)):a.find(c=>/male|Daniel|Arthur|Ryan|George/i.test(c.name));(l||a[0])&&(r.voice=l||a[0]),r.rate=e==="nurse"?n?1.25:1.1:1.05,r.pitch=e==="nurse"?1.15:.9,r.volume=.9,n&&speechSynthesis.cancel(),speechSynthesis.speak(r)}catch{}}}};var lt=i=>document.getElementById(i),be=1.2,Cn={get(i,t){try{let e=localStorage.getItem("lnml_"+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("lnml_"+i,JSON.stringify(t))}catch{}}},_c=Cn.get("best",{}),zr=Cn.get("chaos",{}),Kn=Cn.get("shift",{saved:0,score:0}),Dt=new yc;Dt.on=Cn.get("sound",!0);Dt.voice=Cn.get("voice",!0);var w_=matchMedia("(pointer: coarse)").matches;w_&&document.body.classList.add("touch");var $o=!1,de,ds,$=null,Ae="solo",Xi="loading",Fr=0,jn=!1,ie=!0;var Tc=!1;function Re(i){for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);Xi=i||"play",document.body.classList.toggle("playing",!i),lt("bPause").style.display=i?"none":"",lt("bMap").style.display="none",i&&p0(!1)}var Zu=!1;function p0(i){Zu=i,document.body.classList.toggle("bigmap",i),lt("bMap").textContent=i?"Close map (Tab)":"Map (Tab)",requestAnimationFrame(ed)}var a0=document.querySelector("#loading .bar i");Re("loading");var S_=["floors","wood","walls","materials"],l0=0;setTimeout(()=>{try{de=new vc(lt("c")),cp(de.r.capabilities.getMaxAnisotropy()),ds=Ap(i=>{l0++,a0.style.width=l0/S_.length*70+"%"}),window.addEventListener("resize",kr),kr(),de.setQuality(Cn.get("quality",2)),T_(),a0.style.width="90%",ci(),Re("title"),requestAnimationFrame(w0)}catch(i){let t=lt("err");t.style.display="block",t.textContent+="Startup failed: "+(i.stack||i.message)+`
`}},60);function kr(){if(!de)return;let i=lt("stage"),t=i.clientWidth,e=i.clientHeight;de.resize(t,e),ed()}var Gs,li,Vs,Mc;function T_(){let i=lt("portrait");Gs=new Bs({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Gs.outputColorSpace=me,Gs.toneMapping=ki,Gs.setPixelRatio(1),Vs=new fi,Vs.add(new ss(16777215,8952234,1.6));let t=new rs(16773344,2.4);t.position.set(1,2,2),Vs.add(t);let e=cs(4242,"scrubs");Object.assign(e,{sex:"f",height:1.62,hair:"bun",quirk:"glasses",glasses:!0,hat:!0,scrub:[40,120,160],hairCol:9063210,skin:[.86,.66,.52],age:.5}),li=new wi(ds,e),Vs.add(li.root),li.pose(.016),li.root.updateMatrixWorld(!0);let n=li.J.head.getWorldPosition(new N);Mc=new Ve(30,1,.05,10),Mc.position.set(.12,n.y+.1,.62),Mc.lookAt(0,n.y+.06,0);let s=document.createElement("canvas");s.width=220,s.height=220;let r=new Bs({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});r.outputColorSpace=me,r.toneMapping=ki,window.__cards=Gi.map(o=>{let a=new fi;a.add(new ss(16777215,10070715,1.5));let l=new rs(16773344,2.6);l.position.set(1.5,2.5,2),a.add(l);let c=cs(o.id*13+5,"gown");Object.assign(c,{sex:o.feature==="hair"?"f":"m",skin:o.skin,quirk:"none",glasses:o.feature==="hair",beard:!1,hair:o.feature==="hair"?"beehive":"short",outfit:o.feature==="nose"?"groom":"gown",build:o.feature==="belly"?.9:.5,age:o.age>60?.9:.3}),o.feature==="hair"&&(c.hairCol=7232074);let u=new wi(ds,c);cc(ds,u,o.feature),a.add(u.root),u.state="idle",u.pose(.016);let h=u.J;o.feature==="cast"&&(h.hipR.rotation.x=-1.25,h.shL.rotation.z=.6,h.shR.rotation.z=-.6),o.feature==="thumb"&&(h.shL.rotation.set(-.3,0,2.5),h.elL.rotation.x=-.4),o.feature==="nose"&&(h.shR.rotation.set(-.6,0,-.2),h.elR.rotation.x=-1.4),o.feature==="belly"&&(h.shL.rotation.z=.5,h.shR.rotation.z=-.5),u.root.rotation.y=.45,u.root.updateMatrixWorld(!0);let d=new Nn().setFromObject(u.root),f=d.getCenter(new N),m=d.getSize(new N),x=new Ve(30,1,.1,30),g=Math.max(m.y,m.x*1.1)*.5/Math.tan(15*Math.PI/180)*1.12;return x.position.set(f.x+.25,f.y+.1,f.z+g),x.lookAt(f),r.setClearColor(0,0),r.render(a,x),s.toDataURL("image/png")}),r.dispose()}function A_(i,t){!li||!Gs||(li.mouth=t?Math.max(li.mouth,.35+Math.abs(Math.sin(performance.now()*.025))*.5):li.mouth,li.headYaw=Math.sin(performance.now()*7e-4)*.25,li.pose(i),Gs.setClearColor(12375786,1),Gs.render(Vs,Mc))}var Ac=new Set,Bu=[];addEventListener("keydown",i=>{Ac.add(i.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),(i.code==="Escape"||i.code==="KeyP")&&$&&!ie&&Xi==="play"&&Rc(),Dt.start()});addEventListener("keyup",i=>Ac.delete(i.code));addEventListener("blur",()=>Ac.clear());var Hs={l:0,r:0,g:0,b:0,a:0};for(let[i,t]of[["tl","l"],["tr","r"],["tg","g"],["tb2","b"],["ta","a"]]){let e=lt(i);e.addEventListener("pointerdown",n=>{Hs[t]=1,e.setPointerCapture(n.pointerId),Dt.start()});for(let n of["pointerup","pointercancel"])e.addEventListener(n,()=>Hs[t]=0)}function R_(){let i=r=>Ac.has(r),t=0,e=0,n=i("ShiftLeft")||i("ShiftRight");(i("KeyW")||i("ArrowUp"))&&(t+=1),(i("KeyS")||i("ArrowDown")||i("Space"))&&(t-=1),(i("KeyA")||i("ArrowLeft"))&&(e-=1),(i("KeyD")||i("ArrowRight"))&&(e+=1),t+=Hs.g-Hs.b,e+=Hs.r-Hs.l,Bu=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];for(let r of Bu){let o=r.axes[0]||0;Math.abs(o)>.15&&(e+=o);let a=r.buttons[7]?.value||0,l=r.buttons[6]?.value||0;t+=a-l,r.buttons[0]?.pressed&&(t+=1),r.buttons[1]?.pressed&&(t-=1),(r.buttons[5]?.pressed||r.buttons[10]?.pressed)&&(n=!0),r.buttons[9]?.pressed&&!r._st&&$&&!ie&&Rc(),r._st=r.buttons[9]?.pressed}let s=i("KeyE")||i("KeyQ")||Hs.a;for(let r of Bu)(r.buttons[2]?.pressed||r.buttons[3]?.pressed)&&(s=!0);return{thr:ae(t,-1,1),steer:ae(e,-1,1),sprint:n,action:s}}lt("b1p").onclick=()=>{Dt.start(),Dt.play("click"),Ae="solo",re=null,$s()};lt("b2p").onclick=()=>{Dt.start(),Dt.play("click"),Ae="duo",re=null,$s()};lt("bnav").onclick=()=>{Dt.start(),Dt.play("click"),Ae="nav",re=null,$s()};lt("bhow").onclick=()=>{Dt.start(),Re("how")};lt("bhowok").onclick=()=>Re("title");lt("bback").onclick=()=>Re("title");lt("besc").onclick=()=>{Dt.start(),Dt.play("click"),y0()};lt("bshift").onclick=()=>{Dt.start(),Dt.play("click"),Ae="solo",re=null,Hr()};var re=null,Ye={level:0,patient:-1,mix:"normal",clock:"run"};function bc(i,t,e){for(let n of lt(i).querySelectorAll("button"))n.classList.toggle("on",n.dataset.v===String(t)),n.onclick=()=>{Dt.play("click"),e(n.dataset.v),bc(i,n.dataset.v,e),m0()}}function m0(){let i=Ye.level==="shift";lt("tPatient").disabled=i||Ye.level==="escape",lt("tPatient").disabled=i;for(let t of lt("tClock").querySelectorAll("button"))t.disabled=!i}function qs(){lt("tLevel").innerHTML=Gi.map((i,t)=>`<button data-v="${t}">${t+1}. ${i.dest}</button>`).join("")+'<button data-v="shift">Night shift</button><button data-v="escape">Escape</button>',lt("tPatient").innerHTML=`<option value="-1">The level's own patient</option>`+Ir.map((i,t)=>`<option value="${t}">${i[0]}, ${i[3]} (${{cast:"leg cast",belly:"hot-dog belly",hair:"beehive",thumb:"giant thumb",nose:"broken nose, groom"}[i[2]]})</option>`).join(""),lt("tPatient").value=String(Ye.patient),lt("tPatient").onchange=()=>{Ye.patient=+lt("tPatient").value},bc("tLevel",Ye.level,i=>{Ye.level=i==="shift"||i==="escape"?i:+i}),bc("tMix",Ye.mix,i=>{Ye.mix=i}),bc("tClock",Ye.clock,i=>{Ye.clock=i}),m0(),Re("testlab")}function g0(){Ae="solo",re={mix:Ye.mix,freeze:Ye.clock==="freeze",patient:Ye.patient>=0&&Ye.level!=="shift"&&Ye.level!=="escape"?Ir[Ye.patient]:null,forceMix:!1},Ye.level==="shift"?Hr():Ye.level==="escape"?Ys():Xs(Ye.level)}lt("btest").onclick=()=>{Dt.start(),Dt.play("click"),qs()};lt("tback").onclick=()=>{Dt.play("click"),re=null,Re("title")};lt("tgo").onclick=()=>{Dt.start(),Dt.play("click"),g0()};addEventListener("keydown",i=>{!re||!$||ie||Xi!=="play"||$.state!=="play"||!$.test||(i.code==="KeyM"&&($.test.forceMix=!0,Ju("Mixup on the next turn")),i.code==="KeyF"&&!$.eject&&$.cam==="fp"&&($.ejectCool=0,$.startEject(7)))});var Wu=0;function Ju(i){let t=lt("testPill");t.textContent=i?"TEST \xB7 "+i:"TEST \xB7 M mixup \xB7 F flip",Wu=i?2.5:0}lt("bresume").onclick=()=>Rc();lt("brestart").onclick=()=>{jn=!1,re&&(re.forceMix=!1),$o?Ys():Tc?Hr():Xs(Fr)};lt("bmenu").onclick=()=>{jn=!1,ci(),re?qs():$s()};lt("bPause").onclick=()=>Rc();lt("bMap").onclick=()=>{Dt.play("click"),p0(!Zu)};var Ku=()=>{lt("bSound").textContent=Dt.on?"Sound on":"Sound off",lt("bVoice").textContent=Dt.voice?"Voice on":"Voice off"};lt("bSound").onclick=()=>{Dt.start(),Dt.on=!Dt.on,Dt.musicOn=Dt.on,Dt.master&&(Dt.master.gain.value=Dt.on?.8:0),Cn.set("sound",Dt.on),Ku()};lt("bVoice").onclick=()=>{Dt.voice=!Dt.voice,Cn.set("voice",Dt.voice),!Dt.voice&&window.speechSynthesis&&speechSynthesis.cancel(),Ku()};Ku();function Rc(){jn=!jn,jn?(Re("pause"),window.speechSynthesis&&speechSynthesis.cancel()):Re(null)}function wc(i){return[0,1,2].map(t=>`<span class="${t<i?"":"off"}">\u2605</span>`).join("")}function $s(){let i=lt("cards");i.innerHTML="",Gi.forEach((n,s)=>{let r=document.createElement("button");r.className="card",r.innerHTML=`<div class="pic"><img alt="" src="${window.__cards?.[s]||""}"></div><div class="tx"><div class="n">Patient ${s+1}</div><h4>${n.patient}, ${n.title.replace("The ","the ")}</h4><p>${n.story}</p><div class="to">To: ${n.dest}${n.lift?", floor 2":""}</div><div class="stars" title="Speed stars">${wc(_c[n.id]||0)}<span class="lbl">speed</span></div><div class="stars chaos" title="Chaos stars">${wc(zr[n.id]?.stars||0)}<span class="lbl">chaos${zr[n.id]?" "+zr[n.id].pts:""}</span></div></div>`,r.onclick=()=>{Dt.play("click"),Xs(s)},i.appendChild(r)});let t=document.createElement("button");t.className="card night",t.innerHTML=`<div class="pic"><div class="moon">\u263E</div></div><div class="tx"><div class="n">Endless</div><h4>Night shift</h4><p>One patient after another, all over the hospital. Every delivery adds time to the clock.</p><div class="to">Best: ${Kn.saved} delivered</div><div class="stars" style="font-size:14px;color:#4b5d6c">${Kn.score?"Top score "+Kn.score:"Not played yet"}</div></div>`,t.onclick=()=>{Dt.play("click"),Hr()},i.appendChild(t);let e=document.createElement("button");e.className="card night esc",e.innerHTML=`<div class="pic"><div class="moon">\u271A</div></div><div class="tx"><div class="n">With friends</div><h4>Escape from St. Scalpel's</h4><p>Dr. Krank wants to operate, and you don't need it. Grab the keycards and wheel out while his staff try to stop you.</p><div class="to">Best: ${Ti.time?Ti.time.toFixed(1)+"s escape":"not out yet"}</div></div>`,e.onclick=()=>{Dt.play("click"),Ys()},i.appendChild(e),Re("levels")}function Cc(i){$&&P_($),$=i,de.attach(i),v0(),i.lodList=[],i.root.traverse(t=>{t.userData.lod&&i.lodList.push(t)}),x0=0,de.r.compile(de.scene,de.camera),B_(),Ws=null,Ue.init=!1}var x0=0,c0=new N;function C_(i){if(!$||!$.lodList||!i&&x0++%5)return;let t=de.camera.position;for(let e of $.lodList){e.getWorldPosition(c0);let n=c0.distanceTo(t),[s,r]=e.userData.lod;if(!r){let a=n<5.5?!0:n>6.5?!1:e.visible;e.visible!==a&&(e.visible=a);continue}let o=n<5.5?s:n>6.5?r:e.geometry;e.geometry!==o&&(e.geometry=o)}}var ku=new Set;function h0(i,t){i.traverse(e=>{let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n){t.add(s);for(let r in s){let o=s[r];o&&o.isTexture&&t.add(o)}}})}function v0(){if(!de)return;let i=new Set;h0(de.scene,i),Vs&&h0(Vs,i);for(let t of ku)i.has(t)||(t.dispose(),ku.delete(t));for(let t of i)!t.isRenderTargetTexture&&t!==de.scene.environment&&t!==de.scene.background&&ku.add(t)}function P_(i){de.scene.remove(i.root),Vi(i.root)}function ci(){ie=!0,$o=!1,document.body.classList.remove("duo","esc"),kr(),Cc(new Os(Gi[1],ds,{mode:"solo"})),$.state="play",$.showFull(!1),$.cam="fp";for(let i of["top","guide","nurse","mini"])lt(i).style.display="none"}function Xs(i){Fr=i,ie=!1,Tc=!1,$o=!1,document.body.classList.remove("esc"),jn=!1,document.body.classList.toggle("duo",Ae==="duo"||Ae==="nav"),kr();let t=Gi[i];for(let e of["top","guide","nurse","mini"])lt(e).style.display="none";for(let e of["nurseSay","patientSay","call","flash"])lt(e).classList.remove("on");lt("count").textContent="",Or=0,lt("loading").querySelector("div").textContent="Wheeling "+t.patient+" in\u2026",Re("loading"),setTimeout(()=>{Cc(new Os(t,ds,{mode:Ae,test:re?{...re}:null})),$.introHold=!0;let e=$.L;lt("dest").textContent="TO "+t.dest.toUpperCase()+(t.lift?" \xB7 FLOOR 2":""),lt("par").textContent="par "+$.par+"s",ju(),lt("introPanel").innerHTML=`<div style="display:flex;gap:18px;align-items:center;text-align:left">${e.patient===t.patient?`<img src="${window.__cards?.[i]||""}" alt="" style="width:150px;height:150px;border-radius:20px;background:#e6f1fa">`:""}<div><div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${re?"Test run, not saved \xB7 level "+(i+1):"Patient "+(i+1)+" of 5"}</div><h2 style="margin:2px 0 6px">${e.patient}, ${e.age}</h2><div style="color:#4b5d6c;font-size:15px">${e.patient===t.patient?t.story:"Standing in for "+t.patient+" on this route."}</div></div></div>
      <div style="margin:18px 0 6px;font-size:20px;font-weight:900">Get ${e.patient} to <span style="color:#0a5cad">${t.dest}</span>${t.lift?" on floor 2":""}.</div>${$.stops?`<div style="color:#14212e;font-size:14px;margin-bottom:8px">On the way, ${$.stops.length} errands: ${$.stops.map(n=>n.name).join(", ")}. Follow the green column.</div>`:""}
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">${Ae==="duo"?"Driver: WASD or a gamepad, and no map at all. Navigator: you have the only map. Call every turn with the buttons or keys 1 to 0.":Ae==="nav"?"You have the only map. Mo the porter drives exactly what you call: LEFT and RIGHT take the next corridor, HARD takes the next doorway. Buttons or keys 1 to 0.":"WASD or arrow keys to push and steer, Shift to run. You can't see a map: Nurse Dot calls the turns over the radio. She mixes up left and right sometimes."} Crashes fill the ouch meter. Par time ${$.par} seconds.</div>
      <button class="btn" id="bgo">Let's go!</button>`,Re("intro"),lt("bgo").onclick=()=>{Dt.start(),Re(null),$.introHold=!1,$.introT=0,Qu()}},30)}var Ti=Cn.get("esc",{time:0});function y0(){lt("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#b3261e;letter-spacing:.1em;text-transform:uppercase">Night mode</div><h2>Escape from St. Scalpel's</h2>
    <div style="color:#4b5d6c;margin:6px 0 14px">Dr. Krank and his orderlies want to keep you in for an operation you don't need. Grab every keycard, then wheel out of the exit. Anyone who grabs the bed rail slows you down: wiggle left and right or hit them with a bedpan (E) to shake them off. Ram them at speed and they go flying.</div>
    <div style="color:#14212e;font-size:14px;margin-bottom:14px"><b>1 player:</b> Nurse Dot guides you over the radio. <b>With a friend:</b> one drives, one reads the map, calls turns and throws bedpans. Swap seats between runs and race each other's escape times.</div>
    <div class="btns"><button class="btn" id="esc1">1 Player</button><button class="btn blue" id="esc2">2 Players, same screen</button><button class="btn ghost" id="escBack">Back</button></div>`,Re("intro"),lt("esc1").onclick=()=>{Dt.play("click"),Ae="solo",re=null,Ys()},lt("esc2").onclick=()=>{Dt.play("click"),Ae="duo",re=null,Ys()},lt("escBack").onclick=()=>{Dt.play("click"),ci(),Re("title")}}function Ys(){ie=!1,jn=!1,Tc=!1,$o=!0,document.body.classList.add("esc"),document.body.classList.toggle("duo",Ae==="duo"||Ae==="nav"),kr();let i=Gi[3];for(let t of["top","guide","nurse","mini"])lt(t).style.display="none";for(let t of["nurseSay","patientSay","call","flash"])lt(t).classList.remove("on");lt("count").textContent="",Or=0,lt("loading").querySelector("div").textContent="The lights are going out at St. Scalpel's\u2026",Re("loading"),setTimeout(()=>{Cc(new Os(i,ds,{mode:Ae,escape:!0,test:re?{...re}:null})),$.introHold=!0,ju(),_0(),lt("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#b3261e;letter-spacing:.1em;text-transform:uppercase">${re?"Test run, not saved":"Night mode"}</div><h2>Escape from St. Scalpel's</h2>
      <div style="margin:10px 0 6px;font-size:20px;font-weight:900">Grab ${$.stops?$.stops.length:4} keycards, then find the exit.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">${Ae==="duo"?"Driver: WASD, Shift to run, wiggle A and D to shake off grabbers, and no map. Navigator: the only map, with the keycards and the doctors on it as red dots. Call the turns and throw bedpans (B).":"WASD to push and steer, Shift to run. You have no map: Nurse Dot guides you over the radio. Wiggle A and D to shake off anyone grabbing the bed. E throws a bedpan."}${Ti.time?" Your best escape: "+Ti.time.toFixed(1)+"s.":""}</div>
      <button class="btn" id="bgo">Make a run for it</button>`,Re("intro"),lt("bgo").onclick=()=>{Dt.start(),Re(null),$.introHold=!1,$.introT=0,Qu()}},30)}function _0(){if(!$||!$.esc)return;let i=$.esc,t=i.grab.length?`GRABBED! WIGGLE! ${Math.round(i.caught)}%`:i.caught>1?`CAUGHT ${Math.round(i.caught)}%`:i.bedpanT>0?"BEDPAN RELOADING":"BEDPAN READY (E)",e=lt("par");e.textContent!==t&&(e.textContent=t),e.classList.toggle("alarm",i.grab.length>0)}function I_(i){if(!$||ie)return;let t=i.escaped&&!re&&(!Ti.time||i.time<Ti.time);t&&(Ti={time:i.time},Cn.set("esc",Ti));let e=i.stats;lt("resultPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:${i.escaped?"#0a7a4a":"#b3261e"};letter-spacing:.1em;text-transform:uppercase">${i.escaped?"Escaped"+(t?", new best!":""):"Caught"}${re?", test run, not saved":""}</div><h2>${i.escaped?"You got out of St. Scalpel's!":"Dr. Krank got you. Back to bed."}</h2>
   <div style="color:#4b5d6c">${i.escaped?"The night air never smelled so good.":`You had ${i.keys} of ${i.nKeys} keycards. So close.`}</div>
   <div class="duel"><div><div class="big">${i.time.toFixed(1)}s</div><div class="sub">${i.escaped?"Escape time"+(Ti.time?", best "+Ti.time.toFixed(1)+"s":""):"Time on the run"}</div></div><div class="ch"><div class="big">${i.chaos}</div><div class="sub">Chaos${i.maxChain>1?", best combo \xD7"+Math.min(5,1+(i.maxChain-1)*.5):""}</div></div></div>
   <div class="stats"><div><b>${e.people}</b>people sent flying</div><div><b>${e.doors}</b>double doors burst</div><div><b>${e.props}</b>things knocked flying</div><div><b>${i.keys}/${i.nKeys}</b>keycards</div></div>
   <div class="btns"><button class="btn ghost" id="rdone">${re?"Test mode":"Main menu"}</button><button class="btn" id="rretry">${i.escaped?"Escape again":"Try again"}</button></div>`,Re("result"),Dt.play("star"),lt("rretry").onclick=()=>Ys(),lt("rdone").onclick=()=>{ci(),re?qs():Re("title")}}function Hr(){ie=!1,jn=!1,Tc=!0,$o=!1,document.body.classList.remove("esc"),document.body.classList.toggle("duo",Ae==="duo"||Ae==="nav"),kr();let i=Gi[Math.random()<.5?1:3];for(let t of["top","guide","nurse","mini"])lt(t).style.display="none";for(let t of["nurseSay","patientSay","call","flash"])lt(t).classList.remove("on");lt("count").textContent="",Or=0,lt("loading").querySelector("div").textContent="Clocking on for the night shift\u2026",Re("loading"),setTimeout(()=>{Cc(new Os(i,ds,{mode:Ae,shift:!0,test:re?{...re}:null})),$.introHold=!0,M0();{let t=$.prewarmGroup();t.position.set($.bed.x,-50,$.bed.z),de.scene.add(t),de.r.compile(de.scene,de.camera),de.scene.remove(t),Vi(t)}lt("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${re?"Test run, not saved"+(re.freeze?" \xB7 clock frozen":""):"Endless"}</div><h2>Night shift</h2>
      <div style="color:#4b5d6c;margin:6px 0 14px">Get each patient to their department before the clock runs out. Every delivery adds time. Chaos scores points, but it costs you seconds.</div>
      <div style="margin:0 0 6px;font-size:20px;font-weight:900">First up: ${$.L.patient} to <span style="color:#0a5cad">${$.L.dest}</span>.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">Follow the green light. ${Kn.saved?"Your best is "+Kn.saved+" delivered.":""}</div>
      <button class="btn" id="bgo">Clock on</button>`,Re("intro"),lt("bgo").onclick=()=>{Dt.start(),Re(null),$.introHold=!1,$.introT=0,Qu()}},30)}function ju(){let i=$.stopLabel();i&&(lt("dest").textContent=i)}function M0(){lt("dest").textContent="TO "+$.L.dest.toUpperCase()+" \xB7 "+$.L.patient,lt("par").textContent=$.shift.saved+" delivered"}function Qu(){lt("testPill").style.display=re?"":"none",Ju(),lt("chaos").firstChild.nodeValue="0",lt("combo").style.display="none",lt("pops").innerHTML="",td=0;for(let i of["top","nurse"])lt(i).style.display="";lt("guide").style.display="none",lt("mini").style.display="none",lt("ouch").style.display=$&&!$.shift&&!$.esc?"":"none",lt("ouch").firstChild.nodeValue="0",lt("ouch").classList.remove("hurt"),lt("twistNote").classList.remove("on")}var Xu=0,qu=0,Yu=0,Sc=0,$u=0;var u0={hardleft:["HARD LEFT!",-130],left:["LEFT!",-90],slightleft:["BEAR LEFT",-40],straight:["STRAIGHT ON!",0],slightright:["BEAR RIGHT",40],right:["RIGHT!",90],hardright:["HARD RIGHT!",130],uturn:["U-TURN!",180],slow:["SLOW!",null],stop:["STOP!",null]},L_='<svg class="arr" viewBox="0 0 10 10"><path d="M4 9V4H1l4-4 4 4H6v5z" fill="currentColor"/></svg>';function d0(i,t){let e=lt("call");e.classList.toggle("gag",!!t);let[n,s]=u0[i]||u0.straight,r=s==null?"":L_.replace("<svg ",`<svg style="transform:rotate(${s}deg)" `);e.classList.toggle("small",n.length>8),e.innerHTML=s!=null&&s<0?r+n:n+r,e.style.color="#fff",e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Xu=1.3}var td=0,D_={door:"DOORS",person:"STRIKE",prop:"SMASH",flip:"SOMERSAULT",land:"LANDING",scrape:"HAIRDO"};function N_(i){let t=lt("chaos");t.firstChild.nodeValue=i.total,t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop");let e=document.createElement("div");e.className="cpop"+(i.mult>1?" hot":""),e.textContent=`+${i.gain} ${D_[i.kind]||""}`,e.style.left=44+Math.random()*12+"%",lt("pops").appendChild(e),setTimeout(()=>e.remove(),1900);let n=lt("combo");i.chain>1&&(n.textContent="\xD7"+i.mult.toFixed(1).replace(".0","")+" COMBO",n.style.display="",n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")),td=3.2}function On(i,t=1.4){let e=lt("flash");e.textContent=i,e.classList.add("on"),qu=t}function U_(i,t){let e=lt("nurseSay");e.classList.toggle("tell",!!t),e.querySelector("span").textContent=i,e.classList.add("on"),Yu=2.4+i.length*.04,$u=Math.min(2.5,.4+i.length*.06)}function F_(i){let t=lt("patientSay");t.textContent='"'+i+'" \u2014 '+$.L.patient,t.classList.add("on"),Sc=2.6}var us=[];function z_(i,t){let e=document.createElement("div");e.className="bubble",e.textContent=t,lt("bubbles").appendChild(e),us.push({el:e,o:i,t:2.2})}function B_(){for(let i of us)i.el.remove();us.length=0}function k_(i){let t=new N,e=lt("stage").clientWidth,n=lt("stage").clientHeight,s=lt("call"),r=us.length&&s.classList.contains("on")?s.getBoundingClientRect():null;for(let o of us){o.t-=i;let a=o.o;t.set(a.p.rag?a.p.J.hips.position.x:a.x,2.15,a.p.rag?a.p.J.hips.position.z:a.z).project(de.camera);let l=t.z<1&&Math.abs(t.x)<1.1&&Math.abs(t.y)<1.1&&o.o.fi===$.fi;o.el.style.display=l?"":"none";let c=(t.x+1)/2*e,u=(1-t.y)/2*n;r&&c>r.left-60&&c<r.right+60&&u>r.top&&u<r.bottom+40&&(u=r.bottom+44),o.el.style.left=c+"px",o.el.style.top=u+"px",o.el.style.opacity=Math.min(1,o.t*2),o.t<=0&&o.el.remove()}for(let o=us.length-1;o>=0;o--)us[o].t<=0&&us.splice(o,1)}var cn=0,Br=0,Or=0;function O_(i){for(let t of i)switch(["bump","crash","burst","doorpush","hitPerson","domino","grabbed","shaken","bedpan","nudge","ding","bonk","liftmove","scrape","ping","eject","land","go","wedding","cheer","finish"].includes(t.type)&&!(ie&&["ding","liftmove","wedding","cheer","finish","go"].includes(t.type))&&Dt.play(t.type,t),t.type){case"bump":cn=Math.min(1,cn+t.power*.09);break;case"crash":cn=Math.min(1,cn+.15);break;case"grabbed":ie||(On(t.n>1?"TWO OF THEM! WIGGLE!":"GRABBED! WIGGLE!",1.2),cn=Math.min(1,cn+.35));break;case"shaken":ie||On(["SHAKEN OFF!","GET OFF!","BYE, DOC!"][Math.random()*3|0],1);break;case"bedpan":ie||On(t.hit?"BEDPAN!":"MISSED!",.9);break;case"domino":ie||On(["DOMINO!","TWO FOR ONE!","SKITTLES!","MULTI-BOWL!"][Math.random()*4|0],1.3);break;case"hitPerson":cn=Math.min(1,cn+.3),ie||On(["STRIKE!","SORRY!","OOPS!","BOWLED OVER!"][Math.random()*4|0],1);break;case"burst":cn=.7,Br=1,ie||On(["COMING THROUGH!","MAKE WAY!","EMERGENCY!"][Math.random()*3|0],1.6);break;case"eject":cn=.5,ie||On("SOMERSAULT!",2.4);break;case"land":cn=.6,ie||On("STUCK THE LANDING!",1.6);break;case"liftride":Or=.85;break;case"arrive":Or=0,Ws=null;break;case"stop":ie||(On(t.n-t.i>0?"ERRAND DONE! "+(t.n-t.i)+" TO GO":"ALL ERRANDS DONE!",1.4),ju());break;case"say":if(ie)break;if(t.who==="nurse")U_(t.text,t.kind==="tell"),t.kind==="call"||t.kind==="gag"?Dt.say(t.text,"nurse",!0):Dt.say(t.text,"nurse"),t.kind==="gag"&&t.dir&&d0(t.dir,!1);else if(t.who==="patient")F_(t.text);else if(t.who==="porter"){let n=lt("patientSay");n.textContent='"'+t.text+'" \u2014 Mo the porter',n.classList.add("on"),Sc=2.4}break;case"call":ie||d0(t.dir,t.gag);break;case"twist":if(Ws=null,!ie){On("CHANGE OF PLAN!",2.2),lt("dest").textContent="TO "+$.L.dest.toUpperCase()+" (MOVED!)",Dt.play("liftgag");let n=lt("twistNote");n.textContent="MOVED! "+$.L.dest+" is now in the room marked on the map.",n.classList.add("on")}break;case"ouch":if(!ie){let n=lt("ouch");n.firstChild.nodeValue=Math.round(t.v),n.classList.toggle("hurt",t.v>=60)}break;case"slip":ie||On(["WET FLOOR!","WHEEE!","SKATING!"][Math.random()*3|0],1);break;case"bubble":z_(t.who,t.text);break;case"wedding":ie||On("WRONG ROOM!",2),Dt.play("gasp");break;case"finish":ie||setTimeout(()=>t.escape?I_(t):t.shift?G_(t):H_(t),2600);break;case"chaos":ie||N_(t);break;case"comboEnd":lt("combo").style.display="none";break;case"deliver":ie||(On("DELIVERED!",1.4),Dt.play("star"));break;case"newjob":if(v0(),!ie){M0(),$.lodList=[],$.root.traverse(s=>{s.userData.lod&&$.lodList.push(s)});let n=lt("addT");n.textContent="+"+t.add+"s",n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}break}}function H_(i){if(!$||ie)return;let t=$.L,e=_c[t.id]||0;!re&&i.stars>e&&(_c[t.id]=i.stars,Cn.set("best",_c));let n=zr[t.id]||{pts:0,stars:0},s=!re&&i.chaos>n.pts;re||(zr[t.id]={pts:Math.max(n.pts,i.chaos),stars:Math.max(n.stars,i.chaosStars)},Cn.set("chaos",zr));let r=i.stats,o=Fr<Gi.length-1;if(i.fainted){lt("resultPanel").innerHTML=`<h2>${t.patient} fainted!</h2><div style="color:#4b5d6c">Too many crashes. The ouch meter hit 100 after ${i.time.toFixed(1)}s. Gentler on the corners next time.</div>${re?'<div class="testnote">Test run, not saved</div>':""}
   <div class="stats"><div><b>${i.stats.bumps}</b>wall crashes</div><div><b>${i.stats.people}</b>people bowled over</div><div><b>${i.stats.props}</b>things knocked flying</div><div><b>${i.stats.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn" id="rretry">Try again</button>${re?'<button class="btn ghost" id="rlab">Test mode</button>':""}</div>`,Re("result"),lt("rretry").onclick=()=>Xs(Fr),re&&(lt("rlab").onclick=()=>{ci(),qs()});return}let a=(i.stars===3?"Textbook porter work.":i.stars===2?"Made it, with a few new dents.":"Better late than never.")+(i.ouch?` Ouch meter: ${i.ouch}${i.ouch>=60?", which cost a star.":"."}`:"");lt("resultPanel").innerHTML=`<h2>${t.patient} made it to ${t.dest}!</h2><div style="color:#4b5d6c">${a}</div>${re?'<div class="testnote">Test run, not saved</div>':""}
   <div class="duel"><div><div class="stars" style="font-size:40px">${wc(i.stars)}</div><div class="big">${i.time.toFixed(1)}s</div><div class="sub">Speed. Par ${i.par}s for three stars</div></div>
   <div class="ch"><div class="stars" style="font-size:40px">${wc(i.chaosStars)}</div><div class="big">${i.chaos}</div><div class="sub">Chaos${s&&i.chaos?", new best!":""} ${i.chaosPar} for three stars${i.maxChain>1?", best combo \xD7"+Math.min(5,1+(i.maxChain-1)*.5):""}</div></div></div>
   <div class="stats"><div><b>${r.doors}</b>double doors burst</div><div><b>${r.people}</b>people bowled over</div><div><b>${r.props}</b>things knocked flying</div><div><b>${r.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rretry">Try again</button>${re?'<button class="btn" id="rlab">Test mode</button>':o?'<button class="btn" id="rnext">Next patient</button>':'<button class="btn" id="rdone">All patients</button>'}</div>`,Re("result");for(let l=0;l<i.stars+i.chaosStars;l++)setTimeout(()=>Dt.play("star"),300+l*220);lt("rretry").onclick=()=>Xs(Fr),re?lt("rlab").onclick=()=>{ci(),qs()}:o?lt("rnext").onclick=()=>Xs(Fr+1):lt("rdone").onclick=()=>{ci(),$s()}}function G_(i){if(!$||ie)return;let t=!re&&(i.saved>Kn.saved||i.saved===Kn.saved&&i.score>Kn.score);t&&(Kn={saved:i.saved,score:i.score},Cn.set("shift",Kn));let e=i.stats,n=i.saved>=8?"Legendary. The hospital is naming a corridor after you.":i.saved>=5?"A proper night's work.":i.saved>=2?"Not bad for a night shift.":"Tomorrow is another night.";lt("resultPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">Shift over${t?", new best!":""}${re?", test run, not saved":""}</div><h2>${i.saved} patient${i.saved===1?"":"s"} delivered</h2><div style="color:#4b5d6c">${n}</div>
   <div class="big">${i.score}</div><div style="color:#4b5d6c;font-size:14px">${i.saved} \xD7 1000 for deliveries, plus ${i.chaos} chaos. Best: ${Kn.saved} delivered, ${Kn.score} points.</div>
   <div class="stats"><div><b>${e.doors}</b>double doors burst</div><div><b>${e.people}</b>people bowled over</div><div><b>${e.props}</b>things knocked flying</div><div><b>${e.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rdone">${re?"Test mode":"All patients"}</button><button class="btn" id="rretry">Another shift</button></div>`,Re("result"),Dt.play("star"),lt("rretry").onclick=()=>Hr(),lt("rdone").onclick=()=>{ci(),re?qs():$s()}}var Ue={init:!1,shakeT:0,look:0,pitch:0,roll:0,fov:74,pos:new N,orbit:0},V_=new N,Ow=new N;function W_(i,t){let e=de.camera,n=$,s=n.bed,r=n.bedObj;r.updateMatrixWorld(!0);let o=s.speed();Ue.shakeT+=t,cn=Math.max(0,cn-t*1.4),Br=Math.max(0,Br-t*1.6);let a=cn*cn,l=p=>Math.sin(Ue.shakeT*(37+p*11)+p*7)*.6+Math.sin(Ue.shakeT*(23+p*5))*.4,c=Math.sin(Ue.shakeT*9)*.006*Math.min(1,Math.abs(o)/3)+Math.sin(Ue.shakeT*23)*.003*Math.min(1,Math.abs(o)/5),u=V_.set(te.eye[0],te.eye[1]+c,te.eye[2]).applyMatrix4(r.matrixWorld);Ue.look=An(Ue.look,ae(s.w*.32+(n.nav.arrow&&Ae==="solo",0),-.6,.6),4,t),Ue.roll=An(Ue.roll,ae(-s.w*Math.abs(o)*.012,-.12,.12),5,t),Ue.pitch=An(Ue.pitch,-.2-ae(n.accel*.006,-.05,.05),5,t);let h=Math.PI-s.h+Math.PI-Ue.look,d=u.clone(),f=h,m=Ue.pitch,x=Ue.roll,g=72+Math.min(14,Math.abs(o)*1.7)+Br*10;if(n.cam==="intro"||n.state==="intro"){let p=ae(n.introT/3.4,0,1),y=p*p*(3-2*p),[_,v]=s.fwd(),[b,E]=s.right(),S=1.2-y*1.2,A=new N(s.x+_*2.6*Math.cos(S)+b*2.6*Math.sin(S),1.9-y*.2,s.z+v*2.6*Math.cos(S)+E*2.6*Math.sin(S)),M=new N(s.x,1,s.z),w=new Kt().lookAt(A,M,new N(0,1,0)),R=new sn().setFromRotationMatrix(w,"YXZ"),D=ae((p-.72)/.28,0,1),F=D*D*(3-2*D);d=A.lerp(u,F),f=R.y+Qe(h-R.y)*F,m=R.x+(Ue.pitch-R.x)*F,x=0,g=55+F*17,n.introHold&&(d=A,f=R.y,m=R.x,g=55)}else if(n.cam==="eject"){let p=n.pivot.getWorldPosition(new N),[y,_]=s.fwd(),[v,b]=s.right(),E=new N(s.x+v*3.4-y*1,1.6,s.z+b*3.4-_*1),S=n.F;for(let w=0;w<12;w++){let R=Math.floor(E.x/be),D=Math.floor(E.z/be);if(!on(S.at(R,D)))break;E.lerp(new N(s.x,1.6,s.z),.2)}let A=new Kt().lookAt(E,p,new N(0,1,0)),M=new sn().setFromRotationMatrix(A,"YXZ");d=E,f=M.y,m=M.x,x=0,g=62}else if(n.state==="finish"){Ue.orbit+=t*.35;let p=Math.min(1,n.finT/1.2),y=new N(s.x,1.1,s.z),_=new N(s.x+Math.sin(Ue.orbit+s.h)*3.2,2.2,s.z-Math.cos(Ue.orbit+s.h)*3.2),v=n.F;for(let A=0;A<12;A++){let M=Math.floor(_.x/be),w=Math.floor(_.z/be);if(!on(v.at(M,w)))break;_.lerp(y,.15),_.y=2.2}let b=new Kt().lookAt(_,y,new N(0,1,0)),E=new sn().setFromRotationMatrix(b,"YXZ"),S=p*p*(3-2*p);d=u.clone().lerp(_,S),f=h+Qe(E.y-h)*S,m=Ue.pitch+(E.x-Ue.pitch)*S,x*=1-S,g=72-S*12,p>.3&&$.showFull(!0)}return e.position.copy(d),e.rotation.order="YXZ",e.rotation.set(m+l(1)*a*.05,f+l(2)*a*.06,x+l(3)*a*.05),Ue.fov=An(Ue.fov,g,6,t),e.fov=Ue.fov,e.updateProjectionMatrix(),de.sky.position.copy(e.position),d}function b0(i,t,e,n,s){if(!$.stops)return;let r=`bold ${Math.round(11*n)}px system-ui`;for(let o=$.stops.length-1;o>=$.stopI;o--){let a=$.stops[o];if(a.fi!==$.fi)continue;let l=t((a.cell[0]+.5)*be),c=e((a.cell[1]+.5)*be),u=o===$.stopI;i.fillStyle=u?"#3dff9e":"rgba(210,225,235,0.85)",i.strokeStyle="#14212e",i.lineWidth=2*n,i.beginPath(),i.arc(l,c,(u?10:7)*n,0,7),i.fill(),i.stroke(),i.fillStyle="#14212e",i.font=r,i.textAlign="center",i.textBaseline="middle",i.fillText(String(o+1),l,c+.5*n),i.textBaseline="alphabetic",s&&u&&(i.fillStyle="#fff",i.strokeStyle="rgba(10,20,30,0.85)",i.lineWidth=4*n,i.font=`bold ${Math.round(12*n)}px system-ui`,i.strokeText(a.name.toUpperCase(),l,c-15*n),i.fillText(a.name.toUpperCase(),l,c-15*n))}}var Ws=null,Yi=lt("map"),Ou=lt("mini");function X_(i,t){let n=document.createElement("canvas");n.width=i.W*10,n.height=i.H*10;let s=n.getContext("2d");s.fillStyle="#1c2733",s.fillRect(0,0,n.width,n.height);for(let o=0;o<i.H;o++)for(let a=0;a<i.W;a++){let l=i.at(a,o);if(on(l))continue;let c=$.L.floors[t].grid[o][a],u=l==="G"&&!$.shift&&t===$.L.goalFloor&&$.goalSet&&$.goalSet.has(a+","+o);s.fillStyle=l==="Z"?a+o&1?"#e8443a":"#f2f2ee":u?"#22a36b":l==="G"?"#d5e6ef":$.F&&$.floors[t].wet&&$.floors[t].wet.has(a+","+o)?"#8fd0f0":l==="L"?"#8d9aa6":l==="l"?"#c9d2da":l==="D"?"#4f9be8":l==="d"?"#e8eef3":c===","?"#e9d9bf":c===";"?"#d5e6ef":"#f2f5f7",s.fillRect(a*10,o*10,10,10),"PBVQIHTYCbkKXEAMc".includes(l)&&(s.fillStyle="#9aa7b3",s.fillRect(a*10+2,o*10+2,6,6))}s.font="bold 13px system-ui, sans-serif",s.textAlign="center";for(let[o,a,l,c]of $.L.floors[t].labels||[]){s.fillStyle=c==="MOVED"?"rgba(180,40,30,.9)":"rgba(10,40,70,.85)";let u=c==="MOVED"?l+" (MOVED)":l;if(s.fillText(u,(o+.5)*10,(a+.5)*10-6),c==="MOVED"){let h=s.measureText(u).width;s.fillRect((o+.5)*10-h/2,(a+.5)*10-10,h,2)}}let r=$.shift?[]:$.goal||[];if(r.length&&t===$.L.goalFloor){let[o,a]=r[Math.floor(r.length/2)];s.fillStyle="#fff",s.fillText($.L.dest.toUpperCase(),(o+.5)*10,(a+.5)*10+4)}return{c:n,px:10}}function E0(){return(!Ws||Ws.fi!==$.fi)&&(Ws={fi:$.fi,...X_($.F,$.fi)}),Ws}function ed(){let i=Yi.getBoundingClientRect();Yi.width=Math.max(10,i.width*devicePixelRatio|0),Yi.height=Math.max(10,i.height*devicePixelRatio|0)}var qi=null,Si=null;function q_(){if(Ae!=="duo"&&Ae!=="nav"&&!Zu||!$)return;Yi.width<20&&ed();let i=Yi.getContext("2d"),t=E0(),e=Yi.width,n=Yi.height;{let y=$.stopLabel()||($.twist&&$.twist.done?"MOVED! NOW TO ":"TO ")+$.L.dest.toUpperCase(),_=lt("mapkey");_.textContent!==y&&(_.textContent=y)}let s=Math.min(e/t.c.width,n/t.c.height)*.97,r=t.c.width/t.px>60?1.6:1,o=s*r,a=t.c.width*o,l=t.c.height*o,c=$.bed.x/be*t.px*o,u=$.bed.z/be*t.px*o,h=[e/2-c,n/2-u];Si=Si&&Si.fi===$.fi?Si:{fi:$.fi,x:h[0],y:h[1]},Si.x+=(h[0]-Si.x)*.12,Si.y+=(h[1]-Si.y)*.12;let d=a>e?ae(Si.x,e-a,0):(e-a)/2,f=l>n?ae(Si.y,n-l,0):(n-l)/2;qi={sc:o*t.px/be,ox:d,oy:f},i.fillStyle="#1c2733",i.fillRect(0,0,e,n),i.imageSmoothingEnabled=!1,i.drawImage(t.c,d,f,t.c.width*o,t.c.height*o);let m=y=>d+y*qi.sc,x=y=>f+y*qi.sc;for(let y of $.F.doors){let _=Math.max(...y.leaves.map(v=>Math.abs(v.angle)));i.strokeStyle=y.hold>0?"#ffd23f":_>.3?"#9fd0ff":"#4f9be8",i.lineWidth=4,i.beginPath(),y.axisZ?(i.moveTo(m(y.a0),x(y.line)),i.lineTo(m(y.a1),x(y.line))):(i.moveTo(m(y.line),x(y.a0)),i.lineTo(m(y.line),x(y.a1))),i.stroke()}if($.lift){let y=$.lift;i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText(y.car===$.fi?y.state==="open"?"LIFT OPEN":"LIFT HERE":y.state==="moving"?"LIFT COMING":"LIFT: FLOOR "+(y.car+1),m((y.x0+y.x1+1)/2*be),x(y.z0*be)-6)}for(let y of $.F.people){let _=y.p.rag?y.p.J.hips.position.x:y.x,v=y.p.rag?y.p.J.hips.position.z:y.z,b=y.chaser;i.fillStyle=b?"#ff2a1a":y.p.rag?"#8a96a3":"#ffb347",i.beginPath(),i.arc(m(_),x(v),(b?6:3.5)*devicePixelRatio,0,7),i.fill(),b&&(i.strokeStyle="#fff",i.lineWidth=2,i.stroke())}if(b0(i,m,x,devicePixelRatio,!0),$.shift){let[y,_]=$.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc(m((y+.5)*be),x((_+.5)*be),9*devicePixelRatio,0,7),i.fill(),i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText($.L.dest.toUpperCase(),m((y+.5)*be),x((_+.5)*be)-14*devicePixelRatio)}for(let y of $.pings)if(y.fi===$.fi){let _=y.t%1;i.strokeStyle=`rgba(92,240,255,${1-_})`,i.lineWidth=3,i.beginPath(),i.arc(m(y.x),x(y.z),6+_*18,0,7),i.stroke(),i.fillStyle="#5cf0ff",i.beginPath(),i.arc(m(y.x),x(y.z),5,0,7),i.fill()}{let y=$.stops&&$.stops[$.stopI],_=$.shift?$.goalCell:y?y.fi===$.fi?y.cell:null:$.fi===$.L.goalFloor?$.goalCell:null;if(_){let v=m((_[0]+.5)*be),b=x((_[1]+.5)*be),E=22*devicePixelRatio;if(v<0||b<0||v>e||b>n){let S=e/2,A=n/2,M=v-S,w=b-A,R=Math.min((e/2-E)/Math.abs(M||1e-6),(n/2-E)/Math.abs(w||1e-6)),D=S+M*R,F=A+w*R,q=Math.atan2(w,M);i.save(),i.translate(D,F),i.rotate(q),i.fillStyle="#22a36b",i.strokeStyle="#fff",i.lineWidth=2;let U=12*devicePixelRatio;i.beginPath(),i.moveTo(U,0),i.lineTo(-U*.7,U*.7),i.lineTo(-U*.7,-U*.7),i.closePath(),i.fill(),i.stroke(),i.restore()}}}let g=$.bed;i.save(),i.translate(m(g.x),x(g.z)),i.rotate(g.h);let p=qi.sc;i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.fillRect(-.5*p,-1.1*p,p,2.2*p),i.strokeRect(-.5*p,-1.1*p,p,2.2*p),i.fillStyle="#14212e",i.beginPath(),i.moveTo(0,-1.6*p),i.lineTo(.45*p,-1.1*p),i.lineTo(-.45*p,-1.1*p),i.fill(),i.restore()}Yi.addEventListener("pointerdown",i=>{if(!$||ie||!qi||jn)return;Dt.start();let t=Yi.getBoundingClientRect(),e=(i.clientX-t.left)*devicePixelRatio,n=(i.clientY-t.top)*devicePixelRatio,s=(e-qi.ox)/qi.sc,r=(n-qi.oy)/qi.sc,o=Math.floor(s/be),a=Math.floor(r/be);for(let l of $.F.doors){let c=l.axisZ?s:r,u=l.axisZ?r:s;if(c>l.a0-.3&&c<l.a1+.3&&Math.abs(u-l.line)<1){$.openDoor(l),Dt.play("doorpush");return}}if($.lift){let l=$.lift;if(o>=l.x0-1&&o<=l.x1+1&&a>=l.z0-1&&a<=l.z1+1){$.callLift(),Dt.play("ding");return}}on($.F.at(o,a))||$.ping((o+.5)*be,(a+.5)*be)});for(let i of document.querySelectorAll("#navbtns button"))i.addEventListener("click",()=>{if(!$||ie||$.state!=="play")return;Dt.start();let t=i.dataset.c;if(t==="lift"){$.callLift(),Dt.play("ding");return}if(t==="bedpan"){$.bedpan();return}$.navCall(t)});var Y_={Digit1:"hardleft",Digit2:"left",Digit3:"slightleft",Digit4:"straight",Digit5:"slightright",Digit6:"right",Digit7:"hardright",Digit8:"uturn",Digit9:"slow",Digit0:"stop",Numpad7:"hardleft",Numpad4:"left",Numpad1:"slightleft",Numpad8:"straight",Numpad3:"slightright",Numpad6:"right",Numpad9:"hardright",Numpad2:"uturn",Numpad0:"slow",Numpad5:"stop"};addEventListener("keydown",i=>{if(Ae!=="duo"&&Ae!=="nav"||!$||ie||$.state!=="play")return;let t=Y_[i.code];t&&$.navCall(t),(i.code==="KeyL"||i.code==="NumpadEnter")&&$.callLift(),i.code==="KeyB"&&$.esc&&$.bedpan()});function $_(){if(Ae!=="solo"||ie||!$)return;let i=Ou.getContext("2d"),t=Ou.width,e=Ou.height,n=E0(),s=$.bed,r=9*(t/190);i.save(),i.clearRect(0,0,t,e),i.beginPath(),i.arc(t/2,e/2,t/2,0,7),i.clip(),i.fillStyle="#1c2733",i.fillRect(0,0,t,e),i.translate(t/2,e/2+e*.12),i.rotate(-s.h),i.scale(r/(n.px/be),r/(n.px/be)),i.translate(-s.x/be*n.px,-s.z/be*n.px),i.imageSmoothingEnabled=!1,i.drawImage(n.c,0,0);let o=$.nav.route;o&&o.length>1&&(i.strokeStyle="#ffd23f",i.lineWidth=3,i.setLineDash([6,5]),i.beginPath(),o.forEach(([a,l],c)=>{let u=(a+.5)*n.px,h=(l+.5)*n.px;c?i.lineTo(u,h):i.moveTo(u,h)}),i.stroke(),i.setLineDash([]));for(let a of $.F.people)i.fillStyle=a.p.rag?"#e8443a":"#ffb347",i.beginPath(),i.arc(a.x/be*n.px,a.z/be*n.px,3.2,0,7),i.fill();if($.shift){let[a,l]=$.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc((a+.5)*n.px,(l+.5)*n.px,9,0,7),i.fill()}b0(i,a=>a/be*n.px,a=>a/be*n.px,1,!1),i.restore(),i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.beginPath(),i.moveTo(t/2,e/2+e*.12-14),i.lineTo(t/2+9,e/2+e*.12+10),i.lineTo(t/2-9,e/2+e*.12+10),i.closePath(),i.fill(),i.stroke()}var f0=performance.now(),Hu=0,Gu=0,Vu=0;function w0(i){requestAnimationFrame(w0);let t=Math.min(.05,(i-f0)/1e3);f0=i,!(!$||window.__manual)&&Ec(t)}function Ec(i,t,e){try{let n={};t?n=t:ie?n=Uu($,i):Xi==="play"&&!jn&&(n=Ae==="nav"?Fu($,i):R_());let s=!jn&&(ie||Xi==="play"||$.state==="finish");if($.introHold&&($.introT=0),s){let a=$.update(i,n);O_(a),ie&&$.state==="finish"&&ci(),ie&&$.time>70&&ci()}let r=W_(i*$.timeScale,i);de.updateLights($,r),de.fx.uniforms.uAb.value=Math.min(1,cn*1.4+Br*.6),de.fx.uniforms.uSlow.value=1-$.timeScale;let o=de.fx.uniforms.uFade.value;if(de.fx.uniforms.uFade.value=An(o,Or,3,i),de.fx.uniforms.uFlash.value=Br*.12,e||(C_(),de.render($,i)),!ie&&Xi==="play"){if($.shift){let c=$.shift.clock;lt("timer").firstChild.nodeValue=c.toFixed(1),lt("timer").style.color=c<10?"#e8443a":""}else lt("timer").firstChild.nodeValue=$.time.toFixed(1),lt("timer").style.color=$.time>$.par?"#e8443a":"";(td-=i)<=0&&(lt("combo").style.display="none"),Wu>0&&(Wu-=i)<=0&&Ju(),lt("guide").querySelector("svg").style.transform=`rotate(${$.nav.arrow||0}rad)`,$_(),q_(),_0();let a=$.state,l=lt("count");if(a==="intro"&&!$.introHold){let c=3-Math.floor($.introT/3.4*3);l.textContent!==String(c)&&c>0&&(l.textContent=c,Dt.play("count"))}else a==="play"&&$.time<.8?l.textContent!=="GO!"&&(l.textContent="GO!",Dt.play("go")):l.textContent=""}Xu-=i,Xu<=0&&lt("call").classList.remove("on"),qu-=i,qu<=0&&lt("flash").classList.remove("on"),Yu-=i,Yu<=0&&lt("nurseSay").classList.remove("on"),Sc-=i,Sc<=0&&lt("patientSay").classList.remove("on"),$u-=i,!ie&&Xi==="play"&&!e&&A_(i,$u>0),k_(i),Dt.setRoll(ie?$.bed.speed()*.4:$.bed.speed(),cn),Dt.tick(ae(Math.abs($.bed.speed())/6,0,1),!ie&&Xi==="play"&&!jn&&$.state!=="intro"),Hu++,i>.026&&Gu++,Vu+=i,Vu>3&&(Gu/Hu>.5&&de.quality>0&&(de.setQuality(de.quality-1),Cn.set("quality",de.quality)),Vu=0,Hu=0,Gu=0)}catch(n){let s=lt("err");s.style.display="block",s.textContent.includes(n.message)||(s.textContent+=(n.stack||n.message)+`
`)}}location.search.includes("test")&&(window.__t={showLab:qs,startTest:g0,lab:Ye,getTest:()=>re,get game(){return $},R:()=>de,audio:Dt,startLevel:Xs,startShift:Hr,startEscape:Ys,showEscapeMenu:y0,showLevels:$s,showScreen:Re,startDemo:ci,autopilot:Uu,go(){lt("bgo")?.click()},frame:Ec,followCalls:Fu,setMode(i){Ae=i},get screen(){return Xi},run(i,t,e=1/30){let n=Math.round(i/e);for(let s=0;s<n;s++)Ec(e,typeof t=="function"?t($,e):t,!0);Ec(e,typeof t=="function"?t($,e):t)}});
/*! Bundled license information:

three180/build/three.core.js:
three180/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
