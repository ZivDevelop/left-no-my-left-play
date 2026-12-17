var Jp=Object.defineProperty;var Kp=(i,t)=>{for(var e in t)Jp(i,e,{get:t[e],enumerable:!0})};var yd=0,lh=1,Md=2;var ch=1,Ha=2,hi=3,Ai=0,qe=1,fe=2,Kn=0,ps=1,ui=2,hh=3,uh=4,bd=5,Xi=100,Ed=101,Sd=102,wd=103,Td=104,Ad=200,Rd=201,Cd=202,Pd=203,da=204,fa=205,Id=206,Ld=207,Dd=208,Ud=209,Nd=210,Fd=211,Bd=212,Od=213,zd=214,ka=0,Ga=1,Va=2,ms=3,Wa=4,Xa=5,qa=6,Ya=7,$a=0,Hd=1,kd=2,Ii=0,Za=1,Ja=2,Ka=3,Li=4,Qa=5,ja=6,tl=7,Jc="attached",Gd="detached",dh=300,Es=301,Ss=302,el=303,nl=304,Mo=306,_n=1e3,oi=1001,pa=1002,yn=1003,Vd=1004;var bo=1005;var Jn=1006,il=1007;var di=1008;var Qn=1009,fh=1010,ph=1011,hr=1012,sl=1013,Ki=1014,zn=1015,mn=1016,rl=1017,ol=1018,ur=1020,mh=35902,gh=35899,xh=1021,vh=1022,Ln=1023,js=1026,dr=1027,al=1028,ll=1029,_h=1030,cl=1031;var hl=1033,Eo=33776,So=33777,wo=33778,To=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,xl=37496,vl=37808,_l=37809,yl=37810,Ml=37811,bl=37812,El=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Ul=36495,Nl=36283,Fl=36284,Bl=36285,Ol=36286;var Xr=2300,ma=2301,ua=2302,Kc=2400,Qc=2401,jc=2402;var Wd=3200,Xd=3201;var zl=0,qd=1,Di="",ge="srgb",gs="srgb-linear",qr="linear",xe="srgb";var ds=7680;var th=519,Yd=512,$d=513,Zd=514,yh=515,Jd=516,Kd=517,Qd=518,jd=519,eh=35044;var Mh="300 es",Zn=2e3,Yr=2001;var Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,ga=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Qp(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function Ur(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==p){let g=1-a,m=l*d+c*f+u*p+h*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),b=Math.atan2(w,m*y);g=Math.sin(g*b)/w,a=Math.sin(a*b)/w}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,u=u*g+p*v,h=h*g+x*v,g===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new P,Gu=new Qe,ie=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],w=s[2],b=s[5],A=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*g+a*_+l*b,r[6]=o*m+a*v+l*A,r[1]=c*x+u*y+h*w,r[4]=c*g+u*_+h*b,r[7]=c*m+u*v+h*A,r[2]=d*x+f*y+p*w,r[5]=d*g+f*_+p*b,r[8]=d*m+f*v+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new ie;function bh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=$r("canvas");return i.style.display="block",i}var Vu={};function tr(i){i in Vu||(Vu[i]=!0,console.warn(i))}function ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}var le=jp();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=$r("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sc(s[o].image)):r.push(Sc(s[o]))}else r=Sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var e0=0,wc=new P,nn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=Jn,o=di,a=Ln,l=Qn,c=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ws(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=dh;nn.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,w=(m+1)/2,b=(u+d)/4,A=(h+x)/4,I=(p+g)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=A/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=I/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new nn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Vo.subVectors(this.max,Nr),Hs.subVectors(t.a,Nr),ks.subVectors(t.b,Nr),Gs.subVectors(t.c,Nr),Oi.subVectors(ks,Hs),zi.subVectors(Gs,ks),ls.subVectors(Hs,Gs);let e=[0,-Oi.z,Oi.y,0,-zi.z,zi.y,0,-ls.z,ls.y,Oi.z,0,-Oi.x,zi.z,0,-zi.x,ls.z,0,-ls.x,-Oi.y,Oi.x,0,-zi.y,zi.x,0,-ls.y,ls.x,0];return!Tc(e,Hs,ks,Gs,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Tc(e,Hs,ks,Gs,Vo))?!1:(Wo.crossVectors(Oi,zi),e=[Wo.x,Wo.y,Wo.z],Tc(e,Hs,ks,Gs,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new P,new P,new P,new P,new P,new P,new P,new P],qn=new P,Go=new An,Hs=new P,ks=new P,Gs=new P,Oi=new P,zi=new P,ls=new P,Nr=new P,Vo=new P,Wo=new P,cs=new P;function Tc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var n0=new An,Fr=new P,Ac=new P,ai=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Ac)),this.expandByPoint(Fr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bi=new P,Rc=new P,Xo=new P,Hi=new P,Cc=new P,qo=new P,Pc=new P,Jr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rc.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xo),a=Hi.dot(this.direction),l=-Hi.dot(Xo),c=Hi.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Rc).addScaledVector(Xo,d),f}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){Cc.subVectors(e,t),qo.subVectors(n,t),Pc.crossVectors(Cc,qo);let o=this.direction.dot(Pc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);let l=a*this.direction.dot(qo.crossVectors(Hi,qo));if(l<0)return null;let c=a*this.direction.dot(Cc.cross(Hi));if(c<0||l+c>o)return null;let u=-a*Hi.dot(Pc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ki.crossVectors(n,wn),ki.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ki.crossVectors(n,wn)),ki.normalize(),Yo.crossVectors(wn,ki),s[0]=ki.x,s[4]=Yo.x,s[8]=wn.x,s[1]=ki.y,s[5]=Yo.y,s[9]=wn.y,s[2]=ki.z,s[6]=Yo.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],w=n[15],b=s[0],A=s[4],I=s[8],M=s[12],E=s[1],L=s[5],F=s[9],z=s[13],Y=s[2],k=s[6],$=s[10],ot=s[14],Z=s[3],ft=s[7],vt=s[11],St=s[15];return r[0]=o*b+a*E+l*Y+c*Z,r[4]=o*A+a*L+l*k+c*ft,r[8]=o*I+a*F+l*$+c*vt,r[12]=o*M+a*z+l*ot+c*St,r[1]=u*b+h*E+d*Y+f*Z,r[5]=u*A+h*L+d*k+f*ft,r[9]=u*I+h*F+d*$+f*vt,r[13]=u*M+h*z+d*ot+f*St,r[2]=p*b+x*E+g*Y+m*Z,r[6]=p*A+x*L+g*k+m*ft,r[10]=p*I+x*F+g*$+m*vt,r[14]=p*M+x*z+g*ot+m*St,r[3]=y*b+_*E+v*Y+w*Z,r[7]=y*A+_*L+v*k+w*ft,r[11]=y*I+_*F+v*$+w*vt,r[15]=y*M+_*z+v*ot+w*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*m+a*d*m,_=p*d*c-u*g*c-p*l*f+o*g*f+u*l*m-o*d*m,v=u*x*c-p*h*c+p*a*f-o*x*f-u*a*m+o*h*m,w=p*h*l-u*x*l-p*a*d+o*x*d+u*a*g-o*h*g,b=e*y+n*_+s*v+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return t[0]=y*A,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*m-n*d*m)*A,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*A,t[4]=_*A,t[5]=(u*g*r-p*d*r+p*s*f-e*g*f-u*s*m+e*d*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=v*A,t[9]=(p*h*r-u*x*r-p*n*f+e*x*f+u*n*m-e*h*m)*A,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*A,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*A,t[12]=w*A,t[13]=(u*x*s-p*h*s+p*n*d-e*x*d-u*n*g+e*h*g)*A,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,y=l*c,_=l*u,v=l*h,w=n.x,b=n.y,A=n.z;return s[0]=(1-(x+m))*w,s[1]=(f+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+_)*A,s[9]=(g-y)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let c=1/r,u=1/o,h=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new P,Yn=new Kt,i0=new P(0,0,0),s0=new P(1,1,1),ki=new P,Yo=new P,wn=new P,qu=new Kt,Yu=new Qe,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,$u=new P,Ws=new Qe,Ei=new Kt,$o=new P,Br=new P,o0=new P,a0=new Qe,Zu=new P(1,0,0),Ju=new P(0,1,0),Ku=new P(0,0,1),Qu={type:"added"},l0={type:"removed"},Xs={type:"childadded",child:null},Ic={type:"childremoved",child:null},Re=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new je,n=new Qe,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ie}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Br,$o,this.up):Ei.lookAt($o,Br,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,o0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new P,Si=new P,Lc=new P,wi=new P,qs=new P,Ys=new P,ju=new P,Dc=new P,Uc=new P,Nc=new P,Fc=new ce,Bc=new ce,Oc=new ce,Wi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Si.subVectors(n,e),Lc.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Si),l=$n.dot(Lc),c=Si.dot(Si),u=Si.dot(Lc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fc.setScalar(0),Bc.setScalar(0),Oc.setScalar(0),Fc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Si.subVectors(t,e),$n.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),$n.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Dc.subVectors(t,n);let l=qs.dot(Dc),c=Ys.dot(Dc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,s);let u=qs.dot(Uc),h=Ys.dot(Uc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(qs,o);Nc.subVectors(t,r);let f=qs.dot(Nc),p=Ys.dot(Nc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ys,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return ju.subVectors(r,s),a=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(ju,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Qp(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zc(o,r,t+1/3),this.g=zc(o,r,t),this.b=zc(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return le.workingToColorSpace(on.copy(this),t),Math.round(oe(on.r*255,0,255))*65536+Math.round(oe(on.g*255,0,255))*256+Math.round(oe(on.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=ge){le.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Zo);let n=Mc(Gi.h,Zo.h,e),s=Mc(Gi.s,Zo.s,e),r=Mc(Gi.l,Zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new It;It.NAMES=nf;var c0=0,Ci=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=ps,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fn=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new P,Jo=new at,h0=0,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var xs=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},u0=0,Fn=new Kt,Hc=new Re,$s=new P,Tn=new An,Or=new An,Je=new P,ve=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bh(t)?Qr:xs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Tn.min,Or.min),Tn.expandByPoint(Je),Je.addVectors(Tn.max,Or.max),Tn.expandByPoint(Je)):(Tn.expandByPoint(Or.min),Tn.expandByPoint(Or.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Je.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),Je.add($s)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let c=new P,u=new P,h=new P,d=new at,f=new at,p=new at,x=new P,g=new P;function m(I,M,E){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,E),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(L),a[I].add(x),a[M].add(x),a[E].add(x),l[I].add(g),l[M].add(g),l[E].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,M=y.length;I<M;++I){let E=y[I],L=E.start,F=E.count;for(let z=L,Y=L+F;z<Y;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new P,v=new P,w=new P,b=new P;function A(I){w.fromBufferAttribute(s,I),b.copy(w);let M=a[I];_.copy(M),_.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(b,M);let L=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,L)}for(let I=0,M=y.length;I<M;++I){let E=y[I],L=E.start,F=E.count;for(let z=L,Y=L+F;z<Y;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Ke(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new Kt,hs=new Jr,Ko=new ai,ed=new P,Qo=new P,jo=new P,ta=new P,kc=new P,ea=new P,nd=new P,na=new P,W=class extends Re{constructor(t=new ve,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(kc.fromBufferAttribute(h,t),o?ea.addScaledVector(kc,u):ea.addScaledVector(kc.sub(e),u))}e.add(ea)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Ko.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ko,ed)===null||hs.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),hs.copy(t.ray).applyMatrix4(td),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let b=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);s=ia(this,m,t,n,c,u,h,b,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=ia(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let b=v,A=v+1,I=v+2;s=ia(this,m,t,n,c,u,h,b,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=ia(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function d0(i,t,e,n,s,r,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ai,a),l===null)return null;na.copy(a),na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Qo),i.getVertexPosition(l,jo),i.getVertexPosition(c,ta);let u=d0(i,t,e,n,Qo,jo,ta,nd);if(u){let h=new P;Wi.getBarycoord(nd,Qo,jo,ta,h),s&&(u.uv=Wi.getInterpolatedAttribute(s,a,l,c,h,new at)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,a,l,c,h,new at)),o&&(u.normal=Wi.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Wi.getNormal(Qo,jo,ta,d.normal),u.face=d,u.barycoord=h}return u}var Me=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function p(x,g,m,y,_,v,w,b,A,I,M){let E=v/A,L=w/I,F=v/2,z=w/2,Y=b/2,k=A+1,$=I+1,ot=0,Z=0,ft=new P;for(let vt=0;vt<$;vt++){let St=vt*L-z;for(let Bt=0;Bt<k;Bt++){let Xt=Bt*E-F;ft[x]=Xt*y,ft[g]=St*_,ft[m]=Y,c.push(ft.x,ft.y,ft.z),ft[x]=0,ft[g]=0,ft[m]=b>0?1:-1,u.push(ft.x,ft.y,ft.z),h.push(Bt/A),h.push(1-vt/I),ot+=1}}for(let vt=0;vt<I;vt++)for(let St=0;St<A;St++){let Bt=d+St+k*vt,Xt=d+St+k*(vt+1),U=d+(St+1)+k*(vt+1),G=d+(St+1)+k*vt;l.push(Bt,Xt,G),l.push(Xt,U,G),Z+=6}a.addGroup(f,Z,M),f+=Z,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function f0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Ui={clone:Ts,merge:cn},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new P,id=new at,sd=new at,ke=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Js=1,ya=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new ke(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new ke(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new ke(Zs,Js,t,e);a.layers=this.layers,this.add(a);let l=new ke(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new ke(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},to=class extends nn{constructor(t=[],e=Es,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Kn});r.uniforms.tEquirect.value=e;let o=new W(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=Jn),new ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},g0={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var li=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rd=new P,od=new ce,ad=new ce,x0=new P,ld=new Kt,sa=new P,Gc=new ai,cd=new Kt,Vc=new Jr,eo=class extends W{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jc,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gc.copy(this.boundingSphere),Gc.applyMatrix4(s),t.ray.intersectsSphere(Gc)!==!1&&(cd.copy(s).invert(),Vc.copy(t.ray).applyMatrix4(cd),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;od.fromBufferAttribute(s.attributes.skinIndex,t),ad.fromBufferAttribute(s.attributes.skinWeight,t),rd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ad.getComponent(r);if(o!==0){let a=od.getComponent(r);ld.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(x0.copy(rd).applyMatrix4(ld),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ir=class extends Re{constructor(){super(),this.isBone=!0,this.type="Bone"}},no=class extends nn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=yn,u=yn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hd=new Kt,v0=new Kt,io=class i{constructor(t=[],e=[]){this.uuid=ws(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:v0;hd.multiplyMatrices(a,e[r]),hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new no(e,t,t,Ln,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ir),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},sr=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new Kt,ud=new Kt,ra=[],dd=new An,_0=new Kt,zr=new W,Hr=new ai,an=class extends W{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),dd.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Hr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),ud.multiplyMatrices(n,Ks),zr.matrixWorld=ud,zr.raycast(t,ra);for(let o=0,a=ra.length;o<a;o++){let l=ra[o];l.instanceId=r,l.object=this,e.push(l)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,al,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wc=new P,y0=new P,M0=new ie,Bn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wc.subVectors(n,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||M0.getNormalMatrix(t),s=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new ai,b0=new at(.5,.5),oa=new P,rr=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,f-u,m-p,w-y).normalize(),s[1].setComponents(c+o,f+u,m+p,w+y).normalize(),s[2].setComponents(c+a,f+h,m+x,w+_).normalize(),s[3].setComponents(c-a,f-h,m-x,w-_).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,w-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-v).normalize(),e===Zn)s[5].setComponents(c+l,f+d,m+g,w+v).normalize();else if(e===Yr)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=b0.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rn=class extends nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},so=class extends nn{constructor(t,e,n=Ki,s,r,o,a=yn,l=yn,c,u=js,h=1){if(u!==js&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ro=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class i extends ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,p=n*2+r,x=s+1,g=new P,m=new P;for(let y=0;y<=p;y++){let _=0,v=0,w=0,b=0;if(y<=n){let M=y/n,E=M*Math.PI/2;v=-u-t*Math.cos(E),w=t*Math.sin(E),b=-t*Math.cos(E),_=M*h}else if(y<=n+r){let M=(y-n)/r;v=-u+M*e,w=t,b=0,_=h+M*d}else{let M=(y-n-r)/n,E=M*Math.PI/2;v=u+t*Math.sin(E),w=t*Math.cos(E),b=t*Math.sin(E),_=h+d+M*h}let A=Math.max(0,Math.min(1,_/f)),I=0;y===0?I=.5/s:y===p&&(I=-.5/s);for(let M=0;M<=s;M++){let E=M/s,L=E*Math.PI*2,F=Math.sin(L),z=Math.cos(L);m.x=-w*z,m.y=v,m.z=w*F,a.push(m.x,m.y,m.z),g.set(-w*z,b,w*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+I,A)}if(y>0){let M=(y-1)*x;for(let E=0;E<s;E++){let L=M+E,F=M+E+1,z=y*x+E,Y=y*x+E+1;o.push(L,F,z),o.push(F,Y,z)}}}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,u=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},tn=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function y(){let v=new P,w=new P,b=0,A=(e-t)/n;for(let I=0;I<=r;I++){let M=[],E=I/r,L=E*(e-t)+t;for(let F=0;F<=s;F++){let z=F/s,Y=z*l+a,k=Math.sin(Y),$=Math.cos(Y);w.x=L*k,w.y=-E*n+g,w.z=L*$,h.push(w.x,w.y,w.z),v.set(k,A,$).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-E),M.push(p++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let E=x[M][I],L=x[M+1][I],F=x[M+1][I+1],z=x[M][I+1];(t>0||M!==0)&&(u.push(E,L,z),b+=3),(e>0||M!==r-1)&&(u.push(L,F,z),b+=3)}c.addGroup(m,b,0),m+=b}function _(v){let w=p,b=new at,A=new P,I=0,M=v===!0?t:e,E=v===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let Y=F/s*l+a,k=Math.cos(Y),$=Math.sin(Y);A.x=M*$,A.y=g*E,A.z=M*k,h.push(A.x,A.y,A.z),d.push(0,E,0),b.x=k*.5+.5,b.y=$*.5*E+.5,f.push(b.x,b.y),p++}for(let F=0;F<s;F++){let z=w+F,Y=L+F;v===!0?u.push(Y,Y+1,z):u.push(Y+1,Y,z),I+=3}c.addGroup(m,I,v===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Kt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},or=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ba=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var aa=new P,Xc=new Sh,qc=new Sh,Yc=new Sh,On=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(aa.subVectors(s[0],s[1]).add(s[0]),c=aa);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Xc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),qc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),Yc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),qc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Yc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function E0(i,t){let e=1-i;return e*e*t}function S0(i,t){return 2*(1-i)*i*t}function w0(i,t){return i*i*t}function Vr(i,t,e,n){return E0(i,t)+S0(i,e)+w0(i,n)}function T0(i,t){let e=1-i;return e*e*e*t}function A0(i,t){let e=1-i;return 3*e*e*i*t}function R0(i,t){return 3*(1-i)*i*i*t}function C0(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return T0(i,t)+A0(i,e)+R0(i,n)+C0(i,s)}var oo=class extends Pn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Pn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ao=class extends Pn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Pn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y),Vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(fd(a,l.x,c.x,u.x,h.x),fd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:On,CubicBezierCurve:oo,CubicBezierCurve3:Ea,EllipseCurve:or,LineCurve:ao,LineCurve3:Sa,QuadraticBezierCurve:lo,QuadraticBezierCurve3:co,SplineCurve:ho}),Ta=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wa[s.type]().fromJSON(s))}return this}},uo=class extends Ta{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ao(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new lo(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new oo(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ar=class extends uo{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new uo().fromJSON(s))}return this}};function P0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=N0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return fo(r,o,e,a,l,c,0),o}function sf(i,t,e,n,s){let r;if(s===q0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=pd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=pd(o/n|0,i[o],i[o+1],r);return r&&lr(r,r.next)&&(mo(r),r=r.next),r}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&H0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?L0(i,n,s,r):I0(i)){t.push(l.i,i.i,c.i),mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=D0(vs(i),t),fo(i,t,e,n,s,r,2)):o===2&&U0(i,t,e,n,s,r):fo(vs(i),t,e,n,s,r,1);break}}}function I0(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Gr(s,a,r,l,o,c,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function L0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),m=nh(f,p,t,e,n),y=nh(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gr(a,u,l,h,c,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Gr(a,u,l,h,c,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gr(a,u,l,h,c,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Gr(a,u,l,h,c,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function D0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!lr(n,s)&&of(n,e,e.next,s)&&po(n,s)&&po(s,n)&&(t.push(n.i,e.i,s.i),mo(e),mo(e.next),e=i=s),e=e.next}while(e!==i);return vs(e)}function U0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&V0(o,a)){let l=af(o,a);o=vs(o,o.next),l=vs(l,l.next),fo(o,t,e,n,s,r,0),fo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function N0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=sf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(G0(c))}s.sort(F0);for(let r=0;r<s.length;r++)e=B0(s[r],e);return e}function F0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function B0(i,t){let e=O0(i,t);if(!e)return t;let n=af(e,i);return vs(n,n.next),vs(e,e.next)}function O0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(lr(i,e))return e;do{if(lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);po(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&z0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function z0(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function H0(i,t,e,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k0(s)}function k0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Gr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rf(i,t,e,n,s,r,o,a)}function V0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!W0(i,t)&&(po(i,t)&&po(t,i)&&X0(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||lr(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lr(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=ca(Fe(i,t,e)),r=ca(Fe(i,t,n)),o=ca(Fe(e,n,i)),a=ca(Fe(e,n,t));return!!(s!==r&&o!==a||s===0&&la(i,e,t)||r===0&&la(i,n,t)||o===0&&la(e,i,n)||a===0&&la(e,t,n))}function la(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ca(i){return i>0?1:i<0?-1:0}function W0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function po(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function X0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function af(i,t){let e=ih(i.i,i.x,i.y),n=ih(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pd(i,t,e,n){let s=ih(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var sh=class{static triangulate(t,e,n=2){return P0(t,e,n)}},fs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];md(t),gd(n,t);let o=t.length;e.forEach(md);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gd(n,e[l]);let a=sh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var go=class i extends ve{constructor(t=new ar([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Y0,_,v=!1,w,b,A,I;m&&(_=m.getSpacedPoints(u),v=!0,d=!1,w=m.computeFrenetFrames(u,!1),b=new P,A=new P,I=new P),d||(g=0,f=0,p=0,x=0);let M=a.extractPoints(c),E=M.shape,L=M.holes;if(!fs.isClockWise(E)){E=E.reverse();for(let tt=0,rt=L.length;tt<rt;tt++){let nt=L[tt];fs.isClockWise(nt)&&(L[tt]=nt.reverse())}}function z(tt){let nt=10000000000000001e-36,it=tt[0];for(let Mt=1;Mt<=tt.length;Mt++){let ut=Mt%tt.length,ct=tt[ut],Dt=ct.x-it.x,Gt=ct.y-it.y,C=Dt*Dt+Gt*Gt,S=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(it.x),Math.abs(it.y)),q=nt*S*S;if(C<=q){tt.splice(ut,1),Mt--;continue}it=ct}}z(E),L.forEach(z);let Y=L.length,k=E;for(let tt=0;tt<Y;tt++){let rt=L[tt];E=E.concat(rt)}function $(tt,rt,nt){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(rt,nt)}let ot=E.length;function Z(tt,rt,nt){let it,Mt,ut,ct=tt.x-rt.x,Dt=tt.y-rt.y,Gt=nt.x-tt.x,C=nt.y-tt.y,S=ct*ct+Dt*Dt,q=ct*C-Dt*Gt;if(Math.abs(q)>Number.EPSILON){let et=Math.sqrt(S),dt=Math.sqrt(Gt*Gt+C*C),st=rt.x-Dt/et,kt=rt.y+ct/et,bt=nt.x-C/dt,Ot=nt.y+Gt/dt,zt=((bt-st)*C-(Ot-kt)*Gt)/(ct*C-Dt*Gt);it=st+ct*zt-tt.x,Mt=kt+Dt*zt-tt.y;let gt=it*it+Mt*Mt;if(gt<=2)return new at(it,Mt);ut=Math.sqrt(gt/2)}else{let et=!1;ct>Number.EPSILON?Gt>Number.EPSILON&&(et=!0):ct<-Number.EPSILON?Gt<-Number.EPSILON&&(et=!0):Math.sign(Dt)===Math.sign(C)&&(et=!0),et?(it=-Dt,Mt=ct,ut=Math.sqrt(S)):(it=ct,Mt=Dt,ut=Math.sqrt(S/2))}return new at(it/ut,Mt/ut)}let ft=[];for(let tt=0,rt=k.length,nt=rt-1,it=tt+1;tt<rt;tt++,nt++,it++)nt===rt&&(nt=0),it===rt&&(it=0),ft[tt]=Z(k[tt],k[nt],k[it]);let vt=[],St,Bt=ft.concat();for(let tt=0,rt=Y;tt<rt;tt++){let nt=L[tt];St=[];for(let it=0,Mt=nt.length,ut=Mt-1,ct=it+1;it<Mt;it++,ut++,ct++)ut===Mt&&(ut=0),ct===Mt&&(ct=0),St[it]=Z(nt[it],nt[ut],nt[ct]);vt.push(St),Bt=Bt.concat(St)}let Xt;if(g===0)Xt=fs.triangulateShape(k,L);else{let tt=[],rt=[];for(let nt=0;nt<g;nt++){let it=nt/g,Mt=f*Math.cos(it*Math.PI/2),ut=p*Math.sin(it*Math.PI/2)+x;for(let ct=0,Dt=k.length;ct<Dt;ct++){let Gt=$(k[ct],ft[ct],ut);X(Gt.x,Gt.y,-Mt),it===0&&tt.push(Gt)}for(let ct=0,Dt=Y;ct<Dt;ct++){let Gt=L[ct];St=vt[ct];let C=[];for(let S=0,q=Gt.length;S<q;S++){let et=$(Gt[S],St[S],ut);X(et.x,et.y,-Mt),it===0&&C.push(et)}it===0&&rt.push(C)}}Xt=fs.triangulateShape(tt,rt)}let U=Xt.length,G=p+x;for(let tt=0;tt<ot;tt++){let rt=d?$(E[tt],Bt[tt],G):E[tt];v?(A.copy(w.normals[0]).multiplyScalar(rt.x),b.copy(w.binormals[0]).multiplyScalar(rt.y),I.copy(_[0]).add(A).add(b),X(I.x,I.y,I.z)):X(rt.x,rt.y,0)}for(let tt=1;tt<=u;tt++)for(let rt=0;rt<ot;rt++){let nt=d?$(E[rt],Bt[rt],G):E[rt];v?(A.copy(w.normals[tt]).multiplyScalar(nt.x),b.copy(w.binormals[tt]).multiplyScalar(nt.y),I.copy(_[tt]).add(A).add(b),X(I.x,I.y,I.z)):X(nt.x,nt.y,h/u*tt)}for(let tt=g-1;tt>=0;tt--){let rt=tt/g,nt=f*Math.cos(rt*Math.PI/2),it=p*Math.sin(rt*Math.PI/2)+x;for(let Mt=0,ut=k.length;Mt<ut;Mt++){let ct=$(k[Mt],ft[Mt],it);X(ct.x,ct.y,h+nt)}for(let Mt=0,ut=L.length;Mt<ut;Mt++){let ct=L[Mt];St=vt[Mt];for(let Dt=0,Gt=ct.length;Dt<Gt;Dt++){let C=$(ct[Dt],St[Dt],it);v?X(C.x,C.y+_[u-1].y,_[u-1].x+nt):X(C.x,C.y,h+nt)}}}N(),O();function N(){let tt=s.length/3;if(d){let rt=0,nt=ot*rt;for(let it=0;it<U;it++){let Mt=Xt[it];J(Mt[2]+nt,Mt[1]+nt,Mt[0]+nt)}rt=u+g*2,nt=ot*rt;for(let it=0;it<U;it++){let Mt=Xt[it];J(Mt[0]+nt,Mt[1]+nt,Mt[2]+nt)}}else{for(let rt=0;rt<U;rt++){let nt=Xt[rt];J(nt[2],nt[1],nt[0])}for(let rt=0;rt<U;rt++){let nt=Xt[rt];J(nt[0]+ot*u,nt[1]+ot*u,nt[2]+ot*u)}}n.addGroup(tt,s.length/3-tt,0)}function O(){let tt=s.length/3,rt=0;D(k,rt),rt+=k.length;for(let nt=0,it=L.length;nt<it;nt++){let Mt=L[nt];D(Mt,rt),rt+=Mt.length}n.addGroup(tt,s.length/3-tt,1)}function D(tt,rt){let nt=tt.length;for(;--nt>=0;){let it=nt,Mt=nt-1;Mt<0&&(Mt=tt.length-1);for(let ut=0,ct=u+g*2;ut<ct;ut++){let Dt=ot*ut,Gt=ot*(ut+1),C=rt+it+Dt,S=rt+Mt+Dt,q=rt+Mt+Gt,et=rt+it+Gt;K(C,S,q,et)}}}function X(tt,rt,nt){l.push(tt),l.push(rt),l.push(nt)}function J(tt,rt,nt){pt(tt),pt(rt),pt(nt);let it=s.length/3,Mt=y.generateTopUV(n,s,it-3,it-2,it-1);R(Mt[0]),R(Mt[1]),R(Mt[2])}function K(tt,rt,nt,it){pt(tt),pt(rt),pt(it),pt(rt),pt(nt),pt(it);let Mt=s.length/3,ut=y.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);R(ut[0]),R(ut[1]),R(ut[3]),R(ut[1]),R(ut[2]),R(ut[3])}function pt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function R(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wa[s.type]().fromJSON(s)),new i(n,t.options)}},Y0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-h),new at(d,1-p),new at(x,1-m)]:[new at(a,1-l),new at(u,1-h),new at(f,1-p),new at(g,1-m)]}};function $0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pi=class i extends ve{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new P,d=new at,f=new P,p=new P,x=new P,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let _=n+y*u*s,v=Math.sin(_),w=Math.cos(_);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*w,o.push(h.x,h.y,h.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);let A=l[3*b+0]*v,I=l[3*b+1],M=l[3*b+0]*w;c.push(A,I,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,w=v,b=v+t.length,A=v+t.length+1,I=v+1;r.push(w,b,I),r.push(A,I,b)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Te=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let y=m*d-o;for(let _=0;_<c;_++){let v=_*h-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),w=y+1+c*(m+1),b=y+1+c*m;f.push(_,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_s=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new P,p=new at;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,v=y+n+1,w=y+n+2,b=y+1;a.push(_,v,b),a.push(v,w,b)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ue=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let b=w/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-_),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=u[m][y+1],v=u[m][y],w=u[m+1][y],b=u[m+1][y+1];(m!==0||o>0)&&f.push(_,v,b),(m!==n-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pn=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ci=class i extends ve{constructor(t=new co(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new at,u=new P,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){u=t.getPointAt(_/e,u);let v=o.normals[_],w=o.binormals[_];for(let b=0;b<=s;b++){let A=b/s*Math.PI*2,I=Math.sin(A),M=-Math.cos(A);l.x=M*v.x+I*w.x,l.y=M*v.y+I*w.y,l.z=M*v.z+I*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),b=(s+1)*_+(v-1),A=(s+1)*_+v,I=(s+1)*(_-1)+v;p.push(w,b,I),p.push(b,A,I)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xo=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},te=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ln=class extends te{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var vo=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qc:r=t,a=2*e-n;break;case jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:o=t,l=2*n-e;break;case jc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+y*o[c+w]+_*o[l+w]+v*o[h+w];return r}},Pa=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ia=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Z0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ma;var Yi=class extends In{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Xr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="number";var Ua=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},_o=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends In{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Xr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="vector";var Fa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lf=new Fa,Ba=class{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zi=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$c=new Kt,xd=new P,vd=new P,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _d=new Kt,kr=new P,Zc=new P,rh=class extends Oa{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),kr.setFromMatrixPosition(t.matrixWorld),n.position.copy(kr),Zc.copy(n.position),Zc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zc),n.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),_d.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_d,n.coordinateSystem,n.reversedDepth)}},Ms=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bs=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends Oa{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var za=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},yo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var wh="\\[\\]\\.:\\/",J0=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",K0="[^"+wh.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Th),j0=/(WCOD+)?/.source.replace("WCOD",K0),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),nm=new RegExp("^"+Q0+j0+tm+em+"$"),im=["material","materials","bones","map"],ah=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(t){let e=nm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=ah;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);function Ah(i,t,e,n){let s=sm(n);switch(e){case xh:return i*t;case al:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case cl:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case Eo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case fl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(i){switch(i){case Qn:case fh:return{byteLength:1,components:1};case hr:case ph:case mn:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Ki:case sl:case zn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function um(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`struct PhysicalMaterial {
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
}`,ug=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,zx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Gx=`uniform vec3 color;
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
}`,Vx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:bm,beginnormal_vertex:Em,bsdfs:Sm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Um,common:Nm,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Om,displacementmap_vertex:zm,emissivemap_fragment:Hm,emissivemap_pars_fragment:km,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:sg,envmap_vertex:$m,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:dg,lights_fragment_end:fg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:yg,map_particle_pars_fragment:Mg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Sg,morphcolor_vertex:wg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Rg,normal_fragment_begin:Cg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:Og,opaque_fragment:zg,packing:Hg,premultiplied_alpha_fragment:kg,project_vertex:Gg,dithering_fragment:Vg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:$g,shadowmap_vertex:Zg,shadowmask_pars_fragment:Jg,skinbase_vertex:Kg,skinning_pars_vertex:Qg,skinning_vertex:jg,skinnormal_vertex:tx,specularmap_fragment:ex,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:hx,background_vert:ux,background_frag:dx,backgroundCube_vert:fx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:vx,distanceRGBA_vert:_x,distanceRGBA_frag:yx,equirect_vert:Mx,equirect_frag:bx,linedashed_vert:Ex,linedashed_frag:Sx,meshbasic_vert:wx,meshbasic_frag:Tx,meshlambert_vert:Ax,meshlambert_frag:Rx,meshmatcap_vert:Cx,meshmatcap_frag:Px,meshnormal_vert:Ix,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Ux,meshphysical_vert:Nx,meshphysical_frag:Fx,meshtoon_vert:Bx,meshtoon_frag:Ox,points_vert:zx,points_frag:Hx,shadow_vert:kx,shadow_frag:Gx,sprite_vert:Vx,sprite_frag:Wx},wt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},fi={basic:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:cn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:cn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:cn([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:cn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:cn([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:cn([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:cn([wt.common,wt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:cn([wt.lights,wt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};fi.physical={uniforms:cn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Hl={r:0,b:0,g:0},As=new je,Xx=new Kt;function qx(i,t,e,n,s,r,o){let a=new It(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,w=p(_);w===null?m(a,l):w&&w.isColor&&(m(w,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let w=p(v);w&&(w.isCubeTexture||w.mapping===Mo)?(u===void 0&&(u=new W(new Me(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ts(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),As.copy(v.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(As)),u.material.toneMapped=le.getTransfer(w.colorSpace)!==xe,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new W(new Te(2,2),new ze({name:"BackgroundMaterial",uniforms:Ts(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(w.colorSpace)!==xe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(Hl,Eh(i)),n.buffers.color.setClear(Hl.r,Hl.g,Hl.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g,dispose:y}}function Yx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,L,F,z,Y){let k=!1,$=h(z,F,L);r!==$&&(r=$,c(r.object)),k=f(E,z,F,Y),k&&p(E,z,F,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(E,L,F,z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,L,F){let z=F.wireframe===!0,Y=n[E.id];Y===void 0&&(Y={},n[E.id]=Y);let k=Y[L.id];k===void 0&&(k={},Y[L.id]=k);let $=k[z];return $===void 0&&($=d(l()),k[z]=$),$}function d(E){let L=[],F=[],z=[];for(let Y=0;Y<e;Y++)L[Y]=0,F[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:z,object:E,attributes:{},index:null}}function f(E,L,F,z){let Y=r.attributes,k=L.attributes,$=0,ot=F.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let vt=Y[Z],St=k[Z];if(St===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(St=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(St=E.instanceColor)),vt===void 0||vt.attribute!==St||St&&vt.data!==St.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function p(E,L,F,z){let Y={},k=L.attributes,$=0,ot=F.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let vt=k[Z];vt===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(vt=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(vt=E.instanceColor));let St={};St.attribute=vt,vt&&vt.data&&(St.data=vt.data),Y[Z]=St,$++}r.attributes=Y,r.attributesNum=$,r.index=z}function x(){let E=r.newAttributes;for(let L=0,F=E.length;L<F;L++)E[L]=0}function g(E){m(E,0)}function m(E,L){let F=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;F[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),Y[E]!==L&&(i.vertexAttribDivisor(E,L),Y[E]=L)}function y(){let E=r.newAttributes,L=r.enabledAttributes;for(let F=0,z=L.length;F<z;F++)L[F]!==E[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function _(E,L,F,z,Y,k,$){$===!0?i.vertexAttribIPointer(E,L,F,Y,k):i.vertexAttribPointer(E,L,F,z,Y,k)}function v(E,L,F,z){x();let Y=z.attributes,k=F.getAttributes(),$=L.defaultAttributeValues;for(let ot in k){let Z=k[ot];if(Z.location>=0){let ft=Y[ot];if(ft===void 0&&(ot==="instanceMatrix"&&E.instanceMatrix&&(ft=E.instanceMatrix),ot==="instanceColor"&&E.instanceColor&&(ft=E.instanceColor)),ft!==void 0){let vt=ft.normalized,St=ft.itemSize,Bt=t.get(ft);if(Bt===void 0)continue;let Xt=Bt.buffer,U=Bt.type,G=Bt.bytesPerElement,N=U===i.INT||U===i.UNSIGNED_INT||ft.gpuType===sl;if(ft.isInterleavedBufferAttribute){let O=ft.data,D=O.stride,X=ft.offset;if(O.isInstancedInterleavedBuffer){for(let J=0;J<Z.locationSize;J++)m(Z.location+J,O.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let J=0;J<Z.locationSize;J++)g(Z.location+J);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let J=0;J<Z.locationSize;J++)_(Z.location+J,St/Z.locationSize,U,vt,D*G,(X+St/Z.locationSize*J)*G,N)}else{if(ft.isInstancedBufferAttribute){for(let O=0;O<Z.locationSize;O++)m(Z.location+O,ft.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let O=0;O<Z.locationSize;O++)g(Z.location+O);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let O=0;O<Z.locationSize;O++)_(Z.location+O,St/Z.locationSize,U,vt,St*G,St/Z.locationSize*O*G,N)}}else if($!==void 0){let vt=$[ot];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(Z.location,vt);break;case 3:i.vertexAttrib3fv(Z.location,vt);break;case 4:i.vertexAttrib4fv(Z.location,vt);break;default:i.vertexAttrib1fv(Z.location,vt)}}}}y()}function w(){I();for(let E in n){let L=n[E];for(let F in L){let z=L[F];for(let Y in z)u(z[Y].object),delete z[Y];delete L[F]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let F in L){let z=L[F];for(let Y in z)u(z[Y].object),delete z[Y];delete L[F]}delete n[E.id]}function A(E){for(let L in n){let F=n[L];if(F[E.id]===void 0)continue;let z=F[E.id];for(let Y in z)u(z[Y].object),delete z[Y];delete F[E.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function $x(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function Jx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=u(p,d,_,f);for(let w=0;w!==_;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Kx(i){let t=new WeakMap;function e(o,a){return a===el?o.mapping=Es:a===nl&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ma(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pr=4,cf=[.125,.215,.35,.446,.526,.582],Ps=20,Rh=new bs,hf=new It,Ch=null,Ph=0,Ih=0,Lh=!1,Cs=(1+Math.sqrt(5))/2,fr=1/Cs,uf=[new P(-Cs,fr,0),new P(Cs,fr,0),new P(-fr,0,Cs),new P(fr,0,Cs),new P(0,Cs,-fr),new P(0,Cs,fr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Qx=new P,gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qx}=r;Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ch,Ph,Ih),this._renderer.xr.enabled=Lh,t.scissorTest=!1,kl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:mn,format:Ln,colorSpace:gs,depthBuffer:!1},s=df(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jx(r)),this._blurMaterial=t1(r,t,e)}return s}_compileMaterial(t){let e=new W(this._lodPlanes[0],t);this._renderer.compile(e,Rh)}_sceneToCubeUV(t,e,n,s,r){let l=new ke(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(hf),h.toneMapping=Ii,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new fn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new W(new Me,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(hf),m=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let w=this._cubeSize;kl(s,v*w,_>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Es||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new W(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;kl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Rh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uf[(s-r-1)%uf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new W(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):Ps;g>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ps}`);let m=[],y=0;for(let A=0;A<Ps;++A){let I=A/x,M=Math.exp(-I*I/2);m.push(M),A===0?y+=M:A<g&&(y+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let v=this._sizeLods[s],w=3*v*(s>_-pr?s-_+pr:0),b=4*(this._cubeSize-v);kl(e,w,b,3*v,2*v),l.setRenderTarget(e),l.render(h,Rh)}};function jx(i){let t=[],e=[],n=[],s=i,r=i-pr+1+cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-pr?l=cf[o-i+pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),_=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let b=0;b<f;b++){let A=b%3*2/3-1,I=b>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(M,x*p*b),_.set(d,g*p*b);let E=[b,b,b,b,b,b];v.set(E,m*p*b)}let w=new ve;w.setAttribute("position",new Ke(y,x)),w.setAttribute("uv",new Ke(_,g)),w.setAttribute("faceIndex",new Ke(v,m)),t.push(w),s>pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function df(i,t,e){let n=new Xe(i,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t1(i,t,e){let n=new Float32Array(Ps),s=new P(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ff(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function pf(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function e1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===nl,u=l===Es||l===Ss;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new gr(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new gr(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,p=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],b=y[_+1],A=y[_+2];d.push(w,b,b,A,A,w)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,b=_+1,A=_+2;d.push(w,b,b,A,A,w)}}else return;let g=new(bh(d)?Qr:xs)(d,1);g.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function s1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){let n=new WeakMap,s=new ce;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*h),A=new Zr(b,v,w,h);A.type=zn,A.needsUpdate=!0;let I=_*4;for(let E=0;E<h;E++){let L=g[E],F=m[E],z=y[E],Y=v*w*4*E;for(let k=0;k<L.count;k++){let $=k*I;f===!0&&(s.fromBufferAttribute(L,k),b[Y+$+0]=s.x,b[Y+$+1]=s.y,b[Y+$+2]=s.z,b[Y+$+3]=0),p===!0&&(s.fromBufferAttribute(F,k),b[Y+$+4]=s.x,b[Y+$+5]=s.y,b[Y+$+6]=s.z,b[Y+$+7]=0),x===!0&&(s.fromBufferAttribute(z,k),b[Y+$+8]=s.x,b[Y+$+9]=s.y,b[Y+$+10]=s.z,b[Y+$+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new at(v,w)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function a1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Df=new nn,mf=new so(1,1),Uf=new Zr,Nf=new _a,Ff=new to,gf=[],xf=[],vf=new Float32Array(16),_f=new Float32Array(9),yf=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),$e(e,n)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),$e(e,n)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),$e(e,n)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mf.compareFunction=yh,r=mf):r=Df,e.setTexture2D(t||r,s)}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nf,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ff,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uf,s)}function A1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return y1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}function R1(i,t){i.uniform1fv(this.addr,t)}function C1(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function P1(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function I1(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function L1(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D1(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U1(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N1(i,t){i.uniform1iv(this.addr,t)}function F1(i,t){i.uniform2iv(this.addr,t)}function B1(i,t){i.uniform3iv(this.addr,t)}function O1(i,t){i.uniform4iv(this.addr,t)}function z1(i,t){i.uniform1uiv(this.addr,t)}function H1(i,t){i.uniform2uiv(this.addr,t)}function k1(i,t){i.uniform3uiv(this.addr,t)}function G1(i,t){i.uniform4uiv(this.addr,t)}function V1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Df,r[o])}function W1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nf,r[o])}function X1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ff,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uf,r[o])}function Y1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return B1;case 35669:case 35673:return O1;case 5125:return z1;case 36294:return H1;case 36295:return k1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function $1(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mf(e,c===void 0?new Uh(a,i,t):new Nh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Fh(a),Mf(e,h)),e=h}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Z1=37297,J1=0;function K1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ef=new ie;function Q1(i){le._getMatrix(Ef,le.workingColorSpace,i);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K1(i.getShaderSource(t),a)}else return r}function j1(i,t){let e=Q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tv(i,t){let e;switch(t){case Za:e="Linear";break;case Ja:e="Reinhard";break;case Ka:e="Cineon";break;case Li:e="ACESFilmic";break;case ja:e="AgX";break;case tl:e="Neutral";break;case Qa:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new P;function ev(){le.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function iv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ao(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(rv,av)}var ov=new Map;function av(i,t){let e=se[t];if(e===void 0){let n=ov.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bh(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(lv,cv)}function cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ha?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function uv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Ss:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function fv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $a:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case kd:t="ENVMAP_BLENDING_ADD";break}return t}function pv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hv(e),c=uv(e),u=dv(e),h=fv(e),d=pv(e),f=nv(e),p=iv(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ao).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ao).join(`
`),m.length>0&&(m+=`
`)):(g=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?se.tonemapping_pars_fragment:"",e.toneMapping!==Ii?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,j1("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),o=Bh(o),o=wf(o,e),o=Tf(o,e),a=Bh(a),a=wf(a,e),a=Tf(a,e),o=Af(o),a=Af(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,v=y+m+a,w=bf(s,s.VERTEX_SHADER,_),b=bf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(w)||"",Y=s.getShaderInfoLog(b)||"",k=F.trim(),$=z.trim(),ot=Y.trim(),Z=!0,ft=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,b);else{let vt=Sf(s,w,"vertex"),St=Sf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+vt+`
`+St)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):($===""||ot==="")&&(ft=!1);ft&&(L.diagnostics={runnable:Z,programLog:k,vertexShader:{log:$,prefix:g},fragmentShader:{log:ot,prefix:m}})}s.deleteShader(w),s.deleteShader(b),I=new mr(s,x),M=sv(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Z1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var gv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zh(t),e.set(t,n)),n}},zh=class{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}};function xv(i,t,e,n,s,r,o){let a=new Kr,l=new Oh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,E,L,F,z){let Y=F.fog,k=z.geometry,$=M.isMeshStandardMaterial?F.environment:null,ot=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),Z=ot&&ot.mapping===Mo?ot.image.height:null,ft=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let vt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,St=vt!==void 0?vt.length:0,Bt=0;k.morphAttributes.position!==void 0&&(Bt=1),k.morphAttributes.normal!==void 0&&(Bt=2),k.morphAttributes.color!==void 0&&(Bt=3);let Xt,U,G,N;if(ft){let _e=fi[ft];Xt=_e.vertexShader,U=_e.fragmentShader}else Xt=M.vertexShader,U=M.fragmentShader,l.update(M),G=l.getVertexShaderID(M),N=l.getFragmentShaderID(M);let O=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),X=z.isInstancedMesh===!0,J=z.isBatchedMesh===!0,K=!!M.map,pt=!!M.matcap,R=!!ot,tt=!!M.aoMap,rt=!!M.lightMap,nt=!!M.bumpMap,it=!!M.normalMap,Mt=!!M.displacementMap,ut=!!M.emissiveMap,ct=!!M.metalnessMap,Dt=!!M.roughnessMap,Gt=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,q=M.iridescence>0,et=M.sheen>0,dt=M.transmission>0,st=Gt&&!!M.anisotropyMap,kt=C&&!!M.clearcoatMap,bt=C&&!!M.clearcoatNormalMap,Ot=C&&!!M.clearcoatRoughnessMap,zt=q&&!!M.iridescenceMap,gt=q&&!!M.iridescenceThicknessMap,Ct=et&&!!M.sheenColorMap,Jt=et&&!!M.sheenRoughnessMap,Vt=!!M.specularMap,Tt=!!M.specularColorMap,re=!!M.specularIntensityMap,B=dt&&!!M.transmissionMap,yt=dt&&!!M.thicknessMap,Et=!!M.gradientMap,Ut=!!M.alphaMap,xt=M.alphaTest>0,ht=!!M.alphaHash,Ht=!!M.extensions,ne=Ii;M.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ae={shaderID:ft,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:U,defines:M.defines,customVertexShaderID:G,customFragmentShaderID:N,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:J,batchingColor:J&&z._colorsTexture!==null,instancing:X,instancingColor:X&&z.instanceColor!==null,instancingMorph:X&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:gs,alphaToCoverage:!!M.alphaToCoverage,map:K,matcap:pt,envMap:R,envMapMode:R&&ot.mapping,envMapCubeUVHeight:Z,aoMap:tt,lightMap:rt,bumpMap:nt,normalMap:it,displacementMap:d&&Mt,emissiveMap:ut,normalMapObjectSpace:it&&M.normalMapType===qd,normalMapTangentSpace:it&&M.normalMapType===zl,metalnessMap:ct,roughnessMap:Dt,anisotropy:Gt,anisotropyMap:st,clearcoat:C,clearcoatMap:kt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Ot,dispersion:S,iridescence:q,iridescenceMap:zt,iridescenceThicknessMap:gt,sheen:et,sheenColorMap:Ct,sheenRoughnessMap:Jt,specularMap:Vt,specularColorMap:Tt,specularIntensityMap:re,transmission:dt,transmissionMap:B,thicknessMap:yt,gradientMap:Et,opaque:M.transparent===!1&&M.blending===ps&&M.alphaToCoverage===!1,alphaMap:Ut,alphaTest:xt,alphaHash:ht,combine:M.combine,mapUv:K&&x(M.map.channel),aoMapUv:tt&&x(M.aoMap.channel),lightMapUv:rt&&x(M.lightMap.channel),bumpMapUv:nt&&x(M.bumpMap.channel),normalMapUv:it&&x(M.normalMap.channel),displacementMapUv:Mt&&x(M.displacementMap.channel),emissiveMapUv:ut&&x(M.emissiveMap.channel),metalnessMapUv:ct&&x(M.metalnessMap.channel),roughnessMapUv:Dt&&x(M.roughnessMap.channel),anisotropyMapUv:st&&x(M.anisotropyMap.channel),clearcoatMapUv:kt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:bt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(M.sheenRoughnessMap.channel),specularMapUv:Vt&&x(M.specularMap.channel),specularColorMapUv:Tt&&x(M.specularColorMap.channel),specularIntensityMapUv:re&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:yt&&x(M.thicknessMap.channel),alphaMapUv:Ut&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(it||Gt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(K||Ut),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:D,skinning:z.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:K&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===xe,decodeVideoTextureEmissive:ut&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fe,flipSided:M.side===qe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&M.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)E.push(L),E.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(E,M),_(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function _(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let E=p[M.type],L;if(E){let F=fi[E];L=Ui.clone(F.uniforms)}else L=M.uniforms;return L}function w(M,E){let L;for(let F=0,z=u.length;F<z;F++){let Y=u[F];if(Y.cacheKey===E){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new mv(i,E,M,r),u.push(L)),L}function b(M){if(--M.usedTimes===0){let E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:I}}function vv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,p,x,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),t++,m}function a(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||_v),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function yv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pf,i.set(n,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new It};break;case"SpotLight":e={position:new P,direction:new P,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ev=0;function Sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wv(i){let t=new Mv,e=bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Kt,o=new Kt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,w=0,b=0,A=0;c.sort(Sv);for(let M=0,E=c.length;M<E;M++){let L=c[M],F=L.color,z=L.intensity,Y=L.distance,k=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*z,h+=F.g*z,d+=F.b*z;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],z);A++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ot=L.shadow,Z=e.get(L);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=$,f++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(F).multiplyScalar(z),$.distance=Y,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[x]=$;let ot=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,ot.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[x]=ot.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=k,v++}x++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(F).multiplyScalar(z),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=$,g++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let ot=L.shadow,Z=e.get(L);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,Z.shadowCameraNear=ot.camera.near,Z.shadowCameraFar=ot.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=L.shadow.matrix,_++}n.point[p]=$,p++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(z),$.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[m]=$,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==w||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,I.directionalLength=f,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=w,I.numLightProbes=A,n.version=Ev++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function If(i){let t=new wv(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Tv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`;function Cv(i,t,e){let n=new rr,s=new at,r=new at,o=new ce,a=new Aa({depthPacking:Xd}),l=new Ra,c={},u=e.maxTextureSize,h={[Ai]:qe,[qe]:Ai,[fe]:fe},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new W(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let m=this.type;this.render=function(b,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Kn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=m!==hi&&this.type===hi,Y=m===hi&&this.type!==hi;for(let k=0,$=b.length;k<$;k++){let ot=b[k],Z=ot.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ft=Z.getFrameExtents();if(s.multiply(ft),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,Z.mapSize.y=r.y)),Z.map===null||z===!0||Y===!0){let St=this.type!==hi?{minFilter:yn,magFilter:yn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Xe(s.x,s.y,St),Z.map.texture.name=ot.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let vt=Z.getViewportCount();for(let St=0;St<vt;St++){let Bt=Z.getViewport(St);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),F.viewport(o),Z.updateMatrices(ot,St),n=Z.getFrustum(),v(A,I,Z.camera,ot,this.type)}Z.isPointLightShadow!==!0&&this.type===hi&&y(Z,I),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,E,L)};function y(b,A){let I=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xe(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,I,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,I,f,x,null)}function _(b,A,I,M){let E=null,L=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=E.uuid,z=A.uuid,Y=c[F];Y===void 0&&(Y={},c[F]=Y);let k=Y[z];k===void 0&&(k=E.clone(),Y[z]=k,A.addEventListener("dispose",w)),E=k}if(E.visible=A.visible,E.wireframe=A.wireframe,M===hi?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:h[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=I}return E}function v(b,A,I,M,E){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===hi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let z=t.update(b),Y=b.material;if(Array.isArray(Y)){let k=z.groups;for(let $=0,ot=k.length;$<ot;$++){let Z=k[$],ft=Y[Z.materialIndex];if(ft&&ft.visible){let vt=_(b,ft,M,E);b.onBeforeShadow(i,b,A,I,z,vt,Z),i.renderBufferDirect(I,null,z,vt,b,Z),b.onAfterShadow(i,b,A,I,z,vt,Z)}}}else if(Y.visible){let k=_(b,Y,M,E);b.onBeforeShadow(i,b,A,I,z,k,null),i.renderBufferDirect(I,null,z,k,b,null),b.onAfterShadow(i,b,A,I,z,k,null)}}let F=b.children;for(let z=0,Y=F.length;z<Y;z++)v(F[z],A,I,M,E)}function w(b){b.target.removeEventListener("dispose",w);for(let I in c){let M=c[I],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var Pv={[ka]:Ga,[Va]:qa,[Wa]:Ya,[ms]:Xa,[Ga]:ka,[qa]:Va,[Ya]:Wa,[Xa]:ms};function Iv(i,t){function e(){let B=!1,yt=new ce,Et=null,Ut=new ce(0,0,0,0);return{setMask:function(xt){Et!==xt&&!B&&(i.colorMask(xt,xt,xt,xt),Et=xt)},setLocked:function(xt){B=xt},setClear:function(xt,ht,Ht,ne,Ae){Ae===!0&&(xt*=ne,ht*=ne,Ht*=ne),yt.set(xt,ht,Ht,ne),Ut.equals(yt)===!1&&(i.clearColor(xt,ht,Ht,ne),Ut.copy(yt))},reset:function(){B=!1,Et=null,Ut.set(-1,0,0,0)}}}function n(){let B=!1,yt=!1,Et=null,Ut=null,xt=null;return{setReversed:function(ht){if(yt!==ht){let Ht=t.get("EXT_clip_control");ht?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),yt=ht;let ne=xt;xt=null,this.setClear(ne)}},getReversed:function(){return yt},setTest:function(ht){ht?O(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(ht){Et!==ht&&!B&&(i.depthMask(ht),Et=ht)},setFunc:function(ht){if(yt&&(ht=Pv[ht]),Ut!==ht){switch(ht){case ka:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=ht}},setLocked:function(ht){B=ht},setClear:function(ht){xt!==ht&&(yt&&(ht=1-ht),i.clearDepth(ht),xt=ht)},reset:function(){B=!1,Et=null,Ut=null,xt=null,yt=!1}}}function s(){let B=!1,yt=null,Et=null,Ut=null,xt=null,ht=null,Ht=null,ne=null,Ae=null;return{setTest:function(_e){B||(_e?O(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(_e){yt!==_e&&!B&&(i.stencilMask(_e),yt=_e)},setFunc:function(_e,yi,ri){(Et!==_e||Ut!==yi||xt!==ri)&&(i.stencilFunc(_e,yi,ri),Et=_e,Ut=yi,xt=ri)},setOp:function(_e,yi,ri){(ht!==_e||Ht!==yi||ne!==ri)&&(i.stencilOp(_e,yi,ri),ht=_e,Ht=yi,ne=ri)},setLocked:function(_e){B=_e},setClear:function(_e){Ae!==_e&&(i.clearStencil(_e),Ae=_e)},reset:function(){B=!1,yt=null,Et=null,Ut=null,xt=null,ht=null,Ht=null,ne=null,Ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,b=null,A=new It(0,0,0),I=0,M=!1,E=null,L=null,F=null,z=null,Y=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ot=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=ot>=2);let ft=null,vt={},St=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Xt=new ce().fromArray(St),U=new ce().fromArray(Bt);function G(B,yt,Et,Ut){let xt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(B,ht),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Et;Ht++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(yt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ht}let N={};N[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(ms),nt(!1),it(lh),O(i.CULL_FACE),tt(Kn);function O(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function D(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function X(B,yt){return h[B]!==yt?(i.bindFramebuffer(B,yt),h[B]=yt,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=yt),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function J(B,yt){let Et=f,Ut=!1;if(B){Et=d.get(yt),Et===void 0&&(Et=[],d.set(yt,Et));let xt=B.textures;if(Et.length!==xt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ht=xt.length;ht<Ht;ht++)Et[ht]=i.COLOR_ATTACHMENT0+ht;Et.length=xt.length,Ut=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(Et)}function K(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let pt={[Xi]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};pt[wd]=i.MIN,pt[Td]=i.MAX;let R={[Ad]:i.ZERO,[Rd]:i.ONE,[Cd]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Bd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(B,yt,Et,Ut,xt,ht,Ht,ne,Ae,_e){if(B===Kn){x===!0&&(D(i.BLEND),x=!1);return}if(x===!1&&(O(i.BLEND),x=!0),B!==bd){if(B!==g||_e!==M){if((m!==Xi||v!==Xi)&&(i.blendEquation(i.FUNC_ADD),m=Xi,v=Xi),_e)switch(B){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,_=null,w=null,b=null,A.set(0,0,0),I=0,g=B,M=_e}return}xt=xt||yt,ht=ht||Et,Ht=Ht||Ut,(yt!==m||xt!==v)&&(i.blendEquationSeparate(pt[yt],pt[xt]),m=yt,v=xt),(Et!==y||Ut!==_||ht!==w||Ht!==b)&&(i.blendFuncSeparate(R[Et],R[Ut],R[ht],R[Ht]),y=Et,_=Ut,w=ht,b=Ht),(ne.equals(A)===!1||Ae!==I)&&(i.blendColor(ne.r,ne.g,ne.b,Ae),A.copy(ne),I=Ae),g=B,M=!1}function rt(B,yt){B.side===fe?D(i.CULL_FACE):O(i.CULL_FACE);let Et=B.side===qe;yt&&(Et=!Et),nt(Et),B.blending===ps&&B.transparent===!1?tt(Kn):tt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ut=B.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ut(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function it(B){B!==yd?(O(i.CULL_FACE),B!==L&&(B===lh?i.cullFace(i.BACK):B===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),L=B}function Mt(B){B!==F&&($&&i.lineWidth(B),F=B)}function ut(B,yt,Et){B?(O(i.POLYGON_OFFSET_FILL),(z!==yt||Y!==Et)&&(i.polygonOffset(yt,Et),z=yt,Y=Et)):D(i.POLYGON_OFFSET_FILL)}function ct(B){B?O(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function Dt(B){B===void 0&&(B=i.TEXTURE0+k-1),ft!==B&&(i.activeTexture(B),ft=B)}function Gt(B,yt,Et){Et===void 0&&(ft===null?Et=i.TEXTURE0+k-1:Et=ft);let Ut=vt[Et];Ut===void 0&&(Ut={type:void 0,texture:void 0},vt[Et]=Ut),(Ut.type!==B||Ut.texture!==yt)&&(ft!==Et&&(i.activeTexture(Et),ft=Et),i.bindTexture(B,yt||N[B]),Ut.type=B,Ut.texture=yt)}function C(){let B=vt[ft];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(B){Xt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Xt.copy(B))}function Jt(B){U.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),U.copy(B))}function Vt(B,yt){let Et=c.get(yt);Et===void 0&&(Et=new WeakMap,c.set(yt,Et));let Ut=Et.get(B);Ut===void 0&&(Ut=i.getUniformBlockIndex(yt,B.name),Et.set(B,Ut))}function Tt(B,yt){let Ut=c.get(yt).get(B);l.get(yt)!==Ut&&(i.uniformBlockBinding(yt,Ut,B.__bindingPointIndex),l.set(yt,Ut))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ft=null,vt={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,b=null,A=new It(0,0,0),I=0,M=!1,E=null,L=null,F=null,z=null,Y=null,Xt.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:D,bindFramebuffer:X,drawBuffers:J,useProgram:K,setBlending:tt,setMaterial:rt,setFlipSided:nt,setCullFace:it,setLineWidth:Mt,setPolygonOffset:ut,setScissorTest:ct,activeTexture:Dt,bindTexture:Gt,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:q,texImage2D:zt,texImage3D:gt,updateUBOMapping:Vt,uniformBlockBinding:Tt,texStorage2D:bt,texStorage3D:Ot,texSubImage2D:et,texSubImage3D:dt,compressedTexSubImage2D:st,compressedTexSubImage3D:kt,scissor:Ct,viewport:Jt,reset:re}}function Lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return f?new OffscreenCanvas(C,S):$r("canvas")}function x(C,S,q){let et=1,dt=Gt(C);if((dt.width>q||dt.height>q)&&(et=q/Math.max(dt.width,dt.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(et*dt.width),kt=Math.floor(et*dt.height);h===void 0&&(h=p(st,kt));let bt=S?p(st,kt):h;return bt.width=st,bt.height=kt,bt.getContext("2d").drawImage(C,0,0,st,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+st+"x"+kt+")."),bt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,S,q,et,dt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st=S;if(S===i.RED&&(q===i.FLOAT&&(st=i.R32F),q===i.HALF_FLOAT&&(st=i.R16F),q===i.UNSIGNED_BYTE&&(st=i.R8)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.R8UI),q===i.UNSIGNED_SHORT&&(st=i.R16UI),q===i.UNSIGNED_INT&&(st=i.R32UI),q===i.BYTE&&(st=i.R8I),q===i.SHORT&&(st=i.R16I),q===i.INT&&(st=i.R32I)),S===i.RG&&(q===i.FLOAT&&(st=i.RG32F),q===i.HALF_FLOAT&&(st=i.RG16F),q===i.UNSIGNED_BYTE&&(st=i.RG8)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RG8UI),q===i.UNSIGNED_SHORT&&(st=i.RG16UI),q===i.UNSIGNED_INT&&(st=i.RG32UI),q===i.BYTE&&(st=i.RG8I),q===i.SHORT&&(st=i.RG16I),q===i.INT&&(st=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGB8UI),q===i.UNSIGNED_SHORT&&(st=i.RGB16UI),q===i.UNSIGNED_INT&&(st=i.RGB32UI),q===i.BYTE&&(st=i.RGB8I),q===i.SHORT&&(st=i.RGB16I),q===i.INT&&(st=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),q===i.UNSIGNED_INT&&(st=i.RGBA32UI),q===i.BYTE&&(st=i.RGBA8I),q===i.SHORT&&(st=i.RGBA16I),q===i.INT&&(st=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),S===i.RGBA){let kt=dt?qr:le.getTransfer(et);q===i.FLOAT&&(st=i.RGBA32F),q===i.HALF_FLOAT&&(st=i.RGBA16F),q===i.UNSIGNED_BYTE&&(st=kt===xe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(C,S){let q;return C?S===null||S===Ki||S===ur?q=i.DEPTH24_STENCIL8:S===zn?q=i.DEPTH32F_STENCIL8:S===hr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ki||S===ur?q=i.DEPTH_COMPONENT24:S===zn?q=i.DEPTH_COMPONENT32F:S===hr&&(q=i.DEPTH_COMPONENT16),q}function w(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Jn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function b(C){let S=C.target;S.removeEventListener("dispose",b),I(S),S.isVideoTexture&&u.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),E(S)}function I(C){let S=n.get(C);if(S.__webglInit===void 0)return;let q=C.source,et=d.get(q);if(et){let dt=et[S.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&M(C),Object.keys(et).length===0&&d.delete(q)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let q=C.source,et=d.get(q);delete et[S.__cacheKey],o.memory.textures--}function E(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let dt=0;dt<S.__webglFramebuffer[et].length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[et][dt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=C.textures;for(let et=0,dt=q.length;et<dt;et++){let st=n.get(q[et]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(q[et])}n.remove(C)}let L=0;function F(){L=0}function z(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function Y(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function k(C,S){let q=n.get(C);if(C.isVideoTexture&&ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(q,C,S);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function $(C,S){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){N(q,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function ot(C,S){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){N(q,C,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function Z(C,S){let q=n.get(C);if(C.version>0&&q.__version!==C.version){O(q,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let ft={[_n]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},vt={[yn]:i.NEAREST,[Vd]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},St={[Yd]:i.NEVER,[jd]:i.ALWAYS,[$d]:i.LESS,[yh]:i.LEQUAL,[Zd]:i.EQUAL,[Qd]:i.GEQUAL,[Jd]:i.GREATER,[Kd]:i.NOTEQUAL};function Bt(C,S){if(S.type===zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Jn||S.magFilter===il||S.magFilter===bo||S.magFilter===di||S.minFilter===Jn||S.minFilter===il||S.minFilter===bo||S.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ft[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ft[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ft[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,vt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,vt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==bo&&S.minFilter!==di||S.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(C,S){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",b));let et=S.source,dt=d.get(et);dt===void 0&&(dt={},d.set(et,dt));let st=Y(S);if(st!==C.__cacheKey){dt[st]===void 0&&(dt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),dt[st].usedTimes++;let kt=dt[C.__cacheKey];kt!==void 0&&(dt[C.__cacheKey].usedTimes--,kt.usedTimes===0&&M(S)),C.__cacheKey=st,C.__webglTexture=dt[st].texture}return q}function U(C,S,q){return Math.floor(Math.floor(C/q)/S)}function G(C,S,q,et){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,et,S.data);else{st.sort((gt,Ct)=>gt.start-Ct.start);let kt=0;for(let gt=1;gt<st.length;gt++){let Ct=st[kt],Jt=st[gt],Vt=Ct.start+Ct.count,Tt=U(Jt.start,S.width,4),re=U(Ct.start,S.width,4);Jt.start<=Vt+1&&Tt===re&&U(Jt.start+Jt.count-1,S.width,4)===Tt?Ct.count=Math.max(Ct.count,Jt.start+Jt.count-Ct.start):(++kt,st[kt]=Jt)}st.length=kt+1;let bt=i.getParameter(i.UNPACK_ROW_LENGTH),Ot=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let gt=0,Ct=st.length;gt<Ct;gt++){let Jt=st[gt],Vt=Math.floor(Jt.start/4),Tt=Math.ceil(Jt.count/4),re=Vt%S.width,B=Math.floor(Vt/S.width),yt=Tt,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,re,B,yt,Et,q,et,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function N(C,S,q){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);let dt=Xt(C,S),st=S.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+q);let kt=n.get(st);if(st.version!==kt.__version||dt===!0){e.activeTexture(i.TEXTURE0+q);let bt=le.getPrimaries(le.workingColorSpace),Ot=S.colorSpace===Di?null:le.getPrimaries(S.colorSpace),zt=S.colorSpace===Di||bt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let gt=x(S.image,!1,s.maxTextureSize);gt=Dt(S,gt);let Ct=r.convert(S.format,S.colorSpace),Jt=r.convert(S.type),Vt=_(S.internalFormat,Ct,Jt,S.colorSpace,S.isVideoTexture);Bt(et,S);let Tt,re=S.mipmaps,B=S.isVideoTexture!==!0,yt=kt.__version===void 0||dt===!0,Et=st.dataReady,Ut=w(S,gt);if(S.isDepthTexture)Vt=v(S.format===dr,S.type),yt&&(B?e.texStorage2D(i.TEXTURE_2D,1,Vt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,gt.width,gt.height,0,Ct,Jt,null));else if(S.isDataTexture)if(re.length>0){B&&yt&&e.texStorage2D(i.TEXTURE_2D,Ut,Vt,re[0].width,re[0].height);for(let xt=0,ht=re.length;xt<ht;xt++)Tt=re[xt],B?Et&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,xt,Vt,Tt.width,Tt.height,0,Ct,Jt,Tt.data);S.generateMipmaps=!1}else B?(yt&&e.texStorage2D(i.TEXTURE_2D,Ut,Vt,gt.width,gt.height),Et&&G(S,gt,Ct,Jt)):e.texImage2D(i.TEXTURE_2D,0,Vt,gt.width,gt.height,0,Ct,Jt,gt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){B&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Vt,re[0].width,re[0].height,gt.depth);for(let xt=0,ht=re.length;xt<ht;xt++)if(Tt=re[xt],S.format!==Ln)if(Ct!==null)if(B){if(Et)if(S.layerUpdates.size>0){let Ht=Ah(Tt.width,Tt.height,S.format,S.type);for(let ne of S.layerUpdates){let Ae=Tt.data.subarray(ne*Ht/Tt.data.BYTES_PER_ELEMENT,(ne+1)*Ht/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,ne,Tt.width,Tt.height,1,Ct,Ae)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,gt.depth,Ct,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Vt,Tt.width,Tt.height,gt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,gt.depth,Ct,Jt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Vt,Tt.width,Tt.height,gt.depth,0,Ct,Jt,Tt.data)}else{B&&yt&&e.texStorage2D(i.TEXTURE_2D,Ut,Vt,re[0].width,re[0].height);for(let xt=0,ht=re.length;xt<ht;xt++)Tt=re[xt],S.format!==Ln?Ct!==null?B?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Vt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Et&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,Ct,Jt,Tt.data):e.texImage2D(i.TEXTURE_2D,xt,Vt,Tt.width,Tt.height,0,Ct,Jt,Tt.data)}else if(S.isDataArrayTexture)if(B){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Vt,gt.width,gt.height,gt.depth),Et)if(S.layerUpdates.size>0){let xt=Ah(gt.width,gt.height,S.format,S.type);for(let ht of S.layerUpdates){let Ht=gt.data.subarray(ht*xt/gt.data.BYTES_PER_ELEMENT,(ht+1)*xt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,gt.width,gt.height,1,Ct,Jt,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Jt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,gt.width,gt.height,gt.depth,0,Ct,Jt,gt.data);else if(S.isData3DTexture)B?(yt&&e.texStorage3D(i.TEXTURE_3D,Ut,Vt,gt.width,gt.height,gt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Jt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,gt.width,gt.height,gt.depth,0,Ct,Jt,gt.data);else if(S.isFramebufferTexture){if(yt)if(B)e.texStorage2D(i.TEXTURE_2D,Ut,Vt,gt.width,gt.height);else{let xt=gt.width,ht=gt.height;for(let Ht=0;Ht<Ut;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Vt,xt,ht,0,Ct,Jt,null),xt>>=1,ht>>=1}}else if(re.length>0){if(B&&yt){let xt=Gt(re[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Vt,xt.width,xt.height)}for(let xt=0,ht=re.length;xt<ht;xt++)Tt=re[xt],B?Et&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ct,Jt,Tt):e.texImage2D(i.TEXTURE_2D,xt,Vt,Ct,Jt,Tt);S.generateMipmaps=!1}else if(B){if(yt){let xt=Gt(gt);e.texStorage2D(i.TEXTURE_2D,Ut,Vt,xt.width,xt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Jt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Ct,Jt,gt);g(S)&&m(et),kt.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function O(C,S,q){if(S.image.length!==6)return;let et=Xt(C,S),dt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let st=n.get(dt);if(dt.version!==st.__version||et===!0){e.activeTexture(i.TEXTURE0+q);let kt=le.getPrimaries(le.workingColorSpace),bt=S.colorSpace===Di?null:le.getPrimaries(S.colorSpace),Ot=S.colorSpace===Di||kt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let zt=S.isCompressedTexture||S.image[0].isCompressedTexture,gt=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let ht=0;ht<6;ht++)!zt&&!gt?Ct[ht]=x(S.image[ht],!0,s.maxCubemapSize):Ct[ht]=gt?S.image[ht].image:S.image[ht],Ct[ht]=Dt(S,Ct[ht]);let Jt=Ct[0],Vt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),re=_(S.internalFormat,Vt,Tt,S.colorSpace),B=S.isVideoTexture!==!0,yt=st.__version===void 0||et===!0,Et=dt.dataReady,Ut=w(S,Jt);Bt(i.TEXTURE_CUBE_MAP,S);let xt;if(zt){B&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,re,Jt.width,Jt.height);for(let ht=0;ht<6;ht++){xt=Ct[ht].mipmaps;for(let Ht=0;Ht<xt.length;Ht++){let ne=xt[Ht];S.format!==Ln?Vt!==null?B?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ne.width,ne.height,Vt,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,re,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ne.width,ne.height,Vt,Tt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,re,ne.width,ne.height,0,Vt,Tt,ne.data)}}}else{if(xt=S.mipmaps,B&&yt){xt.length>0&&Ut++;let ht=Gt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,re,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(gt){B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ct[ht].width,Ct[ht].height,Vt,Tt,Ct[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,re,Ct[ht].width,Ct[ht].height,0,Vt,Tt,Ct[ht].data);for(let Ht=0;Ht<xt.length;Ht++){let Ae=xt[Ht].image[ht].image;B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,Ae.width,Ae.height,Vt,Tt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,re,Ae.width,Ae.height,0,Vt,Tt,Ae.data)}}else{B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Vt,Tt,Ct[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,re,Vt,Tt,Ct[ht]);for(let Ht=0;Ht<xt.length;Ht++){let ne=xt[Ht];B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,Vt,Tt,ne.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,re,Vt,Tt,ne.image[ht])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),st.__version=dt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function D(C,S,q,et,dt,st){let kt=r.convert(q.format,q.colorSpace),bt=r.convert(q.type),Ot=_(q.internalFormat,kt,bt,q.colorSpace),zt=n.get(S),gt=n.get(q);if(gt.__renderTarget=S,!zt.__hasExternalTextures){let Ct=Math.max(1,S.width>>st),Jt=Math.max(1,S.height>>st);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,st,Ot,Ct,Jt,S.depth,0,kt,bt,null):e.texImage2D(dt,st,Ot,Ct,Jt,0,kt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,dt,gt.__webglTexture,0,Mt(S)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,dt,gt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(C,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let et=S.depthTexture,dt=et&&et.isDepthTexture?et.type:null,st=v(S.stencilBuffer,dt),kt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=Mt(S);ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,st,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,C)}else{let et=S.textures;for(let dt=0;dt<et.length;dt++){let st=et[dt],kt=r.convert(st.format,st.colorSpace),bt=r.convert(st.type),Ot=_(st.internalFormat,kt,bt,st.colorSpace),zt=Mt(S);q&&ut(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ot,S.width,S.height):ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Ot,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(S.depthTexture);et.__renderTarget=S,(!et.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let dt=et.__webglTexture,st=Mt(S);if(S.depthTexture.format===js)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(S.depthTexture.format===dr)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function K(C){let S=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let dt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",dt)};et.addEventListener("dispose",dt),S.__depthDisposeCallback=dt}S.__boundDepthTexture=et}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let et=C.texture.mipmaps;et&&et.length>0?J(S.__webglFramebuffer[0],C):J(S.__webglFramebuffer,C)}else if(q){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=i.createRenderbuffer(),X(S.__webglDepthbuffer[et],C,!1);else{let dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,st)}}else{let et=C.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),X(S.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,st)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(C,S,q){let et=n.get(C);S!==void 0&&D(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&K(C)}function R(C){let S=C.texture,q=n.get(C),et=n.get(S);C.addEventListener("dispose",A);let dt=C.textures,st=C.isWebGLCubeRenderTarget===!0,kt=dt.length>1;if(kt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,o.memory.textures++),st){q.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[bt]=[];for(let Ot=0;Ot<S.mipmaps.length;Ot++)q.__webglFramebuffer[bt][Ot]=i.createFramebuffer()}else q.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let bt=0;bt<S.mipmaps.length;bt++)q.__webglFramebuffer[bt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(kt)for(let bt=0,Ot=dt.length;bt<Ot;bt++){let zt=n.get(dt[bt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ut(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let bt=0;bt<dt.length;bt++){let Ot=dt[bt];q.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[bt]);let zt=r.convert(Ot.format,Ot.colorSpace),gt=r.convert(Ot.type),Ct=_(Ot.internalFormat,zt,gt,Ot.colorSpace,C.isXRRenderTarget===!0),Jt=Mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,q.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),X(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,S);for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ot=0;Ot<S.mipmaps.length;Ot++)D(q.__webglFramebuffer[bt][Ot],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot);else D(q.__webglFramebuffer[bt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let bt=0,Ot=dt.length;bt<Ot;bt++){let zt=dt[bt],gt=n.get(zt),Ct=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ct=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,gt.__webglTexture),Bt(Ct,zt),D(q.__webglFramebuffer,C,zt,i.COLOR_ATTACHMENT0+bt,Ct,0),g(zt)&&m(Ct)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(bt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,et.__webglTexture),Bt(bt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ot=0;Ot<S.mipmaps.length;Ot++)D(q.__webglFramebuffer[Ot],C,S,i.COLOR_ATTACHMENT0,bt,Ot);else D(q.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,bt,0);g(S)&&m(bt),e.unbindTexture()}C.depthBuffer&&K(C)}function tt(C){let S=C.textures;for(let q=0,et=S.length;q<et;q++){let dt=S[q];if(g(dt)){let st=y(C),kt=n.get(dt).__webglTexture;e.bindTexture(st,kt),m(st),e.unbindTexture()}}}let rt=[],nt=[];function it(C){if(C.samples>0){if(ut(C)===!1){let S=C.textures,q=C.width,et=C.height,dt=i.COLOR_BUFFER_BIT,st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(C),bt=S.length>1;if(bt)for(let zt=0;zt<S.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Ot=C.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let zt=0;zt<S.length;zt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let gt=n.get(S[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,q,et,0,0,q,et,dt,i.NEAREST),l===!0&&(rt.length=0,nt.length=0,rt.push(i.COLOR_ATTACHMENT0+zt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push(st),nt.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let zt=0;zt<S.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let gt=n.get(S[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Mt(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ct(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Dt(C,S){let q=C.colorSpace,et=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==gs&&q!==Di&&(le.getTransfer(q)===xe?(et!==Ln||dt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=k,this.setTexture2DArray=$,this.setTexture3D=ot,this.setTextureCube=Z,this.rebindTextures=pt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=D,this.useMultisampledRTT=ut}function Dv(i,t){function e(n,s=Di){let r,o=le.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===vh)return i.RGB;if(n===Ln)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Eo||n===So||n===wo||n===To)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vl||n===_l||n===yl||n===Ml||n===bl||n===El||n===Sl||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Fl||n===Bl||n===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Uv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Hh,m={},y=e.getContextAttributes(),_=null,v=null,w=[],b=[],A=new at,I=null,M=new ke;M.viewport=new ce;let E=new ke;E.viewport=new ce;let L=[M,E],F=new za,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let O=w[N];return O===void 0&&(O=new nr,w[N]=O),O.getTargetRaySpace()},this.getControllerGrip=function(N){let O=w[N];return O===void 0&&(O=new nr,w[N]=O),O.getGripSpace()},this.getHand=function(N){let O=w[N];return O===void 0&&(O=new nr,w[N]=O),O.getHandSpace()};function k(N){let O=b.indexOf(N.inputSource);if(O===-1)return;let D=w[O];D!==void 0&&(D.update(N.inputSource,N.frame,c||o),D.dispatchEvent({type:N.type,data:N.inputSource}))}function $(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ot);for(let N=0;N<w.length;N++){let O=b[N];O!==null&&(b[N]=null,w[N].disconnect(O))}z=null,Y=null,g.reset();for(let N in m)delete m[N];t.setRenderTarget(_),f=null,d=null,h=null,s=null,v=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,X=null,J=null;y.depth&&(J=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=y.stencil?dr:js,X=y.stencil?ur:Ki);let K={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Xe(d.textureWidth,d.textureHeight,{format:Ln,type:Qn,depthTexture:new so(d.textureWidth,d.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let D={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xe(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(N){for(let O=0;O<N.removed.length;O++){let D=N.removed[O],X=b.indexOf(D);X>=0&&(b[X]=null,w[X].disconnect(D))}for(let O=0;O<N.added.length;O++){let D=N.added[O],X=b.indexOf(D);if(X===-1){for(let K=0;K<w.length;K++)if(K>=b.length){b.push(D),X=K;break}else if(b[K]===null){b[K]=D,X=K;break}if(X===-1)break}let J=w[X];J&&J.connect(D)}}let Z=new P,ft=new P;function vt(N,O,D){Z.setFromMatrixPosition(O.matrixWorld),ft.setFromMatrixPosition(D.matrixWorld);let X=Z.distanceTo(ft),J=O.projectionMatrix.elements,K=D.projectionMatrix.elements,pt=J[14]/(J[10]-1),R=J[14]/(J[10]+1),tt=(J[9]+1)/J[5],rt=(J[9]-1)/J[5],nt=(J[8]-1)/J[0],it=(K[8]+1)/K[0],Mt=pt*nt,ut=pt*it,ct=X/(-nt+it),Dt=ct*-nt;if(O.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Dt),N.translateZ(ct),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),J[10]===-1)N.projectionMatrix.copy(O.projectionMatrix),N.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Gt=pt+ct,C=R+ct,S=Mt-Dt,q=ut+(X-Dt),et=tt*R/C*Gt,dt=rt*R/C*Gt;N.projectionMatrix.makePerspective(S,q,et,dt,Gt,C),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function St(N,O){O===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(O.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let O=N.near,D=N.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(D=g.depthFar)),F.near=E.near=M.near=O,F.far=E.far=M.far=D,(z!==F.near||Y!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,Y=F.far),F.layers.mask=N.layers.mask|6,M.layers.mask=F.layers.mask&3,E.layers.mask=F.layers.mask&5;let X=N.parent,J=F.cameras;St(F,X);for(let K=0;K<J.length;K++)St(J[K],X);J.length===2?vt(F,M,E):F.projectionMatrix.copy(M.projectionMatrix),Bt(N,F,X)};function Bt(N,O,D){D===null?N.matrix.copy(O.matrixWorld):(N.matrix.copy(D.matrixWorld),N.matrix.invert(),N.matrix.multiply(O.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(O.projectionMatrix),N.projectionMatrixInverse.copy(O.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ga*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(N){return m[N]};let Xt=null;function U(N,O){if(u=O.getViewerPose(c||o),p=O,u!==null){let D=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let X=!1;D.length!==F.cameras.length&&(F.cameras.length=0,X=!0);for(let R=0;R<D.length;R++){let tt=D[R],rt=null;if(f!==null)rt=f.getViewport(tt);else{let it=h.getViewSubImage(d,tt);rt=it.viewport,R===0&&(t.setRenderTargetTextures(v,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(v))}let nt=L[R];nt===void 0&&(nt=new ke,nt.layers.enable(R),nt.viewport=new ce,L[R]=nt),nt.matrix.fromArray(tt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(tt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(rt.x,rt.y,rt.width,rt.height),R===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),X===!0&&F.cameras.push(nt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let R=h.getDepthInformation(D[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let R=0;R<D.length;R++){let tt=D[R].camera;if(tt){let rt=m[tt];rt||(rt=new ro,m[tt]=rt);let nt=h.getCameraImage(tt);rt.sourceTexture=nt}}}}for(let D=0;D<w.length;D++){let X=b[D],J=w[D];X!==null&&J!==void 0&&J.update(X,O,c||o)}Xt&&Xt(N,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let G=new Lf;G.setAnimationLoop(U),this.setAnimationLoop=function(N){Xt=N},this.dispose=function(){}}},Rs=new je,Fv=new Kt;function Bv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),g.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(Rs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ov(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(p(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),w=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=v.length;b<A;b++){let I=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,E=I.length;M<E;M++){let L=I[M];if(f(L,b,M,w)===!0){let F=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],Y=0;for(let k=0;k<z.length;k++){let $=z[k],ot=x($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,F+Y,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,Y),Y+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,w){let b=y.value,A=_+"_"+v;if(w[A]===void 0)return typeof b=="number"||typeof b=="boolean"?w[A]=b:w[A]=b.clone(),!0;{let I=w[A];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return w[A]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let A=0,I=_.length;A<I;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,L=M.length;E<L;E++){let F=M[E],z=Array.isArray(F.value)?F.value:[F.value];for(let Y=0,k=z.length;Y<k;Y++){let $=z[Y],ot=x($),Z=v%w,ft=Z%ot.boundary,vt=Z+ft;v+=ft,vt!==0&&w-vt<ot.storage&&(v+=w-vt),F.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ot.storage}}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Is=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=ge;let b=0,A=0,I=null,M=-1,E=null,L=new ce,F=new ce,z=null,Y=new It(0),k=0,$=e.width,ot=e.height,Z=1,ft=null,vt=null,St=new ce(0,0,$,ot),Bt=new ce(0,0,$,ot),Xt=!1,U=new rr,G=!1,N=!1,O=new Kt,D=new P,X=new ce,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function pt(){return I===null?Z:1}let R=n;function tt(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",xt,!1),R===null){let H="webgl2";if(R=tt(H,T),R===null)throw tt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,nt,it,Mt,ut,ct,Dt,Gt,C,S,q,et,dt,st,kt,bt,Ot,zt,gt,Ct,Jt,Vt,Tt,re;function B(){rt=new n1(R),rt.init(),Vt=new Dv(R,rt),nt=new Zx(R,rt,t,Vt),it=new Iv(R,rt),nt.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),Mt=new r1(R),ut=new vv,ct=new Lv(R,rt,it,ut,nt,Vt,Mt),Dt=new Kx(v),Gt=new e1(v),C=new um(R),Tt=new Yx(R,C),S=new i1(R,C,Mt,Tt),q=new a1(R,S,C,Mt),gt=new o1(R,nt,ct),bt=new Jx(ut),et=new xv(v,Dt,Gt,rt,nt,Tt,bt),dt=new Bv(v,ut),st=new yv,kt=new Tv(rt),zt=new qx(v,Dt,Gt,it,q,f,l),Ot=new Cv(v,q,nt),re=new Ov(R,Mt,nt,it),Ct=new $x(R,rt,Mt),Jt=new s1(R,rt,Mt),Mt.programs=et.programs,v.capabilities=nt,v.extensions=rt,v.properties=ut,v.renderLists=st,v.shadowMap=Ot,v.state=it,v.info=Mt}B();let yt=new kh(v,R);this.xr=yt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize($,ot,!1))},this.getSize=function(T){return T.set($,ot)},this.setSize=function(T,H,Q=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,ot=H,e.width=Math.floor(T*Z),e.height=Math.floor(H*Z),Q===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set($*Z,ot*Z).floor()},this.setDrawingBufferSize=function(T,H,Q){$=T,ot=H,Z=Q,e.width=Math.floor(T*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,H,Q,j){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,H,Q,j),it.viewport(L.copy(St).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(Bt)},this.setScissor=function(T,H,Q,j){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,H,Q,j),it.scissor(F.copy(Bt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){it.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){ft=T},this.setTransparentSort=function(T){vt=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Q=!0){let j=0;if(T){let V=!1;if(I!==null){let _t=I.texture.format;V=_t===hl||_t===cl||_t===ll}if(V){let _t=I.texture.type,At=_t===Qn||_t===Ki||_t===hr||_t===ur||_t===rl||_t===ol,Ft=zt.getClearColor(),Lt=zt.getClearAlpha(),Zt=Ft.r,Qt=Ft.g,qt=Ft.b;At?(p[0]=Zt,p[1]=Qt,p[2]=qt,p[3]=Lt,R.clearBufferuiv(R.COLOR,0,p)):(x[0]=Zt,x[1]=Qt,x[2]=qt,x[3]=Lt,R.clearBufferiv(R.COLOR,0,x))}else j|=R.COLOR_BUFFER_BIT}H&&(j|=R.DEPTH_BUFFER_BIT),Q&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),zt.dispose(),st.dispose(),kt.dispose(),ut.dispose(),Dt.dispose(),Gt.dispose(),q.dispose(),Tt.dispose(),re.dispose(),et.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ri),yt.removeEventListener("sessionend",Fu),os.stop()};function Et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Mt.autoReset,H=Ot.enabled,Q=Ot.autoUpdate,j=Ot.needsUpdate,V=Ot.type;B(),Mt.autoReset=T,Ot.enabled=H,Ot.autoUpdate=Q,Ot.needsUpdate=j,Ot.type=V}function xt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){let H=T.target;H.removeEventListener("dispose",ht),Ht(H)}function Ht(T){ne(T),ut.remove(T)}function ne(T){let H=ut.get(T).programs;H!==void 0&&(H.forEach(function(Q){et.releaseProgram(Q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Q,j,V,_t){H===null&&(H=J);let At=V.isMesh&&V.matrixWorld.determinant()<0,Ft=Wp(T,H,Q,j,V);it.setMaterial(j,At);let Lt=Q.index,Zt=1;if(j.wireframe===!0){if(Lt=S.getWireframeAttribute(Q),Lt===void 0)return;Zt=2}let Qt=Q.drawRange,qt=Q.attributes.position,ae=Qt.start*Zt,be=(Qt.start+Qt.count)*Zt;_t!==null&&(ae=Math.max(ae,_t.start*Zt),be=Math.min(be,(_t.start+_t.count)*Zt)),Lt!==null?(ae=Math.max(ae,0),be=Math.min(be,Lt.count)):qt!=null&&(ae=Math.max(ae,0),be=Math.min(be,qt.count));let Oe=be-ae;if(Oe<0||Oe===1/0)return;Tt.setup(V,j,Ft,Q,Lt);let Ce,we=Ct;if(Lt!==null&&(Ce=C.get(Lt),we=Jt,we.setIndex(Ce)),V.isMesh)j.wireframe===!0?(it.setLineWidth(j.wireframeLinewidth*pt()),we.setMode(R.LINES)):we.setMode(R.TRIANGLES);else if(V.isLine){let $t=j.linewidth;$t===void 0&&($t=1),it.setLineWidth($t*pt()),V.isLineSegments?we.setMode(R.LINES):V.isLineLoop?we.setMode(R.LINE_LOOP):we.setMode(R.LINE_STRIP)}else V.isPoints?we.setMode(R.POINTS):V.isSprite&&we.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let $t=V._multiDrawStarts,Ue=V._multiDrawCounts,pe=V._multiDrawCount,En=Lt?C.get(Lt).bytesPerElement:1,Os=ut.get(j).currentProgram.getUniforms();for(let Sn=0;Sn<pe;Sn++)Os.setValue(R,"_gl_DrawID",Sn),we.render($t[Sn]/En,Ue[Sn])}else if(V.isInstancedMesh)we.renderInstances(ae,Oe,V.count);else if(Q.isInstancedBufferGeometry){let $t=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ue=Math.min(Q.instanceCount,$t);we.renderInstances(ae,Oe,Ue)}else we.render(ae,Oe)};function Ae(T,H,Q){T.transparent===!0&&T.side===fe&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,ko(T,H,Q),T.side=Ai,T.needsUpdate=!0,ko(T,H,Q),T.side=fe):ko(T,H,Q)}this.compile=function(T,H,Q=null){Q===null&&(Q=T),m=kt.get(Q),m.init(H),_.push(m),Q.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==Q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let j=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){let Ft=_t[At];Ae(Ft,Q,V),j.add(Ft)}else Ae(_t,Q,V),j.add(_t)}),m=_.pop(),j},this.compileAsync=function(T,H,Q=null){let j=this.compile(T,H,Q);return new Promise(V=>{function _t(){if(j.forEach(function(At){ut.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){V(T);return}setTimeout(_t,10)}rt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let _e=null;function yi(T){_e&&_e(T)}function ri(){os.stop()}function Fu(){os.start()}let os=new Lf;os.setAnimationLoop(yi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(T){_e=T,yt.setAnimationLoop(T),T===null?os.stop():os.start()},yt.addEventListener("sessionstart",ri),yt.addEventListener("sessionend",Fu),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(H),H=yt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,H,I),m=kt.get(T,_.length),m.init(H),_.push(m),O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),U.setFromProjectionMatrix(O,Zn,H.reversedDepth),N=this.localClippingEnabled,G=bt.init(this.clippingPlanes,N),g=st.get(T,y.length),g.init(),y.push(g),yt.enabled===!0&&yt.isPresenting===!0){let _t=v.xr.getDepthSensingMesh();_t!==null&&vc(_t,H,-1/0,v.sortObjects)}vc(T,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ft,vt),K=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,K&&zt.addToRenderList(g,T),this.info.render.frame++,G===!0&&bt.beginShadows();let Q=m.state.shadowsArray;Ot.render(Q,T,H),G===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){let _t=H.cameras;if(V.length>0)for(let At=0,Ft=_t.length;At<Ft;At++){let Lt=_t[At];Ou(j,V,T,Lt)}K&&zt.render(T);for(let At=0,Ft=_t.length;At<Ft;At++){let Lt=_t[At];Bu(g,T,Lt,Lt.viewport)}}else V.length>0&&Ou(j,V,T,H),K&&zt.render(T),Bu(g,T,H);I!==null&&A===0&&(ct.updateMultisampleRenderTarget(I),ct.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(v,T,H),Tt.resetDefaultState(),M=-1,E=null,_.pop(),_.length>0?(m=_[_.length-1],G===!0&&bt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function vc(T,H,Q,j){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||U.intersectsSprite(T)){j&&X.setFromMatrixPosition(T.matrixWorld).applyMatrix4(O);let At=q.update(T),Ft=T.material;Ft.visible&&g.push(T,At,Ft,Q,X.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||U.intersectsObject(T))){let At=q.update(T),Ft=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),X.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),X.copy(At.boundingSphere.center)),X.applyMatrix4(T.matrixWorld).applyMatrix4(O)),Array.isArray(Ft)){let Lt=At.groups;for(let Zt=0,Qt=Lt.length;Zt<Qt;Zt++){let qt=Lt[Zt],ae=Ft[qt.materialIndex];ae&&ae.visible&&g.push(T,At,ae,Q,X.z,qt)}}else Ft.visible&&g.push(T,At,Ft,Q,X.z,null)}}let _t=T.children;for(let At=0,Ft=_t.length;At<Ft;At++)vc(_t[At],H,Q,j)}function Bu(T,H,Q,j){let V=T.opaque,_t=T.transmissive,At=T.transparent;m.setupLightsView(Q),G===!0&&bt.setGlobalState(v.clippingPlanes,Q),j&&it.viewport(L.copy(j)),V.length>0&&Ho(V,H,Q),_t.length>0&&Ho(_t,H,Q),At.length>0&&Ho(At,H,Q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Ou(T,H,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Xe(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?mn:Qn,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let _t=m.state.transmissionRenderTarget[j.id],At=j.viewport||L;_t.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);let Ft=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Zt=v.getActiveMipmapLevel();v.setRenderTarget(_t),v.getClearColor(Y),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),K&&zt.render(Q);let Qt=v.toneMapping;v.toneMapping=Ii;let qt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),G===!0&&bt.setGlobalState(v.clippingPlanes,j),Ho(T,Q,j),ct.updateMultisampleRenderTarget(_t),ct.updateRenderTargetMipmap(_t),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let be=0,Oe=H.length;be<Oe;be++){let Ce=H[be],we=Ce.object,$t=Ce.geometry,Ue=Ce.material,pe=Ce.group;if(Ue.side===fe&&we.layers.test(j.layers)){let En=Ue.side;Ue.side=qe,Ue.needsUpdate=!0,zu(we,Q,j,$t,Ue,pe),Ue.side=En,Ue.needsUpdate=!0,ae=!0}}ae===!0&&(ct.updateMultisampleRenderTarget(_t),ct.updateRenderTargetMipmap(_t))}v.setRenderTarget(Ft,Lt,Zt),v.setClearColor(Y,k),qt!==void 0&&(j.viewport=qt),v.toneMapping=Qt}function Ho(T,H,Q){let j=H.isScene===!0?H.overrideMaterial:null;for(let V=0,_t=T.length;V<_t;V++){let At=T[V],Ft=At.object,Lt=At.geometry,Zt=At.group,Qt=At.material;Qt.allowOverride===!0&&j!==null&&(Qt=j),Ft.layers.test(Q.layers)&&zu(Ft,H,Q,Lt,Qt,Zt)}}function zu(T,H,Q,j,V,_t){T.onBeforeRender(v,H,Q,j,V,_t),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(v,H,Q,j,T,_t),V.transparent===!0&&V.side===fe&&V.forceSinglePass===!1?(V.side=qe,V.needsUpdate=!0,v.renderBufferDirect(Q,H,j,V,T,_t),V.side=Ai,V.needsUpdate=!0,v.renderBufferDirect(Q,H,j,V,T,_t),V.side=fe):v.renderBufferDirect(Q,H,j,V,T,_t),T.onAfterRender(v,H,Q,j,V,_t)}function ko(T,H,Q){H.isScene!==!0&&(H=J);let j=ut.get(T),V=m.state.lights,_t=m.state.shadowsArray,At=V.state.version,Ft=et.getParameters(T,V.state,_t,H,Q),Lt=et.getProgramCacheKey(Ft),Zt=j.programs;j.environment=T.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(T.isMeshStandardMaterial?Gt:Dt).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",ht),Zt=new Map,j.programs=Zt);let Qt=Zt.get(Lt);if(Qt!==void 0){if(j.currentProgram===Qt&&j.lightsStateVersion===At)return ku(T,Ft),Qt}else Ft.uniforms=et.getUniforms(T),T.onBeforeCompile(Ft,v),Qt=et.acquireProgram(Ft,Lt),Zt.set(Lt,Qt),j.uniforms=Ft.uniforms;let qt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=bt.uniform),ku(T,Ft),j.needsLights=qp(T),j.lightsStateVersion=At,j.needsLights&&(qt.ambientLightColor.value=V.state.ambient,qt.lightProbe.value=V.state.probe,qt.directionalLights.value=V.state.directional,qt.directionalLightShadows.value=V.state.directionalShadow,qt.spotLights.value=V.state.spot,qt.spotLightShadows.value=V.state.spotShadow,qt.rectAreaLights.value=V.state.rectArea,qt.ltc_1.value=V.state.rectAreaLTC1,qt.ltc_2.value=V.state.rectAreaLTC2,qt.pointLights.value=V.state.point,qt.pointLightShadows.value=V.state.pointShadow,qt.hemisphereLights.value=V.state.hemi,qt.directionalShadowMap.value=V.state.directionalShadowMap,qt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,qt.spotShadowMap.value=V.state.spotShadowMap,qt.spotLightMatrix.value=V.state.spotLightMatrix,qt.spotLightMap.value=V.state.spotLightMap,qt.pointShadowMap.value=V.state.pointShadowMap,qt.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=Qt,j.uniformsList=null,Qt}function Hu(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=mr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function ku(T,H){let Q=ut.get(T);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Wp(T,H,Q,j,V){H.isScene!==!0&&(H=J),ct.resetTextureUnits();let _t=H.fog,At=j.isMeshStandardMaterial?H.environment:null,Ft=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:gs,Lt=(j.isMeshStandardMaterial?Gt:Dt).get(j.envMap||At),Zt=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qt=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qt=!!Q.morphAttributes.position,ae=!!Q.morphAttributes.normal,be=!!Q.morphAttributes.color,Oe=Ii;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Oe=v.toneMapping);let Ce=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,we=Ce!==void 0?Ce.length:0,$t=ut.get(j),Ue=m.state.lights;if(G===!0&&(N===!0||T!==E)){let dn=T===E&&j.id===M;bt.setState(j,T,dn)}let pe=!1;j.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ue.state.version||$t.outputColorSpace!==Ft||V.isBatchedMesh&&$t.batching===!1||!V.isBatchedMesh&&$t.batching===!0||V.isBatchedMesh&&$t.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&$t.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&$t.instancing===!1||!V.isInstancedMesh&&$t.instancing===!0||V.isSkinnedMesh&&$t.skinning===!1||!V.isSkinnedMesh&&$t.skinning===!0||V.isInstancedMesh&&$t.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&$t.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&$t.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&$t.instancingMorph===!1&&V.morphTexture!==null||$t.envMap!==Lt||j.fog===!0&&$t.fog!==_t||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==bt.numPlanes||$t.numIntersection!==bt.numIntersection)||$t.vertexAlphas!==Zt||$t.vertexTangents!==Qt||$t.morphTargets!==qt||$t.morphNormals!==ae||$t.morphColors!==be||$t.toneMapping!==Oe||$t.morphTargetsCount!==we)&&(pe=!0):(pe=!0,$t.__version=j.version);let En=$t.currentProgram;pe===!0&&(En=ko(j,H,V));let Os=!1,Sn=!1,Dr=!1,Ne=En.getUniforms(),Un=$t.uniforms;if(it.useProgram(En.program)&&(Os=!0,Sn=!0,Dr=!0),j.id!==M&&(M=j.id,Sn=!0),Os||E!==T){it.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ne.setValue(R,"projectionMatrix",T.projectionMatrix),Ne.setValue(R,"viewMatrix",T.matrixWorldInverse);let xn=Ne.map.cameraPosition;xn!==void 0&&xn.setValue(R,D.setFromMatrixPosition(T.matrixWorld)),nt.logarithmicDepthBuffer&&Ne.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ne.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,Sn=!0,Dr=!0)}if(V.isSkinnedMesh){Ne.setOptional(R,V,"bindMatrix"),Ne.setOptional(R,V,"bindMatrixInverse");let dn=V.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ne.setValue(R,"boneTexture",dn.boneTexture,ct))}V.isBatchedMesh&&(Ne.setOptional(R,V,"batchingTexture"),Ne.setValue(R,"batchingTexture",V._matricesTexture,ct),Ne.setOptional(R,V,"batchingIdTexture"),Ne.setValue(R,"batchingIdTexture",V._indirectTexture,ct),Ne.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Ne.setValue(R,"batchingColorTexture",V._colorsTexture,ct));let Nn=Q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&gt.update(V,Q,En),(Sn||$t.receiveShadow!==V.receiveShadow)&&($t.receiveShadow=V.receiveShadow,Ne.setValue(R,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Un.envMap.value=Lt,Un.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Un.envMapIntensity.value=H.environmentIntensity),Sn&&(Ne.setValue(R,"toneMappingExposure",v.toneMappingExposure),$t.needsLights&&Xp(Un,Dr),_t&&j.fog===!0&&dt.refreshFogUniforms(Un,_t),dt.refreshMaterialUniforms(Un,j,Z,ot,m.state.transmissionRenderTarget[T.id]),mr.upload(R,Hu($t),Un,ct)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(mr.upload(R,Hu($t),Un,ct),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ne.setValue(R,"center",V.center),Ne.setValue(R,"modelViewMatrix",V.modelViewMatrix),Ne.setValue(R,"normalMatrix",V.normalMatrix),Ne.setValue(R,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let dn=j.uniformsGroups;for(let xn=0,_c=dn.length;xn<_c;xn++){let as=dn[xn];re.update(as,En),re.bind(as,En)}}return En}function Xp(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function qp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,H,Q){let j=ut.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ut.get(T.texture).__webglTexture=H,ut.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Q=ut.get(T);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0};let Yp=R.createFramebuffer();this.setRenderTarget=function(T,H=0,Q=0){I=T,b=H,A=Q;let j=!0,V=null,_t=!1,At=!1;if(T){let Lt=ut.get(T);if(Lt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Lt.__webglFramebuffer===void 0)ct.setupRenderTarget(T);else if(Lt.__hasExternalTextures)ct.rebindTextures(T,ut.get(T.texture).__webglTexture,ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(Lt.__boundDepthTexture!==qt){if(qt!==null&&ut.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(T)}}let Zt=T.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);let Qt=ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[H])?V=Qt[H][Q]:V=Qt[H],_t=!0):T.samples>0&&ct.useMultisampledRTT(T)===!1?V=ut.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?V=Qt[Q]:V=Qt,L.copy(T.viewport),F.copy(T.scissor),z=T.scissorTest}else L.copy(St).multiplyScalar(Z).floor(),F.copy(Bt).multiplyScalar(Z).floor(),z=Xt;if(Q!==0&&(V=Yp),it.bindFramebuffer(R.FRAMEBUFFER,V)&&j&&it.drawBuffers(T,V),it.viewport(L),it.scissor(F),it.setScissorTest(z),_t){let Lt=ut.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,Q)}else if(At){let Lt=H;for(let Zt=0;Zt<T.textures.length;Zt++){let Qt=ut.get(T.textures[Zt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Zt,Qt.__webglTexture,Q,Lt)}}else if(T!==null&&Q!==0){let Lt=ut.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Lt.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(T,H,Q,j,V,_t,At,Ft=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){it.bindFramebuffer(R.FRAMEBUFFER,Lt);try{let Zt=T.textures[Ft],Qt=Zt.format,qt=Zt.type;if(!nt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-j&&Q>=0&&Q<=T.height-V&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ft),R.readPixels(H,Q,j,V,Vt.convert(Qt),Vt.convert(qt),_t))}finally{let Zt=I!==null?ut.get(I).__webglFramebuffer:null;it.bindFramebuffer(R.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(T,H,Q,j,V,_t,At,Ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt)if(H>=0&&H<=T.width-j&&Q>=0&&Q<=T.height-V){it.bindFramebuffer(R.FRAMEBUFFER,Lt);let Zt=T.textures[Ft],Qt=Zt.format,qt=Zt.type;if(!nt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ae),R.bufferData(R.PIXEL_PACK_BUFFER,_t.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ft),R.readPixels(H,Q,j,V,Vt.convert(Qt),Vt.convert(qt),0);let be=I!==null?ut.get(I).__webglFramebuffer:null;it.bindFramebuffer(R.FRAMEBUFFER,be);let Oe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ef(R,Oe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ae),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_t),R.deleteBuffer(ae),R.deleteSync(Oe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Q=0){let j=Math.pow(2,-Q),V=Math.floor(T.image.width*j),_t=Math.floor(T.image.height*j),At=H!==null?H.x:0,Ft=H!==null?H.y:0;ct.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,Q,0,0,At,Ft,V,_t),it.unbindTexture()};let $p=R.createFramebuffer(),Zp=R.createFramebuffer();this.copyTextureToTexture=function(T,H,Q=null,j=null,V=0,_t=null){_t===null&&(V!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=V,V=0):_t=0);let At,Ft,Lt,Zt,Qt,qt,ae,be,Oe,Ce=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(Q!==null)At=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,Lt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,Qt=Q.min.y,qt=Q.isBox3?Q.min.z:0;else{let Nn=Math.pow(2,-V);At=Math.floor(Ce.width*Nn),Ft=Math.floor(Ce.height*Nn),T.isDataArrayTexture?Lt=Ce.depth:T.isData3DTexture?Lt=Math.floor(Ce.depth*Nn):Lt=1,Zt=0,Qt=0,qt=0}j!==null?(ae=j.x,be=j.y,Oe=j.z):(ae=0,be=0,Oe=0);let we=Vt.convert(H.format),$t=Vt.convert(H.type),Ue;H.isData3DTexture?(ct.setTexture3D(H,0),Ue=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ct.setTexture2DArray(H,0),Ue=R.TEXTURE_2D_ARRAY):(ct.setTexture2D(H,0),Ue=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let pe=R.getParameter(R.UNPACK_ROW_LENGTH),En=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Os=R.getParameter(R.UNPACK_SKIP_PIXELS),Sn=R.getParameter(R.UNPACK_SKIP_ROWS),Dr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ce.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ce.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Zt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,qt);let Ne=T.isDataArrayTexture||T.isData3DTexture,Un=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Nn=ut.get(T),dn=ut.get(H),xn=ut.get(Nn.__renderTarget),_c=ut.get(dn.__renderTarget);it.bindFramebuffer(R.READ_FRAMEBUFFER,xn.__webglFramebuffer),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,_c.__webglFramebuffer);for(let as=0;as<Lt;as++)Ne&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ut.get(T).__webglTexture,V,qt+as),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ut.get(H).__webglTexture,_t,Oe+as)),R.blitFramebuffer(Zt,Qt,At,Ft,ae,be,At,Ft,R.DEPTH_BUFFER_BIT,R.NEAREST);it.bindFramebuffer(R.READ_FRAMEBUFFER,null),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||ut.has(T)){let Nn=ut.get(T),dn=ut.get(H);it.bindFramebuffer(R.READ_FRAMEBUFFER,$p),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,Zp);for(let xn=0;xn<Lt;xn++)Ne?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Nn.__webglTexture,V,qt+xn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Nn.__webglTexture,V),Un?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dn.__webglTexture,_t,Oe+xn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dn.__webglTexture,_t),V!==0?R.blitFramebuffer(Zt,Qt,At,Ft,ae,be,At,Ft,R.COLOR_BUFFER_BIT,R.NEAREST):Un?R.copyTexSubImage3D(Ue,_t,ae,be,Oe+xn,Zt,Qt,At,Ft):R.copyTexSubImage2D(Ue,_t,ae,be,Zt,Qt,At,Ft);it.bindFramebuffer(R.READ_FRAMEBUFFER,null),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Un?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Ue,_t,ae,be,Oe,At,Ft,Lt,we,$t,Ce.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(Ue,_t,ae,be,Oe,At,Ft,Lt,we,Ce.data):R.texSubImage3D(Ue,_t,ae,be,Oe,At,Ft,Lt,we,$t,Ce):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,_t,ae,be,At,Ft,we,$t,Ce.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,_t,ae,be,Ce.width,Ce.height,we,Ce.data):R.texSubImage2D(R.TEXTURE_2D,_t,ae,be,At,Ft,we,$t,Ce);R.pixelStorei(R.UNPACK_ROW_LENGTH,pe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,En),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Os),R.pixelStorei(R.UNPACK_SKIP_ROWS,Sn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Dr),_t===0&&H.generateMipmaps&&R.generateMipmap(Ue),it.unbindTexture()},this.initRenderTarget=function(T){ut.get(T).__webglFramebuffer===void 0&&ct.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ct.setTextureCube(T,0):T.isData3DTexture?ct.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ct.setTexture2DArray(T,0):ct.setTexture2D(T,0),it.unbindTexture()},this.resetState=function(){b=0,A=0,I=null,it.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function Ls(i,t){let e=[];for(let n=0;n<t;n++){let s=[];for(let r=0;r<i;r++)s.push(r===0||n===0||r===i-1||n===t-1?"W":"#");e.push(s)}return e}function Wt(i,t,e,n,s,r){for(let o=e;o<=s;o++)for(let a=t;a<=n;a++)i[o][a]=r}function Ds(i,t){for(let[e,n,s]of t)i[s][n]=e}function zv(){let i=Ls(34,26);return Wt(i,1,15,13,24,"."),Wt(i,5,4,7,14,"."),Wt(i,5,1,32,3,"."),Wt(i,22,5,32,13,";"),Wt(i,10,5,19,13,","),Wt(i,25,9,27,11,"G"),Ds(i,[["D",25,4],["D",26,4],["d",14,4],["d",15,4],["S",6,22],["Q",9,17],["Q",10,17],["Q",11,17],["B",2,19],["B",2,22],["P",1,15],["P",13,15],["P",13,24],["C",11,21],["C",11,22],["C",11,23],["n",10,18],["N",14,2],["N",24,2],["n",6,10],["Y",18,3],["T",31,3],["I",7,5],["P",32,1],["H",20,1],["X",29,9],["M",32,6],["M",32,12],["n",30,11],["b",11,6],["b",11,10],["b",18,6],["b",18,10],["n",13,8],["V",12,13],["N",4,18]]),{id:1,title:"The Skier",patient:"Sven",age:34,feature:"cast",story:"Skied straight into a ski-lift pylon. His leg cast is the size of a canoe.",dest:"X-Ray",floors:[{grid:i,labels:[[25.5,4,"X-Ray","Radiology"],[14.5,4,"Ward 3",""],[6,15,"Main corridor",""]]}],start:{x:6,z:22,h:0,floor:0},goalFloor:0,gags:[],skin:[.98,.83,.74],hint:!0}}function Hv(){let i=Ls(46,32);return Wt(i,1,22,10,30,","),Wt(i,12,1,14,30,"."),Wt(i,12,1,44,3,"."),Wt(i,12,14,44,16,"."),Wt(i,42,1,44,30,"."),Wt(i,12,28,44,30,"."),Wt(i,16,5,26,12,","),Wt(i,30,18,40,26,";"),Wt(i,16,18,27,26,","),Wt(i,34,21,36,23,"G"),Ds(i,[["d",11,25],["d",11,26],["D",12,9],["D",13,9],["D",14,9],["D",28,14],["D",28,15],["D",28,16],["D",30,1],["D",30,2],["D",30,3],["d",20,13],["d",21,13],["d",22,13],["D",34,17],["D",35,17],["d",20,17],["d",21,17],["d",21,27],["d",22,27],["S",5,26],["b",2,23],["b",2,28],["b",8,23],["n",4,23],["I",3,25],["P",10,30],["A",21,6],["c",18,8],["c",19,8],["c",23,8],["c",24,8],["c",18,10],["c",19,10],["c",23,10],["c",24,10],["g",17,9],["g",25,9],["g",18,11],["g",24,11],["g",20,6],["g",22,6],["P",16,5],["P",26,5],["k",18,20],["k",22,20],["k",25,20],["k",18,24],["k",22,24],["k",25,23],["n",19,21],["n",23,23],["N",20,22],["V",27,18],["N",13,20],["N",13,6],["N",18,15],["N",25,15],["N",33,15],["N",40,15],["n",31,14],["Y",24,16],["T",38,16],["H",16,14],["P",44,14],["N",30,29],["N",43,20],["K",36,2],["P",12,1],["I",41,14],["E",38,22],["M",40,18],["M",40,26],["n",37,24],["B",26,16],["B",32,14]]),{id:2,title:"The Hot Dog Champion",patient:"Barry",age:51,feature:"belly",story:"Won the county hot-dog contest. Then the belly won. It wobbles with every bump.",dest:"Endoscopy",floors:[{grid:i,labels:[[13,9,"West wing",""],[21,13,"Chapel","wedding today"],[34.5,17,"Endoscopy","Gastro"],[21,17,"Canteen",""],[11,25.5,"Ward 5",""],[28,15,"Clinics",""],[30,2,"North wing",""]]}],start:{x:5,z:26,h:90,floor:0},goalFloor:0,gags:[{x:21,z:15,floor:0}],skin:[.95,.78,.68]}}function kv(){let i=Ls(40,28),t=Ls(40,28);return Wt(i,3,24,36,26,"."),Wt(i,18,20,20,23,"."),Wt(i,14,16,24,19,"."),Wt(i,18,12,20,14,"L"),Wt(i,3,12,15,21,","),Wt(i,23,8,36,13,","),Wt(i,25,15,36,22,";"),Ds(i,[["l",18,15],["l",19,15],["l",20,15],["d",16,20],["d",17,20],["d",9,22],["d",10,22],["d",9,23],["d",10,23],["d",30,23],["d",31,23],["d",25,18],["d",25,19],["S",34,25],["C",5,13],["C",6,13],["C",7,13],["C",5,16],["C",6,16],["C",7,16],["C",11,13],["C",12,13],["n",6,14],["n",12,17],["Q",13,20],["b",27,16],["b",31,16],["b",35,16],["n",29,19],["I",28,17],["M",36,21],["B",14,18],["B",24,18],["P",14,16],["P",24,16],["n",22,17],["V",24,19],["N",26,25],["N",12,25],["Y",22,24],["H",5,26],["T",36,24],["P",3,24],["N",19,21],["I",33,26]]),Wt(t,18,12,20,14,"L"),Wt(t,14,7,24,10,"."),Wt(t,18,4,20,6,"."),Wt(t,2,1,37,3,"."),Wt(t,3,5,12,12,";"),Wt(t,5,7,7,9,"G"),Wt(t,26,5,37,12,","),Wt(t,26,15,37,25,","),Wt(t,2,15,15,25,","),Ds(t,[["l",18,11],["l",19,11],["l",20,11],["D",6,4],["D",7,4],["D",30,4],["D",31,4],["D",12,1],["D",12,2],["D",12,3],["E",9,8],["M",3,11],["M",12,6],["n",10,10],["b",4,11],["b",28,6],["b",33,6],["n",30,9],["I",34,9],["P",37,1],["B",14,9],["B",24,9],["P",14,7],["P",24,7],["n",16,8],["N",22,2],["N",8,2],["N",30,2],["T",2,3],["K",16,3],["Y",15,1],["H",26,3]]),{id:3,title:"The Beehive",patient:"Rosa",age:78,feature:"hair",story:"Fainted at her hair appointment. The beehive is a metre tall and it is not coming down.",dest:"Cardiology",floors:[{grid:i,labels:[[19,15,"Lifts","all floors"],[16.5,20,"Outpatients",""],[30.5,23,"A&E","emergency"],[25,18.5,"Bays 1\u20136",""]]},{grid:t,labels:[[19,11,"Floor 2",""],[6.5,4,"Cardiology","heart centre"],[30.5,4,"Maternity",""],[12,2,"West wing",""]]}],start:{x:34,z:25,h:270,floor:0},goalFloor:1,gags:[],skin:[.96,.82,.74],lift:{x0:18,z0:12,x1:20,z1:14,doors:[{floor:0,side:"S"},{floor:1,side:"N"}]}}}function Gv(){let i=Ls(48,30);return Wt(i,1,1,40,3,"."),Wt(i,38,1,40,14,"."),Wt(i,8,12,40,14,"."),Wt(i,18,8,28,18,","),Wt(i,8,12,10,27,"."),Wt(i,8,25,46,27,"."),Wt(i,36,17,46,23,";"),Wt(i,40,19,42,21,"G"),Wt(i,12,17,16,23,","),Wt(i,30,4,36,10,";"),Wt(i,2,5,16,10,","),Ds(i,[["S",3,2],["D",20,1],["D",20,2],["D",20,3],["D",38,8],["D",39,8],["D",40,8],["D",22,25],["D",22,26],["D",22,27],["D",40,24],["D",41,24],["d",33,3],["d",34,3],["d",9,4],["d",10,4],["d",11,17],["d",11,18],["k",20,9],["k",24,9],["k",27,10],["k",20,17],["k",24,17],["k",27,16],["n",21,10],["n",25,16],["N",23,11],["N",21,16],["N",26,13],["V",28,8],["V",18,18],["P",18,8],["P",28,18],["N",10,2],["N",28,2],["N",34,2],["Y",15,2],["Y",39,11],["K",24,3],["H",36,1],["T",30,14],["N",34,13],["N",13,13],["Y",9,20],["N",9,16],["N",15,26],["N",28,26],["N",36,26],["K",32,25],["I",44,25],["P",46,25],["n",42,26],["E",44,20],["M",46,18],["n",38,22],["I",38,18],["b",4,6],["b",8,6],["b",12,6],["n",6,8],["M",32,5],["n",33,8],["P",1,1],["B",6,3]]),{id:4,title:"The DIY Thumb",patient:"Hank",age:45,feature:"thumb",story:"Missed the nail. Hit the thumb. The thumb is now the size of a pineapple and it throbs.",dest:"Hand Surgery",floors:[{grid:i,labels:[[20,2,"East wing",""],[39,8,"Canteen","this way"],[22,26,"Surgery",""],[40.5,24,"Hand Surgery","plastics"],[33.5,3,"Pharmacy",""],[9.5,4,"Ward 7",""]]}],start:{x:3,z:2,h:90,floor:0},goalFloor:0,gags:[{x:23,z:13,floor:0}],skin:[.88,.7,.58]}}function Vv(){let i=Ls(52,28),t=Ls(52,28);return Wt(i,2,8,18,26,"."),Wt(i,19,14,32,16,"."),Wt(i,34,14,36,16,"L"),Wt(i,20,18,31,25,","),Wt(i,22,4,32,11,";"),Ds(i,[["l",33,14],["l",33,15],["l",33,16],["S",9,24],["Q",12,18],["Q",13,18],["Q",14,18],["n",13,17],["P",2,8],["P",18,8],["P",2,26],["P",18,26],["B",3,12],["B",3,16],["B",3,20],["B",17,22],["V",18,12],["N",6,14],["N",10,10],["N",15,22],["n",5,20],["n",12,13],["n",16,11],["H",7,18],["I",15,15],["N",24,15],["N",29,15],["Y",21,16],["d",25,17],["d",26,17],["d",27,13],["d",28,13],["C",22,20],["C",23,20],["C",24,20],["n",28,22],["b",24,6],["b",29,6],["n",26,9]]),Wt(t,37,14,48,16,"."),Wt(t,34,14,36,16,"L"),Wt(t,46,1,48,16,"."),Wt(t,14,1,48,3,"."),Wt(t,18,5,38,12,","),Wt(t,27,7,29,9,"G"),Wt(t,2,5,13,12,","),Wt(t,37,18,50,25,","),Ds(t,[["l",37,14],["l",37,15],["l",37,16],["D",46,8],["D",47,8],["D",48,8],["D",27,4],["D",28,4],["D",29,4],["D",14,1],["D",14,2],["D",14,3],["A",28,6],["c",22,8],["c",23,8],["c",24,8],["c",32,8],["c",33,8],["c",34,8],["c",22,10],["c",23,10],["c",24,10],["c",32,10],["c",33,10],["c",34,10],["g",21,9],["g",25,9],["g",31,9],["g",35,9],["g",22,11],["g",34,11],["g",26,6],["g",30,6],["g",19,6],["g",37,6],["P",18,5],["P",38,5],["P",18,12],["P",38,12],["N",42,15],["N",47,5],["N",40,2],["N",32,2],["N",22,2],["Y",44,14],["T",48,12],["K",36,3],["H",47,1],["n",40,16],["d",42,17],["d",43,17],["b",39,20],["b",44,20],["n",46,23],["I",40,23]]),{id:5,title:"The Groom",patient:"Kevin",age:29,feature:"nose",story:"Broke his nose at his own stag do. The wedding starts in two minutes, upstairs in the hospital chapel.",dest:"Chapel",floors:[{grid:i,labels:[[33,15,"Lifts","chapel floor 2"],[26.5,17,"Clinic",""],[27.5,13,"Imaging",""]]},{grid:t,labels:[[37,15,"Floor 2",""],[47,8,"North wing",""],[28,4,"Chapel","wedding 12:00"],[14,2,"West wing",""],[42.5,17,"Ward 9",""]]}],start:{x:9,z:24,h:0,floor:0},goalFloor:1,gags:[{x:47,z:10,floor:1}],skin:[.92,.76,.64],lift:{x0:34,z0:14,x1:36,z1:16,doors:[{floor:0,side:"W"},{floor:1,side:"E"}]}}}var Qi=[zv(),Hv(),kv(),Gv(),Vv()],Mn=i=>i==="#"||i==="W",Bf=new Set([".",",",";","D","d","L","l","S","G"]);function Vh(i,t,e){let n=i[e][t];if(n==="."||n===","||n===";")return n;if(n==="G")return";";if(n==="L")return"L";let s={".":0,",":0,";":0};for(let a=1;a<=2;a++)for(let l=-a;l<=a;l++)for(let c=-a;c<=a;c++){let u=i[e+l]?.[t+c];u in s?s[u]++:u==="G"&&s[";"]++}let r=".",o=-1;for(let a in s)s[a]>o&&(o=s[a],r=a);return r}function Ie(i=1){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var Ro=new Uint8Array(512);{let i=Ie(1337),t=[...Array(256).keys()];for(let e=255;e>0;e--){let n=i()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Ro[e]=t[e&255]}var Wl=i=>i*i*(3-2*i);function Wv(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=(f,p)=>Ro[Ro[f&255]+p&255]/255,a=Wl(s),l=Wl(r),c=o(e,n),u=o(e+1,n),h=o(e,n+1),d=o(e+1,n+1);return c+(u-c)*a+(h-c)*l+(c-u-h+d)*a*l}function en(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=x=>(x%e+e)%e,l=(x,g)=>Ro[Ro[a(x)]+a(g)&255]/255,c=Wl(r),u=Wl(o),h=l(n,s),d=l(n+1,s),f=l(n,s+1),p=l(n+1,s+1);return h+(d-h)*c+(f-h)*u+(h-d-f+p)*c*u}function jn(i,t,e=4,n=0){let s=0,r=.5,o=1,a=0;for(let l=0;l<e;l++)s+=r*(n?en(i*o,t*o,n*o):Wv(i*o,t*o)),a+=r,r*=.5,o*=2;return s/a}var ye=(i,t,e)=>i<t?t:i>e?e:i,Xv=(i,t,e)=>i+(t-i)*e,bn=(i,t,e,n)=>Xv(i,t,1-Math.exp(-e*n)),ji=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var mi=typeof document<"u",Hf=8;function kf(i){Hf=i}function Hn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function ts(i,t=!0,e=!0){let n=new Rn(i);return t&&(n.colorSpace=ge),e&&(n.wrapS=n.wrapT=_n),n.anisotropy=Hf,n.generateMipmaps=!0,n.minFilter=di,n}function kn(){let i=new nn;return i.wrapS=i.wrapT=_n,i}function Gn(i,t,e,n=2){if(!mi)return{map:kn(),normalMap:kn(),roughnessMap:kn()};let s=Hn(i,t),r=Hn(i,t),o=Hn(i,t),a=s.getContext("2d").createImageData(i,t),l=r.getContext("2d").createImageData(i,t),c=o.getContext("2d").createImageData(i,t),u=new Float32Array(i*t);for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=e(d/i,h/t,d,h),p=h*i+d;a.data[p*4]=f[0],a.data[p*4+1]=f[1],a.data[p*4+2]=f[2],a.data[p*4+3]=255,u[p]=f[3];let x=ye(f[4],0,1)*255;c.data[p*4]=x,c.data[p*4+1]=x,c.data[p*4+2]=x,c.data[p*4+3]=255}for(let h=0;h<t;h++)for(let d=0;d<i;d++){let f=u[h*i+(d-1+i)%i],p=u[h*i+(d+1)%i],x=u[(h-1+t)%t*i+d],g=u[(h+1)%t*i+d],m=(f-p)*n,y=(x-g)*n,_=1,v=Math.hypot(m,y,_),w=(h*i+d)*4;l.data[w]=(m/v*.5+.5)*255,l.data[w+1]=(y/v*.5+.5)*255,l.data[w+2]=(_/v*.5+.5)*255,l.data[w+3]=255}return s.getContext("2d").putImageData(a,0,0),r.getContext("2d").putImageData(l,0,0),o.getContext("2d").putImageData(c,0,0),{map:ts(s),normalMap:ts(r,!1),roughnessMap:ts(o,!1)}}function Xl(i=[214,222,214],t=3){let e=Ie(t),n=768,s=4,r=new Map,o=[];for(let u=0;u<2600;u++)o.push([e()*n,e()*n,.6+e()*1.8,e()]);let a=new Float32Array(n*n);for(let[u,h,d,f]of o){let p=Math.floor(u-d),x=Math.ceil(u+d),g=Math.floor(h-d),m=Math.ceil(h+d);for(let y=g;y<=m;y++)for(let _=p;_<=x;_++)Math.hypot(_-u,y-h)<d&&(a[(y+n)%n*n+(_+n)%n]=f<.55?-1:f<.85?1:2)}let l=[];for(let u=0;u<s*s;u++)l.push((e()-.5)*7);let c=n/s;return Gn(n,n,(u,h,d,f)=>{let p=Math.floor(d/c),x=Math.floor(f/c),g=d-p*c,m=f-x*c,_=Math.min(g,m,c-1-g,c-1-m)<1.2?1:0,v=jn(u*6,h*6,4,6),w=en(u*40,h*40,40),b=i[0]+l[x*s+p]+(v-.5)*14+(w-.5)*5,A=b,I=i[1]+(b-i[0]),M=i[2]+(b-i[0]),E=a[f*n+d];E===-1?(A-=55,I-=50,M-=48):E===1?(A+=22,I+=24,M+=24):E===2&&(A-=20,I+=5,M+=18);let L=1,F=.16+v*.12+(en(u*3,h*3,3)>.62?.12:0);return _&&(A*=.72,I*=.74,M*=.74,L=.2,F=.7),[ye(A,0,255),ye(I,0,255),ye(M,0,255),L,F]},3)}function Gf(i=5){let t=Ie(i),e=768,n=12,s=e/n,r=[],o=[];for(let a=0;a<n;a++)r.push(t()*e),o.push((t()-.5)*26);return Gn(e,e,(a,l,c,u)=>{let h=Math.floor(u/s),d=u-h*s,f=(c+r[h])%e,p=Math.floor(f/(e/2)),x=f%(e/2),g=jn(a*2+p*3.1,l*60+h,4),m=Math.sin(g*18+x*.01)*.5+.5,y=168+o[h]+(p?10:-6)+m*18-g*20,_=y,v=y*.74,w=y*.52,b=1,A=.32+g*.15;return(d<1.3||x<1.3)&&(_*=.55,v*=.55,w*=.55,b=.3,A=.8),[_,v,w,b,A]},2)}function Co(i=[126,186,176],t=[238,234,224],e=7){let n=Ie(e),s=512,r=683,o=[];for(let a=0;a<26;a++)o.push([n()*s,r*(.7+n()*.25),6+n()*40,1+n()*3,n()]);return Gn(s,r,(a,l,c,u)=>{let h=(1-l)*3.2,d=jn(a*8,l*10,4,8),f=en(a*120,l*160,120),p,x=.62+f*.15,g=.5+f*.15;h<.12?(p=[70,84,82],x=.35,g=.6):h<1.02?(p=i.slice(),x=.45+f*.1,h>.99&&(p=p.map(A=>A*.8))):h<1.06?(p=[250,248,240],x=.3,g=.8):p=t.slice();let m=(d-.5)*10,y=p[0]+m,_=p[1]+m,v=p[2]+m;for(let[A,I,M,E,L]of o){let F=Math.abs(c-A),z=Math.abs(u-I);if(F<M&&z<E){let Y=(1-F/M)*.35*(L>.5?1:.5);y-=60*Y,_-=60*Y,v-=55*Y}}let w=Math.min(1,h/.25)*.15+.85,b=Math.min(1,(3.2-h)/.3)*.12+.88;return[y*w*b,_*w*b,v*w*b,g,x]},1.5)}function Vf(i=9){return Gn(512,512,(n,s,r,o)=>{let a=r%256,l=o%256,c=Math.min(a,l,255-a,255-l),u=en(n*90,s*90,90),d=236+(jn(n*4,s*4,3,4)-.5)*8-(u<.22?30:0),f=u<.22?.4:.7,p=.9;return c<3&&(d=205,f=.2,p=.4),[d,d,d-3,f,p]},2)}function Wf(i=[168,198,224]){return Gn(256,256,(e,n,s,r)=>{let o=s%16-8,a=r%16-8,l=Math.max(Math.abs(o),Math.abs(a)),c=Math.sin(s*1.6)*Math.sin(r*1.6)*.5+.5,u=l<4?.15:1,h=en(e*16,n*16,16),d=.78+u*.2+c*.06+(h-.5)*.08;return[i[0]*d,i[1]*d,i[2]*d,u*.7+c*.3,.95]},3)}function Xf(){return Gn(512,512,(e,n)=>{let s=en(e*150,n*150,150),r=en(e*230+7,n*230+3,230),o=Math.pow(Math.max(0,s-.62)/.38,2)+.6*Math.pow(Math.max(0,r-.7)/.3,2),a=en(e*400+11,n*400,400),l=jn(e*6,n*6,4,6),c=jn(e*14+5,n*14+9,3,14),u=Math.max(0,en(e*60+3,n*60+1,60)-.82)*4,h=250-o*10-u*14+(l-.5)*6,d=244-o*16-(c-.45)*30-u*26+(l-.5)*8,f=240-o*16-(c-.45)*26-u*32+(l-.5)*8;return[h,d,f,-o*.9+a*.18+l*.25,.8+o*.2-(l-.5)*.12]},1.6)}function qf(){return Gn(256,256*2,(t,e)=>{let n=jn(t*3,e*40,4),s=Math.sin(n*20)*.5+.5,r=150+s*25-n*30;return[r,r*.72,r*.5,s,.45]},1)}function Yf(){return Gn(256,256,(t,e)=>{let n=jn(t*10,e*10,4,10),s=en(t*64,e*64,64);return[70+n*40+s*20,120+n*50+s*25,50+n*20,s,.9]},2)}function $f(i,{bg:t="#14507a",fg:e="#ffffff",arrow:n="",w:s=1024,h:r=256,accent:o="#f2c230"}={}){if(!mi)return{tex:kn(),aspect:s/r};let a=Hn(s,r),l=a.getContext("2d");l.fillStyle=t,l.fillRect(0,0,s,r),l.fillStyle=o,l.fillRect(0,r-r*.07,s,r*.07),l.fillStyle=e,l.textBaseline="middle";let c=Array.isArray(i)?i:[i],u=n?r*.62:0,h=r*.18;n==="left"&&(Of(l,h,r/2,u,-1),h+=u+r*.1);let d=c.length>1?r*.34:r*.48;return l.font=`600 ${d}px "Inter Tight", "Helvetica Neue", Arial, sans-serif`,c.forEach((p,x)=>{l.globalAlpha=x?.82:1,l.font=`${x?500:650} ${x?d*.7:d}px "Inter Tight", Arial, sans-serif`,l.fillText(p,h,r/2+(c.length>1?x?d*.62:-d*.42:0))}),l.globalAlpha=1,n==="right"&&Of(l,s-r*.18-u,r/2,u,1),n==="up"&&qv(l,s-r*.18-u,r/2,u),{tex:ts(a,!0,!1),aspect:s/r}}function Of(i,t,e,n,s){i.save(),i.translate(t+n/2,e),i.scale(s,1),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}function qv(i,t,e,n){i.save(),i.translate(t+n/2,e),i.rotate(-Math.PI/2),i.beginPath(),i.moveTo(-n/2,-n*.12),i.lineTo(n*.05,-n*.12),i.lineTo(n*.05,-n*.4),i.lineTo(n/2,0),i.lineTo(n*.05,n*.4),i.lineTo(n*.05,n*.12),i.lineTo(-n/2,n*.12),i.closePath(),i.fill(),i.restore()}var zf=[["Wash your hands","for 20 seconds","#e9f2f7","#1f6f8b","hands"],["Walk, don\u2019t run","corridors are shared","#fff3d6","#c2571a","walk"],["Stay hydrated","water is free on every floor","#e7f6ec","#2c8a4b","drop"],["Smile","it\u2019s good for your heart","#fde8ea","#c23b52","heart"],["Visiting hours","10:00 \u2013 20:00","#eef0fa","#3b4aa8","clock"]];function Zf(i){if(!mi)return kn();let[t,e,n,s,r]=zf[i%zf.length],o=Hn(256,360),a=o.getContext("2d");if(a.fillStyle="#fafafa",a.fillRect(0,0,256,360),a.fillStyle=n,a.fillRect(10,10,236,340),a.fillStyle=s,a.strokeStyle=s,a.lineWidth=10,a.lineCap="round",a.save(),a.translate(128,130),r==="heart")a.beginPath(),a.moveTo(0,40),a.bezierCurveTo(-90,-20,-40,-90,0,-40),a.bezierCurveTo(40,-90,90,-20,0,40),a.fill();else if(r==="drop")a.beginPath(),a.moveTo(0,-70),a.quadraticCurveTo(55,0,45,25),a.arc(0,25,45,0,Math.PI),a.quadraticCurveTo(-55,0,0,-70),a.fill();else if(r==="clock")a.beginPath(),a.arc(0,0,60,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,0),a.lineTo(0,-40),a.moveTo(0,0),a.lineTo(28,10),a.stroke();else if(r==="walk")a.beginPath(),a.arc(0,-60,14,0,7),a.fill(),a.beginPath(),a.moveTo(0,-40),a.lineTo(-6,10),a.lineTo(-30,60),a.moveTo(-6,10),a.lineTo(22,60),a.moveTo(-3,-30),a.lineTo(-35,-5),a.moveTo(-3,-30),a.lineTo(30,-10),a.stroke();else{for(let l=-1;l<=1;l+=2)a.beginPath(),a.ellipse(l*30,0,26,50,l*.3,0,7),a.fill();a.fillStyle="#9fd3e8";for(let l=0;l<6;l++)a.beginPath(),a.arc(-60+l*24,-70+l%2*14,7,0,7),a.fill()}return a.restore(),a.fillStyle=s,a.textAlign="center",a.font='700 30px "Inter Tight", Arial',a.fillText(t,128,262),a.globalAlpha=.75,a.font='500 18px "Inter Tight", Arial',a.fillText(e,128,296),ts(o,!0,!1)}function Jf(){if(!mi)return kn();let i=Hn(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.5,"rgba(0,0,0,0.25)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ts(i,!1,!1)}function Kf(){if(!mi)return kn();let i=Hn(64,80),t=i.getContext("2d");t.fillStyle="#fbfbf7",t.fillRect(0,0,64,80),t.fillStyle="#9aa3ad";for(let e=0;e<9;e++)t.fillRect(8,10+e*7,30+e*13%18,2);return t.fillStyle="#2a6fb0",t.fillRect(8,4,24,3),ts(i,!0,!1)}function Qf(){if(!mi)return kn();let i=Hn(16,16),t=i.getContext("2d");return t.fillStyle="#fff",t.fillRect(0,0,16,16),ts(i,!0,!1)}function Wh(i,t){let e=i*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177|0,((e^e>>>16)>>>0)/4294967295}function ql(i,{print:t=null,printCol:e=[40,70,120],grain:n=1,seed:s=1}={}){return Gn(256,256,(o,a,l,c)=>{let u=l&1^c&1?1:0,h=Wh(l+s*31,c)*.5+u*.5,d=en(o*64,a*8,64)*.5+en(o*8,a*64,8)*.5,f=jn(o*4,a*4,3,4),p=.93+(h-.5)*.06*n+(d-.5)*.05+(f-.5)*.06,x=i;if(t==="gown"){let g=l%32,m=c%32,y=(c/32|0)%2*16,_=Math.abs((l+y)%32-16),v=Math.abs(m-16),w=_+v;if(w<5){let b=w<3?1:.5;x=[i[0]+(e[0]-i[0])*b,i[1]+(e[1]-i[1])*b,i[2]+(e[2]-i[2])*b]}g===0&&m===0&&(x=x.map(b=>b*.9))}return[x[0]*p,x[1]*p,x[2]*p,h*.35+d*.25+f*.4,.88+(h-.5)*.08]},.9)}function jf(i=3){return Gn(512,128,(n,s,r,o)=>{let a=en(n*180,s*3,180),l=en(n*60,s*2,60),c=Wh(r,7),u=.72+a*.3+l*.18+(c-.5)*.12;return[255*Math.min(1,u),255*Math.min(1,u),255*Math.min(1,u),a*.6+l*.4,.42+(1-a)*.25]},2.2)}function tp(i){if(!mi)return kn();let t=128,e=Hn(t,t),n=e.getContext("2d"),s="#"+i.toString(16).padStart(6,"0"),r=Ie(i),o=t/2,a=t*.26,l=n.createRadialGradient(o,o,a*1.05,o,o,t*.5);l.addColorStop(0,"#f7f4ef"),l.addColorStop(.6,"#f1e9e3"),l.addColorStop(1,"#e9dbd5"),n.fillStyle=l,n.fillRect(0,0,t,t);for(let h=0;h<14;h++){let d=r()*6.283;n.strokeStyle="rgba(200,90,90,0.18)",n.lineWidth=.7,n.beginPath(),n.moveTo(o+Math.cos(d)*t*.5,o+Math.sin(d)*t*.5),n.quadraticCurveTo(o+Math.cos(d+.2)*a*1.8,o+Math.sin(d+.2)*a*1.8,o+Math.cos(d)*a*1.25,o+Math.sin(d)*a*1.25),n.stroke()}n.fillStyle=s,n.beginPath(),n.arc(o,o,a,0,7),n.fill();for(let h=0;h<160;h++){let d=r()*6.283;n.strokeStyle=`rgba(${r()<.5?"255,240,210":"0,0,0"},${.1+r()*.15})`,n.lineWidth=1,n.beginPath(),n.moveTo(o+Math.cos(d)*a*.35,o+Math.sin(d)*a*.35),n.lineTo(o+Math.cos(d)*a*.95,o+Math.sin(d)*a*.95),n.stroke()}let c=n.createRadialGradient(o,o,a*.75,o,o,a*1.05);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.7,"rgba(10,10,10,0.55)"),c.addColorStop(1,"rgba(244,241,236,0)"),n.fillStyle=c,n.beginPath(),n.arc(o,o,a*1.05,0,7),n.fill(),n.fillStyle="#080808",n.beginPath(),n.arc(o,o,a*.36,0,7),n.fill();let u=new Rn(e);return u.colorSpace=ge,u}function ep(){return Gn(256,256,(t,e,n,s)=>{let r=en(t*32,e*128,32),o=Wh(n,s),a=.9+r*.08+(o-.5)*.04;return[246*a,238*a,224*a,r*.8+o*.2,.95]},1.2)}function Xh(i=1,t=.28){if(!mi)return kn();let e=256,n=Hn(e,e),s=n.getContext("2d"),r=Ie(i*17+3);for(let a=0;a<260;a++){let l=r()*6.283,c=Math.sqrt(r())*e*.42,u=e/2+Math.cos(l)*c,h=e/2+Math.sin(l)*c,d=10+r()*12,f=d*.45,p=r()*6.283,x=22+r()*26+(1-c/(e*.42))*-8;s.save(),s.translate(u,h),s.rotate(p),s.fillStyle=`hsl(${(t+(r()-.5)*.05)*360},${45+r()*20}%,${x}%)`,s.beginPath(),s.moveTo(0,-d),s.quadraticCurveTo(f,0,0,d),s.quadraticCurveTo(-f,0,0,-d),s.fill(),s.restore()}let o=new Rn(n);return o.colorSpace=ge,o.generateMipmaps=!0,o}function np(){return Gn(128,256,(e,n)=>{let s=jn(e*6,n*1.5,4,6),r=en(e*24,n*4,24),o=.55+s*.35+r*.15;return[110*o,92*o,76*o,s*.5+r*.5,.95]},3)}function ip(i=11){if(!mi)return kn();let t=128,e=512,n=Hn(t,e),s=n.getContext("2d"),r=Ie(i);s.clearRect(0,0,t,e);for(let c=0;c<260;c++){let u=r()*t,h=e*(.45+r()*.55),d=(r()-.5)*6,f=150+r()*105,p=.6+r()*1.3;s.strokeStyle=`rgba(${f},${f},${f},${.55+r()*.45})`,s.lineWidth=p,s.beginPath();for(let x=0;x<=24;x++){let g=x/24,m=g*h,y=u+Math.sin(g*3+c)*d*g;x?s.lineTo(y,m):s.moveTo(y,m)}s.stroke()}let o=s.getImageData(0,0,t,e),a=o.data;for(let c=0;c<e;c++){let u=c/e,h=u<.8?1:Math.max(0,1-(u-.8)/.2);for(let d=0;d<t;d++)a[(c*t+d)*4+3]*=h}s.putImageData(o,0,0);let l=new Rn(n);return l.colorSpace=ge,l.wrapS=_n,l.anisotropy=4,l.flipY=!1,l}function qh(i=5){if(!mi)return kn();let t=512,e=128,n=Hn(t,e),s=n.getContext("2d"),r=Ie(i);for(let a=0;a<1700;a++){let l=Math.pow(r(),.75),c=l*t,u=1-l*.6;if(r()>u)continue;let h=.8-l*.4,d=e*(.5+(r()-.5)*h),f=l<.15?-1.35+r()*.45:-.28-r()*.22+l*.25,p=14+r()*20,x=150+r()*105;s.strokeStyle=`rgba(${x},${x},${x},${.45+r()*.55})`,s.lineWidth=.9+r()*1.2,s.lineCap="round",s.beginPath(),s.moveTo(c,d),s.quadraticCurveTo(c+Math.cos(f)*p*.6,d+Math.sin(f)*p*.6,c+Math.cos(f)*p,d+Math.sin(f)*p+3),s.stroke()}let o=new Rn(n);return o.colorSpace=ge,o.flipY=!1,o.anisotropy=4,o}var Yv=se.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`float nlRaw = dot( geometryNormal, directLight.direction );
	vec3 wrapW = vec3( 0.3, 0.17, 0.14 );
	vec3 wrapped = clamp( ( vec3( nlRaw ) + wrapW ) / ( 1.0 + wrapW ), 0.0, 1.0 );
	reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseColor );`);function sp(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_physical_pars_fragment>",Yv)},i.customProgramCacheKey=()=>"skin-sss",i}function rp(i=()=>{}){let t={},e=_=>new te(_),n=Xl([212,220,210],3);i("floors"),t.vinyl=e({...n,roughness:1,metalness:0,normalScale:new at(.6,.6)});let s=Xl([200,214,222],11);t.clinical=e({...s,roughness:1,normalScale:new at(.5,.5)});let r=Gf(5);i("wood"),t.woodFloor=e({...r,roughness:1,normalScale:new at(.7,.7)});let o=Xl([92,96,100],21);t.liftFloor=e({...o,roughness:1,metalness:.2}),t.wallSets=[Co([126,186,176],[240,236,226],7),Co([150,182,214],[238,238,232],8),Co([232,196,140],[244,238,226],9),Co([196,176,210],[242,238,232],10)].map(_=>e({..._,roughness:1,normalScale:new at(.4,.4)})),i("walls"),t.wall=t.wallSets[0];let a=Vf();t.ceiling=e({...a,roughness:1}),t.panel=e({color:16777215,emissive:16774888,emissiveIntensity:2.2,roughness:.4}),t.panelFrame=e({color:14672870,roughness:.4,metalness:.6}),t.steel=e({color:12173510,roughness:.32,metalness:.9}),t.chrome=e({color:15659765,roughness:.12,metalness:1}),t.darkSteel=e({color:4870744,roughness:.45,metalness:.8}),t.liftSteel=e({color:14278371,roughness:.3,metalness:.55}),t.white=e({color:15921902,roughness:.45}),t.offWhite=e({color:15000282,roughness:.55}),t.rubber=e({color:1908513,roughness:.85}),t.greyPlastic=e({color:9147547,roughness:.5}),t.bluePlastic=e({color:3108789,roughness:.4}),t.yellow=e({color:16106776,roughness:.4}),t.red=e({color:13120043,roughness:.45}),t.green=e({color:3116891,roughness:.5}),t.terracotta=e({color:12084287,roughness:.8}),t.soil=e({color:3877405,roughness:1}),t.leaf=new te({color:4164154,roughness:.55,side:fe}),t.leafDark=new te({color:2845491,roughness:.6,side:fe});let l=qf();t.doorWood=e({...l,roughness:1}),t.woodDark=e({color:7031343,roughness:.5}),t.woodLight=e({color:11831902,roughness:.45}),t.rail=e({color:12884588,roughness:.35}),t.glass=new te({color:14216437,roughness:.04,metalness:0,transparent:!0,opacity:.16,envMapIntensity:2,depthWrite:!1}),t.doorGlass=new te({color:13624556,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1}),t.mattress=e({color:2908038,roughness:.6});let c=Wf();t.blanket=e({...c,roughness:1,normalScale:new at(1.2,1.2)});let u=ql([244,244,240],{seed:4});t.sheet=e({...u,roughness:1});let h=ql([176,206,222],{print:"gown",printCol:[52,84,130]});t.gown=e({...h,roughness:1,side:fe,normalScale:new at(.5,.5)}),t.pillow=e({...u,roughness:1,color:16777215});let d=ql([255,255,255]);t.fabric=_=>e({...d,map:d.map,color:new It().setRGB(_[0]/255,_[1]/255,_[2]/255,ge),roughness:1,side:fe,normalScale:new at(.6,.6)});let f=Xf();t.skinNormal=f.normalMap,t.skin=_=>sp(new ln({color:new It().setRGB(_[0],_[1],_[2],ge),roughness:.58,map:f.map,roughnessMap:f.roughnessMap,normalMap:f.normalMap,normalScale:new at(.3,.3),sheen:.5,sheenRoughness:.6,sheenColor:new It(.9,.35,.3),clearcoat:.08,clearcoatRoughness:.5}));let p=jf();t.hair=_=>new ln({color:_,map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,roughness:.75,sheen:.6,sheenRoughness:.35,sheenColor:new It(_).lerp(new It(16777215),.35),side:fe});let x=new Map,g=_=>{let v=_.clone();return v.repeat.set(4.6,2.3),v.needsUpdate=!0,v},m={map:g(f.map),normalMap:g(f.normalMap),roughnessMap:g(f.roughnessMap)};t.skinHead=_=>{if(!x.has(_)){let v=sp(_.clone());v.vertexColors=!0,Object.assign(v,m),v.normalScale=new at(.2,.2),x.set(_,v)}return x.get(_)};let y=new Map;return t.irisMat=_=>{if(!y.has(_)){let v=tp(_);v.wrapS=v.wrapT=oi,v.repeat.set(3.13,1.57),v.offset.set(.5-.5*3.13,.5-.5*1.57),y.set(_,new ln({map:v,color:15130844,roughness:.25,clearcoat:1,clearcoatRoughness:.03}))}return y.get(_)},t.lash=e({color:3022873,roughness:.7,side:fe}),t.leather=e({color:2760988,roughness:.38,metalness:.05}),t.lens=new ln({color:16777215,roughness:.02,transmission:0,transparent:!0,opacity:.12,depthWrite:!1}),t.eyeWhite=e({color:16184302,roughness:.15}),t.iris=_=>e({color:_,roughness:.1}),t.pupil=e({color:328965,roughness:.05}),t.lip=e({color:11690330,roughness:.45}),t.cast=e({color:15986662,roughness:.85}),t.bandage=e({...ep(),roughness:1,normalScale:new at(.8,.8)}),t.grass=e({...Yf(),roughness:1}),t.blob=new fn({map:Jf(),transparent:!0,depthWrite:!1,color:0,opacity:1}),t.blob.color.set(16777215),t.outsideWall=e({color:14274496,roughness:.85}),t.screen=e({color:659220,emissive:3843288,emissiveIntensity:.9,roughness:.2}),t.flowerW=e({color:16777215,roughness:.6}),t.flowerP=e({color:15902397,roughness:.6}),i("materials"),t}function ti(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=op(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=op(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function op(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ke(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var $v=new Set([...Bf,"N","n"]);function ap(i){let t=i.length,e=i[0].length,n=new Uint8Array(e*t),s=new Float32Array(e*t).fill(1e9),r=[];for(let a=0;a<t;a++)for(let l=0;l<e;l++){let c=a*e+l;n[c]=$v.has(i[a][l])?1:0,n[c]||(s[c]=0,r.push(c))}for(let a=0;a<r.length;a++){let l=r[a],c=l%e,u=l/e|0;for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=c+h,p=u+d;if(f<0||p<0||f>=e||p>=t)continue;let x=p*e+f;s[x]>s[l]+1&&(s[x]=s[l]+1,r.push(x))}}function o(a,l,c,u){let h=new Float32Array(e*t).fill(1e9),d=new Int32Array(e*t).fill(-1),f=[],p=l*e+a,x=u*e+c;h[p]=0,f.push([Math.hypot(c-a,u-l),p]);let g=new Uint8Array(e*t);for(;f.length;){let y=0;for(let b=1;b<f.length;b++)f[b][0]<f[y][0]&&(y=b);let[,_]=f[y];if(f[y]=f[f.length-1],f.pop(),g[_])continue;if(g[_]=1,_===x)break;let v=_%e,w=_/e|0;for(let[b,A]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let I=v+b,M=w+A;if(I<0||M<0||I>=e||M>=t)continue;let E=M*e+I;if(!n[E]||b&&A&&(!n[w*e+I]||!n[M*e+v]))continue;let L=Math.hypot(b,A)*(1+2.2/Math.max(1,s[E])**2);h[_]+L<h[E]&&(h[E]=h[_]+L,d[E]=_,f.push([h[E]+Math.hypot(c-I,u-M),E]))}}if(d[x]<0&&p!==x)return null;let m=[];for(let y=x;y>=0&&(m.push([y%e,y/e|0]),y!==p);y=d[y]);return m.reverse()}return{W:e,H:t,pass:n,dist:s,path:o,cleared:(a,l)=>s[l*e+a]}}function $l(i){if(!i||i.length<3)return i||[];let t=[i[0]];for(let e=1;e<i.length-1;e++){let n=i[e-1],s=i[e],r=i[e+1],o=[s[0]-n[0],s[1]-n[1]],a=[r[0]-s[0],r[1]-s[1]];(o[0]!==a[0]||o[1]!==a[1])&&t.push(s)}return t.push(i[i.length-1]),t}var hn=3.2,Yh=2.3,Zv=new Set([".",",",";","D","d","L","l","S","G","P","B","V","Q","I","H","T","Y","C","b","k","K","X","E","A","c","g","N","n","M"]),gi=new Set(["D","d","l"]),xi=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}quad(t,e,n,s,r,o,a,l,c){let u=this.p.length/3;for(let h of[t,e,n,s])this.p.push(h[0],h[1],h[2]);for(let h=0;h<4;h++)this.n.push(r[0],r[1],r[2]);for(let h of[o,a,l,c])this.u.push(h[0],h[1]);this.i.push(u,u+1,u+2,u,u+2,u+3)}geo(){if(!this.p.length)return null;let t=new ve;return t.setAttribute("position",new Nt(this.p,3)),t.setAttribute("normal",new Nt(this.n,3)),t.setAttribute("uv",new Nt(this.u,2)),t.setIndex(this.i),t}};function lp(i,t,e,n={}){let s=i.floors[t].grid,r=s.length,o=s[0].length,a=new Rt;a.name="floor"+t;let l=(U,G)=>U<0||G<0||U>=o||G>=r?"W":s[G][U],c=(U,G)=>Zv.has(l(U,G)),u=(U,G)=>Mn(l(U,G)),h=ap(s),d=1.2,f={".":new xi,",":new xi,";":new xi,L:new xi},p=new xi,x=2.4;for(let U=0;U<r;U++)for(let G=0;G<o;G++){if(!c(G,U))continue;let N=Vh(s,G,U),O=f[N]||f["."],D=G*d,X=D+d,J=U*d,K=J+d;O.quad([D,0,K],[X,0,K],[X,0,J],[D,0,J],[0,1,0],[D/x,-K/x],[X/x,-K/x],[X/x,-J/x],[D/x,-J/x]),gi.has(l(G,U))||p.quad([D,hn,J],[X,hn,J],[X,hn,K],[D,hn,K],[0,-1,0],[D/x,J/x],[X/x,J/x],[X/x,K/x],[D/x,K/x])}let g=[],m={".":e.vinyl,",":e.woodFloor,";":e.clinical,L:e.liftFloor};for(let U in f){let G=f[U].geo();if(!G)continue;let N=new W(G,m[U]);N.receiveShadow=!0,N.userData.isFloor=!0,a.add(N),g.push(N)}let y=p.geo();if(y){let U=new W(y,e.ceiling);U.receiveShadow=!0,a.add(U)}let _=e.wallSets[(i.id-1)%e.wallSets.length],v=e.wallSets[i.id%e.wallSets.length],w=new Map,b=U=>(w.has(U)||w.set(U,new xi),w.get(U)),A=[],I=[],M=new xi,E=new xi,L=[],F=[{dx:0,dz:-1,n:[0,0,-1],seg:(U,G)=>[[(U+1)*d,G*d],[U*d,G*d]]},{dx:0,dz:1,n:[0,0,1],seg:(U,G)=>[[U*d,(G+1)*d],[(U+1)*d,(G+1)*d]]},{dx:-1,dz:0,n:[-1,0,0],seg:(U,G)=>[[U*d,G*d],[U*d,(G+1)*d]]},{dx:1,dz:0,n:[1,0,0],seg:(U,G)=>[[(U+1)*d,(G+1)*d],[(U+1)*d,G*d]]}],z=(U,G,N,O,D,X,J,K)=>U.quad([G[0],O,G[1]],[N[0],O,N[1]],[N[0],D,N[1]],[G[0],D,G[1]],X,[J,O/hn],[K,O/hn],[K,D/hn],[J,D/hn]);for(let U=0;U<r;U++)for(let G=0;G<o;G++){let N=l(G,U);if(Mn(N))for(let O of F){let D=G+O.dx,X=U+O.dz;if(!c(D,X))continue;let J=l(D,X),[K,pt]=O.seg(G,U),R=O.dx===0?[K[0],pt[0]]:[K[1],pt[1]],tt=R[0]/2.4,rt=R[1]/2.4,nt=Vh(s,D,X),it=nt==="."?_:nt===";"?e.wallSets[1]:v;J==="L"&&(it=e.liftSteel);let Mt=N==="W"&&!gi.has(J)&&J!=="L"&&(G+U)%5!==0,ut=b(it);if(Mt){z(ut,K,pt,0,.9,O.n,tt,rt),z(ut,K,pt,2.75,hn,O.n,tt,rt);let ct=O.n[0]*.02,Dt=O.n[2]*.02;M.quad([K[0]-ct,.9,K[1]-Dt],[pt[0]-ct,.9,pt[1]-Dt],[pt[0]-ct,2.75,pt[1]-Dt],[K[0]-ct,2.75,K[1]-Dt],O.n,[0,0],[1,0],[1,1],[0,1]);let Gt=(K[0]+pt[0])/2,C=(K[1]+pt[1])/2,S=O.dx===0?0:Math.PI/2;I.push([Gt+O.n[0]*.06,.88,C+O.n[2]*.06,S]),A.push([K[0]+O.n[0]*.02,K[1]+O.n[2]*.02,S]),A.push([Gt+O.n[0]*.02,C+O.n[2]*.02,S,1])}else if(z(ut,K,pt,0,hn,O.n,tt,rt),J!=="L"&&!gi.has(J)&&(nt==="."||nt===";")){let Dt=[K[0]+O.n[0]*.06,K[1]+O.n[2]*.06],Gt=[pt[0]+O.n[0]*.06,pt[1]+O.n[2]*.06];E.quad([Dt[0],.86,Dt[1]],[Gt[0],.86,Gt[1]],[Gt[0],.96,Gt[1]],[Dt[0],.96,Dt[1]],O.n,[0,0],[1,0],[1,1],[0,1]),E.quad([Dt[0],.96,Dt[1]],[Gt[0],.96,Gt[1]],[pt[0],.96,pt[1]],[K[0],.96,K[1]],[0,1,0],[0,0],[1,0],[1,1],[0,1]),E.quad([K[0],.86,K[1]],[pt[0],.86,pt[1]],[Gt[0],.86,Gt[1]],[Dt[0],.86,Dt[1]],[0,-1,0],[0,0],[1,0],[1,1],[0,1]),(G+U)%2===0&&L.push([(K[0]+pt[0])/2+O.n[0]*.03,(K[1]+pt[1])/2+O.n[2]*.03])}}}let Y=b(_),k=[];for(let U=0;U<r;U++)for(let G=0;G<o;G++){let N=l(G,U);if(!gi.has(N))continue;let O=(u(G-1,U)||gi.has(l(G-1,U)))&&(u(G+1,U)||gi.has(l(G+1,U)));k.push({x:G,z:U,ch:N,axisZ:O});let D=G*d,X=D+d,J=U*d,K=J+d,pt=N==="l"?2.4:Yh;Y.quad([D,pt,J],[X,pt,J],[X,pt,K],[D,pt,K],[0,-1,0],[0,.72],[.5,.72],[.5,.75],[0,.75]),O?(z(Y,[X,J],[D,J],pt,hn,[0,0,-1],X/2.4,D/2.4),z(Y,[D,K],[X,K],pt,hn,[0,0,1],D/2.4,X/2.4)):(z(Y,[D,J],[D,K],pt,hn,[-1,0,0],J/2.4,K/2.4),z(Y,[X,K],[X,J],pt,hn,[1,0,0],K/2.4,J/2.4))}for(let[U,G]of w){let N=G.geo();if(!N)continue;let O=new W(N,U);O.castShadow=!0,O.receiveShadow=!0,a.add(O)}let $=M.geo();if($){let U=new W($,e.glass);U.renderOrder=2,U.userData.noReflect=!1,a.add(U)}let ot=E.geo();if(ot){let U=new W(ot,e.rail);U.castShadow=!0,U.receiveShadow=!0,a.add(U)}if(A.length){let U=new Me(.07,1.9,.08);U.translate(0,1.825,0);let G=new an(U,e.white,A.length),N=new Re;A.forEach((X,J)=>{N.position.set(X[0],0,X[1]),N.rotation.set(0,X[2],0),N.updateMatrix(),G.setMatrixAt(J,N.matrix)}),G.castShadow=!0,a.add(G);let O=new Me(d,.05,.16),D=new an(O,e.white,I.length);I.forEach((X,J)=>{N.position.set(X[0],X[1],X[2]),N.rotation.set(0,X[3],0),N.updateMatrix(),D.setMatrixAt(J,N.matrix)}),D.receiveShadow=!0,a.add(D)}if(L.length){let U=new tn(.015,.015,.1,6),G=new an(U,e.steel,L.length),N=new Re;L.forEach((O,D)=>{N.position.set(O[0],.84,O[1]),N.updateMatrix(),G.setMatrixAt(D,N.matrix)}),a.add(G)}let Z=[];for(let U of k){if(U.ch==="l")continue;let G=(U.x+.5)*d,N=(U.z+.5)*d;U.axisZ?(u(U.x-1,U.z)&&Z.push([U.x*d,N,0]),u(U.x+1,U.z)&&Z.push([(U.x+1)*d,N,0])):(u(U.x,U.z-1)&&Z.push([G,U.z*d,1]),u(U.x,U.z+1)&&Z.push([G,(U.z+1)*d,1]))}if(Z.length){let U=new Me(.08,Yh,d+.04);U.translate(0,Yh/2,0);let G=new an(U,e.steel,Z.length),N=new Re;Z.forEach((O,D)=>{N.position.set(O[0],0,O[1]),N.rotation.set(0,O[2]?Math.PI/2:0,0),N.updateMatrix(),G.setMatrixAt(D,N.matrix)}),G.castShadow=!0,a.add(G)}let ft=[],vt=new Set;for(let U of k){if(U.ch!=="D"||vt.has(U.x+","+U.z))continue;let G=[U];vt.add(U.x+","+U.z);let N=U.axisZ?1:0,O=U.axisZ?0:1;for(let K=1;;K++){let pt=k.find(R=>R.x===U.x+N*K&&R.z===U.z+O*K&&R.ch==="D");if(!pt)break;G.push(pt),vt.add(pt.x+","+pt.z)}let D=U.axisZ?U.x*d:U.z*d,X=U.axisZ?(U.x+G.length)*d:(U.z+G.length)*d,J=U.axisZ?(U.z+.5)*d:(U.x+.5)*d;ft.push(Jv(e,U.axisZ,D,X,J,a))}let St=[];{let U=k.filter(G=>G.ch==="l");if(U.length){let G=U[0],N=G.axisZ,O=U.map(K=>N?K.x:K.z),D=Math.min(...O)*d,X=(Math.max(...O)+1)*d,J=N?(G.z+.5)*d:(G.x+.5)*d;St.push(Kv(e,N,D,X,J,a))}}let Bt=[];for(let U=0;U<r;U++)for(let G=0;G<o;G++){let N=l(G,U);if(!c(G,U)||gi.has(N))continue;if(N==="L"){G===Math.floor((i.lift?.x0+i.lift?.x1)/2)&&U===Math.floor((i.lift?.z0+i.lift?.z1)/2)&&Bt.push([(G+.5)*d,(U+.5)*d,0]);continue}if(h.dist[U*o+G]>=2&&G%3===1&&U%3===1){let D=c(G-2,U)&&c(G+2,U);Bt.push([(G+.5)*d,(U+.5)*d,D?1:0])}}if(Bt.length){let U=new Me(.6,.03,1.2),G=new Me(.68,.02,1.28),N=new an(U,e.panel,Bt.length),O=new an(G,e.panelFrame,Bt.length),D=new Re;Bt.forEach((X,J)=>{D.position.set(X[0],hn-.03,X[1]),D.rotation.set(0,X[2]?Math.PI/2:0,0),D.updateMatrix(),N.setMatrixAt(J,D.matrix),D.position.y=hn-.01,D.updateMatrix(),O.setMatrixAt(J,D.matrix)}),a.add(N,O)}let Xt=[];for(let[U,G,N,O]of i.floors[t].labels||[]){let D=Math.floor(U),X=Math.floor(G),J=(u(D-1,X)||gi.has(l(D-1,X)))&&(u(D+1,X)||gi.has(l(D+1,X))),K=cp(e,[N,O].filter(Boolean),J?0:Math.PI/2,"","#1d5f8a"),pt=(gi.has(l(D,X)),0);K.position.set((U+.5)*d,2.62,(G+.5)*d+pt),a.add(K),Xt.push(K)}return{group:a,grid:s,W:o,H:r,nav:h,doors:ft,liftDoors:St,panels:Bt,signs:Xt,floorMeshes:g,at:l,open:c}}function Zl(i,t,e,n){let s=1.2,r=[],o=$l(e),a=-99;for(let l=1;l<o.length-1;l++){let c=o[l-1],u=o[l],h=o[l+1],d=[Math.sign(u[0]-c[0]),Math.sign(u[1]-c[1])],f=[Math.sign(h[0]-u[0]),Math.sign(h[1]-u[1])];if(Math.abs(d[0])+Math.abs(d[1])!==1||Math.abs(f[0])+Math.abs(f[1])!==1)continue;let p=Math.abs(u[0]-c[0])+Math.abs(u[1]-c[1]);if(p<4)continue;let x=d[0]*f[1]-d[1]*f[0],g=Math.min(3,p-1),m=u[0]-d[0]*g,y=u[1]-d[1]*g;if(Math.hypot(m-a,y)<3)continue;let _=Math.atan2(-d[0],-d[1]),v=cp(t,[n],_,x>0?"right":"left","#14507a",!0);v.position.set((m+.5)*s,2.6,(y+.5)*s),i.group.add(v),r.push(v),a=m}return r}function cp(i,t,e,n,s,r){let o=new Rt,{tex:a,aspect:l}=$f(t,{arrow:n,bg:s}),c=1.5,u=c/l,h=new te({map:a,roughness:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.35}),d=new W(new Me(c+.04,u+.04,.04),i.darkSteel);o.add(d);let f=new W(new Te(c,u),h);if(f.position.z=.021,o.add(f),!r){let p=new W(new Te(c,u),h);p.position.z=-.021,p.rotation.y=Math.PI,o.add(p)}for(let p of[-.6,.6]){let x=new W(new tn(.006,.006,.6,4),i.steel);x.position.set(p,u/2+.3,0),o.add(x)}return o.rotation.y=e,o.userData.swing=0,o.userData.swingV=0,o.userData.baseYaw=e,o}function Jv(i,t,e,n,s,r){let o=1.2,a=(n-e)/2-.03,l=[];for(let c of[0,1]){let u=new Rt,h=t?c?n:e:s,d=t?s:c?n:e;u.position.set(h,0,d);let f=new Rt,p=c?-1:1,x=2.2,g=new W(new Me(a,x,.045),i.doorWood);g.position.set(p*a/2,x/2+.03,0),g.castShadow=!0;let m=new W(new Te(.3,.55),i.doorGlass);m.position.set(p*a*.5,1.5,.024);let y=m.clone();y.position.z=-.024,y.rotation.y=Math.PI;let _=new W(new Me(a*.96,.3,.05),i.steel);_.position.set(p*a/2,.18,0);let v=new W(new Me(.1,.3,.055),i.steel);v.position.set(p*(a-.12),1.1,0),f.add(g,m,y,_,v),t||(f.rotation.y=-Math.PI/2),u.add(f),r.add(u),l.push({hinge:u,side:c,angle:0,w:0,len:a,hx:h,hz:d,dir:c?-1:1})}return{axisZ:t,a0:e,a1:n,line:s,leaves:l,slam:0}}function Kv(i,t,e,n,s,r){let o=[],a=(n-e)/2;for(let h of[0,1]){let d=new W(new Me(a,2.4,.06),i.liftSteel);d.castShadow=!0,t||(d.rotation.y=Math.PI/2),r.add(d),o.push({mesh:d,side:h})}let l=new W(new Me(.5,.16,.03),new te({color:1118481,emissive:16747050,emissiveIntensity:0,roughness:.3})),c=(e+n)/2;t?l.position.set(c,2.75,s):(l.position.set(s,2.75,c),l.rotation.y=Math.PI/2),r.add(l);let u={axisZ:t,a0:e,a1:n,line:s,panels:o,open:0,ind:l};return $h(u,0),u}function $h(i,t){i.open=t;let e=(i.a1-i.a0)/2,n=(i.a0+i.a1)/2;i.panels.forEach(s=>{let r=s.side?1:-1,o=n+r*(e/2+t*e*.95);i.axisZ?s.mesh.position.set(o,1.2,i.line):s.mesh.position.set(i.line,1.2,o)})}var ru={};Kp(ru,{arch:()=>iu,bench:()=>Zh,box:()=>Pt,cabinet:()=>tu,cafeTable:()=>r_,cleanCart:()=>o_,compact:()=>Be,cyl:()=>Ee,desk:()=>Qh,disposeTree:()=>Ni,ivPole:()=>t_,plant:()=>Qv,poster:()=>l_,rbox:()=>ei,scanner:()=>nu,sph:()=>Kl,tree:()=>su,trolley:()=>n_,vending:()=>Kh,waitChair:()=>Jh,wardBed:()=>jh,weddingChair:()=>a_,wetSign:()=>i_,wheelchair:()=>e_,xray:()=>eu});var Pt=(i,t,e,n,s=0,r=0,o=0)=>{let a=new W(new Me(i,t,e),n);return a.position.set(s,r,o),a},Ee=(i,t,e,n,s=0,r=0,o=0,a=16)=>{let l=new W(new tn(i,t,e,a),n);return l.position.set(s,r,o),l},Kl=(i,t,e=0,n=0,s=0)=>{let r=new W(new ue(i,16,12),t);return r.position.set(e,n,s),r};function ei(i,t,e,n,s){let r=new ar,o=-i/2,a=-t/2;n=Math.min(n,i/2,t/2),r.moveTo(o+n,a),r.lineTo(o+i-n,a),r.quadraticCurveTo(o+i,a,o+i,a+n),r.lineTo(o+i,a+t-n),r.quadraticCurveTo(o+i,a+t,o+i-n,a+t),r.lineTo(o+n,a+t),r.quadraticCurveTo(o,a+t,o,a+t-n),r.lineTo(o,a+n),r.quadraticCurveTo(o,a,o+n,a);let l=new go(r,{depth:e,bevelEnabled:!0,bevelThickness:Math.min(.02,e/3),bevelSize:Math.min(.02,n/2),bevelSegments:2,curveSegments:6});return l.translate(0,0,-e/2),new W(l,s)}function Ni(i){i.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose()})}function Be(i,t=!0){i.updateMatrixWorld(!0);let e=new Kt().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.keep){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.attributes.uv||a.setAttribute("uv",new Nt(new Float32Array(a.attributes.position.count*2),2));for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);a.applyMatrix4(new Kt().multiplyMatrices(e,o.matrixWorld)),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(a)}else o!==i&&o.userData.keep&&s.push(o)});let r=new Rt;r.position.copy(i.position),r.rotation.copy(i.rotation),r.scale.copy(i.scale);for(let[o,a]of n){let l=ti(a,!1),c=new W(l,o);c.castShadow=t&&!o.transparent,c.receiveShadow=!0,r.add(c)}for(let o of s)o.removeFromParent(),r.add(o);return r}function hp(i,t,e,n=.04){for(let[s,r]of e){i.add(Ee(.012,.012,.08,t.steel,s,n+.06,r,6));let o=Ee(n,n,.03,t.rubber,s,n,r,12);o.rotation.z=Math.PI/2,i.add(o)}}function Qv(i,t){let e=Ie(t*7+3),n=new Rt,s=new W(new Pi([new at(0,0),new at(.17,0),new at(.22,.45),new at(.25,.5),new at(.23,.52),new at(0,.47)],20),e()<.5?i.terracotta:i.white);n.add(s);let r=Ee(.21,.21,.02,i.soil,0,.47,0);n.add(r);let o=[],a=22+(e()*10|0);for(let c=0;c<a;c++){let u=.35+e()*.35,h=.1+e()*.08,d=jv(u,h),f=.5+e()*.9,p=e()*Math.PI*2,x=.3+e()*.9;d.rotateX(-x),d.rotateY(p),d.translate(Math.sin(p)*.05,f,Math.cos(p)*.05),o.push(d);let g=new tn(.008,.012,f-.45,4);g.translate(0,.45+(f-.45)/2,0),o.push(g.toNonIndexed())}let l=new W(ti(o.map(c=>c.index?c.toNonIndexed():c)),e()<.5?i.leaf:i.leafDark);return l.castShadow=!0,n.add(l),n}function jv(i,t){let n=[],s=[],r=[];for(let a=0;a<=6;a++){let l=a/6,c=Math.sin(l*Math.PI)*t*(1-l*.3),u=l*i,h=-l*l*i*.45;for(let d of[-1,0,1])n.push(d*c,h+(d===0?.01:-Math.abs(d)*c*.25),u),r.push((d+1)/2,l)}for(let a=0;a<6;a++)for(let l=0;l<2;l++){let c=a*3+l,u=c+1,h=c+3,d=c+4;s.push(c,h,u,u,h,d)}let o=new ve;return o.setAttribute("position",new Nt(n,3)),o.setAttribute("uv",new Nt(r,2)),o.setIndex(s),o.computeVertexNormals(),o.toNonIndexed()}function Zh(i){let t=new Rt;for(let e=0;e<4;e++)t.add(Pt(1.6,.03,.09,i.woodLight,0,.45,-.15+e*.1));for(let e=0;e<3;e++)t.add(Pt(1.6,.08,.025,i.woodLight,0,.6+e*.12,-.23));for(let e of[-.7,.7])t.add(Pt(.04,.45,.4,i.darkSteel,e,.22,0)),t.add(Pt(.04,.4,.04,i.darkSteel,e,.65,-.22));return Be(t)}function Jh(i,t){let e=new Rt,n=t&&t.isMaterial?t:i.bluePlastic,s=ei(.46,.44,.05,.08,n);s.rotation.x=-Math.PI/2,s.position.y=.45,e.add(s);let r=ei(.46,.42,.04,.1,n);r.position.set(0,.7,-.21),r.rotation.x=-.12,e.add(r);for(let[o,a]of[[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]])e.add(Ee(.012,.012,.45,i.chrome,o,.22,a,6));return Be(e)}function Kh(i){let t=new Rt;t.add(Pt(.9,1.85,.75,i.red,0,.925,0));let e=Pt(.62,1.2,.02,new te({color:547,emissive:16777215,emissiveIntensity:.25,roughness:.1}),-.08,1.15,.38);t.add(e);let n=[15909424,3108789,14240314,3842911,15658734,9064383];for(let s=0;s<5;s++)for(let r=0;r<5;r++)t.add(Pt(.08,.16,.08,new te({color:n[(s*3+r)%6],roughness:.4}),-.32+r*.12,.7+s*.22,.3));return t.add(Pt(.14,.5,.03,i.darkSteel,.33,1.2,.38)),t.add(Pt(.5,.12,.05,i.darkSteel,-.08,.3,.38)),Be(t)}function Qh(i,t){let e=new Rt;e.add(Pt(t,1.05,.12,i.woodLight,0,.525,.3)),e.add(Pt(t+.05,.04,.35,i.white,0,1.08,.3)),e.add(Pt(t,.03,.7,i.offWhite,0,.74,-.05));for(let n=0;n<Math.max(1,Math.floor(t/1.3));n++){let s=-t/2+.6+n*1.3,r=Pt(.5,.32,.03,i.screen,s,1.02,-.1);r.rotation.y=Math.PI,e.add(r),e.add(Pt(.52,.34,.02,i.rubber,s,1.02,-.085)),e.add(Ee(.02,.02,.2,i.darkSteel,s,.84,-.06,6))}return Be(e)}function t_(i){let t=new Rt;t.add(Ee(.012,.012,1.9,i.chrome,0,1.03,0,8));for(let n=0;n<5;n++){let s=n/5*Math.PI*2,r=Pt(.26,.02,.025,i.chrome,Math.cos(s)*.13,.08,Math.sin(s)*.13);r.rotation.y=-s,t.add(r),t.add(Kl(.025,i.rubber,Math.cos(s)*.26,.03,Math.sin(s)*.26))}t.add(Pt(.3,.012,.012,i.chrome,0,1.96,0));let e=new W(new ue(.07,12,10),new te({color:15267071,transparent:!0,opacity:.6,roughness:.1}));return e.scale.set(1,1.6,.5),e.position.set(.12,1.8,0),t.add(e),t.add(Ee(.003,.003,.6,i.white,.12,1.4,0,4)),Be(t)}function e_(i){let t=new Rt;for(let e of[-1,1]){let n=new W(new pn(.29,.02,8,32),i.rubber);n.position.set(e*.3,.31,.05),n.rotation.y=Math.PI/2,t.add(n);let s=new W(new pn(.26,.008,6,32),i.chrome);s.position.copy(n.position),s.rotation.y=Math.PI/2,t.add(s);for(let r=0;r<6;r++){let o=Pt(.005,.52,.005,i.chrome,e*.3,.31,.05);o.rotation.x=r/6*Math.PI,t.add(o)}t.add(Pt(.025,.025,.55,i.chrome,e*.22,.48,0)),t.add(Pt(.025,.55,.025,i.chrome,e*.22,.75,-.22)),t.add(Pt(.025,.3,.025,i.chrome,e*.22,.32,.3)),t.add(Ee(.05,.05,.03,i.rubber,e*.22,.05,.32,10).rotateZ(Math.PI/2)),t.add(Pt(.05,.03,.12,i.rubber,e*.22,1.02,-.28))}return t.add(Pt(.44,.04,.42,new te({color:2042422,roughness:.8}),0,.5,0)),t.add(Pt(.44,.4,.03,new te({color:2042422,roughness:.8}),0,.75,-.22)),t.add(Pt(.36,.02,.12,i.darkSteel,0,.12,.36)),Be(t)}function n_(i,t=0){let e=new Rt,n=t?i.bluePlastic:i.red;e.add(Pt(.7,.85,.5,n,0,.55,0));for(let s=0;s<4;s++)e.add(Pt(.66,.012,.02,i.darkSteel,0,.3+s*.2,.255)),e.add(Pt(.18,.025,.02,i.steel,0,.38+s*.2,.265));return e.add(Pt(.74,.04,.54,i.greyPlastic,0,1,0)),e.add(Pt(.03,.15,.03,i.steel,.32,1.1,-.22)),e.add(Pt(.03,.15,.03,i.steel,-.32,1.1,-.22)),e.add(Pt(.67,.03,.03,i.steel,0,1.17,-.22)),e.add(Pt(.22,.12,.16,i.yellow,-.15,1.08,.05)),e.add(Pt(.12,.08,.2,i.white,.18,1.06,.1)),hp(e,i,[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]]),Be(e)}function i_(i){let t=new Rt,e=typeof document<"u"?s_():null,n=e?new te({map:e,roughness:.4}):i.yellow;for(let s of[-1,1]){let r=Pt(.3,.62,.015,n,0,.3,s*.1);r.rotation.x=s*.2,t.add(r)}return t.add(Pt(.06,.05,.06,i.yellow,0,.62,0)),Be(t)}var Po;function s_(){if(typeof document>"u")return null;if(Po)return Po;let i=document.createElement("canvas");i.width=128,i.height=256;let t=i.getContext("2d");return t.fillStyle="#f5c518",t.fillRect(0,0,128,256),t.fillStyle="#111",t.font="700 20px Arial",t.textAlign="center",t.fillText("CAUTION",64,40),t.font="600 15px Arial",t.fillText("Wet floor",64,228),t.beginPath(),t.moveTo(64,70),t.lineTo(108,150),t.lineTo(20,150),t.closePath(),t.lineWidth=6,t.stroke(),t.beginPath(),t.arc(60,100,7,0,7),t.fill(),t.fillRect(52,110,10,22),t.fillRect(40,132,40,6),Po=new Rn(i),Po.colorSpace=ge,Po}function jh(i,t){return t(i,{ward:!0})}function r_(i){let t=new Rt;return t.add(Ee(.45,.45,.03,i.white,0,.74,0,24)),t.add(Ee(.03,.03,.72,i.darkSteel,0,.37,0,8)),t.add(Ee(.25,.25,.02,i.darkSteel,0,.01,0,16)),t.add(Ee(.04,.035,.1,i.white,.1,.8,.05,10)),t.add(Pt(.18,.02,.12,i.offWhite,-.15,.76,-.1)),Be(t)}function o_(i){let t=new Rt;t.add(Pt(.8,.08,.5,i.yellow,0,.12,0)),t.add(Ee(.18,.15,.3,i.blue||i.bluePlastic,-.2,.31,0,16)),t.add(Ee(.18,.15,.3,i.red,.2,.31,0,16)),t.add(Pt(.04,.9,.04,i.yellow,.38,.6,0)),t.add(Pt(.04,.04,.5,i.yellow,.38,1.05,0));let e=Ee(.012,.012,1.4,i.woodLight,-.25,.9,.05,6);return e.rotation.z=.25,t.add(e),hp(t,i,[[-.35,-.2],[.35,-.2],[-.35,.2],[.35,.2]],.035),Be(t)}function tu(i){let t=new Rt;t.add(Pt(1,1.9,.45,i.offWhite,0,.95,0));for(let e of[-.25,.25])t.add(Pt(.46,1,.01,i.doorGlass,e,1.3,.23)),t.add(Pt(.03,.18,.03,i.steel,e+(e<0?.19:-.19),1,.25));for(let e=0;e<3;e++)for(let n=0;n<6;n++)t.add(Pt(.1,.18,.1,n%2?i.white:i.bluePlastic,-.4+n*.16,.95+e*.32,0));return t.add(Pt(.96,.5,.02,i.offWhite,0,.35,.23)),Be(t)}function eu(i){let t=new Rt;t.add(Pt(.8,.75,2.1,i.offWhite,0,.38,0)),t.add(Pt(.85,.06,2.2,i.white,0,.78,0)),t.add(Pt(.25,2.6,.25,i.white,-.9,1.3,0));let e=Pt(1.1,.22,.3,i.white,-.4,2.05,0);return t.add(e),t.add(Pt(.45,.35,.45,i.greyPlastic,0,1.85,0)),t.add(Pt(.3,.05,.3,i.darkSteel,0,1.66,0)),t.add(Pt(.6,.6,.06,i.offWhite,.55,1.4,-1.6)),Be(t)}function nu(i){let t=new Rt,e=new W(new pn(.75,.32,16,40),i.white);e.position.set(0,1.1,0),e.scale.z=1.4,t.add(e),t.add(Pt(1.9,1,.7,i.white,0,.5,0).translateY(0)),t.add(Pt(.5,.65,2.2,i.offWhite,0,.33,1.2)),t.add(Pt(.55,.05,2.2,i.bluePlastic,0,.68,1.2));let n=new W(new qi(.5,32),i.darkSteel);return n.position.set(0,1.1,.46),t.add(n),Be(t)}function a_(i){let t=new Rt,e=i.white;t.add(Pt(.42,.04,.4,e,0,.46,0));for(let[n,s]of[[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]])t.add(Ee(.015,.012,.46,e,n,.23,s,6));for(let n of[-.18,.18])t.add(Ee(.015,.015,.5,e,n,.72,-.18,6));for(let n=0;n<4;n++)t.add(Pt(.36,.015,.015,e,0,.6+n*.12,-.18));return t.add(Kl(.06,i.flowerP,0,.86,-.19)),Be(t)}function iu(i){let t=new Rt;for(let r of[-1,1])t.add(Ee(.05,.05,2.2,i.white,r,1.1,0,10));let e=new W(new pn(1,.05,8,24,Math.PI),i.white);e.position.y=2.2,t.add(e);let n=[],s=Ie(42);for(let r=0;r<120;r++){let o=s()*Math.PI,a=r<50,l,c;a?(l=(r%2?1:-1)*1,c=.4+s()*1.8):(l=Math.cos(o)*1,c=2.2+Math.sin(o)*1),n.push([l+(s()-.5)*.12,c+(s()-.5)*.12,(s()-.5)*.12,s()])}for(let[r,o,a,l]of n)t.add(Kl(.05+l*.04,l<.45?i.flowerW:l<.75?i.flowerP:i.leaf,r,o,a));return Be(t)}function l_(i,t){return new W(new Te(.5,.7),new te({map:Zf(t),roughness:.5}))}function c_(i){if(i._treeMats)return i._treeMats;let t=np();for(let r of[t.map,t.normalMap,t.roughnessMap])r.wrapS=r.wrapT=_n;let e=new te({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,roughness:1,normalScale:new at(1.4,1.4)}),n=[.26,.29,.31].map((r,o)=>new te({map:Xh(o+2,r),alphaTest:.45,side:fe,roughness:.78,color:16777215})),s=[.26,.29,.31].map((r,o)=>new te({map:Xh(o+11,r),alphaTest:.45,side:fe,roughness:.9,color:5662796}));return i._treeMats={barkM:e,leaves:n,inner:s}}var Jl=new Map;function su(i,t){let e=(t%9+9)%9;if(Jl.has(e)&&Jl.get(e).M===i)return Jl.get(e).g.clone();let n=h_(i,e+1);return n.traverse(s=>{s.geometry&&(s.geometry.userData.shared=!0)}),Jl.set(e,{M:i,g:n}),n.clone()}function h_(i,t){let e=Ie(t),n=c_(i),s=e()*3|0,r=2.6+e()*2.2,o=(e()-.5)*.25,a=[],l=[],c=[],u=(v,w,b,A,I,M,E,L)=>{let F=new P(v,w,b),z=new P(A,I,M),Y=z.clone().sub(F),k=Y.length(),$=new tn(L,E,k,9,3,!0);$.translate(0,k/2,0);let ot=$.attributes.uv;for(let Z=0;Z<ot.count;Z++)ot.setXY(Z,ot.getX(Z)*2,ot.getY(Z)*k*.8);$.applyQuaternion(new Qe().setFromUnitVectors(new P(0,1,0),Y.normalize())),$.translate(v,w,b),a.push($)},h=[[0,-.05,0,.26],[o*.3,.5,0,.17],[o*.7,r*.55,o*.2,.14],[o,r,o*.3,.09]];for(let v=0;v<h.length-1;v++)u(h[v][0],h[v][1],h[v][2],h[v+1][0],h[v+1][1],h[v+1][2],h[v][3],h[v+1][3]);let d=[[o,r+.4,o*.3]],f=5+(e()*3|0);for(let v=0;v<f;v++){let w=v/f*Math.PI*2+e()*.6,b=r*(.5+e()*.45),A=1+e()*1,I=.5+e()*.5,M=Math.cos(w)*A,E=Math.sin(w)*A,L=b+A*I;u(o*.7,b,0,M,L,E,.075,.03);let F=w+(e()-.5)*1.2;u(M*.6,b+(L-b)*.6,E*.6,M*.6+Math.cos(F)*.7,L+.35,E*.6+Math.sin(F)*.7,.035,.015),d.push([M,L+.15,E],[M*.6+Math.cos(F)*.7,L+.45,E*.6+Math.sin(F)*.7])}let p=new Qe,x=new je;for(let[v,w,b]of d){let A=.75+e()*.45;for(let M=0;M<14;M++){let E=e()*2-1,L=e()*Math.PI*2,F=A*.5*Math.cbrt(e()),z=Math.sqrt(1-E*E),Y=.8+e()*.5,k=new Te(Y,Y);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),k.applyQuaternion(p.setFromEuler(x)),k.translate(v+Math.cos(L)*z*F,w+E*F*.8,b+Math.sin(L)*z*F),c.push(k)}let I=22;for(let M=0;M<I;M++){let E=e()*2-1,L=e()*Math.PI*2,F=A*(.55+.45*Math.cbrt(e())),z=Math.sqrt(1-E*E),Y=v+Math.cos(L)*z*F,k=w+E*F*.8,$=b+Math.sin(L)*z*F,ot=.75+e()*.55,Z=new Te(ot,ot);x.set((e()-.5)*2.4,e()*Math.PI*2,(e()-.5)*2.4),Z.applyQuaternion(p.setFromEuler(x)),Z.translate(Y,k,$),l.push(Z)}}let g=new Rt,m=new W(ti(a.map(v=>v.index?v.toNonIndexed():v)),n.barkM);m.castShadow=!0,m.receiveShadow=!0,g.add(m);let y=new W(ti(c.map(v=>v.index?v.toNonIndexed():v)),n.inner[s]);y.castShadow=!0,y.receiveShadow=!0,g.add(y);let _=new W(ti(l.map(v=>v.index?v.toNonIndexed():v)),n.leaves[s]);return _.castShadow=!0,_.receiveShadow=!0,g.add(_),g}var jt=(i,t)=>Math.exp(-(i*i+t*t));function de(i,{seg:t=24,pow:e=2,fold:n=null,caps:s=!0,tile:r=.2,arc:o=null}={}){let a=i.length,l=[],c=[],u=[],h=0;for(let y of i)h=Math.max(h,y[1],y[2]);let d=Math.max(1,Math.round(Math.PI*2*h/r)),f=o?o[0]:0,p=o?o[1]:Math.PI*2,x=t+1,g=0;for(let y=0;y<a;y++){let[_,v,w,b=0,A=0]=i[y];y>0&&(g+=Math.hypot(_-i[y-1][0],v-i[y-1][1]));let I=y/(a-1);for(let M=0;M<x;M++){let E=f+(p-f)*M/t,L=Math.cos(E),F=Math.sin(E),z=2/e,Y=Math.sign(L)*Math.pow(Math.abs(L),z),k=Math.sign(F)*Math.pow(Math.abs(F),z),$=n?1+n(E,I,y):1;l.push(A+k*v*$,_,b+Y*w*$),c.push(M/t*d,g/r)}}for(let y=0;y<a-1;y++)for(let _=0;_<t;_++){let v=y*x+_,w=v+1,b=v+x,A=b+1;u.push(v,b,w,w,b,A)}let m=new ve;if(m.setAttribute("position",new Nt(l,3)),m.setAttribute("uv",new Nt(c,2)),m.setIndex(u),i[0][0]<i[a-1][0]){let y=m.index.array;for(let _=0;_<y.length;_+=3){let v=y[_+1];y[_+1]=y[_+2],y[_+2]=v}}return m.computeVertexNormals(),m}var hu=(i,t,e=0,n=0,s=0)=>{let r=new W(i,t);return r.position.set(e,n,s),r};function u_(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map;for(let r=0;r<t.count;r++){let o=`${Math.round(t.getX(r)*1e5)},${Math.round(t.getY(r)*1e5)},${Math.round(t.getZ(r)*1e5)}`,a=n.get(o);a||n.set(o,a=[]),a.push(r)}let s=new P;for(let r of n.values())if(!(r.length<2)){s.set(0,0,0);for(let o of r)s.x+=e.getX(o),s.y+=e.getY(o),s.z+=e.getZ(o);s.normalize();for(let o of r)e.setXYZ(o,s.x,s.y,s.z)}e.needsUpdate=!0}function d_(i,t,e=[64,76]){let n=i.quirk==="nose"?1.7:1,s=i.sex==="f",r=i.age>.75,o=new ue(1,e[0],e[1]);o.rotateX(Math.PI/2);let a=o.attributes.position,l=new Float32Array(a.count*3),c=o.attributes.uv;for(let u=0;u<a.count;u++){let h=a.getX(u),d=a.getY(u),f=a.getZ(u);if(d<0){let U=1-(s?.2:.13)*Math.pow(-d,2.2);h*=U,f>0&&(f+=.08*-d*f)}f<0&&(f*=1.1,d<-.35&&(f*=1-.35*(-d-.35))),f>0&&(h*=1-.07*f,d>-.7&&(f*=1+.16*h*h*(1-Math.max(0,-d-.35)*2.5)));let p=0,x=0,g=0,m=Math.max(0,f);for(let U of[-1,1]){p-=.08*jt((h-U*.41)/.2,(d-.11)/.12)*m;{let O=h-U*.425;p-=.11*jt(O/(O*U<0?.082:.072),(d-.1)/.046)*m}x+=.06*jt((h-U*.41)/.2,(d-.17)/.1)*m;let G=jt((h-U*.27)/.05,(d-.09)/.04)*m;g+=G,p+=.018*jt((h-U*.43)/.17,(d-.24)/.035)*m,x+=.35*jt((h-U*.43)/.15,(d-.205)/.022)*m,p+=.08*jt((h-U*.56)/.18,(d+.07)/.085)*m,p+=.035*jt((h-U*.78)/.12,(d+.02)/.07),p-=(r?.05:.032)*jt((h-U*.52)/.15,(d+.33)/.12)*m,x+=.25*jt((h-U*.52)/.15,(d+.28)/.08)*m,p-=.055*jt((h-U*.82)/.14,(d-.3)/.18),p+=.065*n*jt((h-U*.105*n)/(.055*n),(d+.215)/.05)*m,p-=.02*jt((h-U*.17*n)/(.022*n),(d+.2)/.06)*m,x+=.5*jt((h-U*.165*n)/(.025*n),(d+.2)/.06)*m;{let O=jt((h-U*.06*n)/(.03*n),(d+.262)/.018)*m;p-=.05*O,x+=1.4*O}let N=jt((h-U*.27)/.05,(d+.36)/.12)*m;p-=.022*N*(r?2:1),x+=N*.5,p+=.012*jt((h-U*.045)/.022,(d+.34)/.055)*m,p-=.018*jt((h-U*.36)/.035,(d+.475)/.035)*m,x+=.6*jt((h-U*.36)/.04,(d+.475)/.04)*m}if(p+=.065*jt(h/.6,(d-.29)/.06)*m*(s?.6:1),p+=.02*jt(h/.06,(d-.24)/.05)*m,d>-.3&&d<.24){let U=(.22-d)/.44,G=(.03+.135*Math.pow(Math.min(1,Math.max(0,U)),1.35))*n*(d<-.2?Math.max(0,1-(-.2-d)/.09):1);p+=G*jt(h/((.055+.06*U)*n),0)*m}p+=.045*n*jt(h/(.08*n),(d+.19)/.055)*m,p+=.02*n*jt(h/(.03*n),(d+.255)/.025)*m,x+=.7*jt(h/(.16*n),(d+.275)/.035)*m;for(let U of[-1,1])x+=.4*jt((h-U*.15)/.06,(d-.06)/.12)*m,x+=.35*jt((h-U*.3)/.08,(d-.17)/.05)*m;let y=.34,_=Math.min(1,Math.abs(h)/y),v=Math.max(0,1-_*_),w=-.476+.012*_*_,b=-.402+.02*(jt((h-.09)/.07,0)+jt((h+.09)/.07,0))-.012*jt(h/.03,0)-.05*_*_,A=-.575+.08*_*_,I=U=>{let G=Math.max(0,1-U*U);return G*Math.sqrt(G)},M=(d-(w+b)/2)/((b-w)/2+.012),E=(d-(w+A)/2)/((w-A)/2+.012),L=I(M)*Math.sqrt(v)*m,F=I(E)*Math.sqrt(v)*m;p+=.042*L+.05*F*(s?1.12:1),p+=.008*jt((d-b)/.012,0)*Math.sqrt(v)*m,p-=.03*jt((d-w)/.013,0)*Math.sqrt(v)*m,x+=.9*jt((d-w)/.012,0)*v*m,p-=.022*jt(h/.03,(d+.36)/.05)*m,p+=.07*jt(h/(s?.22:.3),(d+.77)/.12)*m;for(let U of[-1,1])p+=(s?.04:.07)*jt((h-U*.64)/.18,(d+.56)/.15),p-=.02*jt((h-U*.6)/.1,(d+.75)/.1)*m;p-=.03*jt(h/.2,(d+.645)/.04)*m,x+=.4*jt(h/.2,(d+.64)/.04)*m;let z=1+p;h*=z,d*=z,f*=z,a.setXYZ(u,h*.074*t,d*.112*t,f*.1*t);let Y=1,k=1,$=1,ot=Math.max(0,1-Math.abs(M)),Z=Math.max(0,1-Math.abs(E)),ft=Math.min(1,(Math.pow(ot,.35)+Math.pow(Z,.35))*Math.pow(v,.6))*m;Y-=ft*.12,k-=ft*.68,$-=ft*.56;let vt=(jt((h-.52)/.26,(d+.12)/.2)+jt((h+.52)/.26,(d+.12)/.2))*m;Y+=vt*.02,k-=vt*.13,$-=vt*.12;let St=jt(h/.16,(d+.17)/.12)*m;k-=St*.1,$-=St*.09;let Bt=(jt((h-.4)/.14,(d+.02)/.05)+jt((h+.4)/.14,(d+.02)/.05))*m*(r?.16:.07);Y-=Bt*.8,k-=Bt*1.1,$-=Bt*.7;let Xt=Math.max(0,Math.abs(h)-.75)*2;k-=Xt*.08,$-=Xt*.08;{let U=(jt((h-.35)/.2,(d-.285)/.04)+jt((h+.35)/.2,(d-.285)/.04))*m;Y-=U*.1,k-=U*.14,$-=U*.13}if(k-=Math.min(1,g)*.06,$-=Math.min(1,g)*.04,x=Math.min(1,x),Y*=1-x*.16,k*=1-x*.24,$*=1-x*.24,i.hair&&i.hair!=="bald"){let U=Ql(i.hair,h/z,d/z,f/z),G=d/z-U,N=Math.pow(Math.max(0,Math.min(1,(G+.14)/.14)),1.6);Y*=1-N*.16,k*=1-N*.24,$*=1-N*.28}if(i.beard||i.stubble){let U=d<-.25&&f>-.2?Math.min(1,(-.25-d)*4)*(1-ft):0;Y-=U*.22,k-=U*.24,$-=U*.22}l[u*3]=Y,l[u*3+1]=k,l[u*3+2]=$,c.setXY(u,Math.atan2(h,f)/(Math.PI*2)+.5,.5+.5*d/z)}return o.setAttribute("color",new Ke(l,3)),o.computeVertexNormals(),u_(o),o}var ou=new Map,au=new Map,lu=null;function up(i,t,e=0){let n=t.uuid+e;if(!au.has(n)){lu=lu||[qh(5),qh(19)];let s=t.color.clone().multiplyScalar(e?.8:1);au.set(n,new te({color:s,map:lu[e],alphaTest:.3,alphaToCoverage:!0,side:fe,roughness:.65,polygonOffset:!0,polygonOffsetFactor:-2-e}))}return au.get(n)}function f_(i){if(!ou.has(i)){let t=i.clone();t.vertexColors=!0,t.color.multiply(new It(1,.88,.85)),i.onBeforeCompile&&(t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey),ou.set(i,t)}return ou.get(i)}var cu={};function dp(i=!1){if(cu[i])return cu[i];let t=i?14:34,e=i?3:10,n=[],s=[],r=[],o=[],a=p=>Math.exp(-p*p),l=(p,x,g)=>{let m=Math.min(1,Math.max(0,(g-p)/(x-p)));return m*m*(3-2*m)},c=p=>{let x=Math.sin(p),g=Math.cos(p),m=1-.38*Math.pow(Math.max(0,-x),2),y=g<0?1.06:1;return[.34*g*m*y,.5*x*(x>0?1:.96)]},u=(p,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),m=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),y=Math.max(l(1,1.5,g),l(-1.3,-1.7,g))*(1-l(-2.9,-2.4,g)*0),_=l(-.8,-1.25,g)*l(-2.4,-1.9,g),v=.075*a((p-.88)/.1)*m;return v+=.05*a((p-.56)/.1)*y,v-=.075*a(p/.42)*(1-_*l(.25,.55,p)),v+=.06*a((p-.78)/.12)*a((g+.15)/.3),v+=.045*l(.35,.65,p)*_,v+.02},h=(p,x)=>{let g=Math.atan2(Math.sin(x),Math.cos(x)),m=Math.max(l(.15,.5,g),l(-1.75,-2.2,g)),y=.45*a(p/.38)+.3*a((p-.72)/.06)*m+.15*a((p-.4)/.08)*l(.9,1.4,g);return[1-y*.42,1-y*.62,1-y*.58]},d=[];for(let p=0;p<=e;p++)d.push({r:Math.max(.015,p/e),side:1});d.push({r:1.035,side:0});for(let p=e;p>=0;p--)d.push({r:Math.max(.015,p/e),side:-1});for(let p of d)for(let x=0;x<t;x++){let g=x/t*Math.PI*2,[m,y]=c(g),_=u(Math.min(1,p.r),g),v=p.side>0?_:p.side<0?-.02-.012*(1-p.r*p.r):(u(1,g)-.02)*.5-.004;n.push(v,y*p.r-.02,m*p.r),o.push(.5+m*p.r*1.2+(p.side<0?.37:0),.5+y*p.r*1.2);let w=p.side>0?h(p.r,g):[.94,.86,.84],b=.1*a((p.r-.98)/.1);s.push(w[0],w[1]*(1-b),w[2]*(1-b))}for(let p=0;p<d.length-1;p++)for(let x=0;x<t;x++){let g=(x+1)%t,m=p*t;r.push(m+x,m+g,m+t+x,m+g,m+t+g,m+t+x)}let f=new ve;return f.setAttribute("position",new Nt(n,3)),f.setAttribute("color",new Nt(s,3)),f.setAttribute("uv",new Nt(o,2)),f.setIndex(r),f.computeVertexNormals(),f.userData.shared=!0,cu[i]=f,f}var fp=new Map;function p_(i){let t=fp.get(i);return t||(t=new ln({color:i.color.clone().multiply(new It(1,.84,.84)),roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),t.emissive=t.color.clone().multiplyScalar(.22),fp.set(i,t)),t}var pp=new Map;function m_(i){let t=pp.get(i);return t||(t=i.clone(),t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t.color=i.color.clone().multiply(new It(.9,.82,.8)),pp.set(i,t)),t}function mp(i,t,e,n,s,r){let o=new Rt,a=t.sex==="f",l=i.irisMat(t.eye);for(let c of[-1,1]){let u=c*.0301*e,h=n+.011*e,d=.0752*e,f=.0118*e,p=new Rt;p.position.set(u,h,d),p.scale.set(1.32,1,1),o.add(p);let x=new W(new ue(f,28,18),l);x.rotation.y=-Math.PI/2+c*.07,p.add(x);let g=new W(new ue(f*.5,14,10),p_(s));g.scale.set(1.1,.9,1),g.position.set(-c*f*.9,-f*.05,f*.78),p.add(g);let m=Math.PI*.37,y=.2,_=m_(s),v=new W(new ue(f*1.09,28,12,0,Math.PI*2,0,m),_);v.rotation.x=y,p.add(v);let w=new W(new ue(f*1.06,28,8,0,Math.PI*2,Math.PI*.7,Math.PI*.3),_);w.rotation.x=-.1,p.add(w);let b=[],A=[],I=f*1.1,M=14;for(let G=0;G<=M;G++){let N=Math.PI*(.18+.64*G/M),O=Math.sin(Math.PI*G/M),D=c>0?G/M:1-G/M,X=new P(-Math.cos(N)*Math.sin(m),Math.cos(m),Math.sin(N)*Math.sin(m)).applyAxisAngle(new P(1,0,0),y),J=X.clone().multiplyScalar(1+.05*(.5+.5*O)*(.7+.5*D)).add(new P(0,.07*O+.03,.06));for(let K of[X.multiplyScalar(I/f),J.multiplyScalar(I/f)])b.push(K.x*f,K.y*f,K.z*f);if(G<M){let K=G*2;A.push(K,K+1,K+2,K+1,K+3,K+2)}}let E=new ve;E.setAttribute("position",new Nt(b,3)),E.setIndex(A),E.computeVertexNormals(),p.add(new W(E,i.lash));let L=[];for(let G=0;G<=12;G++){let N=Math.PI*(.16+.68*G/12),O=new P(-Math.cos(N)*Math.sin(m),Math.cos(m),Math.sin(N)*Math.sin(m)).applyAxisAngle(new P(1,0,0),y).multiplyScalar(f*1.095);L.push(O.clone())}p.add(new W(new ci(new On(L),16,5e-4*e,4),i.lash));let F=t.quirk==="brows"?2.3:1,z=[];for(let G=0;G<=8;G++){let N=G/8;z.push(new P(c*(.011+N*.03)*e,n+(.031+Math.sin(N*2.6)*.005-N*.003)*e,(.1035-N*N*.03)*e))}let Y=new On(z),k=.0054*e*F*(a?.8:1.05),$=[],ot=[],Z=[],ft=16;for(let G=0;G<=ft;G++){let N=G/ft,O=Y.getPoint(N),D=k*(1.05-.6*N*N)*(N<.08?.7+N*3.7:1);for(let X of[-1,1])$.push(O.x,O.y+X*D,O.z+6e-4*e-(X>0?4e-4:0)*e),ot.push((c>0,N),X>0?0:1);if(G<ft){let X=G*2;Z.push(X,X+1,X+2,X+1,X+3,X+2)}}let vt=new ve;vt.setAttribute("position",new Nt($,3)),vt.setAttribute("uv",new Nt(ot,2)),vt.setIndex(Z),vt.computeVertexNormals(),o.add(new W(vt,up(i,r,0)));{let G=vt.clone(),N=G.attributes.position;for(let O=0;O<N.count;O+=2){let D=(N.getY(O)+N.getY(O+1))/2;for(let X of[O,O+1])N.setY(X,D+(N.getY(X)-D)*.78+3e-4*e),N.setZ(X,N.getZ(X)+.001*e)}N.needsUpdate=!0,o.add(new W(G,up(i,r,1)))}let St=t.quirk==="ears"?1.9:1,Bt=f_(s),Xt=new W(dp(),Bt),U=.066*e*St;Xt.position.set(c*.0775*e,n-.006*e,-.012*e),Xt.rotation.set(0,-c*.2,-c*.04),Xt.scale.set(c*U,U,U),Xt.userData.keep=!0,Xt.userData.lod=[Xt.geometry,dp(!0)],o.add(Xt)}return o}function Ql(i,t,e,n){let s=i==="long"||i==="bob",r=h=>h*h*(3-2*h),o=(s||i==="fringe"?.5:.62)-.22*t*t+(i==="crop"?.06:0),a=s?[[0,o],[.8,o],[1.05,.15],[1.3,-.6],[2.2,-.75],[3.2,-.95]]:[[0,o],[.8,Math.min(o,.45)],[1.05,.3],[1.3,-.02],[1.45,.3],[1.85,.3],[2.1,-.1],[2.45,-.62],[3.2,-.62]],l=Math.atan2(Math.abs(t),n),c=a[a.length-1][1];for(let h=0;h<a.length-1;h++)if(l<=a[h+1][0]){let d=(l-a[h][0])/(a[h+1][0]-a[h][0]);c=a[h][1]+(a[h+1][1]-a[h][1])*r(Math.max(0,d));break}let u=Math.atan2(t,n);return c+=.022*Math.sin(u*17+1.3)+.012*Math.sin(u*41+.4),n>.3&&(c-=.04*Math.exp(-t*t/.004)),i==="bald"&&(c=n>-.2?1.5:Math.max(-.62,-.1)),c}var g_=i=>i==="curly"?1.14:i==="short"||i==="crop"?1.05:1.08;function x_(i,t,e,n,s,r){let o=i==="long"||i==="bob",a=t*s,l=e*s,c=n*s;if(o&&e<.1&&n<.35&&r>=0){let u=Math.min(1,(.1-e)*1.5);a=t*(s+.06*u),c=n*s-.06*u}return e<0&&!o&&(a*=1-.13*Math.pow(-e,2.2)),[a*.074,l*.112,c*(c<0?1.1:1)*.1]}function v_(i){let t=[],e=[],n=[];if(i==="bald")return null;let s=g_(i)+(i==="curly"?.035:0),r=12,o=i==="crop"?30:38,a=7,l=()=>(a=a*16807%2147483647)/2147483647;for(let u of[0,1,2])for(let h=0;h<(u===2?Math.round(o*1.7):o);h++){let d=u===2?Math.round(o*1.7):o,f=(h+u*.5+(l()-.5)*.4)/d*Math.PI*2,p=Math.sin(f),x=Math.cos(f),g=A=>[Math.sin(A)*p,Math.cos(A),Math.sin(A)*x],m=Math.PI*.95;for(let A=.05;A<Math.PI*.95;A+=.01){let[I,M,E]=g(A);if(M-Ql(i,I,M,E)<0){m=A;break}}if(m<.2)continue;let y=u===2?Math.max(.05,m-.3):.04+l()*.25+u*.1,_=m+(u===2?.02+l()*.07:.05+l()*.04),v=u===2?.045+l()*.02:.075+l()*.03,w=l(),b=t.length/3;for(let A=0;A<=r;A++){let I=A/r,M=y+(_-y)*I,[E,L,F]=g(M),z=L-Ql(i,E,L,F),k=(z<0?1.012:.985+(s-.985)*Math.min(1,z/.16))+(u===2?.004:(.012+u*.014)*(1-I*I))+.006,$=v/Math.max(.35,Math.sin(M));for(let ot of[-1,1]){let Z=f+ot*$,ft=Math.sin(Z),vt=Math.cos(Z),St=Math.sin(M)*ft,Bt=Math.cos(M),Xt=Math.sin(M)*vt;t.push(...x_(i,St,Bt,Xt,k,z)),e.push(w+(ot+1)*.25,I)}if(A<r){let ot=b+A*2;n.push(ot,ot+2,ot+1,ot+1,ot+2,ot+3)}}}let c=new ve;return c.setAttribute("position",new Nt(t,3)),c.setAttribute("uv",new Nt(e,2)),c.setIndex(n),c.computeVertexNormals(),c}function __(i,t,e,n=[96,68]){let s=new ue(1,n[0],n[1]),r=s.attributes.position,o=e==="curly"?1.14:e==="short"||e==="crop"?1.05:1.08,a=e==="long"||e==="bob",l=(c,u,h)=>Ql(e,c,u,h)+.1;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),d=r.getZ(c),f=h-l(u,h,d),p;f<0?p=.93:p=.985+(o-.985)*Math.min(1,f/.16),e==="curly"&&f>0&&(p+=.04*Math.sin(u*23)*Math.sin(h*19)*Math.sin(d*21));let x=u*p,g=h*p,m=d*p;if(a&&h<.1&&d<.35&&f>=0){let y=Math.min(1,(.1-h)*1.5);x=u*(p+.06*y),m=d*p-.06*y}if(h<0){let y=1-.13*Math.pow(-h,2.2);a||(x*=y)}r.setXYZ(c,x*.074*t,g*.112*t,m*(m<0?1.1:1)*.1*t)}return s.computeVertexNormals(),s}function gp(i,t,e,n=.35){let s=new Rt,r=de([[0,.026,.012],[-.03,.036,.014],[-.07,.04,.012],[-.088,.037,.01]].map(u=>[u[0]*t,u[1]*t,u[2]*t]),{seg:16,pow:3.2});s.add(hu(r,i));let o=[.072,.08,.076,.062];for(let u=0;u<4;u++){let h=(-.026+u*.0175)*t,d=o[u]*t,f=(.0085-u*6e-4)*t,p=new Rt;p.position.set(h,-.086*t,0),p.rotation.x=n*.6,p.rotation.z=(u-1.5)*-.04,s.add(p);let x=new W(new Cn(f,d*.5,4,8),i);x.position.y=-d*.28,p.add(x);let g=new Rt;g.position.y=-d*.52,g.rotation.x=n,p.add(g);let m=new W(new Cn(f*.92,d*.4,4,8),i);m.position.y=-d*.22,g.add(m)}let a=new Rt;a.position.set(-.034*t,-.025*t,.01*t),a.rotation.set(.5,0,-.55),s.add(a);let l=new W(new Cn(.011*t,.035*t,4,8),i);l.position.y=-.025*t,a.add(l);let c=new W(new Cn(.0095*t,.025*t,4,8),i);return c.position.set(0,-.058*t,.004*t),c.rotation.x=.3,a.add(c),s.scale.x=e,s}function xp(i,t,e,n="shoe"){let s=new Rt,r=de([[.035,.032,.04,-.01],[0,.04,.06,.02],[-.04,.045,.12,.045],[-.06,.045,.125,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.4});s.add(hu(r,i));let o=de([[-.055,.047,.128,.045],[-.075,.046,.126,.045]].map(a=>[a[0]*e,a[1]*e,a[2]*e,a[3]*e]),{seg:20,pow:2.6});return s.add(hu(o,t)),s}function Vn(i,t=.06,e=9){let n=Ie(i),s=[n()*6,n()*6,n()*6,n()*6],r=(n()-.5)*2.2;return(o,a)=>{let l=Math.pow(a,1.2),c=o+r*a,u=Math.sin(c*e+s[0]);return t*l*(Math.sign(u)*Math.pow(Math.abs(u),.7)*.55+Math.sin(c*(e*.53)+s[1])*.35+Math.sin(o*17+s[2]+a*3)*.12+Math.sin(o*3+s[3])*.18)+t*.12*Math.sin(o*23+a*11+s[3])*(1-l)}}function Io(i,t,e,{seg:n=28,rings:s=16,fold:r=null,tile:o=.2}={}){let a=[];for(let l=0;l<=s;l++){let c=l/s*Math.PI;a.push([Math.cos(c)*t,Math.max(1e-4,Math.sin(c)*i),Math.max(1e-4,Math.sin(c)*e)])}return de(a,{seg:n,fold:r,tile:o})}var ni=new Map;function uu(i,t=!1,e="bald"){t&&(e="bald");let n=[i.sex,i.quirk==="nose",i.age>.75,!!(i.beard||i.stubble),t,e].join("|");return ni.has(n)||ni.set(n,d_({sex:i.sex,quirk:i.quirk==="nose"?"nose":"none",age:i.age,beard:i.beard,stubble:i.stubble,hair:e},1,t?[30,34]:void 0)),ni.get(n).userData.shared=!0,ni.get(n)}function vp(i){let t="c"+i;if(!ni.has(t)){let e=v_(i);e&&(e.userData.shared=!0),ni.set(t,e)}return ni.get(t)}function Lo(i,t=!1){let e="h"+i+t;return ni.has(e)||ni.set(e,__({},1,i,t?[40,30]:void 0)),ni.get(e).userData.shared=!0,ni.get(e)}var y_=(i,t,e)=>new P(i,t,e),du=new Map,fu=new Map,pu=new Map;function M_(i,t){let e=t.map(n=>n.toFixed(2)).join();return du.has(e)||du.set(e,i.skin(t)),du.get(e)}function He(i,t){let e=t.join();return fu.has(e)||fu.set(e,i.fabric(t)),fu.get(e)}var mu=new Map,gu=null;function b_(i,t){if(!mu.has(t)){gu=gu||ip();let e=new It(t);mu.set(t,new ln({color:e,map:gu,alphaTest:.42,alphaToCoverage:!0,side:fe,roughness:.62,sheen:.7,sheenRoughness:.32,sheenColor:e.clone().lerp(new It(16777215),.4)}))}return mu.get(t)}function E_(i,t){return pu.has(t)||pu.set(t,i.hair(t)),pu.get(t)}function Us(i,t,e,n,s=0,r=0,o=0,a=20,l=14){let c=new W(new ue(1,a,l),n);return c.scale.set(i,t,e),c.position.set(s,r,o),c}var S_=[[.98,.84,.74],[.93,.76,.64],[.82,.62,.48],[.62,.43,.31],[.44,.29,.2],[.97,.8,.68]],w_=[2759956,4862242,7162412,11569232,1381653,9276813,14276044,8010268],T_=[4863268,3103354,4156218,5981746];function es(i,t){let e=Ie(i*131+7),n=o=>o[e()*o.length|0],s=e()<.5?"f":"m",r={seed:i,sex:s,height:s==="f"?1.58+e()*.16:1.68+e()*.2,build:e(),skin:n(S_),hairCol:n(w_),eye:n(T_),hair:n(s==="f"?["bun","long","bob","ponytail"]:["short","short","bald","crop","curly"]),role:t,outfit:t,beard:s==="m"&&e()<.25,glasses:e()<.1,quirk:n(["none","none","none","glasses","ears","brows","moustache","cap","nose"]),age:e()};return r.age>.8&&(r.hairCol=n([9276813,14276044,12433581])),t==="scrubs"&&(r.scrub=n([[46,128,140],[60,96,160],[110,80,150],[40,120,90]]),e()<.4&&(r.hat=!0)),t==="visitor"&&(r.top=n([[200,60,50],[240,200,80],[60,90,140],[230,230,225],[90,140,90],[180,120,160]]),r.bottom=n([[40,50,70],[70,60,50],[30,30,32],[120,110,90]])),t==="guest"&&(s==="f"&&(r.dress=n([[180,60,90],[60,90,170],[220,180,90],[70,140,120],[150,100,180]])),r.suit=n([[40,44,56],[70,70,75],[30,30,32],[90,70,50]])),r}var vi=class{constructor(t,e){this.look=e;let n=e,s=n.height/1.75;this.s=s;let r=M_(t,n.skin);this.skinM=r;let o=new Rt;this.root=o;let a=.93*s,l=.45*s,c=.42*s,u=.93+Math.pow(n.build,1.6)*.34;{let D=X=>(Math.sin((n.seed+1)*12.9898+X*78.233)*43758.5453%1+1)%1;this.stance={w:D(1)<.5?-1:1,wAmp:.6+D(2)*.4,slouch:D(3)*.07,arm:.06+D(4)*.08,elb:.12+D(5)*.22,tilt:(D(6)-.5)*.12,cross:D(7)<.12,pocket:D(8),look:D(9)*6.28,shift:.09+D(10)*.08}}let h,d,f=!1,p=t.rubber,x=!1,g=null,m=!1,y=[30,30,32];switch(n.outfit){case"scrubs":h=d=He(t,n.scrub),p=t.white;break;case"doctor":h=He(t,[170,200,230]),d=He(t,[50,55,65]),x=!0,f=!0;break;case"porter":h=He(t,[32,52,92]),d=He(t,[32,36,44]);break;case"gown":h=t.gown,d=t.gown,m=!0,g=t.gown;break;case"groom":h=He(t,[28,30,38]),d=He(t,[28,30,38]),f=!0;break;case"bride":h=He(t,[250,250,246]),d=He(t,[250,250,246]),g=He(t,[250,250,246]),m=!0;break;case"guest":n.dress?(h=He(t,n.dress),g=h,d=h,m=!0):(h=He(t,n.suit),d=h,f=!0);break;default:h=He(t,n.top||[90,120,160]),d=He(t,n.bottom||[40,50,70]),f=n.seed%3===0}this.topM=h;let _={};this.J=_;let v=(D,X,J,K,pt)=>{let R=new ir;return R.name=D,R.position.set(J,K,pt),X.add(R),_[D]=R,R};v("hips",o,0,a,0),v("spine",_.hips,0,.1*s,0),v("chest",_.spine,0,.2*s,0),v("neck",_.chest,0,.2*s,0),v("head",_.neck,0,.08*s,0);for(let[D,X]of[["L",1],["R",-1]])v("sh"+D,_.chest,X*.185*s*Math.sqrt(u)*(.96+this.stance.slouch*.9),.15*s,0),v("el"+D,_["sh"+D],0,-.29*s,0),v("wr"+D,_["el"+D],0,-.26*s,0),v("hip"+D,_.hips,X*.095*s*u,-.03*s,0),v("kn"+D,_["hip"+D],0,-l,0),v("an"+D,_["kn"+D],0,-c,0);let w={},b=D=>(w[D]||(w[D]=new Rt),w[D]),A=D=>D.map(X=>X.map((J,K)=>J*s)),I=n.sex==="f",M=u,E=I?[[.475,.064,.058],[.46,.08,.066,-.004],[.44,.112,.072,-.007],[.42,.142,.077,-.007],[.395,.168,.086],[.34,.163,.114,.012],[.27,.148,.112,.015],[.18,.138,.1,.01],[.08,.124*M,.09*M,.006],[0,.128*M,.092*M],[-.08,.145,.1],[-.14,.155,.104]]:[[.475,.076,.07],[.46,.098,.078,-.005],[.44,.132,.08,-.008],[.42,.166,.083,-.008],[.395,.196,.09,-.004],[.34,.19,.108],[.27,.172*Math.sqrt(M),.118*M,.01+(M-1)*.1],[.18,.16*M,.114*M,.012+(M-1)*.2],[.08,.148*M,.105*M,.008+(M-1)*.25],[0,.143*M,.1*M,.005+(M-1)*.2],[-.08,.15*M,.104*M,(M-1)*.1],[-.14,.152*Math.sqrt(M),.105*Math.sqrt(M)]],L=x?He(t,[168,200,230]):n.outfit==="groom"||n.outfit==="guest"&&!n.dress?He(t,[246,246,242]):h;b("spine").add(new W(de(A(E),{seg:32,pow:2.08,fold:Vn(n.seed+1,.026,9)}),L));let F=[[.08,.148*M,.103*M],[0,(I?.172:.16)*M,.108*M],[-.06,(I?.178:.165)*M,.108*M],[-.11,(I?.16:.15)*M,.1*M],[-.16,.1,.074]];if(b("hips").add(new W(de(A(F),{seg:24,pow:2.2}),m&&g?g:d)),x){let D=I?1.07:1;b("hips").add(new W(de(A([[.055,.158*D*M,.109*M],[.045,.164*D*M,.113*M],[0,.171*D*M,.117*M],[-.035,.17*D*M,.116*M],[-.05,.162*D*M,.11*M]]),{seg:28,pow:2.1}),t.leather))}{let D=I?.87:1;b("neck").add(new W(de(A([[-.1,.1*D,.074*D,-.012],[-.03,.082*D,.068*D,-.01],[.03,.07*D,.063*D,-.006],[.08,.064*D,.059*D,-.002],[.13,.062*D,.057*D,.004]]),{seg:24,pow:2.1}),r))}this.buildHead(t,b("head"),n,r,s);let z=!f;for(let D of["L","R"]){let X=D==="L"?1:-1,J=I?1:1.14,K=[[.03,.05*M,.052*M],[-.02,.056*M,.054*M],[-.08,.048*M,.05*M,.004],[-.18,.043*M,.043*M],[-.27,.038,.037],[-.3,.036,.035]].map(ct=>[ct[0],ct[1]*J,ct[2]*J,ct[3]||0]),pt=[[.02,.036,.035],[-.05,.041,.038,.003],[-.13,.035,.03],[-.22,.027,.02],[-.26,.026,.019]].map(ct=>[ct[0],ct[1]*J,ct[2]*J,ct[3]||0]);b("sh"+D).add(new W(de(A(K),{seg:16}),f?h:r)),b("sh"+D).add(Us(.046*s*M,.056*s,.05*s*M,f||n.outfit!=="gown"&&!n.dress||n.outfit==="gown"?h:r,-X*.024*s,-.024*s,0,22,16)),z&&!(n.dress&&n.outfit!=="gown")&&b("sh"+D).add(new W(de(A([[.062,.032*M*J,.036*M*J],[.05,.05*M*J,.054*M*J],[.025,.06*M*J,.062*M*J],[-.06,.059*M*J,.058*M*J],[-.14,.054*M*J,.052*M*J]]),{seg:16,fold:Vn(n.seed+D.length,.05,6)}),h)),b("el"+D).add(Us(.037*s,.037*s,.036*s,f?h:r)),f?(b("el"+D).add(new W(de(A(pt.map(ct=>[ct[0],ct[1]+.008,ct[2]+.008,ct[3]||0]).slice(0,4)),{seg:16}),h)),b("el"+D).add(new W(de(A([[-.2,.025,.019],[-.26,.026,.019]]),{seg:14}),r)),(x||n.outfit==="groom"||n.suit)&&b("el"+D).add(new W(de(A([[-.19,.033,.028],[-.215,.033,.028]]),{seg:14}),x?He(t,[168,200,230]):He(t,[246,246,242])))):b("el"+D).add(new W(de(A(pt),{seg:16}),r));let R=gp(r,s,X,.3);R.rotation.y=X*Math.PI/2,R.position.y=-.004*s,b("wr"+D).add(R);let tt=[[.05,.085*M,.082*M],[-.04,.088*M,.084*M],[-.2,.074*M,.072*M,.004],[-l/s+.04,.058,.055],[-l/s,.054,.052]],rt=[[.02,.054,.052],[-.07,.056,.058,-.012],[-.2,.046,.044,-.004],[-c/s+.05,.034,.032],[-c/s,.032,.03]],nt=!m,it=(ct,Dt)=>[ct[0],ct[1]+Dt,ct[2]+Dt,ct[3]||0];b("hip"+D).add(new W(de(A(nt?tt.map(ct=>it(ct,.012)):tt),{seg:18,fold:nt?Vn(n.seed*3,.03,5):null}),nt?d:r)),b("kn"+D).add(Us(.058*s,.058*s,.056*s,nt?d:r));let Mt=nt?[[.02,.07,.068],[-.1,.068,.066],[-c/s+.02,.062,.06],[-c/s-.03,.062,.062]]:rt;b("kn"+D).add(new W(de(A(Mt),{seg:18,fold:nt?Vn(n.seed*5+1,.035,4):null}),nt?d:r)),b("an"+D).add(Us(.034*s,.034*s,.034*s,r));let ut=n.outfit==="scrubs"||n.outfit==="bride"?t.white:n.outfit==="gown"?He(t,[200,200,205]):t.leather;b("an"+D).add(xp(ut,t.rubber,s))}if(n.outfit==="gown"){let D=[[.44,.1,.07,-.004],[.4,.205,.1],[.3,.2,.125,.01],[.12,.19*M,.13*M,(M-1)*.2],[-.05,.19*M,.135*M],[-.25,.215,.155],[-.42,.235,.17],[-.55,.245,.178]];b("spine").add(new W(de(A(D),{seg:48,pow:2.1,fold:Vn(n.seed,.085,8)}),h)),b("spine").add(new W(new pn(.012*s,.002*s,4,10),t.white).translateY(.43*s).translateZ(-.075*s))}else if(g){let D=n.outfit==="bride"?1:.5,X=[[-.02,.14,.1],[-.12,.19,.14],[-.12-D*.5,.24+D*.08,.2+D*.06],[-.12-D,.28+D*.2,.24+D*.18]];b("spine").add(new W(de(A(X),{seg:48,fold:Vn(n.seed+9,.09,10)}),g))}if(n.outfit==="scrubs"){let D=[[.06,.17,.118],[-.08,.175,.122],[-.22,.185,.128],[-.27,.188,.13]];b("spine").add(new W(de(A(D),{seg:28,fold:Vn(n.seed+2,.03,7)}),h));let X=new W(new qi(.04*s,3),r);X.position.set(0,.41*s,.083*s),X.rotation.set(-.35,0,-Math.PI/2),X.scale.set(1,.7,1),b("spine").add(X);let J=new W(new Te(.07*s,.07*s),He(t,n.scrub.map(K=>K*.85)));J.position.set(.075*s,.27*s,.123*s),b("spine").add(J)}if(x||n.outfit==="groom"||n.outfit==="guest"&&!n.dress){let D=x?t.white:h,X=x?.66:.3,J=[[.455,.1,.085],[.425,.165,.088],[.39,.21,.1],[.3,.2,.125,.008],[.15,.185*M,.125*M,(M-1)*.2],[0,.19*M,.128*M,(M-1)*.15],[-.15,.208*M,.14*M],[-X,.2+X*.06,.14+X*.04]],K=x?.42:.3;if(b("spine").add(new W(de(A(J),{seg:32,arc:[K,Math.PI*2-K],fold:x?Vn(n.seed+4,.03,6):null}),D)),x){let pt=new W(new pn(.075*s,.005*s,6,24,Math.PI*1.2),t.rubber);pt.position.set(0,.4*s,.06*s),pt.rotation.set(Math.PI/2-.5,0,Math.PI*.9),b("spine").add(pt);let R=new W(new Te(.06*s,.035*s),t.bluePlastic);R.position.set(-.11*s,.3*s,.13*s),R.rotation.y=-.3,b("spine").add(R)}else{let pt=new W(de(A([[.42,.012,.006],[.38,.016,.006],[.12,.024,.006],[.09,.002,.004]]),{seg:8,pow:1.4}),He(t,n.outfit==="groom"?[176,34,44]:[80,100,150]));pt.position.z=.112*s,b("spine").add(pt);for(let R of[-1,1]){let tt=new W(new Te(.05*s,.2*s),D);tt.position.set(R*.055*s,.32*s,.118*s),tt.rotation.set(-.25,R*.3,R*.35),b("spine").add(tt)}n.outfit==="groom"&&b("spine").add(Us(.016*s,.016*s,.008*s,t.flowerW,.11*s,.33*s,.12*s))}}if(n.outfit==="porter"||n.outfit==="visitor"||!n.outfit){let D=[[.06,.165*M,.115*M],[-.1,.17*M,.12*M],[-.2,.172,.122]];if(b("spine").add(new W(de(A(D),{seg:26,fold:Vn(n.seed+7,.02,6)}),h)),n.outfit==="porter"){let X=new W(de(A([[.47,.064,.06],[.43,.085,.07,-.005]]),{seg:20}),h);b("spine").add(X)}}let Y=["spine","hips","neck","shL","shR","elL","elR","hipL","hipR","knL","knR"],k=(D,X,J)=>{let K=Math.min(1,Math.max(0,(J-D)/(X-D)));return K*K*(3-2*K)},$=Object.values(_),ot=new Map(Object.keys(_).map((D,X)=>[D,X])),Z=l/s,ft=.29,vt=.26,St=D=>k(0,.12,D),Bt=D=>k(.23,.37,D),Xt=D=>k(.03,-.12,D),U=(D,X,J)=>{let K=D.slice(-1),pt=[];if(D==="spine"||D==="hips"){let R=D==="spine"?J+.1:J,tt=St(R),rt=Bt(R),nt=D==="hips"?Xt(R)*k(0,.055,Math.abs(X))*.85:0;pt.push(["hips",(1-tt)*(1-nt)],[X>0?"hipL":"hipR",(1-tt)*nt],["spine",tt*(1-rt)],["chest",tt*rt])}else if(D==="neck"){let R=1-k(-.1,0,J),tt=.5*k(.06,.14,J);pt.push(["chest",R],["head",tt],["neck",1-R-tt])}else if(D.startsWith("sh")){let R=.6*k(-.06,.06,J),tt=k(-ft+.05,-ft-.05,J);pt.push(["chest",R*(1-tt)],["el"+K,tt],["sh"+K,(1-R)*(1-tt)])}else if(D.startsWith("el")){let R=k(-.05,.05,J),tt=.7*k(-vt+.05,-vt-.03,J);pt.push(["sh"+K,R],["wr"+K,tt*(1-R)],["el"+K,(1-R)*(1-tt)])}else if(D.startsWith("hip")){let R=J-.03,tt=1-Xt(R),rt=k(-Z+.05,-Z-.05,J);pt.push(["hips",tt*(1-rt)],["kn"+K,rt],["hip"+K,(1-tt)*(1-rt)])}else if(D.startsWith("kn")){let R=1-k(.05,-.05,J);pt.push(["hip"+K,R],["kn"+K,1-R])}return pt.filter(R=>R[1]>.001).sort((R,tt)=>tt[1]-R[1]).slice(0,4)};o.updateMatrixWorld(!0);let G=new Map;for(let D of Y){let X=w[D];if(!X)continue;X.updateMatrixWorld(!0);let J=[];X.traverse(K=>{K.isMesh&&!K.userData.keep&&J.push(K)});for(let K of J){let pt=K.geometry.index?K.geometry.toNonIndexed():K.geometry.clone();pt.attributes.uv||pt.setAttribute("uv",new Nt(new Float32Array(pt.attributes.position.count*2),2));for(let it of Object.keys(pt.attributes))["position","normal","uv"].includes(it)||pt.deleteAttribute(it);pt.applyMatrix4(K.matrixWorld);let R=pt.attributes.position,tt=R.count,rt=new Uint16Array(tt*4),nt=new Float32Array(tt*4);for(let it=0;it<tt;it++){let Mt=U(D,R.getX(it)/s,R.getY(it)/s),ut=0;for(let ct of Mt)ut+=ct[1];Mt.forEach((ct,Dt)=>{rt[it*4+Dt]=ot.get(ct[0]),nt[it*4+Dt]=ct[1]/ut})}pt.setAttribute("skinIndex",new xs(rt,4)),pt.setAttribute("skinWeight",new Nt(nt,4)),pt.applyMatrix4(_[D].matrixWorld),G.has(K.material)||G.set(K.material,[]),G.get(K.material).push(pt),K.removeFromParent()}}let N=new io($);this.skinMeshes=[];for(let[D,X]of G){let J=ti(X,!1);J.computeBoundingSphere();let K=new eo(J,D);K.castShadow=!0,K.receiveShadow=!1,o.add(K),K.bind(N,new Kt),K.boundingSphere=J.boundingSphere.clone(),K.boundingSphere.radius*=1.6,this.skinMeshes.push(K)}for(let D in w){if(!w[D].children.length)continue;let X=Be(w[D]);X.traverse(J=>{J.isMesh&&(J.castShadow=!0,J.receiveShadow=!1)}),_[D].add(X)}let O=new W(new Te(1,1),t.blob);O.rotation.x=-Math.PI/2,O.position.y=.01,O.scale.setScalar(.8*s),o.add(O),this.blob=O,this.rest={};for(let D in _)this.rest[D]=_[D].position.clone();this.phase=Math.random()*10,this.state="idle",this.t=0,this.speed=0,this.yaw=0,this.headYaw=0,this.mouth=0,this.say=null,this.sayT=0,this.legLen=a,this.rag=null}buildHead(t,e,n,s,r){let o=.11*r,a=E_(t,n.hairCol),l=n.sex==="f";n.sex==="m"&&!n.beard&&n.age>.3&&n.seed%3===0&&(n.stubble=!0);let c=n.hair==="bun"||n.hair==="ponytail"||n.hair==="beehive"?"short":n.hair,u=new W(uu(n,!1,n.hat?"bald":c),t.skinHead(s));u.scale.setScalar(r),u.position.y=o,u.userData.keep=!0,u.userData.lod=[u.geometry,uu(n,!0)],u.castShadow=!0,e.add(u),this.headMesh=u,e.add(mp(t,n,r,o,s,a));let h=Us(.019*r,.001*r,.012*r,new te({color:5908006,roughness:.7}),0,o-.0535*r,.0838*r);if(h.userData.keep=!0,e.add(h),this.mouthMesh=h,!(n.hat&&n.hair==="bald")){let d=new W(Lo(c),a);d.scale.setScalar(r),d.position.y=o,d.userData.keep=!0,d.userData.lod=[d.geometry,Lo(c,!0)],d.castShadow=!0,e.add(d);let f=vp(c);if(f&&!n.hat){let p=new W(f,b_(t,n.hairCol));p.scale.setScalar(r),p.position.y=o,p.userData.keep=!0,p.userData.lod=[f,null],e.add(p)}}if(n.hair==="bun"&&e.add(Us(.042*r,.038*r,.042*r,a,0,o+.075*r,-.085*r)),n.hair==="ponytail"){let d=new W(de([[0,.022,.022],[-.06,.028,.024],[-.16,.018,.016],[-.2,.004,.004]].map(f=>f.map(p=>p*r)),{seg:12}),a);d.position.set(0,o+.03*r,-.11*r),d.rotation.x=.25,e.add(d)}if(n.hair==="beehive"){let d=new W(new Pi([[0,.95],[.07,.9],[.11,.7],[.13,.4],[.12,.15],[.09,0]].map(f=>new at(f[0]*r,f[1]*r)),32),a);d.position.set(0,o+.07*r,-.02*r),e.add(d)}if(n.quirk==="moustache"&&n.sex==="m"){let d=[];for(let f=0;f<=10;f++){let p=f/10*2-1;d.push(new P(p*.032*r,o+(-.038-Math.abs(p)*.01)*r,(.1-Math.abs(p)*.02)*r))}e.add(new W(new ci(new On(d),16,.006*r,6),a))}if(n.beard){let d=new W(Lo("short"),a);d.scale.set(1.04*r,-.75*r,1.05*r),d.userData.keep=!0,d.userData.lod=[d.geometry,Lo("short",!0)],d.position.y=o-.02*r,e.add(d)}if(n.glasses||n.quirk==="glasses"){let d=n.quirk==="glasses"?1.3:1,f=new te({color:2761248,roughness:.35,metalness:.2});for(let x of[-1,1]){let g=new W(new pn(.019*r*d,.0016*r,8,40),f);g.scale.set(1.15,.85,1),g.position.set(x*.03*r*Math.sqrt(d),o+.011*r,(.116+.004*d)*r),g.rotation.y=x*.2,e.add(g);let m=new W(new qi(.019*r*d,24),t.lens);m.scale.set(1.15,.85,1),m.position.copy(g.position),m.rotation.y=g.rotation.y,e.add(m);let y=new W(new Me(.002*r,.002*r,.1*r),f);y.position.set(x*.076*r,o+.012*r,.05*r),y.rotation.y=x*-.08,e.add(y)}let p=new W(new pn(.008*r,.0016*r,4,10,Math.PI),f);p.position.set(0,o+.014*r,.122*r),e.add(p)}if(n.hat||n.quirk==="cap"){let d=n.quirk==="cap"?1.6:1,f=He(t,n.scrub||[60,120,160]),p=new W(new ue(1,32,16,0,Math.PI*2,0,Math.PI*.52),f);p.scale.set(.083*r,.1*r*d,.11*r),p.position.set(0,o+.01*r,-.005*r),p.rotation.x=-.25,e.add(p)}}pose(t){let e=this.J,n=this.s;if(this.t+=t,this.rag)return this.ragStep(t);if(this.getup)return this.getupStep(t);let s=this.state,r=h=>h.rotation.set(0,0,0),o=s==="walk"||s==="dodge"?ye(this.speed/1.4,0,2):0;this.phase+=t*(s==="dodge"?11:6.2)*Math.min(1.4,Math.max(o,1e-4));let a=this.phase,l=Math.sin(a),c=Math.cos(a);for(let h in e)h!=="hips"&&r(e[h]);if(e.hips.position.copy(this.rest.hips),e.hips.rotation.set(0,0,0),s==="sit")e.hips.position.y=.48,e.hipL.rotation.x=e.hipR.rotation.x=-1.5,e.knL.rotation.x=e.knR.rotation.x=1.45,e.anL.rotation.x=e.anR.rotation.x=.05,e.shL.rotation.x=e.shR.rotation.x=-.45,e.elL.rotation.x=e.elR.rotation.x=-.9,e.shL.rotation.z=.12,e.shR.rotation.z=-.12,e.spine.rotation.x=.05;else if(s==="lie")e.hips.position.y=0,e.shL.rotation.z=.15,e.shR.rotation.z=-.15;else if(o>.01){let h=.5*Math.min(1,o)*(s==="dodge"?1.4:1);e.hipL.rotation.x=l*h,e.hipR.rotation.x=-l*h,e.knL.rotation.x=Math.max(0,-Math.sin(a+.9))*h*1.9+.05,e.knR.rotation.x=Math.max(0,Math.sin(a+.9))*h*1.9+.05,e.anL.rotation.x=-l*h*.3,e.anR.rotation.x=l*h*.3,e.shL.rotation.x=-l*h*.8,e.shR.rotation.x=l*h*.8,e.elL.rotation.x=-.25-Math.max(0,l)*h*.6,e.elR.rotation.x=-.25-Math.max(0,-l)*h*.6,e.shL.rotation.z=.07,e.shR.rotation.z=-.07,e.hips.position.y+=Math.abs(c)*.03*n-.015*n,e.hips.rotation.y=l*.08*h,e.chest.rotation.y=-l*.14*h,e.spine.rotation.x=.05+(s==="dodge"?.25:0)}else{let h=this.stance,d=this.t,f=Math.sin(d*1.5+this.phase),p=Math.tanh(Math.sin(d*h.shift+this.phase)*2.5)*h.w*h.wAmp;e.hips.position.x+=p*.022*n,e.hips.rotation.z=-p*.045,e.hips.position.y-=Math.abs(p)*.006*n;let x=m=>Math.max(0,m*p);e.hipL.rotation.z=-e.hips.rotation.z-p*.025,e.hipR.rotation.z=-e.hips.rotation.z-p*.025,e.hipL.rotation.x=-x(-1)*.12,e.hipR.rotation.x=-x(1)*.12,e.knL.rotation.x=x(-1)*.22,e.knR.rotation.x=x(1)*.22,e.anL.rotation.x=-x(-1)*.08,e.anR.rotation.x=-x(1)*.08,e.spine.rotation.z=p*.035,e.chest.rotation.z=p*.025,e.spine.rotation.x=h.slouch+f*.008,e.chest.rotation.x=h.slouch*.6+f*.012,e.neck.rotation.x=-h.slouch*1.2,e.neck.rotation.z=h.tilt*.5;let g=f*.012;e.shL.rotation.z=h.arm+g+p*.02,e.shR.rotation.z=-h.arm-g+p*.02,e.shL.rotation.x=.04,e.shR.rotation.x=.04,e.shL.rotation.y=-.12,e.shR.rotation.y=.12,e.elL.rotation.x=-h.elb,e.elR.rotation.x=-h.elb*.8,e.wrL.rotation.z=-.08,e.wrR.rotation.z=.08,e.wrL.rotation.x=-.1,e.wrR.rotation.x=-.1,h.cross&&s==="idle"&&(e.shL.rotation.x=-.32,e.shR.rotation.x=-.26,e.elL.rotation.x=-1.95,e.elR.rotation.x=-1.75,e.shL.rotation.y=-1.05,e.shR.rotation.y=1,e.shL.rotation.z=.2,e.shR.rotation.z=-.2,e.wrL.rotation.z=e.wrR.rotation.z=0),this.idleLook=Math.sin(d*.21+h.look)*.35+Math.sin(d*.53+h.look*2)*.12,s==="talk"&&(e.elR.rotation.x=-1.2+Math.sin(this.t*3)*.3,e.shR.rotation.x=-.4,this.mouth=Math.abs(Math.sin(this.t*9))*.6)}s==="cheer"&&(e.shL.rotation.z=2.6+Math.sin(this.t*8)*.2,e.shR.rotation.z=-2.6-Math.sin(this.t*8+1)*.2,e.elL.rotation.x=e.elR.rotation.x=-.3,e.hips.position.y+=Math.abs(Math.sin(this.t*7))*.08,this.mouth=.8),s==="gasp"&&(e.shL.rotation.x=e.shR.rotation.x=-1.9,e.elL.rotation.x=e.elR.rotation.x=-1.6,e.shL.rotation.z=-.3,e.shR.rotation.z=.3,this.mouth=1,e.spine.rotation.x=-.15),s==="flail"&&(e.shL.rotation.z=2.2+Math.sin(this.t*15)*.6,e.shR.rotation.z=-2.2+Math.sin(this.t*13)*.6,this.mouth=1);let u=this.headYaw+((s==="idle"||s==="talk")&&Math.abs(this.headYaw)<.05&&this.idleLook||0);this.idleLook=0,e.neck.rotation.y=u*.4,e.head.rotation.y=u*.6,e.head.rotation.x=s==="sit"?.05:e.head.rotation.x,e.head.rotation.z=s==="sit"?0:this.stance?this.stance.tilt:0,this.mouth=bn(this.mouth,0,4,t),this.mouthMesh&&(this.mouthMesh.scale.y=.001*this.s+this.mouth*.012*this.s)}startRagdoll(t,e,n,s=0){let r=this.J;this.root.updateMatrixWorld(!0);let a=["hips","chest","head","shL","elL","wrL","shR","elR","wrR","hipL","knL","anL","hipR","knR","anR"].map(d=>{let f=r[d].getWorldPosition(new P);return d==="head"&&(f.y+=.1*this.s),d.startsWith("wr")&&(f.y-=.05*this.s),d.startsWith("an")&&(f.y-=.05*this.s),f}),l=a.map((d,f)=>{let p=d.clone(),x=(d.y-.2)*s;return p.x-=(t+x*0)/60,p.y-=(e+x*.5)/60,p.z-=n/60,p}),u=[[0,1],[1,2],[1,3],[1,6],[3,6],[3,4],[4,5],[6,7],[7,8],[0,9],[0,12],[9,12],[9,10],[10,11],[12,13],[13,14],[3,9],[6,12],[3,12],[6,9],[2,3],[2,6]].map(([d,f])=>[d,f,a[d].distanceTo(a[f])]),h={};for(let d of["hips","chest","head","shL","elL","shR","elR","hipL","knL","hipR","knR"])h[d]=r[d].getWorldQuaternion(new Qe);if(this.rag={pts:a,prev:l,cons:u,quats:h,t:0,still:0},this.skinMeshes)for(let d of this.skinMeshes)d.frustumCulled=!1;this.state="rag",this.mouth=1}ragStep(t){let e=this.rag;e.t+=t;let n=-9.8*t*t,s=this.world,r=2,o=t/r;for(let a=0;a<r;a++){let l=0;for(let c=0;c<e.pts.length;c++){let u=e.pts[c],h=e.prev[c],d=(u.x-h.x)*.995,f=(u.y-h.y)*.995,p=(u.z-h.z)*.995;h.copy(u),u.x+=d,u.y+=f+n/(r*r),u.z+=p,l+=Math.abs(d)+Math.abs(f)+Math.abs(p);let x=c===2?.11:.06;if(u.y<x&&(u.y=x,h.x=u.x-d*.6,h.z=u.z-p*.6,h.y=u.y+f*.2),s){let g=Math.floor(u.x/1.2),m=Math.floor(u.z/1.2);if(Mn(s(g,m))){let y=u.x/1.2-g,_=u.z/1.2-m,v=[[y,-1,0],[1-y,1,0],[_,0,-1],[1-_,0,1]].filter(w=>!Mn(s(g+w[1],m+w[2]))).sort((w,b)=>w[0]-b[0]);if(v.length){let w=v[0];w[1]?(u.x=(g+(w[1]>0?1:0))*1.2+w[1]*.01,h.x=u.x+(u.x-h.x)*.3):(u.z=(m+(w[2]>0?1:0))*1.2+w[2]*.01,h.z=u.z+(u.z-h.z)*.3)}}}}e.move=l;for(let c=0;c<4;c++)for(let[u,h,d]of e.cons){let f=e.pts[u],p=e.pts[h],x=p.x-f.x,g=p.y-f.y,m=p.z-f.z,y=Math.hypot(x,g,m)||1e-6,_=(y-d)/y*.5;f.x+=x*_,f.y+=g*_,f.z+=m*_,p.x-=x*_,p.y-=g*_,p.z-=m*_}}this.applyRag(),e.still=e.move<.02?e.still+t:0,(e.still>.6&&e.t>1.8||e.t>6)&&this.beginGetup()}applyRag(){let t=this.rag,e=t.pts,n=this.J,s=t.quats,r=(y,_)=>{let v=y.clone().normalize(),w=_.clone().normalize(),b=new P().crossVectors(v,w).normalize(),A=new P().crossVectors(b,v);return new Qe().setFromRotationMatrix(new Kt().makeBasis(v,A,b))},o=r(e[9].clone().sub(e[12]),e[1].clone().sub(e[0])),a=r(e[3].clone().sub(e[6]),e[2].clone().sub(e[1])),l=(y,_,v)=>{let w=s[y],b=new P(0,-1,0).applyQuaternion(w),A=e[v].clone().sub(e[_]).normalize(),I=new Qe().setFromUnitVectors(b,A).multiply(w);return s[y]=I,I},c=l("shL",3,4),u=l("elL",4,5),h=l("shR",6,7),d=l("elR",7,8),f=l("hipL",9,10),p=l("knL",10,11),x=l("hipR",12,13),g=l("knR",13,14),m=y=>y.clone().invert();this.root.position.set(0,0,0),this.root.quaternion.identity(),n.hips.position.copy(e[0]),n.hips.quaternion.copy(o),n.spine.quaternion.identity(),n.chest.quaternion.copy(m(o).multiply(a)),n.neck.quaternion.identity(),n.head.quaternion.identity(),n.shL.quaternion.copy(m(a).multiply(c)),n.elL.quaternion.copy(m(c).multiply(u)),n.shR.quaternion.copy(m(a).multiply(h)),n.elR.quaternion.copy(m(h).multiply(d)),n.hipL.quaternion.copy(m(o).multiply(f)),n.knL.quaternion.copy(m(f).multiply(p)),n.hipR.quaternion.copy(m(o).multiply(x)),n.knR.quaternion.copy(m(x).multiply(g)),this.blob.position.set(0,.01-e[0].y+.01,0),this.blob.visible=!1}beginGetup(){let t=this.J,e={};for(let r in t)e[r]=t[r].quaternion.clone();let n=t.hips.position.clone(),s=this.rag.pts[2].clone().sub(this.rag.pts[0]);this.x=n.x,this.z=n.z,this.yaw=Math.atan2(s.x,s.z),this.getup={t:0,from:e,hp:n},this.rag=null,this.state="getup"}getupStep(t){let e=this.getup;e.t+=t;let n=Math.min(1,e.t/1.1),s=n*n*(3-2*n),r=this.J,o=new Qe;for(let a in r)a!=="hips"&&r[a].quaternion.copy(e.from[a]).slerp(o,s);if(r.hips.quaternion.copy(e.from.hips).slerp(new Qe().setFromAxisAngle(y_(0,1,0),this.yaw),s),this.root.position.set(0,0,0),r.hips.position.set(e.hp.x,e.hp.y+(this.legLen-e.hp.y)*s,e.hp.z),n>=1&&(this.getup=null,this.state="idle",this.root.position.set(this.x,0,this.z),this.root.rotation.set(0,this.yaw,0),r.hips.position.copy(this.rest.hips),r.hips.quaternion.identity(),this.blob.visible=!0,this.blob.position.set(0,.01,0),this.recovered=!0,this.skinMeshes))for(let a of this.skinMeshes)a.frustumCulled=!0}};var ee={L:2.2,W:1,deck:.62,headZ:-.62,eye:[0,.62+.72,-.55]};function xu(i,t={}){let e=new Rt,n=new Rt;n.add(Pt(.86,.12,1.9,i.greyPlastic,0,.24,0)),n.add(Pt(.7,.18,.3,i.darkSteel,0,.36,0)),n.add(Pt(.9,.05,2.04,i.steel,0,ee.deck-.03,0));let s=1.32,r=ei(.88,s,.14,.05,i.mattress);r.rotation.x=-Math.PI/2,r.position.set(0,ee.deck+.07,1.02-s/2),n.add(r);let o=ei(.9,s+.02,.02,.04,i.sheet);o.rotation.x=-Math.PI/2,o.position.set(0,ee.deck+.145,1.02-s/2),n.add(o);let a=new Rt;a.position.set(0,ee.deck+.07,1.02-s),a.rotation.x=t.ward?.35:.62;let l=ei(.88,.7,.14,.05,i.mattress);l.rotation.x=-Math.PI/2,l.position.set(0,0,-.35),a.add(l);let c=ei(.9,.72,.02,.04,i.sheet);c.rotation.x=-Math.PI/2,c.position.set(0,.075,-.35),a.add(c);let u=new W(new ue(1,20,12),i.pillow);u.scale.set(.34,.07,.2),u.position.set(0,.14,-.55),a.add(u),n.add(a);let h=ei(.92,.5,.05,.08,i.offWhite);h.position.set(0,ee.deck+.32,-1.07),n.add(h);let d=ei(.92,.42,.05,.08,i.offWhite);d.position.set(0,ee.deck+.26,1.06),n.add(d),n.add(Pt(.8,.06,.06,i.woodLight,0,ee.deck+.5,1.06)),n.add(Pt(.7,.035,.035,i.chrome,0,ee.deck+.62,-1.12));for(let y of[-.35,.35])n.add(Ee(.017,.017,.12,i.chrome,y,ee.deck+.56,-1.12,8));for(let y of[-1,1])for(let[_,v]of[[-.95,-.15],[.05,.85]]){let w=(_+v)/2,b=v-_,A=ee.deck+.18,I=ee.deck+.42;n.add(Ee(.016,.016,b,i.chrome,y*.47,I,w,10).rotateX(Math.PI/2)),n.add(Ee(.012,.012,b,i.chrome,y*.47,A,w,8).rotateX(Math.PI/2));for(let M of[_+.05,w,v-.05])n.add(Ee(.012,.012,I-A,i.chrome,y*.47,(A+I)/2,M,6));n.add(Pt(.012,.16,b-.12,i.greyPlastic,y*.47,(A+I)/2,w))}let f=Pt(.24,.32,.01,i.white,.18,ee.deck+.2,1.1);n.add(f),n.add(Pt(.06,.025,.02,i.steel,.18,ee.deck+.35,1.105)),t.ward||(n.add(Ee(.012,.012,1.4,i.chrome,-.45,ee.deck+.6,-1.05,8)),n.add(Pt(.25,.012,.012,i.chrome,-.45,ee.deck+1.3,-1.05)));let p=Be(n);e.add(p);let x=null;if(!t.ward){x=new Rt,x.position.set(-.36,ee.deck+1.3,-1.05);let y=new W(new ue(.07,12,10),new te({color:15267071,transparent:!0,opacity:.55,roughness:.08}));y.scale.set(1,1.6,.45),y.position.y=-.13,x.add(y);let _=Ee(.003,.003,.8,i.white,0,-.6,0,4);x.add(_),e.add(x)}let g=[];for(let[y,_]of[[-.36,-.82],[.36,-.82],[-.36,.82],[.36,.82]]){let v=new Rt;v.position.set(y,.18,_);let w=Pt(.04,.12,.08,i.darkSteel,0,-.03,-.03);v.add(w);let b=new Rt;b.position.set(0,-.1,-.05);let A=Ee(.075,.075,.045,i.rubber,0,0,0,16);A.rotation.z=Math.PI/2,b.add(A);let I=Ee(.03,.03,.05,i.steel,0,0,0,8);I.rotation.z=Math.PI/2,b.add(I),v.add(b),e.add(v),g.push({piv:v,wh:b,yaw:0})}let m=new W(new Te(1.3,2.6),i.blob);if(m.rotation.x=-Math.PI/2,m.position.y=.012,e.add(m),e.userData={casters:g,iv:x,back:a},t.ward){let y=ei(.92,1.3,.06,.05,i.blanket);y.rotation.x=-Math.PI/2,y.position.set(0,ee.deck+.18,.35),y.castShadow=!0,e.add(y)}return e}function A_(i,t){let o=new Te(1.14,1.55,34,44);o.rotateX(-Math.PI/2);let a=o.attributes.position,l=ee.deck+.15;for(let h=0;h<a.count;h++){let d=a.getX(h),f=a.getZ(h)+.2,p=.02;for(let m of t.oneLeg?[-.12]:[-.12,.12]){let y=Math.abs(d-m),_=.09+(.97-f)*.04;p=Math.max(p,Math.sqrt(Math.max(0,_*_-y*y))*.9)}let x=.78;if(f>x-.12)for(let m of t.oneLeg?[-.12]:[-.12,.12]){let y=Math.hypot((d-m)*1.4,(f-x)*1);p=Math.max(p,.2*Math.exp(-y*y/.012))}p+=Math.sin(d*23+f*7)*.004+Math.sin(f*31)*.003;let g=Math.abs(d)-.42;g>0&&(p-=g*g*6+g*.4),f>.95&&(p-=(f-.95)*2.5),a.setY(h,l+p),a.setZ(h,f)}o.computeVertexNormals();let c=o.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*1.14/.4,c.getY(h)*1.55/.4);let u=new W(o,i.blanket);return u.castShadow=!0,u.receiveShadow=!0,u}function _p(i,t,e,n){let s=new Rt,r=de([[0,.04,.037],[-.06,.043,.039],[-.15,.036,.031],[-.24,.028,.021],[-.28,.027,.02]],{seg:20});r.rotateX(-Math.PI/2);let o=new W(r,n&&n.long?n:t);if(s.add(o),n){let x=de(n.long?[[.02,.052,.05],[-.24,.036,.032],[-.25,.036,.032]]:[[.02,.07,.066],[-.06,.066,.062],[-.09,.066,.062]],{seg:20});x.rotateX(-Math.PI/2),s.add(new W(x,n))}if(n&&n.long){let x=de([[-.22,.033,.03],[-.255,.032,.029]],{seg:18});x.rotateX(-Math.PI/2),s.add(new W(x,n.cuff))}let a=new Rt;a.position.z=.27,s.add(a);let l=de([[0,.026,.014],[-.035,.038,.016],[-.075,.042,.013],[-.092,.039,.011]],{seg:18,pow:3});l.rotateX(-Math.PI/2);let c=new W(l,t);a.add(c);let u=[],h=[-.027,-.009,.009,.027],d=[.036,.042,.04,.032];for(let x=0;x<4;x++){let g=new Rt;g.position.set(h[x]*e*1.1,0,.088),a.add(g);let m=new W(new Cn(.0085,d[x]*.55,4,8),t);m.rotation.x=Math.PI/2,m.position.z=d[x]*.3,g.add(m);let y=new Rt;y.position.z=d[x]*.6,g.add(y);let _=new W(new Cn(.0078,d[x]*.45,4,8),t);_.rotation.x=Math.PI/2,_.position.z=d[x]*.25,y.add(_);let v=new W(new ue(.006,8,6),i.lip);v.material=new te({color:15319732,roughness:.2}),v.scale.set(1,.4,1.2),v.position.set(0,.007,d[x]*.45),y.add(v),u.push({f:g,j2:y})}let f=new Rt;f.position.set(-.04*e,-.005,.03),f.rotation.y=-.7*e,a.add(f);let p=new W(new Cn(.01,.04,4,8),t);return p.rotation.x=Math.PI/2,p.position.z=.025,f.add(p),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),{g:s,wrist:a,fingers:u,th:f}}var R_=(()=>{let i;return()=>{if(i)return i;if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d");e.fillStyle="#f4f0e6",e.fillRect(0,0,512,256);let n=Ie(9),s=["#1d4fa0","#c2271f","#222","#1d8a4a","#8a2fb0"],r=["Get well Sven!","Ski you soon","Pylon 1 : Sven 0","xox Mum","Lars was here","OUCH"];for(let o=0;o<6;o++)e.save(),e.translate(20+o%3*160+n()*20,50+Math.floor(o/3)*110+n()*30),e.rotate((n()-.5)*.8),e.fillStyle=s[o%s.length],e.font=`${18+n()*14|0}px "Comic Sans MS", "Marker Felt", cursive`,e.fillText(r[o%r.length],0,0),e.restore();return e.strokeStyle="#c2271f",e.lineWidth=4,e.beginPath(),e.moveTo(300,60),e.bezierCurveTo(280,30,240,60,300,100),e.bezierCurveTo(360,60,320,30,300,60),e.stroke(),i=new Rn(t),i.colorSpace=ge,i.wrapS=i.wrapT=_n,i}})();function yp(i,t,e=1){let n=new Rt,s=new W(Io(.05*e,.052*e,.045*e,{seg:24,rings:14}),t);s.position.set(.012*e,-.012*e,.006*e),n.add(s);for(let h=0;h<4;h++){let d=(.062-Math.abs(h-1.2)*.006)*e,f=new Cn(.0125*e,d,6,12);f.rotateZ(Math.PI/2);let p=new W(f,t);p.position.set(.016*e,(.026-h*.022)*e,-.036*e),p.rotation.y=-.12,n.add(p)}let r=new ln({color:t.color.clone().lerp(new It(13789274),.45),roughness:.32,clearcoat:.4,clearcoatRoughness:.25,emissive:9050644,emissiveIntensity:.15,normalMap:t.normalMap,normalScale:new at(.2,.2),sheen:.4,sheenColor:new It(.9,.3,.3)}),o=de([[0,.03,.03],[.05,.058,.055],[.12,.074,.07],[.19,.072,.068],[.24,.058,.055],[.275,.034,.032],[.29,.001,.001]].map(h=>h.map(d=>d*e)),{seg:28}),a=new W(o,r);a.position.set(.005*e,.03*e,.01*e),n.add(a);let l=new W(new ue(1,20,12,0,Math.PI*2,0,Math.PI*.4),new ln({color:15250598,roughness:.2,clearcoat:1,clearcoatRoughness:.1}));l.scale.set(.04*e,.016*e,.05*e),l.rotation.x=-Math.PI/2,l.position.set(0,.226*e,-.05*e),a.add(l);let c=new Rt;n.add(c);{let h=de([[.11,.066,.063],[.1,.071,.068],[0,.066,.063],[-.02,.06,.057],[-.03,.055,.052]].map(f=>f.map(p=>p*e)),{seg:28,tile:.08,fold:(f,p)=>.04*Math.sin(p*18+f*1)}),d=new W(h,i.bandage);d.position.set(.005*e,.03*e,.01*e),c.add(d)}let u=new W(new Me(.03*e,.06*e,.004*e),new te({color:15326404,roughness:.7}));return u.position.set(0,.1*e,-.08*e),c.add(u),n.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),{g:n,thumb:a,wrap:c}}var vr=class{constructor(t,e){this.g=new Rt,this.feature=e.feature;let n=t.skin(e.skin);this.skin=n;let s=e.feature,r=s==="cast";this.blanket=A_(t,{oneLeg:r}),this.g.add(this.blanket);let o=t.gown;s==="nose"&&(o=t.fabric([50,54,68]).clone(),o.long=!0,o.cuff=t.fabric([246,246,242]));let a=Io(.24,.3,.12,{seg:36,rings:20,fold:(c,u)=>.02*Math.sin(c*7+u*4)});a.rotateX(Math.PI/2-.5);let l=new W(a,s==="nose"?o:t.gown);if(l.position.set(0,ee.deck+.36,-.22),this.g.add(l),this.hands=[_p(t,n,1,o),_p(t,n,-1,o)],this.hands.forEach(c=>this.g.add(c.g)),this.grip=[0,0],this.raise=[0,0],this.t=0,this.feat=new Rt,this.g.add(this.feat),this.wob={a:0,v:0,b:0,vb:0},s==="cast"){let c=R_(),u=c?new te({map:c,roughness:.85}):t.cast,h=new Rt;h.position.set(.25,ee.deck+.25,-.25),this.feat.add(h),this.castLeg=h;let d=new tn(.155,.135,1.05,28,6);d.rotateX(Math.PI/2),d.translate(0,0,.55);let f=new W(d,u);f.castShadow=!0,h.add(f);let p=new W(new ue(1,20,14),u);p.scale.set(.14,.18,.17),p.position.set(0,.04,1.08),h.add(p);for(let g=0;g<5;g++){let m=new W(new ue(.022-g*.0025,10,8),n);m.position.set(-.07+g*.035,.12-Math.abs(g-1)*.012,1.22),m.scale.z=1.3,h.add(m)}let x=new W(new ue(1,16,10),t.pillow);x.scale.set(.28,.09,.25),x.position.set(.25,ee.deck+.17,.55),this.g.add(x),h.rotation.x=-.05}else if(s==="belly"){let c=new W(Io(1,1,1,{seg:40,rings:24,tile:.5263157894736842}),t.gown);c.scale.set(.38,.4,.19),c.rotation.x=Math.PI/2,c.castShadow=!0,this.belly=c,c.position.set(0,ee.deck+.24,.04),this.feat.add(c);let u=new W(new ue(.02,8,6),t.gown);u.position.set(0,ee.deck+.425,.2),this.feat.add(u),this.navel=u}else if(s==="hair"){let c=new ln({color:6178358,roughness:.5,sheen:.9,sheenRoughness:.3,sheenColor:new It(13214334),side:fe});this.curls=[];let u=new Rt;u.position.set(0,ee.deck+.86,-.55),u.rotation.x=Math.PI/2,u.scale.set(1.15,1,.8),this.feat.add(u),this.fringe=u;let h=new te({color:3812386,roughness:.9});u.add(new W(new pn(.2,.062,12,32,Math.PI),h));{let d=Ie(77),f=[];for(let x=0;x<130;x++){let g=d()*6.283,m=.05+d()*.022,y=(d()-.5)*3,_=[];for(let w=0;w<=24;w++){let b=w/24,A=b*Math.PI,I=g+b*y,M=.2+Math.cos(I)*m;_.push(new P(Math.cos(A)*M,Math.sin(A)*M,Math.sin(I)*m))}let v=new ci(new On(_),40,.004+d()*.004,5);f.push(v)}let p=new W(ti(f),c);p.castShadow=!0,u.add(p)}for(let[d,f]of[[-.2,.1],[.21,.12]]){let p=new Rt;p.position.set(d*1.15,ee.deck+.86,-.36),this.feat.add(p);let x=[];for(let m=0;m<12;m++){let y=[],_=m*.52+m%3*.2,v=.013+m%4*.0025;for(let w=0;w<=40;w++){let b=w/40,A=1-b*.4;y.push(new P(Math.cos(b*16+_)*v*A+Math.sin(_)*.003,-b*f,Math.sin(b*16+_)*v*A))}x.push(new ci(new On(y),90,.0022,4))}let g=new W(ti(x),c);p.add(g),this.curls.push({piv:p,a:0,v:0,b:0,vb:0})}}else if(s==="thumb"){let c=new Rt;c.position.set(-.2,ee.deck+.55,-.15),this.feat.add(c),this.thumb=c;let u=yp(t,n,1);c.add(u.g),this.thumbBall=u.wrap,this.thumbTip=u.thumb;let h=de([[.02,.034,.03],[-.02,.036,.031],[-.1,.042,.037],[-.22,.05,.045],[-.34,.054,.049]],{seg:24}),d=new W(h,n);d.position.set(.012,-.04,0),d.rotation.x=.75,c.add(d);let f=de([[-.24,.07,.066],[-.3,.074,.07],[-.42,.078,.074]],{seg:24,fold:Vn(5,.05,7)}),p=new W(f,t.gown);p.position.copy(d.position),p.rotation.copy(d.rotation),c.add(p)}else if(s==="nose"){let c=new Rt;c.position.set(0,ee.deck+.6,-.44),c.scale.setScalar(.5),this.feat.add(c),this.nose=c;let u=new W(new ue(1,24,16),n);u.scale.set(.05,.07,.045),u.rotation.x=Math.PI/2,u.position.set(0,-.01,.03),c.add(u);let h=new W(new ue(1,24,16),t.bandage);h.scale.set(.055,.06,.03),h.rotation.x=Math.PI/2,h.position.set(0,.01,.03),c.add(h);let d=new W(new ue(1,12,8),t.red);d.scale.set(.06,.025,.02),d.position.set(0,ee.deck+.47,-.3),this.feat.add(d);let f=new W(new ue(1,16,12),t.white);f.scale.set(.08,.05,.2),f.position.set(0,ee.deck+.42,-.24),f.rotation.x=.5,this.feat.add(f);let p=new Rt;p.position.set(.15,ee.deck+.45,-.2);for(let x=0;x<7;x++){let g=new W(new ue(.018,8,6),t.flowerW),m=x/7*6.28;g.position.set(Math.cos(m)*.022,Math.sin(m)*.022,0),p.add(g)}p.add(new W(new ue(.014,8,6),t.yellow)),this.feat.add(p)}this.g.traverse(c=>{c.isMesh&&(c.receiveShadow=!0)})}update(t,e){this.t+=t;let n=this.t,s=ye(e.scared,0,1);for(let o=0;o<2;o++){if(this.feature==="thumb"&&o===1)continue;this.grip[o]=bn(this.grip[o],s,s>this.grip[o]?12:2.5,t);let a=this.hands[o],l=o===0?1:-1,c=this.grip[o],u=new P(l*.28,ee.deck+.36,-.32),h=new P(l*.22,ee.deck+.26,.12),d=new P(l*.47,ee.deck+.42,-.02),f=c*(Math.sin(n*37+o)*.01+e.bump*.04),p=h.clone().lerp(d,c);p.y+=f,a.g.position.copy(u),a.g.lookAt(p.clone().applyMatrix4(this.g.matrixWorld));for(let x of a.fingers)x.f.rotation.x=.25+c*1.1,x.j2.rotation.x=.2+c*1.3;a.th.rotation.x=.2+c*.8}let r=this.wob;if(r.v+=(-r.a*120-r.v*7)*t+e.bump*9+e.lat*.6*t*60*.02,r.a+=r.v*t,r.vb+=(-r.b*90-r.vb*6)*t+e.lat*t*3,r.b+=r.vb*t,this.castLeg&&(this.castLeg.rotation.x=-.12+r.a*.15,this.castLeg.rotation.z=r.b*.2),this.belly){let o=r.a*.6;this.belly.scale.set(.38*(1-o*.3),.4*(1-o*.3),.19*(1+o)),this.belly.position.x=r.b*.08,this.navel.position.set(r.b*.08,ee.deck+.425+o*.19,.2+Math.sin(n*2)*.003)}if(this.curls)for(let o of this.curls)o.v+=(-o.a*30-o.v*2)*t+e.lat*t*4+e.bump*5,o.a+=o.v*t,o.vb+=(-o.b*30-o.vb*2)*t-e.speedDelta*.5,o.b+=o.vb*t,o.piv.rotation.z=o.a,o.piv.rotation.x=o.b+Math.sin(n*1.3)*.05;if(this.thumb){let o=Math.pow(Math.max(0,Math.sin(n*7.5)),8);this.thumbBall.scale.setScalar(1+o*.03),this.thumbTip.scale.set(1+o*.09,1+o*.05,1+o*.09),this.thumbTip.material.emissiveIntensity=.15+o*.6,this.thumb.rotation.z=r.b*.6+Math.sin(n*1.1)*.05,this.thumb.rotation.x=r.a*.4-e.scared*.3}this.nose&&(this.nose.rotation.z=r.b*.3,this.nose.position.y=ee.deck+.6+r.a*.01)}};function jl(i,t,e){let n=t.J,s=t.s;if(e==="cast"){let r=new W(new tn(.17,.15,.85,20),i.cast);r.position.y=-.3,n.knR.add(r);let o=new W(new tn(.2,.17,.5,20),i.cast);o.position.y=-.2,n.hipR.add(o)}if(e==="belly"){let r=new W(Io(1,1,1,{seg:36,rings:20,tile:.5555555555555556}),i.gown);r.scale.set(.25,.27,.24),r.position.set(0,.02,.1),n.spine.add(r)}if(e==="hair"){let r=new W(new Pi([[0,0],[.12,0],[.165,.14],[.18,.38],[.16,.62],[.11,.8],[.05,.88],[0,.9]].map(o=>new at(o[0],o[1])),24),i.hair(7232074));r.position.set(0,.17,-.02),n.head.add(r)}if(e==="thumb"){let r=yp(i,t.skinM,s);r.g.position.set(0,-.06*s,0),r.g.rotation.x=Math.PI,r.g.scale.setScalar(.8),n.wrL.add(r.g)}if(e==="nose"){let r=new W(new ue(1,16,12),i.bandage);r.scale.set(.05,.045,.07),r.position.set(0,.1,.12),n.head.add(r)}t.root.traverse(r=>{r.isMesh&&(r.castShadow=!0)})}var Mp=[-.72,0,.72],Do=.5,tc=class{constructor(t,e,n){this.x=t,this.z=e,this.h=n,this.vx=0,this.vz=0,this.w=0,this.m=1,this.I=.45,this.contacts=[],this.lastImpact=0}fwd(){return[Math.sin(this.h),-Math.cos(this.h)]}right(){return[Math.cos(this.h),Math.sin(this.h)]}speed(){let[t,e]=this.fwd();return this.vx*t+this.vz*e}circle(t){let[e,n]=this.fwd();return[this.x+e*Mp[t],this.z+n*Mp[t]]}drive(t,e,n,s,r=1){let[o,a]=this.fwd(),[l,c]=this.right(),u=this.vx*o+this.vz*a,h=this.vx*l+this.vz*c,d=s?8.2:6.2,f=s?6:4.6;e>0?u+=e*f*t*ye(1-u/d,0,1)*(u<0?2.2:1):e<0?(u+=e*(u>0?9:3)*t,u=Math.max(u,-2.6)):u*=Math.exp(-.9*t),u*=Math.exp(-.08*t),h*=Math.exp(-6.5*r*t);let p=Math.abs(u),x=n*(1.15+.7*Math.min(1,p/2.5))*(p>5?1-(p-5)*.07:1);this.w+=(x-this.w)*Math.min(1,t*7),h+=-this.w*u*.06*t*6,this.vx=o*u+l*h,this.vz=a*u+c*h,this.h+=this.w*t,this.x+=this.vx*t,this.z+=this.vz*t}impulse(t,e,n,s,r=.25,o=.2){let a=t-this.x,l=e-this.z,c=this.vx-this.w*l,u=this.vz+this.w*a,h=c*n+u*s;if(h>=0)return 0;let d=a*s-l*n,f=1/this.m+d*d/this.I,p=-(1+r)*h/f;this.vx+=p*n/this.m,this.vz+=p*s/this.m,this.w+=p*d/this.I*.6;let x=-s,g=n,m=c*x+u*g,y=ye(-m/(1/this.m+.5),-o*p,o*p);return this.vx+=y*x,this.vz+=y*g,-h}};function nc(i,t,e,n){let s=[],r=Math.floor(i/1.2),o=Math.floor(t/1.2);for(let a=o-1;a<=o+1;a++)for(let l=r-1;l<=r+1;l++){let c=n(l,a);if(!c)continue;let u=c===2?.14:0,h=l*1.2+u,d=(l+1)*1.2-u,f=a*1.2+u,p=(a+1)*1.2-u,x=ye(i,h,d),g=ye(t,f,p),m=i-x,y=t-g,_=Math.hypot(m,y);if(_===0){let v=[[i-h,-1,0],[d-i,1,0],[t-f,0,-1],[p-t,0,1]].sort((w,b)=>w[0]-b[0])[0];s.push([i,t,v[1],v[2],e+v[0],c]);continue}_<e&&s.push([x,g,m/_,y/_,e-_,c])}return s}function C_(i,t,e,n,s,r,o){let a=e-i,l=n-t,c=a*a+l*l||1e-9,u=ye(((s-i)*a+(r-t)*l)/c,0,1),h=i+a*u,d=t+l*u,f=s-h,p=r-d,x=Math.hypot(f,p);return x<o?{px:h,pz:d,nx:x?f/x:0,nz:x?p/x:1,pen:o-x,t:u}:null}function P_(i,t,e=t.angle){let n,s;return i.axisZ?(n=(t.side?-1:1)*Math.cos(e),s=Math.sin(e)):(n=Math.sin(e),s=(t.side?-1:1)*Math.cos(e)),[t.hx+n*t.len,t.hz+s*t.len]}function I_(i,t){let e=i.axisZ?t.side?1:-1:t.side?-1:1;t.hinge.rotation.y=e*t.angle}function bp(i,t,e,n){let s=0,r=!0,o=0;for(let c of i.leaves)Math.abs(c.angle)>.25&&(r=!1);let a=i.axisZ?n[1]:n[0];for(let c of i.leaves){let u=c.angle;for(let[h,d,f]of e){let p=0;for(;p++<40;){let[x,g]=P_(i,c);if(!C_(c.hx,c.hz,x,g,h,d,f+.03))break;let y=i.axisZ?d-i.line:h-i.line,_=Math.abs(a)>.3?Math.sign(a):-Math.sign(y||1);if(Math.abs(c.angle)>.4&&(_=Math.sign(c.angle)),c.angle+=_*.06,Math.abs(c.angle)>1.75){c.angle=Math.sign(c.angle)*1.75;break}}}if(c.angle!==u){s++;let h=(c.angle-u)/Math.max(t,.001);c.w=Math.abs(h)>Math.abs(c.w)||Math.sign(h)!==Math.sign(c.w)?h:c.w,o=Math.max(o,Math.abs(h))}}for(let c of i.leaves)i.hold>0?c.w+=(Math.sign(c.angle||1)*1.55-c.angle)*30*t-c.w*6*t:c.w+=(-c.angle*22-c.w*2.4)*t,c.angle+=c.w*t,c.angle=ye(c.angle,-1.8,1.8),Math.abs(c.angle)>=1.8&&(c.w*=-.4),I_(i,c);i.hold>0&&(i.hold-=t);let l=s&&r&&Math.abs(a)>2.6;if(l){let c=Math.sign(i.leaves.find(u=>Math.abs(u.angle)>.01)?.angle||a||1);for(let u of i.leaves){let h=Math.sign(u.angle)||c;u.w=h*Math.max(Math.abs(u.w),9+Math.abs(a)*1.4)}}return{hit:s,burst:l,closedBefore:r}}var ec=class{constructor(t,e,n,s,r={}){this.obj=t,this.x=e,this.z=n,this.y=0,this.r=s,this.vx=0,this.vz=0,this.vy=0,this.yaw=t.rotation.y,this.topple=r.topple??!0,this.light=r.light??1,this.tilt=0,this.tiltV=0,this.ax=1,this.az=0,this.yawV=0,this.asleep=!0,this.lieH=r.lieH??s,this.friction=r.friction??4,this.sat=null,this.hits=0}hit(t,e,n){let s=this.light;this.asleep=!1,this.hits++,this.vx=t*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vz=e*(1.1+.5*s)+(Math.random()-.5)*n*.6,this.vy=Math.min(5.5,n*(.35+.45*s))*(this.topple?1:.4);let r=Math.hypot(this.vx,this.vz)||1;this.ax=-this.vz/r,this.az=this.vx/r,this.tiltV=this.topple?n*(1.2+s):0,this.yawV=(Math.random()-.5)*n*2.2}step(t,e){if(this.asleep)return;this.vy-=9.8*t,this.y+=this.vy*t;let n=this.topple?this.lieH*Math.abs(Math.sin(this.tilt)):0,s=this.y<=n;if(s){this.y=n,this.vy<-1.5?this.vy*=-.3:this.vy=0;let o=Math.exp(-this.friction*t);this.vx*=o,this.vz*=o,this.yawV*=Math.exp(-3*t)}this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.yawV*t;for(let o of nc(this.x,this.z,this.r,e)){this.x+=o[2]*o[4],this.z+=o[3]*o[4];let a=this.vx*o[2]+this.vz*o[3];a<0&&(this.vx-=1.5*a*o[2],this.vz-=1.5*a*o[3])}if(this.topple&&(this.tilt+=this.tiltV*t,s)){let o=Math.abs(this.tilt)>.6?Math.sign(this.tilt)*Math.PI/2:0;Math.abs(this.tilt)>Math.PI/2&&(this.tilt=Math.sign(this.tilt)*Math.PI/2,this.tiltV*=-.25),this.tiltV+=(o-this.tilt)*40*t-this.tiltV*6*t}Math.abs(this.vx)+Math.abs(this.vz)+Math.abs(this.vy)+Math.abs(this.tiltV)+Math.abs(this.yawV)<.02&&s&&(this.asleep=!0),this.apply()}apply(){let t=this.obj;t.position.set(this.x,this.y,this.z),t.rotation.set(0,0,0),t.quaternion.setFromAxisAngle({x:this.ax,y:0,z:this.az,isVector3:!0},this.tilt);let e=t.quaternion.clone().setFromAxisAngle({x:0,y:1,z:0,isVector3:!0},this.yaw);t.quaternion.multiply(e)}};var Ge=1.2,_i=(i,t)=>[(i+.5)*Ge,(t+.5)*Ge],L_={B:"bench",V:"vending",Q:"desk",b:"wardBed",X:"xray",E:"scanner",A:"arch",M:"cabinet"},Ep={P:["plant",.3,.7,!0],I:["ivPole",.22,1.2,!0],H:["wheelchair",.38,.9,!1,1.2],T:["trolley",.42,.7,!1,1.6],Y:["wetSign",.2,1.6,!0],C:["waitChair",.28,1.1,!0],k:["cafeTable",.4,.5,!0],K:["cleanCart",.42,.6,!1,1.8],c:["weddingChair",.24,1.4,!0]},ic=["Whoa!","Mind out!","Oi!","Coming through?!","Watch it!","Not again!","Is that a bed?!","Brakes!","My coffee!","Slow down!"],Sp=["Ow!","Gently!","My back!","Was that a wall?","Mama!","Who taught you to drive?"],D_={cast:["Mind the leg!","That cast cost more than my skis!","My toes are cold."],belly:["Seventy-two hot dogs. A record.","I think it moved.","Easy on the corners!"],hair:["Mind my hair, dear!","Forty years of hairspray, this.","Is it still up?"],thumb:["It throbs when you turn.","Do not touch the thumb.","Nail gun. Long story."],nose:["Can we go faster? I am getting married!","Does it look bad? Be honest.","She is going to kill me."]},_r=[["Sven","m","cast",34,[.98,.83,.74]],["Barry","m","belly",51,[.95,.78,.68]],["Rosa","f","hair",78,[.96,.82,.74]],["Hank","m","thumb",45,[.88,.7,.58]],["Kevin","m","nose",29,[.92,.76,.64]],["Doris","f","cast",71,[.97,.84,.76]],["Gary","m","thumb",38,[.78,.58,.44]],["Priya","f","belly",31,[.74,.55,.42]],["Nigel","m","nose",47,[.96,.8,.7]],["Wendy","f","hair",64,[.9,.74,.62]],["Mr Okafor","m","cast",56,[.45,.3,.22]],["Lou","f","thumb",27,[.85,.66,.52]],["Big Stan","m","belly",60,[.62,.44,.32]],["Mrs Chen","f","thumb",52,[.93,.8,.66]],["Clive","m","nose",41,[.84,.64,.5]]];function wp(i,t,e){let n=es(e,t.feature==="nose"?"groom":"gown"),s=t.sex?t.sex==="f":t.feature==="hair";Object.assign(n,{sex:s?"f":"m",skin:t.skin,quirk:"none",glasses:t.feature==="hair",beard:!1,hair:t.feature==="hair"?"beehive":s?"short":n.hair,outfit:t.feature==="nose"?"groom":"gown",build:t.feature==="belly"?.9:.5,age:t.age>60?.9:.3}),t.feature==="hair"&&(n.hairCol=7232074);let r=new vi(i,n);return jl(i,r,t.feature),r}var yr=class{constructor(t,e,n={}){if(this.L=t,this.M=e,this.mode=n.mode||"solo",this.events=[],this.t=0,this.time=0,this.state="intro",this.introT=0,this.timeScale=1,this.slow=0,this.stats={people:0,props:0,doors:0,flips:0,bumps:0},this.chaos={pts:0,chain:0,comboT:0,maxChain:0},this.panic=0,n.shift&&(this.L=t={...t,gags:[]},this.shift={clock:0,saved:0,last:null,job:null}),this.test=n.test||null,this.test?.patient&&!n.shift){let c=this.test.patient;this.L=t={...t,patient:c[0],sex:c[1],feature:c[2],age:c[3],skin:c[4]}}this.root=new Rt,this.floors=t.floors.map((c,u)=>lp(t,u,e)),this.floors.forEach((c,u)=>{c.group.visible=u===t.start.floor,this.root.add(c.group),c.dyn=[],c.people=[],c.staticCells=new Set,c.liftDoor=c.liftDoors[0]||null}),this.fi=t.start.floor,this.lift=t.lift?{...t.lift,car:1-t.start.floor,state:"idle",t:0,open:0,target:null,gagDone:!1,called:!1,ride:0}:null,this.lift&&t.floors.length<2&&(this.lift=null),this.goal=this.findCells(t.goalFloor,"G");let s=this.goal[Math.floor(this.goal.length/2)];if(this.goalCell=s,this.parPath=0,this.lift){let c=this.liftCell(),u=this.floors[this.fi].nav.path(t.start.x,t.start.z,c[0],c[1]),h=this.floors[t.goalFloor].nav.path(c[0],c[1],s[0],s[1]);u&&Zl(this.floors[this.fi],e,u.slice(0,-2),"Lifts"),h&&!this.shift&&Zl(this.floors[t.goalFloor],e,h,t.dest),this.parPath=(u?u.length:30)+(h?h.length:30)}else{let c=this.floors[0].nav.path(t.start.x,t.start.z,s[0],s[1]);c&&!this.shift&&Zl(this.floors[0],e,c,t.dest),this.parPath=c?c.length:40}this.par=Math.round(this.parPath*Ge/4.6+8+(this.lift?12:0)),this.floors.forEach((c,u)=>this.populate(c,u));{let c=this.floors.reduce((h,d)=>h+d.doors.length,0),u=this.floors.reduce((h,d)=>h+d.people.length,0);this.chaosPar=Math.max(1200,Math.round((c*130+u*70+this.par*25)/100)*100)}let[r,o]=_i(t.start.x,t.start.z),a=t.start.h*Math.PI/180;this.bed=new tc(r,o,a),this.bedObj=xu(e),this.root.add(this.bedObj),this.view=new vr(e,t),this.bedObj.add(this.view.g);let l=es(77,"porter");Object.assign(l,{sex:"m",height:1.86,build:.8,hair:"short",quirk:"moustache",beard:!1,glasses:!1,hairCol:2759700}),this.porter=new vi(e,l),this.porter.root.position.set(0,0,-1.62),this.bedObj.add(this.porter.root),this.porter.state="walk",this.pivot=new Rt,this.bedObj.add(this.pivot),this.makePatient(),this.setPatientLying(),this.showFull(!0),this.syncBed(0),this.nav={route:null,routeT:0,called:new Set,gagUsed:new Set,wrongT:0,stuckT:0,lastCall:-9,pending:[],arrow:0,next:null,liftCalled:!1,near:!1,hintI:0},this.pings=[],this.lastLine=-10,this.bubbles=[],this.wedding=this.floors.some(c=>c.weddingSet)?{triggered:!1}:null,this.eject=null,this.ejectCool=6,this.cam="intro",this.particles=[],this.shift&&this.shiftSetup(),this.say("nurse",this.introLine(),"intro")}introLine(){let t=this.L;return this.shift?`Night shift, Mo. ${t.patient} to ${t.dest} first. Go, go, go!`:`Right, ${t.patient} to ${t.dest}${this.lift?", upstairs":""}. I'll call the turns. Push, Mo!`}makePatient(){this.patient&&(this.pivot.remove(this.patient.root),Ni(this.patient.root)),this.patient=wp(this.M,this.L,this.L.id*13+5+(this.shift?this.shift.saved*31+7:0)),this.pivot.add(this.patient.root),this.patient.root.position.set(0,-.92*this.patient.s,0),this.patient.state="lie"}prewarmGroup(){let t=new Rt,e=new Set;for(let n of _r){let s=n[1]+n[2];if(e.has(s))continue;e.add(s);let r={...this.L,patient:n[0],sex:n[1],feature:n[2],age:n[3],skin:n[4]},o=new vr(this.M,r);t.add(o.g);let a=wp(this.M,r,e.size*31);a.pose(.016),t.add(a.root)}return t}addChaos(t,e,n,s){if(this.state!=="play")return;let r=this.chaos;r.chain=r.comboT>0?r.chain+1:1,r.comboT=3.2,r.maxChain=Math.max(r.maxChain,r.chain);let o=Math.min(5,1+(r.chain-1)*.5),a=Math.round(e*o/5)*5;r.pts+=a,this.panic=Math.min(1,this.panic+.22),this.emit("chaos",{kind:t,gain:a,mult:o,chain:r.chain,total:r.pts,x:n??this.bed.x,z:s??this.bed.z})}chaosStars(t){let e=this.chaosPar;return t>=e?3:t>=e*.5?2:t>=e*.15?1:0}shiftSetup(){let t=this.floors[0],e=this.L.floors[0].grid;this.shift.depts=[];for(let[r,o,a]of this.L.floors[0].labels||[]){if(/lift|floor|corridor/i.test(a))continue;let l=null;for(let c=-4;c<=4;c++)for(let u=-4;u<=4;u++){let h=Math.round(r+u),d=Math.round(o+c);if(!t.nav.pass[d*t.W+h])continue;let f=e[d]?.[h];if(f==="D"||f==="d")continue;let p=Math.hypot(h-r,d-o+.6);(!l||p<l[0])&&(l=[p,h,d])}l&&this.shift.depts.push({name:a,cell:[l[1],l[2]]})}let n=new W(new tn(.95,.95,4.5,40,1,!0),new fn({color:4063134,transparent:!0,opacity:.22,side:fe,depthWrite:!1,blending:ui}));n.position.y=2.25;let s=new W(new _s(.75,1,48),new fn({color:4063134,transparent:!0,opacity:.8,depthWrite:!1,blending:ui}));s.rotation.x=-Math.PI/2,s.position.y=.03,this.beacon=new Rt,this.beacon.add(n,s),this.root.add(this.beacon),this.shiftJob(!0)}shiftJob(t){let e=this.shift,n=this.floors[0],s=this.bed,r=Math.floor(s.x/Ge),o=Math.floor(s.z/Ge),a=e.depts.filter(g=>g!==e.last).map(g=>({d:g,p:n.nav.path(r,o,g.cell[0],g.cell[1])})).filter(g=>g.p),l=a.filter(g=>g.p.length>=16),c=l.length?l:a.sort((g,m)=>m.p.length-g.p.length).slice(0,1),u=c[Math.random()*c.length|0];e.last=u.d;let h=_r[Math.random()*_r.length|0];Object.assign(this.L,{patient:h[0],sex:h[1],feature:h[2],age:h[3],skin:h[4],dest:u.d.name});let d=Math.round((u.p.length*Ge/4.2+6)*Math.max(.6,1-e.saved*.035));e.clock=t?d+14:e.clock+d,e.job={add:d,cells:u.p.length},this.goalCell=u.d.cell,this.goal=[u.d.cell];let[f,p]=_i(u.d.cell[0],u.d.cell[1]);if(this.beacon.position.set(f,0,p),this.view){let g=this.view.g.visible;this.bedObj.remove(this.view.g),Ni(this.view.g),this.view=new vr(this.M,this.L),this.view.g.visible=g,this.bedObj.add(this.view.g)}if(this.patient){let g=this.pivot.visible;this.makePatient(),this.setPatientLying(),this.pivot.visible=g}let x=this.nav;x&&(x.route=null,x.routeT=0,x.called.clear(),x.near=!1),t||this.emit("newjob",{patient:h[0],dest:u.d.name,add:d})}shiftDeliver(){let t=this.shift;t.saved++,this.stats.saved=t.saved;for(let n=0;n<50;n++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4);let e=this.L.patient;this.emit("deliver",{saved:t.saved,patient:e}),this.shiftJob(!1),this.say("nurse",[`${e} delivered! Next, ${this.L.patient} to ${this.L.dest}!`,`Done! Now ${this.L.patient}, ${this.L.dest}, quick!`,`Lovely. ${this.L.patient} needs ${this.L.dest}. Go!`][Math.random()*3|0],"line")}shiftOver(){let t=this.shift;this.state="finish",this.finT=0;let e=t.saved*1e3+this.chaos.pts;this.result={shift:!0,saved:t.saved,chaos:this.chaos.pts,maxChain:this.chaos.maxChain,score:e,time:this.time,stats:{...this.stats}},this.emit("finish",this.result),this.say("nurse",t.saved?`That's the shift! ${t.saved} patient${t.saved>1?"s":""} delivered. Tea?`:"That's the shift. Nobody delivered. Tea anyway?","finish")}findCells(t,e){let n=[];return this.L.floors[t].grid.forEach((s,r)=>s.forEach((o,a)=>o===e&&n.push([a,r]))),n}liftCell(){let t=this.lift;return[Math.round((t.x0+t.x1)/2),Math.round((t.z0+t.z1)/2)]}emit(t,e={}){this.events.push({type:t,...e})}say(t,e,n="line",s={}){this.emit("say",{who:t,text:e,kind:n,...s})}populate(t,e){let n=this.M,s=this.L.floors[e].grid,r=Ie(this.L.id*100+e*7+1),o=(c,u)=>{for(let[h,d]of[[0,-1],[1,0],[0,1],[-1,0]])if(Mn(t.at(c+h,u+d)))return[h,d];return null},a=(c,u)=>{let h=o(c,u);return h?Math.atan2(-h[0],-h[1]):r()*Math.PI*2},l=null;for(let c=0;c<t.H;c++)for(let u=0;u<t.W;u++)s[c][u]==="A"&&(l=[u,c]);for(let c=0;c<t.H;c++)for(let u=0;u<t.W;u++){let h=s[c][u],[d,f]=_i(u,c);if(L_[h]){let p,x=o(u,c);switch(h){case"B":p=Zh(n);break;case"V":p=Kh(n);break;case"Q":p=Qh(n,Ge);break;case"b":p=jh(n,xu),this.addWardPatient(p,r);break;case"X":p=eu(n);break;case"E":p=nu(n);break;case"A":p=iu(n);break;case"M":p=tu(n);break}h!=="b"&&(p=Be(p)),p.rotation.y=h==="A"?0:a(u,c),h==="b"&&x&&(p.rotation.y=Math.atan2(-x[0],-x[1]));let g=0,m=0;if(x&&"VMb".includes(h)){let y=h==="b"?.35:.25;g=x[0]*y,m=x[1]*y}p.position.set(d+g,0,f+m),t.group.add(p),h!=="A"&&t.staticCells.add(u+","+c),h==="A"&&(t.weddingSet=!0)}else if(Ep[h]){let[p,x,g,m,y]=Ep[h],_=h==="C"?Jh(n,[[60,110,170],[200,90,60],[70,150,120]][(u+c)%3]):ru[p](n,u*7+c|0);_.rotation.y=l&&h==="c"?Math.atan2(l[0]-u,l[1]-c):a(u,c)+(h==="P"?r()*6:0),_=Be(_),_.position.set(d,0,f),t.group.add(_);let v=new ec(_,d,f,x,{topple:m,light:g,lieH:y??(h==="P"?.25:x)});if(t.dyn.push(v),h==="c"&&r()<.55){let w=this.addPerson(t,e,u,c,"guest","sit",r);w.yaw=_.rotation.y,w.chair=v,w.p.root.position.set(d,0,f)}}else if(h==="N"||h==="n"){let p=["scrubs","scrubs","doctor","visitor","visitor","gown","porter"][r()*7|0],x=this.addPerson(t,e,u,c,p,h==="N"?"walk":r()<.5?"talk":"idle",r);x.yaw=r()*6.28}else if(h==="g"){let p=l&&Math.abs(u-l[0])<=1&&Math.abs(c-l[1])<=1,x="guest",g="idle";if(p){let y=u<l[0];x=this.L.feature==="nose"?y?"bride":"guest":y?"bride":"groom"}let m=this.addPerson(t,e,u,c,x,g,r);m.yaw=l?Math.atan2(l[0]-u,l[1]+3-c):0,p&&(m.yaw=Math.atan2(l[0]-u,1e-4),m.couple=!0)}}if(l){let[c,u]=l,h=this.addPerson(t,e,c,u,"doctor","talk",r);h.p.look.outfit="priest",h.yaw=0,h.priest=!0,h.x+=0,h.z-=.35}}addWardPatient(t,e){let n=es(e()*1e6|0,"gown"),s=new vi(this.M,n);s.state="lie",s.root.rotation.x=-Math.PI/2,s.root.position.set(0,ee.deck+.22,.95),t.add(s.root),s.pose(.016),t.userData.sleeper=s}addPerson(t,e,n,s,r,o,a){let l=es(a()*1e6|0,r==="bride"||r==="groom"?"guest":r);r==="bride"&&Object.assign(l,{sex:"f",outfit:"bride",hair:"bun"}),r==="groom"&&Object.assign(l,{sex:"m",outfit:"groom",hair:"short"});let c=new vi(this.M,l);c.world=t.at,t.group.add(c.root);let[u,h]=_i(n,s),d={p:c,x:u,z:h,yaw:0,home:[n,s],base:o,path:null,pi:0,dodge:0,dodgeDir:[0,0],cool:0,fi:e,wait:a()*3,role:r,bubbleT:0};return c.state=o,t.people.push(d),d}setPatientLying(){this.pivot.position.set(0,ee.deck+.3,-.05),this.pivot.rotation.set(-Math.PI/2,0,0),this.patient.state="lie",this.patient.pose(.016)}showFull(t){this.pivot.visible=t,this.view.g.visible=!t}get F(){return this.floors[this.fi]}solidFn(t){let e=this.floors[t],n=this.lift;return(s,r)=>{let o=e.at(s,r);if(Mn(o))return 1;if(e.staticCells.has(s+","+r))return 2;if(o==="l"){let a=e.liftDoor;if(!a||a.open<.85)return 1}return o==="L"&&n&&n.car!==t?1:0}}update(t,e){this.events.length=0,t=Math.min(t,.05);let n=this.slow>0?this.eject?.45:.28:1;this.slow-=t,this.timeScale=bn(this.timeScale,n,this.slow>0?18:5,t);let s=t*this.timeScale;if(this.t+=s,this.state==="intro"&&(this.introT+=t,this.introT>3.4&&(this.state="go",this.showFull(!1),this.cam="fp",this.emit("go"))),this.state==="play"&&(this.time+=s,this.chaos.comboT>0&&(this.chaos.comboT-=s)<=0&&(this.emit("comboEnd",{chain:this.chaos.chain}),this.chaos.chain=0),this.panic=Math.max(0,this.panic-s*.06)),this.shift&&this.state==="play"&&(this.test?.freeze||(this.shift.clock-=s),this.shift.clock<=0&&(this.shift.clock=0,this.shiftOver())),this.beacon){let d=.5+.5*Math.sin(this.t*4);this.beacon.children[0].material.opacity=.3+d*.25,this.beacon.children[1].scale.setScalar(1+d*.12),this.beacon.visible=this.fi===0}this.state==="go"&&(this.state="play");let r=this.state==="play"&&!this.eject&&!(this.lift&&this.lift.ride>0),o=0,a=0,l=!1;r&&(o=e.thr||0,a=e.steer||0,l=!!e.sprint),this.state==="finish"&&(o=0);let c=this.bed,u=[c.vx,c.vz],h=c.speed();c.drive(s,o,a,l),this.collideBed(s,u),this.updateDoors(s),this.updateLift(s,e),this.updatePeople(s);for(let d of this.floors)for(let f of d.dyn)f.step(s,this.solidFn(this.floors.indexOf(d)));if(this.updateEject(s),this.updateParticles(s),this.syncBed(s),this.shift){if(this.state==="play"){let[d,f]=_i(this.goalCell[0],this.goalCell[1]);Math.hypot(c.x-d,c.z-f)<Ge*1.25&&this.shiftDeliver()}}else if(this.state==="play"&&this.fi===this.L.goalFloor){let d=Math.floor(c.x/Ge),f=Math.floor(c.z/Ge);this.L.floors[this.fi].grid[f]?.[d]==="G"&&this.finish()}return this.state==="finish"&&(this.finT+=t,c.vx*=Math.exp(-3*s),c.vz*=Math.exp(-3*s),c.w*=Math.exp(-4*s)),this.state==="play"&&this.mode==="solo"&&this.navigatorAI(s),this.state==="play"&&this.navigatorTrack(s),this.patientChatter(s),this.pings=this.pings.filter(d=>(d.t+=t)<6),this.events}finish(){this.state="finish",this.finT=0;let t=this.time<=this.par?3:this.time<=this.par*1.4?2:1;this.result={time:this.time,par:this.par,stars:t,stats:{...this.stats},chaos:this.chaos.pts,chaosPar:this.chaosPar,chaosStars:this.chaosStars(this.chaos.pts),maxChain:this.chaos.maxChain},this.emit("finish",this.result),this.say("nurse",this.L.feature==="nose"?"Made it! Go get married, Kevin!":`${this.L.dest}! We made it. Lovely driving.`,"finish"),this.wedding&&this.fi===this.L.goalFloor&&this.L.feature==="nose"&&this.weddingCheer();for(let e=0;e<90;e++)this.spawn("confetti",this.bed.x,2.6,this.bed.z,(Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4)}collideBed(t,e){let n=this.bed,s=this.solidFn(this.fi),r=0,o=null,a=0,l=Math.sign(n.speed()||1);for(let h=0;h<2;h++)for(let d=0;d<3;d++){let[f,p]=n.circle(d);for(let x of nc(f,p,Do,s)){n.x+=x[2]*x[4]*.9,n.z+=x[3]*x[4]*.9;let g=n.impulse(x[0],x[1],x[2],x[3],.28,.25);if(g>r){r=g,o=[x[2],x[3]];let[m,y]=n.fwd();a=-(m*x[2]+y*x[3])*l}}}r>1.2&&(this.stats.bumps++,this.emit("bump",{power:r}),this.panic=Math.min(1,this.panic+.1),this.view.wob.v+=r*.6,this.view.scare=1,r>2.5&&this.t-this.lastLine>3&&this.say("patient",Sp[Math.random()*Sp.length|0],"ouch"),r>4.6&&a>.75&&this.ejectCool<=0&&!this.eject&&this.state==="play"&&this.startEject(r)),this.ejectCool-=t;let c=this.F;for(let h of c.dyn)for(let d=0;d<3;d++){let[f,p]=n.circle(d),x=h.x-f,g=h.z-p,m=Math.hypot(x,g),y=Do+h.r*.8;if(m<y&&h.y<1){let _=x/(m||1),v=g/(m||1),w=n.vx*_+n.vz*v,b=Math.hypot(n.vx,n.vz);w>.6&&h.cool!==!0&&(h.hit(n.vx,n.vz,b),h.hits===1&&(this.stats.props++,this.addChaos("prop",40+Math.min(60,b*8),h.x,h.z)),this.emit("crash",{power:b,x:h.x,z:h.z,light:h.light}),n.vx*=.93,n.vz*=.93,b>3&&this.spawnBurst("paper",h.x,1,h.z,6),this.view.wob.v+=2),h.x=f+_*y,h.z=p+v*y,h.apply(),h.asleep=!1;for(let A of c.people)A.chair===h&&!A.p.rag&&b>1.5&&(this.knockPerson(A,n.vx,n.vz,b),A.chair=null)}}let u=[0,1,2].map(h=>{let[d,f]=n.circle(h);return[d,f,Do*.92]});for(let h of c.doors){let d=bp(h,t,u,[n.vx,n.vz]);if(d.hit&&(n.vx*=Math.exp(-1.2*t),n.vz*=Math.exp(-1.2*t)),d.burst){this.stats.doors++,this.addChaos("door",150),h.burstT=this.t,this.slow=.75,this.emit("burst",{power:Math.hypot(n.vx,n.vz)});let f=h.axisZ?(h.a0+h.a1)/2:h.line,p=h.axisZ?h.line:(h.a0+h.a1)/2;this.spawnBurst("paper",f,1.6,p,46,[n.vx,n.vz]),n.vx*=.9,n.vz*=.9,this.view.scare=1}else d.hit&&d.closedBefore&&Math.hypot(n.vx,n.vz)>.8&&this.emit("doorpush",{})}if(this.L.feature==="hair"&&Math.abs(n.speed())>1){let[h,d]=this.eyeWorld(),f=c.at(Math.floor(h/Ge),Math.floor(d/Ge));(f==="D"||f==="d"||f==="l")&&this.t-(this.scrapeT||-9)>.9&&(this.scrapeT=this.t,this.emit("scrape"),this.t-(this.scrapeChaosT??-9)>2.5&&(this.scrapeChaosT=this.t,this.addChaos("scrape",60)),this.spawnBurst("hair",h,2.3,d,14),Math.random()<.6&&this.say("patient",["My hair!","Duck, Rosa, duck!","That was the doorframe, dear."][Math.random()*3|0],"ouch"))}}eyeWorld(){let[t,e]=this.bed.fwd();return[this.bed.x+t*ee.eye[2],this.bed.z+e*ee.eye[2]]}knockPerson(t,e,n,s){let r=t.p;r.rag||r.getup||(r.root.updateMatrixWorld(!0),r.startRagdoll(e*.9+(Math.random()-.5),2.2+s*.45,n*.9+(Math.random()-.5),1.2+s*.3),this.stats.people++,this.emit("hitPerson",{power:s,x:t.x,z:t.z}),this.addChaos("person",250,t.x,t.z),this.view.scare=1,t.knocked=!0)}updatePeople(t){let e=this.bed,n=this.F,[s,r]=e.fwd(),o=e.speed();for(let l of n.people){let c=l.p;if(c.rag||c.getup){c.pose(t),c.recovered&&(c.recovered=!1,l.x=c.x,l.z=c.z,l.yaw=c.yaw,l.cool=2.5,l.path=null,c.state=l.base==="sit"?"idle":l.base,l.base==="sit"&&(l.base="idle"),this.bubble(l,["Unbelievable.","Who drives like that?!","I was SITTING.","My hip!"][Math.random()*4|0]));continue}let u=l.x-e.x,h=l.z-e.z,d=u*s+h*r,f=u*r*-1+h*s,p=Math.hypot(u,h);for(let y=0;y<3;y++){let[_,v]=e.circle(y),w=l.x-_,b=l.z-v,A=Math.hypot(w,b),I=Do+.28;if(A<I){let M=Math.hypot(e.vx,e.vz);if(M>2.1&&l.base!=="sit"){this.knockPerson(l,e.vx,e.vz,M);break}l.x=_+w/(A||1)*I,l.z=v+b/(A||1)*I,M>.8&&l.cool<=0&&(l.cool=2,this.bubble(l,ic[Math.random()*ic.length|0]),this.emit("nudge"))}}if(c.rag)continue;if(l.cool-=t,l.bubbleT-=t,l.base!=="sit"&&!l.couple&&!l.priest&&o>1.6&&d>.5&&d<3+o*.9&&Math.abs(f)<1.4&&l.dodge<=0){let y=f>=0?1:-1;l.dodge=.9,l.dodgeDir=[r*-1*y*-1,s*y],l.dodgeDir=[-r*y,s*y],l.cool<=0&&(l.cool=3,this.bubble(l,ic[Math.random()*ic.length|0]),this.emit("shout",{x:l.x,z:l.z})),c.state="dodge"}(l.couple||l.priest||l.base==="sit"||l.base==="idle")&&p<4&&o>1.2&&l.cool<=0&&!this.wedding?.triggered&&(c.state=l.base==="sit"?"sit":"gasp",l.gaspT=1.2);let x=0,g=0;if(l.dodge>0)l.dodge-=t,x=l.dodgeDir[0]*2.6,g=l.dodgeDir[1]*2.6,l.dodge<=0&&(c.state=l.base);else if(l.base==="walk")if(!l.path||l.pi>=l.path.length){if(l.wait-=t,c.state="idle",l.wait<=0){let y=this.randomCellNear(n,l.home,9),_=Math.floor(l.x/Ge),v=Math.floor(l.z/Ge);l.path=y?n.nav.path(_,v,y[0],y[1]):null,l.pi=1,l.wait=1+Math.random()*3}}else{let[y,_]=_i(...l.path[l.pi]),v=y-l.x,w=_-l.z,b=Math.hypot(v,w);b<.25?l.pi++:(x=v/b*1.25,g=w/b*1.25),c.state="walk"}else l.gaspT>0&&(l.gaspT-=t,l.gaspT<=0&&(c.state=l.base==="sit"?"sit":l.couple||l.priest?"idle":l.base));if(x||g){let y=l.x+x*t,_=l.z+g*t,v=this.solidFn(this.fi);l.x=y,l.z=_;for(let w of nc(l.x,l.z,.28,v))l.x+=w[2]*w[4],l.z+=w[3]*w[4];l.yaw=ji(l.yaw+ji(Math.atan2(x,g)-l.yaw)*Math.min(1,t*8)),c.speed=Math.hypot(x,g)}else c.speed=0;let m=p<7?ji(Math.atan2(e.x-l.x,e.z-l.z)-l.yaw):0;l.headYaw=bn(l.headYaw||0,ye(m,-1.2,1.2),6,t),c.headYaw=l.headYaw,l.base==="sit"&&c.state!=="gasp"&&(c.state="sit"),c.root.position.set(l.x,0,l.z),c.root.rotation.set(0,l.yaw,0),p<30&&c.pose(t)}this.porter.speed=Math.abs(o),this.porter.state=Math.abs(o)>.2?"walk":"idle",this.porter.pose(t);let a=this.porter.J;a.shL.rotation.x=a.shR.rotation.x=-1.3,a.elL.rotation.x=a.elR.rotation.x=-.35,a.shL.rotation.z=.25,a.shR.rotation.z=-.25,a.spine.rotation.x=.18+Math.min(.25,Math.abs(o)*.04),this.cam!=="fp"&&(this.eject||this.patient.pose(t))}randomCellNear(t,[e,n],s){for(let r=0;r<12;r++){let o=e+Math.round((Math.random()-.5)*2*s),a=n+Math.round((Math.random()-.5)*2*s);if(o>0&&a>0&&o<t.W&&a<t.H&&t.nav.pass[a*t.W+o]&&t.nav.dist[a*t.W+o]>=1&&!"DdlL".includes(t.at(o,a)))return[o,a]}return null}bubble(t,e){t.bubbleT>0||(t.bubbleT=2.2,this.emit("bubble",{who:t,text:e}))}updateDoors(t){}openDoor(t){t.hold=4.5,this.emit("dooropen")}updateLift(t,e){let n=this.lift;if(!n)return;let s=this.bed,r=p=>this.floors[p].liftDoor;n.t+=t;let o=this.liftCell(),[a,l]=_i(o[0],o[1]),c=r(this.fi),u=c?c.axisZ?[(c.a0+c.a1)/2,c.line]:[c.line,(c.a0+c.a1)/2]:[a,l],h=Math.hypot(s.x-u[0],s.z-u[1]),d=this.fi;n.state==="idle"&&n.car!==this.fi&&this.fi!==this.L.goalFloor&&(this.mode==="solo"&&h<9||h<2.4||n.called)&&this.callLift();let f=()=>{let p=n.x0*Ge+.15,x=(n.x1+1)*Ge-.15,g=n.z0*Ge+.15,m=(n.z1+1)*Ge-.15;for(let y=0;y<3;y++){let[_,v]=s.circle(y);if(_<p||_>x||v<g||v>m)return!1}return!0};switch(n.state){case"moving":n.t>3&&(n.car=n.target,n.state="opening",n.t=0,this.emit("ding"));break;case"opening":n.open=Math.min(1,n.t/1.1),n.open>=1&&(n.state="open",n.t=0);break;case"open":{if(!n.gagDone&&n.car===this.fi&&h<4.5&&h>1.6&&Math.abs(s.speed())>.8){n.gagDone=!0,n.state="closing",n.t=0,n.reopen=!0,this.say("nurse","Hold the lift! HOLD THE LIFT!","gag"),this.emit("liftgag");break}if(n.car===this.fi&&f()&&this.fi!==this.L.goalFloor&&n.t>.6){n.state="closing",n.t=0,n.ride=1,this.emit("liftride"),this.say("nurse","In! Floor two, please.","line");break}n.t>7&&!f()&&(n.state="closing",n.t=0);break}case"closing":{if(n.open=Math.max(0,1-n.t/1),n.ride===0&&c&&n.car===this.fi&&h<1.25&&n.open>.05){n.state="opening",n.t=n.open*1.1,this.emit("bonk");break}n.open<=0&&(n.ride?(n.state="riding",n.t=0,this.emit("liftmove")):n.reopen?(n.reopen=!1,n.state="reopenWait",n.t=0):n.state="idle");break}case"reopenWait":n.t>2.2&&(n.state="opening",n.t=0,this.emit("ding"),this.say("nurse","Phew. Thank you, lift.","line"));break;case"riding":{if(n.t>2.6){let p=this.L.goalFloor;this.floors[this.fi].group.visible=!1,this.fi=p,this.floors[p].group.visible=!0,n.car=p,n.ride=0,n.state="opening",n.t=0,this.emit("ding"),this.emit("arrive",{floor:p}),this.nav.route=null,this.nav.called.clear(),this.say("nurse","Floor two! Out, out, out!","line")}break}}this.floors.forEach((p,x)=>{let g=p.liftDoor;if(!g)return;let m=n.car===x&&(n.state==="opening"||n.state==="open"||n.state==="closing")?n.open:0;$h(g,m),g.ind.material.emissiveIntensity=n.car===x?2.5:n.state==="moving"?1.2+Math.sin(this.t*8):.3})}callLift(){let t=this.lift;if(t){if(t.car===this.fi&&t.state==="idle"){t.state="opening",t.t=0,this.emit("ding");return}t.state==="idle"&&t.car!==this.fi&&(t.state="moving",t.t=0,t.target=this.fi,this.emit("liftcall"),this.mode==="solo"&&this.say("nurse","I've pressed the button. Lifts are straight ahead!","line")),t.called=!1}}startEject(t){this.eject={t:0,T:1.5,h:1.3+Math.min(1,t/8)*.8},this.ejectCool=9,this.stats.flips++,this.slow=2.2,this.addChaos("flip",400),this.showFull(!0),this.cam="eject",this.patient.state="flail",this.emit("eject"),this.say("patient",["Wheeeee!","AAAAAH!","Not the leg!","Wahey!"][Math.random()*4|0],"ouch")}updateEject(t){let e=this.eject;if(!e)return;e.t+=t;let n=Math.min(1,e.t/e.T),s=4*e.h*n*(1-n);this.pivot.position.set(0,ee.deck+.3+s,-.05);let r=2*Math.PI*(n<.08?0:Math.min(1,(n-.08)/.85))**1.1;this.pivot.rotation.set(-Math.PI/2+r,0,Math.sin(n*Math.PI)*.4),this.patient.state=n<.9?"flail":"lie",this.patient.pose(t),n>=1&&(this.eject=null,this.setPatientLying(),this.showFull(!1),this.cam="fp",this.emit("land"),this.addChaos("land",200),this.view.wob.v+=6,this.say("nurse",`${this.L.patient} sticks the landing! Keep going!`,"line"),this.slow=0)}spawn(t,e,n,s,r,o,a){this.particles.length>400||this.particles.push({kind:t,x:e,y:n,z:s,vx:r,vy:o,vz:a,life:t==="confetti"?7:6,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,sp:(Math.random()-.5)*12,c:Math.random()*6|0})}spawnBurst(t,e,n,s,r,o=[0,0]){for(let a=0;a<r;a++)this.spawn(t,e+(Math.random()-.5)*.8,n+Math.random()*.6,s+(Math.random()-.5)*.8,o[0]*(.4+Math.random()*.8)+(Math.random()-.5)*5,1+Math.random()*4,o[1]*(.4+Math.random()*.8)+(Math.random()-.5)*5)}updateParticles(t){for(let e of this.particles){let n=e.kind==="hair"?1.5:2.6;e.vx*=Math.exp(-n*t),e.vz*=Math.exp(-n*t),e.y>.01?(e.vy-=9.8*t*(e.kind==="hair"?.6:.16),e.vy*=Math.exp(-1.2*t),e.vx+=Math.sin(this.t*3+e.rx)*t*1.5,e.rx+=e.sp*t,e.ry+=e.sp*.7*t):(e.vx=e.vz=e.vy=0,e.y=.005,e.rx=Math.PI/2,e.ry=0),e.x+=e.vx*t,e.y=Math.max(.005,e.y+e.vy*t),e.z+=e.vz*t,e.life-=t}this.particles=this.particles.filter(e=>e.life>0)}weddingTrigger(){if(!(!this.wedding||this.wedding.triggered)){this.wedding.triggered=!0,this.emit("wedding");for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest)&&(t.p.state="gasp",t.gaspT=1.4);this.say("nurse","Wrong room! WRONG ROOM! Sorry! Congratulations!","gag"),setTimeout?.call,this.weddingCheerAt=this.t+1.6}}weddingCheer(){for(let t of this.F.people)!t.p.rag&&(t.role==="guest"||t.couple||t.priest||t.role==="bride"||t.role==="groom")&&(t.p.state="cheer",t.base=t.base==="sit"?"sit":"cheer");this.emit("cheer")}target(){return this.fi!==this.L.goalFloor&&this.lift?this.liftCell():this.goalCell}navigatorTrack(t){let e=this.nav,n=this.bed,s=this.F;e.routeT-=t;let r=Math.floor(n.x/Ge),o=Math.floor(n.z/Ge);if(e.routeT<=0||!e.route){e.routeT=.35;let[p,x]=this.target(),g=r,m=o;if(!s.nav.pass[m*s.W+g]){let y=null;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++)if(s.nav.pass[(o+_)*s.W+r+v]){let w=Math.hypot(v,_);(!y||w<y[0])&&(y=[w,r+v,o+_])}y&&(g=y[1],m=y[2])}e.route=s.nav.path(g,m,p,x)}let a=e.route;if(!a||a.length<2){e.next=null;return}let l=Math.min(a.length-1,3),[c,u]=_i(a[l][0],a[l][1]),[h,d]=n.fwd(),f=ji(Math.atan2(c-n.x,-(u-n.z))-n.h);e.arrow=f,e.next=[c,u],e.distLeft=a.length*Ge,this.wedding&&!this.wedding.triggered&&this.fi!==void 0&&this.L.floors[this.fi].grid[o]?.[r]===","&&this.F.weddingSet&&this.nearArch(r,o)&&this.weddingTrigger(),this.weddingCheerAt&&this.t>this.weddingCheerAt&&(this.weddingCheerAt=0,this.weddingCheer())}nearArch(t,e){let n=this.L.floors[this.fi].grid;for(let s=-9;s<=9;s++)for(let r=-9;r<=9;r++)if(n[e+s]?.[t+r]==="A")return!0;return!1}navigatorAI(t){let e=this.nav,n=this.bed,s=e.route;if(!s)return;let[r,o]=n.fwd(),a=n.speed(),l=$l(s),c=null;for(let h=1;h<l.length-1;h++){let d=l[h],f=l[h+1],[p,x]=_i(d[0],d[1]),g=Math.hypot(p-n.x,x-n.z);if(g>9)break;let m=f[0]-d[0],y=f[1]-d[1],_=Math.hypot(m,y)||1,v=r*(y/_)-o*(m/_);if(!(r*m/_+o*y/_>.6)&&!(g<1.2)){c={key:d[0]+","+d[1]+","+this.fi,dir:v>0?"right":"left",d:g,c:d};break}}if(c&&!e.called.has(c.key)&&c.d<3.4+Math.max(0,a)*1.25){e.called.add(c.key),e.calls=(e.calls||0)+1;let h=(this.L.gags||[]).some(g=>g.floor===this.fi&&Math.hypot(g.x-c.c[0],g.z-c.c[1])<6),d=ye(Math.max(0,a)/7,0,1),f=.14+this.panic*.32+d*.16+(this.shift?Math.min(.15,this.shift.saved*.03):0)+(h?.45:0);!e.mixes&&e.calls>=3&&(f+=.25*(e.calls-2));let p=this.t-(e.lastMix??-99)>6&&c.d>2.2,x=this.test;x&&(x.mix==="off"&&(f=0),x.mix==="always"&&(f=1,p=this.t-(e.lastMix??-99)>1.6&&c.d>2.2),x.forceMix&&c.d>2.2&&(x.forceMix=!1,f=1,p=!0)),p&&Math.random()<(x&&f>=1?1:Math.min(.85,f))?this.mixup(c):this.navCall(c.dir,!1,c.d)}for(let h of e.pending)h.t-=t;let u=e.pending.filter(h=>h.t<=0);if(e.pending=e.pending.filter(h=>h.t>0),u.forEach(h=>h.fn()),s.length>2){let[h,d]=_i(s[Math.min(2,s.length-1)][0],s[Math.min(2,s.length-1)][1]),f=h-n.x,p=d-n.z,x=Math.hypot(f,p)||1,g=(f*r+p*o)/x;e.wrongT=g<-.2&&a>.5?e.wrongT+t:0,e.wrongT>1.4&&this.t-e.lastCall>3&&(e.lastCall=this.t,e.wrongT=0,this.say("nurse",["Wrong way! Turn round!","Other way, Mo!","Where are you going?!"][Math.random()*3|0],"line"))}e.stuckT=Math.abs(a)<.25&&this.state==="play"?e.stuckT+t:0,e.stuckT>4&&this.t-e.lastCall>4&&(e.lastCall=this.t,e.stuckT=0,this.say("nurse","Back up a little and turn, love.","line")),e.distLeft<9&&!e.near&&this.fi===this.L.goalFloor&&(e.near=!0,this.say("nurse",`There's ${this.L.dest}! In you go!`,"line"))}mixup(t){let e=this.nav;e.mixes=(e.mixes||0)+1,e.lastMix=this.t;let n=t.dir==="left"?"right":"left",s=["Erm\u2026 go\u2026","Ooh, it's\u2026 ","Hang on, it's\u2026","Wait, wait\u2026"][Math.random()*4|0];this.say("nurse",s,"tell"),this.emit("tell"),e.pending.push({t:.42,fn:()=>this.navCall(n,!0)});let r=[`No! MY ${n}! YOUR ${t.dir.toUpperCase()}!`,`${t.dir.toUpperCase()}! The other ${t.dir}! Sorry!`,`Not that ${n}! ${t.dir.toUpperCase()}!`,`Oh, my other ${t.dir}! ${t.dir.toUpperCase()}!`][Math.random()*4|0];e.pending.push({t:1.25,fn:()=>{this.say("nurse",r,"gag",{dir:t.dir}),this.emit("call",{dir:t.dir,gag:!0})}})}navCall(t,e=!1,n=4){let s={left:["LEFT!","Left here!","Hard left!","Left, left, left!"],right:["RIGHT!","Right here!","Hard right!","Right, right!"],straight:["Straight on!","Keep going!"],stop:["STOP!","Brakes!"]}[t],r=e?t==="left"?"LEFT!":"RIGHT!":s[Math.random()*s.length|0];this.nav.lastCall=this.t,this.say("nurse",r,"call",{dir:t}),this.emit("call",{dir:t,gag:e})}ping(t,e){this.pings.push({x:t,z:e,t:0,fi:this.fi}),this.emit("ping")}patientChatter(t){if(this.chatT=(this.chatT??9)-t,this.chatT<=0&&this.state==="play"){this.chatT=14+Math.random()*10;let e=D_[this.L.feature];this.say("patient",e[Math.random()*e.length|0],"chat")}}syncBed(t){let e=this.bed,n=this.bedObj;n.position.set(e.x,0,e.z),n.rotation.set(0,Math.PI-e.h,0);let s=e.speed(),[r,o]=e.right(),a=e.vx*r+e.vz*o;for(let h of n.userData.casters){let d=Math.atan2(-a-e.w*h.piv.position.z,Math.abs(s)>.05?s:.05)*.9;h.yaw=bn(h.yaw,Math.abs(s)+Math.abs(a)>.1?d:h.yaw,8,t),h.piv.rotation.y=-h.yaw,h.wh.rotation.x+=s*t/.075}let l=n.userData.iv;l&&(this.ivA=this.ivA||0,this.ivV=(this.ivV||0)+(-this.ivA*30-this.ivV*2)*t-(s-(this.lastSp??s))*.8,this.ivA+=this.ivV*t,l.rotation.x=this.ivA,l.rotation.z=e.w*.15);let c=t>0?(s-(this.lastSp??s))/t:0;this.lastSp=s,this.accel=c,this.view.scare=Math.max(0,(this.view.scare||0)-t*.8);let u=Math.max(this.view.scare,ye((Math.abs(s)-4)/3,0,1),ye(Math.abs(e.w)-1.2,0,1));this.view.update(t,{speed:s,lat:a+e.w*s*.3,bump:0,scared:u,speedDelta:c*t})}};function vu(i,t){let e=i.ap||(i.ap={stuck:0,rev:0}),n=i.nav,s=i.bed.speed();if(e.rev>0)return e.rev-=t,{thr:-1,steer:-Math.sign(n.arrow||1)};let r=n.arrow||0;return e.stuck=Math.abs(s)<.3&&i.state==="play"&&!(i.lift&&(i.lift.ride||i.lift.state==="moving"||i.lift.state==="opening"||i.lift.state==="reopenWait"))?e.stuck+t:0,e.stuck>1.6&&(e.stuck=0,e.rev=.9),{thr:i.lift&&i.fi!==i.L.goalFloor&&i.lift.car!==i.fi&&(n.distLeft??99)<7?0:Math.abs(r)<.5?1:Math.abs(r)<1.2?.45:.1,steer:Math.max(-1,Math.min(1,r*2.4)),sprint:!1}}var Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U_=new bs(-1,1,1,-1,0,1),_u=class extends ve{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}},N_=new _u,ns=class{constructor(t){this._mesh=new W(N_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,U_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var br=class extends Dn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ui.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ns(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Uo=class extends Dn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sc=class extends Dn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var rc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new br(Mr),this.copyPass.material.blending=Kn,this.clock=new yo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uo!==void 0&&(o instanceof Uo?n=!0:o instanceof sc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oc=class extends Dn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Tp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Er=class i extends Dn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,o,{type:mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Xe(r,o,{type:mn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Xe(r,o,{type:mn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Tp;this.highPassUniforms=Ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ui.clone(Mr.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,blending:ui,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new fn,this._fsQuad=new ns(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Er.BlurDirectionX=new at(1,0);Er.BlurDirectionY=new at(0,1);var No={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ac=class extends Dn{constructor(){super(),this.uniforms=Ui.clone(No.uniforms),this.material=new xo({name:No.name,uniforms:this.uniforms,vertexShader:No.vertexShader,fragmentShader:No.fragmentShader}),this._fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Li?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lc=class extends li{constructor(){super();let t=new Me;t.deleteAttribute("uv");let e=new te({side:qe}),n=new te,s=new Ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new W(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new an(t,n,6),a=new Re;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new W(t,Sr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new W(t,Sr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new W(t,Sr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new W(t,Sr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new W(t,Sr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new W(t,Sr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Sr(i){return new vo({color:0,emissive:16777215,emissiveIntensity:i})}var F_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uAb:{value:0},uSlow:{value:0},uFade:{value:0},uFlash:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uVig, uAb, uSlow, uFade, uFlash; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime) * 43758.5453); }
  void main(){ vec2 c = vUv - 0.5; float r = dot(c,c);
    vec2 off = c * uAb * 0.018 * (0.3 + r * 3.0);
    vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
    float l = dot(col, vec3(0.299,0.587,0.114)); col = mix(col, vec3(l) * vec3(1.04,1.0,0.94) + (col - vec3(l)) * 0.35, uSlow * 0.55);
    col = pow(max(col, vec3(0.0)), vec3(1.07)) * vec3(1.07, 1.02, 0.95); // warm, a touch more contrast
    col *= 1.0 - uVig * smoothstep(0.08, 0.55, r) - uSlow * 0.25 * smoothstep(0.05, 0.4, r);
    col += (h(vUv * 913.0) - 0.5) * 0.018;
    col = mix(col, vec3(0.0), uFade); col += uFlash;
    gl_FragColor = vec4(col, 1.0); }`},cc=class{constructor(t){let e=new Is({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:location.search.includes("test")});e.outputColorSpace=ge,e.toneMapping=Li,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Ha,this.r=e,this.scene=new li,this.camera=new ke(74,1,.05,180),this.quality=2,this.dpr=Math.min(window.devicePixelRatio||1,1.75);let n=new gr(e);this.scene.environment=n.fromScene(new lc,.04).texture,this.scene.environmentIntensity=.55;let s=new ze({side:qe,depthWrite:!1,uniforms:{sunDir:{value:new P}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vD; uniform vec3 sunDir; void main(){ float y = max(vD.y, -0.2); vec3 top = vec3(0.18,0.42,0.86), hor = vec3(0.78,0.88,0.97);
        vec3 c = mix(hor, top, pow(max(y,0.0), 0.55)); float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0,0.9,0.7) * (pow(s, 700.0) * 30.0 + pow(s, 12.0) * 0.35);
        float cl = sin(vD.x*9.0+vD.z*4.0)*sin(vD.z*7.0-vD.x*3.0); c = mix(c, vec3(1.0), smoothstep(0.55,0.95,cl) * smoothstep(0.05,0.25,y) * 0.35); gl_FragColor = vec4(c * 1.6, 1.0); }`});this.sky=new W(new ue(150,32,16),s),this.sky.frustumCulled=!1,this.scene.add(this.sky),this.hemi=new Zi(15134719,11573888,.95),this.scene.add(this.hemi),this.sun=new Ji(16770240,5),this.sunDir=new P(-.55,.62,.42).normalize(),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let r=this.sun.shadow.camera;r.left=r.bottom=-16,r.right=r.top=16,r.near=1,r.far=70,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),s.uniforms.sunDir.value.copy(this.sunDir),this.points=[];for(let c=0;c<7;c++){let u=new Ms(16774374,7,8.5,1.6);u.castShadow=!1,this.scene.add(u),this.points.push(u)}this.refl={rt:new Xe(512,512,{type:mn}),cam:new ke,mat:new Kt,on:!0,uniforms:null},this.refl.uniforms={tRefl:{value:this.refl.rt.texture},uReflMat:{value:this.refl.mat},uReflOn:{value:1}};let o=new rc(e,new Xe(1,1,{type:mn,samples:4}));this.renderPass=new oc(this.scene,this.camera),o.addPass(this.renderPass),this.bloom=new Er(new at(256,256),.32,.55,.92),o.addPass(this.bloom),this.fx=new br(F_),o.addPass(this.fx),o.addPass(new ac),this.comp=o;let a=new Te(.21,.28);this.paper=new an(a,new te({map:Kf(),side:fe,roughness:.7}),260),this.paper.frustumCulled=!1,this.paper.castShadow=!0,this.conf=new an(new Te(.05,.08),new te({map:Qf(),side:fe,roughness:.4,metalness:.3}),300),this.conf.frustumCulled=!1;let l=[16731501,16765503,3919532,5084927,16777215,13073919];for(let c=0;c<300;c++)this.conf.setColorAt(c,new It(l[c%l.length]));this.hair=new an(new Te(.02,.12),new te({color:7232074,side:fe,roughness:.6}),120),this.hair.frustumCulled=!1,this.scene.add(this.paper,this.conf,this.hair),this.beacon=new W(new tn(.45,.45,3,24,1,!0),new fn({color:6091007,transparent:!0,opacity:.35,side:fe,depthWrite:!1,blending:ui})),this.beacon.position.y=1.5,this.beaconRing=new W(new _s(.45,.62,32),new fn({color:6091007,transparent:!0,opacity:.8,depthWrite:!1})),this.beaconRing.rotation.x=-Math.PI/2,this.beaconRing.position.y=.02,this.beaconG=new Rt,this.beaconG.add(this.beacon,this.beaconRing),this.beaconG.visible=!1,this.scene.add(this.beaconG),this.tmp=new Re,this.ft=[],this.fps=60}patchFloor(t,e=1){if(t.userData.refl)return;t.userData.refl=!0;let n=this.refl.uniforms;t.onBeforeCompile=s=>{Object.assign(s.uniforms,n,{uReflK:{value:e}}),s.vertexShader=`uniform mat4 uReflMat; varying vec4 vReflUv;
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"refl"+e,t.needsUpdate=!0}buildOutside(t){this.outside&&(this.scene.remove(this.outside),Ni(this.outside));let e=new Rt,n=t.floors[0],s=n.W*1.2,r=n.H*1.2,o=new W(new Te(400,400),t.M.grass);o.rotation.x=-Math.PI/2,o.position.set(s/2,-.05,r/2),o.receiveShadow=!0;let a=o.material;a.map&&(a.map.repeat.set(80,80),a.map.wrapS=a.map.wrapT=_n),e.add(o);let l=new W(new Te(s+8,3),new te({color:13616821,roughness:.9}));l.rotation.x=-Math.PI/2,l.position.set(s/2,-.03,-2.5),e.add(l);let c=Ie(t.L.id*3+1);for(let h=0;h<46;h++){let d=h%4,f=c(),p,x,g=6+c()*22;d===0?(p=f*s,x=-g):d===1?(p=f*s,x=r+g):d===2?(p=-g,x=f*r):(p=s+g,x=f*r);let m=su(t.M,h+t.L.id*50);m.position.set(p,0,x),m.scale.setScalar(.9+c()*.7),m.traverse(y=>{y.isMesh&&(y.castShadow=g<12)}),e.add(m)}let u=new W(new Me(40,14,16),new te({color:15261906,roughness:.8}));u.position.set(s+50,7,r/2),e.add(u);for(let h=0;h<8;h++){let d=new W(new Me(2.4,1.6,.2),new te({color:9417932,roughness:.1,metalness:.4}));d.position.set(s+30-.15,3+h%2*4,r/2-6+Math.floor(h/2)*4),d.rotation.y=Math.PI/2,e.add(d)}this.outside=e,this.scene.add(e)}setQuality(t){this.quality=t;let e=this.r,n=[.75,1,this.dpr][t];e.setPixelRatio(n),this.resize(this.w||800,this.h||600,this.vp),this.sun.shadow.mapSize.set(t===2?2048:1024,t===2?2048:1024),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.refl.on=t>0,this.refl.uniforms.uReflOn.value=t>0?1:0,this.bloom.enabled=t>0,this.points.forEach((s,r)=>s.visible=r<[3,5,7][t])}resize(t,e,n){this.w=t,this.h=e,this.vp=n||[0,0,t,e];let[,,s,r]=this.vp;this.r.setSize(t,e,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix();let o=this.r.getPixelRatio();this.comp.setPixelRatio(o),this.comp.setSize(s,r);let a=this.quality===2?.5:.35;this.refl.rt.setSize(Math.max(64,s*o*a|0),Math.max(64,r*o*a|0))}attach(t){this.game&&this.scene.remove(this.game.root),this.game=t,this.scene.add(t.root),this.buildOutside(t);for(let e of[t.M.vinyl,t.M.clinical,t.M.woodFloor,t.M.liftFloor])this.patchFloor(e,e===t.M.woodFloor?.55:1)}updateLights(t,e){let n=t.bed,s=new P(n.x,0,n.z);this.sun.position.copy(s).addScaledVector(this.sunDir,40),this.sun.target.position.copy(s);let o=t.F.panels.map(a=>[a,(a[0]-e.x)**2+(a[1]-e.z)**2]).sort((a,l)=>a[1]-l[1]);this.points.forEach((a,l)=>{let c=o[l];if(!c){a.intensity=0;return}a.position.set(c[0][0],2.75,c[0][1]),a.intensity=7*Math.min(1,Math.max(0,1-(Math.sqrt(c[1])-10)/6))})}updateParticles(t){let e=0,n=0,s=0,r=this.tmp;for(let o of t.particles){r.position.set(o.x,o.y,o.z),r.rotation.set(o.rx,o.ry,o.rz);let a=Math.min(1,o.life*2);r.scale.setScalar(a),r.updateMatrix(),o.kind==="paper"&&e<260?this.paper.setMatrixAt(e++,r.matrix):o.kind==="confetti"&&n<300?this.conf.setMatrixAt(n++,r.matrix):o.kind==="hair"&&s<120&&this.hair.setMatrixAt(s++,r.matrix)}this.paper.count=e,this.conf.count=n,this.hair.count=s,this.paper.instanceMatrix.needsUpdate=this.conf.instanceMatrix.needsUpdate=this.hair.instanceMatrix.needsUpdate=!0}renderReflection(t){if(!this.refl.on)return;let e=this.camera,n=this.refl.cam;e.updateMatrixWorld();let s=new P(0,1,0),r=new P().setFromMatrixPosition(e.matrixWorld);if(r.y<=.01)return;let o=new Kt().extractRotation(e.matrixWorld),a=r.clone().negate().reflect(s).negate();a.set(r.x,-r.y,r.z);let l=new P(0,0,-1).applyMatrix4(o).add(r),c=new P(l.x,-l.y,l.z);n.position.copy(a),n.up.set(0,1,0).applyMatrix4(o).reflect(s),n.lookAt(c),n.far=e.far,n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),this.refl.mat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let u=new Bn().setFromNormalAndCoplanarPoint(s,new P(0,0,0));u.applyMatrix4(n.matrixWorldInverse);let h=new ce(u.normal.x,u.normal.y,u.normal.z,u.constant),d=n.projectionMatrix.elements,f=new ce((Math.sign(h.x)+d[8])/d[0],(Math.sign(h.y)+d[9])/d[5],-1,(1+d[10])/d[14]);h.multiplyScalar(2/h.dot(f)),d[2]=h.x,d[6]=h.y,d[10]=h.z+1-.003,d[14]=h.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let p=[];for(let v of t.floors)for(let w of v.floorMeshes)w.visible&&(w.visible=!1,p.push(w));let x=[this.paper,this.conf,this.hair,this.beaconG],g=x.map(v=>v.visible);x.forEach(v=>v.visible=!1);let m=this.r,y=m.getRenderTarget(),_=m.shadowMap.autoUpdate;m.shadowMap.autoUpdate=!1,this.refl.uniforms.uReflOn.value=0,m.setRenderTarget(this.refl.rt),m.clear(),m.render(this.scene,n),m.setRenderTarget(y),this.refl.uniforms.uReflOn.value=1,m.shadowMap.autoUpdate=_,p.forEach(v=>v.visible=!0),x.forEach((v,w)=>v.visible=g[w])}render(t,e){this.updateParticles(t);let n=t.pings.filter(c=>c.fi===t.fi).slice(-1)[0];if(this.beaconG.visible=!!n,n){this.beaconG.position.set(n.x,0,n.z);let c=n.t%1;this.beaconRing.scale.setScalar(1+c*1.5),this.beaconRing.material.opacity=.9*(1-c),this.beacon.material.opacity=.3*Math.min(1,6-n.t)}this.fx.uniforms.uTime.value=performance.now()*.001%100;let s=this.r,[r,o,a,l]=this.vp;this.renderReflection(t),s.setViewport(r,o,a,l),s.setScissor(r,o,a,l),s.setScissorTest(this.vp[2]!==this.w),this.comp.render(e),s.setScissorTest(!1),this.ft.push(e),this.ft.length>90&&this.ft.shift()}};var hc=class{constructor(){this.ctx=null,this.on=!0,this.voice=!0,this.musicOn=!0,this.lastVoice=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=.8,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=.32,this.mus.connect(this.master);let n=e.sampleRate*1.6,s=e.createBuffer(2,n,e.sampleRate);for(let f=0;f<2;f++){let p=s.getChannelData(f);for(let x=0;x<n;x++)p[x]=(Math.random()*2-1)*Math.pow(1-x/n,3.2)}this.verb=e.createConvolver(),this.verb.buffer=s;let r=e.createGain();r.gain.value=.22,this.verb.connect(r),r.connect(this.master),this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let f=0;f<o.length;f++)o[f]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=180,l.Q.value=.7;let c=e.createGain();c.gain.value=0,a.connect(l),l.connect(c),c.connect(this.sfx),a.start(),this.roll={g:c,f:l};let u=e.createOscillator();u.type="sawtooth",u.frequency.value=60;let h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=200;let d=e.createGain();d.gain.value=.006,u.connect(h),h.connect(d),d.connect(this.sfx),u.start(),this.beat=0,this.nextBeat=e.currentTime+.1,this.song="main"}get t(){return this.ctx?this.ctx.currentTime:0}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}noise(t,e,n,s,r,o="bandpass",a=.3){let l=this.ctx,c=l.createBufferSource();c.buffer=this.noiseBuf;let u=l.createBiquadFilter();u.type=o,u.frequency.value=n,u.Q.value=s;let h=l.createGain();if(c.connect(u),u.connect(h),h.connect(this.sfx),a){let d=l.createGain();d.gain.value=a,h.connect(d),d.connect(this.verb)}return this.env(h,t,.004,r,e),c.start(t,Math.random()),c.stop(t+e+.1),u}tone(t,e,n,s,r="sine",o=this.sfx,a=0,l=.2){let c=this.ctx,u=c.createOscillator();u.type=r,u.frequency.setValueAtTime(e,t),a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,e*a),t+n);let h=c.createGain();if(u.connect(h),h.connect(o),l){let d=c.createGain();d.gain.value=l,h.connect(d),d.connect(this.verb)}return this.env(h,t,.006,s,n),u.start(t),u.stop(t+n+.05),u}thump(t,e){this.tone(t,110,.25,.5*e,"sine",this.sfx,.4,.1),this.noise(t,.18,900,.8,.35*e,"lowpass")}play(t,e={}){if(!this.ctx||!this.on)return;let n=this.t,s=Math.min(1,(e.power||2)/6);switch(t){case"bump":this.thump(n,.4+s),this.noise(n+.01,.12,3200,2,.12*s);break;case"crash":this.thump(n,.3+s*.6),this.noise(n,.35,e.light>1?2400:1200,1.2,.3+s*.3);for(let r=0;r<3;r++)this.noise(n+.08+r*.07+Math.random()*.05,.08,3e3+Math.random()*3e3,4,.12);break;case"burst":this.thump(n,1.3),this.noise(n,.6,700,.6,.6,"lowpass",.6),this.noise(n+.05,1.4,5200,1.5,.18,"bandpass",.5),this.tone(n,70,.6,.5,"sine",this.sfx,.5);break;case"doorpush":this.noise(n,.25,500,1,.18,"lowpass"),this.tone(n+.02,180,.12,.08,"triangle",this.sfx,.7);break;case"hitPerson":this.thump(n,.8),this.noise(n,.2,1500,1,.3);break;case"nudge":this.noise(n,.08,800,1,.12,"lowpass");break;case"ding":this.tone(n,1318.5,1.2,.18,"sine",this.sfx,0,.5),this.tone(n+.28,1046.5,1.6,.18,"sine",this.sfx,0,.5);break;case"bonk":this.tone(n,160,.3,.4,"sine",this.sfx,.5,.2),this.noise(n,.15,2e3,3,.2);break;case"liftmove":this.noise(n,2.4,90,.5,.12,"lowpass",0),this.muzak(n);break;case"scrape":this.noise(n,.5,3800,3,.2,"bandpass",.2);break;case"ping":this.tone(n,1760,.25,.15,"sine"),this.tone(n+.09,2349,.3,.12,"sine");break;case"eject":this.tone(n,300,.9,.18,"triangle",this.sfx,2.4,.4),this.noise(n,.8,1800,.7,.15,"bandpass",.3);break;case"land":this.thump(n,1),this.tone(n,523,.15,.12,"square",this.sfx,1,.1),this.tone(n+.12,784,.3,.12,"square",this.sfx,1,.1);break;case"shout":break;case"go":[523,659,784,1046].forEach((r,o)=>this.tone(n+o*.08,r,.25,.12,"square",this.sfx,1,.2));break;case"count":this.tone(n,660,.15,.15,"square",this.sfx,1,.1);break;case"finish":[523,659,784,1046,784,1046].forEach((r,o)=>this.tone(n+o*.11,r,.35,.13,"square",this.sfx,1,.3));break;case"star":this.tone(n,1568,.4,.14,"triangle",this.sfx,1,.4);break;case"wedding":this.noise(n,.4,1200,2,.4,"bandpass",.2),this.bridal(n+.6);break;case"cheer":for(let r=0;r<26;r++)this.noise(n+Math.random()*1.2,.5+Math.random()*.6,900+Math.random()*1600,6,.06,"bandpass",.5);for(let r=0;r<18;r++)this.noise(n+Math.random()*1.6,.03,2500,1,.12,"highpass",.2);break;case"gasp":for(let r=0;r<8;r++)this.noise(n+Math.random()*.15,.5,1400+Math.random()*900,8,.05,"bandpass",.5);break;case"click":this.tone(n,900,.04,.08,"square",this.sfx,1,0);break}}setRoll(t,e){if(!this.ctx)return;let n=Math.min(1,Math.abs(t)/7);this.roll.g.gain.setTargetAtTime(this.on?n*.32+e*.1:0,this.t,.06),this.roll.f.frequency.setTargetAtTime(140+n*520,this.t,.1)}organ(t,e,n,s=.06){for(let[r,o]of[[1,1],[2,.5],[3,.25],[4,.2],[.5,.35]])this.tone(t,e*r,n,s*o,"sine",this.mus,0,.7)}bridal(t){let e={G4:392,C5:523.25,D5:587.33,B4:493.88,F5:698.46,E5:659.25,A4:440},n=.62,s=[["G4",1],["C5",.75],["C5",.25],["C5",2],["G4",1],["D5",.75],["B4",.25],["C5",2],["G4",1],["C5",.75],["F5",.25],["F5",1],["E5",.75],["D5",.25],["C5",.75],["B4",.25],["C5",.75],["D5",.25],["C5",2]],r=t;for(let[o,a]of s)this.organ(r,e[o],a*n*.95,.05),r+=a*n;for(let[o,a,l]of[[130.8,0,4],[98,4,4],[130.8,8,4],[98,12,3]])this.organ(t+a*n,o,l*n,.035);this.songPause=r}muzak(t){let e=[[220,261.6,329.6,392],[196,246.9,293.7,349.2]];for(let n=0;n<4;n++){let s=e[n%2];for(let r of s)this.tone(t+n*.6,r,.5,.018,"triangle",this.mus,1,.4);this.tone(t+n*.6+.3,s[0]/2,.25,.05,"sine",this.mus,1,.1)}this.songPause=t+2.6}tick(t,e){if(!this.ctx||!this.musicOn||!e)return;let n=this.ctx,s=128,r=60/s/2;for(;this.nextBeat<n.currentTime+.25;){let o=this.nextBeat,a=this.beat;if(this.nextBeat+=r,this.beat++,this.songPause&&o<this.songPause)continue;let l=Math.floor(a/8)%4,c=a%8,h=[261.63,220,174.61,196][l];if(c%4===0&&this.tone(o,120,.18,.5,"sine",this.mus,.35,0),c===4&&this.noise(o,.16,1800,.7,.22,"bandpass",.3),(t>.2||c%2===0)&&this.noise(o,.04,8e3,1,.05+t*.04,"highpass",0),(c===0||c===3||c===6)&&this.tone(o,h/2,.22,.2,"triangle",this.mus,1,0),c===2||c===6)for(let d of[1,1.26,1.5])this.tone(o,h*d,.14,.03,"square",this.mus,1,.3);if(t>.45){let d=[0,2,4,7,9,7,4,2],f=h*2*Math.pow(2,d[(a+l)%8]/12);c%2===1&&this.tone(o,f,.12,.03,"sawtooth",this.mus,1,.3)}}}say(t,e="nurse",n=!1){if(!this.voice||!window.speechSynthesis)return;let s=performance.now();if(!(!n&&s-this.lastVoice<1200)){this.lastVoice=s;try{let r=new SpeechSynthesisUtterance(t.replace(/[A-Z]{2,}/g,c=>c[0]+c.slice(1).toLowerCase())),a=speechSynthesis.getVoices().filter(c=>/^en/i.test(c.lang)),l=e==="nurse"?a.find(c=>/GB|UK|female|Serena|Kate|Libby|Sonia|Martha/i.test(c.name+c.lang)):a.find(c=>/male|Daniel|Arthur|Ryan|George/i.test(c.name));(l||a[0])&&(r.voice=l||a[0]),r.rate=e==="nurse"?n?1.25:1.1:1.05,r.pitch=e==="nurse"?1.15:.9,r.volume=.9,n&&speechSynthesis.cancel(),speechSynthesis.speak(r)}catch{}}}};var mt=i=>document.getElementById(i),Ve=1.2,Xn={get(i,t){try{let e=localStorage.getItem("lnml_"+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("lnml_"+i,JSON.stringify(t))}catch{}}},uc=Xn.get("best",{}),Rr=Xn.get("chaos",{}),Wn=Xn.get("shift",{saved:0,score:0}),Yt=new hc;Yt.on=Xn.get("sound",!0);Yt.voice=Xn.get("voice",!0);var B_=matchMedia("(pointer: coarse)").matches;B_&&document.body.classList.add("touch");var he,Bs,lt=null,un="solo",Fi="loading",Fo=0,si=!1,me=!0;var Iu=!1;function Ze(i){for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);Fi=i||"play",document.body.classList.toggle("playing",!i),mt("bPause").style.display=i?"none":""}var Ap=document.querySelector("#loading .bar i");Ze("loading");var O_=["floors","wood","walls","materials"],Rp=0;setTimeout(()=>{try{he=new cc(mt("c")),kf(he.r.capabilities.getMaxAnisotropy()),Bs=rp(i=>{Rp++,Ap.style.width=Rp/O_.length*70+"%"}),window.addEventListener("resize",Bo),Bo(),he.setQuality(Xn.get("quality",2)),z_(),Ap.style.width="90%",rs(),Ze("title"),requestAnimationFrame(Vp)}catch(i){let t=mt("err");t.style.display="block",t.textContent+="Startup failed: "+(i.stack||i.message)+`
`}},60);function Bo(){if(!he)return;let i=mt("stage"),t=i.clientWidth,e=i.clientHeight;he.resize(t,e),Gp()}var Ns,ii,Fs,dc;function z_(){let i=mt("portrait");Ns=new Is({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Ns.outputColorSpace=ge,Ns.toneMapping=Li,Ns.setPixelRatio(1),Fs=new li,Fs.add(new Zi(16777215,8952234,1.6));let t=new Ji(16773344,2.4);t.position.set(1,2,2),Fs.add(t);let e=es(4242,"scrubs");Object.assign(e,{sex:"f",height:1.62,hair:"bun",quirk:"glasses",glasses:!0,hat:!0,scrub:[40,120,160],hairCol:9063210,skin:[.86,.66,.52],age:.5}),ii=new vi(Bs,e),Fs.add(ii.root),ii.pose(.016),ii.root.updateMatrixWorld(!0);let n=ii.J.head.getWorldPosition(new P);dc=new ke(30,1,.05,10),dc.position.set(.12,n.y+.1,.62),dc.lookAt(0,n.y+.06,0);let s=document.createElement("canvas");s.width=220,s.height=220;let r=new Is({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});r.outputColorSpace=ge,r.toneMapping=Li,window.__cards=Qi.map(o=>{let a=new li;a.add(new Zi(16777215,10070715,1.5));let l=new Ji(16773344,2.6);l.position.set(1.5,2.5,2),a.add(l);let c=es(o.id*13+5,"gown");Object.assign(c,{sex:o.feature==="hair"?"f":"m",skin:o.skin,quirk:"none",glasses:o.feature==="hair",beard:!1,hair:o.feature==="hair"?"beehive":"short",outfit:o.feature==="nose"?"groom":"gown",build:o.feature==="belly"?.9:.5,age:o.age>60?.9:.3}),o.feature==="hair"&&(c.hairCol=7232074);let u=new vi(Bs,c);jl(Bs,u,o.feature),a.add(u.root),u.state="idle",u.pose(.016);let h=u.J;o.feature==="cast"&&(h.hipR.rotation.x=-1.25,h.shL.rotation.z=.6,h.shR.rotation.z=-.6),o.feature==="thumb"&&(h.shL.rotation.set(-.3,0,2.5),h.elL.rotation.x=-.4),o.feature==="nose"&&(h.shR.rotation.set(-.6,0,-.2),h.elR.rotation.x=-1.4),o.feature==="belly"&&(h.shL.rotation.z=.5,h.shR.rotation.z=-.5),u.root.rotation.y=.45,u.root.updateMatrixWorld(!0);let d=new An().setFromObject(u.root),f=d.getCenter(new P),p=d.getSize(new P),x=new ke(30,1,.1,30),g=Math.max(p.y,p.x*1.1)*.5/Math.tan(15*Math.PI/180)*1.12;return x.position.set(f.x+.25,f.y+.1,f.z+g),x.lookAt(f),r.setClearColor(0,0),r.render(a,x),s.toDataURL("image/png")}),r.dispose()}function H_(i,t){!ii||!Ns||(ii.mouth=t?Math.max(ii.mouth,.35+Math.abs(Math.sin(performance.now()*.025))*.5):ii.mouth,ii.headYaw=Math.sin(performance.now()*7e-4)*.25,ii.pose(i),Ns.setClearColor(12375786,1),Ns.render(Fs,dc))}var gc=new Set,Cp=[];addEventListener("keydown",i=>{gc.add(i.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&i.preventDefault(),(i.code==="Escape"||i.code==="KeyP")&&lt&&!me&&Fi==="play"&&xc(),Yt.start()});addEventListener("keyup",i=>gc.delete(i.code));addEventListener("blur",()=>gc.clear());var Tr={l:0,r:0,g:0,b:0};for(let[i,t]of[["tl","l"],["tr","r"],["tg","g"],["tb2","b"]]){let e=mt(i);e.addEventListener("pointerdown",n=>{Tr[t]=1,e.setPointerCapture(n.pointerId),Yt.start()});for(let n of["pointerup","pointercancel"])e.addEventListener(n,()=>Tr[t]=0)}function k_(){let i=s=>gc.has(s),t=0,e=0,n=i("ShiftLeft")||i("ShiftRight");(i("KeyW")||i("ArrowUp"))&&(t+=1),(i("KeyS")||i("ArrowDown")||i("Space"))&&(t-=1),(i("KeyA")||i("ArrowLeft"))&&(e-=1),(i("KeyD")||i("ArrowRight"))&&(e+=1),t+=Tr.g-Tr.b,e+=Tr.r-Tr.l,Cp=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];for(let s of Cp){let r=s.axes[0]||0;Math.abs(r)>.15&&(e+=r);let o=s.buttons[7]?.value||0,a=s.buttons[6]?.value||0;t+=o-a,s.buttons[0]?.pressed&&(t+=1),s.buttons[1]?.pressed&&(t-=1),(s.buttons[5]?.pressed||s.buttons[10]?.pressed)&&(n=!0),s.buttons[9]?.pressed&&!s._st&&lt&&!me&&xc(),s._st=s.buttons[9]?.pressed}return{thr:ye(t,-1,1),steer:ye(e,-1,1),sprint:n}}mt("b1p").onclick=()=>{Yt.start(),Yt.play("click"),un="solo",Se=null,Ir()};mt("b2p").onclick=()=>{Yt.start(),Yt.play("click"),un="duo",Se=null,Ir()};mt("bhow").onclick=()=>{Yt.start(),Ze("how")};mt("bhowok").onclick=()=>Ze("title");mt("bback").onclick=()=>Ze("title");mt("bshift").onclick=()=>{Yt.start(),Yt.play("click"),un="solo",Se=null,Lr()};var Se=null,sn={level:0,patient:-1,mix:"normal",clock:"run"};function fc(i,t,e){for(let n of mt(i).querySelectorAll("button"))n.classList.toggle("on",n.dataset.v===String(t)),n.onclick=()=>{Yt.play("click"),e(n.dataset.v),fc(i,n.dataset.v,e),Np()}}function Np(){let i=sn.level==="shift";mt("tPatient").disabled=i;for(let t of mt("tClock").querySelectorAll("button"))t.disabled=!i}function zo(){mt("tLevel").innerHTML=Qi.map((i,t)=>`<button data-v="${t}">${t+1}. ${i.dest}</button>`).join("")+'<button data-v="shift">Night shift</button>',mt("tPatient").innerHTML=`<option value="-1">The level's own patient</option>`+_r.map((i,t)=>`<option value="${t}">${i[0]}, ${i[3]} (${{cast:"leg cast",belly:"hot-dog belly",hair:"beehive",thumb:"giant thumb",nose:"broken nose, groom"}[i[2]]})</option>`).join(""),mt("tPatient").value=String(sn.patient),mt("tPatient").onchange=()=>{sn.patient=+mt("tPatient").value},fc("tLevel",sn.level,i=>{sn.level=i==="shift"?"shift":+i}),fc("tMix",sn.mix,i=>{sn.mix=i}),fc("tClock",sn.clock,i=>{sn.clock=i}),Np(),Ze("testlab")}function Fp(){un="solo",Se={mix:sn.mix,freeze:sn.clock==="freeze",patient:sn.patient>=0&&sn.level!=="shift"?_r[sn.patient]:null,forceMix:!1},sn.level==="shift"?Lr():Pr(sn.level)}mt("btest").onclick=()=>{Yt.start(),Yt.play("click"),zo()};mt("tback").onclick=()=>{Yt.play("click"),Se=null,Ze("title")};mt("tgo").onclick=()=>{Yt.start(),Yt.play("click"),Fp()};addEventListener("keydown",i=>{!Se||!lt||me||Fi!=="play"||lt.state!=="play"||!lt.test||(i.code==="KeyM"&&(lt.test.forceMix=!0,Lu("Mixup on the next turn")),i.code==="KeyF"&&!lt.eject&&lt.cam==="fp"&&(lt.ejectCool=0,lt.startEject(7)))});var wu=0;function Lu(i){let t=mt("testPill");t.textContent=i?"TEST \xB7 "+i:"TEST \xB7 M mixup \xB7 F flip",wu=i?2.5:0}mt("bresume").onclick=()=>xc();mt("brestart").onclick=()=>{si=!1,Se&&(Se.forceMix=!1),Iu?Lr():Pr(Fo)};mt("bmenu").onclick=()=>{si=!1,rs(),Se?zo():Ir()};mt("bPause").onclick=()=>xc();var Du=()=>{mt("bSound").textContent=Yt.on?"Sound on":"Sound off",mt("bVoice").textContent=Yt.voice?"Voice on":"Voice off"};mt("bSound").onclick=()=>{Yt.start(),Yt.on=!Yt.on,Yt.musicOn=Yt.on,Yt.master&&(Yt.master.gain.value=Yt.on?.8:0),Xn.set("sound",Yt.on),Du()};mt("bVoice").onclick=()=>{Yt.voice=!Yt.voice,Xn.set("voice",Yt.voice),!Yt.voice&&window.speechSynthesis&&speechSynthesis.cancel(),Du()};Du();function xc(){si=!si,si?(Ze("pause"),window.speechSynthesis&&speechSynthesis.cancel()):Ze(null)}function mc(i){return[0,1,2].map(t=>`<span class="${t<i?"":"off"}">\u2605</span>`).join("")}function Ir(){let i=mt("cards");i.innerHTML="",Qi.forEach((e,n)=>{let s=document.createElement("button");s.className="card",s.innerHTML=`<div class="pic"><img alt="" src="${window.__cards?.[n]||""}"></div><div class="tx"><div class="n">Patient ${n+1}</div><h4>${e.patient}, ${e.title.replace("The ","the ")}</h4><p>${e.story}</p><div class="to">To: ${e.dest}${e.lift?", floor 2":""}</div><div class="stars" title="Speed stars">${mc(uc[e.id]||0)}<span class="lbl">speed</span></div><div class="stars chaos" title="Chaos stars">${mc(Rr[e.id]?.stars||0)}<span class="lbl">chaos${Rr[e.id]?" "+Rr[e.id].pts:""}</span></div></div>`,s.onclick=()=>{Yt.play("click"),Pr(n)},i.appendChild(s)});let t=document.createElement("button");t.className="card night",t.innerHTML=`<div class="pic"><div class="moon">\u263E</div></div><div class="tx"><div class="n">Endless</div><h4>Night shift</h4><p>One patient after another, all over the hospital. Every delivery adds time to the clock.</p><div class="to">Best: ${Wn.saved} delivered</div><div class="stars" style="font-size:14px;color:#4b5d6c">${Wn.score?"Top score "+Wn.score:"Not played yet"}</div></div>`,t.onclick=()=>{Yt.play("click"),Lr()},i.appendChild(t),Ze("levels")}function Uu(i){lt&&V_(lt),lt=i,he.attach(i),Op(),i.lodList=[],i.root.traverse(t=>{t.userData.lod&&i.lodList.push(t)}),Bp=0,he.r.compile(he.scene,he.camera),Z_(),Ar=null,De.init=!1}var Bp=0,Pp=new P;function G_(i){if(!lt||!lt.lodList||!i&&Bp++%5)return;let t=he.camera.position;for(let e of lt.lodList){e.getWorldPosition(Pp);let n=Pp.distanceTo(t),[s,r]=e.userData.lod;if(!r){let a=n<5.5?!0:n>6.5?!1:e.visible;e.visible!==a&&(e.visible=a);continue}let o=n<5.5?s:n>6.5?r:e.geometry;e.geometry!==o&&(e.geometry=o)}}var yu=new Set;function Ip(i,t){i.traverse(e=>{let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let s of n){t.add(s);for(let r in s){let o=s[r];o&&o.isTexture&&t.add(o)}}})}function Op(){if(!he)return;let i=new Set;Ip(he.scene,i),Fs&&Ip(Fs,i);for(let t of yu)i.has(t)||(t.dispose(),yu.delete(t));for(let t of i)!t.isRenderTargetTexture&&t!==he.scene.environment&&t!==he.scene.background&&yu.add(t)}function V_(i){he.scene.remove(i.root),Ni(i.root)}function rs(){me=!0,document.body.classList.remove("duo"),Bo(),Uu(new yr(Qi[1],Bs,{mode:"solo"})),lt.state="play",lt.showFull(!1),lt.cam="fp";for(let i of["top","guide","nurse","mini"])mt(i).style.display="none"}function Pr(i){Fo=i,me=!1,Iu=!1,si=!1,document.body.classList.toggle("duo",un==="duo"),Bo();let t=Qi[i];for(let e of["top","guide","nurse","mini"])mt(e).style.display="none";for(let e of["nurseSay","patientSay","call","flash"])mt(e).classList.remove("on");mt("count").textContent="",Oo=0,mt("loading").querySelector("div").textContent="Wheeling "+t.patient+" in\u2026",Ze("loading"),setTimeout(()=>{Uu(new yr(t,Bs,{mode:un,test:Se?{...Se}:null})),lt.introHold=!0;let e=lt.L;mt("dest").textContent="TO "+t.dest.toUpperCase()+(t.lift?" \xB7 FLOOR 2":""),mt("par").textContent="par "+lt.par+"s",mt("introPanel").innerHTML=`<div style="display:flex;gap:18px;align-items:center;text-align:left">${e.patient===t.patient?`<img src="${window.__cards?.[i]||""}" alt="" style="width:150px;height:150px;border-radius:20px;background:#e6f1fa">`:""}<div><div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${Se?"Test run, not saved \xB7 level "+(i+1):"Patient "+(i+1)+" of 5"}</div><h2 style="margin:2px 0 6px">${e.patient}, ${e.age}</h2><div style="color:#4b5d6c;font-size:15px">${e.patient===t.patient?t.story:"Standing in for "+t.patient+" on this route."}</div></div></div>
      <div style="margin:18px 0 6px;font-size:20px;font-weight:900">Get ${e.patient} to <span style="color:#0a5cad">${t.dest}</span>${t.lift?" on floor 2":""}.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">${un==="duo"?"Driver: WASD or a gamepad. Navigator: the map on the right.":"WASD or arrow keys to push and steer. Shift to run. Nurse Dot calls the turns."} Par time ${lt.par} seconds.</div>
      <button class="btn" id="bgo">Let's go!</button>`,Ze("intro"),mt("bgo").onclick=()=>{Yt.start(),Ze(null),lt.introHold=!1,lt.introT=0,Hp()}},30)}function Lr(){me=!1,si=!1,Iu=!0,document.body.classList.toggle("duo",un==="duo"),Bo();let i=Qi[Math.random()<.5?1:3];for(let t of["top","guide","nurse","mini"])mt(t).style.display="none";for(let t of["nurseSay","patientSay","call","flash"])mt(t).classList.remove("on");mt("count").textContent="",Oo=0,mt("loading").querySelector("div").textContent="Clocking on for the night shift\u2026",Ze("loading"),setTimeout(()=>{Uu(new yr(i,Bs,{mode:un,shift:!0,test:Se?{...Se}:null})),lt.introHold=!0,zp();{let t=lt.prewarmGroup();t.position.set(lt.bed.x,-50,lt.bed.z),he.scene.add(t),he.r.compile(he.scene,he.camera),he.scene.remove(t),Ni(t)}mt("introPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">${Se?"Test run, not saved"+(Se.freeze?" \xB7 clock frozen":""):"Endless"}</div><h2>Night shift</h2>
      <div style="color:#4b5d6c;margin:6px 0 14px">Get each patient to their department before the clock runs out. Every delivery adds time. Chaos scores points, but it costs you seconds.</div>
      <div style="margin:0 0 6px;font-size:20px;font-weight:900">First up: ${lt.L.patient} to <span style="color:#0a5cad">${lt.L.dest}</span>.</div>
      <div style="color:#4b5d6c;font-size:14px;margin-bottom:18px">Follow the green light. ${Wn.saved?"Your best is "+Wn.saved+" delivered.":""}</div>
      <button class="btn" id="bgo">Clock on</button>`,Ze("intro"),mt("bgo").onclick=()=>{Yt.start(),Ze(null),lt.introHold=!1,lt.introT=0,Hp()}},30)}function zp(){mt("dest").textContent="TO "+lt.L.dest.toUpperCase()+" \xB7 "+lt.L.patient,mt("par").textContent=lt.shift.saved+" delivered"}function Hp(){mt("testPill").style.display=Se?"":"none",Lu(),mt("chaos").firstChild.nodeValue="0",mt("combo").style.display="none",mt("pops").innerHTML="",Nu=0;for(let i of["top","nurse"])mt(i).style.display="";mt("guide").style.display=un==="solo"?"":"none",mt("mini").style.display=un==="solo"?"":"none"}var Tu=0,Au=0,Ru=0,Cu=0,Pu=0,Lp={left:'<svg viewBox="0 0 10 10"><path d="M9 4H4V1L0 5l4 4V6h5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 10 10"><path d="M1 4h5V1l4 4-4 4V6H1z" fill="currentColor"/></svg>'};function Dp(i,t){let e=mt("call");e.classList.toggle("gag",!!t),e.innerHTML=i==="left"?Lp.left+"LEFT!":i==="right"?"RIGHT!"+Lp.right:i==="stop"?"STOP!":"STRAIGHT!",e.style.color="#fff",e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Tu=1.3}var Nu=0,W_={door:"DOORS",person:"STRIKE",prop:"SMASH",flip:"SOMERSAULT",land:"LANDING",scrape:"HAIRDO"};function X_(i){let t=mt("chaos");t.firstChild.nodeValue=i.total,t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop");let e=document.createElement("div");e.className="cpop"+(i.mult>1?" hot":""),e.textContent=`+${i.gain} ${W_[i.kind]||""}`,e.style.left=44+Math.random()*12+"%",mt("pops").appendChild(e),setTimeout(()=>e.remove(),1900);let n=mt("combo");i.chain>1&&(n.textContent="\xD7"+i.mult.toFixed(1).replace(".0","")+" COMBO",n.style.display="",n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")),Nu=3.2}function wr(i,t=1.4){let e=mt("flash");e.textContent=i,e.classList.add("on"),Au=t}function q_(i,t){let e=mt("nurseSay");e.classList.toggle("tell",!!t),e.querySelector("span").textContent=i,e.classList.add("on"),Ru=2.4+i.length*.04,Pu=Math.min(2.5,.4+i.length*.06)}function Y_(i){let t=mt("patientSay");t.textContent='"'+i+'" \u2014 '+lt.L.patient,t.classList.add("on"),Cu=2.6}var is=[];function $_(i,t){let e=document.createElement("div");e.className="bubble",e.textContent=t,mt("bubbles").appendChild(e),is.push({el:e,o:i,t:2.2})}function Z_(){for(let i of is)i.el.remove();is.length=0}function J_(i){let t=new P,e=mt("stage").clientWidth,n=mt("stage").clientHeight,s=mt("call"),r=is.length&&s.classList.contains("on")?s.getBoundingClientRect():null;for(let o of is){o.t-=i;let a=o.o;t.set(a.p.rag?a.p.J.hips.position.x:a.x,2.15,a.p.rag?a.p.J.hips.position.z:a.z).project(he.camera);let l=t.z<1&&Math.abs(t.x)<1.1&&Math.abs(t.y)<1.1&&o.o.fi===lt.fi;o.el.style.display=l?"":"none";let c=(t.x+1)/2*e,u=(1-t.y)/2*n;r&&c>r.left-60&&c<r.right+60&&u>r.top&&u<r.bottom+40&&(u=r.bottom+44),o.el.style.left=c+"px",o.el.style.top=u+"px",o.el.style.opacity=Math.min(1,o.t*2),o.t<=0&&o.el.remove()}for(let o=is.length-1;o>=0;o--)is[o].t<=0&&is.splice(o,1)}var gn=0,Cr=0,Oo=0;function K_(i){for(let t of i)switch(["bump","crash","burst","doorpush","hitPerson","nudge","ding","bonk","liftmove","scrape","ping","eject","land","go","wedding","cheer","finish"].includes(t.type)&&!(me&&["ding","liftmove","wedding","cheer","finish","go"].includes(t.type))&&Yt.play(t.type,t),t.type){case"bump":gn=Math.min(1,gn+t.power*.09);break;case"crash":gn=Math.min(1,gn+.15);break;case"hitPerson":gn=Math.min(1,gn+.3),me||wr(["STRIKE!","SORRY!","OOPS!","BOWLED OVER!"][Math.random()*4|0],1);break;case"burst":gn=.7,Cr=1,me||wr(["COMING THROUGH!","MAKE WAY!","EMERGENCY!"][Math.random()*3|0],1.6);break;case"eject":gn=.5,me||wr("SOMERSAULT!",2.4);break;case"land":gn=.6,me||wr("STUCK THE LANDING!",1.6);break;case"liftride":Oo=.85;break;case"arrive":Oo=0,Ar=null;break;case"say":if(me)break;t.who==="nurse"?(q_(t.text,t.kind==="tell"),t.kind==="call"||t.kind==="gag"?Yt.say(t.text,"nurse",!0):Yt.say(t.text,"nurse"),t.kind==="gag"&&t.dir&&Dp(t.dir,!1)):t.who==="patient"&&Y_(t.text);break;case"call":me||Dp(t.dir,t.gag);break;case"bubble":$_(t.who,t.text);break;case"wedding":me||wr("WRONG ROOM!",2),Yt.play("gasp");break;case"finish":me||setTimeout(()=>t.shift?j_(t):Q_(t),2600);break;case"chaos":me||X_(t);break;case"comboEnd":mt("combo").style.display="none";break;case"deliver":me||(wr("DELIVERED!",1.4),Yt.play("star"));break;case"newjob":if(Op(),!me){zp(),lt.lodList=[],lt.root.traverse(s=>{s.userData.lod&&lt.lodList.push(s)});let n=mt("addT");n.textContent="+"+t.add+"s",n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}break}}function Q_(i){if(!lt||me)return;let t=lt.L,e=uc[t.id]||0;!Se&&i.stars>e&&(uc[t.id]=i.stars,Xn.set("best",uc));let n=Rr[t.id]||{pts:0,stars:0},s=!Se&&i.chaos>n.pts;Se||(Rr[t.id]={pts:Math.max(n.pts,i.chaos),stars:Math.max(n.stars,i.chaosStars)},Xn.set("chaos",Rr));let r=i.stats,o=Fo<Qi.length-1,a=i.stars===3?"Textbook porter work.":i.stars===2?"Made it, with a few new dents.":"Better late than never.";mt("resultPanel").innerHTML=`<h2>${t.patient} made it to ${t.dest}!</h2><div style="color:#4b5d6c">${a}</div>${Se?'<div class="testnote">Test run, not saved</div>':""}
   <div class="duel"><div><div class="stars" style="font-size:40px">${mc(i.stars)}</div><div class="big">${i.time.toFixed(1)}s</div><div class="sub">Speed. Par ${i.par}s for three stars</div></div>
   <div class="ch"><div class="stars" style="font-size:40px">${mc(i.chaosStars)}</div><div class="big">${i.chaos}</div><div class="sub">Chaos${s&&i.chaos?", new best!":""} ${i.chaosPar} for three stars${i.maxChain>1?", best combo \xD7"+Math.min(5,1+(i.maxChain-1)*.5):""}</div></div></div>
   <div class="stats"><div><b>${r.doors}</b>double doors burst</div><div><b>${r.people}</b>people bowled over</div><div><b>${r.props}</b>things knocked flying</div><div><b>${r.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rretry">Try again</button>${Se?'<button class="btn" id="rlab">Test mode</button>':o?'<button class="btn" id="rnext">Next patient</button>':'<button class="btn" id="rdone">All patients</button>'}</div>`,Ze("result");for(let l=0;l<i.stars+i.chaosStars;l++)setTimeout(()=>Yt.play("star"),300+l*220);mt("rretry").onclick=()=>Pr(Fo),Se?mt("rlab").onclick=()=>{rs(),zo()}:o?mt("rnext").onclick=()=>Pr(Fo+1):mt("rdone").onclick=()=>{rs(),Ir()}}function j_(i){if(!lt||me)return;let t=!Se&&(i.saved>Wn.saved||i.saved===Wn.saved&&i.score>Wn.score);t&&(Wn={saved:i.saved,score:i.score},Xn.set("shift",Wn));let e=i.stats,n=i.saved>=8?"Legendary. The hospital is naming a corridor after you.":i.saved>=5?"A proper night's work.":i.saved>=2?"Not bad for a night shift.":"Tomorrow is another night.";mt("resultPanel").innerHTML=`<div style="font-size:12px;font-weight:800;color:#0a5cad;letter-spacing:.1em;text-transform:uppercase">Shift over${t?", new best!":""}${Se?", test run, not saved":""}</div><h2>${i.saved} patient${i.saved===1?"":"s"} delivered</h2><div style="color:#4b5d6c">${n}</div>
   <div class="big">${i.score}</div><div style="color:#4b5d6c;font-size:14px">${i.saved} \xD7 1000 for deliveries, plus ${i.chaos} chaos. Best: ${Wn.saved} delivered, ${Wn.score} points.</div>
   <div class="stats"><div><b>${e.doors}</b>double doors burst</div><div><b>${e.people}</b>people bowled over</div><div><b>${e.props}</b>things knocked flying</div><div><b>${e.flips}</b>patient somersaults</div></div>
   <div class="btns"><button class="btn ghost" id="rdone">${Se?"Test mode":"All patients"}</button><button class="btn" id="rretry">Another shift</button></div>`,Ze("result"),Yt.play("star"),mt("rretry").onclick=()=>Lr(),mt("rdone").onclick=()=>{rs(),Se?zo():Ir()}}var De={init:!1,shakeT:0,look:0,pitch:0,roll:0,fov:74,pos:new P,orbit:0},ty=new P,$2=new P;function ey(i,t){let e=he.camera,n=lt,s=n.bed,r=n.bedObj;r.updateMatrixWorld(!0);let o=s.speed();De.shakeT+=t,gn=Math.max(0,gn-t*1.4),Cr=Math.max(0,Cr-t*1.6);let a=gn*gn,l=m=>Math.sin(De.shakeT*(37+m*11)+m*7)*.6+Math.sin(De.shakeT*(23+m*5))*.4,c=Math.sin(De.shakeT*9)*.006*Math.min(1,Math.abs(o)/3)+Math.sin(De.shakeT*23)*.003*Math.min(1,Math.abs(o)/5),u=ty.set(ee.eye[0],ee.eye[1]+c,ee.eye[2]).applyMatrix4(r.matrixWorld);De.look=bn(De.look,ye(s.w*.32+(n.nav.arrow&&un==="solo",0),-.6,.6),4,t),De.roll=bn(De.roll,ye(-s.w*Math.abs(o)*.012,-.12,.12),5,t),De.pitch=bn(De.pitch,-.2-ye(n.accel*.006,-.05,.05),5,t);let h=Math.PI-s.h+Math.PI-De.look,d=u.clone(),f=h,p=De.pitch,x=De.roll,g=72+Math.min(14,Math.abs(o)*1.7)+Cr*10;if(n.cam==="intro"||n.state==="intro"){let m=ye(n.introT/3.4,0,1),y=m*m*(3-2*m),[_,v]=s.fwd(),[w,b]=s.right(),A=1.2-y*1.2,I=new P(s.x+_*2.6*Math.cos(A)+w*2.6*Math.sin(A),1.9-y*.2,s.z+v*2.6*Math.cos(A)+b*2.6*Math.sin(A)),M=new P(s.x,1,s.z),E=new Kt().lookAt(I,M,new P(0,1,0)),L=new je().setFromRotationMatrix(E,"YXZ"),F=ye((m-.72)/.28,0,1),z=F*F*(3-2*F);d=I.lerp(u,z),f=L.y+ji(h-L.y)*z,p=L.x+(De.pitch-L.x)*z,x=0,g=55+z*17,n.introHold&&(d=I,f=L.y,p=L.x,g=55)}else if(n.cam==="eject"){let m=n.pivot.getWorldPosition(new P),[y,_]=s.fwd(),[v,w]=s.right(),b=new P(s.x+v*3.4-y*1,1.6,s.z+w*3.4-_*1),A=n.F;for(let E=0;E<12;E++){let L=Math.floor(b.x/Ve),F=Math.floor(b.z/Ve);if(!Mn(A.at(L,F)))break;b.lerp(new P(s.x,1.6,s.z),.2)}let I=new Kt().lookAt(b,m,new P(0,1,0)),M=new je().setFromRotationMatrix(I,"YXZ");d=b,f=M.y,p=M.x,x=0,g=62}else if(n.state==="finish"){De.orbit+=t*.35;let m=Math.min(1,n.finT/1.2),y=new P(s.x,1.1,s.z),_=new P(s.x+Math.sin(De.orbit+s.h)*3.2,2.2,s.z-Math.cos(De.orbit+s.h)*3.2),v=n.F;for(let I=0;I<12;I++){let M=Math.floor(_.x/Ve),E=Math.floor(_.z/Ve);if(!Mn(v.at(M,E)))break;_.lerp(y,.15),_.y=2.2}let w=new Kt().lookAt(_,y,new P(0,1,0)),b=new je().setFromRotationMatrix(w,"YXZ"),A=m*m*(3-2*m);d=u.clone().lerp(_,A),f=h+ji(b.y-h)*A,p=De.pitch+(b.x-De.pitch)*A,x*=1-A,g=72-A*12,m>.3&&lt.showFull(!0)}return e.position.copy(d),e.rotation.order="YXZ",e.rotation.set(p+l(1)*a*.05,f+l(2)*a*.06,x+l(3)*a*.05),De.fov=bn(De.fov,g,6,t),e.fov=De.fov,e.updateProjectionMatrix(),he.sky.position.copy(e.position),d}var Ar=null,ss=mt("map"),Mu=mt("mini");function ny(i,t){let n=document.createElement("canvas");n.width=i.W*10,n.height=i.H*10;let s=n.getContext("2d");s.fillStyle="#1c2733",s.fillRect(0,0,n.width,n.height);for(let o=0;o<i.H;o++)for(let a=0;a<i.W;a++){let l=i.at(a,o);if(Mn(l))continue;let c=lt.L.floors[t].grid[o][a];s.fillStyle=l==="G"&&!lt.shift?"#22a36b":l==="L"?"#8d9aa6":l==="l"?"#c9d2da":l==="D"?"#4f9be8":l==="d"?"#e8eef3":c===","?"#e9d9bf":c===";"?"#d5e6ef":"#f2f5f7",s.fillRect(a*10,o*10,10,10),"PBVQIHTYCbkKXEAMc".includes(l)&&(s.fillStyle="#9aa7b3",s.fillRect(a*10+2,o*10+2,6,6))}s.font="bold 13px system-ui, sans-serif",s.textAlign="center";for(let[o,a,l]of lt.L.floors[t].labels||[])s.fillStyle="rgba(10,40,70,.85)",s.fillText(l,(o+.5)*10,(a+.5)*10-6);let r=lt.shift?[]:lt.findCells(t,"G");if(r.length&&t===lt.L.goalFloor){let[o,a]=r[Math.floor(r.length/2)];s.fillStyle="#fff",s.fillText(lt.L.dest.toUpperCase(),(o+.5)*10,(a+.5)*10+4)}return{c:n,px:10}}function kp(){return(!Ar||Ar.fi!==lt.fi)&&(Ar={fi:lt.fi,...ny(lt.F,lt.fi)}),Ar}function Gp(){let i=ss.getBoundingClientRect();ss.width=Math.max(10,i.width*devicePixelRatio|0),ss.height=Math.max(10,i.height*devicePixelRatio|0)}var Bi=null;function iy(){if(un!=="duo"||!lt)return;let i=ss.getContext("2d"),t=kp(),e=ss.width,n=ss.height;e<20&&Gp();let s=Math.min(e/t.c.width,n/t.c.height)*.97,r=(e-t.c.width*s)/2,o=(n-t.c.height*s)/2;Bi={sc:s*t.px/Ve,ox:r,oy:o},i.fillStyle="#1c2733",i.fillRect(0,0,e,n),i.imageSmoothingEnabled=!1,i.drawImage(t.c,r,o,t.c.width*s,t.c.height*s);let a=h=>r+h*Bi.sc,l=h=>o+h*Bi.sc;for(let h of lt.F.doors){let d=Math.max(...h.leaves.map(f=>Math.abs(f.angle)));i.strokeStyle=h.hold>0?"#ffd23f":d>.3?"#9fd0ff":"#4f9be8",i.lineWidth=4,i.beginPath(),h.axisZ?(i.moveTo(a(h.a0),l(h.line)),i.lineTo(a(h.a1),l(h.line))):(i.moveTo(a(h.line),l(h.a0)),i.lineTo(a(h.line),l(h.a1))),i.stroke()}if(lt.lift){let h=lt.lift;i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText(h.car===lt.fi?h.state==="open"?"LIFT OPEN":"LIFT HERE":h.state==="moving"?"LIFT COMING":"LIFT: FLOOR "+(h.car+1),a((h.x0+h.x1+1)/2*Ve),l(h.z0*Ve)-6)}for(let h of lt.F.people){let d=h.p.rag?h.p.J.hips.position.x:h.x,f=h.p.rag?h.p.J.hips.position.z:h.z;i.fillStyle=h.p.rag?"#e8443a":"#ffb347",i.beginPath(),i.arc(a(d),l(f),3.5*devicePixelRatio,0,7),i.fill()}if(lt.shift){let[h,d]=lt.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc(a((h+.5)*Ve),l((d+.5)*Ve),9*devicePixelRatio,0,7),i.fill(),i.fillStyle="#fff",i.font=`bold ${Math.max(11,12*devicePixelRatio)}px system-ui`,i.textAlign="center",i.fillText(lt.L.dest.toUpperCase(),a((h+.5)*Ve),l((d+.5)*Ve)-14*devicePixelRatio)}for(let h of lt.pings)if(h.fi===lt.fi){let d=h.t%1;i.strokeStyle=`rgba(92,240,255,${1-d})`,i.lineWidth=3,i.beginPath(),i.arc(a(h.x),l(h.z),6+d*18,0,7),i.stroke(),i.fillStyle="#5cf0ff",i.beginPath(),i.arc(a(h.x),l(h.z),5,0,7),i.fill()}let c=lt.bed;i.save(),i.translate(a(c.x),l(c.z)),i.rotate(c.h);let u=Bi.sc;i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.fillRect(-.5*u,-1.1*u,u,2.2*u),i.strokeRect(-.5*u,-1.1*u,u,2.2*u),i.fillStyle="#14212e",i.beginPath(),i.moveTo(0,-1.6*u),i.lineTo(.45*u,-1.1*u),i.lineTo(-.45*u,-1.1*u),i.fill(),i.restore()}ss.addEventListener("pointerdown",i=>{if(!lt||me||!Bi||si)return;Yt.start();let t=ss.getBoundingClientRect(),e=(i.clientX-t.left)*devicePixelRatio,n=(i.clientY-t.top)*devicePixelRatio,s=(e-Bi.ox)/Bi.sc,r=(n-Bi.oy)/Bi.sc,o=Math.floor(s/Ve),a=Math.floor(r/Ve);for(let l of lt.F.doors){let c=l.axisZ?s:r,u=l.axisZ?r:s;if(c>l.a0-.3&&c<l.a1+.3&&Math.abs(u-l.line)<1){lt.openDoor(l),Yt.play("doorpush");return}}if(lt.lift){let l=lt.lift;if(o>=l.x0-1&&o<=l.x1+1&&a>=l.z0-1&&a<=l.z1+1){lt.callLift(),Yt.play("ding");return}}Mn(lt.F.at(o,a))||lt.ping((o+.5)*Ve,(a+.5)*Ve)});for(let i of document.querySelectorAll("#navbtns button"))i.addEventListener("click",()=>{if(!lt||me||lt.state!=="play")return;Yt.start();let t=i.dataset.c;if(t==="lift"){lt.callLift(),Yt.play("ding");return}lt.navCall(t)});addEventListener("keydown",i=>{if(un!=="duo"||!lt||me||lt.state!=="play")return;let t={Digit1:"left",Digit2:"straight",Digit3:"right",Digit4:"stop",Numpad4:"left",Numpad8:"straight",Numpad6:"right",Numpad5:"stop"}[i.code];t&&lt.navCall(t),(i.code==="Digit5"||i.code==="Numpad0")&&lt.callLift()});function sy(){if(un!=="solo"||me||!lt)return;let i=Mu.getContext("2d"),t=Mu.width,e=Mu.height,n=kp(),s=lt.bed,r=9*(t/190);i.save(),i.clearRect(0,0,t,e),i.beginPath(),i.arc(t/2,e/2,t/2,0,7),i.clip(),i.fillStyle="#1c2733",i.fillRect(0,0,t,e),i.translate(t/2,e/2+e*.12),i.rotate(-s.h),i.scale(r/(n.px/Ve),r/(n.px/Ve)),i.translate(-s.x/Ve*n.px,-s.z/Ve*n.px),i.imageSmoothingEnabled=!1,i.drawImage(n.c,0,0);let o=lt.nav.route;o&&o.length>1&&(i.strokeStyle="#ffd23f",i.lineWidth=3,i.setLineDash([6,5]),i.beginPath(),o.forEach(([a,l],c)=>{let u=(a+.5)*n.px,h=(l+.5)*n.px;c?i.lineTo(u,h):i.moveTo(u,h)}),i.stroke(),i.setLineDash([]));for(let a of lt.F.people)i.fillStyle=a.p.rag?"#e8443a":"#ffb347",i.beginPath(),i.arc(a.x/Ve*n.px,a.z/Ve*n.px,3.2,0,7),i.fill();if(lt.shift){let[a,l]=lt.goalCell;i.fillStyle="#3dff9e",i.beginPath(),i.arc((a+.5)*n.px,(l+.5)*n.px,9,0,7),i.fill()}i.restore(),i.fillStyle="#ffd23f",i.strokeStyle="#14212e",i.lineWidth=2,i.beginPath(),i.moveTo(t/2,e/2+e*.12-14),i.lineTo(t/2+9,e/2+e*.12+10),i.lineTo(t/2-9,e/2+e*.12+10),i.closePath(),i.fill(),i.stroke()}var Up=performance.now(),bu=0,Eu=0,Su=0;function Vp(i){requestAnimationFrame(Vp);let t=Math.min(.05,(i-Up)/1e3);Up=i,!(!lt||window.__manual)&&pc(t)}function pc(i,t,e){try{let n={};t?n=t:me?n=vu(lt,i):Fi==="play"&&!si&&(n=k_());let s=!si&&(me||Fi==="play"||lt.state==="finish");if(lt.introHold&&(lt.introT=0),s){let a=lt.update(i,n);K_(a),me&&lt.state==="finish"&&rs(),me&&lt.time>70&&rs()}let r=ey(i*lt.timeScale,i);he.updateLights(lt,r),he.fx.uniforms.uAb.value=Math.min(1,gn*1.4+Cr*.6),he.fx.uniforms.uSlow.value=1-lt.timeScale;let o=he.fx.uniforms.uFade.value;if(he.fx.uniforms.uFade.value=bn(o,Oo,3,i),he.fx.uniforms.uFlash.value=Cr*.12,e||(G_(),he.render(lt,i)),!me&&Fi==="play"){if(lt.shift){let c=lt.shift.clock;mt("timer").firstChild.nodeValue=c.toFixed(1),mt("timer").style.color=c<10?"#e8443a":""}else mt("timer").firstChild.nodeValue=lt.time.toFixed(1),mt("timer").style.color=lt.time>lt.par?"#e8443a":"";(Nu-=i)<=0&&(mt("combo").style.display="none"),wu>0&&(wu-=i)<=0&&Lu(),mt("guide").querySelector("svg").style.transform=`rotate(${lt.nav.arrow||0}rad)`,sy(),iy();let a=lt.state,l=mt("count");if(a==="intro"&&!lt.introHold){let c=3-Math.floor(lt.introT/3.4*3);l.textContent!==String(c)&&c>0&&(l.textContent=c,Yt.play("count"))}else a==="play"&&lt.time<.8?l.textContent!=="GO!"&&(l.textContent="GO!",Yt.play("go")):l.textContent=""}Tu-=i,Tu<=0&&mt("call").classList.remove("on"),Au-=i,Au<=0&&mt("flash").classList.remove("on"),Ru-=i,Ru<=0&&mt("nurseSay").classList.remove("on"),Cu-=i,Cu<=0&&mt("patientSay").classList.remove("on"),Pu-=i,!me&&Fi==="play"&&!e&&H_(i,Pu>0),J_(i),Yt.setRoll(me?lt.bed.speed()*.4:lt.bed.speed(),gn),Yt.tick(ye(Math.abs(lt.bed.speed())/6,0,1),!me&&Fi==="play"&&!si&&lt.state!=="intro"),bu++,i>.026&&Eu++,Su+=i,Su>3&&(Eu/bu>.5&&he.quality>0&&(he.setQuality(he.quality-1),Xn.set("quality",he.quality)),Su=0,bu=0,Eu=0)}catch(n){let s=mt("err");s.style.display="block",s.textContent.includes(n.message)||(s.textContent+=(n.stack||n.message)+`
`)}}location.search.includes("test")&&(window.__t={showLab:zo,startTest:Fp,lab:sn,getTest:()=>Se,get game(){return lt},R:()=>he,audio:Yt,startLevel:Pr,startShift:Lr,showLevels:Ir,showScreen:Ze,startDemo:rs,autopilot:vu,go(){mt("bgo")?.click()},frame:pc,setMode(i){un=i},get screen(){return Fi},run(i,t,e=1/30){let n=Math.round(i/e);for(let s=0;s<n;s++)pc(e,typeof t=="function"?t(lt,e):t,!0);pc(e,typeof t=="function"?t(lt,e):t)}});
/*! Bundled license information:

three180/build/three.core.js:
three180/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
